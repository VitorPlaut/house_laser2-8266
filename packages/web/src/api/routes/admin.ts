import { z } from "zod";
import { asc, desc, eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { adminToken, assertAdmin, isValidPassword } from "../lib/admin-auth";
import { createPreference, hasMercadoPago } from "../lib/mercadopago";
import { seedDatabase } from "../database/seed";

const authed = base
  .input(z.object({ token: z.string() }))
  .use(async ({ next, input }) => {
    assertAdmin((input as { token: string }).token);
    return next();
  });

const productInput = z.object({
  ref: z.string().min(1),
  name: z.string().min(2),
  description: z.string().default(""),
  category: z.string().min(1),
  priceCents: z.number().int().min(0).nullable().default(null),
  minQty: z.number().int().min(1).default(1),
  imageUrl: z.string().min(1),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const admin = {
  login: base.input(z.object({ password: z.string() })).handler(({ input }) => {
    if (!isValidPassword(input.password))
      throw new ORPCError("UNAUTHORIZED", { message: "Senha incorreta." });
    return { token: adminToken(input.password) };
  }),

  check: authed.handler(() => ({ ok: true, mercadoPago: hasMercadoPago() })),

  overview: authed.handler(async () => {
    const [allQuotes, allProducts, allMessages] = await Promise.all([
      db.select().from(schema.quotes).orderBy(desc(schema.quotes.createdAt)),
      db.select().from(schema.products),
      db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)),
    ]);
    const paidCents = allQuotes
      .filter((q) => q.paymentStatus === "approved")
      .reduce((sum, q) => sum + (q.totalCents ?? 0), 0);
    return {
      totals: {
        quotes: allQuotes.length,
        open: allQuotes.filter((q) => q.status === "novo" || q.status === "orcado").length,
        paid: allQuotes.filter((q) => q.paymentStatus === "approved").length,
        paidCents,
        products: allProducts.length,
        withoutPrice: allProducts.filter((p) => p.priceCents === null).length,
        messages: allMessages.filter((m) => !m.handled).length,
      },
      mercadoPago: hasMercadoPago(),
    };
  }),

  products: authed.handler(() =>
    db.select().from(schema.products).orderBy(asc(schema.products.sortOrder)),
  ),

  saveProduct: authed
    .input(z.object({ token: z.string(), id: z.number().nullable(), data: productInput }))
    .handler(async ({ input }) => {
      if (input.id) {
        const [row] = await db
          .update(schema.products)
          .set(input.data)
          .where(eq(schema.products.id, input.id))
          .returning();
        return row;
      }
      const [row] = await db.insert(schema.products).values(input.data).returning();
      return row;
    }),

  setPrice: authed
    .input(z.object({ token: z.string(), id: z.number(), priceCents: z.number().int().min(0).nullable() }))
    .handler(async ({ input }) => {
      const [row] = await db
        .update(schema.products)
        .set({ priceCents: input.priceCents })
        .where(eq(schema.products.id, input.id))
        .returning();
      return row;
    }),

  deleteProduct: authed
    .input(z.object({ token: z.string(), id: z.number() }))
    .handler(async ({ input }) => {
      await db.delete(schema.products).where(eq(schema.products.id, input.id));
      return { ok: true };
    }),

  quotes: authed.handler(async () => {
    const rows = await db.select().from(schema.quotes).orderBy(desc(schema.quotes.createdAt));
    return rows.map((q) => ({
      ...q,
      parsedItems: JSON.parse(q.items) as Array<{
        ref: string;
        name: string;
        quantity: number;
        personalization: string;
        artFileKey: string;
        artFileName: string;
      }>,
    }));
  }),

  updateQuote: authed
    .input(
      z.object({
        token: z.string(),
        id: z.number(),
        status: z.string().optional(),
        totalCents: z.number().int().min(0).nullable().optional(),
        notes: z.string().optional(),
      }),
    )
    .handler(async ({ input }) => {
      const patch: Record<string, unknown> = { updatedAt: new Date() };
      if (input.status !== undefined) patch.status = input.status;
      if (input.totalCents !== undefined) {
        patch.totalCents = input.totalCents;
        patch.paymentUrl = null;
        patch.paymentId = null;
      }
      if (input.notes !== undefined) patch.notes = input.notes;
      const [row] = await db
        .update(schema.quotes)
        .set(patch)
        .where(eq(schema.quotes.id, input.id))
        .returning();
      return row;
    }),

  createPaymentLink: authed
    .input(z.object({ token: z.string(), id: z.number() }))
    .handler(async ({ input }) => {
      const [quote] = await db.select().from(schema.quotes).where(eq(schema.quotes.id, input.id));
      if (!quote) throw new ORPCError("NOT_FOUND", { message: "Pedido não encontrado" });
      if (!quote.totalCents)
        throw new ORPCError("BAD_REQUEST", { message: "Defina o valor total antes de gerar o link." });

      const preference = await createPreference({
        code: quote.code,
        items: [
          {
            title: `Pedido ${quote.code} — House Laser Personalizados`,
            quantity: 1,
            unitPriceCents: quote.totalCents,
          },
        ],
        payerName: quote.customerName,
        payerEmail: quote.email || undefined,
      });

      const [row] = await db
        .update(schema.quotes)
        .set({
          paymentUrl: preference.url,
          paymentId: preference.id,
          status: quote.status === "novo" ? "orcado" : quote.status,
          updatedAt: new Date(),
        })
        .where(eq(schema.quotes.id, quote.id))
        .returning();
      return { quote: row, simulated: preference.simulated };
    }),

  testimonials: authed.handler(() =>
    db.select().from(schema.testimonials).orderBy(asc(schema.testimonials.sortOrder)),
  ),

  saveTestimonial: authed
    .input(
      z.object({
        token: z.string(),
        id: z.number().nullable(),
        data: z.object({
          name: z.string().min(2),
          role: z.string().default(""),
          message: z.string().min(5),
          rating: z.number().int().min(1).max(5).default(5),
          active: z.boolean().default(true),
          sortOrder: z.number().int().default(0),
        }),
      }),
    )
    .handler(async ({ input }) => {
      if (input.id) {
        const [row] = await db
          .update(schema.testimonials)
          .set(input.data)
          .where(eq(schema.testimonials.id, input.id))
          .returning();
        return row;
      }
      const [row] = await db.insert(schema.testimonials).values(input.data).returning();
      return row;
    }),

  deleteTestimonial: authed
    .input(z.object({ token: z.string(), id: z.number() }))
    .handler(async ({ input }) => {
      await db.delete(schema.testimonials).where(eq(schema.testimonials.id, input.id));
      return { ok: true };
    }),

  messages: authed.handler(() =>
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)),
  ),

  markMessage: authed
    .input(z.object({ token: z.string(), id: z.number(), handled: z.boolean() }))
    .handler(async ({ input }) => {
      const [row] = await db
        .update(schema.messages)
        .set({ handled: input.handled })
        .where(eq(schema.messages.id, input.id))
        .returning();
      return row;
    }),

  reseed: authed.handler(() => seedDatabase()),
};
