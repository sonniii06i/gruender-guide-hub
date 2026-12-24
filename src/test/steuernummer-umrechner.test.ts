import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  LAENDER, LAND_CODES, type LandCode, bescheidFormat, berlinVerfahren, idNrGueltig, idNrPruefziffer, landVon, nach13,
  passendeLaender, pruefe13, pruefziffer, werteAus,
} from "@/lib/steuernummer";
import { FINANZAEMTER, TEST_FINANZAEMTER } from "@/lib/finanzaemter";
import { FREE_TOOL_BY_SLUG } from "@/lib/freetools";
import { BEISPIELE, LAENDER_TABELLE, generate, steuernummerUmrechnerConfig as C } from "@/lib/freetools/steuernummer-umrechner";

// Steuernummer-Umrechner (24.12.2026). Sollwerte: ELSTER-Spezifikation „Prüfung der Steuer- und
// Steueridentifikationsnummer“, Stand 16.11.2026, Tabelle 4-1, Kap. 6 (Rechenbeispiele), 8.4 und 9.

const AMTLICH: [LandCode, string, string][] = [
  ["BW", "2866081508156", "66815/08156"],
  ["BY", "9198081508152", "198/815/08152"],
  ["BY", "9296081508153", "296/815/08153"],
  ["BE", "1197081508154", "97/815/08154"],
  ["BB", "3098081508157", "098/815/08157"],
  ["HB", "2497012301233", "97 123 01233"],
  ["HH", "2293081508150", "93/815/08150"],
  ["HE", "2653081508158", "053 815 08158"],
  ["MV", "4098081508157", "098/815/08157"],
  ["NI", "2388081508158", "88/815/08158"],
  ["NW", "5400081508159", "400/8150/8159"],
  ["NW", "5500081508151", "500/8150/8151"],
  ["NW", "5600081508154", "600/8150/8154"],
  ["RP", "2799081508152", "99/815/08152"],
  ["SL", "1096081508187", "096/815/08187"],
  ["SN", "3248081508156", "248/815/08156"],
  ["ST", "3198081508152", "198/815/08152"],
  ["SH", "2138081508154", "38/815/08154"],
  ["TH", "4198081508152", "198/815/08152"],
];

describe("amtliche Beispiele (Tabelle 4-1), beide Richtungen", () => {
  for (const [land, bund, bescheid] of AMTLICH) {
    it(`${LAENDER[land].name}: ${bescheid} ↔ ${bund}`, () => {
      expect(nach13(bescheid, land)).toEqual({ dreizehn: bund });
      expect(nach13(bescheid.replace(/\D/g, ""), land)).toEqual({ dreizehn: bund });
      expect(bescheidFormat(bund)).toBe(bescheid);
      expect(landVon(bund)).toBe(land);
      expect(pruefziffer(bund)).toBe(Number(bund[12]));
      const p = pruefe13(bund);
      expect(p.fehler).toEqual([]);
      expect(p.ok).toBe(true);
      expect(p.testFinanzamt).toBe(true);
    });
  }
  it("deckt alle 16 Länder ab", () => expect(new Set(AMTLICH.map((a) => a[0])).size).toBe(16));
});

describe("Prüfziffer", () => {
  it("Steuernummern aus Kap. 8.4 (Berlin A/B, Bremen, Hamburg, Schleswig-Holstein)", () => {
    const abweichend = [
      "1116087412343", "1120085112348", "1125079912346", "1118070198767", "1131072412344", "1136082012348",
      "2457010392627", "2457047720063", "2477067910066", "2216005432634", "2216000100021", "2216052100186",
      "2198000196641", "2198002014907", "2171009167159", "2180009290449",
    ].filter((n) => pruefziffer(n) !== Number(n[12]));
    expect(abweichend).toEqual([]);
  });
  it("Berlin: Verfahren nach Finanzamt und Bezirk (Kap. 7.2)", () => {
    const f: [string, number, "A" | "B"][] = [
      ["1113", 200, "A"], ["1113", 201, "B"], ["1113", 693, "B"], ["1113", 694, "A"],
      ["1116", 1, "B"], ["1116", 29, "B"], ["1116", 30, "A"], ["1116", 874, "A"], ["1116", 875, "B"], ["1116", 899, "B"], ["1116", 900, "A"],
      ["1119", 639, "B"], ["1119", 640, "A"], ["1119", 680, "B"], ["1119", 684, "B"], ["1119", 681, "A"],
      ["1127", 300, "A"], ["1129", 300, "A"], ["1130", 300, "A"], ["1115", 100, "B"], ["1118", 100, "B"], ["1137", 100, "B"], ["1138", 100, "B"],
    ];
    for (const [fa, bez, soll] of f) expect(berlinVerfahren(fa, bez), `${fa}/${bez}`).toBe(soll);
  });
  it("zweistellige Prüfziffer: Nummer wird nicht vergeben", () => {
    let treffer = 0;
    for (let u = 0; u < 200; u++) {
      const zwoelf = `91980815${String(u).padStart(4, "0")}`;
      if (pruefziffer(zwoelf) === null) {
        treffer++;
        for (let p = 0; p < 10; p++) expect(pruefe13(zwoelf + p).pruefzifferOk).toBe(false);
      }
    }
    expect(treffer).toBeGreaterThan(0);
  });
  it("jede andere letzte Ziffer fällt auf", () => {
    for (const [, n] of AMTLICH)
      for (let p = 0; p < 10; p++) expect(pruefe13(n.slice(0, 12) + p).pruefzifferOk).toBe(p === Number(n[12]));
  });
});

describe("Formalregeln (Kap. 5)", () => {
  it("fünfte Stelle, Finanzamt, Bezirk, NRW", () => {
    expect(pruefe13("9198181508152").fehler.join()).toContain("fünfte Stelle");
    expect(pruefe13("9999081508152").fehler.join()).toContain("9999 steht nicht");
    expect(pruefe13("9198000008152").fehler.join()).toContain("000 wird nicht vergeben");
    expect(pruefe13("2293099908150").fehler.join()).toContain("999 wird nicht vergeben");
    expect(pruefe13("9198009908152").fehler.join()).toContain("beginnt sie bei 100");
    expect(pruefe13("2216005432634").fehler).toEqual([]); // Hamburg darf unter 100
    expect(pruefe13("5400009988159").fehler.join()).toContain("0998 wird nicht vergeben");
    expect(pruefe13("5400081500009").fehler.join()).toContain("größer als 0009");
    expect(pruefe13("7000081508152").land).toBeNull();
  });
});

describe("Eingaben", () => {
  it("Hessen ohne 0, Rheinland-Pfalz alt, Schleswig-Holstein alt, fehlende Nullen im Block", () => {
    expect(nach13("53 815 08158", "HE")).toEqual({ dreizehn: "2653081508158" });
    expect(nach13("5381508158", "HE")).toEqual({ dreizehn: "2653081508158" });
    expect(nach13("99/815/0815/2", "RP")).toEqual({ dreizehn: "2799081508152" });
    expect(nach13("38 815 08154", "SH")).toEqual({ dreizehn: "2138081508154" });
    expect(nach13("98/815/8157", "BB")).toEqual({ dreizehn: "3098081508157" });
  });
  it("Bayern ohne Finanzamt: eigener Hinweis; falsche Länge nennt den Aufbau", () => {
    expect((nach13("815/08152", "BY") as { fehler: string }).fehler).toContain("198/815/08152");
    expect((nach13("93815081501", "HH") as { fehler: string }).fehler).toContain("FF/BBB/UUUUP");
  });
  it("12 Stellen ohne die 0", () => {
    const r = werteAus("229381508150");
    expect(r.pruefung?.dreizehn).toBe("2293081508150");
    expect(r.bescheid).toBe("93/815/08150");
  });
  it("falsches Bundesland mit gleicher Anfangsziffer fällt auf", () => {
    const r = werteAus("198/815/08152", "BB"); // Sachsen-Anhalt, Testfinanzamt
    expect(r.pruefung?.ok).toBe(false);
    expect(r.pruefung?.fehler[0]).toContain("Brandenburg");
  });
  it("falsches Bundesland: schlägt das passende vor", () => {
    // Hamburg-Nummer suchen, die in Rheinland-Pfalz nicht aufgeht
    const kandidaten = Array.from({ length: 50 }, (_, u) => `224108150${String(800 + u).padStart(3, "0")}`)
      .filter((z) => pruefziffer(z) !== null)
      .map((z) => bescheidFormat(z + pruefziffer(z))!);
    const bescheid = kandidaten.find((b) => !passendeLaender(b).includes("RP"))!;
    expect(passendeLaender(bescheid)).toContain("HH");
    const r = werteAus(bescheid, "RP");
    expect(r.pruefung?.ok).toBe(false);
    expect(r.laender).toContain("HH");
    expect(generate({ nummer: bescheid, land: "RP" })).toContain("Hamburg");
    const gut = generate({ nummer: bescheid, land: "HH" });
    expect(gut).toContain("Finanzamt: Hamburg-Altona (Finanzamtsnummer 2241)");
  });
  it("dieselben Ziffern in zwei Ländern gültig: warnt und nennt das andere Land", () => {
    const bescheid = bescheidFormat("224108150815" + pruefziffer("224108150815"))!; // Hamburg und Rheinland-Pfalz
    expect(passendeLaender(bescheid)).toEqual(expect.arrayContaining(["HH", "RP"]));
    for (const [land, anderes] of [["HH", "Rheinland-Pfalz"], ["RP", "Hamburg"]] as const) {
      expect(werteAus(bescheid, land).pruefung?.ok).toBe(true);
      const t = generate({ nummer: bescheid, land });
      expect(t).toContain("Dieselben Ziffern passen auch zu");
      expect(t).toContain(anderes);
    }
    // Von 13 Stellen aus ist das Land eindeutig, dort keine Warnung
    expect(generate({ nummer: werteAus(bescheid, "HH").pruefung!.dreizehn })).not.toContain("Dieselben Ziffern");
  });
  it("Rundlauf über alle Finanzämter der Liste", () => {
    let n = 0;
    for (const fa of FINANZAEMTER.keys()) {
      const land = landVon(fa);
      expect(land, fa).not.toBeNull();
      const zwoelf = `${fa}01234567`;
      const p = pruefziffer(zwoelf);
      if (p === null) continue;
      const bescheid = bescheidFormat(zwoelf + p)!;
      expect(nach13(bescheid, land!)).toEqual({ dreizehn: zwoelf + p });
      expect(werteAus(bescheid, land!).pruefung?.ok, bescheid).toBe(true);
      n++;
    }
    expect(n).toBeGreaterThan(450);
  });
});

describe("Steuer-ID (Kap. 9)", () => {
  it("amtliche Beispiele", () => {
    for (const id of ["86095742719", "47036892816", "65929970489", "57549285017", "25768131411"]) expect(idNrGueltig(id), id).toBe(true);
    expect(idNrPruefziffer("0247629135")).toBe(8);
    expect(idNrGueltig("86095742718")).toBe(false);
    expect(idNrGueltig("12345678901")).toBe(false);
  });
  it("im Umrechner erkannt, USt-IdNr ebenfalls", () => {
    expect(generate({ nummer: "86 095 742 719", land: "BY" })).toContain("DEINE STEUER-ID");
    expect(generate({ nummer: "DE123456789" })).toContain("KEINE STEUERNUMMER");
  });
});

describe("Finanzamtsliste", () => {
  it("vollständig und ohne Überschneidung", () => {
    expect(FINANZAEMTER.size).toBe(561);
    expect(TEST_FINANZAEMTER.size).toBe(186);
    for (const t of TEST_FINANZAEMTER) expect(FINANZAEMTER.has(t)).toBe(false);
    expect(FINANZAEMTER.get("5133")).toBe("Düsseldorf-Mitte");
    expect(FINANZAEMTER.get("5214")).toContain("bis 29.01.2027: Köln-Altstadt");
  });
});

describe("Ausgabe", () => {
  it("die gesuchte Schreibweise steht in der zweiten Zeile", () => {
    expect(generate({ nummer: "93/815/08150", land: "HH" }).split("\n")[1]).toBe("2293081508150");
    expect(generate({ nummer: "5400081508159" }).split("\n")[1]).toBe("400/8150/8159");
  });
  it("Tippfehler: Prüfziffer passt nicht, nichts abschicken", () => {
    const t = generate({ nummer: "93/815/08151", land: "HH" });
    expect(t).toContain("Prüfziffer 1 passt nicht");
    expect(t).toContain("noch nichts ab");
    expect(t).not.toContain("richtig aufgebaut");
    expect(t.split("\n")[0]).toContain("VORSICHT");
  });
  it("nie undefined oder NaN", () => {
    for (const nummer of ["", "1", "1234567", "93/815/08150", "99999999999", "0000000000000", "123456789012", "DE1", "abc"])
      for (const land of ["", ...LAND_CODES]) expect(generate({ nummer, land })).not.toMatch(/undefined|NaN|null/);
  });
  it("Feldprüfung", () => {
    const pr = C.steps[0].fields[0].pruefe!;
    for (const ok of ["93/815/08150", "2293081508150", "DE123456789", "815/08152"]) expect(pr(ok, {})).toBeNull();
    for (const f of ["abc", "123", "2379468000600010009"]) expect(pr(f, {})).not.toBeNull();
    const land = C.steps[0].fields[1].condition!;
    expect(land({})).toBe(true);
    expect(land({ nummer: "2293081508150" })).toBe(false);
  });
});

describe("Seite und SEO", () => {
  it("registriert, ohne E-Mail-Tor", () => {
    expect(FREE_TOOL_BY_SLUG["steuernummer-umrechner"]).toBe(C);
    expect(C.gated).toBe(false);
  });
  it("Title 30–60, H1 mit Keyword, Description 120–160", () => {
    expect(C.seo.title.length).toBeGreaterThanOrEqual(30);
    expect(C.seo.title.length).toBeLessThanOrEqual(60);
    expect(C.seo.title).toContain("Steuernummer-Umrechner");
    expect(C.heroTitle).toContain("Steuernummer-Umrechner");
    expect(C.seo.description.length).toBeGreaterThanOrEqual(120);
    expect(C.seo.description.length).toBeLessThanOrEqual(160);
  });
  it("800 bis 1.500 Wörter, ≥ 5 FAQ, Quellen eindeutig und https", () => {
    const worte = (C.seoSections ?? []).flatMap((x) => x.body).join(" ").split(/\s+/).length;
    expect(worte).toBeGreaterThanOrEqual(800);
    expect(worte).toBeLessThanOrEqual(1500);
    expect(C.seo.faqs.length).toBeGreaterThanOrEqual(5);
    const urls = (C.quellen ?? []).map((q) => q.url);
    for (const u of urls) expect(u.startsWith("https://")).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("Tabelle aus derselben Logik wie Tabelle 4-1", () => {
    for (const [i, c] of LAND_CODES.entries()) {
      const soll = AMTLICH.find((a) => a[1] === BEISPIELE[c])!;
      expect(LAENDER_TABELLE.zeilen[i]).toEqual([LAENDER[c].name, soll[2], soll[1]]);
    }
  });
  it("Linkziele stehen in der Sitemap, die Seite selbst auch", () => {
    const sitemap = readFileSync(resolve(__dirname, "../../public/sitemap.xml"), "utf8");
    for (const l of C.links ?? []) expect(sitemap).toContain(`https://gruenderx.de${l.to}<`);
    expect(sitemap).toContain("https://gruenderx.de/steuernummer-umrechner<");
  });
  it("keine Versprechen", () => {
    const alles = JSON.stringify(C).toLowerCase();
    for (const tabu of ["abmahnsicher", "rechtssicher", "garantiert", "cockpit"]) expect(alles).not.toContain(tabu);
  });
});
