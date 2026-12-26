// Dauerfristverlängerung und Sondervorauszahlung (Gratis-Tool /dauerfristverlaengerung, Rechtsstand 24.12.2026).
// Quellen (am 24.12.2026 gelesen):
// - § 46 UStDV: Fristen für Voranmeldung und Vorauszahlung auf Antrag um einen Monat verlängert; Ablehnung oder
//   Widerruf nur, wenn der Steueranspruch gefährdet erscheint.
// - § 47 UStDV: Monatszahler entrichten je Kalenderjahr eine Sondervorauszahlung von einem Elftel der Summe der
//   Vorauszahlungen des Vorjahres (Abs. 1). Tätigkeit nur in einem Teil des Vorjahres → Summe in eine Jahressumme
//   umrechnen, angefangene Monate zählen voll (Abs. 2). Beginn im laufenden Jahr → Grundlage sind die zu erwartenden
//   Vorauszahlungen dieses Jahres (Abs. 3).
// - § 48 UStDV: Antrag bis zur Fälligkeit der ersten betroffenen Voranmeldung, elektronisch; Monatszahler berechnen,
//   melden und zahlen die Sondervorauszahlung mit dem Antrag (Abs. 1), in Folgejahren bis zur gesetzlichen Frist der
//   ersten Voranmeldung (Abs. 2); Anrechnung bei der Vorauszahlung für den letzten Voranmeldungszeitraum (Abs. 4).
// - § 18 Abs. 1, 2, 2a UStG: 10. Tag nach Ablauf des Zeitraums; Quartal als Regel, Monat über 9.000 € Vorjahressteuer,
//   Befreiung möglich bis 2.000 €; Gründer monatlich im Gründungs- und Folgejahr (Satz 4), die Ausnahme in Satz 6 gilt
//   nur „für die Besteuerungszeiträume 2021 bis 2026“.
// - BMF-Vordruck USt 1 H 2027 und Anleitung USt 5 E (BMF-Schreiben vom 18.12.2026, gelesen am 24.12.2026): Bemessungsgrundlage = Summe der verbleibenden
//   Vorauszahlungen (Kz 83) zuzüglich der im Vorjahr angerechneten Sondervorauszahlung (Kz 39); Überschuss → 0 €;
//   Beispiel 39.000 € + 5.000 € = 44.000 € → 4.000 €. Bei Beginn im laufenden Jahr „soll“ die Sondervorauszahlung der
//   durchschnittlichen Vorauszahlung eines Kalendermonats entsprechen, mit kurzer Erläuterung auf gesondertem Blatt.
//   Vierteljahreszahler: Antrag nur einmal, keine Sondervorauszahlung.
// - § 108 Abs. 3 AO: Fristende am Wochenende oder Feiertag → nächster Werktag (verschiebe()).
import { verschiebe } from "@/lib/steuerFristen";

export const DFV_JAHR = 2027;
export const DFV_STAND = "24.12.2026";
/** § 18 Abs. 2 Satz 2 UStG: über diesem Betrag Vorjahressteuer ist der Monat Voranmeldungszeitraum. */
export const MONAT_GRENZE = 9000;
/** § 18 Abs. 2 Satz 3 UStG: bis zu diesem Betrag kann das Finanzamt von den Voranmeldungen befreien. */
export const BEFREIUNG_GRENZE = 2000;

const r2 = (n: number) => Math.round(n * 100) / 100;
const zwei = (n: number) => String(n).padStart(2, "0");

/** Bemessungsgrundlage (Zeile 8 des USt 1 H): Kz 83 des Vorjahres plus die im Dezember abgezogene Sondervorauszahlung (Kz 39). */
export function bemessung(summeKz83: number, svzVorjahr: number): number {
  return r2(summeKz83 + Math.max(0, svzVorjahr));
}

/** § 47 Abs. 2 UStDV: Summe eines Teiljahres auf zwölf Monate umrechnen (angefangene Monate zählen voll). */
export function jahressumme(summe: number, monate: number): number {
  const m = Math.min(12, Math.max(1, Math.round(monate)));
  return r2((summe * 12) / m);
}

/** Tätige Monate im Jahr, wenn im Monat `startMonat` (1–12) begonnen wurde; der angefangene Monat zählt voll. */
export const monateAb = (startMonat: number) => 13 - Math.min(12, Math.max(1, startMonat));

/** § 47 Abs. 1 UStDV und Anleitung USt 5 E: ein Elftel, bei Überschuss 0 €. */
export function sondervorauszahlung(grundlage: number): number {
  return grundlage > 0 ? r2(grundlage / 11) : 0;
}

/** Beginn im laufenden Jahr (§ 47 Abs. 3 UStDV, Anleitung USt 5 E): durchschnittliche erwartete Vorauszahlung je Monat. */
export function sondervorauszahlungGruender(erwartet: number, startMonat: number): number {
  return erwartet > 0 ? r2(erwartet / monateAb(startMonat)) : 0;
}

export type Rhythmus = "monat" | "quartal" | "befreit-moeglich";

/** Rhythmus aus der Vorjahressteuer (§ 18 Abs. 2 UStG); Grenzen gelten einschließlich. */
export function rhythmusAusSteuer(steuerVorjahr: number): Rhythmus {
  if (steuerVorjahr > MONAT_GRENZE) return "monat";
  if (steuerVorjahr <= BEFREIUNG_GRENZE) return "befreit-moeglich";
  return "quartal";
}

/** Gesetzliche Frist der Voranmeldung für einen Zeitraum, der mit Monat `endMonat` des Jahres `jahr` endet. */
export function faelligkeit(jahr: number, endMonat: number, mitDfv: boolean): string {
  const plus = mitDfv ? 2 : 1;
  const m0 = endMonat - 1 + plus; // 0-basiert, kann ins Folgejahr laufen
  const j = jahr + Math.floor(m0 / 12);
  const m = (m0 % 12) + 1;
  return verschiebe(`${j}-${zwei(m)}-10`);
}

export type Fristen = {
  /** Spätester Tag für Antrag bzw. Anmeldung (und Zahlung) der Sondervorauszahlung. */
  antragBis: string;
  /** Erste Voranmeldung, für die die Verlängerung gilt: neue Fälligkeit. */
  ersteMitDfv: string;
  /** Ohne Verlängerung wäre sie fällig am … */
  ersteOhneDfv: string;
  /** Anrechnung der Sondervorauszahlung: Voranmeldung Dezember, fällig am … (nur Monatszahler). */
  anrechnung?: string;
};

/**
 * Fristen im Jahr J. `startMonat` nur bei Gründung im Jahr J (erster Voranmeldungszeitraum).
 * Monatszahler: erster betroffener Zeitraum ist Januar (bzw. der Gründungsmonat), Quartal: I. Quartal.
 */
export function fristen(rhythmus: "monat" | "quartal", startMonat = 1, jahr = DFV_JAHR): Fristen {
  const endMonat = rhythmus === "monat" ? startMonat : 3;
  const ersteOhneDfv = faelligkeit(jahr, endMonat, false);
  return {
    antragBis: ersteOhneDfv,
    ersteOhneDfv,
    ersteMitDfv: faelligkeit(jahr, endMonat, true),
    anrechnung: rhythmus === "monat" ? faelligkeit(jahr, 12, true) : undefined,
  };
}
