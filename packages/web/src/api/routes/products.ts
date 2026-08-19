import { z } from "zod";
import { and, asc, eq } from "drizzle-orm";
import { ORPCError } from "@orpc/server";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";
import { CATEGORIES } from "../database/catalog";

export const products = {
  categories: base.handler(() => CATEGORIES.map((c) => ({ ...c }))),

  list: base
    .input(
      z
        .object({
          category: z.string().optional(),
          search: z.string().optional(),
          featuredOnly: z.boolean().optional(),
        })
        .optional(),
    )
    .handler(async ({ input }) => {
      const rows = await db
        .select()
        .from(schema.products)
        .where(eq(schema.products.active, true))
        .orderBy(asc(schema.products.sortOrder));

      let result = rows;
      if (input?.category && input.category !== "todos") {
        result = result.filter((p) => p.category === input.category);
      }
      if (input?.featuredOnly) result = result.filter((p) => p.featured);
      if (input?.search?.trim()) {
        const term = input.search.trim().toLowerCase();
        result = result.filter((p) =>
          `${p.ref} ${p.name} ${p.description}`.toLowerCase().includes(term),
        );
      }
      return result;
    }),

  byRef: base.input(z.object({ ref: z.string() })).handler(async ({ input }) => {
    const [product] = await db
      .select()
      .from(schema.products)
      .where(and(eq(schema.products.ref, input.ref), eq(schema.products.active, true)));
    if (!product) throw new ORPCError("NOT_FOUND", { message: "Produto não encontrado" });

    const related = await db
      .select()
      .from(schema.products)
      .where(and(eq(schema.products.category, product.category), eq(schema.products.active, true)))
      .orderBy(asc(schema.products.sortOrder));

    return { product, related: related.filter((p) => p.ref !== product.ref).slice(0, 4) };
  }),
};
