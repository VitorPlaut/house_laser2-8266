import { useEffect, useMemo, useState } from "react";
import { useSearch } from "wouter";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Reveal } from "../components/reveal";
import { ProductCard } from "../components/product-card";
import { ProductGridSkeleton } from "../components/loader";
import { useCategories, useProducts } from "../queries/products";
import { whatsappLink } from "../lib/site";

export default function Catalogo() {
  const search = useSearch();
  const initial = useMemo(() => new URLSearchParams(search), [search]);

  const [category, setCategory] = useState(initial.get("categoria") ?? "todos");
  const [term, setTerm] = useState(initial.get("busca") ?? "");
  const [debounced, setDebounced] = useState(term);

  useEffect(() => {
    const next = initial.get("categoria") ?? "todos";
    setCategory(next);
  }, [initial]);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(term), 220);
    return () => clearTimeout(timer);
  }, [term]);

  const categories = useCategories();
  const products = useProducts({ category, search: debounced });

  const tabs = [{ slug: "todos", label: "Todos" }, ...(categories.data ?? [])];
  const list = products.data ?? [];

  return (
    <>
      <section className="relative overflow-hidden border-b border-[color:var(--line)]">
        <div className="glow -top-32 left-[-8%] size-[34rem]" />
        <div className="relative mx-auto max-w-[1240px] px-5 pt-14 pb-10 sm:px-8 lg:pt-20">
          <Reveal>
            <span className="eyebrow">Catálogo 2026</span>
            <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
              Todos os nossos <span className="gold-text">personalizados</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-cream/70">
              Navegue pelas linhas, busque por nome ou pela referência do produto. Cada item pode ser
              gravado com nome, frase, logo ou arte própria.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8">
        {/* filtros */}
        <div className="sticky top-[70px] z-30 -mx-5 mb-9 border-b border-[color:var(--line)] bg-ink/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <SlidersHorizontal className="mr-1 size-3.5 text-gold" />
              {tabs.map((tab) => (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setCategory(tab.slug)}
                  className={`rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition ${
                    category === tab.slug
                      ? "border-gold bg-gold text-ink"
                      : "border-[color:var(--line)] text-cream/70 hover:border-gold/60 hover:text-cream"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                value={term}
                onChange={(event) => setTerm(event.target.value)}
                placeholder="Buscar por nome ou ref (ex.: 012)"
                className="field field-search has-clear"
                aria-label="Buscar produtos"
              />
              {term && (
                <button
                  type="button"
                  onClick={() => setTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition hover:text-gold"
                  aria-label="Limpar busca"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {products.isLoading ? (
          <ProductGridSkeleton count={12} />
        ) : list.length === 0 ? (
          <div className="card mx-auto max-w-lg px-8 py-14 text-center">
            <h3 className="font-display text-xl text-cream">Nenhum produto encontrado</h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/65">
              Não achamos nada para “{debounced}”. Fale com a gente — produzimos também itens sob
              demanda e artes exclusivas.
            </p>
            <a
              href={whatsappLink(`Olá! Estou procurando: ${debounced || "um produto personalizado"}`)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold mt-7"
            >
              Pedir pelo WhatsApp
            </a>
          </div>
        ) : (
          <>
            <p className="mb-5 text-[11px] uppercase tracking-[0.18em] text-muted">
              {list.length} {list.length === 1 ? "produto" : "produtos"}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {list.map((product, index) => (
                <Reveal key={product.ref} delay={Math.min(index, 8) * 50} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
