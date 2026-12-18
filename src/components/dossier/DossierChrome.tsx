"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { dossierTabs, dossierTabUrl, type DossierTabId } from "@/lib/dossier";
import { site } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";

const moreLinks = [
  { href: "/contatti", label: "Contatti" },
  { href: "/acustica-ristorante-roma", label: "Acustica Roma" },
  { href: "/portfolio", label: "Casi studio" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/blog", label: "Blog" },
] as const;

type Props = {
  activeTab?: DossierTabId;
  children: React.ReactNode;
  /** Se true, il contenuto può scrollare (pagine percorso lunghe) */
  scrollable?: boolean;
};

/**
 * Chrome comune dossier: logo + schede + area contenuto.
 * Mobile: barra compatta + tab orizzontali scrollabili + menu Altro.
 * Desktop: layout a schede invariato.
 */
export function DossierChrome({
  activeTab = "percorsi",
  children,
  scrollable = false,
}: Props) {
  const [moreOpen, setMoreOpen] = useState(false);

  // Chiudi il menu Altro al cambio scheda / resize
  useEffect(() => {
    setMoreOpen(false);
  }, [activeTab]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setMoreOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="nrs-dossier flex h-dvh max-w-[100vw] flex-col overflow-hidden overflow-x-hidden bg-white text-nrs-hero">
      {/* === TOP BAR === */}
      <header className="relative z-50 flex shrink-0 items-center justify-between gap-2 border-b border-stone-200 bg-white px-3 py-2 md:gap-3 md:px-5 md:py-3">
        <div className="min-w-0 shrink-0">
          <Logo compact />
        </div>

        {/* Desktop only — mai su telefono */}
        <nav
          className="hidden flex-1 items-center justify-center gap-x-5 lg:gap-x-7 md:flex"
          aria-label="Schede del sito"
        >
          {dossierTabs.map((item) => {
            const active = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={dossierTabUrl(item.id)}
                className={`cursor-pointer border-b-2 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                  active
                    ? "border-nrs-accent text-nrs-accent"
                    : "border-transparent text-stone-600 hover:text-nrs-hero"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Altro — visibile anche su mobile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className="cursor-pointer border border-stone-200 px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-stone-600 hover:border-nrs-accent hover:text-nrs-hero md:border-0 md:px-0 md:py-0 md:tracking-[0.18em] md:text-[11px]"
              aria-expanded={moreOpen}
              aria-label="Altre pagine"
            >
              Altro
            </button>
            {moreOpen ? (
              <>
                <button
                  type="button"
                  className="fixed inset-0 z-40 cursor-default bg-nrs-hero/20 md:bg-transparent"
                  aria-label="Chiudi menu"
                  onClick={() => setMoreOpen(false)}
                />
                <div className="absolute right-0 top-full z-50 mt-2 min-w-[200px] border border-stone-200 bg-white py-2 shadow-lg">
                  {moreLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="block cursor-pointer px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-stone-700 hover:bg-stone-50 hover:text-nrs-accent md:py-2 md:text-[11px]"
                      onClick={() => setMoreOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href={whatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block cursor-pointer px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-nrs-accent md:py-2 md:text-[11px]"
                    onClick={() => setMoreOpen(false)}
                  >
                    WhatsApp
                  </a>
                </div>
              </>
            ) : null}
          </div>

          <a
            href="/contatti"
            className="hidden cursor-pointer border border-stone-200 px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-700 hover:border-nrs-accent hover:text-nrs-accent sm:inline-flex sm:px-3 sm:text-[11px]"
          >
            Contatti
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer px-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#128C7E] hover:underline sm:inline-flex sm:text-[11px]"
            aria-label="WhatsApp"
          >
            WA
          </a>
          <a
            href={dossierTabUrl("preventivo")}
            className="cursor-pointer bg-nrs-accent px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-nrs-accent-hover sm:px-4 sm:text-[11px] sm:tracking-[0.14em]"
          >
            Preventivo
          </a>
        </div>
      </header>

      {/* === TAB MOBILE: 4 schede a larghezza uguale, tap comodo === */}
      <nav
        className="grid shrink-0 grid-cols-4 border-b border-stone-200 bg-white md:hidden"
        aria-label="Schede del sito"
      >
        {dossierTabs.map((item) => {
          const active = activeTab === item.id;
          const short =
            item.id === "realizzazioni"
              ? "Lavori"
              : item.id === "percorsi"
                ? "Percorsi"
                : item.id === "prodotti"
                  ? "Prodotti"
                  : "Prevent.";
          return (
            <a
              key={item.id}
              href={dossierTabUrl(item.id)}
              className={`cursor-pointer px-1 py-3 text-center text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                active
                  ? "bg-nrs-accent text-white"
                  : "bg-stone-100 text-stone-700 active:bg-stone-200"
              }`}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              title={item.label}
            >
              {short}
            </a>
          );
        })}
      </nav>

      {/* === CONTENUTO: su mobile sempre scrollabile === */}
      <div
        className={`relative z-10 min-h-0 flex-1 bg-white overflow-y-auto ${
          scrollable ? "" : "md:overflow-hidden"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
