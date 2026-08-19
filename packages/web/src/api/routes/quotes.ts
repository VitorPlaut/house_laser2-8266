import { z } from "zod";
import { eq, inArray } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { createPreference, hasMercadoPago } from "../lib/mercadopago";

export const quoteItemSchema = z.object({
  ref: z.string(),
  name: z.string(),
  quantity: z.number().int().min(1).max(100000),
  personalization: z.string().default(""),
  artFileKey: z.string().default(""),
  artFileName: z.string().default(""),
});

export type QuoteItem = z.infer<typeof quoteItemSchema>;

function newCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += letters[Math.floor(Math.random() * letters.length)];
  return `HL-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, "0")}-${suffix}`;
}

async function priceItems(items: QuoteItem[]) {
  const refs = items.map((i) => i.ref);
  const rows = refs.length
    ? await db.select().from(schema.products).where(inArray(schema.products.ref, refs))
    : [];
  const byRef = new Map(rows.map((r) => [r.ref, r]));
  let total = 0;
  let allPriced = items.length > 0;
  const detailed = items.map((item) => {
    const product = byRef.get(item.ref);
    const priceCents = product?.priceCents ?? null;
    if (priceCents === null) allPriced = false;
    else total += priceCents * item.quantity;
    return { ...item, priceCents, imageUrl: product?.imageUrl ?? "" };
  });
  return { detailed, totalCents: allPriced ? total : null };
}

export const quotes = {
  create: base
    .input(
      z.object({
        customerName: z.string().min(2, "Informe seu nome"),
        phone: z.string().min(8, "Informe um WhatsApp válido"),
        email: z.string().email("E-mail inválido").or(z.literal("")).default(""),
        company: z.string().default(""),
        city: z.string().default(""),
        notes: z.string().default(""),
        items: z.array(quoteItemSchema).min(1, "Adicione pelo menos um produto"),
      }),
    )
    .handler(async ({ input }) => {
      const { totalCents } = await priceItems(input.items);
      const [quote] = await db
        .insert(schema.quotes)
        .values({
          code: newCode(),
          customerName: input.customerName,
          phone: input.phone,
          email: input.email,
          company: input.company,
          city: input.city,
          notes: input.notes,
          items: JSON.stringify(input.items),
          totalCents,
          status: totalCents === null ? "novo" : "orcado",
        })
        .returning();
      return quote;
    }),

  byCode: base.input(z.object({ code: z.string() })).handler(async ({ input }) => {
    const [quote] = await db
      .select()
      .from(schema.quotes)
      .where(eq(schema.quotes.code, input.code.toUpperCase()));
    if (!quote) throw new ORPCError("NOT_FOUND", { message: "Pedido não encontrado" });
    const items = JSON.parse(quote.items) as QuoteItem[];
    const { detailed } = await priceItems(items);
    return { quote, items: detailed, paymentEnabled: hasMercadoPago() };
  }),

  /** Gera (ou reaproveita) o link de pagamento Mercado Pago do pedido. */
  pay: base.input(z.object({ code: z.string() })).handler(async ({ input }) => {
    const [quote] = await db
      .select()
      .from(schema.quotes)
      .where(eq(schema.quotes.code, input.code.toUpperCase()));
    if (!quote) throw new ORPCError("NOT_FOUND", { message: "Pedido não encontrado" });
    if (quote.paymentStatus === "approved")
      throw new ORPCError("BAD_REQUEST", { message: "Este pedido já está pago." });
    if (quote.paymentUrl) return { url: quote.paymentUrl, simulated: !hasMercadoPago() };
    if (!quote.totalCents)
      throw new ORPCError("BAD_REQUEST", {
        message: "Este pedido ainda está sendo orçado. Você receberá o link após a aprovação.",
      });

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

    await db
      .update(schema.quotes)
      .set({ paymentUrl: preference.url, paymentId: preference.id, updatedAt: new Date() })
      .where(eq(schema.quotes.id, quote.id));

    return { url: preference.url, simulated: preference.simulated };
  }),
};
