import { site } from "@/data/site";
import { appendUtmToWhatsAppText } from "@/lib/utm";

/**
 * Testo precompilato WhatsApp — chiede subito dove è il locale
 * e invita in modo cordiale a mandare foto o un breve video della sala.
 * Le righe vuote dopo i due punti sono da compilare sul telefono.
 */
export const WHATSAPP_PREFILL_DEFAULT = [
  "Salve, vorrei un preventivo per la correzione acustica del mio locale.",
  "",
  "Dove si trova (città / zona): ",
  "Tipo di locale (ristorante, bar, hotel…): ",
  "",
  "Se vi è comodo, vi mando foto o un breve video della sala così potete farmi una stima più precisa.",
].join("\n");

type BuildOpts = {
  /** Testo aggiuntivo (es. prodotto o bozza preventivo) — anteposto al template */
  extra?: string;
  /** Se true, accoda UTM dalla sessione (solo in browser) */
  withUtm?: boolean;
};

/** Messaggio completo da mettere in ?text= */
export function whatsappPrefill(opts: BuildOpts = {}): string {
  const extra = opts.extra?.trim();
  let text = extra
    ? `Salve, richiesta dal sito:\n${extra.slice(0, 350)}\n\nDove si trova (città / zona): \n\nSe vi è comodo, vi mando foto o un breve video della sala.`
    : WHATSAPP_PREFILL_DEFAULT;

  if (opts.withUtm) {
    text = appendUtmToWhatsAppText(text);
  }
  return text;
}

/** Link wa.me pronto all’uso */
export function whatsappHref(opts: BuildOpts = {}): string {
  const text = whatsappPrefill(opts);
  return `${site.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

/** Self-test: zona + foto/video presenti, niente testo vuoto */
export function selfTestWhatsappPrefill(): { ok: boolean; message: string } {
  const text = whatsappPrefill();
  const href = whatsappHref();
  const ok =
    text.includes("Dove si trova") &&
    text.includes("foto") &&
    text.includes("video") &&
    href.startsWith(site.whatsappUrl) &&
    href.includes("text=");
  return {
    ok,
    message: ok
      ? "Tutto collegato: WhatsApp chiede zona e foto/video"
      : "Attenzione: prefill WhatsApp incompleto",
  };
}
