/**
 * Viele Ratgeber-Texte in blog_posts beginnen mit „# <Titel>“. Die Seite trägt
 * den Titel schon als H1 im Kopf; RatgeberPost rendert „#“ als H2, dadurch
 * wiederholte die erste H2 die H1 wörtlich (SEO-Lauf 26.10.2026: holding,
 * kleinunternehmer, oss, ug-oder-gmbh, us-llc, gpsr …). Nur eine führende
 * H1-Zeile fällt weg, alle weiteren Überschriften bleiben unverändert.
 */
export function ohneTitelzeile(md: string): string {
  return md.replace(/^\s*#(?!#)[ \t]+[^\n]*(\r?\n)+/, "");
}

/**
 * AEO-Konzept 08.12.2026: Die FAQ-Blöcke der Ratgeber stehen als fett gesetzte
 * Absätze („**1. Frage?**“) unter „## FAQ“. Für Suchmaschinen und KI-Modelle
 * ist das keine Frage, sondern Fließtext; FAQPage-Schema fehlte ganz (live
 * geprüft /ratgeber/ug-oder-gmbh: 8 Fragen, 0 FAQPage). Hier wird jede solche
 * Zeile innerhalb des FAQ-Abschnitts zur H3, und `faqAusMarkdown` liefert die
 * Paare für das Schema. Andere Abschnitte bleiben unverändert.
 */
const FAQ_KOPF = /^#{1,3}[ \t]+(FAQ|Häufige Fragen|Häufig gestellte Fragen|Fragen und Antworten)\b.*$/i;
const FETT_FRAGE = /^[ \t]*\*\*(?:\d+[.)][ \t]*)?(.+?\?)\*\*[ \t]*$/;
const UEBERSCHRIFT = /^(#{1,6})[ \t]+/;

function faqZeilen(md: string, je: (zeile: string, imFaq: boolean) => void) {
  let ebene = 0;
  for (const zeile of md.split("\n")) {
    const h = UEBERSCHRIFT.exec(zeile);
    if (h) {
      if (FAQ_KOPF.test(zeile)) ebene = h[1].length;
      else if (ebene && h[1].length <= ebene) ebene = 0;
    }
    je(zeile, ebene > 0 && !h);
  }
}

export function faqAlsUeberschriften(md: string): string {
  const aus: string[] = [];
  faqZeilen(md, (zeile, imFaq) => {
    const f = imFaq ? FETT_FRAGE.exec(zeile.replace(/\r$/, "")) : null;
    aus.push(f ? `### ${f[1].trim()}` : zeile);
  });
  return aus.join("\n");
}

function klartext(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>]+/g, "")
    .replace(/^[ \t]*[-+][ \t]+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqAusMarkdown(md: string): { frage: string; antwort: string }[] {
  const paare: { frage: string; antwort: string[] }[] = [];
  let offen: { frage: string; antwort: string[] } | null = null;
  faqZeilen(md, (zeile, imFaq) => {
    const f = imFaq ? FETT_FRAGE.exec(zeile.replace(/\r$/, "")) : null;
    if (f) {
      offen = { frage: f[1].trim(), antwort: [] };
      paare.push(offen);
    } else if (!imFaq) {
      offen = null;
    } else if (offen) {
      offen.antwort.push(zeile);
    }
  });
  return paare
    .map((p) => ({ frage: p.frage, antwort: klartext(p.antwort.join("\n")) }))
    .filter((p) => p.antwort.length > 0);
}

/**
 * AEO 08.12.2026: Links im Abschnitt „Quellen“ (auch „Quellen und Rechtsgrundlagen“,
 * „Rechtsgrundlagen“, „Weiterführende Links“) → `citation` im Article-Schema.
 * Nur externe http(s)-Adressen, jede einmal; der Abschnitt endet an der nächsten
 * Überschrift gleicher oder höherer Ebene. Fett gesetzte Kopfzeile („**Quellen:**“) zählt mit.
 */
const QUELLEN_KOPF = /^(?:(#{1,6})[ \t]+|\*\*)(Quellen|Rechtsgrundlagen|Quellen und Rechtsgrundlagen|Weiterführende (?:Links|Quellen)|Amtliche Quellen)\b/i;

export function quellenAusMarkdown(md: string): { name: string; url: string }[] {
  const aus: { name: string; url: string }[] = [];
  const gesehen = new Set<string>();
  let ebene = 0;
  for (const zeile of md.split("\n")) {
    const h = UEBERSCHRIFT.exec(zeile);
    const kopf = QUELLEN_KOPF.exec(zeile);
    if (kopf) {
      ebene = kopf[1] ? kopf[1].length : 7;
    } else if (h && ebene && h[1].length <= Math.min(ebene, 6)) ebene = 0;
    if (!ebene) continue;
    for (const m of zeile.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|(?<!\()(https?:\/\/[^\s)<>\]]+)/g)) {
      const url = (m[2] ?? m[3]).replace(/[.,;:]+$/, "");
      let host: string;
      try {
        host = new URL(url).hostname.replace(/^www\./, "");
      } catch {
        continue;
      }
      if (/(^|\.)gruenderx\.de$/i.test(host) || gesehen.has(url)) continue;
      gesehen.add(url);
      aus.push({ name: klartext(m[1] ?? host), url });
    }
  }
  return aus;
}
