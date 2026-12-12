import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { FREE_TOOL_BY_SLUG } from "@/lib/freetools";
import {
  BEISPIEL_TABELLE,
  betragFehler,
  generate,
  kleinunternehmerRechnerConfig as C,
  prozentFehler,
} from "@/lib/freetools/kleinunternehmer-rechner";
import { kuStatus, monatDerUeberschreitung, umsatzSteuerfrei, vergleiche, verzichtFrist } from "@/lib/kleinunternehmerRechner";

// Kleinunternehmer-Rechner 2027 (10.12.2026). Sollwerte aus § 19 UStG und den amtlichen Beispielen im
// BMF-Schreiben vom 18.03.2025 (Abschn. 19.1, 19.3 und 19.7 UStAE); Eurobeträge von Hand gerechnet.

const basis = { start: "vorher", umsatzVorjahr: 20000, umsatzJahr: 22000, modus: "ku" } as const;
const null0 = { einkauf19: 0, einkauf7: 0, ausland: 0, anschaffungUst: 0 };

describe("Status 2027 nach § 19 UStG", () => {
  it("BMF-Beispiel 19.1 Abs. 2: 80.000 € + Auftrag 40.000 € → ganzer Auftrag steuerpflichtig", () => {
    expect(umsatzSteuerfrei(80000, 40000)).toBe(false);
  });
  it("BMF-Beispiel 19.7 Abs. 1: 80.000 € + 25.000 € (Umsatz 2) steuerpflichtig; vor der Überschreitung wären 5.000 € frei", () => {
    expect(umsatzSteuerfrei(80000, 25000)).toBe(false);
    expect(umsatzSteuerfrei(80000, 5000)).toBe(true);
    expect(umsatzSteuerfrei(105000, 5000)).toBe(false);
  });
  it("Grenzen gelten einschließlich: 25.000 € und 100.000 € sind noch frei, 1 Cent mehr nicht", () => {
    expect(kuStatus({ ...basis, umsatzVorjahr: 25000 }).art).toBe("ku");
    expect(kuStatus({ ...basis, umsatzVorjahr: 25000.01 }).art).toBe("pflicht");
    expect(kuStatus({ ...basis, umsatzJahr: 100000 }).art).toBe("ku");
    expect(kuStatus({ ...basis, umsatzJahr: 100000.01 }).art).toBe("ku-bis");
  });
  it("Vorjahr über 25.000 € → Pflicht, auch wenn 2027 darunter bleibt (19.1 Abs. 2 Satz 2)", () => {
    expect(kuStatus({ ...basis, umsatzVorjahr: 26000, umsatzJahr: 5000 })).toEqual({ art: "pflicht" });
  });
  it("2026 gegründet: keine Hochrechnung, 15.000 € aus sechs Monaten bleiben 15.000 € (19.1 Abs. 3)", () => {
    expect(kuStatus({ ...basis, start: "vorjahr", umsatzVorjahr: 15000 }).art).toBe("ku");
  });
  it("Gründung 2027: Grenze 25.000 € statt 100.000 € (19.1 Abs. 3 Satz 2)", () => {
    expect(kuStatus({ ...basis, start: "jahr", umsatzVorjahr: 0, umsatzJahr: 30000 })).toMatchObject({ art: "ku-bis", grenze: 25000, monat: 11 });
    expect(kuStatus({ ...basis, start: "jahr", umsatzVorjahr: 0, umsatzJahr: 25000 }).art).toBe("ku");
  });
  it("Verzicht bindet fünf Kalenderjahre ab dem ersten Jahr (19.3 Abs. 3): 2023 → bis 2027, 2022 → 2027 frei", () => {
    expect(kuStatus({ ...basis, modus: "verzicht", verzichtAb: 2023 })).toEqual({ art: "bindung", bis: 2027 });
    expect(kuStatus({ ...basis, modus: "verzicht", verzichtAb: 2026 })).toEqual({ art: "bindung", bis: 2030 });
    expect(kuStatus({ ...basis, modus: "verzicht", verzichtAb: 2022 })).toMatchObject({ art: "ku", widerrufNoetig: true });
  });
  it("Überschreitungsmonat bei gleichmäßigem Umsatz: 120.000 € → November, 200.000 € → Juli", () => {
    expect(monatDerUeberschreitung(120000, 100000)).toBe(11); // 10 × 10.000 = 100.000 ist noch frei
    expect(monatDerUeberschreitung(200000, 100000)).toBe(7);
    expect(monatDerUeberschreitung(100001, 100000)).toBe(12);
  });
  it("Verzichtsfrist: letzter Februartag des zweiten Folgejahres, Schaltjahr 2028", () => {
    expect(verzichtFrist(2026)).toBe("29.02.2028");
    expect(verzichtFrist(2027)).toBe("28.02.2029");
  });
});

describe("Vergleich in Euro", () => {
  it("nur Privatkunden, 19 %: 11.900 € Endpreis → 1.900 € Steuer, 1.190 € Einkauf → 190 € Vorsteuer", () => {
    const v = vergleiche({ ...null0, umsatz: 11900, privatProzent: 100, satz: 19, einkauf19: 1190 });
    expect(v.ustAusPrivat).toBeCloseTo(1900, 6);
    expect(v.vorsteuer).toBeCloseTo(190, 6);
    expect(v.vorteilRegel).toBeCloseTo(-1710, 6);
    expect(v.gleichstandProzent).toBeCloseTo(10, 6);
    expect(v.vorteilRegelMitAufschlag).toBeCloseTo(190, 6);
  });
  it("7 %: 10.700 € Endpreis → 700 € Steuer, 535 € Einkauf mit 7 % → 35 € Vorsteuer", () => {
    const v = vergleiche({ ...null0, umsatz: 10700, privatProzent: 100, satz: 7, einkauf7: 535 });
    expect(v.vorteilRegel).toBeCloseTo(-665, 6);
  });
  it("nur Firmenkunden: Vorsteuer und § 13b sind voller Vorteil (600 € Anzeigen → 114 €)", () => {
    const v = vergleiche({ ...null0, umsatz: 20000, privatProzent: 0, satz: 19, einkauf19: 2975, ausland: 600 });
    expect(v.steuer13b).toBeCloseTo(114, 6);
    expect(v.vorteilRegel).toBeCloseTo(475 + 114, 6);
  });
  it("am Gleichstand ist der Unterschied null", () => {
    const e = { ...null0, umsatz: 23800, privatProzent: 50, satz: 19 as const, einkauf19: 3570, ausland: 500 };
    const g = vergleiche(e).gleichstandProzent!;
    expect(vergleiche({ ...e, privatProzent: g }).vorteilRegel).toBeCloseTo(0, 6);
  });
  it("§ 15a UStG: ein Fünftel je Jahr, erst über 1.000 € Steuer (§ 44 Abs. 1 UStDV)", () => {
    const e = { ...null0, umsatz: 10000, privatProzent: 0, satz: 19 as const };
    expect(vergleiche({ ...e, anschaffungUst: 1900 }).berichtigung15a).toBe(380);
    expect(vergleiche({ ...e, anschaffungUst: 1000 }).berichtigung15a).toBe(0);
  });
  it("mehr Einkauf als Umsatz: kein Gleichstand, ohne Umsatz kein Fehler", () => {
    expect(vergleiche({ ...null0, umsatz: 1000, privatProzent: 100, satz: 19, einkauf19: 5000 }).gleichstandProzent).toBeNull();
    expect(vergleiche({ ...null0, umsatz: 0, privatProzent: 100, satz: 19 }).gleichstandProzent).toBeNull();
  });
});

describe("Ergebnistext", () => {
  const d = { start: "vorher", umsatzVorjahr: "26.500", umsatzJahr: "23.800", modus: "ku", privat: "50", satz: "19", einkauf19: "3.570", ausland: "500" };
  it("über 25.000 €: Pflicht ab Januar, Quartal bis 12.04., Rechnung stimmt", () => {
    const t = generate(d);
    expect(t).toContain("2027 bist du kein Kleinunternehmer");
    expect(t).toContain("bis 12.04.2027");
    expect(t).toContain("minus 1.900 €");
    expect(t).toContain("plus 570 €");
    expect(t).toContain("minus 1.235 € im Jahr"); // 570 + 95 − 1.900
    expect(t).toContain("nah an der Grenze");
  });
  it("2026 gegründet und über 25.000 €: Warnung schon für 2026, monatlich bis 10.02.", () => {
    const t = generate({ ...d, start: "vorjahr" });
    expect(t).toContain("Achtung, schon 2026");
    expect(t).toContain("bis 10.02.2027");
  });
  it("Plan über 100.000 €: kein Jahresvergleich, Monat genannt", () => {
    const t = generate({ ...d, umsatzVorjahr: "20.000", umsatzJahr: "120.000" });
    expect(t).toContain("im November 2027");
    expect(t).not.toContain("DIE RECHNUNG");
  });
  it("Gründung 2027: keine Reste aus ausgeblendeten Feldern", () => {
    const t = generate({ ...d, start: "jahr", modus: "verzicht", verzichtAb: "2026", anschaffung: "1.900" });
    expect(t).toContain("2027 kannst du das ganze Jahr Kleinunternehmer sein");
    expect(t).not.toContain("§ 15a UStG)");
    expect(t).not.toContain("Widerruf");
  });
  it("abgelaufene Bindung: Widerruf bis 31.12.2026, keine neue Fünfjahresfrist behauptet", () => {
    const t = generate({ ...d, umsatzVorjahr: "20.000", modus: "verzicht", verzichtAb: "2022", privat: "0" });
    expect(t).toContain("bis zum 31.12.2026 beim Finanzamt");
    expect(t).not.toContain("bindet dich bis Ende 2031");
  });
  it("Verzicht lohnt: Frist 28.02.2029 und Bindung bis Ende 2031", () => {
    const t = generate({ ...d, umsatzVorjahr: "20.000", privat: "0" });
    expect(t).toContain("28.02.2029");
    expect(t).toContain("bindet dich bis Ende 2031");
  });
  it("nie undefined, NaN oder Infinity", () => {
    for (const start of ["vorher", "vorjahr", "jahr"])
      for (const modus of ["ku", "regel", "verzicht"])
        for (const u of ["0", "24.000", "26.000", "130.000"]) {
          const t = generate({ start, modus, verzichtAb: "2024", umsatzVorjahr: u, umsatzJahr: u, privat: "100", satz: "7" });
          expect(t).not.toMatch(/undefined|NaN|Infinity/);
        }
  });
  it("Feldprüfung: negative und kaputte Eingaben werden abgelehnt", () => {
    for (const ok of ["0", "18.500", "18500", "18.500,50 €"]) expect(betragFehler(ok)).toBeNull();
    for (const falsch of ["-5", "abc", "1.2.3"]) expect(betragFehler(falsch)).not.toBeNull();
    for (const ok of ["0", "100", "62,5", "50 %"]) expect(prozentFehler(ok)).toBeNull();
    for (const falsch of ["101", "-1", "halb"]) expect(prozentFehler(falsch)).not.toBeNull();
  });
});

describe("Seite und SEO", () => {
  it("registriert, ohne E-Mail-Tor", () => {
    expect(FREE_TOOL_BY_SLUG["kleinunternehmer-rechner"]).toBe(C);
    expect(C.gated).toBe(false);
  });
  it("Title ≤ 60 mit Keyword, H1 mit Keyword, Description 120–160", () => {
    expect(C.seo.title.length).toBeGreaterThanOrEqual(30);
    expect(C.seo.title.length).toBeLessThanOrEqual(60);
    expect(C.seo.title).toContain("Kleinunternehmer-Rechner 2027");
    expect(C.heroTitle).toContain("Kleinunternehmer-Rechner 2027");
    expect(C.seo.description.length).toBeGreaterThanOrEqual(120);
    expect(C.seo.description.length).toBeLessThanOrEqual(160);
  });
  it("800 bis 1.500 Wörter Erklärtext, ≥ 5 FAQ, Quellen eindeutig und https", () => {
    const worte = (C.seoSections ?? []).flatMap((x) => x.body).join(" ").split(/\s+/).length;
    expect(worte).toBeGreaterThanOrEqual(800);
    expect(worte).toBeLessThanOrEqual(1500);
    expect(C.seo.faqs.length).toBeGreaterThanOrEqual(5);
    for (const q of C.quellen ?? []) expect(q.url.startsWith("https://")).toBe(true);
    expect(new Set((C.quellen ?? []).map((q) => q.url)).size).toBe((C.quellen ?? []).length);
  });
  it("Linkziele stehen in der Sitemap", () => {
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
    for (const l of C.links ?? []) expect(sitemap).toContain(`https://gruenderx.de${l.to}<`);
  });
  it("Beispieltabelle: Werte von Hand gerechnet", () => {
    expect(BEISPIEL_TABELLE.zeilen.map((z) => z[4])).toEqual(["−2.243 €", "+589 €", "−1.235 €", "+950 €"]);
  });
  it("keine Versprechen", () => {
    const alles = JSON.stringify(C).toLowerCase();
    for (const tabu of ["abmahnsicher", "rechtssicher", "garantiert", "cockpit"]) expect(alles).not.toContain(tabu);
  });
});
