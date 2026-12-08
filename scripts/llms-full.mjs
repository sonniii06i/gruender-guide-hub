/**
 * llms-full.txt (AEO-Konzept 08.12.2026): llms.txt plus Volltext der zehn
 * wichtigsten Seiten, für Modelle ohne eigenes Crawl-Budget. Läuft im
 * postbuild NACH prerender.mjs und liest nur die vorgerenderten Seiten aus
 * dist/ – der Text ist damit immer genau der, den die Seite gerade ausliefert.
 * Fehlt eine Seite im Build, bricht der Build ab (kein stilles Auslassen).
 */
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const SITE = "https://gruenderx.de";
export const KERNSEITEN = [
  "/",
  "/preise",
  "/u18-gruenden",
  "/nebengewerbe",
  "/ratgeber/gmbh-gruenden-kosten-2026",
  "/ratgeber/ug-oder-gmbh",
  "/ratgeber/kleinunternehmer-2026",
  "/ratgeber/einzelunternehmen-gruenden-gewerbe-freiberufler",
  "/tools/lucid-wizard",
  "/faq",
];

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", shy: "" };
function entitaeten(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => (n.toLowerCase() in ENT ? ENT[n.toLowerCase()] : m));
}

export function htmlZuText(html) {
  const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(html)?.[1] ?? "";
  let s = main
    .replace(/<(script|style|noscript|svg|nav|footer|form|button)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<h([1-4])\b[^>]*>/gi, (_, n) => `\n\n${"#".repeat(Number(n))} `)
    .replace(/<\/h[1-4]>/gi, "\n\n")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<(br)\s*\/?>/gi, "\n")
    .replace(/<\/(a|span|time|label)>/gi, (m) => `${m} `)
    .replace(/<\/(p|div|section|article|tr|table|ul|ol|blockquote)>/gi, "\n\n")
    .replace(/<t[dh]\b[^>]*>/gi, " | ")
    .replace(/<[^>]+>/g, "");
  s = entitaeten(s)
    .split("\n")
    .map((z) => z.replace(/[ \t]+/g, " ").trim())
    .filter((z, i, a) => z !== "-" && !(z === "" && a[i - 1] === ""))
    .join("\n");
  return s.replace(/\n{3,}/g, "\n\n").trim();
}

async function main() {
  const kopf = await readFile(join(DIST, "llms.txt"), "utf8");
  const teile = [kopf.trim(), "", "---", "", "# Volltext der wichtigsten Seiten", ""];
  for (const route of KERNSEITEN) {
    const datei = route === "/" ? join(DIST, "index.html") : join(DIST, route, "index.html");
    if (!existsSync(datei)) throw new Error(`[llms-full] ${route} fehlt im Build (${datei})`);
    const text = htmlZuText(await readFile(datei, "utf8"));
    if (text.length < 400) throw new Error(`[llms-full] ${route}: nur ${text.length} Zeichen Text – Prerender kaputt?`);
    teile.push(`## Seite: ${SITE}${route === "/" ? "/" : route}`, "", text, "", "---", "");
  }
  await writeFile(join(DIST, "llms-full.txt"), teile.join("\n"), "utf8");
  console.log(`[llms-full] ${KERNSEITEN.length} Seiten, ${teile.join("\n").length} Zeichen`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
