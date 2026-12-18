import { ContactForm } from "@/components/ContactForm";
import { FeaturedCaseStrip } from "@/components/FeaturedCaseStrip";
import { DossierPageFrame } from "@/components/dossier/DossierPageFrame";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: "Contatti Acustica HoReCa Roma",
  description: `Scrivi o chiama NRS per un preventivo chiaro. ${site.surveyArea} in presenza, Italia da remoto. Risposta in ${site.responseTime}.`,
  path: "/contatti",
});

type Props = {
  searchParams: Promise<{ tipo?: string; prodotto?: string }>;
};

const tipoLabel: Record<string, string> = {
  "prodotto-online": "Preventivo / prodotto online",
  "consulenza-remota": "Progetto a distanza",
  "sopralluogo-roma": "Chiavi in mano Roma",
  "installazione-partner": "Installazione con partner",
};

/** Contatti = scheda dossier */
export default async function ContattiPage({ searchParams }: Props) {
  const params = await searchParams;
  const validTipi = [
    "prodotto-online",
    "consulenza-remota",
    "sopralluogo-roma",
    "installazione-partner",
  ];
  const tipo = validTipi.includes(params.tipo ?? "")
    ? params.tipo!
    : "prodotto-online";

  return (
    <DossierPageFrame
      tone="paper"
      eyebrow={`Contatti · ${tipoLabel[tipo] ?? "Richiesta"}`}
      title="Raccontaci il tuo locale"
      backHref="/percorsi"
      backLabel="Percorsi"
      rightSlot={
        <span className="text-[10px] uppercase tracking-[0.14em] text-stone-500">
          Risposta {site.responseTime}
        </span>
      }
    >
      <p className="mb-4 max-w-3xl text-sm text-stone-600">
        Preventivo onesto, tempi dichiarati, un solo referente. Sopralluogo in{" "}
        {site.surveyArea}; altrove progetto a distanza o partner di posa. P.IVA{" "}
        {site.piva}.
      </p>

      {/* Rete di sicurezza: chi arriva da link vecchi vede subito i lavori */}
      <div className="mb-5">
        <FeaturedCaseStrip
          variant="roomy"
          limit={6}
          title="Lavori reali — poi raccontaci il locale"
        />
      </div>

      {/* CTA primaria per chi non vuole compilare moduli */}
      <div className="mb-4 flex flex-col gap-3 border border-[#25D366]/35 bg-[#25D366]/8 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-nrs-hero">
            Via più veloce: WhatsApp o telefono
          </p>
          <p className="mt-0.5 text-xs text-stone-600">
            Ti rispondiamo in {site.responseTime}. Nessun impegno.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer bg-[#25D366] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white hover:brightness-95"
          >
            WhatsApp {site.phone}
          </a>
          <a
            href={`tel:${site.phoneTel}`}
            className="cursor-pointer border border-nrs-hero px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
          >
            Chiama
          </a>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        <div className="border border-stone-400/50 bg-white/90 p-5 md:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-nrs-accent">
            Riferimenti
          </p>
          <div className="mt-5 space-y-4 border-l-2 border-nrs-accent pl-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Email preventivi
              </p>
              <a
                href={`mailto:${site.email}`}
                className="cursor-pointer text-nrs-accent hover:underline"
              >
                {site.email}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Telefono / WhatsApp
              </p>
              <a
                href={`tel:${site.phoneTel}`}
                className="cursor-pointer text-nrs-accent hover:underline"
              >
                {site.phone}
              </a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Sopralluoghi in presenza
              </p>
              <p className="text-stone-700">{site.surveyArea}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Area operativa
              </p>
              <p className="text-stone-700">{site.marketArea}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-stone-500">
                Partner tecnico
              </p>
              <p className="text-stone-700">{site.supplier}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="/preventivo"
              className="cursor-pointer border border-nrs-hero px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
            >
              Preventivo guidato
            </a>
          </div>
          <p className="mt-4 text-xs text-stone-500">{site.partnerNote}</p>
        </div>

        <div className="border border-stone-400/50 bg-white p-5 md:p-6">
          <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-nrs-accent">
            Oppure compila il modulo
          </p>
          <ContactForm
            defaultTipo={tipo}
            defaultProdotto={params.prodotto}
            hideWhatsAppStrip
          />
        </div>
      </div>
    </DossierPageFrame>
  );
}
