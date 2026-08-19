import { Link } from "wouter";
import {
  ArrowRight,
  Gem,
  Heart,
  MessageCircle,
  Quote,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import { Reveal } from "../components/reveal";
import { useTestimonials } from "../queries/testimonials";
import { SITE, whatsappLink } from "../lib/site";

const VALUES = [
  {
    icon: Gem,
    title: "Acabamento premium",
    text: "Gravação a laser precisa, testada peça por peça antes de sair da produção.",
  },
  {
    icon: Heart,
    title: "Feito com afeto",
    text: "Cada nome, data ou frase é tratado como o detalhe que vai marcar alguém.",
  },
  {
    icon: Target,
    title: "Prazo cumprido",
    text: "Combinamos a data na aprovação da arte e entregamos dentro do combinado.",
  },
  {
    icon: Users,
    title: "Do 1 ao 1.000",
    text: "Atendemos presente único e também grandes volumes corporativos.",
  },
];

const NUMBERS = [
  { value: "51", label: "produtos no catálogo 2026" },
  { value: "3", label: "linhas: térmica, chimarrão e corporativa" },
  { value: "100%", label: "artes aprovadas antes de gravar" },
  { value: "SC", label: "de Chapecó para todo o Brasil" },
];

const PORTFOLIO = [
  "/images/products/ref-002.png",
  "/images/products/ref-014.png",
  "/images/products/ref-023.png",
  "/images/products/ref-031.png",
  "/images/products/ref-040.png",
  "/images/products/ref-047.png",
];

export default function Sobre() {
  const testimonials = useTestimonials();

  return (
    <>
      {/* intro */}
      <section className="relative overflow-hidden border-b border-[color:var(--line)]">
        <div className="glow -top-36 right-[-10%] size-[38rem]" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20 lg:pb-24">
          <div>
            <Reveal>
              <span className="eyebrow">Sobre a House Laser</span>
              <h1 className="mt-4 text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.02]">
                Transformamos objetos comuns em <span className="gold-text">memórias</span>
              </h1>
            </Reveal>
            <Reveal delay={90}>
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-cream/70">
                <p>
                  A House Laser nasceu em Chapecó, Santa Catarina, com uma ideia simples: um presente
                  personalizado vale muito mais do que um presente qualquer. Um nome gravado, uma data,
                  uma frase — é isso que transforma um copo, uma cuia ou uma tábua em lembrança.
                </p>
                <p>
                  Trabalhamos com gravação a laser e sublimação em inox, madeira, couro e acrílico.
                  Atendemos quem quer surpreender alguém e também empresas que precisam de brindes com
                  identidade — do kit de boas-vindas ao brinde de fim de ano.
                </p>
                <p>
                  Cada pedido passa por aprovação de arte antes da produção. Nada é gravado sem o seu
                  “pode ir”.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/catalogo" className="btn btn-gold">
                  Ver catálogo <ArrowRight className="size-4" />
                </Link>
                <a
                  href={whatsappLink("Olá! Quero saber mais sobre a House Laser.")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  <MessageCircle className="size-4" /> Conversar
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div className="card overflow-hidden">
                <img src="/images/hero.jpg" alt="Produtos personalizados House Laser" className="w-full" />
              </div>
              <div className="card absolute -bottom-6 -left-4 hidden max-w-[190px] p-4 backdrop-blur sm:block">
                <Sparkles className="size-4 text-gold" />
                <p className="mt-2 text-xs leading-relaxed text-cream/75">
                  Catálogo 2026 com 51 itens prontos para personalizar.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* números */}
      <section className="border-b border-[color:var(--line)]">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {NUMBERS.map((item, index) => (
            <Reveal key={item.label} delay={index * 70}>
              <div className="text-center lg:text-left">
                <span className="gold-text font-display text-4xl">{item.value}</span>
                <p className="mt-2 text-xs leading-relaxed text-cream/60">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* valores */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <span className="eyebrow">Como trabalhamos</span>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.7rem,3.4vw,2.6rem)] leading-tight">
            Quatro compromissos em <span className="gold-text">cada pedido</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, index) => (
            <Reveal key={value.title} delay={index * 70} className="h-full">
              <div className="card h-full p-6">
                <span className="grid size-11 place-items-center rounded-full bg-gold/10 text-gold">
                  <value.icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg text-cream">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">{value.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* portfólio */}
      <section className="border-y border-[color:var(--line)] bg-ink-3/70">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-24">
          <Reveal>
            <span className="eyebrow">Portfólio</span>
            <h2 className="mt-3 max-w-2xl text-[clamp(1.7rem,3.4vw,2.6rem)] leading-tight">
              Alguns trabalhos que <span className="gold-text">saíram da nossa mesa</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-5">
            {PORTFOLIO.map((image, index) => (
              <Reveal key={image} delay={index * 60}>
                <div className="card group relative aspect-[4/3] overflow-hidden product-surface">
                  <img
                    src={image}
                    alt="Produto personalizado House Laser"
                    loading="lazy"
                    className="absolute inset-0 size-full object-contain p-6 transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p className="mt-8 text-center text-xs text-muted">
              Mais projetos no Instagram{" "}
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="text-gold transition hover:text-gold-soft"
              >
                @{SITE.instagram}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* depoimentos */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-24">
        <Reveal>
          <span className="eyebrow">Depoimentos</span>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.7rem,3.4vw,2.6rem)] leading-tight">
            Quem já <span className="gold-text">personalizou com a gente</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {(testimonials.data ?? []).map((item, index) => (
            <Reveal key={item.id} delay={index * 70} className="h-full">
              <figure className="card h-full p-6">
                <Quote className="size-5 text-gold/70" />
                <blockquote className="mt-4 text-sm leading-relaxed text-cream/75">
                  “{item.message}”
                </blockquote>
                <figcaption className="mt-5 border-t border-[color:var(--line)] pt-4">
                  <span className="block font-display text-[15px] text-cream">{item.name}</span>
                  {item.role && <span className="block text-[11px] text-muted">{item.role}</span>}
                  <span className="mt-2 flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, star) => (
                      <Star key={star} className="size-3 fill-gold text-gold" />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* cta */}
      <section className="relative overflow-hidden border-t border-[color:var(--line)]">
        <div className="glow -bottom-40 left-1/2 size-[36rem] -translate-x-1/2" />
        <div className="relative mx-auto max-w-2xl px-5 py-20 text-center sm:px-8 lg:py-28">
          <Reveal>
            <h2 className="text-[clamp(1.9rem,4.4vw,3rem)] leading-tight">
              Sua ideia, <span className="gold-text">nossa gravação</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-cream/70">
              Conte o que você tem em mente e a gente resolve o resto — arte, produção e entrega.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/catalogo" className="btn btn-gold">
                Montar meu pedido <ArrowRight className="size-4" />
              </Link>
              <Link to="/contato" className="btn btn-outline">
                Falar com a equipe
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
