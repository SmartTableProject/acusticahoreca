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

type BuildOpts = {
  /** Testo aggiuntivo (es. prodotto) — viene avvolto col template zona/foto */
  extra?: string;
  /** Messaggio già completo (landing Roma/remoto) — solo flatten, senza doppio invito */
  raw?: string;
  /** Se true, accoda UTM dalla sessione (solo in browser) */
  withUtm?: boolean;
};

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

  // Niente a capo: WA Web / desktop spesso mostrano solo la prima riga
  text = text.replace(/\r?\n+/g, " ").replace(/\s{2,}/g, " ").trim();

  if (opts.withUtm) {
    text = appendUtmToWhatsAppText(text);
  }
  return text;
}

/**
 * Link wa.me pronto all’uso.
 * Usiamo api.whatsapp.com/send: su Web gestisce meglio il parametro text.
 */
export function whatsappHref(opts: BuildOpts = {}): string {
  const text = whatsappPrefill(opts);
  const phone = site.phoneTel.replace(/\D/g, "");
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
}

/** Self-test: zona + foto/video, senza newline nel testo */
export function selfTestWhatsappPrefill(): { ok: boolean; message: string } {
  const text = whatsappPrefill();
  const href = whatsappHref();
  const ok =
    text.includes("Dove si trova") &&
    text.includes("foto") &&
    text.includes("video") &&
    !text.includes("\n") &&
    href.includes("api.whatsapp.com/send") &&
    href.includes("text=");
  return {
    ok,
    message: ok
      ? "Tutto collegato: WhatsApp chiede zona e foto/video (senza a capo)"
      : "Attenzione: prefill WhatsApp incompleto",
  };
}
