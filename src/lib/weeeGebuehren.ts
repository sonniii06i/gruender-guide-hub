/**
 * Gebühren der stiftung ear nach ElektroGBattDGGebV (Anlage, Fassung vom 02.12.2026), netto in Cent.
 * Die stiftung ear nennt Nettobeträge, die Umsatzsteuer kommt dazu. Abgerufen am 28.12.2026.
 */
export const WEEE_STAND = "28.12.2026";
export const WEEE_GEBUEHR = { registrierung: 950, quartal: 3280, garantieJeGeraeteart: 380, glaubhaftmachung: 1890 } as const;

export interface WeeeKosten { einmalig: number; jaehrlich: number; erstesJahr: number; erstesJahrBrutto: number }

/** Eine Marke, volle vier Quartale. b2c mit kollektiver Garantie, b2b mit Glaubhaftmachung statt Garantie. */
export function weeeKosten(geraetearten: number, art: "b2c" | "b2b"): WeeeKosten {
  const g = WEEE_GEBUEHR;
  const einmalig = geraetearten * (g.registrierung + (art === "b2b" ? g.glaubhaftmachung : 0));
  const jaehrlich = 4 * g.quartal + (art === "b2c" ? geraetearten * g.garantieJeGeraeteart : 0);
  const erstesJahr = einmalig + jaehrlich;
  return { einmalig, jaehrlich, erstesJahr, erstesJahrBrutto: Math.round((erstesJahr * 119) / 100) };
}
