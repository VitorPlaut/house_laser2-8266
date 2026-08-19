import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { SITE, whatsappLink } from "../lib/site";
import { useCart } from "../lib/cart";

/** Botão flutuante de WhatsApp, presente em todas as páginas. */
export function WhatsappFloat() {
  const [open, setOpen] = useState(false);
  const items = useCart();

  const cartLine =
    items.length > 0
      ? `\n\nMeu carrinho:\n${items
          .map((i) => `• ${i.quantity}x ${i.name} (ref ${i.ref})`)
          .join("\n")}`
      : "";
  const message = `Olá! Vim pelo site da House Laser e gostaria de um orçamento de brindes personalizados.${cartLine}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      {open && (
        <div className="card w-[min(84vw,20rem)] overflow-hidden p-1.5 shadow-2xl backdrop-blur">
          <div className="px-3 pt-3 pb-2">
            <p className="font-display text-base text-cream">Falar no WhatsApp</p>
            <p className="mt-0.5 text-xs text-muted">Atendimento seg. a sáb., resposta rápida.</p>
          </div>
          {[
            { phone: SITE.whatsappPrimary, label: SITE.whatsappPrimaryLabel, tag: "Atendimento 1" },
            { phone: SITE.whatsappSecondary, label: SITE.whatsappSecondaryLabel, tag: "Atendimento 2" },
          ].map((option) => (
            <a
              key={option.phone}
              href={whatsappLink(message, option.phone)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-[#1a1a1d]"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#25d366]/12 text-[#25d366]">
                <Phone className="size-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm text-cream">{option.label}</span>
                <span className="block text-[11px] text-muted">{option.tag}</span>
              </span>
            </a>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Fechar contato do WhatsApp" : "Abrir contato do WhatsApp"}
        className={`wa-pulse grid size-14 place-items-center rounded-full bg-[#25d366] text-[#08290f] shadow-[0_12px_34px_-10px_rgba(37,211,102,0.8)] ring-1 ring-gold/40 transition hover:scale-105 active:scale-95 ${
          open ? "rotate-90" : ""
        }`}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-7" />}
      </button>
    </div>
  );
}
