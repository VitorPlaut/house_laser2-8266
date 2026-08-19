import { db } from "./index";
import * as schema from "./schema";
import { catalog, seedTestimonials } from "./catalog";

/** Popula o banco com o catálogo oficial. Idempotente: só insere o que falta. */
export async function seedDatabase() {
  const existing = await db.select({ ref: schema.products.ref }).from(schema.products);
  const known = new Set(existing.map((p) => p.ref));

  const missing = catalog
    .map((item, index) => ({ ...item, index }))
    .filter((item) => !known.has(item.ref))
    .map((item) => ({
      ref: item.ref,
      name: item.name,
      description: item.description,
      category: item.category,
      imageUrl: item.image,
      featured: item.featured ?? false,
      sortOrder: item.index,
    }));

  if (missing.length > 0) {
    for (let i = 0; i < missing.length; i += 20) {
      await db.insert(schema.products).values(missing.slice(i, i + 20));
    }
  }

  const t = await db.select({ id: schema.testimonials.id }).from(schema.testimonials);
  if (t.length === 0) await db.insert(schema.testimonials).values(seedTestimonials);

  return { produtos: missing.length, depoimentos: t.length === 0 ? seedTestimonials.length : 0 };
}

if (import.meta.main) {
  const result = await seedDatabase();
  console.log("seed ok:", result);
}
