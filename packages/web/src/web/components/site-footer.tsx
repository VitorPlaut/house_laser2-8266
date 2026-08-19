import { Link } from "wouter";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE, whatsappLink } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[color:var(--line)] bg-ink-3/70">
      <div className="glow -left-24 bottom-[-8rem] size-[26rem]" />
      <div className="relative mx-auto max-w-[1240px] px-5 pt-16 pb-8 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/logo.png" alt="House Laser" className="size-12" />
              <span>
                <span className="block font-display text-lg text-cream">HOUSE LASER</span>
                <span className="text-[10px] uppercase tracking-[0.26em] text-gold">Personalizados</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Personalização que transforma produtos em experiências. Brindes, presentes e kits
              corporativos com gravação a laser em Chapecó e região.
            </p>
            <p className="mt-5 text-xs text-muted/70">CNPJ {SITE.cnpj}</p>
          </div>

          <div>
            <p className="eyebrow">Navegar</p>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {[
                { href: "/catalogo", label: "Catálogo completo" },
                { href: "/catalogo?cat=termica", label: "Linha Térmica" },
                { href: "/catalogo?cat=chimarrao", label: "Chimarrão & Churrasco" },
                { href: "/catalogo?cat=corporativa", label: "Linha Corporativa" },
                { href: "/contato", label: "Contato e orçamento" },
                { href: "/pedido", label: "Consultar meu pedido" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Contato</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li>
                <a
                  href={whatsappLink("Olá! Gostaria de um orçamento.", SITE.whatsappPrimary)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Phone className="size-4 text-gold" /> {SITE.whatsappPrimaryLabel}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Olá! Gostaria de um orçamento.", SITE.whatsappSecondary)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Phone className="size-4 text-gold" /> {SITE.whatsappSecondaryLabel}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Mail className="size-4 text-gold" /> {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Instagram className="size-4 text-gold" /> @{SITE.instagram}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> {SITE.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-12" />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[11px] text-muted/70 sm:flex-row">
          <p>© {new Date().getFullYear()} House Laser. Todos os direitos reservados.</p>
          <p className="flex items-center gap-4">
            <span>Pagamento combinado pelo WhatsApp · Pix, cartão ou dinheiro</span>
            <Link to="/admin" className="transition-colors hover:text-gold">
              Área administrativa
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
