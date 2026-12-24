/**
 * Umsatzsteuer-Rechnung für den freien Rechner auf /tools/ust-rechner.
 *
 * Gerechnet wird in ganzen Cent. Quellen, alle live abgerufen am 25.12.2026:
 *  - § 12 UStG (gesetze-im-internet.de): 19 % Regelsatz, 7 % ermäßigt.
 *  - Abschn. 14.5 Abs. 20 Satz 2 und 3 UStAE (BMF, Stand 13.11.2026): Steuerbetrag centgenau, bis zur
 *    Ziffer 4 abrunden, darüber aufrunden.
 *  - Abschn. 15.4 Abs. 2 und 3 UStAE: Steuer aus dem Bruttobetrag = Brutto × Satz / (100 + Satz),
 *    Beispiel 149,95 € → 23,94 € Steuer, 126,01 € Entgelt.
 *  - Normalsätze FR/IT/ES: EU-Kommission, „Your Europe", VAT rules and rates (dort geprüft 13.07.2026).
 */
export const UST_STAND = "25.12.2026";

export type UstSatzId = "de19" | "de7" | "fr20" | "it22" | "es21";
export type Richtung = "netto" | "brutto";

export const UST_SAETZE: { id: UstSatzId; prozent: number; land: string; label: string }[] = [
  { id: "de19", prozent: 19, land: "Deutschland", label: "19 % Deutschland" },
  { id: "de7", prozent: 7, land: "Deutschland", label: "7 % Deutschland" },
  { id: "fr20", prozent: 20, land: "Frankreich", label: "20 % Frankreich" },
  { id: "it22", prozent: 22, land: "Italien", label: "22 % Italien" },
  { id: "es21", prozent: 21, land: "Spanien", label: "21 % Spanien" },
];

const PROZENT = Object.fromEntries(UST_SAETZE.map((s) => [s.id, s.prozent])) as Record<UstSatzId, number>;

/** Obergrenze je Betrag: 100 Mio. €, damit alle Zwischenwerte exakt bleiben. */
export const MAX_CENT = 10_000_000_000;

/** Division zweier nicht negativer Ganzzahlen, ab der Hälfte aufgerundet. */
const teilen = (zaehler: number, nenner: number) => Math.floor((2 * zaehler + nenner) / (2 * nenner));

export interface UstBetrag {
  netto: number;
  steuer: number;
  brutto: number;
}

/** Ein Betrag in Cent, aufgeteilt in Netto, Steuer und Brutto. */
export function rechneUst(cent: number, satz: UstSatzId, richtung: Richtung): UstBetrag {
  const p = PROZENT[satz];
  if (richtung === "netto") {
    const steuer = teilen(cent * p, 100);
    return { netto: cent, steuer, brutto: cent + steuer };
  }
  const steuer = teilen(cent * p, 100 + p);
  return { netto: cent - steuer, steuer, brutto: cent };
}

export interface UstPosition {
  cent: number;
  satz: UstSatzId;
}

export interface UstErgebnis {
  gruppen: ({ satz: UstSatzId } & UstBetrag)[];
  summe: UstBetrag;
  /** Steuer bei Rundung je Position minus Steuer bei Rundung je Steuersatz (in Cent). */
  rundungsdifferenz: number;
}

/** Positionen nach Steuersatz zusammenfassen; die Steuer wird je Satz einmal gerundet. */
export function rechnePositionen(positionen: UstPosition[], richtung: Richtung): UstErgebnis {
  const gruppen = UST_SAETZE.flatMap(({ id }) => {
    const treffer = positionen.filter((p) => p.satz === id && p.cent > 0);
    if (!treffer.length) return [];
    return [{ satz: id, ...rechneUst(treffer.reduce((s, p) => s + p.cent, 0), id, richtung) }];
  });
  const summe = gruppen.reduce<UstBetrag>(
    (s, g) => ({ netto: s.netto + g.netto, steuer: s.steuer + g.steuer, brutto: s.brutto + g.brutto }),
    { netto: 0, steuer: 0, brutto: 0 },
  );
  const einzeln = positionen.reduce((s, p) => s + rechneUst(p.cent, p.satz, richtung).steuer, 0);
  return { gruppen, summe, rundungsdifferenz: einzeln - summe.steuer };
}

/**
 * Deutsche Betragseingabe in Cent: „1.234,56", „1234,5", „1234.56", „1.234".
 * Leer = 0; unlesbar, negativ oder über der Obergrenze = null.
 */
export function leseBetrag(eingabe: string): number | null {
  const t = eingabe.replace(/[\s€]/g, "");
  if (!t) return 0;
  const m =
    t.match(/^(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{0,2}))?$/) ?? // Punkt = Tausender, Komma = Cent
    t.match(/^(\d+)\.(\d{1,2})$/); // Punkt als Dezimalzeichen
  if (!m) return null;
  const cent = Number(m[1].replace(/\./g, "")) * 100 + Number((m[2] ?? "").padEnd(2, "0"));
  return cent <= MAX_CENT ? cent : null;
}

export const formatCent = (cent: number) =>
  `${(cent / 100).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
