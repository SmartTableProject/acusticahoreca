"use client";

import { useEffect, useRef } from "react";
import { trackLeadConversion } from "@/lib/analytics";

/**
 * Misura la conversione sulla pagina Grazie (più affidabile del fire
 * subito prima del redirect, che Google spesso non riceve).
 * Una sola volta per sessione di tab.
 */
export function GrazieConversionTracker() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    if (typeof window === "undefined") return;

    const key = "nrs_lead_tracked";
    if (sessionStorage.getItem(key) === "1") return;

    // Solo dopo un invio form reale (metodo salvato dal ContactForm)
    let method = "";
    try {
      method = sessionStorage.getItem("nrs_lead_method") || "";
    } catch {
      return;
    }
    if (!method) return;

    // Piccolo delay: aspetta gtag + consenso già applicato
    const t = window.setTimeout(() => {
      trackLeadConversion(method);
      sessionStorage.setItem(key, "1");
      fired.current = true;
    }, 400);

    return () => window.clearTimeout(t);
  }, []);

  return null;
}
