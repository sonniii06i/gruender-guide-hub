import type { LucideIcon } from "@/components/icons/gx";

// Free-Tools-Funnel für GründerX: kostenlose Gründer-Tools als Lead-Magnet.
// Multi-Step-Wizard → finales Dokument gegen E-Mail-Adresse (kein Konto,
// kein Abo; Lead in public.tool_leads, siehe lib/freetools/leads.ts).
// Je Generator EINE kostenlose Nutzung pro Browser, danach Hinweis auf das
// Abo; Abonnenten unbegrenzt (siehe components/freetools/FreeToolWizard.tsx).
// Dokumente werden deterministisch aus Templates erzeugt (kein LLM, skaliert, free).

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "textarea"
  | "select"
  | "checkbox"
  | "radio";

export interface FieldOption {
  value: string;
  label: string;
}

export type ToolData = Record<string, string | boolean>;

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  help?: string;
  required?: boolean;
  options?: FieldOption[];
  /** Feld nur anzeigen, wenn Bedingung erfüllt. */
  condition?: (data: ToolData) => boolean;
  /** Grid-Breite (1 = halb, 2 = voll). Default 2. */
  colSpan?: 1 | 2;
  /** Optionale Prüfung einer nicht leeren Eingabe: Fehlertext oder null (feldPruefung.ts). */
  pruefe?: (wert: string, data: ToolData) => string | null;
}

export interface StepDef {
  title: string;
  subtitle?: string;
  fields: FieldDef[];
}

/** Rabatt-Block unter dem Ergebnis (nur Ergebnisansicht, siehe ErgebnisRabattBlock). */
export interface ErgebnisRabatt {
  code: string;
  prozent: number;
  titel: string;
  text: string;
  /** Interner Link, über den der Code eingelöst wird. */
  ziel: string;
  zielText: string;
  /** Klartext-Bedingungen direkt am Block – nur, was technisch so eingestellt ist. */
  bedingungen: string[];
  /** Kurze Zeile im E-Mail-Dialog, der sich nach dem letzten Schritt öffnet (Code gilt auch ohne E-Mail). */
  dialogZeile: string;
}

export interface ToolTabelle {
  kopf: string[];
  zeilen: string[][];
}

export interface ToolConfig {
  slug: string;
  shortTitle: string;
  documentName: string;
  /** Beschriftung des letzten Knopfs, wenn „<documentName> erstellen“ nicht passt (Umrechner). */
  knopf?: string;
  icon: LucideIcon;
  accent: string;
  badge?: string;
  heroTitle: string;
  heroSubtitle: string;
  /** true (Default): Ergebnis erst nach Angabe der E-Mail-Adresse (oder Login) sichtbar. */
  gated?: boolean;
  resultFilename: string;
  steps: StepDef[];
  generate: (data: ToolData) => string;
  /** Lange, keyword-reiche Inhaltsblöcke unter dem Wizard (SEO). */
  seoSections?: { heading: string; body: string[]; tabelle?: ToolTabelle }[];
  /** Antwort zuerst: Kurzfassung mit festen Beispielwerten direkt unter der Überschrift, vor dem Wizard. */
  kurzantwort?: { titel: string; text: string[]; tabelle?: ToolTabelle; fussnote?: string };
  /** Passende Ratgeber und Tools (interne Links unter dem Erklärtext). */
  links?: { to: string; label: string }[];
  /** Primärquellen (Gesetz, Behörde) für den Quellenblock; `stand` = Abrufdatum. */
  quellen?: { label: string; url: string }[];
  stand?: string;
  /** Rabatt für alle, die das Tool bis zum Ergebnis durchspielen. Ohne Angabe: kein Block. */
  ergebnisRabatt?: ErgebnisRabatt;
  /** Kernaussage des Ergebnisses in einer Zeile; steht über dem Rabatt-Block, damit das Ergebnis zuerst kommt. */
  ergebnisZeile?: (data: ToolData) => string;
  /** utm_medium des Funnel-Links (rechner, generator, anleitung …). Default „generator“. */
  format?: string;
  /**
   * Amtlicher Vordruck, im Browser mit den Angaben ausgefüllt (z. B. GewA 3).
   * Der Knopf steht in der Ergebnisansicht; `verfuegbar` blendet ihn aus, wenn
   * der Anlass einen anderen Vordruck verlangt.
   */
  formularPdf?: {
    label: string;
    dateiname: string;
    verfuegbar?: (data: ToolData) => boolean;
    erzeugen: (data: ToolData) => Promise<Uint8Array>;
  };
  /** Feste Dateien zum Laden (leerer Vordruck); Block direkt über dem Wizard. */
  downloads?: { label: string; href: string }[];
  seo: {
    title: string;
    description: string;
    keywords: string;
    faqs: { q: string; a: string }[];
    /**
     * Absolute Canonical-URL, falls eine andere Domain das Thema besitzt. Die
     * Seite bleibt nutzbar, steht aber nicht in der Sitemap. Seit 22.11.2026
     * ungenutzt: anwaltx.de ist eingestellt (503), die Amazon-Widerspruchs-
     * generatoren gehoeren wieder gruenderx.de.
     */
    canonicalUrl?: string;
  };
}

export function s(data: ToolData, name: string, fallback = ""): string {
  const v = data[name];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

/** Betrag aus deutscher Eingabe: „1.500“, „1.500,50“, „1500“, „30.000 €“ (Tausenderpunkt ohne Komma). */
export function zahl(v: string): number {
  if (!v) return 0;
  let t = v.replace(/[€\s]/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = parseFloat(t);
  return isFinite(n) && n > 0 ? n : 0;
}

export function b(data: ToolData, name: string): boolean {
  return data[name] === true;
}

export const DISCLAIMER =
  "Hinweis: Dieser Text wurde automatisch aus deinen Angaben erstellt und dient als " +
  "unverbindliche Orientierung. GründerX ist ein digitales Gründer-Tool und ersetzt keine " +
  "individuelle Steuer-, Rechts- oder Unternehmensberatung. Bitte vor Verwendung prüfen (lassen).";
