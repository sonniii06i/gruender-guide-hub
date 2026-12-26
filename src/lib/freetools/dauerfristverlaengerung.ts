import { CalendarClock } from "@/components/icons/gx";
import { type ToolConfig, type ToolData, s, DISCLAIMER } from "./types";
import {
  DFV_JAHR,
  DFV_STAND,
  MONAT_GRENZE,
  type Fristen,
  bemessung,
  fristen,
  jahressumme,
  monateAb,
  rhythmusAusSteuer,
  sondervorauszahlung,
  sondervorauszahlungGruender,
  faelligkeit,
} from "@/lib/dauerfristRechner";
import { MONATE, datumDe, wochentag } from "@/lib/steuertermine";

// Dauerfristverlängerung 2027 (Gratis-Tool, 17.12.2026): Sondervorauszahlung nach §§ 46–48 UStDV ausrechnen und die
// Fristen 2027 nennen. Rechenlogik und Quellen: lib/dauerfristRechner.ts. Abgrenzung: Den Vordruck USt 1 A erklärt
// /tools/ust-voranmeldung, alle Jahrestermine stehen auf /steuertermine-2027.

const J = DFV_JAHR;
const V = J - 1;

export const Q = {
  ustdv46: "https://www.gesetze-im-internet.de/ustdv_1980/__46.html",
  ustdv47: "https://www.gesetze-im-internet.de/ustdv_1980/__47.html",
  ustdv48: "https://www.gesetze-im-internet.de/ustdv_1980/__48.html",
  ustg18: "https://www.gesetze-im-internet.de/ustg_1980/__18.html",
  ustg18a: "https://www.gesetze-im-internet.de/ustg_1980/__18a.html",
  ustg18j: "https://www.gesetze-im-internet.de/ustg_1980/__18j.html",
  ao108: "https://www.gesetze-im-internet.de/ao_1977/__108.html",
  ao240: "https://www.gesetze-im-internet.de/ao_1977/__240.html",
  bmfVordrucke: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/2026-12-22-vordruckmuster-USt-voranmeldung-2027.html",
  elster: "https://www.elster.de/eportal/formulare-leistungen/alleformulare/ustsveru",
};

/** Betrag mit Cent, deutsche Schreibweise. */
export const eur = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
const tag = (iso: string) => `${wochentag(iso)} ${datumDe(iso)}`;

/** Betrag mit Vorzeichen: „-3.200“, „39.000,00“. */
export function betragMitVorzeichen(v: string): number {
  let t = v.replace(/[€\s]/g, "").replace(/^[−–]/, "-");
  const neg = t.startsWith("-");
  t = t.replace(/^[-+]/, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = parseFloat(t);
  return isFinite(n) ? (neg ? -n : n) : 0;
}

export function betragFehler(v: string, mitMinus = false): string | null {
  const t = v.replace(/[€\s]/g, "").replace(/^[−–]/, "-");
  const rumpf = mitMinus ? t.replace(/^-/, "") : t;
  return /^\d{1,3}(\.\d{3})+(,\d{1,2})?$|^\d+([.,]\d{1,2})?$/.test(rumpf)
    ? null
    : mitMinus
      ? "Bitte einen Betrag eingeben, zum Beispiel 14.300 oder -2.100 für eine Erstattung."
      : "Bitte einen Betrag ab 0 eingeben, zum Beispiel 1.300.";
}

// ---------- Angaben ----------

export type Start = "vorher" | "vorjahr" | "jahr";
export type Eingabe = {
  start: Start;
  rhythmusWahl: "monat" | "quartal" | "weissnicht" | "ku";
  hatDfv: boolean;
  summe: number;
  svzAlt: number;
  startMonat: number;
  erwartet: number;
};

export function eingabe(d: ToolData): Eingabe {
  const start = s(d, "start", "vorher") as Start;
  return {
    start,
    rhythmusWahl: (start === "vorher" ? s(d, "rhythmus", "weissnicht") : "monat") as Eingabe["rhythmusWahl"],
    hatDfv: start !== "jahr" && s(d, "hatDfv") === "ja",
    summe: start === "jahr" ? 0 : betragMitVorzeichen(s(d, "summe")),
    svzAlt: start !== "jahr" && s(d, "hatDfv") === "ja" ? Math.max(0, betragMitVorzeichen(s(d, "svzAlt"))) : 0,
    startMonat: start === "vorjahr" ? Number(s(d, "startVorjahr", "1")) : start === "jahr" ? Number(s(d, "startJahr", "1")) : 1,
    erwartet: start === "jahr" ? Math.max(0, betragMitVorzeichen(s(d, "erwartet"))) : 0,
  };
}

export type Ergebnis =
  | { art: "ku" }
  | { art: "befreit"; steuer: number }
  | { art: "quartal"; f: Fristen; geschaetzt: boolean }
  | { art: "monat"; f: Fristen; svz: number; grundlage: number; jahressumme?: number; monate?: number; geschaetzt: boolean };

export function rechne(e: Eingabe): Ergebnis {
  if (e.rhythmusWahl === "ku") return { art: "ku" };
  if (e.start === "jahr") {
    return {
      art: "monat",
      f: fristen("monat", e.startMonat),
      svz: sondervorauszahlungGruender(e.erwartet, e.startMonat),
      grundlage: e.erwartet,
      monate: monateAb(e.startMonat),
      geschaetzt: false,
    };
  }
  const grundlage = bemessung(e.summe, e.svzAlt);
  let rhythmus: "monat" | "quartal" = e.start === "vorjahr" ? "monat" : e.rhythmusWahl === "quartal" ? "quartal" : "monat";
  let geschaetzt = false;
  if (e.start === "vorher" && e.rhythmusWahl === "weissnicht") {
    geschaetzt = true;
    const r = rhythmusAusSteuer(grundlage);
    if (r === "befreit-moeglich") return { art: "befreit", steuer: grundlage };
    rhythmus = r;
  }
  if (rhythmus === "quartal") return { art: "quartal", f: fristen("quartal"), geschaetzt };
  if (e.start === "vorjahr" && e.startMonat > 1) {
    const monate = monateAb(e.startMonat);
    const js = jahressumme(grundlage, monate);
    return { art: "monat", f: fristen("monat"), svz: sondervorauszahlung(js), grundlage, jahressumme: js, monate, geschaetzt };
  }
  return { art: "monat", f: fristen("monat"), svz: sondervorauszahlung(grundlage), grundlage, geschaetzt };
}

export function ergebnisZeile(d: ToolData): string {
  const r = rechne(eingabe(d));
  switch (r.art) {
    case "ku":
      return "Als Kleinunternehmer brauchst du in der Regel keine Dauerfristverlängerung.";
    case "befreit":
      return `Deine Steuer ${V} liegt bei höchstens 2.000 €: Das Finanzamt kann dich ganz von den Voranmeldungen befreien.`;
    case "quartal":
      return `Vierteljahreszahler: Antrag bis ${tag(r.f.antragBis)}, keine Sondervorauszahlung.`;
    case "monat":
      return `Sondervorauszahlung ${J}: ${eur(r.svz)}, anmelden und zahlen bis ${tag(r.f.antragBis)}.`;
  }
}

export function generate(d: ToolData): string {
  const e = eingabe(d);
  const r = rechne(e);
  const L: string[] = [];
  L.push(`DAUERFRISTVERLÄNGERUNG ${J}: DEIN ERGEBNIS`);
  L.push(`Erstellt mit dem kostenlosen Rechner von GründerX (gruenderx.de/dauerfristverlaengerung), Rechtsstand ${DFV_STAND}`);
  L.push("");
  L.push(ergebnisZeile(d));
  L.push("");

  if (r.art === "ku") {
    L.push("Kleinunternehmer geben grundsätzlich keine Umsatzsteuer-Voranmeldung ab, also gibt es auch nichts zu verlängern.");
    L.push("Ausnahme: Rechnungen ausländischer Anbieter ohne Umsatzsteuer (Reverse Charge). Dafür gibst du für den jeweiligen Monat eine Voranmeldung ab (§ 18 Abs. 4a UStG).");
    L.push(`Ob du ${J} noch Kleinunternehmer bist, prüft der Kleinunternehmer-Rechner (gruenderx.de/kleinunternehmer-rechner).`);
  } else if (r.art === "befreit") {
    L.push(`Grundlage: ${eur(r.steuer)} aus deinen Voranmeldungen ${V}. Bis 2.000 € kann das Finanzamt dich von den Voranmeldungen befreien (§ 18 Abs. 2 Satz 3 UStG). Dann gibst du nur die Jahreserklärung ab.`);
    L.push("Ob du befreit bist, steht im Schreiben deines Finanzamts. Bekommst du keins, gibst du weiter vierteljährlich ab. Eine Dauerfristverlängerung kannst du dann trotzdem beantragen, ohne Sondervorauszahlung.");
  } else if (r.art === "quartal") {
    if (r.geschaetzt) L.push(`Mit ${eur(bemessung(e.summe, e.svzAlt))} Umsatzsteuer ${V} liegst du nicht über ${MONAT_GRENZE.toLocaleString("de-DE")} €. Damit gibst du ${J} vierteljährlich ab (§ 18 Abs. 2 UStG).`);
    L.push("DEINE FRISTEN");
    if (e.hatDfv) {
      L.push(`- Nichts zu tun: Deine Verlängerung gilt weiter, bis du sie zurücknimmst oder das Finanzamt sie widerruft (§ 46 UStDV). Ein neuer Antrag ist nicht nötig.`);
      L.push(`- Voranmeldung IV. Quartal ${V}: fällig am ${tag(faelligkeit(V, 12, true))}.`);
      L.push(`- Voranmeldung I. Quartal ${J}: fällig am ${tag(r.f.ersteMitDfv)}.`);
    } else {
      L.push(`- Antrag für das I. Quartal ${J}: spätestens ${tag(r.f.antragBis)} in ELSTER. Die Voranmeldung ist dann erst am ${tag(r.f.ersteMitDfv)} fällig.`);
      L.push(`- Willst du schon das IV. Quartal ${V} verschieben: Antrag bis ${tag(faelligkeit(V, 12, false))}, die Voranmeldung ist dann am ${tag(faelligkeit(V, 12, true))} fällig.`);
      L.push("- Eine Sondervorauszahlung zahlst du als Vierteljahreszahler nicht. Der Antrag gilt dauerhaft und wird nicht jährlich wiederholt.");
    }
  } else {
    L.push("DIE RECHNUNG");
    if (e.start === "jahr") {
      L.push(`Du startest im ${MONATE[e.startMonat - 1]} ${J} und gibst deshalb monatlich ab (§ 18 Abs. 2 Satz 4 UStG).`);
      L.push(`Erwartete Vorauszahlungen ${J}: ${eur(r.grundlage)} in ${r.monate} Monaten.`);
      L.push(`Sondervorauszahlung = durchschnittliche Vorauszahlung eines Monats: ${eur(r.grundlage)} ÷ ${r.monate} = ${eur(r.svz)}`);
      L.push("Leg dem Antrag ein kurzes Blatt bei, wie du die Zahl geschätzt hast (Anleitung USt 5 E). Das Finanzamt kann den Betrag anders festsetzen (§ 48 Abs. 3 UStDV).");
    } else {
      L.push(`Summe der Vorauszahlungen ${V} (Kennzahl 83): ${eur(e.summe)}`);
      if (e.svzAlt > 0) L.push(`+ im Dezember ${V} angerechnete Sondervorauszahlung (Kennzahl 39): ${eur(e.svzAlt)}`);
      L.push(`= Bemessungsgrundlage (Zeile 8 des Antrags): ${eur(r.grundlage)}`);
      if (r.jahressumme !== undefined)
        L.push(`Tätig seit ${MONATE[e.startMonat - 1]} ${V}, also ${r.monate} Monate. Auf ein Jahr umgerechnet (§ 47 Abs. 2 UStDV): ${eur(r.grundlage)} × 12 ÷ ${r.monate} = ${eur(r.jahressumme)}`);
      L.push(
        r.svz > 0
          ? `Davon ein Elftel = Sondervorauszahlung ${J} (Zeile 9, Kennzahl 38): ${eur(r.svz)}`
          : `Die Grundlage ist ein Überschuss zu deinen Gunsten. Die Sondervorauszahlung ist dann 0 € (Anleitung USt 5 E), den Antrag stellst du trotzdem.`,
      );
      if (r.geschaetzt) L.push(`Monatlich gibst du ab, weil deine Steuer ${V} über ${MONAT_GRENZE.toLocaleString("de-DE")} € liegt (§ 18 Abs. 2 Satz 2 UStG). Maßgeblich ist die Steuer laut Jahreserklärung; im Zweifel steht dein Rhythmus im Schreiben des Finanzamts.`);
      if (e.start === "vorjahr") L.push(`Monatlich gibst du ${J} ab, weil du ${V} gegründet hast (§ 18 Abs. 2 Satz 4 UStG; die Ausnahme in Satz 6 gilt nur bis ${V}).`);
    }
    L.push("Der Vordruck USt 1 H hat für Zeile 8 und 9 nur eine Euro-Spalte ohne Cent.");
    L.push("");
    L.push("DEINE FRISTEN");
    const was = e.hatDfv ? "Sondervorauszahlung anmelden und zahlen" : "Antrag stellen, Sondervorauszahlung anmelden und zahlen";
    L.push(`- ${was}: spätestens ${tag(r.f.antragBis)} (§ 48 UStDV).`);
    const ersterMonat = e.start === "jahr" ? MONATE[e.startMonat - 1] : "Januar";
    L.push(`- Voranmeldung ${ersterMonat} ${J}: mit Verlängerung fällig am ${tag(r.f.ersteMitDfv)} statt am ${tag(r.f.ersteOhneDfv)}.`);
    if (e.start !== "jahr")
      L.push(`- Voranmeldung Dezember ${V}: ${e.hatDfv ? `fällig am ${tag(faelligkeit(V, 12, true))} (deine Verlängerung aus ${V})` : `fällig am ${tag(faelligkeit(V, 12, false))}, ein Antrag für ${J} verschiebt sie nicht`}.`);
    L.push(`- Zurück bekommst du die Sondervorauszahlung mit der Voranmeldung Dezember ${J} (Kennzahl 39), fällig am ${tag(r.f.anrechnung!)}. Übersteigt sie die Dezember-Zahllast, wird der Rest verrechnet oder erstattet (§ 48 Abs. 4 UStDV).`);
    L.push(`- Für ${J + 1} meldest du bis zum 10. Februar ${J + 1} eine neue Sondervorauszahlung an, den Antrag selbst wiederholst du nicht.`);
  }
  L.push("");
  if (r.art === "monat" || r.art === "quartal") {
    L.push("SO GEHT ES IN ELSTER");
    L.push(`1. In Mein ELSTER unter „Formulare & Leistungen“ das Formular „Dauerfristverlängerung/Sondervorauszahlung (monatlich)“ bzw. den Antrag für Vierteljahreszahler wählen und das Kalenderjahr ${J} einstellen.`);
    L.push(`2. ${r.art === "monat" ? `Bemessungsgrundlage und Sondervorauszahlung eintragen, ${e.start === "jahr" ? "Erläuterung zur Schätzung beifügen, " : ""}authentifiziert senden.` : "Antrag ohne Sondervorauszahlung authentifiziert senden."}`);
    L.push(`3. ${r.art === "monat" ? "Betrag am selben Tag zahlen oder per SEPA-Mandat abbuchen lassen." : "Einen Bescheid bekommst du nicht: Die Verlängerung gilt, solange das Finanzamt nicht ablehnt."}`);
    L.push(`Am ${DFV_STAND} bot ELSTER als neuestes Kalenderjahr ${V} an. Das Formular für ${J} erscheint dort erst, wenn die Finanzverwaltung es freischaltet.`);
    L.push("");
  }
  L.push("WAS DIE VERLÄNGERUNG NICHT VERSCHIEBT");
  L.push("- Zusammenfassende Meldung: bis zum 25. nach Ablauf des Meldezeitraums (§ 18a UStG).");
  L.push("- OSS-Erklärung für EU-Privatkunden: innerhalb eines Monats nach Quartalsende (§ 18j Abs. 4 UStG).");
  L.push("- Lohnsteuer-Anmeldung und Einkommensteuer-Vorauszahlungen.");
  L.push("");
  L.push("Alle Steuertermine 2027 mit Erinnerung: Steuerkalender in GründerX (gruenderx.de/tools/steuerkalender).");
  L.push("");
  L.push(DISCLAIMER);
  return L.join("\n");
}

// ---------- Beispiele der Seite (aus derselben Logik) ----------

const BSP: { name: string; d: ToolData }[] = [
  { name: `Amtliches Beispiel: 39.000 € Kz 83 + 5.000 € Kz 39`, d: { start: "vorher", rhythmus: "monat", hatDfv: "ja", summe: "39.000", svzAlt: "5.000" } },
  { name: `Shop seit Jahren, 14.300 € Kz 83, erstmals Verlängerung`, d: { start: "vorher", rhythmus: "monat", hatDfv: "nein", summe: "14.300" } },
  { name: `Gegründet im Mai ${V}, 8.000 € Kz 83`, d: { start: "vorjahr", startVorjahr: "5", hatDfv: "nein", summe: "8.000" } },
  { name: `Gründung im April ${J}, 18.000 € erwartet`, d: { start: "jahr", startJahr: "4", erwartet: "18.000" } },
  { name: `Mehr Vorsteuer als Umsatzsteuer: −3.200 € Kz 83`, d: { start: "vorher", rhythmus: "monat", hatDfv: "nein", summe: "-3.200" } },
];
export const BEISPIEL_TABELLE = {
  kopf: ["Fall", "Grundlage", "Sondervorauszahlung " + J],
  zeilen: BSP.map(({ name, d }) => {
    const r = rechne(eingabe(d));
    if (r.art !== "monat") return [name, "–", "–"];
    const g = r.jahressumme ?? r.grundlage;
    const grundlage = r.jahressumme !== undefined ? `${eur(g)} (Jahressumme)` : eingabe(d).start === "jahr" ? `${eur(g)} in ${r.monate} Monaten` : eur(g);
    return [name, grundlage, eur(r.svz)];
  }),
};

const F = fristen("monat");
const FQ = fristen("quartal");
export const FRISTEN_TABELLE = {
  kopf: ["Fall", "Antrag bzw. Sondervorauszahlung bis", "Erste Voranmeldung mit Verlängerung"],
  zeilen: [
    [`Monatlich, ohne Verlängerung in ${V}`, tag(F.antragBis), `Januar ${J}: ${tag(F.ersteMitDfv)}`],
    [`Monatlich, Verlängerung läuft schon`, `${tag(F.antragBis)} (nur Sondervorauszahlung)`, `Januar ${J}: ${tag(F.ersteMitDfv)}`],
    [`Vierteljährlich, neuer Antrag`, tag(FQ.antragBis), `I. Quartal ${J}: ${tag(FQ.ersteMitDfv)}`],
    [`Vierteljährlich, Verlängerung läuft schon`, "nichts zu tun", `I. Quartal ${J}: ${tag(FQ.ersteMitDfv)}`],
    [`Gründung im Juli ${J}`, tag(fristen("monat", 7).antragBis), `Juli ${J}: ${tag(fristen("monat", 7).ersteMitDfv)}`],
  ],
};

const monatsOptionen = MONATE.map((m, i) => ({ value: String(i + 1), label: m }));

export const dauerfristverlaengerungConfig: ToolConfig = {
  slug: "dauerfristverlaengerung",
  shortTitle: "Dauerfristverlängerung-Rechner",
  documentName: `Dauerfristverlängerung ${J}`,
  icon: CalendarClock,
  accent: "from-emerald-900 to-emerald-700",
  badge: `Für ${J} · Stand ${DFV_STAND}`,
  heroTitle: `Dauerfristverlängerung ${J}: Sondervorauszahlung berechnen und Frist kennen`,
  heroSubtitle: `Trag die Kennzahl 83 aus deinen Voranmeldungen ${V} ein oder, wenn du ${J} gründest, deine erwartete Zahllast. Du bekommst die Sondervorauszahlung für Zeile 9 des Antrags und alle Fristen bis Februar ${J + 1}. Ohne Anmeldung, die Angaben bleiben in deinem Browser.`,
  gated: false,
  resultFilename: `dauerfristverlaengerung-${J}`,
  format: "rechner",
  steps: [
    {
      title: "Deine Lage",
      subtitle: "Seit wann du dabei bist und wie du abgibst",
      fields: [
        {
          name: "start",
          label: "Seit wann bist du selbstständig?",
          type: "select",
          required: true,
          options: [
            { value: "vorher", label: `${V - 1} oder früher` },
            { value: "vorjahr", label: `Seit ${V}` },
            { value: "jahr", label: `Ich gründe ${J}` },
          ],
        },
        {
          name: "rhythmus",
          label: `Wie gibst du ${J} Voranmeldungen ab?`,
          type: "radio",
          required: true,
          condition: (d) => s(d, "start", "vorher") === "vorher",
          options: [
            { value: "monat", label: "Monatlich" },
            { value: "quartal", label: "Vierteljährlich" },
            { value: "weissnicht", label: "Weiß ich nicht, rechne es aus meiner Zahllast aus" },
            { value: "ku", label: "Gar nicht, ich bin Kleinunternehmer" },
          ],
        },
        {
          name: "startVorjahr",
          label: `In welchem Monat ${V} hast du angefangen?`,
          type: "select",
          required: true,
          condition: (d) => s(d, "start") === "vorjahr",
          options: monatsOptionen,
          help: "Der angefangene Monat zählt voll (§ 47 Abs. 2 UStDV).",
        },
        {
          name: "startJahr",
          label: `In welchem Monat ${J} startest du?`,
          type: "select",
          required: true,
          condition: (d) => s(d, "start") === "jahr",
          options: monatsOptionen,
        },
        {
          name: "hatDfv",
          label: `Hattest du ${V} schon eine Dauerfristverlängerung?`,
          type: "radio",
          required: true,
          condition: (d) => s(d, "start", "vorher") !== "jahr" && s(d, "rhythmus") !== "ku",
          options: [
            { value: "ja", label: "Ja" },
            { value: "nein", label: "Nein oder weiß ich nicht" },
          ],
        },
      ],
    },
    {
      title: "Deine Zahlen",
      subtitle: "Aus deinen Voranmeldungen oder deiner Planung",
      fields: [
        {
          name: "summe",
          label: `Summe der Kennzahl 83 aus allen Voranmeldungen ${V}`,
          type: "text",
          required: true,
          placeholder: "z. B. 14.300",
          condition: (d) => s(d, "start", "vorher") !== "jahr" && s(d, "rhythmus") !== "ku",
          pruefe: (v) => betragFehler(v, true),
          help: "Kennzahl 83 ist die verbleibende Vorauszahlung jeder Voranmeldung. Monate mit Erstattung ziehst du ab; ist die Summe eine Erstattung, schreib ein Minus davor. Fehlt der Dezember noch, nimm deine Schätzung.",
        },
        {
          name: "svzAlt",
          label: `Sondervorauszahlung ${V}, abgezogen im Dezember (Kennzahl 39)`,
          type: "text",
          placeholder: "z. B. 1.200",
          condition: (d) => s(d, "start", "vorher") !== "jahr" && s(d, "hatDfv") === "ja" && s(d, "rhythmus") !== "ku",
          pruefe: (v) => betragFehler(v),
          help: "Nur Monatszahler. Diesen Betrag rechnest du wieder dazu, weil er die Kennzahl 83 im Dezember gemindert hat. Leer lassen, wenn du keine hattest.",
        },
        {
          name: "erwartet",
          label: `Erwartete Umsatzsteuer-Zahllast ${J} ab deinem Start`,
          type: "text",
          required: true,
          placeholder: "z. B. 18.000",
          condition: (d) => s(d, "start") === "jahr",
          pruefe: (v) => betragFehler(v),
          help: "Umsatzsteuer auf deine geplanten Umsätze minus Vorsteuer aus Einkäufen, für alle Monate bis Dezember zusammen. Eine grobe Schätzung reicht.",
        },
      ],
    },
  ],
  generate,
  kurzantwort: {
    titel: `Dauerfristverlängerung ${J}: die Antwort in Kürze`,
    text: [
      `Mit der Dauerfristverlängerung gibst du jede Umsatzsteuer-Voranmeldung einen Monat später ab und zahlst sie einen Monat später (§ 46 UStDV). Vierteljahreszahler beantragen sie einmal und zahlen nichts dafür. Monatszahler leisten jedes Jahr eine Sondervorauszahlung von einem Elftel der Vorauszahlungen des Vorjahres und melden sie bis zum ${datumDe(F.antragBis)} an (§§ 47, 48 UStDV). Zurück kommt sie mit der Voranmeldung für Dezember.`,
      `Neu für ${J}: Wer ${V} oder ${J} gründet, gibt wieder monatlich ab. Die Ausnahme in § 18 Abs. 2 Satz 6 UStG gilt nur für die Jahre 2021 bis 2026, eine Verlängerung steht bis heute nicht im Gesetz (abgerufen am ${DFV_STAND}). Für Gründer wird die Sondervorauszahlung damit wieder zum Thema.`,
    ],
    tabelle: FRISTEN_TABELLE,
    fussnote: `Fällt der 10. auf ein Wochenende oder einen bundesweiten Feiertag, verschiebt sich die Frist auf den nächsten Werktag (§ 108 Abs. 3 AO). Landesfeiertage sind in den Daten oben nicht berücksichtigt.`,
  },
  seoSections: [
    {
      heading: "So rechnet der Rechner die Sondervorauszahlung",
      body: [
        `Grundlage ist die Summe der Vorauszahlungen ${V}. Im Antrag heißt das „Summe der verbleibenden Umsatzsteuer-Vorauszahlungen zuzüglich der zu berücksichtigenden Sondervorauszahlung“. Du addierst also die Kennzahl 83 aller zwölf Voranmeldungen und rechnest die Sondervorauszahlung wieder dazu, die du im Dezember unter Kennzahl 39 abgezogen hast. Davon ein Elftel ist die Sondervorauszahlung ${J}.`,
        `Das Bundesfinanzministerium rechnet es in der Anleitung zum Vordruck so vor: Unternehmer A hat 39.000 € Vorauszahlungen angemeldet und im Dezember 5.000 € Sondervorauszahlung abgezogen. Die Grundlage sind 44.000 €, die neue Sondervorauszahlung 4.000 €. Wer die 5.000 € vergisst, meldet 3.545,45 € an und damit zu wenig. Das Finanzamt kann den Betrag dann selbst festsetzen (§ 48 Abs. 3 UStDV).`,
        `Hattest du im Vorjahr unterm Strich mehr Vorsteuer als Umsatzsteuer, ist die Grundlage ein Überschuss. Dann trägst du 0 € ein und bekommst die Verlängerung trotzdem.`,
      ],
      tabelle: BEISPIEL_TABELLE,
    },
    {
      heading: `Gegründet ${V} oder ${J}: Teiljahr und Schätzung`,
      body: [
        `Warst du ${V} nur einen Teil des Jahres tätig, rechnest du die Summe auf zwölf Monate hoch. Angefangene Monate zählen voll (§ 47 Abs. 2 UStDV). Wer am 20. Mai angefangen hat, war also acht Monate tätig. 8.000 € Vorauszahlungen werden zu 12.000 € im Jahr, die Sondervorauszahlung beträgt 1.090,91 €.`,
        `Startest du ${J}, gibt es kein Vorjahr. Grundlage sind die Vorauszahlungen, die du für ${J} erwartest (§ 47 Abs. 3 UStDV). Laut Anleitung des Ministeriums soll die Sondervorauszahlung dann der durchschnittlichen Vorauszahlung eines Monats entsprechen: Bei 18.000 € erwarteter Zahllast in neun Monaten ab April sind das 2.000 €. Dem Antrag legst du ein kurzes Blatt bei, wie du geschätzt hast. Den Antrag stellst du bis zur Frist deiner ersten Voranmeldung, bei Start im April also bis ${tag(fristen("monat", 4).antragBis)}.`,
        `Dass Gründer überhaupt wieder monatlich abgeben, liegt an § 18 Abs. 2 Satz 4 UStG: im Jahr der Gründung und im Jahr danach. Für 2021 bis 2026 war diese Pflicht ausgesetzt. Ab ${J} gilt sie wieder, für Gründungen aus ${V} und ${J}.`,
      ],
    },
    {
      heading: "Lohnt sich die Dauerfristverlängerung?",
      body: [
        `Für Vierteljahreszahler fast immer: ein Monat mehr Zeit, ohne Gegenleistung. Belege von Lieferanten und Plattformen kommen oft erst Wochen nach Quartalsende, mit der Verlängerung ist die Voranmeldung für das I. Quartal ${J} erst am ${tag(FQ.ersteMitDfv)} fällig statt am ${tag(FQ.ersteOhneDfv)}.`,
        `Für Monatszahler bringt sie vor allem Zeit, kaum Geld. Statt der Januar-Voranmeldung zahlst du im Februar die Sondervorauszahlung, die ungefähr so groß ist wie eine Monatszahlung. Danach zahlst du jeden Monat einen Monat später, und im Februar ${J + 1} wird die Sondervorauszahlung mit der Dezember-Zahllast verrechnet. Bei gleichbleibenden Umsätzen gleicht sich das über das Jahr aus. Wächst dein Geschäft, liegt die Sondervorauszahlung unter deinen aktuellen Monatszahlungen, und die Verlängerung bringt dir etwas Liquidität.`,
        `Ein Bescheid kommt nicht. Die Verlängerung gilt, sobald du den Antrag übermittelt hast und das Finanzamt nicht ablehnt. Ablehnen oder widerrufen darf es sie nur, wenn der Steueranspruch gefährdet erscheint (§ 46 UStDV).`,
      ],
    },
    {
      heading: "Antrag in ELSTER: Schritt für Schritt",
      body: [
        `Den Antrag übermittelst du elektronisch (§ 48 Abs. 1 UStDV). In Mein ELSTER heißt das Formular „Dauerfristverlängerung/Sondervorauszahlung (monatlich)“. Du wählst Kalenderjahr und Finanzamt, trägst in Zeile 8 die Bemessungsgrundlage und in Zeile 9 (Kennzahl 38) die Sondervorauszahlung ein und sendest den Antrag mit deinem Zertifikat. Gezahlt wird gleichzeitig, per Überweisung oder über ein SEPA-Mandat.`,
        `Am ${DFV_STAND} bot ELSTER für dieses Formular die Jahre 2022 bis ${V} an. Das Jahr ${J} fehlte dort noch. Die Vordrucke für ${J} hat das Bundesfinanzministerium am 22.12.${V} veröffentlicht, an der Berechnung ändert sich nichts. Wer noch kein ELSTER-Zertifikat hat, sollte jetzt eins beantragen: Der Aktivierungsbrief kommt per Post.`,
        `Läuft deine Verlängerung schon, stellst du keinen neuen Antrag. Monatszahler melden nur die neue Sondervorauszahlung an, bis zum ${datumDe(F.antragBis)}. Vierteljahreszahler tun gar nichts.`,
        `Zurücknehmen kannst du die Verlängerung jederzeit: Du erklärst dem Finanzamt, dass du sie nicht mehr in Anspruch nimmst (Anleitung USt 5 E). Eine schon gezahlte Sondervorauszahlung ziehst du dann in der letzten Voranmeldung ab, für die die Verlängerung noch gilt (§ 48 Abs. 4 UStDV).`,
      ],
    },
    {
      heading: "Was die Verlängerung nicht verschiebt",
      body: [
        `Sie gilt nur für die Voranmeldungen nach § 18 Abs. 1, 2 und 2a UStG. Die Zusammenfassende Meldung für Lieferungen an Firmen in anderen EU-Ländern bleibt am 25. nach Ablauf des Meldezeitraums fällig (§ 18a UStG). Die OSS-Erklärung für Verkäufe an Privatkunden in Frankreich, Italien, Spanien und den übrigen EU-Ländern gibst du innerhalb eines Monats nach Quartalsende ab (§ 18j Abs. 4 UStG). Auch die Lohnsteuer-Anmeldung und die Vorauszahlungen zur Einkommensteuer verschieben sich nicht.`,
        `Zahlst du zu spät, entsteht für jeden angefangenen Monat ein Säumniszuschlag von 1 % des auf 50 € abgerundeten Betrags. Bis zu drei Tage Verspätung bleiben ohne Zuschlag, außer bei Bar- oder Scheckzahlung (§ 240 Abs. 3 AO).`,
      ],
    },
    {
      heading: "Typische Fehler",
      body: [
        `1. Die Sondervorauszahlung des Vorjahres nicht dazurechnen. Die Kennzahl 83 vom Dezember ist um sie gemindert.`,
        `2. Den Antrag jedes Jahr neu stellen. Er gilt dauerhaft, jährlich kommt nur die Anmeldung der Sondervorauszahlung.`,
        `3. Als Vierteljahreszahler eine Sondervorauszahlung zahlen. Sie ist nur für Monatszahler vorgesehen.`,
        `4. Die Frist verpassen und aufgeben. Der Antrag geht auch mitten im Jahr und gilt dann ab der nächsten Voranmeldung, die noch nicht fällig ist. Eine Kürzung der Sondervorauszahlung bei späterem Antrag sieht § 47 UStDV nicht vor.`,
        `5. Als Gründer ${J} mit der alten Regel planen. Bis ${V} galt die geschätzte Zahllast, ab ${J} gibst du im Gründungs- und im Folgejahr monatlich ab.`,
      ],
    },
  ],
  links: [
    { to: "/tools/ust-voranmeldung", label: "USt-Voranmeldung in ELSTER: alle Kennzahlen erklärt" },
    { to: "/steuertermine-2027", label: "Steuertermine 2027: alle Fristen auf einen Blick" },
    { to: "/tools/steuerkalender", label: "Steuerkalender mit Erinnerung und Kalender-Abo" },
    { to: "/kleinunternehmer-rechner", label: "Kleinunternehmer-Rechner 2027: Brauchst du überhaupt Voranmeldungen?" },
    { to: "/elster-zertifikat-beantragen", label: "ELSTER-Zertifikat beantragen" },
    { to: "/tools/fse-wizard", label: "Fragebogen zur steuerlichen Erfassung ausfüllen" },
    { to: "/ratgeber/steuernummer-beantragen", label: "Steuernummer beantragen: Ablauf für Gründer" },
    { to: "/ust-id-beantragen", label: "USt-IdNr. beantragen" },
    { to: "/tools/ust-rechner", label: "Umsatzsteuer-Rechner: netto und brutto umrechnen" },
    { to: "/vorlagen/antrag-stundung-finanzamt", label: "Vorlage: Stundungsantrag ans Finanzamt" },
  ],
  quellen: [
    { label: "§ 46 UStDV – Fristverlängerung um einen Monat", url: Q.ustdv46 },
    { label: "§ 47 UStDV – Sondervorauszahlung: ein Elftel, Teiljahr, Gründung", url: Q.ustdv47 },
    { label: "§ 48 UStDV – Antrag, Frist, Anrechnung im letzten Voranmeldungszeitraum", url: Q.ustdv48 },
    { label: "§ 18 UStG – Voranmeldungszeitraum, 9.000-€-Grenze, Gründer (Satz 4 und 6)", url: Q.ustg18 },
    { label: "BMF: Vordruckmuster USt 1 H und Anleitung USt 5 E für 2027 (Schreiben vom 18.12.2026, GZ III C 3 - S 7344/00039/008/033, mit amtlichem Beispiel)", url: Q.bmfVordrucke },
    { label: "ELSTER: Formular Dauerfristverlängerung/Sondervorauszahlung (monatlich)", url: Q.elster },
    { label: "§ 18a UStG – Zusammenfassende Meldung", url: Q.ustg18a },
    { label: "§ 18j UStG – OSS-Erklärung", url: Q.ustg18j },
    { label: "§ 108 AO – Fristende am Wochenende oder Feiertag", url: Q.ao108 },
    { label: "§ 240 AO – Säumniszuschläge und Schonfrist", url: Q.ao240 },
  ],
  stand: DFV_STAND,
  seo: {
    title: `Dauerfristverlängerung ${J}: Sondervorauszahlung berechnen`,
    description: `Sondervorauszahlung ${J} in einer Minute berechnen, mit Kz 39 vom Vorjahr, Teiljahr und Gründung. Dazu alle Fristen bis 10.02.${J + 1}. Kostenlos, ohne Konto.`,
    keywords: `dauerfristverlängerung ${J}, sondervorauszahlung berechnen, sondervorauszahlung ${J}, dauerfristverlängerung rechner, dauerfristverlängerung beantragen, dauerfristverlängerung frist, ust 1 h, dauerfristverlängerung gründer`,
    faqs: [
      {
        q: `Bis wann muss ich die Dauerfristverlängerung ${J} beantragen?`,
        a: `Bis zu dem Tag, an dem die erste Voranmeldung fällig ist, für die sie gelten soll (§ 48 Abs. 1 UStDV). Für Monatszahler ist das der ${tag(F.antragBis)}, für Vierteljahreszahler der ${tag(FQ.antragBis)}, weil der 10. April ${J} ein Samstag ist. Gründer stellen den Antrag bis zur Frist ihrer ersten Voranmeldung.`,
      },
      {
        q: "Wie berechne ich die Sondervorauszahlung?",
        a: `Summe der Kennzahl 83 aller Voranmeldungen ${V} plus die im Dezember ${V} abgezogene Sondervorauszahlung (Kennzahl 39), davon ein Elftel (§ 47 Abs. 1 UStDV). Amtliches Beispiel: 39.000 € + 5.000 € = 44.000 €, Sondervorauszahlung 4.000 €. Ist die Summe ein Überschuss, beträgt sie 0 €.`,
      },
      {
        q: "Muss ich die Dauerfristverlängerung jedes Jahr neu beantragen?",
        a: "Nein. Sie gilt, bis du sie zurücknimmst oder das Finanzamt sie widerruft (§ 46 UStDV). Monatszahler melden aber jedes Jahr bis zum 10. Februar eine neue Sondervorauszahlung an und zahlen sie (§ 48 Abs. 2 UStDV).",
      },
      {
        q: "Zahlen Vierteljahreszahler eine Sondervorauszahlung?",
        a: "Nein. Die Sondervorauszahlung ist nur für Unternehmer vorgesehen, die monatlich abgeben (§ 47 Abs. 1 UStDV). Vierteljahreszahler stellen den Antrag einmal und haben danach dauerhaft einen Monat mehr Zeit.",
      },
      {
        q: `Ich gründe ${J}. Brauche ich eine Sondervorauszahlung?`,
        a: `Wenn du die Verlängerung willst, ja: Ab ${J} gibst du im Gründungs- und im Folgejahr monatlich ab (§ 18 Abs. 2 Satz 4 UStG). Grundlage sind deine erwarteten Vorauszahlungen (§ 47 Abs. 3 UStDV), laut Anleitung des Ministeriums soll der Betrag einer durchschnittlichen Monatszahlung entsprechen. Kleinunternehmer brauchen keine Verlängerung.`,
      },
      {
        q: "Wann bekomme ich die Sondervorauszahlung zurück?",
        a: `Sie wird in der Voranmeldung für Dezember unter Kennzahl 39 abgezogen, mit Verlängerung fällig am ${tag(F.anrechnung!)}. Ist sie höher als die Dezember-Zahllast, wird der Rest mit anderen Steuern verrechnet oder erstattet (§ 48 Abs. 4 UStDV). Wer im Laufe des Jahres aufhört, zieht sie in der letzten Voranmeldung ab.`,
      },
      {
        q: "Gilt die Dauerfristverlängerung auch für die Zusammenfassende Meldung und OSS?",
        a: "Nein. Sie verlängert nur die Voranmeldungen nach § 18 Abs. 1, 2 und 2a UStG. Die Zusammenfassende Meldung bleibt am 25. fällig (§ 18a UStG), die OSS-Erklärung innerhalb eines Monats nach Quartalsende (§ 18j Abs. 4 UStG).",
      },
    ],
  },
};
