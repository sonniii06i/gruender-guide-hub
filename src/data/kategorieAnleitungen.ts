/**
 * Passende Anleitungen und Tools je Anbieter-Kategorie (SEO 21.12.2026).
 * Die Kategorieseiten verwiesen bisher nur auf Nachbar-Kategorien. Wer einen
 * Anbieter sucht, braucht meist auch den Schritt davor oder danach.
 * Nur fachlich eindeutige Paare; der Test prüft, dass jedes Ziel öffentlich ist.
 * Schlüssel: Kategorie-Slug aus lib/anbieterOeffentlich.ts.
 */
export interface Anleitung {
  to: string;
  titel: string;
  text: string;
}

export const KATEGORIE_ANLEITUNGEN: Readonly<Record<string, Anleitung[]>> = {
  tracking: [
    { to: "/tools/vergleich-tracking", titel: "Tracking-Tools gegenüberstellen", text: "Hyros, Triple Whale und Wicked Reports nach Setup-Aufwand und Kosten" },
  ],
  attribution: [
    { to: "/tools/vergleich-tracking", titel: "Tracking-Tools gegenüberstellen", text: "Hyros, Triple Whale und Wicked Reports nach Setup-Aufwand und Kosten" },
  ],
  payment: [
    { to: "/tools/stripe-parser", titel: "Stripe-Auszahlung aufteilen", text: "Verkäufe, Gebühren und Erstattungen aus der Payout-CSV trennen" },
  ],
  "marktplaetze-de-eu": [
    { to: "/guides/reseller-marketplace-setup", titel: "Als Reseller auf Marktplätzen starten", text: "Konten, Warenwirtschaft, Repricing und Bezugsquellen mit Rechnung" },
    { to: "/tools/amazon-erstattungen", titel: "Amazon-Erstattungen prüfen", text: "Verlorene und beschädigte FBA-Ware finden" },
    { to: "/ratgeber/amazon-fba-starten-deutschland", titel: "Amazon FBA starten", text: "Gewerbe, Steuernummern, Pflichten und Gebühren" },
  ],
  warenwirtschaft: [
    { to: "/guides/reseller-marketplace-setup", titel: "Reseller-Setup mit Warenwirtschaft", text: "Bestand und Mindestpreise über mehrere Marktplätze führen" },
  ],
  buchhaltung: [
    { to: "/ratgeber/e-rechnung-pflicht-b2b-2026", titel: "E-Rechnung im B2B", text: "Welche Fristen gelten und welche Formate als E-Rechnung zählen" },
    { to: "/tools/stripe-parser", titel: "Stripe-Auszahlung aufteilen", text: "Payout-CSV für die Buchhaltung vorbereiten" },
  ],
  "brand-protection": [
    { to: "/ratgeber/marke-anmelden-dpma", titel: "Marke beim DPMA anmelden", text: "Recherche, Klassen, Kosten und Ablauf der Anmeldung" },
  ],
  "seo-web-analytics": [
    { to: "/guides/seo-step-by-step", titel: "SEO Schritt für Schritt", text: "Search Console, Technik, Inhalte und Monitoring einrichten" },
  ],
  "e-learning-kurse": [
    { to: "/guides/coach-1-on-1", titel: "1:1-Coaching starten", text: "Stundensatz, Vertrag und wann das FernUSG greift" },
  ],
  "terminplanung-buchung": [
    { to: "/guides/coach-1-on-1", titel: "1:1-Coaching starten", text: "Buchungstool mit Puffer und Absageregel einrichten" },
  ],
};
