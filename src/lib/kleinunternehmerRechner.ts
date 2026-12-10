// Kleinunternehmer-Rechner (Gratis-Tool /kleinunternehmer-rechner, Rechtsstand 10.12.2026).
// Zwei Fragen: Gilt die Kleinunternehmerregelung im Jahr J? Und was kostet oder bringt die Regelbesteuerung in Euro?
// Quellen:
// - § 19 Abs. 1 bis 3 UStG: 25.000 € im Vorjahr, 100.000 € im laufenden Jahr; Verzicht bis Ende Februar des
//   zweiten Folgejahres, bindet mindestens fünf Kalenderjahre, Widerruf nur mit Wirkung vom Beginn eines Folgejahres.
// - BMF 18.03.2025 (III C 3 - S 7360/00027/044/105), UStAE 19.1 Abs. 2 und 3: Schon der Umsatz, der die Grenze
//   überschreitet, ist steuerpflichtig; im Gründungsjahr gilt die Grenze von 25.000 €, ohne Hochrechnung.
// - § 12 UStG (19 % / 7 %), § 15 Abs. 2 UStG (kein Vorsteuerabzug), § 13b Abs. 5 UStG i. V. m. UStAE 19.1 Abs. 1
//   Satz 3 (Steuer auf Leistungen ausländischer Anbieter schuldet auch der Kleinunternehmer).
// - § 15a Abs. 1 und 5 UStG, § 44 Abs. 1 UStDV, UStAE 15a.2 Abs. 2 Satz 3 Nr. 1 Buchst. d: je Jahr ein Fünftel,
//   erst wenn die Vorsteuer je Wirtschaftsgut 1.000 € übersteigt.
import { KU_LAUFEND, KU_VORJAHR } from "@/lib/kleinunternehmer";

export const KU_JAHR = 2027;
export const KU_STAND = "10.12.2026";
export const VORSTEUER_15A_GRENZE = 1000;

export type KuStart = "vorher" | "vorjahr" | "jahr"; // vor J-1, in J-1, in J gegründet
export type KuModus = "ku" | "regel" | "verzicht"; // wie 2026 abgerechnet wird

export type StatusEingabe = {
  start: KuStart;
  /** Vereinnahmter Gesamtumsatz des Vorjahres ohne Umsatzsteuer und ohne Anlagenverkäufe. */
  umsatzVorjahr: number;
  /** Erwarteter Gesamtumsatz im Jahr J. */
  umsatzJahr: number;
  modus: KuModus;
  /** Erstes Kalenderjahr, für das der Verzicht gilt. */
  verzichtAb?: number;
};

export type KuStatus =
  | { art: "ku"; grenze: number; widerrufNoetig: boolean }
  | { art: "ku-bis"; grenze: number; widerrufNoetig: boolean; monat: number }
  | { art: "pflicht" }
  | { art: "bindung"; bis: number };

/**
 * Monat, in dem die Grenze bei gleichmäßigem Umsatz überschritten wird (1–12).
 * Wer erst im Jahr J startet, verteilt den Umsatz auf eine unbekannte Zahl Monate; gerechnet wird ab Januar.
 */
export function monatDerUeberschreitung(umsatzJahr: number, grenze: number): number {
  return Math.min(12, Math.floor((grenze * 12) / umsatzJahr + 1e-9) + 1);
}

/** Ist der neue Umsatz noch steuerfrei? (UStAE 19.1 Abs. 2 Satz 4: Der überschreitende Umsatz ist es ganz nicht mehr.) */
export function umsatzSteuerfrei(bisher: number, neu: number, grenze = KU_LAUFEND): boolean {
  return bisher + neu <= grenze;
}

export function kuStatus(e: StatusEingabe, jahr = KU_JAHR): KuStatus {
  if (e.start !== "jahr" && e.modus === "verzicht" && e.verzichtAb && e.verzichtAb + 4 >= jahr)
    return { art: "bindung", bis: e.verzichtAb + 4 };
  if (e.start !== "jahr" && e.umsatzVorjahr > KU_VORJAHR) return { art: "pflicht" };
  const grenze = e.start === "jahr" ? KU_VORJAHR : KU_LAUFEND;
  const widerrufNoetig = e.start !== "jahr" && e.modus === "verzicht";
  if (e.umsatzJahr > grenze) return { art: "ku-bis", grenze, widerrufNoetig, monat: monatDerUeberschreitung(e.umsatzJahr, grenze) };
  return { art: "ku", grenze, widerrufNoetig };
}

/** Letzter Tag für den Verzicht, der ab Beginn von `jahr` gelten soll (§ 19 Abs. 3 Satz 1 UStG), als TT.MM.JJJJ. */
export function verzichtFrist(jahr: number): string {
  const d = new Date(Date.UTC(jahr + 2, 2, 0));
  return `${String(d.getUTCDate()).padStart(2, "0")}.02.${jahr + 2}`;
}

export type VergleichEingabe = {
  /** Jahreseinnahmen: Firmenkunden netto, Privatkunden mit dem Preis, den sie zahlen. */
  umsatz: number;
  /** Anteil der Kunden ohne Vorsteuerabzug, 0–100. */
  privatProzent: number;
  /** Steuersatz auf die eigenen Umsätze: 19 oder 7. */
  satz: 19 | 7;
  /** Einkäufe mit 19 % bzw. 7 % deutscher Umsatzsteuer, Bruttobetrag der Rechnungen. */
  einkauf19: number;
  einkauf7: number;
  /** Leistungen ausländischer Anbieter ohne ausgewiesene Umsatzsteuer (§ 13b), netto. */
  ausland: number;
  /** Umsatzsteuer einer Anschaffung aus den Vorjahren, deren Fünfjahreszeitraum das ganze Jahr J umfasst. */
  anschaffungUst: number;
};

export type Vergleich = {
  /** Umsatzsteuer, die bei gleichen Endpreisen aus den Einnahmen von Privatkunden herausgeht. */
  ustAusPrivat: number;
  vorsteuer: number;
  steuer13b: number;
  berichtigung15a: number;
  /** Regelbesteuerung minus Kleinunternehmer, vor Einkommensteuer, bei gleichen Endpreisen für Privatkunden. */
  vorteilRegel: number;
  /** Wie oben, wenn Privatkunden die Umsatzsteuer zusätzlich zahlen. */
  vorteilRegelMitAufschlag: number;
  /** Privatkundenanteil in Prozent, bei dem beide Wege gleich viel übrig lassen (null = auch bei 100 % lohnt die Regelbesteuerung). */
  gleichstandProzent: number | null;
};

export function vergleiche(e: VergleichEingabe): Vergleich {
  const anteil = Math.min(100, Math.max(0, e.privatProzent)) / 100;
  const faktor = e.satz / (100 + e.satz);
  const ustAusPrivat = e.umsatz * anteil * faktor;
  const vorsteuer = (e.einkauf19 * 19) / 119 + (e.einkauf7 * 7) / 107;
  const steuer13b = e.ausland * 0.19;
  const berichtigung15a = e.anschaffungUst > VORSTEUER_15A_GRENZE ? e.anschaffungUst / 5 : 0;
  const plus = vorsteuer + steuer13b + berichtigung15a;
  const voll = e.umsatz * faktor;
  const gleichstand = voll > 0 ? (plus / voll) * 100 : null;
  return {
    ustAusPrivat,
    vorsteuer,
    steuer13b,
    berichtigung15a,
    vorteilRegel: plus - ustAusPrivat,
    vorteilRegelMitAufschlag: plus,
    gleichstandProzent: gleichstand !== null && gleichstand <= 100 ? gleichstand : null,
  };
}
