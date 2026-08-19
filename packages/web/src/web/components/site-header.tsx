import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, ShoppingCart, X } from "lucide-react";
import { cartCount, useCart } from "../lib/cart";
import { SITE, whatsappLink } from "../lib/site";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const count = cartCount(useCart());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? "border-b border-[color:var(--line)] bg-ink/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <img src="/images/logo.png" alt="House Laser" className="size-9 shrink-0 sm:size-10" />
          <span className="leading-none">
            <span className="block font-display text-[15px] tracking-tight text-cream sm:text-[17px]">HOUSE LASER</span>
            <span className="mt-0.5 block text-[9px] uppercase tracking-[0.28em] text-gold">
              Personalizados
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = item.href === "/" ? location === "/" : location.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={`text-[13px] tracking-wide transition-colors ${
                  active ? "text-gold" : "text-cream/72 hover:text-cream"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/carrinho"
            className="relative grid size-10 place-items-center rounded-full border border-[color:var(--line)] text-cream/85 transition hover:border-gold hover:text-gold"
            aria-label="Ver carrinho de orçamento"
          >
            <ShoppingCart className="size-[18px]" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-semibold text-ink">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>

          <a
            href={whatsappLink("Olá! Gostaria de um orçamento de brindes personalizados.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-gold btn-sm btn-desktop-only"
          >
            Orçamento
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-[color:var(--line)] text-cream md:hidden"
            aria-label="Abrir menu"
          >
            {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[color:var(--line)] bg-ink/97 backdrop-blur-xl md:hidden">
          <nav className="mx-auto flex max-w-[1240px] flex-col px-5 py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="border-b border-[color:var(--line)] py-3.5 text-sm text-cream/85 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink("Olá! Gostaria de um orçamento de brindes personalizados.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold mt-4 mb-2"
            >
              Falar no WhatsApp · {SITE.whatsappPrimaryLabel}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
