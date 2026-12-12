/**
 * Sprachfassungen (AEO-Konzept 08.12.2026, Betreiber: „alle Lücken schließen“): englischer Kern
 * neben der deutschen Seite. Jedes Paar trägt hreflang de/en und x-default (= deutsche Fassung,
 * GründerX richtet sich an Gründer in Deutschland). Die Seo-Komponente liest diese Liste selbst,
 * damit beide Seiten eines Paars dieselben Verweise tragen.
 */
export const SITE_ORIGIN = "https://gruenderx.de";

export const SPRACH_PAARE: { de: string; en: string }[] = [
  { de: "/", en: "/en" },
  { de: "/was-ist-gruenderx", en: "/en/what-is-gruenderx" },
];

export interface HreflangVerweis {
  hreflang: "de" | "en" | "x-default";
  href: string;
}

const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

/** hreflang-Verweise für einen Pfad; leer, wenn es keine zweite Sprachfassung gibt. */
export function hreflangFuer(pfad: string): HreflangVerweis[] {
  const p = norm(pfad);
  const paar = SPRACH_PAARE.find((x) => x.de === p || x.en === p);
  if (!paar) return [];
  const url = (q: string) => `${SITE_ORIGIN}${q}`;
  return [
    { hreflang: "de", href: url(paar.de) },
    { hreflang: "en", href: url(paar.en) },
    { hreflang: "x-default", href: url(paar.de) },
  ];
}

/** Sprache einer Seite aus ihrem Pfad. */
export const spracheVon = (pfad: string): "de" | "en" => (pfad === "/en" || pfad.startsWith("/en/") ? "en" : "de");
