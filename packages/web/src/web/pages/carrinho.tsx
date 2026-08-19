import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Loader2, MessageCircle, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Reveal } from "../components/reveal";
import { cart, cartTotalCents, useCart } from "../lib/cart";
import { useCreateQuote } from "../queries/quotes";
import { formatPrice, orderMessage, whatsappLink } from "../lib/site";

export default function Carrinho() {
  const items = useCart();
  const [, navigate] = useLocation();
  const createQuote = useCreateQuote();
  const total = cartTotalCents(items);

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    company: "",
    city: "",
    notes: "",
  });
  const [error, setError] = useState("");

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (form.customerName.trim().length < 2) return setError("Informe seu nome.");
    if (form.phone.replace(/\D/g, "").length < 10)
      return setError("Informe um WhatsApp válido com DDD.");

    try {
      const quote = await createQuote.mutateAsync({
        ...form,
        items: items.map((item) => ({
          ref: item.ref,
          name: item.name,
          quantity: item.quantity,
          personalization: item.personalization,
          artFileKey: item.artFileKey,
          artFileName: item.artFileName,
        })),
      });

      const message = orderMessage({
        code: quote.code,
        customerName: form.customerName,
        company: form.company,
        city: form.city,
        notes: form.notes,
        items,
        totalCents: total,
      });

      cart.clear();
      window.open(whatsappLink(message), "_blank");
      navigate(`/pedido/${quote.code}`);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Não conseguimos enviar seu pedido. Tente novamente.",
      );
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-5 py-24 text-center sm:py-32">
        <div className="mx-auto grid size-16 place-items-center rounded-full border border-[color:var(--line)] text-gold">
          <ShoppingCart className="size-6" />
        </div>
        <h1 className="mt-7 font-display text-3xl">Seu pedido está vazio</h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/65">
          Escolha os produtos no catálogo, personalize com nome, frase ou logo e finalize aqui para
          receber o orçamento.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/catalogo" className="btn btn-gold">
            Ver catálogo <ArrowRight className="size-4" />
          </Link>
          <Link to="/pedido" className="btn btn-outline">
            Acompanhar um pedido
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden">
      <div className="glow -top-32 left-[-10%] size-[32rem]" />
      <div className="relative mx-auto max-w-[1240px] px-5 pt-14 pb-20 sm:px-8 lg:pt-18">
        <Reveal>
          <span className="eyebrow">Finalizar</span>
          <h1 className="mt-4 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.04]">
            Seu <span className="gold-text">pedido</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/65">
            Revise os itens, confirme a personalização e finalize no WhatsApp. O valor final, o prazo e
            a forma de pagamento são combinados direto com a gente na conversa.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
          {/* itens */}
          <div className="space-y-4">
            {items.map((item, index) => (
              <Reveal key={`${item.ref}-${index}`} delay={index * 50}>
                <div className="card flex gap-4 p-4 sm:gap-5 sm:p-5">
                  <Link
                    to={`/produto/${item.ref}`}
                    className="relative size-24 shrink-0 overflow-hidden rounded-xl product-surface sm:size-28"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="absolute inset-0 size-full object-contain p-3"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-[0.16em] text-gold">
                          Ref {item.ref}
                        </span>
                        <h3 className="mt-1 truncate font-display text-[15px] text-cream">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => cart.remove(index)}
                        className="shrink-0 text-muted transition hover:text-red-600"
                        aria-label={`Remover ${item.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>

                    <input
                      value={item.personalization}
                      onChange={(event) => cart.setPersonalization(index, event.target.value)}
                      placeholder="Personalização (nome, frase, cor...)"
                      className="field mt-3 !py-2 !text-[13px]"
                      aria-label={`Personalização de ${item.name}`}
                    />
                    {item.artFileName && (
                      <p className="mt-2 truncate text-[11px] text-gold/85">
                        Arte enviada: {item.artFileName}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-1 rounded-full border border-[color:var(--line)] p-1">
                        <button
                          type="button"
                          onClick={() => cart.setQuantity(index, item.quantity - 1)}
                          className="grid size-7 place-items-center rounded-full text-cream/80 transition hover:bg-gold/10 hover:text-gold"
                          aria-label="Diminuir"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => cart.setQuantity(index, item.quantity + 1)}
                          className="grid size-7 place-items-center rounded-full text-cream/80 transition hover:bg-gold/10 hover:text-gold"
                          aria-label="Aumentar"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span
                        className={`text-sm ${item.priceCents === null ? "text-muted" : "gold-text font-medium"}`}
                      >
                        {item.priceCents === null
                          ? "Sob consulta"
                          : formatPrice(item.priceCents * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <a
              href={whatsappLink(
                orderMessage({
                  customerName: form.customerName || "(não informado)",
                  company: form.company,
                  city: form.city,
                  notes: form.notes,
                  items,
                  totalCents: total,
                }),
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa w-full"
            >
              <MessageCircle className="size-4" /> Finalizar no WhatsApp
            </a>
            <p className="text-center text-[11px] leading-relaxed text-muted">
              Abre a conversa com o resumo do pedido pronto. Combinamos valor, prazo e a forma de
              pagamento (Pix, cartão ou dinheiro) direto por lá.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Link
                to="/catalogo"
                className="text-[11px] uppercase tracking-[0.14em] text-muted transition hover:text-gold"
              >
                ← Adicionar mais produtos
              </Link>
              <button
                type="button"
                onClick={() => cart.clear()}
                className="text-[11px] uppercase tracking-[0.14em] text-muted transition hover:text-red-600"
              >
                Limpar pedido
              </button>
            </div>
          </div>

          {/* formulário */}
          <Reveal delay={120}>
            <form onSubmit={submit} className="card sticky top-24 p-6 sm:p-7">
              <h2 className="font-display text-lg text-cream">Registrar pedido</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                Opcional: deixe seus dados para gerar um código de acompanhamento. Depois abrimos o
                WhatsApp com tudo preenchido.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="field-label" htmlFor="q-name">
                    Nome completo *
                  </label>
                  <input
                    id="q-name"
                    value={form.customerName}
                    onChange={(event) => update("customerName", event.target.value)}
                    className="field"
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="q-phone">
                    WhatsApp *
                  </label>
                  <input
                    id="q-phone"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                    placeholder="(49) 99999-9999"
                    className="field"
                    required
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="q-email">
                    E-mail
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    className="field"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="q-company">
                      Empresa
                    </label>
                    <input
                      id="q-company"
                      value={form.company}
                      onChange={(event) => update("company", event.target.value)}
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="q-city">
                      Cidade
                    </label>
                    <input
                      id="q-city"
                      value={form.city}
                      onChange={(event) => update("city", event.target.value)}
                      className="field"
                    />
                  </div>
                </div>
                <div>
                  <label className="field-label" htmlFor="q-notes">
                    Observações
                  </label>
                  <textarea
                    id="q-notes"
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    rows={3}
                    placeholder="Prazo desejado, cores, detalhes da arte..."
                    className="field resize-none"
                  />
                </div>
              </div>

              <div className="mt-6 border-t border-[color:var(--line)] pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Total estimado</span>
                  <span className={total === null ? "text-cream/80" : "gold-text text-lg font-medium"}>
                    {total === null ? "Sob consulta" : formatPrice(total)}
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  {total === null
                    ? "Os itens são orçados conforme quantidade e personalização. Confirmamos o valor final e a forma de pagamento pelo WhatsApp."
                    : "Valor de referência. Confirmamos o total com frete e prazo pelo WhatsApp."}
                </p>
              </div>

              {error && <p className="mt-4 text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={createQuote.isPending}
                className="btn btn-gold mt-5 w-full"
              >
                {createQuote.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Enviando...
                  </>
                ) : (
                  <>
                    <MessageCircle className="size-4" /> Registrar e abrir o WhatsApp
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-[11px] text-muted">
                Geramos seu código de acompanhamento e abrimos a conversa com o resumo.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
