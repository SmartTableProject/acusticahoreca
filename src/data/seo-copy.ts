/** Copy SEO ufficiale — H1 semantici e meta (allineati alle query Search Console) */

export const seoH1 = {
  home: "Correzione Acustica e Pannelli Fonoassorbenti per Ristoranti e Locali HoReCa a Roma e Centro Italia",
  percorsi:
    "Servizi di Correzione Acustica per Ristoranti: Preventivo Online, Progetto a Distanza e Chiavi in Mano Roma",
  prodotti:
    "Pannelli Fonoassorbenti per Ristoranti: Catalogo SoundOff Ignifugo (Hexagon, Basfon, Wave, Isole)",
  portfolio:
    "Casi Studio Acustica HoReCa: 44 Ristoranti e Locali Documentati a Roma e in Italia",
  acusticaRoma:
    "Correzione Acustica Ristoranti a Roma: Pannelli Fonoassorbenti, Sopralluogo e Posa Chiavi in Mano",
  preventivo: "Preventivo Rapido Correzione Acustica Locale HoReCa in 24–48 Ore",
  chiaviInMano:
    "Chiavi in Mano Acustica Ristoranti Roma: Sopralluogo, Fornitura e Posa",
  progettoRemoto:
    "Progetto Acustico a Distanza: Foto, Planimetria e Fornitura SoundOff in Italia",
} as const;

export const seoMeta = {
  home: {
    title: "Correzione Acustica Ristoranti Roma | Pannelli Fonoassorbenti",
    description:
      "Correzione acustica per ristoranti a Roma: pannelli fonoassorbenti certificati SoundOff, 44+ locali reali, preventivo in 24-48h.",
  },
  percorsi: {
    title: "Servizi Correzione Acustica Ristoranti | NRS Roma",
    description:
      "Preventivo online, progetto a distanza e chiavi in mano a Roma. Correzione acustica ristoranti con prodotti SoundOff certificati.",
  },
  prodotti: {
    title: "Pannelli Fonoassorbenti Ristorante | Catalogo SoundOff",
    description:
      "Pannelli fonoassorbenti per ristoranti: Hexagon, Basfon, Wave e isole acustiche sospese. Certificati locali pubblici, preventivo 24-48h.",
  },
  portfolio: {
    title: "Casi Studio Correzione Acustica Ristoranti Roma",
    description:
      "Casi studio acustica ristoranti: problema, soluzione e risultato. 44 locali documentati a Roma e in Italia. Preventivo in 24-48h.",
  },
  acusticaRoma: {
    title: "Acustica Ristoranti Roma | Correzione Acustica e Pannelli",
    description:
      "Acustica ristoranti a Roma: correzione acustica con pannelli fonoassorbenti e isole. Sopralluogo in provincia, 44+ locali reali, preventivo 24-48h.",
  },
  preventivo: {
    title: "Preventivo Correzione Acustica Ristorante | 24–48h",
    description:
      "Preventivo correzione acustica per ristoranti in 24–48 ore. Calcola i mq fonoassorbenti. SoundOff certificati, 44+ locali reali.",
  },
} as const;

/** Meta dedicate schede prodotto (query GSC: isole acustiche, ecc.) */
export const productSeo: Record<
  string,
  { title: string; description: string; h1: string }
> = {
  isole: {
    title: "Isole Acustiche per Ristoranti | Sospese a Soffitto SoundOff",
    description:
      "Isole acustiche sospese per ristoranti: assorbimento bilaterale, design a soffitto, materiali per locali pubblici. Preventivo SoundOff in 24-48h a Roma.",
    h1: "Isole Acustiche Sospese a Soffitto per Ristoranti e Locali HoReCa",
  },
  "hexagon-kit": {
    title: "Hexagon Kit Pannelli Fonoassorbenti Parete | SoundOff",
    description:
      "Hexagon Kit: pannelli fonoassorbenti esagonali per pareti ristorante. Tessuto personalizzabile, montaggio guidato, preventivo 24-48h.",
    h1: "Hexagon Kit — Pannelli Fonoassorbenti Esagonali per Pareti Sala",
  },
  basfon: {
    title: "Basfon Pannelli Fonoassorbenti Soffitto Ignifughi",
    description:
      "Basfon melammina: pannelli fonoassorbenti a soffitto ignifughi per ristoranti e locali pubblici. Preventivo SoundOff in 24-48h.",
    h1: "Basfon — Pannelli Fonoassorbenti Ignifughi a Soffitto",
  },
  wave: {
    title: "Wave High Performance Pannelli Acustici Ristorante",
    description:
      "Wave High Performance: pannelli acustici ad alto rendimento per sale ristorante con forte riverbero. Preventivo in 24-48h.",
    h1: "Wave High Performance — Pannelli Acustici ad Alto Rendimento",
  },
};
