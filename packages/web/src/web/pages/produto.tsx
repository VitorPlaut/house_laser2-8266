import { useEffect, useRef, useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import {
  ArrowLeft,
  Check,
  Loader2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  Upload,
  X,
} from "lucide-react";
import { Reveal } from "../components/reveal";
import { ProductCard } from "../components/product-card";
import { Loader } from "../components/loader";
import { useProduct } from "../queries/products";
import { usePresignUpload } from "../queries/quotes";
import { cart } from "../lib/cart";
import { artLink, CATEGORY_LABELS, formatPrice, orderMessage, whatsappLink } from "../lib/site";

const PERKS = [
  { icon: Sparkles, text: "Gravação a laser com acabamento premium" },
  { icon: ShieldCheck, text: "Aprovação da arte antes da produção" },
  { icon: Truck, text: "Envio para todo o Brasil e retirada em Chapecó" },
];

export default function Produto() {
  const params = useParams<{ ref: string }>();
  const [, navigate] = useLocation();
  const { data, isLoading, isError } = useProduct(params.ref ?? "");
  const presign = usePresignUpload();
  const fileInput = useRef<HTMLInputElement | null>(null);

  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phrase, setPhrase] = useState("");
  const [artFileKey, setArtFileKey] = useState("");
  const [artFileName, setArtFileName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(data?.product.minQty ?? 1);
    setName("");
    setPhrase("");
    setArtFileKey("");
    setArtFileName("");
    setAdded(false);
  }, [data?.product.ref, data?.product.minQty]);

  if (isLoading) return <Loader label="Carregando produto..." />;

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-lg px-5 py-28 text-center">
        <h1 className="font-display text-3xl">Produto não encontrado</h1>
        <p className="mt-4 text-sm text-cream/65">
          A referência “{params.ref}” não existe ou saiu do catálogo.
        </p>
        <Link to="/catalogo" className="btn btn-gold mt-8">
          Voltar ao catálogo
        </Link>
      </div>
    );
  }

  const { product, related } = data;

  const personalization = [
    name.trim() && `Nome/Texto: ${name.trim()}`,
    phrase.trim() && `Frase: ${phrase.trim()}`,
  ]
    .filter(Boolean)
    .join(" | ");

  async function handleFile(file: File) {
    setUploadError("");
    if (file.size > 12 * 1024 * 1024) {
      setUploadError("Arquivo muito grande. Máximo de 12 MB.");
      return;
    }
    setUploading(true);
    try {
      const { url, key } = await presign.mutateAsync({
        filename: file.name,
        contentType: file.type || "application/octet-stream",
      });
      const response = await fetch(url, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type || "application/octet-stream" },
      });
      if (!response.ok) throw new Error("upload falhou");
      setArtFileKey(key);
      setArtFileName(file.name);
    } catch {
      setUploadError("Não foi possível enviar o arquivo. Você pode mandar a arte pelo WhatsApp.");
    } finally {
      setUploading(false);
    }
  }

  function addToCart(goToCart: boolean) {
    cart.add({
      ref: product.ref,
      name: product.name,
      imageUrl: product.imageUrl,
      priceCents: product.priceCents,
      quantity,
      personalization,
      artFileKey,
      artFileName,
    });
    if (goToCart) {
      navigate("/carrinho");
      return;
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2600);
  }

  const waMessage = orderMessage({
    customerName: "(pelo site)",
    items: [
      {
        ref: product.ref,
        name: product.name,
        quantity,
        personalization,
        artFileKey,
        artFileName,
      },
    ],
  });

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow -top-40 right-[-12%] size-[36rem]" />

        <div className="relative mx-auto max-w-[1240px] px-5 pt-8 sm:px-8">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted transition hover:text-gold"
          >
            <ArrowLeft className="size-3.5" /> Catálogo
          </Link>
        </div>

        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 pt-7 pb-16 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:pb-24">
          {/* imagem */}
          <Reveal>
            <div className="card sticky top-24 overflow-hidden">
              <div className="relative aspect-square product-surface">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="absolute inset-0 size-full object-contain p-10"
                />
                <span className="absolute left-5 top-5 rounded-full border border-gold/30 bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur">
                  Ref {product.ref}
                </span>
              </div>
              <div className="grid grid-cols-3 divide-x divide-[color:var(--line)] border-t border-[color:var(--line)]">
                {PERKS.map((perk) => (
                  <div key={perk.text} className="flex flex-col items-center gap-2 px-3 py-5 text-center">
                    <perk.icon className="size-4 text-gold" />
                    <span className="text-[10px] leading-snug text-cream/60">{perk.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* infos + personalização */}
          <div>
            <Reveal delay={80}>
              <span className="eyebrow">{CATEGORY_LABELS[product.category] ?? product.category}</span>
              <h1 className="mt-4 text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.06]">{product.name}</h1>
              <p className="mt-5 text-[15px] leading-relaxed text-cream/70">{product.description}</p>

              <div className="mt-7 flex flex-wrap items-end gap-4">
                <span
                  className={`text-[28px] leading-none ${product.priceCents === null ? "text-cream/80 font-display" : "gold-text font-medium"}`}
                >
                  {formatPrice(product.priceCents)}
                </span>
                {product.priceCents === null && (
                  <span className="pb-1 text-xs text-muted">
                    Valor conforme quantidade e tipo de personalização
                  </span>
                )}
                {product.minQty > 1 && (
                  <span className="pb-1 text-xs text-muted">Pedido mínimo: {product.minQty} un.</span>
                )}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card mt-9 p-6 sm:p-7">
                <h2 className="flex items-center gap-2 font-display text-lg text-cream">
                  <Sparkles className="size-4 text-gold" /> Personalize seu produto
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Preencha o que quiser gravar. Enviamos o layout para aprovação antes de produzir.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="p-name">
                      Nome ou texto
                    </label>
                    <input
                      id="p-name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      maxLength={60}
                      placeholder="Ex.: Vitor Plaut"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="p-phrase">
                      Frase / data (opcional)
                    </label>
                    <input
                      id="p-phrase"
                      value={phrase}
                      onChange={(event) => setPhrase(event.target.value)}
                      maxLength={90}
                      placeholder="Ex.: Feliz aniversário — 2026"
                      className="field"
                    />
                  </div>
                </div>

                {/* upload */}
                <div className="mt-5">
                  <span className="field-label">Logo ou arte (PNG, JPG, PDF, SVG)</span>
                  <input
                    ref={fileInput}
                    type="file"
                    accept="image/*,.pdf,.svg,.ai,.cdr"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) void handleFile(file);
                      event.target.value = "";
                    }}
                  />
                  {artFileKey ? (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-gold/30 bg-gold/[0.05] px-4 py-3">
                      <span className="flex items-center gap-2 truncate text-sm text-cream/85">
                        <Check className="size-4 shrink-0 text-gold" />
                        <span className="truncate">{artFileName}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setArtFileKey("");
                          setArtFileName("");
                        }}
                        className="shrink-0 text-muted transition hover:text-gold"
                        aria-label="Remover arquivo"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInput.current?.click()}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[color:var(--line-strong)] px-4 py-5 text-sm text-cream/70 transition hover:border-gold hover:text-gold disabled:opacity-60"
                    >
                      {uploading ? (
                        <>
                          <Loader2 className="size-4 animate-spin" /> Enviando arquivo...
                        </>
                      ) : (
                        <>
                          <Upload className="size-4" /> Enviar minha arte
                        </>
                      )}
                    </button>
                  )}
                  {artFileKey && (
                    <a
                      href={artLink(artFileKey)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block text-[11px] text-gold underline underline-offset-2"
                    >
                      Conferir arquivo enviado
                    </a>
                  )}
                  {uploadError && <p className="mt-2 text-xs text-red-500">{uploadError}</p>}
                </div>

                {/* quantidade */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <span className="field-label mb-0">Quantidade</span>
                  <div className="flex items-center gap-1 rounded-full border border-[color:var(--line)] p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.max(product.minQty, value - 1))}
                      className="grid size-9 place-items-center rounded-full text-cream/80 transition hover:bg-gold/10 hover:text-gold"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus className="size-4" />
                    </button>
                    <input
                      value={quantity}
                      onChange={(event) => {
                        const parsed = Number(event.target.value.replace(/\D/g, ""));
                        setQuantity(parsed > 0 ? parsed : 1);
                      }}
                      className="w-14 bg-transparent text-center text-sm text-cream outline-none"
                      aria-label="Quantidade"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => value + 1)}
                      className="grid size-9 place-items-center rounded-full text-cream/80 transition hover:bg-gold/10 hover:text-gold"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => addToCart(true)} className="btn btn-gold flex-1">
                    <ShoppingCart className="size-4" /> Adicionar e fechar pedido
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(false)}
                    className="btn btn-outline flex-1"
                  >
                    {added ? (
                      <>
                        <Check className="size-4 text-gold" /> Adicionado
                      </>
                    ) : (
                      "Continuar comprando"
                    )}
                  </button>
                </div>

                <a
                  href={whatsappLink(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 text-xs text-cream/60 transition hover:text-gold"
                >
                  <MessageCircle className="size-3.5" /> Preferir falar direto? Chame no WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-[color:var(--line)]">
          <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20">
            <Reveal>
              <span className="eyebrow">Combina com</span>
              <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.3rem)]">
                Outros itens da <span className="gold-text">mesma linha</span>
              </h2>
            </Reveal>
            <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((item, index) => (
                <Reveal key={item.ref} delay={index * 60} className="h-full">
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
