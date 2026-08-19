const API = "https://api.mercadopago.com";

export type PreferenceItem = {
  title: string;
  quantity: number;
  unitPriceCents: number;
};

export function hasMercadoPago() {
  return Boolean(process.env.MERCADO_PAGO_ACCESS_TOKEN);
}

function baseUrl() {
  return (process.env.WEBSITE_URL || "http://localhost:4200").replace(/\/$/, "");
}

/**
 * Cria uma preferência de checkout (Pix, cartão e boleto).
 * Sem MERCADO_PAGO_ACCESS_TOKEN configurado retorna modo simulado,
 * para o site funcionar antes da conta ser conectada.
 */
export async function createPreference(input: {
  code: string;
  items: PreferenceItem[];
  payerName?: string;
  payerEmail?: string;
}) {
  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  const site = baseUrl();

  if (!token) {
    return {
      simulated: true as const,
      id: `sim-${input.code}`,
      url: `${site}/pagamento/pendente?code=${input.code}&simulado=1`,
    };
  }

  const body = {
    items: input.items.map((item, index) => ({
      id: `${input.code}-${index + 1}`,
      title: item.title.slice(0, 250),
      quantity: item.quantity,
      currency_id: "BRL",
      unit_price: Number((item.unitPriceCents / 100).toFixed(2)),
    })),
    payer: input.payerEmail ? { name: input.payerName, email: input.payerEmail } : undefined,
    external_reference: input.code,
    statement_descriptor: "HOUSE LASER",
    back_urls: {
      success: `${site}/pagamento/sucesso?code=${input.code}`,
      pending: `${site}/pagamento/pendente?code=${input.code}`,
      failure: `${site}/pagamento/erro?code=${input.code}`,
    },
    auto_return: "approved",
    notification_url: `${site}/api/webhooks/mercadopago`,
  };

  const response = await fetch(`${API}/checkout/preferences`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Mercado Pago (${response.status}): ${detail.slice(0, 300)}`);
  }

  const data = (await response.json()) as { id: string; init_point: string; sandbox_init_point?: string };
  return {
    simulated: false as const,
    id: String(data.id),
    url: data.init_point || data.sandbox_init_point || "",
  };
}

export async function getPayment(paymentId: string) {
  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  if (!token) return null;
  const response = await fetch(`${API}/v1/payments/${paymentId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) return null;
  return (await response.json()) as {
    id: number;
    status: string;
    external_reference?: string;
    transaction_amount?: number;
  };
}
