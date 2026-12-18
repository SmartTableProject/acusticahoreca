"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { trackWhatsAppClick } from "@/lib/analytics";
import { appendUtmToFormData } from "@/lib/utm";
import { whatsappHref } from "@/lib/whatsapp";

type FormState = "idle" | "loading" | "success" | "error";

type Props = {
  defaultTipo?: string;
  defaultProdotto?: string;
  defaultLocale?: string;
  defaultMessaggio?: string;
  showUpload?: boolean;
  /** Nasconde la riga WhatsApp sopra il form (es. se già in pagina) */
  hideWhatsAppStrip?: boolean;
};

const MAX_FILES = 3;
const MAX_BYTES = 4 * 1024 * 1024; // 4 MB ciascuno
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export function ContactForm({
  defaultTipo = "prodotto-online",
  defaultProdotto,
  defaultLocale = "ristorante",
  defaultMessaggio = "",
  showUpload = true,
  hideWhatsAppStrip = false,
}: Props) {
  const router = useRouter();
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const [tipo, setTipo] = useState(defaultTipo);
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    setTipo(defaultTipo);
  }, [defaultTipo]);

  function onFilesChange(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    for (const file of Array.from(list)) {
      if (next.length >= MAX_FILES) break;
      if (!ALLOWED.includes(file.type)) {
        setMessage("Solo JPG, PNG o WebP.");
        setState("error");
        continue;
      }
      if (file.size > MAX_BYTES) {
        setMessage(`«${file.name}» supera 4 MB.`);
        setState("error");
        continue;
      }
      next.push(file);
    }
    setFiles(next.slice(0, MAX_FILES));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    data.delete("foto");
    for (const f of files) {
      data.append("foto", f);
    }
    appendUtmToFormData(data);

    try {
      const res = await fetch("/api/contatti", {
        method: "POST",
        body: data,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setState("error");
        setMessage(
          typeof err.error === "string"
            ? err.error
            : `Errore di invio. Scrivi a ${site.email} o chiama ${site.phone}.`,
        );
        return;
      }

      try {
        sessionStorage.setItem(
          "nrs_lead_method",
          defaultProdotto
            ? "product_form"
            : defaultMessaggio
              ? "preventivo_wizard"
              : "contact_form",
        );
        sessionStorage.removeItem("nrs_lead_tracked");
      } catch {
        /* ignore */
      }
      router.push("/contatti/grazie");
    } catch {
      setState("error");
      setMessage(`Errore di invio. Scrivi a ${site.email} o chiama ${site.phone}.`);
    }
  }

  const inputClass =
    "w-full border border-stone-300 px-4 py-3 text-stone-900 outline-none focus:border-nrs-accent focus:ring-1 focus:ring-nrs-accent";

  const initialMessaggio =
    defaultMessaggio ||
    (defaultProdotto ? `Mi interessa il prodotto: ${defaultProdotto}. ` : "");

  const waHref = whatsappHref({
    extra: defaultMessaggio || undefined,
    withUtm: true,
  });

  return (
    <div className="space-y-5">
      {!hideWhatsAppStrip ? (
        <div className="flex flex-col gap-2 border border-[#25D366]/40 bg-[#25D366]/8 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-stone-700">
            Preferisci parlare subito? Su WhatsApp ti chiediamo zona del locale e,
            se ti è comodo, foto o un breve video — rispondiamo in{" "}
            {site.responseTime}.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick("contact_form_strip")}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center bg-[#25D366] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:brightness-95"
          >
            Apri WhatsApp
          </a>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5" encType="multipart/form-data">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nome" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Nome *
            </label>
            <input id="nome" name="nome" required autoComplete="name" className={inputClass} />
          </div>
          <div>
            <label htmlFor="telefono" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Telefono *
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              autoComplete="tel"
              placeholder="Per richiamarti in giornata"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="citta" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Dove si trova il locale *
            </label>
            <input
              id="citta"
              name="citta"
              required
              autoComplete="address-level2"
              placeholder="Città e zona (es. Roma Trastevere, Latina…)"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="tipoRichiesta" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Cosa ti serve *
            </label>
            <select
              id="tipoRichiesta"
              name="tipoRichiesta"
              required
              className={inputClass}
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="prodotto-online">Preventivo materiali / kit</option>
              <option value="consulenza-remota">Studio su foto e planimetria</option>
              <option value="sopralluogo-roma">Sopralluogo a Roma e provincia</option>
              <option value="installazione-partner">Installazione fuori Roma</option>
            </select>
          </div>
          <div>
            <label htmlFor="locale" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Tipo locale
            </label>
            <select
              id="locale"
              name="locale"
              className={inputClass}
              defaultValue={defaultLocale}
              key={defaultLocale}
            >
              <option value="ristorante">Ristorante / Bar</option>
              <option value="pizzeria">Pizzeria</option>
              <option value="hotel">Hotel</option>
              <option value="ufficio">Ufficio</option>
              <option value="altro">Altro</option>
            </select>
          </div>
        </div>

        {defaultProdotto ? (
          <input type="hidden" name="prodotto" value={defaultProdotto} />
        ) : null}

        <div>
          <label htmlFor="messaggio" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
            Messaggio *
          </label>
          <textarea
            id="messaggio"
            name="messaggio"
            required
            rows={4}
            key={initialMessaggio}
            defaultValue={initialMessaggio}
            placeholder="Es. sala da 80 mq, troppo eco la sera, soffitto alto…"
            className={inputClass}
          />
        </div>

        {showUpload ? (
          <div>
            <label htmlFor="foto" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-nrs-grey">
              Foto della sala (consigliate, max {MAX_FILES})
            </label>
            <input
              id="foto"
              name="foto"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={(e) => {
                onFilesChange(e.target.files);
                e.target.value = "";
              }}
              className="block w-full text-sm text-stone-600 file:mr-4 file:border-0 file:bg-nrs-hero file:px-4 file:py-2 file:text-xs file:font-bold file:uppercase file:text-white"
            />
            <p className="mt-1 text-xs text-stone-500">
              JPG, PNG o WebP · max 4 MB. Con le foto la stima è più precisa. Per un video breve
              usa WhatsApp dopo l’invio.
            </p>
            {files.length > 0 ? (
              <ul className="mt-2 space-y-1 text-xs text-stone-700">
                {files.map((f) => (
                  <li key={f.name + f.size} className="flex items-center justify-between gap-2">
                    <span className="truncate">{f.name}</span>
                    <button
                      type="button"
                      className="shrink-0 font-semibold text-nrs-accent"
                      onClick={() => setFiles((prev) => prev.filter((x) => x !== f))}
                    >
                      Rimuovi
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={state === "loading"}
          className="w-full bg-nrs-accent px-6 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-nrs-accent-hover disabled:opacity-60 sm:w-auto"
        >
          {state === "loading" ? "Invio..." : "Richiedi preventivo"}
        </button>
        <p className="text-xs text-stone-500">
          Risposta in {site.responseTime} · senza impegno · P.IVA {site.piva}
        </p>

        {message ? (
          <p
            className={`text-sm ${state === "success" ? "text-green-800" : "text-red-700"}`}
            role="status"
          >
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
