/**
 * Entitäts-Cluster (AEO-Konzept 08.12.2026): GründerX und Arbitragex verweisen
 * auf dieselbe Person mit derselben @id (Entitäts-Heimat sonnibuttke.com).
 * Damit lesen Maschinen „eine Person, zwei Produkte“ statt zweier zufällig
 * gleichnamiger Einträge. sameAs nur mit live geprüften Profilen (200, 08.12.).
 */
import { DISCORD_INVITE_URL } from "@/config/links";

export const SITE = "https://gruenderx.de";
export const GX_ORG_ID = `${SITE}/#organization`;
export const SONNI_PERSON_ID = "https://sonnibuttke.com/#person";

export const SONNI_PERSON = {
  "@type": "Person",
  "@id": SONNI_PERSON_ID,
  name: "Sonni Buttke",
  jobTitle: "Gründer von GründerX",
  url: "https://sonnibuttke.com/",
} as const;

export const GX_SAME_AS = [
  DISCORD_INVITE_URL,
  "https://startupcity.hamburg/startups-ecosystem/grunderx",
  "https://omr.com/de/reviews/product/gruenderx",
];
