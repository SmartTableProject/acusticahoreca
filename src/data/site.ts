export const site = {
  name: "NRS Soluzioni Acustiche",
  legalName: "NRS — Noise Reduction System",
  logoSubline: "Acustica HoReCa",
  logoCategory: "Officina tecnica",
  /** Logo ufficiale bloccato — non modificare file/componente Logo */
  logoLocked: true,
  /** H1 hero — parla al ristoratore */
  heroHeadline: "Il tuo locale, finalmente silenzioso e confortevole.",
  /** Identità brand (logo, footer, SEO secondario) */
  clientMessage: "Roma e Centro Italia. Facciamo sul serio.",
  clientSubline: "Sopralluogo in zona, online altrove. Onesti sui tempi.",
  tagline: "Acustica per ristoranti e locali HoReCa. Roma e Centro Italia.",
  /** Canonico = www (Vercel fa 308 da apex → www) */
  domain: "https://www.acusticahoreca.it",
  /**
   * Porta d’ingresso per traffico freddo (bio, Ads, Maps, QR, firma).
   * Sempre home/Realizzazioni — non Contatti o Preventivo.
   */
  entryUrl: "/",
  email: "preventivi@acusticahoreca.it",
  emailPreventivi: "preventivi@acusticahoreca.it",
  emailInfo: "info@acusticahoreca.it",
  phone: "+39 393 97 45 428",
  phoneTel: "+393939745428",
  whatsappUrl: "https://wa.me/393939745428",
  yearsExperience: 10,
  supplier: "SoundOff — 2B Resine",
  partnerLabel: "Partner tecnico SoundOff — 2B Resine",
  responseTime: "24–48 ore lavorative",
  priceLabel: "Preventivo online · 24–48h",
  partnerMarket: "Roma e Centro Italia",
  surveyArea: "Roma e provincia",
  marketArea: "Roma e Centro Italia",
  partnerNote:
    "Per installazioni fuori Roma collaboriamo con partner tecnici selezionati, su disponibilità.",
  piva: "10847041000",
  titolare: "Pasquale Paglialunga",
  facebookUrl: "https://www.facebook.com/NRS.Soluzioni.acustiche",
  instagramUrl: "https://www.instagram.com/nrs.acustica/",
} as const;

type EntryUtm = {
  source: string;
  medium: string;
  campaign: string;
  content?: string;
  term?: string;
};

/**
 * URL assoluto della home con UTM — unico ingresso da social/Ads/QR.
 * Esempio: entryWithUtm({ source: "instagram", medium: "social", campaign: "bio" })
 */
export function entryWithUtm({
  source,
  medium,
  campaign,
  content,
  term,
}: EntryUtm): string {
  const url = new URL(site.entryUrl, site.domain);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", campaign);
  if (content) url.searchParams.set("utm_content", content);
  if (term) url.searchParams.set("utm_term", term);
  return url.toString();
}

/** Self-test: ingresso = home, UTM presenti, nessuna pagina interna. */
export function selfTestEntryUrl(): { ok: boolean; message: string } {
  const sample = entryWithUtm({
    source: "google",
    medium: "cpc",
    campaign: "roma_search",
  });
  const ok =
    site.entryUrl === "/" &&
    sample.startsWith(`${site.domain}/?`) &&
    sample.includes("utm_source=google") &&
    sample.includes("utm_campaign=roma_search") &&
    !sample.includes("/contatti") &&
    !sample.includes("/preventivo");
  return {
    ok,
    message: ok
      ? "Tutto collegato: ingresso = home con UTM"
      : "Attenzione: entryUrl non punta alla home o UTM assenti",
  };
}

/** Nav secondaria (fuori dalle 4 schede) */
export const navLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/contatti", label: "Contatti" },
] as const;

/** Allineati ai 3 livelli servizio (footer strip) */
export const servicePillars = [
  "Preventivo online",
  "Progetto a distanza",
  "Chiavi in mano Roma",
] as const;

/** Link percorsi / contatti — path veri che aprono sempre */
export const contactTierLinks = {
  online: "/preventivo",
  remote: "/progetto-remoto",
  roma: "/chiavi-in-mano",
  partner: "/contatti?tipo=installazione-partner",
  preventivo: "/preventivo",
  percorsi: "/percorsi",
  prodotti: "/prodotti",
  realizzazioni: "/",
  contattiRemoto: "/contatti?tipo=consulenza-remota",
  contattiRoma: "/contatti?tipo=sopralluogo-roma",
} as const;
