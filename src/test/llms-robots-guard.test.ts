/**
 * Guard (AEO-Konzept 08.12.2026): Jeder Link in public/llms.txt muss für
 * Crawler erreichbar sein. Befund vorher: 10 „Top-Guides“ zeigten auf
 * /playbook/preview/…, das robots.txt sperrt und das noindex trägt.
 * Neue llms.txt-Einträge, die robots.txt sperrt, lassen den Build scheitern.
 */
import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

const robots = readFileSync("public/robots.txt", "utf8");
const llms = readFileSync("public/llms.txt", "utf8");

type Regel = { art: "allow" | "disallow"; pfad: string };

function regelnFuerAlle(txt: string): Regel[] {
  const regeln: Regel[] = [];
  let inStern = false;
  for (const roh of txt.split("\n")) {
    const zeile = roh.replace(/#.*/, "").trim();
    const ua = /^user-agent:\s*(.+)$/i.exec(zeile);
    if (ua) { inStern = ua[1].trim() === "*"; continue; }
    const r = /^(allow|disallow):\s*(\S+)/i.exec(zeile);
    if (inStern && r) regeln.push({ art: r[1].toLowerCase() as Regel["art"], pfad: r[2] });
  }
  return regeln;
}

/** Wie Google: die längste passende Regel gewinnt, bei Gleichstand Allow. */
export function gesperrt(regeln: Regel[], pfad: string): boolean {
  const treffer = regeln.filter((r) => pfad.startsWith(r.pfad)).sort((a, b) => b.pfad.length - a.pfad.length || (a.art === "allow" ? -1 : 1));
  return treffer[0]?.art === "disallow";
}

function eigenePfade(txt: string): string[] {
  const pfade = new Set<string>();
  for (const m of txt.matchAll(/\]\(([^)\s]+)\)/g)) {
    const ziel = m[1];
    if (ziel.startsWith("/")) pfade.add(ziel);
    else if (ziel.startsWith("https://gruenderx.de")) pfade.add(new URL(ziel).pathname);
  }
  return [...pfade];
}

describe("llms.txt gegen robots.txt", () => {
  const regeln = regelnFuerAlle(robots);
  const pfade = eigenePfade(llms);

  it("findet Sperren und Links", () => {
    expect(regeln.filter((r) => r.art === "disallow").length).toBeGreaterThan(5);
    expect(pfade.length).toBeGreaterThan(20);
  });

  it("verlinkt keinen gesperrten Pfad", () => {
    expect(pfade.filter((p) => gesperrt(regeln, p))).toEqual([]);
  });

  it("Anbieter-Kategorien offen, Testberichte gesperrt (längste Regel gewinnt)", () => {
    expect(gesperrt(regeln, "/anbieter")).toBe(false);
    expect(gesperrt(regeln, "/anbieter/kategorie/banking-de")).toBe(false);
    expect(gesperrt(regeln, "/anbieter/qonto")).toBe(true);
    expect(gesperrt(regeln, "/playbook/preview/x")).toBe(true);
  });

  it("robots.txt hat nur die *-Gruppe (keine Bot-Einzelgruppen, die die Sperren aushebeln)", () => {
    const gruppen = [...robots.matchAll(/^user-agent:\s*(.+)$/gim)].map((m) => m[1].trim());
    expect(gruppen).toEqual(["*"]);
  });

  it.runIf(existsSync("public/sitemap.xml"))("verlinkt nur Seiten aus der Sitemap", () => {
    const sm = readFileSync("public/sitemap.xml", "utf8");
    const inSitemap = new Set([...sm.matchAll(/<loc>https:\/\/gruenderx\.de([^<]*)<\/loc>/g)].map((m) => m[1] || "/"));
    const fehlt = pfade.filter((p) => p !== "/" && !inSitemap.has(p));
    expect(fehlt).toEqual([]);
  });
});
