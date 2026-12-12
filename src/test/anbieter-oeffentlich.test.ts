import { describe, expect, it } from "vitest";
import { PROVIDERS } from "@/data/anbieter";
import { ANBIETER_ANZAHL, ANBIETER_KATEGORIEN } from "@/data/kennzahlen";
import {
  KATEGORIE_GRUPPEN,
  OEFFENTLICHE_KATEGORIEN,
  einstiegBrutto,
  kategorieAusSlug,
  kategorieRoute,
  preisangabe,
  standVon,
} from "@/lib/anbieterOeffentlich";
import { GEWERBE_LAENDER } from "@/data/gewerbeLaender";

describe("Öffentlicher Anbieter-Vergleich (AEO 08.12.2026)", () => {
  it("jede Kategorie genau einmal, jeder Anbieter in seiner Kategorie, Zahlen wie kennzahlen.ts", () => {
    expect(OEFFENTLICHE_KATEGORIEN).toHaveLength(ANBIETER_KATEGORIEN);
    expect(OEFFENTLICHE_KATEGORIEN.reduce((n, k) => n + k.anbieter.length, 0)).toBe(ANBIETER_ANZAHL);
    expect(PROVIDERS).toHaveLength(ANBIETER_ANZAHL);
    const slugs = OEFFENTLICHE_KATEGORIEN.map((k) => k.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const k of OEFFENTLICHE_KATEGORIEN) {
      expect(KATEGORIE_GRUPPEN.some((g) => g.label === k.gruppe), k.name).toBe(true);
      expect(kategorieAusSlug(k.slug)?.name).toBe(k.name);
      expect(kategorieRoute(k.name)).toBe(`/anbieter/kategorie/${k.slug}`);
    }
  });

  it("rechnet eindeutige Nettopreise brutto, lässt Unklares stehen", () => {
    const a = preisangabe("Basic 7 €/Mon · Smart 17 € (zzgl. MwSt., Stand 12/2026)", "Buchhaltung");
    expect(a.art).toBe("umgerechnet");
    expect(a.text).toContain("8,33 €");
    expect(a.text).not.toMatch(/zzgl/);
    expect(einstiegBrutto(a)).toBe(8.33);
    // drei Nachkommastellen
    expect(preisangabe("ab 0,075 € je SMS netto", "Marketing").text).toContain("0,089 €");
    // Umsatzschwelle ist kein Preis → nicht umrechnen
    const s = preisangabe("Mitgliedschaft 119 €/Mon netto bis 100.000 € Jahresumsatz", "Gründung & Steuern");
    expect(s.art).toBe("netto");
    expect(s.text).toContain("100.000 €");
    // Prozent-Provision → netto belassen
    expect(preisangabe("Basic 39,95 €/Mon netto · Provision 7–16 %", "Marktplätze").art).toBe("netto");
    // Dollar bleibt Dollar
    expect(preisangabe("$29/mo", "Banking US").art).toBe("usd");
    expect(einstiegBrutto(preisangabe("$29/mo", "Banking US"))).toBeNull();
  });

  it("liest den Preisstand aus der Angabe", () => {
    expect(standVon({ starting: "9 € (Stand 12/2026)" } as never)).toBe("12/2026");
  });
});

describe("Gewerbeanmeldung je Bundesland", () => {
  it("16 Länder, eindeutige Slugs, jede Info- und Norm-Adresse https", () => {
    expect(GEWERBE_LAENDER).toHaveLength(16);
    expect(new Set(GEWERBE_LAENDER.map((l) => l.slug)).size).toBe(16);
    for (const l of GEWERBE_LAENDER) {
      expect(l.info.url, l.land).toMatch(/^https:\/\//);
      if (l.normUrl) expect(l.normUrl).toMatch(/^https:\/\//);
      expect(l.gebuehr.length).toBeGreaterThan(10);
    }
  });
});
