// Steuertermine eines Kalenderjahres (Gratis-Tool /steuertermine-2027, Stand 03.12.2026).
// Die Termine rechnet dieselbe Logik wie der Steuerkalender im Abo (lib/steuerFristen.ts);
// hier kommen die Jahresübersicht, die Schonfrist und die Prüfung der Landesfeiertage dazu.
// Quellen (alle am 03.12.2026 auf gesetze-im-internet.de gelesen):
// - § 18 Abs. 1, 2, 2a UStG: Voranmeldung und Zahlung am 10. Tag nach Ablauf des Zeitraums;
//   Quartal als Regel, Monat ab 9.000 € Vorjahressteuer, Befreiung bis 2.000 €;
//   Satz 4 (Neugründer: Monat im Gründungs- und Folgejahr), Satz 6 (Ausnahme nur „Für die
//   Besteuerungszeiträume 2021 bis 2026“).
// - §§ 46–48 UStDV: Dauerfristverlängerung um einen Monat; Sondervorauszahlung 1/11 nur bei
//   Monatszahlern, Antrag bis zur ersten betroffenen Voranmeldung.
// - § 37 Abs. 1 EStG (10.03., 10.06., 10.09., 10.12.), § 31 Abs. 1 KStG (entsprechend),
//   § 19 Abs. 1 GewStG (15.02., 15.05., 15.08., 15.11.).
// - § 41a Abs. 1, 2 EStG: Lohnsteuer-Anmeldung am 10.; Monat > 5.000 €, Quartal > 1.080 €, sonst Jahr.
// - § 18a Abs. 1 UStG: Zusammenfassende Meldung bis zum 25.; Quartal bis 50.000 € je Quartal.
// - § 149 Abs. 2, 3 AO: Erklärungen sieben Monate nach Jahresende, mit Berater letzter Februartag
//   des zweiten Folgejahres. § 108 Abs. 3 AO: Fristende am Samstag, Sonntag, Feiertag → nächster Werktag.
// - § 240 Abs. 1, 3 AO: Säumniszuschlag 1 % je angefangenen Monat; Schonfrist drei Tage, nicht bei Scheck.
//   Ob das Ende der Schonfrist über ein Wochenende verlängert wird, regelt das Gesetz nicht; ohne
//   lesbare Verwaltungsanweisung (AEAO am 03.12.2026 nicht abrufbar) rechnen wir keine Schonfrist-Daten.
// - Minijob-Zentrale, „Fälligkeiten 2027“ (05.11.2026): alle 12 SV-Termine stimmen mit
//   drittletzterBankarbeitstag(…, true) überein (Test).
// - § 152 Abs. 5 AO: Verspätungszuschlag 0,25 % je angefangenen Monat, mind. 10 € bzw. 25 € (Jahreserklärungen).
// - § 23 Abs. 1 SGB IV: SV-Beiträge am drittletzten Bankarbeitstag des Monats.
// - § 27 Abs. 38 UStG: Papier-/Nicht-E-Rechnung 2027 nur bei Vorjahres-Gesamtumsatz bis 800.000 €.
// - § 19 Abs. 1 UStG: Kleinunternehmer 25.000 € Vorjahr / 100.000 € laufendes Jahr.
import { drittletzterBankarbeitstag, fristenFuer, verschiebe, type Frist, type FristProfil } from "@/lib/steuerFristen";

export const STEUERTERMINE_STAND = "03.12.2026";
export const STEUERJAHR = 2027;

const WOCHENTAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
export const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];

const iso = (d: Date) => d.toISOString().slice(0, 10);
const zwei = (n: number) => String(n).padStart(2, "0");

/** „2027-01-11“ → „11.01.2027“ */
export const datumDe = (datum: string) => datum.split("-").reverse().join(".");
/** „2027-01-11“ → „Mo 11.01.“ */
export const datumKurz = (datum: string) => {
  const d = new Date(`${datum}T00:00:00Z`);
  return `${WOCHENTAG[d.getUTCDay()]} ${datum.slice(8, 10)}.${datum.slice(5, 7)}.`;
};
export const wochentag = (datum: string) => WOCHENTAG[new Date(`${datum}T00:00:00Z`).getUTCDay()];

export type MonatsZeile = {
  monat: number;
  /** USt-Voranmeldung und Lohnsteuer-Anmeldung samt Zahlung (10. Tag, verschoben) */
  zehnter: string;
  /** Was am 10. fällig ist (Zeiträume) */
  zehnterInhalt: string[];
  weitere: { datum: string; titel: string }[];
};

/** Jahresübersicht ohne persönliche Angaben: alles, was in einem Monat bundesweit fällig werden kann. */
export function jahresUebersicht(jahr = STEUERJAHR): MonatsZeile[] {
  const zeilen: MonatsZeile[] = [];
  for (let m = 1; m <= 12; m++) {
    const vormonat = m === 1 ? `Dezember ${jahr - 1}` : `${MONATE[m - 2]} ${jahr}`;
    const inhalt = [`USt und Lohnsteuer ${vormonat} (Monatszahler)`];
    inhalt.push(`USt ${m <= 2 ? `${MONATE[m + 9]} ${jahr - 1}` : `${MONATE[m - 3]} ${jahr}`} mit Dauerfristverlängerung`);
    if (m === 2) inhalt.push(`Sondervorauszahlung ${jahr} (1/11) für Monatszahler mit Dauerfristverlängerung`);
    if ([1, 4, 7, 10].includes(m)) {
      const q = m === 1 ? 4 : (m - 1) / 3;
      inhalt.push(`USt und Lohnsteuer ${q}. Quartal ${m === 1 ? jahr - 1 : jahr} (Quartalszahler)`);
    }
    if ([2, 5, 8, 11].includes(m)) {
      const q = m === 2 ? 4 : (m - 2) / 3;
      inhalt.push(`USt ${q}. Quartal ${m === 2 ? jahr - 1 : jahr} mit Dauerfristverlängerung`);
    }
    if (m === 1) inhalt.push(`Lohnsteuer Jahr ${jahr - 1} (Jahreszahler)`);
    const weitere: { datum: string; titel: string }[] = [];
    if ([3, 6, 9, 12].includes(m)) weitere.push({ datum: verschiebe(`${jahr}-${zwei(m)}-10`), titel: "Vorauszahlung Einkommen- bzw. Körperschaftsteuer" });
    if ([2, 5, 8, 11].includes(m)) weitere.push({ datum: verschiebe(`${jahr}-${zwei(m)}-15`), titel: "Vorauszahlung Gewerbesteuer (an die Gemeinde)" });
    const zmZeitraum = m === 1 ? `Dezember ${jahr - 1} bzw. 4. Quartal ${jahr - 1}` : [4, 7, 10].includes(m) ? `${MONATE[m - 2]} bzw. ${(m - 1) / 3}. Quartal` : MONATE[m - 2];
    weitere.push({ datum: verschiebe(`${jahr}-${zwei(m)}-25`), titel: `Zusammenfassende Meldung ${zmZeitraum}` });
    weitere.push({ datum: drittletzterBankarbeitstag(jahr, m), titel: `Sozialversicherungsbeiträge ${MONATE[m - 1]}` });
    zeilen.push({ monat: m, zehnter: verschiebe(`${jahr}-${zwei(m)}-10`), zehnterInhalt: inhalt, weitere });
  }
  return zeilen;
}

/** Abgabefristen der Jahreserklärungen, die im Jahr `jahr` enden (§ 149 Abs. 2 und 3 AO, § 108 Abs. 3 AO). */
export function erklaerungsfristen(jahr = STEUERJAHR) {
  const ohne = `${jahr}-07-31`;
  const mitBerater = iso(new Date(Date.UTC(jahr, 2, 0))); // letzter Februartag
  return {
    ohneBerater: { zeitraum: jahr - 1, original: ohne, datum: verschiebe(ohne) },
    mitBerater: { zeitraum: jahr - 2, original: mitBerater, datum: verschiebe(mitBerater) },
    mitBeraterNaechstes: { zeitraum: jahr - 1, original: iso(new Date(Date.UTC(jahr + 1, 2, 0))), datum: verschiebe(iso(new Date(Date.UTC(jahr + 1, 2, 0)))) },
  };
}

/** Persönliche Termine eines Profils im Kalenderjahr (dieselbe Logik wie der Steuerkalender im Abo). */
export function termineImJahr(p: FristProfil, jahr = STEUERJAHR): { fristen: Frist[]; hinweise: string[] } {
  const { fristen, hinweise } = fristenFuer(p, `${jahr}-01-01`, 12);
  return { fristen: fristen.filter((f) => f.datum.startsWith(`${jahr}-`)), hinweise };
}

/** Neugründer-Regel (§ 18 Abs. 2 Satz 4 und 6 UStG): Monat, wenn Gründungs- oder Folgejahr und das Jahr nach 2026 liegt. */
export function neugruenderMonatlich(gruendungsjahr: number, jahr = STEUERJAHR): boolean {
  return jahr >= 2027 && (jahr === gruendungsjahr || jahr === gruendungsjahr + 1);
}

/**
 * One-Stop-Shop (EU-Regelung): Erklärung und Zahlung bis zum Ende des Monats nach dem Quartal
 * (BZSt, Seite „One-Stop-Shop EU-Regelung“, gelesen 03.12.2026; Zahlung muss bis dahin bei der
 * Bundeskasse eingegangen sein, Lastschrift nicht möglich). Eine Verschiebung bei Wochenende nennt
 * das BZSt nicht; deshalb rechnen wir ohne Verschiebung und zeigen den Wochentag.
 */
export function ossTermine(jahr = STEUERJAHR): { quartal: string; datum: string }[] {
  return [
    { quartal: `4. Quartal ${jahr - 1}`, datum: `${jahr}-01-31` },
    { quartal: `1. Quartal ${jahr}`, datum: `${jahr}-04-30` },
    { quartal: `2. Quartal ${jahr}`, datum: `${jahr}-07-31` },
    { quartal: `3. Quartal ${jahr}`, datum: `${jahr}-10-31` },
  ];
}
