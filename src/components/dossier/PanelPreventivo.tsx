import Image from "next/image";
import { AcousticCalculator } from "@/components/AcousticCalculator";
import { FeaturedCaseStrip } from "@/components/FeaturedCaseStrip";
import { PathSwitcher } from "@/components/dossier/PathSwitcher";
import {
  PreventivoWizard,
  type PreventivoQuery,
} from "@/components/PreventivoWizard";
import { SeoH1 } from "@/components/SeoH1";
import { priceDisclaimer, preventivoReassure } from "@/data/products";
import { seoH1 } from "@/data/seo-copy";
import { site } from "@/data/site";

const checklist = [
  "Locale più silenzioso e confortevole",
  "Conversazioni chiare al tavolo",
  "Immagine professionale",
  "Valore percepito più alto",
] as const;

type Props = {
  query?: PreventivoQuery;
};

/**
 * Scheda Preventivo — prima il wizard (conversione), poi casi e calcolatore.
 * Ordine pensato per il gestore che vuole scrivere subito, non “giocare” con la stima.
 */
export function PanelPreventivo({ query = {} }: Props) {
  const waHref = `${site.whatsappUrl}?text=${encodeURIComponent(
    "Salve, vorrei un preventivo per la correzione acustica del mio locale.",
  )}`;

  return (
    <div className="nrs-paper flex min-h-0 md:h-full md:overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl min-h-0 grid-cols-1 md:h-full lg:grid-cols-[260px_1fr]">
        <aside className="nrs-concrete-bg hidden min-h-0 overflow-y-auto border-r border-stone-300 lg:block">
          <div className="space-y-6 p-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nrs-accent">
                Il problema
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-stone-700">
                <li>· Rumorosità in sala</li>
                <li>· Eco e voci poco chiare</li>
                <li>· Fatica a fine serata</li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nrs-accent">
                La soluzione
              </p>
              <ul className="mt-3 space-y-2">
                {checklist.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-nrs-hero">
                    <span className="text-nrs-accent" aria-hidden>
                      —
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden border border-stone-400/40">
              <Image
                src="/portfolio/la-lampara.jpg"
                alt="Sala con isole fonoassorbenti — caso Alla Lampara, NRS"
                fill
                className="nrs-photo-bw object-cover"
                sizes="260px"
              />
              <div className="absolute inset-0 bg-nrs-hero/25" />
              <p className="absolute bottom-2 left-2 right-2 text-[9px] font-bold uppercase tracking-wide text-white">
                Casi studio · foto reali
              </p>
            </div>
          </div>
        </aside>

        <div className="min-h-0 overflow-y-auto bg-white p-4 md:p-6">
          <div className="mb-4">
            <PathSwitcher active="preventivo" />
          </div>
          <SeoH1>{seoH1.preventivo}</SeoH1>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-nrs-accent">
            Percorso online · {site.responseTime}
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold uppercase leading-snug tracking-[0.02em] text-nrs-hero sm:text-2xl md:text-3xl">
            Richiedi il tuo preventivo
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
            Quattro passi, oppure WhatsApp se preferisci parlare subito.{" "}
            {preventivoReassure}
          </p>
          <p className="mt-1 text-xs text-stone-500">{priceDisclaimer}</p>

          {/* Bypass immediato — su telefono bottoni a tutta larghezza */}
          <div className="mt-4 grid grid-cols-1 gap-2 border border-stone-200 bg-stone-50 p-3 sm:grid-cols-2">
            <a
              href="#wizard"
              className="inline-flex cursor-pointer items-center justify-center bg-nrs-accent px-4 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:bg-nrs-accent-hover sm:col-span-2 sm:py-2.5"
            >
              Parti dal form guidato ↓
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center justify-center bg-[#25D366] px-4 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white hover:brightness-95 sm:py-2.5"
            >
              Scrivi su WhatsApp
            </a>
            <a
              href="#calcolatore"
              className="inline-flex cursor-pointer items-center justify-center border border-stone-300 px-4 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-stone-600 hover:border-nrs-accent hover:text-nrs-accent sm:py-2.5"
            >
              Solo stima mq
            </a>
          </div>

          <div id="wizard" className="mt-6 scroll-mt-4">
            <PreventivoWizard query={query} />
          </div>

          <div className="mt-8">
            <FeaturedCaseStrip
              limit={4}
              variant="compact"
              title="Lavori simili già fatti"
            />
          </div>

          <div id="calcolatore" className="mt-8 scroll-mt-4">
            <p className="mb-3 text-sm text-stone-600">
              Vuoi prima un ordine di grandezza sui mq di materiale? Usa il
              calcolatore, poi torna al form o apri WhatsApp.
            </p>
            <AcousticCalculator />
          </div>

          <p className="mt-5 text-center text-sm text-stone-500">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-nrs-accent hover:underline"
            >
              WhatsApp
            </a>
            {" · "}
            <a
              href="/contatti"
              className="font-semibold text-nrs-accent hover:underline"
            >
              Form classico
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
