import { FeaturedCaseStrip } from "@/components/FeaturedCaseStrip";
import { LandingMobileDock } from "@/components/dossier/LandingMobileDock";
import {
  PathSwitcher,
  type PathRouteId,
} from "@/components/dossier/PathSwitcher";
import { SeoH1 } from "@/components/SeoH1";
import { site } from "@/data/site";
import { WHATSAPP_PREFILL_DEFAULT, whatsappHref } from "@/lib/whatsapp";

export type PathStep = {
  n: string;
  title: string;
  text: string;
};

type Props = {
  pathId: PathRouteId;
  eyebrow: string;
  title: string;
  /** H1 SEO lungo (sr-only); se assente il title diventa H1 */
  seoTitle?: string;
  lead: string;
  image: string;
  imagePos?: string;
  tag: string;
  steps: PathStep[];
  primaryHref: string;
  primaryLabel: string;
  whatsappLabel?: string;
  whatsappPrefill?: string;
};

/**
 * Landing percorso — schema fisso e navigabile:
 * switcher → titolo → CTA subito → foto → passi → casi → CTA finale.
 */
export function PathLanding({
  pathId,
  eyebrow,
  title,
  seoTitle,
  lead,
  image,
  imagePos = "center 35%",
  tag,
  steps,
  primaryHref,
  primaryLabel,
  whatsappLabel = "WhatsApp",
  whatsappPrefill = WHATSAPP_PREFILL_DEFAULT,
}: Props) {
  const waHref =
    whatsappPrefill === WHATSAPP_PREFILL_DEFAULT
      ? whatsappHref()
      : `${site.whatsappUrl}?text=${encodeURIComponent(whatsappPrefill)}`;

  return (
    <div className="nrs-paper pb-24 md:pb-10">
      <div className="mx-auto w-full max-w-3xl px-4 py-5 md:max-w-5xl md:px-6 md:py-8">
        {/* Filo di Arianna */}
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-500">
          <a href="/percorsi" className="text-nrs-accent hover:underline">
            Percorsi
          </a>
          <span className="mx-2 text-stone-300" aria-hidden>
            /
          </span>
          <span className="text-nrs-hero">{title}</span>
        </p>

        <div className="mt-3">
          <PathSwitcher active={pathId} />
        </div>

        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-nrs-accent">
          {eyebrow}
        </p>

        {seoTitle ? <SeoH1>{seoTitle}</SeoH1> : null}
        {seoTitle ? (
          <h2 className="mt-1 font-serif text-2xl font-bold uppercase leading-snug tracking-[0.02em] text-nrs-hero md:text-3xl">
            {title}
          </h2>
        ) : (
          <h1 className="mt-1 font-serif text-2xl font-bold uppercase leading-snug tracking-[0.02em] text-nrs-hero md:text-3xl">
            {title}
          </h1>
        )}

        <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600">
          {lead}
        </p>

        {/* CTA sopra la piega — azione immediata */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <a
            href={primaryHref}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-nrs-accent px-4 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-nrs-accent-hover"
          >
            {primaryLabel} →
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#25D366] px-4 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:brightness-95"
          >
            {whatsappLabel}
          </a>
        </div>
        <p className="mt-2 text-center text-xs text-stone-500 sm:text-left">
          Oppure{" "}
          <a
            href="/preventivo"
            className="font-semibold text-nrs-accent hover:underline"
          >
            apri il preventivo guidato
          </a>
          {" · "}
          risposta in {site.responseTime}
        </p>

        {/* Foto realistica */}
        <div className="relative mt-6 aspect-[16/10] overflow-hidden border border-stone-400/50 bg-stone-300">
          <div
            className="nrs-photo-bw absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: imagePos,
            }}
            role="img"
            aria-label={title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nrs-hero/55 via-transparent to-transparent" />
          <span className="absolute left-3 top-3 bg-nrs-accent px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white">
            {tag}
          </span>
        </div>

        {/* Passi */}
        <section className="mt-8" aria-labelledby="path-steps-title">
          <h2
            id="path-steps-title"
            className="font-serif text-lg font-bold uppercase tracking-[0.04em] text-nrs-hero"
          >
            Come funziona
          </h2>
          <ol className="mt-4 space-y-3">
            {steps.map((step) => (
              <li
                key={step.n}
                className="flex gap-3 border border-stone-300 bg-white p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-nrs-hero text-[12px] font-bold text-white">
                  {step.n}
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-bold uppercase tracking-[0.04em] text-nrs-hero">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Prova sociale */}
        <div className="mt-8">
          <FeaturedCaseStrip
            limit={4}
            variant="compact"
            title="Lavori simili già fatti"
          />
        </div>

        {/* Altri percorsi */}
        <section className="mt-8 border border-stone-300 bg-white p-4">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-500">
            Non è il percorso giusto?
          </h2>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            {pathRoutesLinks(pathId).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center border border-stone-300 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </section>

        {/* CTA finale */}
        <div className="mt-8 border border-nrs-accent/40 bg-stone-50 p-5 text-center">
          <p className="font-serif text-xl font-bold uppercase text-nrs-hero">
            Pronto a partire?
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Ti rispondiamo in {site.responseTime}, senza impegno.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <a
              href={primaryHref}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-nrs-accent px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white hover:bg-nrs-accent-hover"
            >
              {primaryLabel} →
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-stone-300 bg-white px-5 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-nrs-hero hover:border-nrs-accent hover:text-nrs-accent"
            >
              {whatsappLabel}
            </a>
          </div>
        </div>
      </div>

      <LandingMobileDock
        primaryHref={primaryHref}
        primaryLabel={primaryLabel}
        whatsappHref={waHref}
      />
    </div>
  );
}

function pathRoutesLinks(active: PathRouteId) {
  const all = [
    { id: "preventivo" as const, href: "/preventivo", label: "Preventivo online" },
    { id: "remoto" as const, href: "/progetto-remoto", label: "Progetto remoto" },
    { id: "chiavi" as const, href: "/chiavi-in-mano", label: "Chiavi in mano Roma" },
  ];
  return all.filter((r) => r.id !== active);
}
