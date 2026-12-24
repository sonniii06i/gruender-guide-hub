// Steuernummer umrechnen und prüfen (Gratis-Tool /steuernummer-umrechner, Stand 24.12.2026).
// Quelle: Bayerisches Landesamt für Steuern (ELSTER), „Prüfung der Steuer- und Steueridentifikationsnummer“,
// Stand 16.11.2026, gelesen am 24.12.2026:
// - Kap. 3/4: ELSTER-Steuernummerformat FFFF0BBBUUUUP (NRW FFFF0BBBBUUUP), Tabelle 4-1 mit den Bescheidformaten;
//   Hessen lässt die führende 0 oft weg, Bayern teils die drei Stellen des Finanzamts; Rheinland-Pfalz trennte die
//   Prüfziffer früher mit einem Schrägstrich ab.
// - Kap. 5: 13 Ziffern, 5. Stelle 0, Finanzamt in der Liste; Bezirk nie 000/998/999 (NRW 0000/0998/0999), in BY, BB,
//   MV, SL, SN, ST, TH nie unter 100; NRW: Unterscheidungsnummer samt Prüfziffer größer als 0009.
// - Kap. 6/7: drei Prüfziffernverfahren, Berlin-A und Berlin-B; zweistellige Prüfziffern werden nicht vergeben.
// - Kap. 9: Steueridentifikationsnummer (IdNr).
// Finanzamtsnamen: lib/finanzaemter.ts. Ob eine Nummer vergeben ist, weiß nur das Finanzamt.
import { FINANZAEMTER, TEST_FINANZAEMTER } from "./finanzaemter";

export const STNR_STAND = "24.12.2026";

export type LandCode =
  | "BW" | "BY" | "BE" | "BB" | "HB" | "HH" | "HE" | "MV" | "NI" | "NW" | "RP" | "SL" | "SN" | "ST" | "SH" | "TH";

type Verfahren = "elf" | "elfNrw" | "mod" | "zwei" | "berlin";

export interface Land {
  name: string;
  /** Stellen, die auf dem Bescheid fehlen (Anfang der Bundesfinanzamtsnummer). */
  kopf: string;
  /** Stellen des Finanzamts auf dem Bescheid (ohne Hessens führende 0). */
  fa: number;
  /** Aufbau auf dem Bescheid laut Tabelle 4-1. */
  muster: string;
  verfahren: Verfahren;
  faktoren: number[];
}

const F_BAYERN = [0, 5, 4, 3, 0, 2, 7, 6, 5, 4, 3, 2];
const F_HANSE = [0, 0, 4, 3, 0, 2, 7, 6, 5, 4, 3, 2];
const F_BERLIN_A = [0, 0, 0, 0, 0, 7, 6, 5, 8, 4, 3, 2];
const F_BERLIN_B = [0, 0, 2, 9, 0, 8, 7, 6, 5, 4, 3, 2];
const F_NRW = [0, 3, 2, 1, 0, 7, 6, 5, 4, 3, 2, 1];
const F_RLP = [0, 0, 1, 2, 0, 1, 2, 1, 2, 1, 2, 1];
const F_ZWEI = [0, 0, 512, 256, 0, 128, 64, 32, 16, 8, 4, 2];
const SUMMAND_ZWEI = [0, 0, 9, 8, 0, 7, 6, 5, 4, 3, 2, 1];

const L = (name: string, kopf: string, fa: number, muster: string, verfahren: Verfahren, faktoren: number[]): Land =>
  ({ name, kopf, fa, muster, verfahren, faktoren });

export const LAENDER: Record<LandCode, Land> = {
  BW: L("Baden-Württemberg", "28", 2, "FFBBB/UUUUP", "zwei", F_ZWEI),
  BY: L("Bayern", "9", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  BE: L("Berlin", "11", 2, "FF/BBB/UUUUP", "berlin", F_BERLIN_B),
  BB: L("Brandenburg", "3", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  HB: L("Bremen", "24", 2, "FF BBB UUUUP", "elf", F_HANSE),
  HH: L("Hamburg", "22", 2, "FF/BBB/UUUUP", "elf", F_HANSE),
  HE: L("Hessen", "26", 2, "0FF BBB UUUUP", "zwei", F_ZWEI),
  MV: L("Mecklenburg-Vorpommern", "4", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  NI: L("Niedersachsen", "23", 2, "FF/BBB/UUUUP", "elf", F_BERLIN_B),
  NW: L("Nordrhein-Westfalen", "5", 3, "FFF/BBBB/UUUP", "elfNrw", F_NRW),
  RP: L("Rheinland-Pfalz", "27", 2, "FF/BBB/UUUUP", "mod", F_RLP),
  SL: L("Saarland", "1", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  SN: L("Sachsen", "3", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  ST: L("Sachsen-Anhalt", "3", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
  SH: L("Schleswig-Holstein", "21", 2, "FF/BBB/UUUUP", "zwei", F_ZWEI),
  TH: L("Thüringen", "4", 3, "FFF/BBB/UUUUP", "elf", F_BAYERN),
};
export const LAND_CODES = Object.keys(LAENDER) as LandCode[];

const BEZIRK_AB_100: LandCode[] = ["BY", "BB", "MV", "SL", "SN", "ST", "TH"];

/** Bundesland aus den ersten beiden Stellen der Bundesfinanzamtsnummer. */
export function landVon(faNr: string): LandCode | null {
  if (faNr[0] === "9") return "BY";
  if (faNr[0] === "5") return "NW";
  const m: Record<string, LandCode> = {
    "10": "SL", "11": "BE", "21": "SH", "22": "HH", "23": "NI", "24": "HB", "26": "HE", "27": "RP", "28": "BW",
    "30": "BB", "31": "ST", "32": "SN", "40": "MV", "41": "TH",
  };
  return m[faNr.slice(0, 2)] ?? null;
}

/** Berlin-A oder Berlin-B nach Finanzamt und Bezirk (Kap. 7.2). */
export function berlinVerfahren(faNr: string, bezirk: number): "A" | "B" {
  const n = Number(faNr);
  const in201bis = (bis: number) => bezirk >= 201 && bezirk <= bis;
  if ([1127, 1129, 1130].includes(n)) return "A";
  if ([1113, 1114, 1117, 1120, 1121, 1123, 1124, 1125].includes(n)) return in201bis(693) ? "B" : "A";
  if (n === 1116) return (bezirk >= 1 && bezirk <= 29) || in201bis(693) || (bezirk >= 875 && bezirk <= 899) ? "B" : "A";
  if (n === 1119) return in201bis(639) || bezirk === 680 || bezirk === 684 ? "B" : "A";
  return "B";
}

const quersumme = (n: number): number => (n < 10 ? n : quersumme(String(n).split("").reduce((a, c) => a + Number(c), 0)));

/** Prüfziffer zu den ersten zwölf Stellen des ELSTER-Formats; null = zweistellig, wird nicht vergeben. */
export function pruefziffer(zwoelf: string): number | null {
  const code = landVon(zwoelf);
  if (!code || !/^\d{12}/.test(zwoelf)) return null;
  const { verfahren, faktoren } = LAENDER[code];
  const z = zwoelf.slice(0, 12).split("").map(Number);
  if (verfahren === "mod") {
    const summe = z.reduce((a, d, i) => {
      const p = d * faktoren[i];
      return a + (p > 9 ? (p % 10) + 1 : p);
    }, 0);
    return (10 - (summe % 10)) % 10;
  }
  if (verfahren === "zwei") {
    const summe = z.reduce((a, d, i) => a + quersumme(((d + SUMMAND_ZWEI[i]) % 10) * faktoren[i]), 0);
    return (10 - (summe % 10)) % 10;
  }
  const f = verfahren === "berlin" && berlinVerfahren(zwoelf.slice(0, 4), Number(zwoelf.slice(5, 8))) === "A" ? F_BERLIN_A : faktoren;
  const rest = z.reduce((a, d, i) => a + d * f[i], 0) % 11;
  const p = verfahren === "elfNrw" ? rest : (11 - rest) % 11;
  return p === 10 ? null : p;
}

/** Schreibweise auf dem Bescheid aus den 13 Stellen (Tabelle 4-1). */
export function bescheidFormat(dreizehn: string): string | null {
  const code = landVon(dreizehn);
  if (!code) return null;
  const land = LAENDER[code];
  const fa = dreizehn.slice(4 - land.fa, 4);
  const rest = dreizehn.slice(5);
  if (code === "NW") return `${fa}/${rest.slice(0, 4)}/${rest.slice(4)}`;
  const [b, u] = [rest.slice(0, 3), rest.slice(3)];
  if (code === "BW") return `${fa}${b}/${u}`;
  if (code === "HB") return `${fa} ${b} ${u}`;
  if (code === "HE") return `0${fa} ${b} ${u}`;
  return `${fa}/${b}/${u}`;
}

export interface Pruefung {
  dreizehn: string;
  land: LandCode | null;
  finanzamt: string | null;
  testFinanzamt: boolean;
  /** Grund je verletzter Formalregel; leer = Format in Ordnung. */
  fehler: string[];
  pruefzifferOk: boolean;
  /** Finanzamt bekannt (oder Testfinanzamt), Formalregeln und Prüfziffer passen. */
  ok: boolean;
}

/** Formale Prüfung und Prüfziffer einer 13-stelligen Nummer (Kap. 5 bis 7). */
export function pruefe13(dreizehn: string): Pruefung {
  const land = landVon(dreizehn);
  const faNr = dreizehn.slice(0, 4);
  const finanzamt = FINANZAEMTER.get(faNr) ?? null;
  const testFinanzamt = TEST_FINANZAEMTER.has(faNr);
  const fehler: string[] = [];
  if (dreizehn[4] !== "0") fehler.push("Die fünfte Stelle muss eine 0 sein.");
  if (!land) fehler.push(`Mit ${dreizehn.slice(0, 2)} beginnt keine Finanzamtsnummer eines Bundeslands.`);
  else if (!finanzamt && !testFinanzamt) fehler.push(`Die Finanzamtsnummer ${faNr} steht nicht in der Finanzamtsliste von ELSTER.`);
  if (land) {
    const nrw = land === "NW";
    const bezirk = dreizehn.slice(5, nrw ? 9 : 8);
    const n = Number(bezirk);
    if ([0, 998, 999].includes(n)) fehler.push(`Die Bezirksnummer ${bezirk} wird nicht vergeben.`);
    else if (BEZIRK_AB_100.includes(land) && n < 100) fehler.push(`Die Bezirksnummer ${bezirk} gibt es in ${LAENDER[land].name} nicht, dort beginnt sie bei 100.`);
    if (nrw && Number(dreizehn.slice(9)) <= 9) fehler.push("Die letzten vier Stellen müssen in Nordrhein-Westfalen größer als 0009 sein.");
  }
  const pruefzifferOk = land !== null && pruefziffer(dreizehn) === Number(dreizehn[12]);
  return { dreizehn, land, finanzamt, testFinanzamt, fehler, pruefzifferOk, ok: fehler.length === 0 && pruefzifferOk };
}

/**
 * Bescheidnummer → 13 Stellen. Führende Nullen innerhalb eines Blocks werden ergänzt, wenn die Nummer mit
 * Trennzeichen in drei Blöcken geschrieben ist. Rückgabe: 13 Stellen oder Fehlertext.
 */
export function nach13(eingabe: string, code: LandCode): { dreizehn: string } | { fehler: string } {
  const land = LAENDER[code];
  const nrw = code === "NW";
  const bLen = nrw ? 4 : 3;
  const uLen = nrw ? 4 : 5;
  const bloecke = eingabe.trim().split(/[^\d]+/).filter(Boolean);
  // alte Schreibweise Rheinland-Pfalz: 99/815/0815/2
  if (bloecke.length === 4 && bloecke[3].length === 1) bloecke.splice(2, 2, bloecke[2].padStart(uLen - 1, "0") + bloecke[3]);
  let z = bloecke.join("");
  if (bloecke.length === 3) {
    const fa = code === "HE" ? bloecke[0].replace(/^0(?=\d\d$)/, "") : bloecke[0];
    if (fa.length <= land.fa && bloecke[1].length <= bLen && bloecke[2].length <= uLen)
      z = fa.padStart(land.fa, "0") + bloecke[1].padStart(bLen, "0") + bloecke[2].padStart(uLen, "0");
  } else if (code === "HE" && z.length === 11 && z[0] === "0") z = z.slice(1);
  const soll = land.fa + bLen + uLen;
  if (z.length !== soll) {
    if (code === "BY" && z.length === 8)
      return { fehler: "In Bayern drucken manche Finanzämter ihre drei Stellen nicht mit auf den Bescheid. Setz die dreistellige Nummer deines Finanzamts davor, zum Beispiel 198/815/08152 statt 815/08152." };
    return { fehler: `Eine Steuernummer aus ${land.name} hat auf dem Bescheid ${code === "HE" ? "11 Ziffern (oder 10 ohne die führende 0)" : `${soll} Ziffern`} im Aufbau ${land.muster}. Deine Eingabe hat ${z.length}.` };
  }
  return { dreizehn: `${land.kopf}${z.slice(0, land.fa)}0${z.slice(land.fa)}` };
}

/** Steueridentifikationsnummer: 11 Ziffern, keine 0 vorn, genau eine Ziffer doppelt oder dreifach, Prüfziffer (Kap. 9). */
export function idNrGueltig(eingabe: string): boolean {
  const z = eingabe.replace(/\s/g, "");
  if (!/^[1-9]\d{10}$/.test(z)) return false;
  const zaehler = new Array(10).fill(0);
  for (const c of z.slice(0, 10)) zaehler[Number(c)]++;
  const mehrfach = zaehler.filter((n) => n > 1);
  if (mehrfach.length !== 1 || mehrfach[0] > 3) return false;
  return idNrPruefziffer(z) === Number(z[10]);
}

export function idNrPruefziffer(z: string): number {
  let produkt = 10;
  for (const c of z.slice(0, 10)) {
    const summe = (Number(c) + produkt) % 10 || 10;
    produkt = (2 * summe) % 11;
  }
  return (11 - produkt) % 10;
}

/** Bundesländer, zu denen eine Bescheidnummer vollständig passt (Finanzamt, Format, Prüfziffer). */
export function passendeLaender(eingabe: string): LandCode[] {
  return LAND_CODES.filter((c) => {
    const r = nach13(eingabe, c);
    if (!("dreizehn" in r)) return false;
    const p = pruefe13(r.dreizehn);
    return p.land === c && p.ok && !p.testFinanzamt;
  });
}

export type Art = "zuBund" | "zuBescheid" | "ustId" | "idNr" | "fehler";
export interface Ergebnis {
  art: Art;
  fehler?: string;
  pruefung?: Pruefung;
  bescheid?: string | null;
  laender?: LandCode[];
}

export const ziffern = (v: string) => v.replace(/\D/g, "");
/** 13 Stellen oder 12 (ohne die eingeschobene 0): Das Bundesland steckt dann in der Nummer. */
export const istBundformat = (v: string) => [12, 13].includes(ziffern(v).length);

export function werteAus(eingabe: string, land?: LandCode): Ergebnis {
  const roh = eingabe.trim();
  if (/^DE[\s\d-]+$/i.test(roh)) return { art: "ustId" };
  const z = ziffern(roh);
  if (istBundformat(roh)) {
    const dreizehn = z.length === 12 ? `${z.slice(0, 4)}0${z.slice(4)}` : z;
    return { art: "zuBescheid", pruefung: pruefe13(dreizehn), bescheid: bescheidFormat(dreizehn) };
  }
  if (!land) return { art: idNrGueltig(z) ? "idNr" : "fehler", fehler: "Bitte wähle das Bundesland deines Finanzamts." };
  const r = nach13(roh, land);
  const laender = passendeLaender(roh);
  if (!("dreizehn" in r)) return { art: idNrGueltig(z) ? "idNr" : "fehler", fehler: r.fehler, laender };
  const p = pruefe13(r.dreizehn);
  // Brandenburg, Sachsen, Sachsen-Anhalt (3…) und Mecklenburg-Vorpommern, Thüringen (4…) teilen sich die erste Stelle.
  if (p.land !== land) {
    p.fehler.unshift(`Die ersten drei Stellen gehören nicht zu einem Finanzamt in ${LAENDER[land].name}.`);
    p.ok = false;
  }
  if (!p.ok && !/\D/.test(roh.replace(/\s/g, "")) && idNrGueltig(z)) return { art: "idNr" };
  return { art: "zuBund", pruefung: p, bescheid: p.land ? bescheidFormat(p.dreizehn) : null, laender: laender.filter((c) => c !== land) };
}
