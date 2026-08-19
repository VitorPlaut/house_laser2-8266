import { useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { ArrowRight, CheckCircle2, Info, MessageCircle, Search } from "lucide-react";
import { Reveal } from "../components/reveal";
import { Loader } from "../components/loader";
import { useQuote } from "../queries/quotes";
import { artLink, formatPrice, orderMessage, STATUS_LABELS, whatsappLink } from "../lib/site";

function StatusPill({ status }: { status: string }) {
  const tone =
    status === "pago" || status === "concluido"
      ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-700"
      : status === "cancelado"
        ? "border-red-400/40 bg-red-400/10 text-red-700"
        : "border-gold/40 bg-gold/10 text-gold";
  return (
    <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.14em] ${tone}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

function Consulta() {
  const [code, setCode] = useState("");
  const [, navigate] = useLocation();

  return (
    <section className="mx-auto max-w-lg px-5 py-24 text-center sm:py-32">
      <Reveal>
        <span className="eyebrow">Acompanhamento</span>
        <h1 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.7rem)]">Consultar pedido</h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/65">
          Digite o código que você recebeu ao enviar o pedido (formato HL-202608-XXXX).
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (code.trim()) navigate(`/pedido/${code.trim().toUpperCase()}`);
          }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="HL-202608-ABCD"
            className="field text-center sm:text-left"
            aria-label="Código do pedido"
          />
          <button type="submit" className="btn btn-gold">
            <Search className="size-4" /> Buscar
          </button>
        </form>
        <Link
          to="/catalogo"
          className="mt-8 inline-block text-[11px] uppercase tracking-[0.14em] text-muted transition hover:text-gold"
        >
          Voltar ao catálogo
        </Link>
      </Reveal>
    </section>
  );
}

export default function Pedido() {
  const params = useParams<{ code?: string }>();
  const code = params.code ?? "";
  const { data, isLoading, isError } = useQuote(code);

  if (!code) return <Consulta />;
  if (isLoading) return <Loader label="Buscando pedido..." />;

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-lg px-5 py-28 text-center">
        <h1 className="font-display text-3xl">Pedido não encontrado</h1>
        <p className="mt-4 text-sm text-cream/65">
          Confira o código “{code}” ou fale com a gente pelo WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/pedido" className="btn btn-outline">
            Tentar outro código
          </Link>
          <a
            href={whatsappLink(`Olá! Preciso de ajuda com o pedido ${code}.`)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const { quote, items } = data;
  const isPaid = quote.status === "pago" || quote.status === "concluido";

  return (
    <section className="relative overflow-hidden">
      <div className="glow -top-32 right-[-10%] size-[32rem]" />
      <div className="relative mx-auto max-w-[860px] px-5 pt-14 pb-20 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="eyebrow">Pedido</span>
              <h1 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)]">{quote.code}</h1>
            </div>
            <StatusPill status={isPaid ? "pago" : quote.status} />
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="card mt-8 p-6 sm:p-7">
            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <span className="field-label">Cliente</span>
                <p className="text-cream/85">{quote.customerName}</p>
              </div>
              <div>
                <span className="field-label">WhatsApp</span>
                <p className="text-cream/85">{quote.phone}</p>
              </div>
              {quote.company && (
                <div>
                  <span className="field-label">Empresa</span>
                  <p className="text-cream/85">{quote.company}</p>
                </div>
              )}
              {quote.city && (
                <div>
                  <span className="field-label">Cidade</span>
                  <p className="text-cream/85">{quote.city}</p>
                </div>
              )}
            </div>

            <div className="hairline my-6" />

            <h2 className="font-display text-base text-cream">Itens</h2>
            <ul className="mt-4 space-y-3">
              {items.map((item, index) => (
                <li key={`${item.ref}-${index}`} className="flex items-center gap-4">
                  {item.imageUrl && (
                    <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-ink-3/70">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="absolute inset-0 size-full object-contain p-1.5"
                      />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-cream/90">
                      {item.quantity}× {item.name}
                    </span>
                    <span className="block text-[11px] text-muted">
                      Ref {item.ref}
                      {item.personalization ? ` · ${item.personalization}` : ""}
                    </span>
                    {item.artFileKey && (
                      <a
                        href={artLink(item.artFileKey)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 inline-block max-w-full truncate text-[11px] text-gold underline underline-offset-2"
                      >
                        Ver arte enviada: {item.artFileName || "arquivo"}
                      </a>
                    )}
                  </span>
                  <span className="shrink-0 text-sm text-cream/80">
                    {item.priceCents === null
                      ? "Sob consulta"
                      : formatPrice(item.priceCents * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {quote.notes && (
              <p className="mt-6 rounded-xl border border-[color:var(--line)] bg-ink-3/80 p-4 text-xs leading-relaxed text-cream/70">
                <span className="text-gold">Observações:</span> {quote.notes}
              </p>
            )}

            <div className="hairline my-6" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted">Total</span>
              <span
                className={quote.totalCents === null ? "text-cream/80" : "gold-text text-2xl font-medium"}
              >
                {formatPrice(quote.totalCents)}
              </span>
            </div>

            {isPaid ? (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.09] p-4 text-sm text-emerald-800">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                Pagamento confirmado. Seu pedido entrou na fila de produção — avisamos pelo WhatsApp
                quando estiver pronto.
              </div>
            ) : (
              <>
                <a
                  href={whatsappLink(
                    orderMessage({
                      code: quote.code,
                      customerName: quote.customerName,
                      company: quote.company,
                      city: quote.city,
                      notes: quote.notes,
                      items,
                      totalCents: quote.totalCents,
                    }),
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-wa mt-6 w-full"
                >
                  <MessageCircle className="size-4" /> Finalizar no WhatsApp
                </a>
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-gold/25 bg-gold/[0.07] p-4 text-xs leading-relaxed text-cream/75">
                  <Info className="mt-0.5 size-4 shrink-0 text-gold" />
                  O valor final, o prazo e a forma de pagamento (Pix, cartão ou dinheiro) são
                  combinados com você direto na conversa — nada é cobrado pelo site.
                </div>
              </>
            )}

            <a
              href={whatsappLink(`Olá! Falando sobre o pedido ${quote.code}.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 text-xs text-cream/60 transition hover:text-gold"
            >
              <MessageCircle className="size-3.5" /> Falar sobre este pedido
            </a>
          </div>
        </Reveal>

        <div className="mt-8 text-center">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-muted transition hover:text-gold"
          >
            Continuar comprando <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
