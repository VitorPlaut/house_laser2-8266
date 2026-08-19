import { useEffect, useMemo, useState } from "react";
import {
  BadgeDollarSign,
  Check,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageSquareQuote,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { Loader } from "../components/loader";
import {
  getAdminToken,
  setAdminToken,
  useAdminCheck,
  useAdminLogin,
  useAdminMessages,
  useAdminOverview,
  useAdminProducts,
  useAdminQuotes,
  useAdminRefresh,
  useAdminTestimonials,
  useDeleteProduct,
  useDeleteTestimonial,
  useMarkMessage,
  useSaveProduct,
  useSaveTestimonial,
  useSetPrice,
  useUpdateQuote,
} from "../queries/admin";
import { CATEGORY_LABELS, formatPrice, STATUS_LABELS } from "../lib/site";

type Tab = "resumo" | "produtos" | "pedidos" | "depoimentos" | "mensagens";

const TABS: Array<{ id: Tab; label: string; icon: typeof Package }> = [
  { id: "resumo", label: "Resumo", icon: LayoutDashboard },
  { id: "produtos", label: "Produtos e preços", icon: Package },
  { id: "pedidos", label: "Pedidos", icon: ShoppingCart },
  { id: "depoimentos", label: "Depoimentos", icon: MessageSquareQuote },
  { id: "mensagens", label: "Mensagens", icon: Inbox },
];

const STATUS_OPTIONS = Object.keys(STATUS_LABELS);

function toReais(cents: number | null) {
  return cents === null ? "" : (cents / 100).toFixed(2).replace(".", ",");
}

function toCents(value: string): number | null {
  const clean = value.replace(/\s/g, "").replace(/\./g, "").replace(",", ".");
  if (!clean) return null;
  const parsed = Number(clean);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return Math.round(parsed * 100);
}

function formatDate(value: string | Date) {
  return new Date(value).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

/* ------------------------------- LOGIN ------------------------------- */

function Login({ onSuccess }: { onSuccess: (token: string) => void }) {
  const login = useAdminLogin();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    try {
      const result = await login.mutateAsync({ password });
      onSuccess(result.token);
    } catch {
      setError("Senha incorreta.");
    }
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-24 sm:py-32">
      <div className="card p-8">
        <div className="flex items-center gap-3">
          <img src="/images/logo.png" alt="House Laser" className="size-11" />
          <div>
            <h1 className="font-display text-lg text-cream">Painel House Laser</h1>
            <p className="text-[11px] uppercase tracking-[0.16em] text-gold">Área restrita</p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-8">
          <label className="field-label" htmlFor="admin-pass">
            Senha de acesso
          </label>
          <input
            id="admin-pass"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="field"
            autoFocus
            required
          />
          {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
          <button type="submit" disabled={login.isPending} className="btn btn-gold mt-6 w-full">
            {login.isPending ? <Loader2 className="size-4 animate-spin" /> : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ------------------------------- RESUMO ------------------------------- */

function Resumo({ token }: { token: string }) {
  const overview = useAdminOverview(token);
  if (overview.isLoading) return <Loader />;
  const data = overview.data;
  if (!data) return null;

  const cards = [
    { label: "Pedidos recebidos", value: String(data.totals.quotes), icon: ShoppingCart },
    { label: "Aguardando resposta", value: String(data.totals.open), icon: RefreshCw },
    { label: "Pedidos pagos", value: String(data.totals.paid), icon: CreditCard },
    { label: "Total recebido", value: formatPrice(data.totals.paidCents), icon: BadgeDollarSign },
    { label: "Produtos no catálogo", value: String(data.totals.products), icon: Package },
    { label: "Sem preço definido", value: String(data.totals.withoutPrice), icon: Pencil },
    { label: "Mensagens novas", value: String(data.totals.messages), icon: Inbox },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="card p-5">
            <card.icon className="size-4 text-gold" />
            <p className="mt-4 font-display text-2xl text-cream">{card.value}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="card flex items-start gap-3 p-5 text-sm text-cream/75">
        <MessageCircle className="mt-0.5 size-4 shrink-0 text-gold" />
        <span>
          Os pagamentos são combinados <strong className="text-gold">pelo WhatsApp</strong>. O site não
          cobra nada: você recebe o pedido aqui, fecha o valor na conversa e marca como{" "}
          <strong className="text-gold">Pagamento confirmado</strong> quando receber.
        </span>
      </div>
    </div>
  );
}

/* ------------------------------ PRODUTOS ------------------------------ */

type ProductRow = {
  id: number;
  ref: string;
  name: string;
  description: string;
  category: string;
  priceCents: number | null;
  minQty: number;
  imageUrl: string;
  featured: boolean;
  active: boolean;
  sortOrder: number;
};

const EMPTY_PRODUCT: Omit<ProductRow, "id"> = {
  ref: "",
  name: "",
  description: "",
  category: "termica",
  priceCents: null,
  minQty: 1,
  imageUrl: "/images/products/ref-001.png",
  featured: false,
  active: true,
  sortOrder: 999,
};

function Produtos({ token }: { token: string }) {
  const products = useAdminProducts(token);
  const setPrice = useSetPrice();
  const saveProduct = useSaveProduct();
  const deleteProduct = useDeleteProduct();
  const refresh = useAdminRefresh();

  const [term, setTerm] = useState("");
  const [prices, setPrices] = useState<Record<number, string>>({});
  const [savedId, setSavedId] = useState<number | null>(null);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [creating, setCreating] = useState(false);

  const rows = (products.data ?? []) as ProductRow[];
  const filtered = useMemo(() => {
    const query = term.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((row) => `${row.ref} ${row.name} ${row.category}`.toLowerCase().includes(query));
  }, [rows, term]);

  async function savePrice(row: ProductRow) {
    const raw = prices[row.id] ?? toReais(row.priceCents);
    await setPrice.mutateAsync({ token, id: row.id, priceCents: toCents(raw) });
    refresh();
    setSavedId(row.id);
    setTimeout(() => setSavedId(null), 1800);
  }

  if (products.isLoading) return <Loader />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="Buscar produto ou ref"
            className="field field-search"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing({ id: 0, ...EMPTY_PRODUCT });
            setCreating(true);
          }}
          className="btn btn-outline btn-sm"
        >
          <Plus className="size-3.5" /> Novo produto
        </button>
      </div>

      <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
        {filtered.length} produtos · digite o preço e clique em salvar. Vazio = “Sob consulta”.
      </p>

      <div className="space-y-3">
        {filtered.map((row) => (
          <div key={row.id} className="card flex flex-wrap items-center gap-4 p-4">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-ink-3/60">
              <img
                src={row.imageUrl}
                alt={row.name}
                className="absolute inset-0 size-full object-contain p-1.5"
              />
            </span>

            <div className="min-w-0 flex-1">
              <span className="text-[10px] uppercase tracking-[0.14em] text-gold">Ref {row.ref}</span>
              <p className="truncate font-display text-sm text-cream">{row.name}</p>
              <p className="text-[11px] text-muted">
                {CATEGORY_LABELS[row.category] ?? row.category}
                {row.featured ? " · destaque" : ""}
                {row.active ? "" : " · inativo"}
                {row.minQty > 1 ? ` · mín. ${row.minQty}` : ""}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted">R$</span>
              <input
                value={prices[row.id] ?? toReais(row.priceCents)}
                onChange={(event) =>
                  setPrices((prev) => ({ ...prev, [row.id]: event.target.value }))
                }
                placeholder="0,00"
                className="field w-28 !py-2 !text-sm"
                aria-label={`Preço de ${row.name}`}
              />
              <button
                type="button"
                onClick={() => void savePrice(row)}
                className="btn btn-gold btn-sm"
                disabled={setPrice.isPending}
              >
                {savedId === row.id ? <Check className="size-3.5" /> : "Salvar"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(row);
                  setCreating(false);
                }}
                className="grid size-9 place-items-center rounded-full border border-[color:var(--line)] text-cream/75 transition hover:border-gold hover:text-gold"
                aria-label="Editar produto"
              >
                <Pencil className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!window.confirm(`Excluir ${row.ref} — ${row.name}?`)) return;
                  void deleteProduct.mutateAsync({ token, id: row.id }).then(refresh);
                }}
                className="grid size-9 place-items-center rounded-full border border-[color:var(--line)] text-cream/60 transition hover:border-red-500/60 hover:text-red-600"
                aria-label="Excluir produto"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <ProductModal
          token={token}
          row={editing}
          creating={creating}
          saving={saveProduct.isPending}
          onClose={() => setEditing(null)}
          onSave={async (data) => {
            await saveProduct.mutateAsync({ token, id: creating ? null : editing.id, data });
            refresh();
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}

function ProductModal({
  row,
  creating,
  saving,
  onClose,
  onSave,
}: {
  token: string;
  row: ProductRow;
  creating: boolean;
  saving: boolean;
  onClose: () => void;
  onSave: (data: Omit<ProductRow, "id">) => Promise<void>;
}) {
  const [form, setForm] = useState({ ...row });
  const [priceText, setPriceText] = useState(toReais(row.priceCents));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/85 p-5 backdrop-blur-sm">
      <div className="card my-10 w-full max-w-xl p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-lg text-cream">
            {creating ? "Novo produto" : `Editar ${row.ref}`}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted transition hover:text-gold"
            aria-label="Fechar"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="m-ref">
              Referência
            </label>
            <input
              id="m-ref"
              value={form.ref}
              onChange={(event) => setForm({ ...form, ref: event.target.value })}
              className="field"
            />
          </div>
          <div>
            <label className="field-label" htmlFor="m-cat">
              Categoria
            </label>
            <select
              id="m-cat"
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
              className="field"
            >
              {Object.entries(CATEGORY_LABELS).map(([slug, label]) => (
                <option key={slug} value={slug} className="bg-ink-2">
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="m-name">
              Nome
            </label>
            <input
              id="m-name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="m-desc">
              Descrição
            </label>
            <textarea
              id="m-desc"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              rows={3}
              className="field resize-none"
            />
          </div>
          <div>
            <label className="field-label" htmlFor="m-price">
              Preço (R$)
            </label>
            <input
              id="m-price"
              value={priceText}
              onChange={(event) => setPriceText(event.target.value)}
              placeholder="vazio = sob consulta"
              className="field"
            />
          </div>
          <div>
            <label className="field-label" htmlFor="m-min">
              Quantidade mínima
            </label>
            <input
              id="m-min"
              value={form.minQty}
              onChange={(event) =>
                setForm({ ...form, minQty: Math.max(1, Number(event.target.value.replace(/\D/g, "")) || 1) })
              }
              className="field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="m-img">
              Caminho da imagem
            </label>
            <input
              id="m-img"
              value={form.imageUrl}
              onChange={(event) => setForm({ ...form, imageUrl: event.target.value })}
              className="field"
            />
            <p className="mt-2 text-[11px] text-muted">
              Coloque o arquivo em <code className="text-gold">packages/web/public/images/products/</code>{" "}
              e use o caminho <code className="text-gold">/images/products/arquivo.png</code>.
            </p>
          </div>
          <div className="flex gap-6 sm:col-span-2">
            <label className="flex items-center gap-2 text-sm text-cream/80">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => setForm({ ...form, featured: event.target.checked })}
                className="size-4 accent-[#e3b34f]"
              />
              Destaque na home
            </label>
            <label className="flex items-center gap-2 text-sm text-cream/80">
              <input
                type="checkbox"
                checked={form.active}
                onChange={(event) => setForm({ ...form, active: event.target.checked })}
                className="size-4 accent-[#e3b34f]"
              />
              Visível no site
            </label>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              const { id: _id, ...rest } = form;
              void onSave({ ...rest, priceCents: toCents(priceText) });
            }}
            className="btn btn-gold flex-1"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : "Salvar produto"}
          </button>
          <button type="button" onClick={onClose} className="btn btn-outline flex-1">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- PEDIDOS ------------------------------- */

function Pedidos({ token }: { token: string }) {
  const quotes = useAdminQuotes(token);
  const updateQuote = useUpdateQuote();
  const refresh = useAdminRefresh();
  const [totals, setTotals] = useState<Record<number, string>>({});
  const [feedback, setFeedback] = useState("");

  if (quotes.isLoading) return <Loader />;
  const rows = quotes.data ?? [];

  if (rows.length === 0) {
    return <div className="card p-10 text-center text-sm text-muted">Nenhum pedido ainda.</div>;
  }

  return (
    <div className="space-y-4">
      {feedback && (
        <div className="card border-gold/35 bg-gold/[0.05] p-4 text-sm text-cream/85">{feedback}</div>
      )}

      {rows.map((quote) => (
        <div key={quote.id} className="card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="font-display text-base text-gold">{quote.code}</span>
              <p className="mt-1 text-sm text-cream">{quote.customerName}</p>
              <p className="text-[11px] text-muted">
                {quote.phone}
                {quote.email ? ` · ${quote.email}` : ""}
                {quote.company ? ` · ${quote.company}` : ""}
                {quote.city ? ` · ${quote.city}` : ""}
              </p>
              <p className="mt-1 text-[11px] text-muted">{formatDate(quote.createdAt)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={quote.status}
                onChange={(event) => {
                  void updateQuote
                    .mutateAsync({ token, id: quote.id, status: event.target.value })
                    .then(refresh);
                }}
                className="field !w-auto !py-2 !text-xs"
                aria-label="Status do pedido"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status} className="bg-ink-2">
                    {STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
              {quote.paymentStatus === "approved" && (
                <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-emerald-700">
                  Pago
                </span>
              )}
            </div>
          </div>

          <ul className="mt-4 space-y-1.5 border-t border-[color:var(--line)] pt-4 text-sm">
            {quote.parsedItems.map((item, index) => (
              <li key={`${item.ref}-${index}`} className="text-cream/80">
                {item.quantity}× {item.name}{" "}
                <span className="text-[11px] text-muted">
                  (ref {item.ref}
                  {item.personalization ? ` · ${item.personalization}` : ""})
                </span>
                {item.artFileKey && (
                  <a
                    href={`/api/arte/${item.artFileKey}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-1 inline-flex items-center gap-1 text-[11px] text-gold underline underline-offset-2"
                  >
                    <ExternalLink className="size-3" /> baixar arte
                    {item.artFileName ? ` (${item.artFileName})` : ""}
                  </a>
                )}
              </li>
            ))}
          </ul>

          {quote.notes && (
            <p className="mt-3 text-xs leading-relaxed text-cream/65">
              <span className="text-gold">Obs.:</span> {quote.notes}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[color:var(--line)] pt-4">
            <span className="text-[11px] uppercase tracking-[0.12em] text-muted">Valor total R$</span>
            <input
              value={totals[quote.id] ?? toReais(quote.totalCents)}
              onChange={(event) => setTotals((prev) => ({ ...prev, [quote.id]: event.target.value }))}
              placeholder="0,00"
              className="field w-32 !py-2 !text-sm"
              aria-label="Valor total"
            />
            <button
              type="button"
              disabled={updateQuote.isPending}
              onClick={() => {
                const raw = totals[quote.id] ?? toReais(quote.totalCents);
                void updateQuote
                  .mutateAsync({ token, id: quote.id, totalCents: toCents(raw) })
                  .then(() => {
                    refresh();
                    setFeedback(`Valor do pedido ${quote.code} atualizado.`);
                  });
              }}
              className="btn btn-outline btn-sm"
            >
              Salvar valor
            </button>
            <a
              href={`https://wa.me/55${quote.phone.replace(/\D/g, "").replace(/^55/, "")}?text=${encodeURIComponent(
                `Olá, ${quote.customerName}! Aqui é da House Laser sobre o pedido ${quote.code}.`,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-wa btn-sm"
            >
              <MessageCircle className="size-3.5" /> Responder no WhatsApp
            </a>
            <span className="ml-auto text-sm text-cream/80">{formatPrice(quote.totalCents)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------- DEPOIMENTOS ----------------------------- */

type TestimonialRow = {
  id: number;
  name: string;
  role: string;
  message: string;
  rating: number;
  active: boolean;
  sortOrder: number;
};

function Depoimentos({ token }: { token: string }) {
  const list = useAdminTestimonials(token);
  const save = useSaveTestimonial();
  const remove = useDeleteTestimonial();
  const refresh = useAdminRefresh();
  const [draft, setDraft] = useState({ name: "", role: "", message: "", rating: 5 });

  if (list.isLoading) return <Loader />;
  const rows = (list.data ?? []) as TestimonialRow[];

  return (
    <div className="space-y-5">
      <div className="card p-5">
        <h3 className="font-display text-base text-cream">Adicionar depoimento</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <input
            value={draft.name}
            onChange={(event) => setDraft({ ...draft, name: event.target.value })}
            placeholder="Nome do cliente"
            className="field"
          />
          <input
            value={draft.role}
            onChange={(event) => setDraft({ ...draft, role: event.target.value })}
            placeholder="Empresa / cidade"
            className="field"
          />
          <textarea
            value={draft.message}
            onChange={(event) => setDraft({ ...draft, message: event.target.value })}
            placeholder="Depoimento"
            rows={3}
            className="field resize-none sm:col-span-2"
          />
          <div className="flex items-center gap-3">
            <span className="field-label mb-0">Estrelas</span>
            <select
              value={draft.rating}
              onChange={(event) => setDraft({ ...draft, rating: Number(event.target.value) })}
              className="field !w-24 !py-2 !text-sm"
              aria-label="Estrelas"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value} className="bg-ink-2">
                  {value}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            disabled={save.isPending || draft.name.length < 2 || draft.message.length < 5}
            onClick={() => {
              void save
                .mutateAsync({
                  token,
                  id: null,
                  data: { ...draft, active: true, sortOrder: rows.length + 1 },
                })
                .then(() => {
                  refresh();
                  setDraft({ name: "", role: "", message: "", rating: 5 });
                });
            }}
            className="btn btn-gold btn-sm sm:justify-self-end"
          >
            <Plus className="size-3.5" /> Adicionar
          </button>
        </div>
      </div>

      {rows.map((row) => (
        <div key={row.id} className="card flex items-start gap-4 p-5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm text-cream">{row.name}</span>
              <span className="flex gap-0.5">
                {Array.from({ length: row.rating }).map((_, index) => (
                  <Star key={index} className="size-3 fill-gold text-gold" />
                ))}
              </span>
            </div>
            {row.role && <p className="text-[11px] text-muted">{row.role}</p>}
            <p className="mt-2 text-sm leading-relaxed text-cream/75">{row.message}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                void save
                  .mutateAsync({
                    token,
                    id: row.id,
                    data: {
                      name: row.name,
                      role: row.role,
                      message: row.message,
                      rating: row.rating,
                      active: !row.active,
                      sortOrder: row.sortOrder,
                    },
                  })
                  .then(refresh);
              }}
              className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] transition ${
                row.active
                  ? "border-emerald-400/40 text-emerald-700"
                  : "border-[color:var(--line)] text-muted"
              }`}
            >
              {row.active ? "Visível" : "Oculto"}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!window.confirm(`Excluir depoimento de ${row.name}?`)) return;
                void remove.mutateAsync({ token, id: row.id }).then(refresh);
              }}
              className="grid place-items-center rounded-full border border-[color:var(--line)] py-1.5 text-cream/60 transition hover:border-red-500/60 hover:text-red-600"
              aria-label="Excluir depoimento"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ MENSAGENS ------------------------------ */

function Mensagens({ token }: { token: string }) {
  const list = useAdminMessages(token);
  const mark = useMarkMessage();
  const refresh = useAdminRefresh();

  if (list.isLoading) return <Loader />;
  const rows = list.data ?? [];

  if (rows.length === 0) {
    return <div className="card p-10 text-center text-sm text-muted">Nenhuma mensagem recebida.</div>;
  }

  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div key={row.id} className={`card p-5 ${row.handled ? "opacity-60" : ""}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="font-display text-sm text-cream">{row.name}</span>
              <p className="text-[11px] text-muted">
                {[row.phone, row.email].filter(Boolean).join(" · ") || "sem contato informado"}
              </p>
              {row.subject && <p className="mt-1 text-[11px] text-gold">{row.subject}</p>}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-muted">{formatDate(row.createdAt)}</span>
              <button
                type="button"
                onClick={() => {
                  void mark
                    .mutateAsync({ token, id: row.id, handled: !row.handled })
                    .then(refresh);
                }}
                className="btn btn-outline btn-sm"
              >
                {row.handled ? "Reabrir" : "Marcar respondida"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-cream/80">{row.message}</p>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------- PAGE -------------------------------- */

export default function Admin() {
  const [token, setToken] = useState(getAdminToken);
  const [tab, setTab] = useState<Tab>("resumo");
  const check = useAdminCheck(token);

  useEffect(() => {
    if (token && check.isError) {
      setAdminToken("");
      setToken("");
    }
  }, [token, check.isError]);

  if (!token || check.isError) {
    return (
      <Login
        onSuccess={(value) => {
          setAdminToken(value);
          setToken(value);
        }}
      />
    );
  }

  if (check.isLoading) return <Loader label="Verificando acesso..." />;

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-10 pb-20 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Painel administrativo</span>
          <h1 className="mt-2 font-display text-[clamp(1.7rem,3.6vw,2.4rem)]">House Laser</h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setAdminToken("");
            setToken("");
          }}
          className="btn btn-outline btn-sm"
        >
          <LogOut className="size-3.5" /> Sair
        </button>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-[color:var(--line)] pb-px">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-[12px] tracking-wide transition ${
              tab === item.id
                ? "border-gold text-gold"
                : "border-transparent text-cream/60 hover:text-cream"
            }`}
          >
            <item.icon className="size-3.5" /> {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "resumo" && <Resumo token={token} />}
        {tab === "produtos" && <Produtos token={token} />}
        {tab === "pedidos" && <Pedidos token={token} />}
        {tab === "depoimentos" && <Depoimentos token={token} />}
        {tab === "mensagens" && <Mensagens token={token} />}
      </div>
    </section>
  );
}
