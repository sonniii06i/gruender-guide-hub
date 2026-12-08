/**
 * Öffentlicher Anbieter-Vergleich (AEO-Konzept 08.12.2026, Betreiber-Entscheid
 * „Ja, wie im Konzept“): Übersicht + eine Seite je Kategorie mit Kurzfazit und
 * Preistabelle. Testbericht-Tiefe (Stärken, Schwächen, Forum-Erfahrungen) und
 * der 3er-Direktvergleich bleiben im Dashboard (/cockpit/anbieter).
 *
 * Alles hier wird aus src/data/anbieter.ts abgeleitet – keine zweite Datenpflege.
 */
import { PROVIDERS, type Provider } from "@/data/anbieter";

export const UST_SATZ = 0.19;

/** Gruppen wie im Dashboard-Vergleich (pages/Anbieter.tsx CAT_GROUPS), ohne Icons. */
export const KATEGORIE_GRUPPEN: { id: string; label: string; kategorien: string[] }[] = [
  { id: "finanzen", label: "Finanzen & Steuern", kategorien: ["Banking DE", "Banking US", "Kreditkarten", "Buchhaltung", "Gründung & Steuern", "US-LLC & Auslandsgründung", "Finanzierung & Factoring", "Crowdfunding"] },
  { id: "shop", label: "Shop & Handel", kategorien: ["Shop-System", "Payment", "Marktplätze DE/EU", "Warenwirtschaft", "Subscriptions", "Loyalty", "Site-Search"] },
  { id: "tech", label: "Cloud, KI & Automatisierung", kategorien: ["AI-Tools", "Hosting & Cloud", "Automatisierung & No-Code", "Design & Prototyping", "Domains", "Workspace"] },
  { id: "sales", label: "CRM & Marketing", kategorien: ["CRM & Sales", "B2B-Leadgen & Outreach", "SEO & Web-Analytics", "Email", "Newsletter", "SMS-Marketing", "Tracking", "Attribution", "Affiliate", "CRO"] },
  { id: "logistik", label: "Versand & Pflichten", kategorien: ["Versand DACH", "LUCID", "3PL", "Fulfillment"] },
  { id: "team", label: "Team, Büro & HR", kategorien: ["Productivity", "HR, Lohn & Recruiting", "Terminplanung & Buchung", "E-Signatur & Dokumente", "Telefonie & Business-eSIM", "Geschäftsfahrzeug"] },
  { id: "creator", label: "Creator & Support", kategorien: ["Video-Editing", "E-Learning & Kurse", "Community", "UGC", "Linktools", "Customer-Support", "Helpdesk", "Reviews"] },
  { id: "schutz", label: "Recht & Sicherheit", kategorien: ["Haftpflichtversicherung", "Rechtsschutz", "DSGVO", "Security & Passwörter", "Brand-Protection"] },
];

/** Lesbarer Titel je Kategorie (für H1/Title); ohne Eintrag gilt der Kategoriename. */
const KATEGORIE_TITEL: Record<string, string> = {
  "Banking DE": "Geschäftskonto (Deutschland)",
  "Banking US": "US-Geschäftskonto",
  Kreditkarten: "Geschäftskreditkarten",
  "Shop-System": "Shop-Systeme",
  Payment: "Zahlungsanbieter",
  "AI-Tools": "KI-Tools",
  Email: "E-Mail-Marketing",
  "Versand DACH": "Versanddienstleister (DACH)",
  LUCID: "LUCID-Systembeteiligung (Verpackung)",
  "3PL": "3PL-Logistiker",
  Productivity: "Produktivitäts-Tools",
  Reviews: "Bewertungs-Tools",
  Tracking: "Tracking-Tools",
  Attribution: "Attributions-Tools",
  Affiliate: "Affiliate-Software",
  CRO: "Conversion-Optimierung (CRO)",
  UGC: "UGC-Plattformen",
  Linktools: "Link-in-Bio-Tools",
  Community: "Community-Plattformen",
  Loyalty: "Loyalty-Programme",
  Subscriptions: "Abo-Software",
  "Site-Search": "Shop-Suche",
  Helpdesk: "Helpdesk-Software",
  Newsletter: "Newsletter-Tools",
  Workspace: "Office-Suiten",
  Domains: "Domain-Registrare",
  DSGVO: "DSGVO-Tools",
};

export function kategorieTitel(kategorie: string): string {
  return KATEGORIE_TITEL[kategorie] ?? kategorie;
}

export function kategorieSlug(kategorie: string): string {
  return kategorie
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface OeffentlicheKategorie {
  name: string;
  slug: string;
  titel: string;
  gruppe: string;
  anbieter: Provider[];
}

const nachBewertung = (a: Provider, b: Provider) => b.rating - a.rating || a.name.localeCompare(b.name, "de");

export const OEFFENTLICHE_KATEGORIEN: OeffentlicheKategorie[] = KATEGORIE_GRUPPEN.flatMap((g) =>
  g.kategorien.map((name) => ({
    name,
    slug: kategorieSlug(name),
    titel: kategorieTitel(name),
    gruppe: g.label,
    anbieter: PROVIDERS.filter((p) => p.category === name).sort(nachBewertung),
  })),
);

/** Kategorien mit weniger als 3 Anbietern bekommen keine eigene indexierbare Seite. */
export const MIN_ANBIETER_JE_SEITE = 3;

export const INDEXIERBARE_KATEGORIEN = OEFFENTLICHE_KATEGORIEN.filter((k) => k.anbieter.length >= MIN_ANBIETER_JE_SEITE);

export function kategorieAusSlug(slug: string): OeffentlicheKategorie | undefined {
  return OEFFENTLICHE_KATEGORIEN.find((k) => k.slug === slug);
}

export function kategorieAusName(name: string): OeffentlicheKategorie | undefined {
  return OEFFENTLICHE_KATEGORIEN.find((k) => k.name === name);
}

export const kategorieRoute = (name: string) => `/anbieter/kategorie/${kategorieSlug(name)}`;

// ---------------------------------------------------------------------------
// Preise: Anbieter nennen Preise teils netto. Öffentlich zeigen wir brutto –
// umgerechnet nur, wenn jeder €-Betrag eindeutig ein Nettopreis ist. Sonst
// bleibt der Text wörtlich und bekommt einen sichtbaren Hinweis.
// ---------------------------------------------------------------------------

export type PreisArt = "brutto" | "umgerechnet" | "netto" | "usd" | "versicherung" | "anfrage" | "wie-angegeben";

export interface Preisangabe {
  /** Anzeige-Text */
  text: string;
  art: PreisArt;
  /** Kurzer Hinweis für die Tabelle */
  hinweis: string;
  /** Originaltext des Anbieters (immer gesetzt) */
  original: string;
}

const BETRAG = /(?<![\d,.])(\d{1,3}(?:\.\d{3})+(?:,\d{1,3})?|\d+(?:,\d{1,3})?)\s?€/g;
const NETTO_MARKE = /\bnetto\b|zzgl\.?\s*(?:USt|MwSt)|exkl\.?\s*(?:USt|MwSt)/i;
const BRUTTO_MARKE = /\bbrutto\b|inkl\.?\s*(?:USt|MwSt)/i;
/** Wörter direkt nach einem Betrag, die zeigen: das ist eine Schwelle, kein Preis. */
const KEIN_PREIS_DANACH = /^\s*(?:Monatseingang|Guthaben|\w*umsatz|Umsatz|Bereitstellung|Sendungen|Kontostand|Einlage)/i;
/** Prozentangaben, die nur Rabatte beschreiben (alle anderen % sind Gebühren → nicht umrechnen). */
const RABATT_PROZENT = /(?:spart|Rabatt|günstiger|sparen)\s*(?:bis\s*)?\d+\s?%|\d+\s?%\s*(?:Rabatt|günstiger|sparen)/gi;

const zahl = (s: string) => Number(s.replace(/\./g, "").replace(",", "."));
export const euro = (n: number, stellen = 2) =>
  Number.isInteger(n)
    ? `${n.toLocaleString("de-DE")}`
    : n.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });

export function bruttoAus(netto: number, stellen = 2): number {
  const f = 10 ** stellen;
  return Math.round(netto * (1 + UST_SATZ) * f) / f;
}

const nachkomma = (b: string) => Math.max(2, b.split(",")[1]?.length ?? 0);

export function preisangabe(starting: string, kategorie = ""): Preisangabe {
  const original = starting.trim();
  const basis = { original };
  if (/\$/.test(original)) return { ...basis, text: original, art: "usd", hinweis: "US-Dollar laut Anbieter, Steuer je nach Land" };
  if (/versicherung|rechtsschutz/i.test(kategorie)) return { ...basis, text: original, art: "versicherung", hinweis: "Beitrag laut Anbieter, abhängig von Tarif und Risiko" };
  if (!/\d\s?€/.test(original)) {
    return /anfrage/i.test(original)
      ? { ...basis, text: original, art: "anfrage", hinweis: "Preis auf Anfrage beim Anbieter" }
      : { ...basis, text: original, art: "wie-angegeben", hinweis: "siehe Anbieter" };
  }
  if (BRUTTO_MARKE.test(original)) return { ...basis, text: original, art: "brutto", hinweis: "brutto laut Anbieter" };
  if (!NETTO_MARKE.test(original)) return { ...basis, text: original, art: "wie-angegeben", hinweis: "wie vom Anbieter angegeben" };

  // Netto: nur umrechnen, wenn eindeutig.
  const nettoText = { ...basis, text: original, art: "netto" as const, hinweis: "netto laut Anbieter, zzgl. 19 % USt" };
  if (/ggf\.|teilweise|je nach|Kleinunternehmer/i.test(original)) return nettoText;
  // Prozent-Gebühren (Provision, Transaktion) lassen sich nicht sauber mit umrechnen.
  if (/\d\s?%/.test(original.replace(RABATT_PROZENT, ""))) return nettoText;
  let eindeutig = true;
  for (const m of original.matchAll(BETRAG)) {
    const i = m.index ?? 0;
    const davor = original.slice(Math.max(0, i - 3), i);
    const danach = original.slice(i + m[0].length, i + m[0].length + 25);
    const vorher = original.slice(Math.max(0, i - 6), i);
    if (/\d\s?[-–]\s?$/.test(davor) || /bis\s*$/i.test(vorher) || KEIN_PREIS_DANACH.test(danach)) eindeutig = false;
  }
  if (!eindeutig) return nettoText;
  const text = original
    .replace(BETRAG, (_, b: string) => `${euro(bruttoAus(zahl(b), nachkomma(b)), nachkomma(b))} €`)
    .replace(/\(\s*zzgl\.?\s*(?:USt|MwSt)\.?\s*\)/gi, "")
    .replace(/,?\s*zzgl\.?\s*(?:USt|MwSt)\.?/gi, "")
    .replace(/,?\s*exkl\.?\s*(?:USt|MwSt)\.?/gi, "")
    .replace(/\bnetto\b/gi, "brutto")
    .replace(/\(\s*,\s*/g, "(")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { ...basis, text, art: "umgerechnet", hinweis: "brutto, aus dem Nettopreis des Anbieters + 19 % USt gerechnet" };
}

// ---------------------------------------------------------------------------
// Stand der Preisangabe: aus den gepflegten Texten („Stand 12/2026“, „Preisliste 08/2026“,
// „am 07.12.2026 zeigte …“). Ohne belegtes Datum: kein Stand (Tabelle zeigt „–“).
// ---------------------------------------------------------------------------
const STAND_MUSTER = [
  /Stand:?\s*(\d{1,2})\/(\d{4})/i,
  /Stand:?\s*\d{1,2}\.(\d{1,2})\.(\d{4})/i,
  /Preisliste\s*(\d{1,2})\/(\d{4})/i,
  /am\s+\d{1,2}\.(\d{1,2})\.(\d{4})\s+zeigte/i,
];

export function standVon(p: Provider): string | null {
  for (const quelle of [p.starting, p.fullDescription ?? "", p.forumNotes ?? ""]) {
    for (const re of STAND_MUSTER) {
      const m = re.exec(quelle);
      if (m) return `${m[1].padStart(2, "0")}/${m[2]}`;
    }
  }
  return null;
}

/** Hat der Anbieter einen kostenlosen Einstieg? (laut Preisangabe) */
export function kostenlosStartbar(p: Provider): boolean {
  return /(^|[^\d,.])0\s?(€|\$)|kostenlos|gratis|\bFree\b/i.test(p.starting);
}

const liste = (namen: string[]) =>
  namen.length <= 1 ? namen.join("") : `${namen.slice(0, -1).join(", ")} und ${namen[namen.length - 1]}`;

/** Kurzfazit in drei Sätzen, nur aus den gepflegten Daten. */
export function kurzfazit(k: OeffentlicheKategorie): string {
  const top = k.anbieter.slice(0, 3);
  const gratis = k.anbieter.filter(kostenlosStartbar).slice(0, 4).map((p) => p.name);
  const s1 = `Wir vergleichen ${k.anbieter.length} Anbieter für ${k.titel}.`;
  const s2 = `Am besten schneiden bei uns ${liste(top.map((p) => p.name))} ab (GründerX-Einschätzung ${top
    .map((p) => p.rating.toLocaleString("de-DE"))
    .join(" / ")} von 5).`;
  const s3 = gratis.length
    ? `Kostenlos starten lässt sich laut Preisangabe bei ${liste(gratis)}.`
    : `Einen kostenlosen Tarif nennt laut Preisangabe keiner der Anbieter.`;
  return `${s1} ${s2} ${s3}`;
}

/** Neuestes belegtes Stand-Datum einer Kategorie (für „Stand“ im Kopf). */
export function kategorieStand(k: OeffentlicheKategorie): string | null {
  const alle = k.anbieter.map(standVon).filter((s): s is string => !!s);
  if (!alle.length) return null;
  return alle.sort((a, b) => (a.slice(3) + a.slice(0, 2) < b.slice(3) + b.slice(0, 2) ? 1 : -1))[0];
}

/** Erster €-Betrag einer bruttosicheren Preisangabe (für Offer.price), sonst null. */
export function einstiegBrutto(a: Preisangabe): number | null {
  if (a.art !== "umgerechnet" && a.art !== "brutto") return null;
  const m = /(?<![\d,.])(\d{1,3}(?:\.\d{3})+(?:,\d{1,3})?|\d+(?:,\d{1,3})?)\s?€/.exec(a.text);
  return m ? zahl(m[1]) : null;
}

/** Website des Anbieters ohne Partner-Parameter (für das Schema). */
export function anbieterWebsite(p: Provider): string | null {
  try {
    return new URL(p.url).origin + "/";
  } catch {
    return null;
  }
}
