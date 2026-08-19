import { Link } from "wouter";
import {
  ArrowRight,
  BadgeCheck,
  Flame,
  Gift,
  Layers,
  MessageCircle,
  Quote,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Reveal } from "../components/reveal";
import { ProductCard } from "../components/product-card";
import { ProductGridSkeleton } from "../components/loader";
import { useProducts } from "../queries/products";
import { useTestimonials } from "../queries/testimonials";
import { SITE, whatsappLink } from "../lib/site";

const LINES = [
  {
    slug: "termica",
    label: "Linha Térmica",
    text: "Copos, canecas e garrafas térmicas em inox para uso pessoal e brindes corporativos.",
    icon: Flame,
    image: "/images/products/ref-002.png",
  },
  {
    slug: "chimarrao",
    label: "Chimarrão & Churrasco",
    text: "Cuias, bombas, kits e tábuas que unem tradição, utilidade e personalização.",
    icon: Gift,
    image: "/images/products/ref-027.png",
  },
  {
    slug: "corporativa",
    label: "Linha Corporativa",
    text: "Brindes para empresas, eventos, equipes e ações promocionais com a sua marca.",
    icon: Layers,
    image: "/images/products/ref-039.png",
  },
];

const STEPS = [
  { n: "01", title: "Escolha", text: "Selecione os produtos do catálogo e adicione ao seu orçamento." },
  { n: "02", title: "Personalize", text: "Envie nome, frase, logo ou uma referência de arte." },
  { n: "03", title: "Orçamento", text: "Recebemos o pedido e respondemos com valores e prazo pelo WhatsApp." },
  { n: "04", title: "Produção", text: "Após aprovação e pagamento, gravamos e preparamos seu pedido." },
];

const MARQUEE = [
  "Gravação a laser",
  "Sublimação",
  "Brindes corporativos",
  "Kits para eventos",
  "Presentes personalizados",
  "Chapecó · SC",
];

export default function Index() {
  const featured = useProducts({ featuredOnly: true });
  const testimonials = useTestimonials();

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden">
        <div className="glow -top-40 left-[-10%] size-[42rem]" />
        <div className="glow right-[-14%] top-24 size-[34rem]" />

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:pt-24 lg:pb-28">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] text-gold">
                <Sparkles className="size-3" /> Catálogo 2026
              </span>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-6 text-[clamp(2.6rem,6.4vw,4.6rem)] leading-[0.98]">
                Brindes <span className="gold-text">personalizados</span> que marcam quem recebe.
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/70 sm:text-base">
                Criamos presentes e produtos personalizados para valorizar marcas, presentear pessoas
                especiais e tornar cada momento mais memorável. Nome, frase, logo ou arte — gravados
                com acabamento impecável.
              </p>
            </Reveal>

            <Reveal delay={270}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link to="/catalogo" className="btn btn-gold">
                  Ver catálogo <ArrowRight className="size-4" />
                </Link>
                <a
                  href={whatsappLink(
                    "Olá! Vim pelo site e gostaria de um orçamento de brindes personalizados.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  <MessageCircle className="size-4" /> Fazer orçamento
                </a>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-[color:var(--line)] pt-7">
                {[
                  { value: "51", label: "produtos no catálogo" },
                  { value: "3", label: "linhas completas" },
                  { value: "1 dia", label: "resposta do orçamento" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-2xl text-gold sm:text-3xl">{stat.value}</dt>
                    <dd className="mt-1 text-[11px] uppercase leading-snug tracking-wider text-muted">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={220} className="relative">
            <div className="relative mx-auto max-w-[520px]">
              <div className="absolute -inset-3 rounded-[28px] border border-gold/12" />
              <img
                src="/images/hero.jpg"
                alt="Brindes personalizados House Laser"
                className="relative w-full rounded-[22px] border border-gold/20 object-cover shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]"
              />
              <div className="card absolute -bottom-6 -left-4 flex items-center gap-3 px-4 py-3 backdrop-blur-xl sm:-left-8">
                <BadgeCheck className="size-5 text-gold" />
                <span className="text-xs leading-tight text-cream/85">
                  Acabamento premium
                  <span className="block text-[10px] text-muted">gravação a laser de precisão</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* marquee */}
        <div className="relative border-y border-[color:var(--line)] bg-ink-3/80 py-4">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {MARQUEE.map((word) => (
                  <span
                    key={`${copy}-${word}`}
                    className="flex items-center gap-6 px-6 font-display text-sm tracking-[0.12em] text-cream/45 sm:text-base"
                  >
                    {word}
                    <span className="size-1 rounded-full bg-gold/60" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SOBRE ---------------- */}
      <section id="sobre" className="relative overflow-hidden py-24 lg:py-32">
        <div className="glow left-[45%] top-10 size-[30rem]" />
        <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative">
              <img
                src="/images/gift.jpg"
                alt="Presente personalizado House Laser"
                className="w-full rounded-[22px] border border-gold/15 object-cover"
              />
              <div className="card absolute -right-3 bottom-6 max-w-[170px] p-4 backdrop-blur-xl sm:-right-6">
                <p className="font-display text-3xl text-gold">100%</p>
                <p className="mt-1 text-[11px] leading-snug text-muted">
                  dos produtos personalizados sob medida para você
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Sobre a House Laser</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.1rem)] leading-[1.05]">
                Sua marca em <span className="gold-text">cada detalhe.</span>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/70">
                Personalização que transforma produtos em experiências. Trabalhamos com qualidade,
                criatividade e atenção ao detalhe para diferentes ocasiões — do presente individual ao
                pedido corporativo em grande volume.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { icon: Sparkles, title: "Personalização", text: "Nome, frase, logo ou arte." },
                { icon: Layers, title: "Variedade", text: "Opções para presentes e empresas." },
                { icon: BadgeCheck, title: "Acabamento", text: "Detalhes que valorizam o produto." },
              ].map((item, index) => (
                <Reveal key={item.title} delay={220 + index * 90}>
                  <div className="card h-full p-5 transition-colors hover:border-[color:var(--line-strong)]">
                    <item.icon className="size-5 text-gold" />
                    <h3 className="mt-4 font-display text-base text-cream">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- LINHAS ---------------- */}
      <section className="relative border-y border-[color:var(--line)] bg-ink-3/70 py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Nossas linhas</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] leading-tight">
              Três linhas, uma infinidade de possibilidades.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {LINES.map((line, index) => (
              <Reveal key={line.slug} delay={index * 110}>
                <Link
                  to={`/catalogo?cat=${line.slug}`}
                  className="card group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-[color:var(--line-strong)]"
                >
                  <div className="relative h-52 overflow-hidden product-surface">
                    <img
                      src={line.image}
                      alt={line.label}
                      loading="lazy"
                      className="absolute inset-0 size-full object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <line.icon className="size-5 text-gold" />
                    <h3 className="mt-4 font-display text-xl text-cream group-hover:text-gold-soft">
                      {line.label}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{line.text}</p>
                    <span className="mt-6 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold">
                      Ver produtos <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- DESTAQUES ---------------- */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal>
                <p className="eyebrow">Mais pedidos</p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-tight">
                  Destaques do catálogo
                </h2>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <Link to="/catalogo" className="btn btn-outline btn-sm">
                Ver todos os 51 produtos <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12">
            {featured.isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                {(featured.data ?? []).slice(0, 8).map((product, index) => (
                  <Reveal key={product.ref} delay={index * 60}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- PROCESSO ---------------- */}
      <section className="relative overflow-hidden border-y border-[color:var(--line)] bg-ink-3/70 py-24 lg:py-28">
        <div className="glow right-[-10%] top-0 size-[32rem]" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Seu projeto começa aqui</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] leading-tight">
              Escolha o produto. Envie sua ideia. <span className="gold-text">Personalize.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Reveal key={step.n} delay={index * 110}>
                <div className="relative h-full border-t border-[color:var(--line-strong)] pt-6">
                  <span className="font-display text-4xl text-gold/25">{step.n}</span>
                  <h3 className="mt-3 font-display text-lg text-cream">{step.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={420}>
            <div className="mt-14 flex flex-wrap items-center gap-4 rounded-[20px] border border-gold/20 bg-gradient-to-r from-gold/[0.07] to-transparent p-6 sm:p-8">
              <Truck className="size-6 shrink-0 text-gold" />
              <p className="flex-1 text-sm leading-relaxed text-cream/80">
                Atendemos Chapecó e região com entrega combinada, e enviamos para todo o Brasil.
                Pedidos corporativos têm condições especiais por volume.
              </p>
              <a
                href={whatsappLink("Olá! Quero saber sobre prazos e condições para pedidos corporativos.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm"
              >
                Falar com um consultor
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- DEPOIMENTOS ---------------- */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Quem já personalizou</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-tight">
              Histórias que saíram da nossa máquina
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {(testimonials.data ?? []).map((item, index) => (
              <Reveal key={item.id} delay={index * 90}>
                <figure className="card h-full p-6 sm:p-7">
                  <Quote className="size-6 text-gold/50" />
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-cream/80">
                    {item.message}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-[color:var(--line)] pt-5">
                    <span>
                      <span className="block font-display text-[15px] text-cream">{item.name}</span>
                      <span className="text-[11px] text-muted">{item.role}</span>
                    </span>
                    <span className="flex gap-0.5">
                      {Array.from({ length: item.rating }).map((_, starIndex) => (
                        <Star key={starIndex} className="size-3.5 fill-gold text-gold" />
                      ))}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA FINAL ---------------- */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="glow left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2" />
        <div className="relative mx-auto max-w-[900px] px-5 text-center sm:px-8">
          <Reveal>
            <img src="/images/logo.png" alt="House Laser" className="mx-auto size-16" />
          </Reveal>
          <Reveal delay={90}>
            <h2 className="mt-8 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04]">
              Personalize. Surpreenda. <span className="gold-text">Marque.</span>
            </h2>
          </Reveal>
          <Reveal delay={170}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-cream/70">
              Monte seu orçamento pelo site em poucos cliques ou fale direto com a nossa equipe pelo
              WhatsApp. O valor e a forma de pagamento são combinados direto na conversa.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/catalogo" className="btn btn-gold">
                Montar meu orçamento <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappLink("Olá! Vim pelo site da House Laser.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <MessageCircle className="size-4" /> {SITE.whatsappPrimaryLabel}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
