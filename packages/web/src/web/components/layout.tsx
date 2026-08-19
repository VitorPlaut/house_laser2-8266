import { useEffect, type ReactNode } from "react";
import { useLocation } from "wouter";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WhatsappFloat } from "./whatsapp-float";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    if (!window.location.hash) window.scrollTo({ top: 0, behavior: "auto" });
  }, [location]);

  return (
    <div className="noise relative min-h-screen bg-ink">
      <SiteHeader />
      <main className="pt-[70px]">{children}</main>
      <SiteFooter />
      <WhatsappFloat />
    </div>
  );
}
