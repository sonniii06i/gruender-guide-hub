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

function sperrenFuerAlle(txt: string): string[] {
  const sperren: string[] = [];
  let inStern = false;
  for (const roh of txt.split("\n")) {
    const zeile = roh.replace(/#.*/, "").trim();
    const ua = /^user-agent:\s*(.+)$/i.exec(zeile);
    if (ua) { inStern = ua[1].trim() === "*"; continue; }
    const d = /^disallow:\s*(\S+)/i.exec(zeile);
    if (inStern && d) sperren.push(d[1]);
  }
  return sperren;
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
  const sperren = sperrenFuerAlle(robots);
  const pfade = eigenePfade(llms);

  it("findet Sperren und Links", () => {
    expect(sperren.length).toBeGreaterThan(5);
    expect(pfade.length).toBeGreaterThan(20);
  });

  it("verlinkt keinen gesperrten Pfad", () => {
    const gesperrt = pfade.filter((p) => sperren.some((s) => p.startsWith(s)));
    expect(gesperrt).toEqual([]);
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
