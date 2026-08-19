export const SITE = {
  name: "House Laser",
  tagline: "Personalize. Surpreenda. Marque.",
  subtitle: "Presentes, kits e soluções corporativas com a sua identidade.",
  whatsappPrimary: "5549988721313",
  whatsappSecondary: "5549989269533",
  whatsappPrimaryLabel: "(49) 98872-1313",
  whatsappSecondaryLabel: "(49) 98926-9533",
  email: "houselaser1@gmail.com",
  instagram: "houselaser_",
  instagramUrl: "https://instagram.com/houselaser_",
  address: "Linha Colônia Bacia, Chapecó – SC",
  cnpj: "65.472.488/0001-03",
} as const;

export function whatsappLink(message: string, phone: string = SITE.whatsappPrimary) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Link público e permanente para a arte enviada pelo cliente. */
export function artLink(key: string) {
  if (!key) return "";
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}/api/arte/${key}`;
}

/** Monta o resumo do pedido para enviar no WhatsApp. */
export function orderMessage(input: {
  code?: string;
  customerName: string;
  company?: string;
  city?: string;
  notes?: string;
  items: {
    ref: string;
    name: string;
    quantity: number;
    personalization?: string;
    artFileKey?: string;
    artFileName?: string;
  }[];
  totalCents?: number | null;
}) {
  const lines = input.items.map((item) => {
    const parts = [`• ${item.quantity}x ${item.name} (ref ${item.ref})`];
    if (item.personalization) parts.push(`   Personalização: ${item.personalization}`);
    if (item.artFileKey) parts.push(`   Arte (${item.artFileName || "arquivo"}): ${artLink(item.artFileKey)}`);
    else if (item.artFileName) parts.push(`   Arte: ${item.artFileName}`);
    return parts.join("\n");
  });

  const header = [
    "Olá, House Laser! Quero finalizar este pedido:",
    input.code ? `Código: ${input.code}` : "",
    `Nome: ${input.customerName}`,
    input.company ? `Empresa: ${input.company}` : "",
    input.city ? `Cidade: ${input.city}` : "",
  ].filter(Boolean);

  const footer = [
    input.totalCents ? `Total estimado: ${formatPrice(input.totalCents)}` : "",
    input.notes ? `Observações: ${input.notes}` : "",
    "Podemos combinar o valor final e a forma de pagamento por aqui?",
  ].filter(Boolean);

  return `${header.join("\n")}\n\nItens:\n${lines.join("\n")}\n\n${footer.join("\n")}`;
}

export function formatPrice(cents: number | null | undefined) {
  if (cents === null || cents === undefined) return "Sob consulta";
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export const CATEGORY_LABELS: Record<string, string> = {
  termica: "Linha Térmica",
  chimarrao: "Chimarrão & Churrasco",
  corporativa: "Linha Corporativa",
};

export const STATUS_LABELS: Record<string, string> = {
  novo: "Aguardando orçamento",
  orcado: "Orçado — aguardando confirmação",
  pago: "Pagamento confirmado",
  producao: "Em produção",
  concluido: "Concluído",
  cancelado: "Cancelado",
};
