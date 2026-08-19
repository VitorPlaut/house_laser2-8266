import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Reveal } from "../components/reveal";
import { useSendMessage } from "../queries/quotes";
import { SITE, whatsappLink } from "../lib/site";

const SUBJECTS = [
  "Orçamento de brindes corporativos",
  "Presente personalizado",
  "Kit para evento / casamento",
  "Arte e personalização",
  "Prazo e entrega",
  "Outro assunto",
];

export default function Contato() {
  const send = useSendMessage();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: SUBJECTS[0],
    message: "",
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (form.name.trim().length < 2) return setError("Informe seu nome.");
    if (form.message.trim().length < 5) return setError("Escreva sua mensagem.");
    try {
      await send.mutateAsync(form);
      setSent(true);
      setForm({ name: "", phone: "", email: "", subject: SUBJECTS[0], message: "" });
    } catch {
      setError("Não conseguimos enviar agora. Chame no WhatsApp que respondemos na hora.");
    }
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-[color:var(--line)]">
        <div className="glow -top-32 left-[-8%] size-[34rem]" />
        <div className="relative mx-auto max-w-[1240px] px-5 pt-14 pb-12 sm:px-8 lg:pt-20">
          <Reveal>
            <span className="eyebrow">Contato</span>
            <h1 className="mt-4 text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.02]">
              Vamos criar algo <span className="gold-text">com a sua marca</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-cream/70">
              Conte o que você precisa: quantidade, produto, prazo e o tipo de personalização. Respondemos
              rápido, normalmente no mesmo dia.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:py-20">
        {/* canais */}
        <div className="space-y-4">
          <Reveal>
            <a
              href={whatsappLink("Olá! Vim pelo site e gostaria de um orçamento.")}
              target="_blank"
              rel="noreferrer"
              className="card flex items-start gap-4 p-6 transition hover:border-[color:var(--line-strong)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366]/12 text-[#25D366]">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <span className="block font-display text-base text-cream">WhatsApp</span>
                <span className="mt-1 block text-sm text-cream/70">{SITE.whatsappPrimaryLabel}</span>
                <span className="block text-sm text-cream/70">{SITE.whatsappSecondaryLabel}</span>
                <span className="mt-2 block text-[11px] uppercase tracking-[0.14em] text-gold">
                  Atendimento mais rápido
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={70}>
            <a
              href={`mailto:${SITE.email}`}
              className="card flex items-start gap-4 p-6 transition hover:border-[color:var(--line-strong)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block font-display text-base text-cream">E-mail</span>
                <span className="mt-1 block break-all text-sm text-cream/70">{SITE.email}</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={140}>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="card flex items-start gap-4 p-6 transition hover:border-[color:var(--line-strong)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                <Instagram className="size-5" />
              </span>
              <span>
                <span className="block font-display text-base text-cream">Instagram</span>
                <span className="mt-1 block text-sm text-cream/70">@{SITE.instagram}</span>
                <span className="mt-2 block text-[11px] text-muted">Portfólio e novidades</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={210}>
            <div className="card space-y-5 p-6">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-base text-cream">Onde estamos</span>
                  <span className="mt-1 block text-sm text-cream/70">{SITE.address}</span>
                  <span className="mt-1 block text-[11px] text-muted">
                    Retirada combinada · envio para todo o Brasil
                  </span>
                </span>
              </div>
              <div className="hairline" />
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                  <Clock className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-base text-cream">Atendimento</span>
                  <span className="mt-1 block text-sm text-cream/70">Seg a sex · 8h às 18h</span>
                  <span className="block text-sm text-cream/70">Sáb · 8h às 12h</span>
                </span>
              </div>
              <div className="hairline" />
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-base text-cream">CNPJ</span>
                  <span className="mt-1 block text-sm text-cream/70">{SITE.cnpj}</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* formulário */}
        <Reveal delay={100}>
          <div className="card p-6 sm:p-9">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto grid size-14 place-items-center rounded-full border border-emerald-400/35 bg-emerald-400/[0.07] text-emerald-700">
                  <CheckCircle2 className="size-6" />
                </div>
                <h2 className="mt-6 font-display text-2xl text-cream">Mensagem enviada!</h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/65">
                  Recebemos seu contato e vamos responder em breve. Se for urgente, chame no WhatsApp.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={whatsappLink("Olá! Acabei de enviar uma mensagem pelo site.")}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-gold"
                  >
                    <MessageCircle className="size-4" /> WhatsApp
                  </a>
                  <button type="button" onClick={() => setSent(false)} className="btn btn-outline">
                    Enviar outra mensagem
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h2 className="font-display text-xl text-cream">Solicitar orçamento</h2>
                <p className="mt-2 text-xs text-muted">Campos com * são obrigatórios.</p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="c-name">
                      Nome *
                    </label>
                    <input
                      id="c-name"
                      value={form.name}
                      onChange={(event) => update("name", event.target.value)}
                      className="field"
                      required
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="c-phone">
                      WhatsApp
                    </label>
                    <input
                      id="c-phone"
                      value={form.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      placeholder="(49) 99999-9999"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="c-email">
                      E-mail
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className="field"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="c-subject">
                      Assunto
                    </label>
                    <select
                      id="c-subject"
                      value={form.subject}
                      onChange={(event) => update("subject", event.target.value)}
                      className="field"
                    >
                      {SUBJECTS.map((subject) => (
                        <option key={subject} value={subject} className="bg-ink-2">
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="c-message">
                      Mensagem *
                    </label>
                    <textarea
                      id="c-message"
                      value={form.message}
                      onChange={(event) => update("message", event.target.value)}
                      rows={5}
                      placeholder="Ex.: preciso de 50 copos térmicos com a logo da empresa para novembro."
                      className="field resize-none"
                      required
                    />
                  </div>
                </div>

                {error && <p className="mt-4 text-xs text-red-600">{error}</p>}

                <button type="submit" disabled={send.isPending} className="btn btn-gold mt-7 w-full">
                  {send.isPending ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="size-4" /> Enviar mensagem
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </>
  );
}
