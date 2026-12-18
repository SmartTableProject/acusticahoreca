import { site } from "@/data/site";
import { appendUtmToWhatsAppText } from "@/lib/utm";

/**
 * Prefill WhatsApp — una sola riga logica (WA Web taglia tutto dopo il primo \n).
 * Underscore = campi da compilare; invito cordiale a foto/video.
 */
export const WHATSAPP_PREFILL_DEFAULT =
  "Salve, vorrei un preventivo per la correzione acustica del mio locale. " +
  "Dove si trova (città / zona): ________ . " +
  "Tipo di locale (ristorante, bar, hotel…): ________ . " +
  "Se vi è comodo, vi mando foto o un breve video della sala così potete farmi una stima più precisa.";

export const WHATSAPP_LOCALE_OPTIONS = [
  { id: "ristorante", label: "Ristorante / Bar" },
  { id: "pizzeria", label: "Pizzeria" },
  { id: "hotel", label: "Hotel" },
  { id: "altro", label: "Altro" },
] as const;

export type WhatsAppComposeDraft = {
  zona: string;
  localeId: string;
  willSendMedia: boolean;
  /** Contesto da pagina (prodotto, calcolatore…) */
  extra?: string;
};

type BuildOpts = {
  /** Testo aggiuntivo (es. prodotto) — viene avvolto col template zona/foto */
  extra?: string;
  /** Messaggio già completo (landing Roma/remoto) — solo flatten, senza doppio invito */
  raw?: string;
  /** Se true, accoda UTM dalla sessione (solo in browser) */
  withUtm?: boolean;
};

function flatten(text: string): string {
  return text.replace(/\r?\n+/g, " ").replace(/\s{2,}/g, " ").trim();
}

function localeLabel(id: string): string {
  return (
    WHATSAPP_LOCALE_OPTIONS.find((o) => o.id === id)?.label ?? id.trim()
  );
}

/**
 * Compone il messaggio dal foglio pre-WA (zona + tipo + impegno foto).
 * Sempre una sola riga per WhatsApp Web.
 */
export function buildComposedWhatsAppText(draft: WhatsAppComposeDraft): string {
  const zona = draft.zona.trim() || "________";
  const locale = draft.localeId
    ? localeLabel(draft.localeId)
    : "________";
  const extra = draft.extra?.trim()
    ? ` ${draft.extra.trim().replace(/\s+/g, " ").slice(0, 220)}.`
    : "";
  const media = draft.willSendMedia
    ? "Allego foto o un breve video della sala per una stima più precisa."
    : "Se serve, posso mandare foto o un breve video della sala.";

  return flatten(
    `Salve, vorrei un preventivo per la correzione acustica del mio locale.${extra} ` +
      `Dove si trova (città / zona): ${zona}. ` +
      `Tipo di locale: ${locale}. ` +
      media,
  );
}

/** Messaggio completo da mettere in ?text= */
export function whatsappPrefill(opts: BuildOpts = {}): string {
  const raw = opts.raw?.trim();
  const extra = opts.extra?.trim();

  let text: string;
  if (raw) {
    text = raw;
  } else if (extra) {
    text =
      `Salve, richiesta dal sito: ${extra.slice(0, 280).replace(/\s+/g, " ")}. ` +
      "Dove si trova (città / zona): ________ . " +
      "Se vi è comodo, vi mando foto o un breve video della sala.";
  } else {
    text = WHATSAPP_PREFILL_DEFAULT;
  }

  text = flatten(text);

  if (opts.withUtm) {
    text = appendUtmToWhatsAppText(text);
  }
  return text;
}

/** Link api.whatsapp.com pronto all’uso */
export function whatsappHref(opts: BuildOpts = {}): string {
  const text = whatsappPrefill(opts);
  return whatsappHrefFromText(text);
}

export function whatsappHrefFromText(text: string, withUtm = false): string {
  let body = flatten(text);
  if (withUtm) body = appendUtmToWhatsAppText(body);
  const phone = site.phoneTel.replace(/\D/g, "");
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(body)}`;
}

export function whatsappHrefFromDraft(
  draft: WhatsAppComposeDraft,
  withUtm = true,
): string {
  return whatsappHrefFromText(buildComposedWhatsAppText(draft), withUtm);
}

/** Self-test: compose + prefill coerenti */
export function selfTestWhatsappPrefill(): { ok: boolean; message: string } {
  const text = whatsappPrefill();
  const href = whatsappHref();
  const composed = buildComposedWhatsAppText({
    zona: "Roma Trastevere",
    localeId: "ristorante",
    willSendMedia: true,
  });
  const composedHref = whatsappHrefFromDraft({
    zona: "Roma Trastevere",
    localeId: "ristorante",
    willSendMedia: true,
  });

  const ok =
    text.includes("Dove si trova") &&
    text.includes("foto") &&
    !text.includes("\n") &&
    href.includes("api.whatsapp.com/send") &&
    composed.includes("Roma Trastevere") &&
    composed.includes("Allego foto") &&
    !composed.includes("\n") &&
    composedHref.includes("Roma%20Trastevere");

  return {
    ok,
    message: ok
      ? "Tutto collegato: foglio WA + messaggio con zona e foto"
      : "Attenzione: prefill / compose WhatsApp non coerente",
  };
}
