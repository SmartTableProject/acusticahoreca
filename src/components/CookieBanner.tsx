"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { hasAnsweredConsent, writeConsent } from "@/lib/consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!hasAnsweredConsent());
  }, []);

  useEffect(() => {
    // Alza il FAB WhatsApp sopra il banner, così non si coprono a vicenda
    const root = document.documentElement;
    if (visible) {
      root.style.setProperty("--nrs-fab-lift", "6rem");
    } else {
      root.style.removeProperty("--nrs-fab-lift");
    }
    return () => {
      root.style.removeProperty("--nrs-fab-lift");
    };
  }, [visible]);

  if (!visible) return null;

  function acceptAll() {
    writeConsent({ analytics: true, marketing: true });
    setVisible(false);
  }

  function essentialsOnly() {
    writeConsent({ analytics: false, marketing: false });
    setVisible(false);
  }

  return (
    <div
      role="dialog"
      aria-label="Preferenze cookie"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-stone-200 bg-white p-3 shadow-lg md:p-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <p className="text-xs leading-relaxed text-stone-600 md:text-sm">
          Cookie tecnici sempre attivi. Con il consenso: Analytics e Ads.{" "}
          <Link href="/privacy" className="font-semibold text-nrs-accent underline">
            Privacy
          </Link>
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2 md:flex md:flex-wrap md:gap-3">
          <button
            type="button"
            onClick={essentialsOnly}
            className="rounded-sm border border-stone-300 bg-white px-3 py-2.5 text-sm font-semibold text-nrs-hero hover:bg-stone-50 md:px-5"
          >
            Solo tecnici
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="rounded-sm bg-nrs-accent px-3 py-2.5 text-sm font-semibold text-white hover:bg-nrs-accent-hover md:px-5"
          >
            Accetta tutto
          </button>
        </div>
      </div>
    </div>
  );
}
