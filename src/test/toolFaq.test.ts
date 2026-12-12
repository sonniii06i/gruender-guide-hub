import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { TOOL_FAQ } from "@/data/toolFaq";

// Die Antwort „Was kostet eine Verpackungslizenz?" nennt Zahlen aus dem Rechner.
// Dieser Test liest die Tariftabelle aus LucidWizard.tsx und rechnet das Beispiel nach,
// damit Text und Rechner nicht auseinanderlaufen.
const quelle = readFileSync("src/pages/LucidWizard.tsx", "utf8");

function spanne(material: string): { low: number; high: number } {
  const m = quelle.match(new RegExp(`${material}: \\{[^}]*ratePerKg: \\{ low: ([\\d.]+), mid: [\\d.]+, high: ([\\d.]+) \\}`));
  if (!m) throw new Error(`Tarif für ${material} nicht gefunden`);
  return { low: Number(m[1]), high: Number(m[2]) };
}
const eur = (n: number) => n.toFixed(2).replace(".", ",");

describe("TOOL_FAQ lucid-wizard", () => {
  const antwort = TOOL_FAQ["lucid-wizard"][0].a;

  it("nennt die Spannen aus der Tariftabelle des Rechners", () => {
    const papier = spanne("papier");
    const kunststoff = spanne("kunststoff");
    expect(antwort).toContain(`${eur(papier.low)} bis ${eur(papier.high)} € für Karton`);
    expect(antwort).toContain(`${eur(kunststoff.low)} bis ${eur(kunststoff.high)} € für Kunststoff`);
  });

  it("rechnet das Beispiel wie der Rechner (200 kg Karton, 50 kg Kunststoff, Untergrenze 39 €)", () => {
    expect(quelle).toContain("const KLEINMENGEN_AB = 39;");
    expect(quelle).toContain("Math.max(KLEINMENGEN_AB, low)");
    const papier = spanne("papier");
    const kunststoff = spanne("kunststoff");
    const low = Math.max(39, 200 * papier.low + 50 * kunststoff.low);
    const high = Math.max(39, 200 * papier.high + 50 * kunststoff.high);
    expect(antwort).toContain(`rund ${Math.round(low)} bis ${Math.round(high)} € im Jahr`);
    // 39 € = Einstiegspreis laut lizenzero.de (abgerufen 10.12.2026), bis dahin 75 € ohne Beleg.
    expect(antwort).toContain("setzt er 39 € an, den Einstiegspreis von Lizenzero");
    expect(antwort).not.toContain("mindestens");
  });

  it("bleibt bei höchstens 60 Wörtern je Antwort", () => {
    for (const f of TOOL_FAQ["lucid-wizard"]) expect(f.a.split(/\s+/).length).toBeLessThanOrEqual(60);
  });
});

describe("TOOL_FAQ weee-check", () => {
  const fragen = TOOL_FAQ["weee-check"];

  it("beantwortet die drei Suchfragen (beantragen, finden, EU-Ausland) mit Quelle im Text", () => {
    expect(fragen.map((f) => f.q)).toEqual([
      "Wie beantrage ich eine WEEE-Nummer?",
      "Wo finde ich die WEEE-Nummer eines Herstellers?",
      "Gilt eine WEEE-Nummer aus einem anderen EU-Land auch in Deutschland?",
    ]);
    expect(fragen[0].a).toContain("§ 6 ElektroG");
    expect(fragen[0].a).toContain("2 bis 4 Wochen");
    expect(fragen[0].a).toMatch(/Stand: \d{2}\.\d{2}\.\d{4}/);
    expect(fragen[1].a).toContain("§ 6 Abs. 3 ElektroG");
    expect(fragen[2].a).toContain("§ 8 Abs. 1 ElektroG");
    expect(fragen[2].a).toContain("§ 8 Abs. 5 ElektroG");
  });

  it("verspricht keine Registrierung durch das Tool und bleibt bei höchstens 60 Wörtern je Antwort", () => {
    for (const f of fragen) {
      expect(f.a.split(/\s+/).length).toBeLessThanOrEqual(60);
      expect(f.a).not.toMatch(/wir registrieren|übernehmen wir|garantiert/i);
    }
  });
});
