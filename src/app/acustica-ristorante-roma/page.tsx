import { AcousticCalculator } from "@/components/AcousticCalculator";
import { FeaturedCaseStrip } from "@/components/FeaturedCaseStrip";
import { LandingMobileDock } from "@/components/dossier/LandingMobileDock";
import { PathSwitcher } from "@/components/dossier/PathSwitcher";
import { SeoH1 } from "@/components/SeoH1";
import { portfolioProjects, portfolioStats } from "@/data/portfolio";
import { romaZones } from "@/data/roma-zones";
import { seoH1, seoMeta } from "@/data/seo-copy";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: seoMeta.acusticaRoma.title,
  description: seoMeta.acusticaRoma.description,
  path: "/acustica-ristorante-roma",
});

const faqs = [
  {
    q: "Cos’è l’acustica nei ristoranti e perché serve la correzione acustica?",
    a: "In un ristorante l’acustica cattiva è il riverbero: voci e piatti rimbalzano e si alza la voce. La correzione acustica abbassa quel rimbombo con pannelli fonoassorbenti a soffitto, a parete o isole acustiche sospese — senza chiudere il locale.",
  },
  {
    q: "Fate sopralluoghi a Roma?",
    a: `Sì: i sopralluoghi con presenza diretta sono in ${site.surveyArea}, su appuntamento. Fuori zona lavoriamo su foto e planimetria.`,
  },
  {
    q: "Meglio pannelli a soffitto o isole acustiche sospese?",
    a: "Se il soffitto è libero e piano, spesso partiamo da pannelli ignifughi (Basfon/Wave). Se vuoi impatto estetico o il soffitto è alto, le isole sospese lavorano su entrambe le facce. Nel preventivo ti proponiamo 1–2 opzioni chiare.",
  },
  {
    q: "Posso ordinare senza sopralluogo?",
    a: "Sì. Per interventi standard inviaci foto o planimetria: preventivo entro 24–48 ore lavorative, senza impegno.",
  },
  {
    q: "Quanto tempo serve per un preventivo?",
    a: `Di solito ${site.responseTime}. Ti diamo opzioni di intervento (essenziale / completa), non un listino chiuso inventato online.`,
  },
  {
    q: "Che prodotti usate?",
    a: `${site.partnerLabel}: Hexagon Kit, Basfon, Wave e isole acustiche sospese — certificati per locali pubblici.`,
  },
];

function projectName(id: string) {
  return portfolioProjects.find((p) => p.id === id)?.name ?? id;
}

const waHref = whatsappHref({
  extra:
    "Cerco correzione acustica per il mio ristorante a Roma.",
});

/**
 * Landing SEO Roma — scansionabile:
 * scelta percorso → prova → calcolatore → zone → FAQ.
 */
export default function AcusticaRistoranteRomaPage() {
  return (
    <div className="nrs-paper pb-24 md:pb-10">
      <div className="mx-auto w-full max-w-3xl px-4 py-5 md:max-w-5xl md:px-6 md:py-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
          <a href="/" className="text-nrs-accent hover:underline">
            Lavori
          </a>
          <span className="mx-2 text-stone-300" aria-hidden>
            /
          </span>
          <span className="text-nrs-hero">Acustica Roma</span>
        </p>

        <div className="mt-3">
          <PathSwitcher active="chiavi" />
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-nrs-accent">
          Roma e provincia · {portfolioStats.projects} locali documentati
        </p>
        <SeoH1>{seoH1.acusticaRoma}</SeoH1>
        <h2 className="mt-1 font-serif text-2xl font-bold uppercase leading-snug tracking-[0.02em] text-nrs-hero md:text-3xl">
          Correzione acustica per ristoranti a Roma
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
          Abbattiamo il riverbero in sala con pannelli fonoassorbenti e, dove
          serve, isole sospese. Sopralluogo in {site.surveyArea} oppure
          preventivo online in {site.responseTime}.
        </p>

        {/* Azioni immediate */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <a
            href="/chiavi-in-mano"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-nrs-accent px-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:bg-nrs-accent-hover"
          >
            Sopralluogo Roma →
          </a>
          <a
            href="/preventivo"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-nrs-hero px-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
          >
            Preventivo online
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#25D366] px-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:brightness-95"
          >
            WhatsApp
          </a>
        </div>

        {/* Indice sezione — navigazione pagina */}
        <nav
          aria-label="Sezioni della pagina"
          className="mt-6 flex flex-wrap gap-2"
        >
          {[
            { href: "#cosa-risolviamo", label: "Cosa risolviamo" },
            { href: "#casi", label: "Casi reali" },
            { href: "#stima", label: "Stima mq" },
            { href: "#zone", label: "Zone Roma" },
            { href: "#faq", label: "FAQ" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cursor-pointer border border-stone-300 bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section id="cosa-risolviamo" className="mt-8 scroll-mt-4">
          <h3 className="font-serif text-lg font-bold uppercase tracking-[0.04em] text-nrs-hero">
            Cosa risolviamo in sala
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              "Conversazioni chiare al tavolo",
              "Meno fatica per staff e ospiti",
              "Materiali ignifughi per locali pubblici",
              "Installazione sugli orari del locale",
            ].map((item) => (
              <li
                key={item}
                className="border border-stone-300 bg-white px-4 py-3 text-sm text-stone-700"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="/prodotti/isole"
              className="cursor-pointer border border-stone-300 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
            >
              Isole sospese
            </a>
            <a
              href="/prodotti/basfon"
              className="cursor-pointer border border-stone-300 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
            >
              Basfon soffitto
            </a>
            <a
              href="/prodotti/hexagon-kit"
              className="cursor-pointer border border-stone-300 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-stone-700 hover:border-nrs-accent hover:text-nrs-accent"
            >
              Hexagon parete
            </a>
          </div>
        </section>

        <section id="casi" className="mt-8 scroll-mt-4">
          <FeaturedCaseStrip
            limit={6}
            variant="roomy"
            title="Casi reali a Roma"
          />
        </section>

        <section id="stima" className="mt-8 scroll-mt-4">
          <AcousticCalculator compact />
        </section>

        <section id="zone" className="mt-8 scroll-mt-4">
          <h3 className="font-serif text-lg font-bold uppercase tracking-[0.04em] text-nrs-hero">
            Zone e quartieri
          </h3>
          <p className="mt-1 text-sm text-stone-600">
            Sopralluogo diretto nelle zone sotto. Ogni quartiere punta a casi
            già documentati.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {romaZones.map((zone) => {
              const links = zone.projectIds.filter((id) =>
                portfolioProjects.some((p) => p.id === id),
              );
              return (
                <div key={zone.id} className="border border-stone-300 bg-white p-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-nrs-accent">
                    {zone.name}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {links.length ? (
                      links.map((id) => (
                        <li key={id}>
                          <a
                            href={`/portfolio/${id}`}
                            className="text-sm text-nrs-hero underline-offset-2 hover:text-nrs-accent hover:underline"
                          >
                            {projectName(id)}
                          </a>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-stone-500">
                        Contattaci per un locale in zona
                      </li>
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section id="faq" className="mt-8 scroll-mt-4 border border-stone-300 bg-white p-5">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-nrs-accent">
            FAQ · Correzione acustica Roma
          </h3>
          <dl className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-nrs-hero">{f.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-stone-600">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-8 border border-nrs-accent/40 bg-stone-50 p-5 text-center">
          <p className="font-serif text-xl font-bold uppercase text-nrs-hero">
            Vuoi un preventivo chiaro?
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Sopralluogo a Roma oppure foto da remoto — risposta in{" "}
            {site.responseTime}.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <a
              href="/chiavi-in-mano"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-nrs-accent px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-nrs-accent-hover"
            >
              Sopralluogo Roma →
            </a>
            <a
              href="/preventivo"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-stone-300 bg-white px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
            >
              Preventivo online
            </a>
          </div>
        </div>
      </div>

      <LandingMobileDock
        primaryHref="/chiavi-in-mano"
        primaryLabel="Sopralluogo"
        whatsappHref={waHref}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>
  );
}
