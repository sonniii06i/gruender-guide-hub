import { VAT_RATE } from "@/config/pricing";

// Rechenbasis der Vergleichsseite /vergleich/gruendung-selbst-steuerberater-gruenderx (growth-lp 14.11.2026).
// Eigene Datei, damit Seite und Test dieselben Zahlen nehmen.

export const VERGLEICH_STAND = { text: "07.12.2026", iso: "2026-12-07" };

/**
 * StBVV, am 07.12.2026 erneut am Verordnungstext gelesen (Tabellen nach BGBl. 2025 I Nr. 105):
 * § 25 Abs. 1: Einnahmenüberschussrechnung 5/10 bis 30/10 einer vollen Gebühr nach Tabelle B, Gegenstandswert mindestens 17.500 €.
 * Anlage 2 (Tabelle B): volle Gebühr bei einem Gegenstandswert bis 17.500 € = 166 €.
 * § 13: Zeitgebühr 16,50 bis 41 € je angefangene Viertelstunde.
 * Anlage 2 (Tabelle B): volle Gebühr bei einem Gegenstandswert bis 50.000 € = 263 € (Beispiel höhere Einnahmen).
 */
export const STBVV = {
  mindestGegenstandswert: 17_500,
  volleGebuehrTabelleBCents: 166_00,
  zehntelVon: 5,
  zehntelBis: 30,
  zeitVonCents: 16_50,
  zeitBisCents: 41_00,
  volleGebuehrTabelleB50000Cents: 263_00,
} as const;

/**
 * § 24 Abs. 1 Nr. 1 StBVV: Einkommensteuererklärung 1/10 bis 6/10 einer vollen Gebühr nach Tabelle A,
 * Gegenstandswert = Summe der positiven Einkünfte (also auch das Gehalt), mindestens 8.000 €.
 * Anlage 1 (Tabelle A): volle Gebühr bei einem Gegenstandswert bis 40.000 € = 1.125 €.
 */
export const STBVV_EST = {
  mindestGegenstandswert: 8_000,
  beispielEinkuenfte: 40_000,
  volleGebuehrTabelleACents: 1_125_00,
  zehntelVon: 1,
  zehntelBis: 6,
} as const;

const brutto = (cents: number) => Math.round(cents * (1 + VAT_RATE));
export const EUER_HONORAR = {
  nettoVon: (STBVV.volleGebuehrTabelleBCents * STBVV.zehntelVon) / 10,
  nettoBis: (STBVV.volleGebuehrTabelleBCents * STBVV.zehntelBis) / 10,
  get bruttoVon() { return brutto(this.nettoVon); },
  get bruttoBis() { return brutto(this.nettoBis); },
};

/** EÜR-Honorar bei 50.000 € Betriebseinnahmen (Tabelle B), netto. */
export const EUER_HONORAR_50K = {
  nettoVon: (STBVV.volleGebuehrTabelleB50000Cents * STBVV.zehntelVon) / 10,
  nettoBis: (STBVV.volleGebuehrTabelleB50000Cents * STBVV.zehntelBis) / 10,
};

/** Honorar für die Einkommensteuererklärung im Beispiel (40.000 € positive Einkünfte), netto. */
export const EST_HONORAR = {
  nettoVon: (STBVV_EST.volleGebuehrTabelleACents * STBVV_EST.zehntelVon) / 10,
  nettoBis: (STBVV_EST.volleGebuehrTabelleACents * STBVV_EST.zehntelBis) / 10,
};
