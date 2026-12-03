import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { FREE_TOOL_BY_SLUG } from "@/lib/freetools";
import { steuertermine2027Config as C, termine2027, UEBERSICHT_TABELLE } from "@/lib/freetools/steuertermine-2027";
import { drittletzterBankarbeitstag } from "@/lib/steuerFristen";
import { erklaerungsfristen, jahresUebersicht, neugruenderMonatlich, ossTermine } from "@/lib/steuertermine";

// Steuertermine 2027 (03.12.2026). Sollwerte aus den Normen (gesetze-im-internet.de, 03.12.2026),
// dem Kalender 2027 und der amtlichen Liste der Minijob-Zentrale „Fälligkeiten 2027“ (05.11.2026).

describe("Fälligkeiten 2027 nach § 108 Abs. 3 AO", () => {
  const u = jahresUebersicht(2027);
  it("10. des Monats: Januar, April, Juli, Oktober verschoben (Sa/So)", () => {
    expect(u.map((z) => z.zehnter)).toEqual([
      "2027-01-11", "2027-02-10", "2027-03-10", "2027-04-12", "2027-05-10", "2027-06-10",
      "2027-07-12", "2027-08-10", "2027-09-10", "2027-10-11", "2027-11-10", "2027-12-10",
    ]);
  });
  it("Gewerbesteuer § 19 GewStG: 15.05. Samstag + Pfingstmontag 17.05. → 18.05.; 15.08. Sonntag → 16.08.", () => {
    const gewst = u.flatMap((z) => z.weitere.filter((w) => w.titel.includes("Gewerbesteuer")).map((w) => w.datum));
    expect(gewst).toEqual(["2027-02-15", "2027-05-18", "2027-08-16", "2027-11-15"]);
  });
  it("Zusammenfassende Meldung § 18a UStG am 25.: April, Juli, September, Dezember verschoben", () => {
    const zm = u.flatMap((z) => z.weitere.filter((w) => w.titel.startsWith("Zusammenfassende")).map((w) => w.datum));
    expect(zm).toEqual([
      "2027-01-25", "2027-02-25", "2027-03-25", "2027-04-26", "2027-05-25", "2027-06-25",
      "2027-07-26", "2027-08-25", "2027-09-27", "2027-10-25", "2027-11-25", "2027-12-27",
    ]);
  });
  it("Dauerfrist-Zeilen nennen den Vorvormonat (Januar: November 2026, Februar: Dezember 2026)", () => {
    expect(u[0].zehnterInhalt).toContain("USt November 2026 mit Dauerfristverlängerung");
    expect(u[1].zehnterInhalt).toContain("USt Dezember 2026 mit Dauerfristverlängerung");
    expect(u[2].zehnterInhalt).toContain("USt Januar 2027 mit Dauerfristverlängerung");
    expect(u[4].zehnterInhalt).toContain("USt 1. Quartal 2027 mit Dauerfristverlängerung");
  });
});

describe("Abgabefristen § 149 AO", () => {
  const e = erklaerungsfristen(2027);
  it("2026 ohne Berater: 31.07.2027 ist Samstag → 02.08.2027", () => {
    expect(e.ohneBerater).toEqual({ zeitraum: 2026, original: "2027-07-31", datum: "2027-08-02" });
  });
  it("2025 mit Berater: 28.02.2027 ist Sonntag → 01.03.2027 (keine Übergangsregel nach Art. 97 § 36 EGAO)", () => {
    expect(e.mitBerater).toEqual({ zeitraum: 2025, original: "2027-02-28", datum: "2027-03-01" });
  });
  it("2026 mit Berater: Schaltjahr 2028 → 29.02.2028 (Dienstag)", () => {
    expect(e.mitBeraterNaechstes.datum).toBe("2028-02-29");
  });
});

describe("Sozialversicherung 2027 gegen die Minijob-Zentrale (Sitz NRW, Fronleichnam)", () => {
  // magazin.minijob-zentrale.de „Fälligkeiten 2027“, Spalte „Fälligkeitstag der Zahlung“
  const SOLL = [27, 24, 25, 28, 26, 28, 28, 27, 28, 27, 26, 28];
  it("alle 12 Termine stimmen", () => {
    expect([...Array(12)].map((_, i) => Number(drittletzterBankarbeitstag(2027, i + 1, true).slice(8)))).toEqual(SOLL);
  });
  it("ohne Fronleichnam am Sitz: Mai 27.05.", () => {
    expect(drittletzterBankarbeitstag(2027, 5)).toBe("2027-05-27");
  });
});

describe("OSS (BZSt): Monatsende nach dem Quartal, ohne Verschiebung", () => {
  it("31.01., 30.04., 31.07., 31.10.", () => {
    expect(ossTermine(2027).map((o) => o.datum)).toEqual(["2027-01-31", "2027-04-30", "2027-07-31", "2027-10-31"]);
  });
});

describe("Neugründer § 18 Abs. 2 Satz 4 und 6 UStG", () => {
  it("Ausnahme gilt nur 2021–2026", () => {
    expect(neugruenderMonatlich(2026, 2026)).toBe(false);
    expect(neugruenderMonatlich(2026, 2027)).toBe(true);
    expect(neugruenderMonatlich(2027, 2027)).toBe(true);
    expect(neugruenderMonatlich(2027, 2028)).toBe(true);
    expect(neugruenderMonatlich(2025, 2027)).toBe(false);
  });
  it("Gründung 2026 mit „vierteljährlich“: 2027 trotzdem 12 Monats-Voranmeldungen, keine Quartale 2027", () => {
    const { termine } = termine2027({ rechtsform: "einzel", gruendung: "2026", ust: "quartal", mitarbeiter: "keine" });
    const ust = termine.filter((t) => t.titel.startsWith("USt-Voranmeldung"));
    expect(ust.map((t) => t.datum)).toEqual([
      "2027-01-11", "2027-02-10", "2027-03-10", "2027-04-12", "2027-05-10", "2027-06-10",
      "2027-07-12", "2027-08-10", "2027-09-10", "2027-10-11", "2027-11-10", "2027-12-10",
    ]);
    expect(ust[0].titel).toBe("USt-Voranmeldung 4. Quartal 2026"); // 2026 galt noch das Quartal
    expect(ust[1].titel).toBe("USt-Voranmeldung Januar 2027");
  });
  it("Gründung 2027: keine Termine für Zeiträume vor der Gründung (kein 4. Quartal 2026, keine Erklärung 2026)", () => {
    const { termine } = termine2027({ rechtsform: "einzel", gruendung: "2027", ust: "weissnicht", mitarbeiter: "keine" });
    expect(termine.some((t) => /2026|2025/.test(t.titel))).toBe(false);
    expect(termine.filter((t) => t.titel.startsWith("USt-Voranmeldung"))).toHaveLength(11); // Januar–November 2027
  });
  it("Kleinunternehmer: keine Voranmeldung, auch als Gründer", () => {
    const { termine } = termine2027({ rechtsform: "einzel", gruendung: "2027", ust: "kleinunternehmer", mitarbeiter: "keine" });
    expect(termine.some((t) => t.titel.startsWith("USt-Voranmeldung"))).toBe(false);
  });
});

describe("Persönliche Termine", () => {
  it("Fix steuerFristen: Berater-Frist des Vorvorjahres erscheint auch bei Start im Januar", () => {
    const { termine } = termine2027({ rechtsform: "einzel", gruendung: "vorher", ust: "kleinunternehmer", mitarbeiter: "keine", steuerberater: true });
    expect(termine.filter((t) => t.titel.startsWith("Steuererklärungen")).map((t) => [t.datum, t.titel])).toEqual([
      ["2027-03-01", "Steuererklärungen 2025 (ESt, GewSt) – mit Steuerberater"],
    ]);
  });
  it("Bestand, Quartal, Dauerfrist, Vorauszahlungen, Berater, OSS", () => {
    const { termine } = termine2027({
      rechtsform: "einzel", gruendung: "vorher", ust: "quartal", dauerfrist: true, est: true, gewst: true,
      mitarbeiter: "keine", steuerberater: true, oss: true, zm: "keine",
    });
    const d = (prefix: string) => termine.filter((t) => t.titel.startsWith(prefix)).map((t) => t.datum);
    expect(d("USt-Voranmeldung")).toEqual(["2027-02-10", "2027-05-10", "2027-08-10", "2027-11-10"]);
    expect(d("Antrag Dauerfristverlängerung")).toEqual(["2027-04-12"]);
    expect(d("Einkommensteuer-Vorauszahlung")).toEqual(["2027-03-10", "2027-06-10", "2027-09-10", "2027-12-10"]);
    expect(d("Gewerbesteuer")).toEqual(["2027-02-15", "2027-05-18", "2027-08-16", "2027-11-15"]);
    expect(d("Steuererklärungen 2025")).toEqual(["2027-03-01"]);
    expect(d("OSS")).toHaveLength(4);
  });
  it("Freiberufler: keine Gewerbesteuer, auch wenn angehakt", () => {
    const { termine } = termine2027({ rechtsform: "freiberufler", gruendung: "vorher", ust: "monat", gewst: true, mitarbeiter: "keine" });
    expect(termine.some((t) => t.titel.includes("Gewerbesteuer"))).toBe(false);
  });
  it("Ergebnis-Text nennt Wochentag und Hinweis zu Landesfeiertagen, kein „abmahnsicher“/„garantiert“", () => {
    const text = C.generate({ rechtsform: "kapital", gruendung: "vorher", ust: "monat", est: true, mitarbeiter: "sv", lohnsteuer: "monat" });
    expect(text).toContain("Mo 11.01.2027");
    expect(text).toContain("Landesfeiertag");
    expect(text).toContain("Körperschaftsteuer-Vorauszahlung");
    for (const tabu of ["abmahnsicher", "rechtssicher", "garantiert"]) expect(text.toLowerCase()).not.toContain(tabu);
  });
});

describe("Seite und SEO", () => {
  const alles = JSON.stringify(C).toLowerCase();
  it("registriert, ohne E-Mail-Tor", () => {
    expect(FREE_TOOL_BY_SLUG["steuertermine-2027"]).toBe(C);
    expect(C.gated).toBe(false);
  });
  it("Title 30–65 Zeichen mit Keyword, Description 120–160", () => {
    expect(C.seo.title.length).toBeGreaterThanOrEqual(30);
    expect(C.seo.title.length).toBeLessThanOrEqual(65);
    expect(C.seo.title.toLowerCase()).toContain("steuertermine 2027");
    expect(C.heroTitle.toLowerCase()).toContain("steuertermine 2027");
    expect(C.seo.description.length).toBeGreaterThanOrEqual(120);
    expect(C.seo.description.length).toBeLessThanOrEqual(160);
  });
  it("≥ 600 Wörter Erklärtext, ≥ 5 FAQ, ≥ 8 interne Links, Quellen nur https", () => {
    const worte = (C.seoSections ?? []).flatMap((x) => x.body).join(" ").split(/\s+/).length;
    expect(worte).toBeGreaterThanOrEqual(600);
    expect(C.seo.faqs.length).toBeGreaterThanOrEqual(5);
    expect((C.links ?? []).length).toBeGreaterThanOrEqual(8);
    for (const q of C.quellen ?? []) expect(q.url.startsWith("https://")).toBe(true);
    expect(new Set((C.quellen ?? []).map((q) => q.url)).size).toBe((C.quellen ?? []).length);
  });
  it("Linkziele stehen in der Sitemap", () => {
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
    for (const l of C.links ?? []) expect(sitemap).toContain(`https://gruenderx.de${l.to}<`);
    expect(sitemap).toContain("https://gruenderx.de/steuertermine-2027<");
  });
  it("keine Schonfrist-Daten und keine Landesfeiertags-Liste ohne Quelle; keine Versprechen", () => {
    expect(alles).not.toContain("schonfrist bis");
    for (const tabu of ["abmahnsicher", "rechtssicher", "garantiert"]) expect(alles).not.toContain(tabu);
  });
  it("Übersichtstabelle: 12 Monate, Mai mit 18.05. Gewerbesteuer, August mit Erklärungen 2026", () => {
    expect(UEBERSICHT_TABELLE.zeilen).toHaveLength(12);
    expect(UEBERSICHT_TABELLE.zeilen[4][2]).toContain("18.05.");
    expect(UEBERSICHT_TABELLE.zeilen[7][2]).toContain("Mo 02.08. Erklärungen 2026");
    expect(UEBERSICHT_TABELLE.zeilen[2][2]).toContain("Mo 01.03. Erklärungen 2025 mit Berater");
  });
});
