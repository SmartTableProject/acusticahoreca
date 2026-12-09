/** Prodotti standard — preventivo online (senza checkout) */
import { retailBands } from "@/data/listino-pubblico";

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  idealFor: string;
  benefits: string[];
  priceFrom: string;
  priceHint: string;
  /** Fascia orientativa materiale — NON è un quotazione */
  priceBand: string;
  priceBandNote: string;
  install: "fai-da-te" | "partner" | "roma";
  badge?: string;
  image: string;
  gallery: string[];
};

export const priceDisclaimer =
  "Niente listino chiuso sul sito: ogni sala è diversa. Ti mandiamo 1–2 opzioni chiare (essenziale / completo) in 24–48 ore lavorative, senza impegno.";

/** Copy breve sotto il riepilogo wizard — rassicura, non spaventa */
export const preventivoReassure =
  "Vedi prima i lavori simili, poi ricevi cifre precise sul tuo locale — non un range largo inventato online.";

export const standardProducts: Product[] = [
  {
    id: "hexagon-kit",
    name: "Hexagon Kit",
    description:
      "Moduli esagonali in poliestere, tessuto personalizzabile. Ideale per pareti in sala ristorante.",
    longDescription:
      "Il kit esagonale è la scelta più richiesta nei ristoranti: moduli modulari, tessuto a scelta, montaggio guidato. Riduce il riverbero sulle pareti senza «chiudere» esteticamente la sala. Formato kit standard 2000×1200 mm; disponibili anche moduli singoli.",
    idealFor: "Sale ristorante, bar, pizzerie con pareti libere",
    benefits: [
      "Tessuto Pugi personalizzabile sul colore del locale",
      "Montaggio fai-da-te con guida inclusa",
      "Estetica arredo, non «pannello tecnico»",
      "Preventivo rapido su kit o pezzi",
    ],
    priceFrom: "Preventivo online · 24–48h",
    priceHint: "Fascia sul kit 2000×1200 o sui singoli moduli — ti quotiamo dopo i dati del locale.",
    priceBand: retailBands.hexagonKit.label,
    priceBandNote: retailBands.hexagonKit.note,
    install: "fai-da-te",
    badge: "Più richiesto",
    // Foto ufficiali 2B Resine / SoundOff (non portfolio locali)
    image: "/prodotti/hexagon-kit.jpg",
    gallery: [
      "/prodotti/hexagon-kit.jpg",
      "/prodotti/hexagon.jpg",
      "/prodotti/hexagon-2.jpg",
    ],
  },
  {
    id: "basfon",
    name: "Basfon — Melammina",
    description:
      "Pannelli a soffitto ignifughi, certificati per locali pubblici. Soluzione performante ed economica per HoReCa.",
    longDescription:
      "Basfon in melammina è pensato per soffitti di locali pubblici: performance acustica, reazione al fuoco adeguata agli ambienti HoReCa, costo contenuto. Disponibile nuda o verniciata RAL acqua (spessori 40/50 mm; formati 600×600, 1200×600).",
    idealFor: "Soffitti piani, locali con budget controllato, interventi ampi",
    benefits: [
      "Ignifugo, adatto a locali aperti al pubblico",
      "Ottimo rapporto prestazioni/prezzo in versione nuda",
      "RAL acqua per allinearsi al colore della sala",
      "Installazione con partner su richiesta",
    ],
    priceFrom: "Preventivo online · 24–48h",
    priceHint: "Nuda = fascia più bassa; RAL = fascia alta. Spesso la soluzione più economica per mq su soffitto.",
    priceBand: retailBands.basfon.label,
    priceBandNote: retailBands.basfon.note,
    install: "partner",
    image: "/prodotti/basfon-3.jpg",
    gallery: [
      "/prodotti/basfon-3.jpg",
      "/prodotti/basfon-white.jpg",
      "/prodotti/basfon-inst.jpg",
    ],
  },
  {
    id: "wave",
    name: "Wave High Performance",
    description:
      "Profilo onda ad alto rendimento acustico. Per sale con forte riverbero e poca superficie.",
    longDescription:
      "Wave High Performance concentra l'assorbimento dove serve: profilo a onda in melammina sp. 50 mm, alto rendimento, poco spazio occupato. Formati 600×600 e 1200×600.",
    idealFor: "Sale riverberanti con poca superficie disponibile",
    benefits: [
      "Alto rendimento su poca superficie",
      "Design distintivo a onda",
      "Montaggio guidato fai-da-te",
      "Partner SoundOff — 2B Resine",
    ],
    priceFrom: "Preventivo online · 24–48h",
    priceHint: "Quotazione a pezzo in base al layout della sala.",
    priceBand: retailBands.wave.label,
    priceBandNote: retailBands.wave.note,
    install: "fai-da-te",
    image: "/prodotti/wave.jpg",
    gallery: [
      "/prodotti/wave.jpg",
      "/prodotti/wave-2.jpg",
      "/prodotti/wave-rosa.jpg",
    ],
  },
  {
    id: "isole",
    name: "Isole acustiche sospese",
    description:
      "Isole acustiche sospese a soffitto per ristoranti: design e riduzione del riverbero senza chiudere la sala.",
    longDescription:
      "Le isole acustiche sospese (sp. 80 mm, diametri Ø800 / 1000 / 1200) sono pannelli flottanti a soffitto pensati per ristoranti, wine bar e sale HoReCa. Lavorano su entrambe le facce: abbassano il tempo di riverbero e restano un pezzo di arredo. Melammina base, RAL o poliestere+tessuto Pugi. Kit sospensione a parte. Ideali quando cerchi isole acustiche con impatto estetico immediato e posa pianificabile sugli orari del locale.",
    idealFor:
      "Soffitti alti, ristoranti design, hotel e locali dove i pannelli a soffitto “pieni” non bastano o non piacciono",
    benefits: [
      "Assorbimento bilaterale (isole acustiche sospese vere)",
      "Tre diametri standard per layout sala",
      "Finitura nuda, RAL o tessuto coordinato al locale",
      "Posa con partner o chiavi in mano a Roma",
    ],
    priceFrom: "Preventivo online · 24–48h",
    priceHint:
      "La quotazione dipende da diametro, finitura e punti di sospensione — ti diamo 1–2 opzioni chiare.",
    priceBand: retailBands.isole.label,
    priceBandNote: retailBands.isole.note,
    install: "partner",
    badge: "Design",
    image: "/prodotti/isole.jpg",
    gallery: [
      "/prodotti/isole.jpg",
      "/prodotti/isole-2.jpg",
      "/prodotti/isole-5.jpg",
      "/prodotti/isole-4.jpg",
    ],
  },
];

export const installLabels: Record<Product["install"], string> = {
  "fai-da-te": "Montaggio fai-da-te con guida inclusa",
  partner: "Installazione con partner (su richiesta)",
  roma: "Sopralluogo e posa — solo Roma e provincia",
};

export function getProduct(id: string) {
  return standardProducts.find((p) => p.id === id);
}

export type WizardBand = {
  /** Testo cliente: niente totali € spaventosi */
  label: string;
  note: string;
  /** Livello intervento stimato (per noi e per il messaggio) */
  tier: "essenziale" | "completo" | "design";
  tierLabel: string;
  /** Riga breve per email/WhatsApp interni */
  summaryLine: string;
};

/**
 * Stima qualitativa per il wizard.
 * NON mostra più totali €€–€€€€ al cliente (facevano scappare i lead).
 * La cifra vera arriva nel preventivo personalizzato.
 */
export function estimateWizardBand(opts: {
  mq: number;
  superfici: string[];
}): WizardBand {
  const { mq, superfici } = opts;
  if (!mq || mq < 1) {
    return {
      label: "Indica i mq della sala: prepariamo opzioni su misura",
      note: priceDisclaimer,
      tier: "essenziale",
      tierLabel: "Da definire",
      summaryLine: "Mq non indicati — quotazione dopo i dati.",
    };
  }

  const hasIsole = superfici.includes("isole");
  const hasParete = superfici.includes("parete");
  const hasSoffitto = superfici.includes("soffitto");
  const nSup = [hasSoffitto, hasParete, hasIsole].filter(Boolean).length;

  // Complessità grezza: mq + quante superfici + isole (più “design”)
  let score = mq / 40 + nSup;
  if (hasIsole) score += 1.2;
  if (mq >= 120) score += 0.8;

  let tier: WizardBand["tier"] = "essenziale";
  if (score >= 5.5 || (hasIsole && mq >= 80)) tier = "design";
  else if (score >= 3.2 || nSup >= 2 || mq >= 70) tier = "completo";

  const tierLabel =
    tier === "essenziale"
      ? "Opzione essenziale"
      : tier === "completo"
        ? "Opzione completa"
        : "Opzione design / multi-superficie";

  const focusParts: string[] = [];
  if (hasSoffitto) focusParts.push("soffitto");
  if (hasParete) focusParts.push("pareti");
  if (hasIsole) focusParts.push("isole sospese");
  const focus =
    focusParts.length > 0 ? focusParts.join(" + ") : "da definire insieme";

  return {
    label: `Sala ~${mq} mq · focus ${focus} · ${tierLabel.toLowerCase()}`,
    note: priceDisclaimer,
    tier,
    tierLabel,
    summaryLine: `Profilo stimato: ${tierLabel} (sala ~${mq} mq, ${focus}). Cliente NON ha visto un range € totale sul sito — quotare con 1–2 opzioni chiare.`,
  };
}
