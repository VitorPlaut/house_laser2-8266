import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { formatPrice } from "../lib/site";

export type ProductCardData = {
  ref: string;
  name: string;
  category: string;
  imageUrl: string;
  priceCents: number | null;
  featured?: boolean;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link
      to={`/produto/${product.ref}`}
      className="card group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--line-strong)] hover:shadow-[0_26px_60px_-30px_rgba(227,179,79,0.4)]"
    >
      <div className="relative aspect-square overflow-hidden product-surface">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 size-full object-contain p-6 transition-transform duration-700 group-hover:scale-[1.07]"
        />
        {product.featured && (
          <span className="absolute left-3.5 top-3.5 rounded-full border border-gold/40 bg-ink/70 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-gold backdrop-blur">
            Destaque
          </span>
        )}
        <span className="absolute right-3.5 top-3.5 font-display text-[11px] tracking-widest text-muted/80">
          {product.ref}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-[15px] leading-snug text-cream transition-colors group-hover:text-gold-soft sm:text-base">
          {product.name}
        </h3>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <span
            className={`text-sm ${product.priceCents === null ? "text-muted" : "gold-text font-medium"}`}
          >
            {formatPrice(product.priceCents)}
          </span>
          <span className="flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-cream/55 transition-colors group-hover:text-gold">
            Personalizar <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
