import { Link } from "wouter";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { whatsappLink } from "../lib/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="glow -top-28 left-1/2 size-[30rem] -translate-x-1/2" />
      <div className="relative mx-auto max-w-lg px-5 py-28 text-center sm:py-36">
        <span className="gold-text font-display text-6xl">404</span>
        <h1 className="mt-5 font-display text-[clamp(1.7rem,4vw,2.4rem)]">Página não encontrada</h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/65">
          O link que você abriu não existe mais. Volte ao catálogo ou chame a gente no WhatsApp.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/catalogo" className="btn btn-gold">
            <ArrowLeft className="size-4" /> Ir ao catálogo
          </Link>
          <a
            href={whatsappLink("Olá! Preciso de ajuda para achar um produto.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
