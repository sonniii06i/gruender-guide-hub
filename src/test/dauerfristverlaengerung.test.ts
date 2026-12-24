import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { FREE_TOOL_BY_SLUG } from "@/lib/freetools";
import {
  BEISPIEL_TABELLE,
  FRISTEN_TABELLE,
  betragFehler,
  betragMitVorzeichen,
  dauerfristverlaengerungConfig as C,
  eingabe,
  generate,
  rechne,
} from "@/lib/freetools/dauerfristverlaengerung";
import {
  bemessung,
  faelligkeit,
  fristen,
  jahressumme,
  monateAb,
  rhythmusAusSteuer,
  sondervorauszahlung,
  sondervorauszahlungGruender,
} from "@/lib/dauerfristRechner";

// Dauerfristverlängerung 2027 (17.12.2026, Quellen erneut gelesen 24.12.2026). Sollwerte: Beispiel der Anleitung USt 5 E zum Vordruck USt 1 H 2026
// (BMF-Schreiben vom 29.12.2025, gleiche Zahlen schon in der Anleitung 2022), §§ 46–48 UStDV, § 18 Abs. 2 UStG,
// § 108 Abs. 3 AO; Kalenderdaten 2027/2028 von Hand geprüft.

describe("Sondervorauszahlung nach § 47 UStDV", () => {
  it("amtliches Beispiel USt 5 E: 39.000 € Kz 83 + 5.000 € Kz 39 = 44.000 € → 4.000 €", () => {
    expect(bemessung(39000, 5000)).toBe(44000);
    expect(sondervorauszahlung(44000)).toBe(4000);
  });
  it("ohne die Kz 39 wäre es zu wenig: 39.000 € / 11 = 3.545,45 €", () => {
    expect(sondervorauszahlung(bemessung(39000, 0))).toBe(3545.45);
  });
  it("Anleitung USt 5 E: Überschuss zu Gunsten des Unternehmers → 0 €", () => {
    expect(sondervorauszahlung(bemessung(-3200, 0))).toBe(0);
    expect(sondervorauszahlung(0)).toBe(0);
    expect(sondervorauszahlung(bemessung(-6000, 5000))).toBe(0);
  });
  it("§ 47 Abs. 2: Start am 20. Mai → 8 Monate (angefangener Monat voll), 8.000 € → 12.000 € → 1.090,91 €", () => {
    expect(monateAb(5)).toBe(8);
    expect(jahressumme(8000, 8)).toBe(12000);
    expect(sondervorauszahlung(12000)).toBe(1090.91);
  });
  it("§ 47 Abs. 2: Start im Januar = ganzes Jahr, Start im Dezember = 1 Monat", () => {
    expect(monateAb(1)).toBe(12);
    expect(monateAb(12)).toBe(1);
    expect(jahressumme(1100, 1)).toBe(13200);
  });
  it("§ 47 Abs. 3 + Anleitung: Gründung im April, 18.000 € erwartet in 9 Monaten → 2.000 € (Durchschnitt je Monat)", () => {
    expect(sondervorauszahlungGruender(18000, 4)).toBe(2000);
    expect(sondervorauszahlungGruender(0, 4)).toBe(0);
  });
});

describe("Rhythmus nach § 18 Abs. 2 UStG", () => {
  it("über 9.000 € monatlich, 9.000 € genau noch Quartal, bis 2.000 € Befreiung möglich", () => {
    expect(rhythmusAusSteuer(9000.01)).toBe("monat");
    expect(rhythmusAusSteuer(9000)).toBe("quartal");
    expect(rhythmusAusSteuer(2000.01)).toBe("quartal");
    expect(rhythmusAusSteuer(2000)).toBe("befreit-moeglich");
    expect(rhythmusAusSteuer(-500)).toBe("befreit-moeglich");
  });
  it("Gründung 2026 oder 2027: immer monatlich (Satz 4, Satz 6 nur bis 2026)", () => {
    expect(rechne(eingabe({ start: "vorjahr", startVorjahr: "1", hatDfv: "nein", summe: "1.000" })).art).toBe("monat");
    expect(rechne(eingabe({ start: "jahr", startJahr: "3", erwartet: "500" })).art).toBe("monat");
  });
});

describe("Fristen 2027 (§ 48 UStDV, § 108 Abs. 3 AO)", () => {
  it("Monatszahler: Antrag/Sondervorauszahlung bis Mi 10.02.2027, Januar dann 10.03.2027, Dezember 2027 am Do 10.02.2028", () => {
    const f = fristen("monat");
    expect(f.antragBis).toBe("2027-02-10");
    expect(f.ersteMitDfv).toBe("2027-03-10");
    expect(f.anrechnung).toBe("2028-02-10");
  });
  it("Vierteljahreszahler: 10.04.2027 ist ein Samstag → Mo 12.04.2027; I. Quartal dann Mo 10.05.2027", () => {
    const f = fristen("quartal");
    expect(f.antragBis).toBe("2027-04-12");
    expect(f.ersteMitDfv).toBe("2027-05-10");
    expect(f.anrechnung).toBeUndefined();
  });
  it("Dezember bzw. IV. Quartal 2026: 10.01.2027 ist ein Sonntag → 11.01.2027, mit Verlängerung 10.02.2027", () => {
    expect(faelligkeit(2026, 12, false)).toBe("2027-01-11");
    expect(faelligkeit(2026, 12, true)).toBe("2027-02-10");
  });
  it("Gründung im Juli 2027: Antrag bis 10.08.2027, Juli dann 10.09.2027; Gründung im Dezember läuft ins Jahr 2028", () => {
    expect(fristen("monat", 7).antragBis).toBe("2027-08-10");
    expect(fristen("monat", 7).ersteMitDfv).toBe("2027-09-10");
    expect(fristen("monat", 12).antragBis).toBe("2028-01-10");
    expect(fristen("monat", 12).ersteMitDfv).toBe("2028-02-10");
  });
});

describe("Ergebnistext", () => {
  it("amtliches Beispiel über die Eingabemaske: 4.000,00 €, Kz 39 wird dazugerechnet, nur Sondervorauszahlung neu", () => {
    const t = generate({ start: "vorher", rhythmus: "monat", hatDfv: "ja", summe: "39.000", svzAlt: "5.000" });
    expect(t).toContain("Sondervorauszahlung 2027: 4.000,00 €");
    expect(t).toContain("+ im Dezember 2026 angerechnete Sondervorauszahlung (Kennzahl 39): 5.000,00 €");
    expect(t).toContain("Sondervorauszahlung anmelden und zahlen: spätestens Mi 10.02.2027");
    expect(t).toContain("Voranmeldung Dezember 2026: fällig am Mi 10.02.2027");
  });
  it("erstmals Verlängerung: Antrag nennen, Dezember 2026 bleibt am 11.01.2027", () => {
    const t = generate({ start: "vorher", rhythmus: "monat", hatDfv: "nein", summe: "14.300", svzAlt: "999" });
    expect(t).toContain("Antrag stellen, Sondervorauszahlung anmelden und zahlen");
    expect(t).toContain("1.300,00 €");
    expect(t).not.toContain("Kennzahl 39): 999"); // ausgeblendetes Feld zählt nicht
    expect(t).toContain("fällig am Mo 11.01.2027");
  });
  it("Gründung Mai 2026: Jahressumme, erste verlängerte Voranmeldung ist Januar 2027 (nicht Mai)", () => {
    const t = generate({ start: "vorjahr", startVorjahr: "5", hatDfv: "nein", summe: "8.000" });
    expect(t).toContain("8.000,00 € × 12 ÷ 8 = 12.000,00 €");
    expect(t).toContain("Voranmeldung Januar 2027: mit Verlängerung fällig am Mi 10.03.2027");
    expect(t).not.toContain("Voranmeldung Mai 2027");
  });
  it("Überschuss: 0 € und Antrag trotzdem", () => {
    const t = generate({ start: "vorher", rhythmus: "monat", hatDfv: "nein", summe: "-3.200" });
    expect(t).toContain("Sondervorauszahlung ist dann 0 €");
  });
  it("„weiß nicht“: 6.000 € → Quartal ohne Sondervorauszahlung, 1.500 € → Befreiung möglich, 12.000 € → monatlich", () => {
    expect(generate({ start: "vorher", rhythmus: "weissnicht", hatDfv: "nein", summe: "6.000" })).toContain("Antrag bis Mo 12.04.2027");
    expect(rechne(eingabe({ start: "vorher", rhythmus: "weissnicht", summe: "1.500" })).art).toBe("befreit");
    expect(rechne(eingabe({ start: "vorher", rhythmus: "weissnicht", summe: "12.000" })).art).toBe("monat");
  });
  it("Kleinunternehmer: keine Verlängerung nötig, keine Beträge", () => {
    const t = generate({ start: "vorher", rhythmus: "ku", summe: "50.000" });
    expect(t).toContain("keine Dauerfristverlängerung");
    expect(t).not.toContain("DIE RECHNUNG");
  });
  it("Gründung 2027: Durchschnitt je Monat, Erläuterungsblatt, keine Vorjahresfelder", () => {
    const t = generate({ start: "jahr", startJahr: "4", erwartet: "18.000", summe: "99.999", hatDfv: "ja", svzAlt: "5.000" });
    expect(t).toContain("18.000,00 € ÷ 9 = 2.000,00 €");
    expect(t).toContain("kurzes Blatt");
    expect(t).toContain("spätestens Mo 10.05.2027");
    expect(t).not.toContain("99.999");
    expect(t).not.toContain("Voranmeldung Dezember 2026");
  });
  it("nie undefined, NaN oder Infinity", () => {
    for (const start of ["vorher", "vorjahr", "jahr"])
      for (const rhythmus of ["monat", "quartal", "weissnicht", "ku"])
        for (const hatDfv of ["ja", "nein"])
          for (const z of ["0", "-1.000", "8.999", "120.000,55"]) {
            const t = generate({ start, rhythmus, hatDfv, summe: z, svzAlt: z.replace("-", ""), erwartet: z.replace("-", ""), startVorjahr: "12", startJahr: "12" });
            expect(t).not.toMatch(/undefined|NaN|Infinity/);
          }
  });
  it("Eingaben: Minus, Tausenderpunkt und Komma; kaputte Werte abgelehnt", () => {
    expect(betragMitVorzeichen("-3.200")).toBe(-3200);
    expect(betragMitVorzeichen("−2.100,50 €")).toBe(-2100.5);
    expect(betragMitVorzeichen("39.000")).toBe(39000);
    for (const ok of ["0", "14.300", "14300", "1.200,50 €"]) expect(betragFehler(ok)).toBeNull();
    for (const falsch of ["-5", "abc", "1.2.3"]) expect(betragFehler(falsch)).not.toBeNull();
    for (const ok of ["-3.200", "−2.100", "500"]) expect(betragFehler(ok, true)).toBeNull();
    expect(betragFehler("--5", true)).not.toBeNull();
  });
});

describe("Seite und SEO", () => {
  it("registriert, ohne E-Mail-Tor", () => {
    expect(FREE_TOOL_BY_SLUG["dauerfristverlaengerung"]).toBe(C);
    expect(C.gated).toBe(false);
  });
  it("Title 30–60 mit Keyword, H1 mit Keyword, Description 120–160", () => {
    expect(C.seo.title.length).toBeGreaterThanOrEqual(30);
    expect(C.seo.title.length).toBeLessThanOrEqual(60);
    expect(C.seo.title).toContain("Dauerfristverlängerung 2027");
    expect(C.heroTitle).toContain("Dauerfristverlängerung 2027");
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
  it("Linkziele stehen in der Sitemap, die Seite selbst auch", () => {
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
    for (const l of C.links ?? []) expect(sitemap).toContain(`https://gruenderx.de${l.to}<`);
    expect(sitemap).toContain("https://gruenderx.de/dauerfristverlaengerung<");
  });
  it("Tabellen aus derselben Logik", () => {
    expect(BEISPIEL_TABELLE.zeilen.map((z) => z[2])).toEqual(["4.000,00 €", "1.300,00 €", "1.090,91 €", "2.000,00 €", "0,00 €"]);
    expect(FRISTEN_TABELLE.zeilen[2][1]).toBe("Mo 12.04.2027");
  });
  it("keine Versprechen", () => {
    const alles = JSON.stringify(C).toLowerCase();
    for (const tabu of ["abmahnsicher", "rechtssicher", "garantiert", "cockpit"]) expect(alles).not.toContain(tabu);
  });
});
