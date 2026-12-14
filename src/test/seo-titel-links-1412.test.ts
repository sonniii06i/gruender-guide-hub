import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { GEWERBE_LAENDER } from "@/data/gewerbeLaender";
import { OEFFENTLICHE_KATEGORIEN } from "@/lib/anbieterOeffentlich";
import { GUIDE_MERGED_INTO } from "@/data/guideMerges";
import {
  TITEL_MAX,
  anbieterKategorieTitel,
  anbieterUebersichtTitel,
  gewerbeLandTitel,
  titelMitGrenze,
} from "@/lib/seoTitel";

/** SEO 14.12.2026: Titel ≤ 60 Zeichen in Vorlagen, keine Links auf zusammengelegte Guides (301). */

const SRC = resolve(__dirname, "..");

function dateien(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return n === "test" ? [] : dateien(p);
    return /\.(ts|tsx)$/.test(n) ? [p] : [];
  });
}

describe("titelMitGrenze", () => {
  it("nimmt die erste Fassung, die passt, sonst die letzte", () => {
    expect(titelMitGrenze(["x".repeat(61), "kurz"])).toBe("kurz");
    expect(titelMitGrenze(["passt", "kurz"])).toBe("passt");
    expect(titelMitGrenze(["x".repeat(70), "y".repeat(65)])).toBe("y".repeat(65));
  });
});

describe("Titel der Vorlagen bleiben ≤ 60 Zeichen", () => {
  it("Gewerbe anmelden je Bundesland", () => {
    expect(GEWERBE_LAENDER.length).toBe(16);
    for (const l of GEWERBE_LAENDER) {
      const t = gewerbeLandTitel(l.land);
      expect(t.length, t).toBeLessThanOrEqual(TITEL_MAX);
      expect(t.startsWith(`Gewerbe anmelden in ${l.land}: Kosten`), t).toBe(true);
    }
  });

  it("Anbieter-Kategorien und Übersicht", () => {
    for (const k of OEFFENTLICHE_KATEGORIEN) {
      const t = anbieterKategorieTitel(k.titel, k.anbieter.length);
      expect(t.length, t).toBeLessThanOrEqual(TITEL_MAX);
      expect(t.startsWith(`${k.titel}: ${k.anbieter.length} Anbieter`), t).toBe(true);
    }
    expect(anbieterUebersichtTitel(510, 54).length).toBeLessThanOrEqual(TITEL_MAX);
  });

  it("feste seoTitel der Konzeptseiten", () => {
    const dir = join(SRC, "pages", "aeo");
    for (const f of readdirSync(dir)) {
      const s = readFileSync(join(dir, f), "utf8");
      for (const m of s.matchAll(/seoTitel="([^"]+)"/g)) {
        expect(m[1].length, `${f}: ${m[1]}`).toBeLessThanOrEqual(TITEL_MAX);
      }
    }
  });
});

describe("keine festen Links auf zusammengelegte Guides", () => {
  it("Quelltext verlinkt den Ratgeber direkt statt der 301-Adresse", () => {
    const slugs = Object.keys(GUIDE_MERGED_INTO).map((s) => s.replace(/[-]/g, "\\-"));
    const muster = new RegExp(`["'\`(]/guides/(${slugs.join("|")})(?=["'\`)#?])`);
    const treffer: string[] = [];
    for (const p of dateien(SRC)) {
      if (p.endsWith("guideMerges.ts")) continue;
      readFileSync(p, "utf8")
        .split("\n")
        .forEach((zeile, i) => {
          if (muster.test(zeile)) treffer.push(`${p.replace(SRC, "src")}:${i + 1}`);
        });
    }
    expect(treffer).toEqual([]);
  });
});
