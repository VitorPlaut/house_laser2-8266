import { asc, eq } from "drizzle-orm";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

export const testimonials = {
  list: base.handler(() =>
    db
      .select()
      .from(schema.testimonials)
      .where(eq(schema.testimonials.active, true))
      .orderBy(asc(schema.testimonials.sortOrder)),
  ),
};
