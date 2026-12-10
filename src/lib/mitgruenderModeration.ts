export type MeldeGrund = "spam" | "unangemessen" | "betrug" | "belaestigung" | "sonstiges";

export interface MeldeGrundOption {
  id: MeldeGrund;
  label: string;
  hinweis: string;
}

export const MELDE_GRUENDE: readonly MeldeGrundOption[] = [
  { id: "spam", label: "Spam oder Werbung", hinweis: "Unerwünschte Verkaufsangebote, Massen-Nachrichten oder Links" },
  { id: "unangemessen", label: "Unangemessener Inhalt", hinweis: "Beleidigungen, diskriminierende oder anstößige Texte" },
  { id: "betrug", label: "Betrugsverdacht", hinweis: "Irreführende Angaben, Scheinprofil oder zweifelhafte Zahlungsforderungen" },
  { id: "belaestigung", label: "Belästigung", hinweis: "Wiederholte unerwünschte Kontaktaufnahme oder respektloses Verhalten" },
  { id: "sonstiges", label: "Sonstiger Verstoß", hinweis: "Anderer Grund — kurz unten beschreiben" },
] as const;

export const BLOCK_STORAGE_PREFIX = "gx-mg-blockiert-v1-";
const MAX_BLOCKIERT = 500;
const FALLBACK_EMAIL = "service@gruenderx.de";
const EMAIL_MUSTER = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

const storageKey = (userId: string) => `${BLOCK_STORAGE_PREFIX}${userId}`;

const bereinigeIds = (roh: unknown): string[] =>
  Array.isArray(roh)
    ? [...new Set(roh.filter((x): x is string => typeof x === "string" && x.trim().length > 0 && x.length <= 120))].slice(0, MAX_BLOCKIERT)
    : [];

export function ladeBlockierteNutzer(userId: string | undefined): string[] {
  if (!userId || typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return [];
    return bereinigeIds(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function speichereBlockierteNutzer(userId: string, ids: string[]): string[] {
  const sauber = bereinigeIds(ids);
  if (typeof window !== "undefined") {
    try {
      if (sauber.length === 0) window.localStorage.removeItem(storageKey(userId));
      else window.localStorage.setItem(storageKey(userId), JSON.stringify(sauber));
    } catch {
      /* Storage gesperrt: Zustand bleibt zumindest fuer diese Sitzung erhalten */
    }
  }
  return sauber;
}

export function blockiereNutzerId(userId: string, zielId: string, aktuell: string[]): string[] {
  if (!zielId || zielId === userId) return aktuell;
  return speichereBlockierteNutzer(userId, [...aktuell, zielId]);
}

export function entblockeNutzerId(userId: string, zielId: string, aktuell: string[]): string[] {
  return speichereBlockierteNutzer(userId, aktuell.filter((id) => id !== zielId));
}

export interface MeldeTicketEingabe {
  melderName?: string | null;
  melderEmail?: string | null;
  kontext: "profil" | "anfrage";
  zielUserId: string;
  zielName: string;
  grund: MeldeGrund;
  details?: string;
  inhaltAuszug?: string;
  auchBlockiert: boolean;
}

export interface MeldeTicketNutzlast {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const einzeiligKuerzen = (text: string, max: number) =>
  text.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);

export function grundLabel(grund: MeldeGrund): string {
  return MELDE_GRUENDE.find((g) => g.id === grund)?.label ?? "Sonstiger Verstoß";
}

/** UUID v4 für contact_tickets.id (mit Fallback, falls randomUUID im Kontext fehlt). */
export function erzeugeTicketId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 16; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Baut eine contact_tickets-Zeile innerhalb der DB-Längengrenzen und des Mail-Filters. */
export function baueMeldeTicket(eingabe: MeldeTicketEingabe): MeldeTicketNutzlast {
  const emailKandidat = (eingabe.melderEmail ?? "").trim().toLowerCase().slice(0, 254);
  const email = EMAIL_MUSTER.test(emailKandidat) ? emailKandidat : FALLBACK_EMAIL;

  const fallbackName = emailKandidat.includes("@") ? emailKandidat.split("@")[0] : "GründerX-Mitglied";
  const name = einzeiligKuerzen(eingabe.melderName?.trim() || fallbackName || "GründerX-Mitglied", 200);

  const label = grundLabel(eingabe.grund);
  const zielName = einzeiligKuerzen(eingabe.zielName || "Mitglied", 80);
  const kontextLabel = eingabe.kontext === "profil" ? "Profil" : "Kontaktanfrage";
  const subject = einzeiligKuerzen(`[Mitgründer-Börse Meldung] ${label} — ${zielName}`, 300);

  const zeilen = [
    `Meldung aus der Mitgründer-Börse (${kontextLabel})`,
    `Gemeldetes Mitglied: ${zielName} (User-ID: ${eingabe.zielUserId})`,
    `Grund: ${label}`,
    `Gleichzeitig blockiert: ${eingabe.auchBlockiert ? "Ja" : "Nein"}`,
  ];

  const details = (eingabe.details ?? "").trim().slice(0, 1000);
  if (details) {
    zeilen.push("", "Beschreibung:", details);
  }

  const auszug = (eingabe.inhaltAuszug ?? "").trim().slice(0, 600);
  if (auszug) {
    zeilen.push("", `Gemeldeter Inhalt (${kontextLabel}):`, auszug);
  }

  return {
    name,
    email,
    subject,
    message: zeilen.join("\n").slice(0, 9500),
  };
}
