import { z } from "zod";
import { base } from "../__core/app";
import { db } from "../database";
import * as schema from "../database/schema";

export const messages = {
  create: base
    .input(
      z.object({
        name: z.string().min(2, "Informe seu nome"),
        phone: z.string().default(""),
        email: z.string().email("E-mail inválido").or(z.literal("")).default(""),
        subject: z.string().default(""),
        message: z.string().min(5, "Escreva sua mensagem"),
      }),
    )
    .handler(async ({ input }) => {
      const [row] = await db.insert(schema.messages).values(input).returning();
      return { id: row.id };
    }),
};
