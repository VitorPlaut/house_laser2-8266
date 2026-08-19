import type { RouterClient } from "@orpc/server";
import { eq } from "drizzle-orm";
import { createApp } from "./__core/app";
import { ping } from "./routes/ping";
import { products } from "./routes/products";
import { testimonials } from "./routes/testimonials";
import { quotes } from "./routes/quotes";
import { messages } from "./routes/messages";
import { upload } from "./routes/upload";
import { admin } from "./routes/admin";
import { db } from "./database";
import * as schema from "./database/schema";
import { getPayment } from "./lib/mercadopago";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { s3 } from "./lib/s3";

export const router = {
  ping,
  products,
  testimonials,
  quotes,
  messages,
  upload,
  admin,
};

export type AppRouter = typeof router;
/** Typed client for the router — used by the web and mobile api clients. */
export type AppRouterClient = RouterClient<AppRouter>;

const app = createApp(router);

/**
 * Link permanente para a arte enviada pelo cliente.
 * Redireciona para uma URL assinada válida por 7 dias, para que o arquivo
 * possa ser aberto direto pelo WhatsApp.
 */
app.get("/api/arte/:key{.+}", async (c) => {
  const key = c.req.param("key");
  if (!key.startsWith("artes/")) return c.text("Arquivo não encontrado", 404);
  try {
    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({ Bucket: process.env.S3_BUCKET, Key: key }),
      { expiresIn: 60 * 60 * 24 * 7 },
    );
    return c.redirect(url, 302);
  } catch {
    return c.text("Arquivo não encontrado", 404);
  }
});

/** Webhook do Mercado Pago — atualiza o status do pedido quando o pagamento muda. */
app.post("/api/webhooks/mercadopago", async (c) => {
  try {
    const payload = (await c.req.json().catch(() => ({}))) as {
      type?: string;
      action?: string;
      data?: { id?: string | number };
    };
    const paymentId = payload?.data?.id ? String(payload.data.id) : c.req.query("id");
    if (!paymentId) return c.json({ ignored: true }, 200);

    const payment = await getPayment(paymentId);
    if (!payment?.external_reference) return c.json({ ignored: true }, 200);

    const status = payment.status;
    await db
      .update(schema.quotes)
      .set({
        paymentId: String(payment.id),
        paymentStatus: status,
        status: status === "approved" ? "pago" : status === "rejected" ? "orcado" : "orcado",
        updatedAt: new Date(),
      })
      .where(eq(schema.quotes.code, payment.external_reference));

    return c.json({ received: true }, 200);
  } catch {
    return c.json({ error: "webhook_error" }, 200);
  }
});

export default app;
