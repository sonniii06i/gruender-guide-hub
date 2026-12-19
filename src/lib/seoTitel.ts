/**
 * Seitentitel mit Längengrenze (SEO 14.12.2026).
 *
 * Google kürzt Titel ab etwa 60 Zeichen. Vorlagen mit variablen Teilen
 * (Bundesland, Kategoriename, Anbieterzahl) übergeben mehrere Fassungen,
 * von der ausführlichsten zur knappsten. Genommen wird die erste, die in
 * die Grenze passt; passt keine, die letzte.
 */
export const TITEL_MAX = 60;

export function titelMitGrenze(fassungen: readonly string[], max: number = TITEL_MAX): string {
  if (fassungen.length === 0) throw new Error("titelMitGrenze: keine Fassung übergeben");
  return fassungen.find((t) => t.length <= max) ?? fassungen[fassungen.length - 1];
}

/** /gewerbe-anmelden/<land> */
export function gewerbeLandTitel(land: string): string {
  return titelMitGrenze([
    `Gewerbe anmelden in ${land}: Kosten, online, zuständig | GründerX`,
    `Gewerbe anmelden in ${land}: Kosten, online, zuständig`,
    `Gewerbe anmelden in ${land}: Kosten & online | GründerX`,
    `Gewerbe anmelden in ${land}: Kosten & online`,
  ]);
}

/** /anbieter/kategorie/<slug> */
export function anbieterKategorieTitel(titel: string, anzahl: number): string {
  return titelMitGrenze([
    `${titel}: ${anzahl} Anbieter im Vergleich | GründerX`,
    `${titel}: ${anzahl} Anbieter im Vergleich`,
    `${titel}: ${anzahl} Anbieter | GründerX`,
    `${titel}: ${anzahl} Anbieter`,
  ]);
}

/** /anbieter */
export function anbieterUebersichtTitel(anzahl: number, kategorien: number): string {
  return titelMitGrenze([
    `Anbieter-Vergleich für Gründer: ${anzahl} Anbieter, ${kategorien} Kategorien | GründerX`,
    `Anbieter-Vergleich für Gründer: ${anzahl} Anbieter, ${kategorien} Kategorien`,
    `Anbieter-Vergleich für Gründer: ${anzahl} Anbieter`,
  ]);
}
