"use client";

import { useEffect } from "react";

type Props = {
  primaryHref: string;
  primaryLabel: string;
  whatsappHref: string;
};

/**
 * Barra azioni fissa su telefono + alza il FAB WhatsApp così non si sovrappongono.
 */
export function LandingMobileDock({
  primaryHref,
  primaryLabel,
  whatsappHref,
}: Props) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--nrs-fab-lift", "5.75rem");
    return () => {
      root.style.removeProperty("--nrs-fab-lift");
    };
  }, []);

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-stone-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={primaryHref}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-nrs-accent px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white"
        >
          {primaryLabel}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#25D366] px-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
