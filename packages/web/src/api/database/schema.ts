import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

/**
 * Schema do site House Laser.
 * Aplicar com `bun run db:push` (dentro de packages/web).
 */

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  ref: text("ref").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull(),
  /** Preço unitário em centavos. null = "Sob consulta". */
  priceCents: integer("price_cents"),
  /** Quantidade mínima de pedido. */
  minQty: integer("min_qty").notNull().default(1),
  imageUrl: text("image_url").notNull(),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const testimonials = sqliteTable("testimonials", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  role: text("role").notNull().default(""),
  message: text("message").notNull(),
  rating: integer("rating").notNull().default(5),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const quotes = sqliteTable("quotes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  company: text("company").notNull().default(""),
  city: text("city").notNull().default(""),
  notes: text("notes").notNull().default(""),
  /** JSON com os itens do pedido (ref, nome, qtd, personalização, arquivo). */
  items: text("items").notNull(),
  /** novo | orcado | pago | producao | concluido | cancelado */
  status: text("status").notNull().default("novo"),
  /** Total definido pelo admin, em centavos. */
  totalCents: integer("total_cents"),
  paymentUrl: text("payment_url"),
  paymentId: text("payment_id"),
  paymentStatus: text("payment_status"),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  phone: text("phone").notNull().default(""),
  email: text("email").notNull().default(""),
  subject: text("subject").notNull().default(""),
  message: text("message").notNull(),
  handled: integer("handled", { mode: "boolean" }).notNull().default(false),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
