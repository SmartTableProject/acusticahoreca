"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { trackWhatsAppClick } from "@/lib/analytics";
import {
  WHATSAPP_LOCALE_OPTIONS,
  whatsappHref,
  whatsappHrefFromDraft,
  type WhatsAppComposeDraft,
} from "@/lib/whatsapp";

type OpenOpts = {
  source?: string;
  extra?: string;
};

type Ctx = {
  open: (opts?: OpenOpts) => void;
};

const WhatsAppComposeContext = createContext<Ctx | null>(null);

export function useWhatsAppCompose(): Ctx {
  const ctx = useContext(WhatsAppComposeContext);
  if (!ctx) {
    return {
      open: (opts) => {
        // Fallback se usato fuori dal provider
        const href = whatsappHref({
          extra: opts?.extra,
          withUtm: true,
        });
        trackWhatsAppClick(opts?.source ?? "fallback");
        window.open(href, "_blank", "noopener,noreferrer");
      },
    };
  }
  return ctx;
}

/**
 * Provider: intercetta i click sui link WA del sito e apre il foglio leggero.
 * Link con data-wa-direct saltano il foglio (es. casi speciali).
 */
export function WhatsAppComposeProvider({ children }: { children: ReactNode }) {
  const [openState, setOpenState] = useState(false);
  const [source, setSource] = useState("compose");
  const [extra, setExtra] = useState("");
  const [zona, setZona] = useState("");
  const [localeId, setLocaleId] = useState("ristorante");
  const [willSendMedia, setWillSendMedia] = useState(true);
  const zonaRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  const open = useCallback((opts?: OpenOpts) => {
    setSource(opts?.source ?? "compose");
    setExtra(opts?.extra?.trim() ?? "");
    setZona("");
    setLocaleId("ristorante");
    setWillSendMedia(true);
    setOpenState(true);
  }, []);

  const close = useCallback(() => setOpenState(false), []);

  // Intercetta tutti i link WhatsApp del sito
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const el = (e.target as Element | null)?.closest?.(
        "a[href*='api.whatsapp.com/send'], a[href*='wa.me/']",
      ) as HTMLAnchorElement | null;
      if (!el) return;
      if (el.hasAttribute("data-wa-direct")) return;

      e.preventDefault();
      e.stopPropagation();

      open({
        source: el.getAttribute("data-wa-source") || "link",
        extra: el.getAttribute("data-wa-extra") || undefined,
      });
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [open]);

  useEffect(() => {
    if (!openState) return;
    const t = window.setTimeout(() => zonaRef.current?.focus(), 50);
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openState, close]);

  function draft(): WhatsAppComposeDraft {
    return { zona, localeId, willSendMedia, extra: extra || undefined };
  }

  function goWhatsApp(direct = false) {
    const href = direct
      ? whatsappHref({ extra: extra || undefined, withUtm: true })
      : whatsappHrefFromDraft(draft(), true);
    trackWhatsAppClick(direct ? `${source}_skip` : source);
    close();
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <WhatsAppComposeContext.Provider value={{ open }}>
      {children}
      {openState ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-pointer bg-nrs-hero/45"
            aria-label="Chiudi"
            onClick={close}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[1] w-full max-w-md border border-stone-300 bg-white p-5 shadow-xl sm:p-6"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nrs-accent">
              10 secondi, poi WhatsApp
            </p>
            <h2
              id={titleId}
              className="mt-1 font-serif text-xl font-bold uppercase tracking-[0.04em] text-nrs-hero"
            >
              Due dettagli utili
            </h2>
            <p className="mt-1.5 text-sm text-stone-600">
              Così ti rispondiamo subito sul punto. Niente obbligatorio: puoi anche
              saltare.
            </p>

            {extra ? (
              <p className="mt-3 border-l-2 border-nrs-accent/60 pl-3 text-xs text-stone-500">
                {extra}
              </p>
            ) : null}

            <label className="mt-5 block">
              <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                Dove si trova il locale
              </span>
              <input
                ref={zonaRef}
                type="text"
                value={zona}
                onChange={(e) => setZona(e.target.value)}
                placeholder="Es. Roma Trastevere, Latina…"
                autoComplete="address-level2"
                className="w-full border border-stone-300 px-3 py-3 text-sm text-stone-900 outline-none focus:border-nrs-accent focus:ring-1 focus:ring-nrs-accent"
              />
            </label>

            <fieldset className="mt-4">
              <legend className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                Tipo di locale
              </legend>
              <div className="flex flex-wrap gap-2">
                {WHATSAPP_LOCALE_OPTIONS.map((opt) => {
                  const active = localeId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLocaleId(opt.id)}
                      className={`cursor-pointer border px-3 py-2 text-[11px] font-bold uppercase tracking-[0.1em] transition ${
                        active
                          ? "border-nrs-hero bg-nrs-hero text-white"
                          : "border-stone-300 text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="mt-4 flex cursor-pointer items-start gap-3 border border-stone-200 bg-stone-50 px-3 py-3">
              <input
                type="checkbox"
                checked={willSendMedia}
                onChange={(e) => setWillSendMedia(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#25D366]"
              />
              <span className="text-sm leading-snug text-stone-700">
                <span className="font-semibold text-nrs-hero">
                  Allego foto o un breve video della sala
                </span>
                <span className="mt-0.5 block text-xs text-stone-500">
                  Non serve ora: lo puoi mandare nella chat subito dopo.
                </span>
              </span>
            </label>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => goWhatsApp(false)}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#25D366] px-4 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:brightness-95"
              >
                Apri WhatsApp
              </button>
              <button
                type="button"
                onClick={() => goWhatsApp(true)}
                className="cursor-pointer py-2 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-stone-500 hover:text-nrs-accent"
              >
                Salta e apri subito
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </WhatsAppComposeContext.Provider>
  );
}
