import { CalendarDays } from "@/components/icons/gx";
import { type ToolConfig, type ToolData, s, b, DISCLAIMER } from "./types";
import type { FristProfil, Rechtsform, UstRhythmus } from "@/lib/steuerFristen";
import { drittletzterBankarbeitstag, verschiebe } from "@/lib/steuerFristen";
import {
  MONATE,
  STEUERJAHR,
  STEUERTERMINE_STAND,
  datumDe,
  datumKurz,
  erklaerungsfristen,
  jahresUebersicht,
  neugruenderMonatlich,
  ossTermine,
  termineImJahr,
  wochentag,
} from "@/lib/steuertermine";

// Steuertermine 2027 (Gratis-Tool, 03.12.2026). Jahresübersicht im Roh-HTML, darunter ein Filter,
// der aus wenigen Angaben die eigenen Termine 2027 als Liste und PDF erzeugt. Rechenlogik:
// lib/steuertermine.ts (Quellen dort). Kalender-Export mit Erinnerung bleibt dem Steuerkalender im Abo.

const J = STEUERJAHR;
const E = erklaerungsfristen(J);
const OSS = ossTermine(J);
const zehnter = (m: number) => verschiebe(`${J}-${String(m).padStart(2, "0")}-10`);
const tag = (d: string) => `${datumKurz(d)}${d.slice(0, 4)}`; // „Mo 11.01.2027“

export const Q = {
  ustg18: "https://www.gesetze-im-internet.de/ustg_1980/__18.html",
  ustg18a: "https://www.gesetze-im-internet.de/ustg_1980/__18a.html",
  ustg19: "https://www.gesetze-im-internet.de/ustg_1980/__19.html",
  ustg27: "https://www.gesetze-im-internet.de/ustg_1980/__27.html",
  ustdv46: "https://www.gesetze-im-internet.de/ustdv_1980/__46.html",
  ustdv47: "https://www.gesetze-im-internet.de/ustdv_1980/__47.html",
  ustdv48: "https://www.gesetze-im-internet.de/ustdv_1980/__48.html",
  estg37: "https://www.gesetze-im-internet.de/estg/__37.html",
  estg41a: "https://www.gesetze-im-internet.de/estg/__41a.html",
  kstg31: "https://www.gesetze-im-internet.de/kstg_1977/__31.html",
  gewstg19: "https://www.gesetze-im-internet.de/gewstg/__19.html",
  ao108: "https://www.gesetze-im-internet.de/ao_1977/__108.html",
  ao149: "https://www.gesetze-im-internet.de/ao_1977/__149.html",
  ao152: "https://www.gesetze-im-internet.de/ao_1977/__152.html",
  ao240: "https://www.gesetze-im-internet.de/ao_1977/__240.html",
  egao36: "https://www.gesetze-im-internet.de/aoeg_1977/art_97__36.html",
  sgb4_23: "https://www.gesetze-im-internet.de/sgb_4/__23.html",
  sgb4_28f: "https://www.gesetze-im-internet.de/sgb_4/__28f.html",
  minijob2027: "https://magazin.minijob-zentrale.de/faelligkeiten-2027-wichtige-termine-fuer-minijob-arbeitgeber/",
  bzstOss: "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html",
  aeatKalender: "https://sede.agenciatributaria.gob.es/Sede/ayuda/calendario-contribuyente.html",
  impotsKalender: "https://www.impots.gouv.fr/professionnel/calendrier-fiscal",
  agenziaEntrate: "https://www.agenziaentrate.gov.it/",
};

// ---------- Profil aus den Angaben ----------

export function profilAus(d: ToolData): FristProfil {
  const gr = s(d, "gruendung", "vorher");
  const gruendungsjahr = gr === "2027" ? 2027 : gr === "2026" ? 2026 : 2020;
  const rechtsform = (s(d, "rechtsform", "einzel") as Rechtsform);
  let ust = s(d, "ust", "weissnicht");
  if (ust === "weissnicht") ust = "quartal"; // Regel nach § 18 Abs. 2 Satz 1 UStG; Neugründer rechnet fristenFuer monatlich
  const mitarbeiter = s(d, "mitarbeiter", "keine") as FristProfil["mitarbeiter"];
  return {
    rechtsform,
    ust: ust as UstRhythmus,
    dauerfrist: b(d, "dauerfrist") && ust !== "kleinunternehmer" && ust !== "jahr",
    ekVorauszahlung: b(d, "est"),
    gewstVorauszahlung: b(d, "gewst") && rechtsform !== "freiberufler",
    mitarbeiter,
    lohnsteuer: (s(d, "lohnsteuer", "monat") as FristProfil["lohnsteuer"]),
    zm: (s(d, "zm", "keine") as FristProfil["zm"]),
    steuerberater: b(d, "steuerberater"),
    gruendungsjahr,
    ksa: b(d, "ksa"),
  };
}

export type Termin = { datum: string; titel: string; hinweis?: string };

/** Termine 2027 für die Angaben, ohne Zeiträume vor der Gründung, plus OSS. */
export function termine2027(d: ToolData): { termine: Termin[]; hinweise: string[]; profil: FristProfil } {
  const profil = profilAus(d);
  const { fristen, hinweise } = termineImJahr(profil, J);
  const vorGruendung = (titel: string) => (titel.match(/\b20\d\d\b/g) ?? []).some((y) => Number(y) < profil.gruendungsjahr);
  const termine: Termin[] = fristen.filter((f) => !vorGruendung(f.titel)).map((f) => ({ datum: f.datum, titel: f.titel, hinweis: f.hinweis }));
  if (b(d, "oss"))
    for (const o of OSS)
      if (!vorGruendung(o.quartal))
        termine.push({ datum: o.datum, titel: `OSS-Steuererklärung und Zahlung ${o.quartal} (BZSt)`, hinweis: `${wochentag(o.datum)}: Das BZSt nennt keine Verschiebung aufs Wochenende; das Geld muss bis dahin bei der Bundeskasse eingegangen sein` });
  termine.sort((a, c) => a.datum.localeCompare(c.datum) || a.titel.localeCompare(c.titel));
  const h = [...hinweise];
  if (s(d, "ust") === "weissnicht" && !neugruenderMonatlich(profil.gruendungsjahr, J) && profil.ust !== "kleinunternehmer")
    h.unshift("Du kennst deinen Voranmeldungszeitraum nicht: Gerechnet ist die Regel, das Kalendervierteljahr. Monatlich gibst du ab, wenn deine Umsatzsteuer im Vorjahr mehr als 9.000 € betrug (§ 18 Abs. 2 UStG). Was gilt, steht im Schreiben deines Finanzamts.");
  return { termine, hinweise: h, profil };
}

function generate(d: ToolData): string {
  const { termine, hinweise, profil } = termine2027(d);
  const L: string[] = [];
  L.push(`DEINE STEUERTERMINE ${J}`);
  L.push(`Erstellt mit dem kostenlosen Tool von GründerX (gruenderx.de/steuertermine-${J}), Rechtsstand ${STEUERTERMINE_STAND}`);
  L.push("");
  const rf = { einzel: "Einzelunternehmen (Gewerbe)", freiberufler: "Freiberufler", kapital: "UG oder GmbH" }[profil.rechtsform];
  const ust = neugruenderMonatlich(profil.gruendungsjahr, J) && profil.ust !== "kleinunternehmer" && profil.ust !== "jahr"
    ? "monatlich (Neugründer, § 18 Abs. 2 Satz 4 UStG)"
    : { kleinunternehmer: "keine Voranmeldungen (Kleinunternehmer)", monat: "monatlich", quartal: "vierteljährlich", jahr: "befreit, nur Jahreserklärung" }[profil.ust];
  L.push(`Rechtsform: ${rf}`);
  L.push(`Umsatzsteuer-Voranmeldung ${J}: ${ust}${profil.dauerfrist ? ", mit Dauerfristverlängerung" : ""}`);
  L.push("");
  if (!termine.length) L.push(`Für deine Angaben fällt ${J} kein regelmäßiger Steuertermin an.`);
  let monat = 0;
  for (const t of termine) {
    const m = Number(t.datum.slice(5, 7));
    if (m !== monat) {
      monat = m;
      L.push("");
      L.push(MONATE[m - 1].toUpperCase());
    }
    L.push(`${tag(t.datum)}  ${t.titel}${t.hinweis ? ` – ${t.hinweis}` : ""}`);
  }
  L.push("");
  L.push("HINWEISE");
  for (const h of hinweise) L.push(`- ${h}`);
  L.push("- Fällt ein Termin auf Samstag, Sonntag oder einen Feiertag, gilt der nächste Werktag (§ 108 Abs. 3 AO). Gerechnet ist mit den bundesweiten Feiertagen; ein Landesfeiertag am Sitz deines Finanzamts kann einen Termin zusätzlich verschieben.");
  L.push("- Wer zu spät zahlt, zahlt 1 % Säumniszuschlag je angefangenen Monat (§ 240 Abs. 1 AO). Bei Überweisung wird er bis zu drei Tage nicht erhoben, bei Scheck nicht (§ 240 Abs. 3 AO). Für die Abgabe gibt es keine Schonfrist.");
  L.push("");
  L.push("Alle Termine automatisch im Kalender, mit Erinnerung drei Tage vorher: Steuerkalender in GründerX (gruenderx.de/tools/steuerkalender).");
  L.push("");
  L.push(DISCLAIMER);
  return L.join("\n");
}

// ---------- Seiteninhalt (alle Daten aus der Rechenlogik) ----------

const UEBERSICHT = jahresUebersicht(J);
const kurzListe = (ds: string[]) => ds.map((x) => datumKurz(x)).join(", ");
const ESTVZ = [3, 6, 9, 12].map(zehnter);
const GEWSTVZ = [2, 5, 8, 11].map((m) => verschiebe(`${J}-${String(m).padStart(2, "0")}-15`));
const VERSCHOBEN = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => ({ o: `${J}-${String(m).padStart(2, "0")}-10`, was: "USt, Lohnsteuer (10.)" })),
  ...[2, 5, 8, 11].map((m) => ({ o: `${J}-${String(m).padStart(2, "0")}-15`, was: "Gewerbesteuer (15.)" })),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => ({ o: `${J}-${String(m).padStart(2, "0")}-25`, was: "Zusammenfassende Meldung (25.)" })),
  { o: E.mitBerater.original, was: `Erklärungen ${E.mitBerater.zeitraum} mit Steuerberater` },
  { o: E.ohneBerater.original, was: `Erklärungen ${E.ohneBerater.zeitraum} ohne Steuerberater` },
].filter((x) => verschiebe(x.o) !== x.o);
const grund = (o: string) => {
  const w = wochentag(o);
  return w === "Sa" ? "Samstag" : w === "So" ? "Sonntag" : "Feiertag";
};
const feiertagName = (o: string) => (o === `${J}-05-15` ? "Samstag, danach Pfingstmontag" : grund(o));
const SV_MAI_REG = drittletzterBankarbeitstag(J, 5, true);
const SV_MAI_BUND = drittletzterBankarbeitstag(J, 5);

export const UEBERSICHT_TABELLE = {
  kopf: ["Monat", `Am 10. (USt, Lohnsteuer)`, "Weitere Termine"],
  zeilen: UEBERSICHT.map((z) => [
    MONATE[z.monat - 1],
    datumKurz(z.zehnter),
    z.weitere
      .filter((w) => !w.titel.startsWith("Sozialversicherung") && !w.titel.startsWith("Zusammenfassende"))
      .map((w) => `${datumKurz(w.datum)} ${w.titel.startsWith("Vorauszahlung Gewerbe") ? "Gewerbesteuer" : "ESt/KSt-Vorauszahlung"}`)
      .concat(z.monat === 2 ? ["Sondervorauszahlung 1/11 (mit Dauerfrist)"] : [])
      .concat(z.monat === 3 && E.mitBerater.datum.slice(5, 7) === "03" ? [`${datumKurz(E.mitBerater.datum)} Erklärungen ${E.mitBerater.zeitraum} mit Berater`] : [])
      .concat(z.monat === 8 ? [`${datumKurz(E.ohneBerater.datum)} Erklärungen ${E.ohneBerater.zeitraum}`] : [])
      .join(" · ") || "–",
  ]),
};

export const steuertermine2027Config: ToolConfig = {
  slug: "steuertermine-2027",
  shortTitle: `Steuertermine ${J}`,
  documentName: `Steuertermine ${J}`,
  icon: CalendarDays,
  accent: "from-sky-900 to-sky-700",
  badge: `Alle Termine ${J} · Stand ${STEUERTERMINE_STAND}`,
  heroTitle: `Steuertermine ${J}: alle Fristen für Selbstständige und Gründer`,
  heroSubtitle: `Oben die Übersicht für ${J}, darunter dein eigener Terminplan: Rechtsform, Umsatzsteuer-Rhythmus und Personal angeben, dann siehst du nur die Termine, die für dich gelten, mit Wochentag und als PDF. Ohne Anmeldung, die Angaben bleiben in deinem Browser.`,
  gated: false,
  resultFilename: `steuertermine-${J}`,
  format: "kalender",
  steps: [
    {
      title: "Dein Unternehmen",
      subtitle: "Rechtsform, Gründung und Umsatzsteuer",
      fields: [
        {
          name: "rechtsform",
          label: "Rechtsform",
          type: "radio",
          required: true,
          options: [
            { value: "einzel", label: "Einzelunternehmen mit Gewerbe" },
            { value: "freiberufler", label: "Freiberufler (keine Gewerbesteuer)" },
            { value: "kapital", label: "UG oder GmbH" },
          ],
        },
        {
          name: "gruendung",
          label: "Wann hast du gegründet?",
          type: "select",
          required: true,
          colSpan: 1,
          options: [
            { value: "vorher", label: "2025 oder früher" },
            { value: "2026", label: "2026" },
            { value: "2027", label: "2027 (geplant)" },
          ],
          help: "Für Gründer gilt ab 2027 wieder die monatliche Voranmeldung im Gründungs- und im Folgejahr.",
        },
        {
          name: "ust",
          label: "Umsatzsteuer-Voranmeldung",
          type: "select",
          required: true,
          colSpan: 1,
          options: [
            { value: "weissnicht", label: "Weiß ich nicht" },
            { value: "quartal", label: "Vierteljährlich" },
            { value: "monat", label: "Monatlich" },
            { value: "jahr", label: "Befreit (nur Jahreserklärung)" },
            { value: "kleinunternehmer", label: "Kleinunternehmer (keine Voranmeldung)" },
          ],
        },
        {
          name: "dauerfrist",
          label: "Ich habe eine Dauerfristverlängerung (einen Monat mehr Zeit)",
          type: "checkbox",
          condition: (d) => !["jahr", "kleinunternehmer"].includes(s(d, "ust")),
        },
        {
          name: "oss",
          label: "Ich bin beim One-Stop-Shop (OSS) angemeldet (Verkäufe an Privatkunden in anderen EU-Ländern)",
          type: "checkbox",
        },
      ],
    },
    {
      title: "Vorauszahlungen und Personal",
      subtitle: "Steht in deinen Bescheiden; im Zweifel leer lassen",
      fields: [
        { name: "est", label: "Ich habe einen Bescheid über Einkommen- bzw. Körperschaftsteuer-Vorauszahlungen", type: "checkbox" },
        { name: "gewst", label: "Ich habe einen Bescheid über Gewerbesteuer-Vorauszahlungen", type: "checkbox", condition: (d) => s(d, "rechtsform") !== "freiberufler" },
        {
          name: "mitarbeiter",
          label: "Personal",
          type: "radio",
          required: true,
          options: [
            { value: "keine", label: "Kein Personal" },
            { value: "minijob", label: "Nur Minijobber" },
            { value: "sv", label: "Sozialversicherungspflichtig Beschäftigte" },
          ],
        },
        {
          name: "lohnsteuer",
          label: "Lohnsteuer-Anmeldung",
          type: "select",
          colSpan: 1,
          condition: (d) => s(d, "mitarbeiter", "keine") !== "keine",
          options: [
            { value: "monat", label: "Monatlich (über 5.000 € im Vorjahr)" },
            { value: "quartal", label: "Vierteljährlich (1.080 € bis 5.000 €)" },
            { value: "jahr", label: "Jährlich (bis 1.080 €)" },
          ],
        },
        {
          name: "zm",
          label: "Zusammenfassende Meldung (EU-Geschäfte mit Unternehmen)",
          type: "select",
          colSpan: 1,
          options: [
            { value: "keine", label: "Keine" },
            { value: "quartal", label: "Vierteljährlich" },
            { value: "monat", label: "Monatlich" },
          ],
        },
        { name: "steuerberater", label: "Ein Steuerberater erstellt meine Jahreserklärungen", type: "checkbox" },
        { name: "ksa", label: "Ich beauftrage selbstständige Künstler oder Publizisten (Künstlersozialabgabe)", type: "checkbox" },
      ],
    },
  ],
  generate,
  kurzantwort: {
    titel: `Steuertermine ${J} in Kürze`,
    text: [
      `Umsatzsteuer-Voranmeldung und Lohnsteuer-Anmeldung sind ${J} am 10. fällig, im Januar, April, Juli und Oktober erst am ${kurzListe([zehnter(1), zehnter(4), zehnter(7), zehnter(10)])}, weil der 10. dort auf ein Wochenende fällt. Einkommen- und Körperschaftsteuer-Vorauszahlungen sind am ${kurzListe(ESTVZ)} fällig, die Gewerbesteuer am ${kurzListe(GEWSTVZ)}.`,
      `Die Steuererklärungen ${E.ohneBerater.zeitraum} müssen bis ${datumKurz(E.ohneBerater.datum)}${J} beim Finanzamt sein (der 31. Juli ist ein Samstag). Mit Steuerberater gilt für ${E.mitBerater.zeitraum} der ${datumKurz(E.mitBerater.datum)}${J} und für ${E.mitBeraterNaechstes.zeitraum} der ${datumDe(E.mitBeraterNaechstes.datum)}.`,
      `Neu ${J}: Wer gründet, gibt die Umsatzsteuer-Voranmeldung im Gründungsjahr und im Folgejahr wieder monatlich ab. Die Ausnahme in § 18 Abs. 2 Satz 6 UStG gilt nur für 2021 bis 2026.`,
    ],
    tabelle: UEBERSICHT_TABELLE,
    fussnote: `Daten nach § 18 UStG, § 41a EStG, § 37 EStG, § 19 GewStG, § 149 AO, verschoben nach § 108 Abs. 3 AO mit den bundesweiten Feiertagen. Dazu kommen jeden Monat die Zusammenfassende Meldung (25.) und die Sozialversicherungsbeiträge, siehe unten.`,
  },
  seoSections: [
    {
      heading: `Was ${J} am 10., 15. und 25. fällig ist`,
      body: [
        `Fast alle Steuertermine hängen an drei Tagen im Monat. Am 10. übermittelst du die Umsatzsteuer-Voranmeldung per ELSTER und zahlst die Vorauszahlung (§ 18 Abs. 1 UStG). Am selben Tag sind die Lohnsteuer-Anmeldung und die Lohnsteuer fällig (§ 41a Abs. 1 EStG), im März, Juni, September und Dezember außerdem die Vorauszahlungen auf Einkommen- oder Körperschaftsteuer (§ 37 Abs. 1 EStG, § 31 Abs. 1 KStG).`,
        `Am 15. Februar, Mai, August und November zahlst du die Gewerbesteuer-Vorauszahlung an die Gemeinde, nicht an das Finanzamt (§ 19 Abs. 1 GewStG). Am 25. geht die Zusammenfassende Meldung an das Bundeszentralamt für Steuern, wenn du steuerfrei an Unternehmen in anderen EU-Ländern lieferst oder leistest (§ 18a UStG).`,
        `Welche dieser Termine für dich gelten, hängt an deinen Bescheiden: Vorauszahlungen gibt es nur, wenn das Finanzamt oder die Gemeinde sie festgesetzt hat. Wer Kleinunternehmer ist, gibt keine Voranmeldung ab (§ 19 Abs. 1 UStG). Der Filter oben zeigt nur, was zu deinen Angaben passt.`,
      ],
    },
    {
      heading: `Verschobene Termine ${J}: Wochenende und Feiertag`,
      body: [
        `Fällt das Ende einer Frist auf einen Samstag, Sonntag oder gesetzlichen Feiertag, endet sie mit Ablauf des nächsten Werktags (§ 108 Abs. 3 AO). ${J} betrifft das diese Termine:`,
        `Am meisten überrascht der Mai: Der 15. Mai ${J} ist ein Samstag, der 17. Mai Pfingstmontag, deshalb ist die Gewerbesteuer erst am ${datumKurz(GEWSTVZ[1])}${J} fällig. Gerechnet ist mit den bundesweiten Feiertagen. Ein Landesfeiertag am Sitz deines Finanzamts kann einen Termin zusätzlich verschieben; im Zweifel zählt der frühere Tag.`,
      ],
      tabelle: {
        kopf: ["Gesetzlicher Tag", "Was", "Grund", "Fällig am"],
        zeilen: VERSCHOBEN.map((x) => [datumDe(x.o), x.was, feiertagName(x.o), tag(verschiebe(x.o))]),
      },
    },
    {
      heading: `Neu ${J}: Gründer geben die Umsatzsteuer wieder monatlich an`,
      body: [
        `§ 18 Abs. 2 Satz 4 UStG sagt: Wer seine Tätigkeit aufnimmt, gibt im laufenden und im folgenden Kalenderjahr monatlich ab. Satz 6 setzt diese Regel aus, aber nur „für die Besteuerungszeiträume 2021 bis 2026“. Eine Verlängerung steht bis heute (${STEUERTERMINE_STAND}) nicht im Gesetz.`,
        `Für ${J} heißt das nach dem Wortlaut: Wer ${J} gründet, gibt ${J} und ${J + 1} jeden Monat eine Voranmeldung ab, auch bei kleinen Beträgen. Wer 2026 gegründet hat, ist ${J} im Folgejahr und damit ebenfalls monatlich dran. Ausgenommen sind Kleinunternehmer, weil sie gar keine Voranmeldung abgeben. Was für dich gilt, steht im Schreiben deines Finanzamts; im Zweifel dort nachfragen.`,
        `Monatlich heißt zwölf Abgaben statt vier. Wer mehr Luft braucht, beantragt die Dauerfristverlängerung: Jede Voranmeldung ist dann einen Monat später fällig (§ 46 UStDV). Monatszahler leisten dafür bis zum ${datumKurz(zehnter(2))}${J} eine Sondervorauszahlung von einem Elftel der Vorauszahlungen des Vorjahres (§§ 47, 48 UStDV); wer im laufenden Jahr gründet, schätzt die erwarteten Vorauszahlungen.`,
      ],
    },
    {
      heading: `Abgabefristen der Steuererklärungen ${J}`,
      body: [
        `Jahreserklärungen sind sieben Monate nach Jahresende fällig (§ 149 Abs. 2 AO). Erstellt sie ein Steuerberater, gilt der letzte Tag im Februar des zweiten Folgejahres (§ 149 Abs. 3 AO). Die Corona-Übergangsfristen in Art. 97 § 36 EGAO enden mit dem Jahr 2024; für 2025 und 2026 gelten wieder die normalen Fristen.`,
        `Wer zu spät abgibt, riskiert einen Verspätungszuschlag. Für Jahreserklärungen beträgt er je angefangenen Monat 0,25 % der festgesetzten Steuer abzüglich Vorauszahlungen, mindestens 25 Euro je Monat (§ 152 Abs. 5 AO).`,
      ],
      tabelle: {
        kopf: ["Erklärungen für", "Wer", "Gesetzliches Ende", "Fällig am"],
        zeilen: [
          [String(E.mitBerater.zeitraum), "mit Steuerberater", datumDe(E.mitBerater.original), tag(E.mitBerater.datum)],
          [String(E.ohneBerater.zeitraum), "ohne Steuerberater", datumDe(E.ohneBerater.original), tag(E.ohneBerater.datum)],
          [String(E.mitBeraterNaechstes.zeitraum), "mit Steuerberater", datumDe(E.mitBeraterNaechstes.original), tag(E.mitBeraterNaechstes.datum)],
        ],
      },
    },
    {
      heading: `Dauerfristverlängerung ${J}: bis wann beantragen?`,
      body: [
        `Der Antrag muss bis zu dem Tag beim Finanzamt sein, an dem die erste Voranmeldung fällig wäre, für die er gelten soll (§ 48 Abs. 1 UStDV). Für Monatszahler ist das ${J} der ${datumKurz(zehnter(2))}${J} (Voranmeldung Januar), zusammen mit der Sondervorauszahlung. Ist die Verlängerung schon bewilligt, meldest du nur die Sondervorauszahlung für ${J} bis zu diesem Tag neu an (§ 48 Abs. 2 UStDV).`,
        `Quartalszahler zahlen keine Sondervorauszahlung (§ 47 Abs. 1 UStDV). Ihr Antrag reicht bis zur Frist der Voranmeldung für das 1. Quartal, ${J} also bis ${datumKurz(verschiebe(`${J}-04-10`))}${J}. Danach ist das 1. Quartal am ${datumKurz(verschiebe(`${J}-05-10`))}${J} fällig statt im April.`,
      ],
    },
    {
      heading: `Lohnsteuer und Sozialversicherung ${J}`,
      body: [
        `Die Lohnsteuer meldest du monatlich an, wenn sie im Vorjahr mehr als 5.000 Euro betrug, vierteljährlich bei mehr als 1.080 Euro und sonst einmal im Jahr (§ 41a Abs. 2 EStG). Fällig ist sie wie die Umsatzsteuer am 10.`,
        `Sozialversicherungsbeiträge sind am drittletzten Bankarbeitstag des laufenden Monats fällig (§ 23 Abs. 1 SGB IV); der Beitragsnachweis muss zwei Arbeitstage vorher bei der Krankenkasse sein (§ 28f Abs. 3 SGB IV). Eine Schonfrist wie bei Steuern gibt es dort nicht. Unsere Termine stimmen mit der Liste der Minijob-Zentrale für ${J} überein. Im Mai zählt der Feiertag am Sitz der Einzugsstelle: Bei der Minijob-Zentrale in Nordrhein-Westfalen ist Fronleichnam frei, deshalb der ${datumKurz(SV_MAI_REG)}; bei einer Krankenkasse ohne Fronleichnam am Sitz der ${datumKurz(SV_MAI_BUND)}.`,
      ],
      tabelle: {
        kopf: ["Monat", "Beiträge fällig"],
        zeilen: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => [MONATE[m - 1], m === 5 ? `${datumKurz(SV_MAI_REG)} (Fronleichnam am Sitz) / ${datumKurz(SV_MAI_BUND)}` : datumKurz(drittletzterBankarbeitstag(J, m, true))]),
      },
    },
    {
      heading: `Zusammenfassende Meldung und One-Stop-Shop ${J}`,
      body: [
        `Die Zusammenfassende Meldung ist bis zum 25. nach Ablauf des Monats fällig. Vierteljährlich darfst du melden, solange deine innergemeinschaftlichen Lieferungen in keinem der letzten vier Quartale 50.000 Euro überstiegen haben (§ 18a Abs. 1 UStG). Dienstleistungen an Unternehmen in der EU meldest du immer vierteljährlich (§ 18a Abs. 2 UStG).`,
        `Online-Händler mit Verkäufen an Privatkunden in anderen EU-Ländern geben die OSS-Erklärung bis zum Ende des Monats nach dem Quartal ab. Bis dahin muss auch das Geld bei der Bundeskasse sein; Lastschrift geht beim OSS nicht (BZSt). Drei der vier Termine ${J} fallen auf ein Wochenende. Das BZSt nennt keine Verschiebung, deshalb stehen hier die gesetzlichen Tage.`,
      ],
      tabelle: {
        kopf: ["OSS-Zeitraum", "Erklärung und Zahlung bis", "Wochentag"],
        zeilen: OSS.map((o) => [o.quartal, datumDe(o.datum), wochentag(o.datum)]),
      },
    },
    {
      heading: "Zu spät? Schonfrist, Säumnis- und Verspätungszuschlag",
      body: [
        `Zahlst du nach dem Fälligkeitstag, kostet jeder angefangene Monat 1 % Säumniszuschlag auf den auf 50 Euro abgerundeten Betrag (§ 240 Abs. 1 AO). Bei einer Säumnis bis zu drei Tagen wird er nicht erhoben, außer bei Zahlung per Scheck (§ 240 Abs. 3 AO). Die drei Tage sind ein Puffer für die Überweisung, keine längere Frist: Die Voranmeldung selbst muss am Fälligkeitstag übermittelt sein.`,
        `Für eine zu späte Abgabe kann das Finanzamt einen Verspätungszuschlag festsetzen (§ 152 AO). Wer absehbar nicht fertig wird, beantragt vorher eine Fristverlängerung; wer nicht zahlen kann, eine Stundung oder die Herabsetzung der Vorauszahlungen. Vorlagen dafür findest du unten.`,
      ],
    },
    {
      heading: `Weitere Stichtage ${J}: E-Rechnung und Kleinunternehmer`,
      body: [
        `Ab 1. Januar ${J} darf nur noch Papier-Rechnungen oder, mit Zustimmung des Empfängers, PDF-Rechnungen an Unternehmen schicken, wer im Vorjahr höchstens 800.000 Euro Gesamtumsatz hatte; diese Übergangsregel endet am 31. Dezember ${J} (§ 27 Abs. 38 UStG). Wer darüber liegt, stellt seit 1. Januar ${J} E-Rechnungen aus.`,
        `Kleinunternehmer bleibst du ${J}, wenn dein Gesamtumsatz ${J - 1} höchstens 25.000 Euro betrug und ${J} 100.000 Euro nicht übersteigt (§ 19 Abs. 1 UStG). Überschreitest du die 100.000 Euro im laufenden Jahr, gilt die Befreiung nicht mehr (§ 19 Abs. 1 UStG); dann kommen die Voranmeldungstermine dazu.`,
      ],
    },
    {
      heading: "In Frankreich, Italien oder Spanien registriert?",
      body: [
        `Wer Ware in Lagern anderer EU-Länder hat (zum Beispiel über Amazon), ist dort oft selbst umsatzsteuerlich registriert. Dann gelten zusätzlich die Termine des jeweiligen Landes, und der deutsche Kalender ersetzt sie nicht.`,
        `Spanien: Das Modelo 303 für ein Quartal ist laut Steuerkalender der Agencia Tributaria bis zum 20. April, 20. Juli und 20. Oktober abzugeben, das 4. Quartal bis zum 30. Januar (Kalender 2026; den Kalender ${J} veröffentlicht die Behörde selbst). Frankreich: Monatliche Umsatzsteuererklärungen im régime réel normal sind laut impots.gouv.fr zwischen dem 15. und 24. fällig, an dem Tag, der im Espace professionnel steht. Italien: Termine im Kalender der Agenzia delle Entrate.`,
      ],
    },
    {
      heading: "Typische Fehler bei Steuerterminen",
      body: [
        `1. Den 10. als Zahlungstag notieren, aber die Überweisung am 10. auslösen: Das Geld muss bei Überweisung spätestens innerhalb der drei Tage Schonfrist da sein.`,
        `2. Als Gründer ${J} vierteljährlich abgeben, weil es 2026 so war. Seit Ende der Ausnahme gilt im Gründungs- und Folgejahr der Monat.`,
        `3. Die Gewerbesteuer ans Finanzamt überweisen. Sie geht an die Gemeinde, mit dem Kassenzeichen aus deren Bescheid.`,
        `4. Die Sondervorauszahlung vergessen: Ohne sie gilt die Dauerfristverlängerung für Monatszahler nicht.`,
        `5. Den OSS-Termin am Wochenende auf Montag schieben. Das BZSt nennt keine Verschiebung.`,
      ],
    },
  ],
  links: [
    { to: "/tools/steuerkalender", label: "Steuerkalender mit Erinnerung und Kalender-Export" },
    { to: "/tools/ust-voranmeldung", label: "USt-Voranmeldung in ELSTER Schritt für Schritt" },
    { to: "/elster-zertifikat-beantragen", label: "ELSTER-Zertifikat beantragen" },
    { to: "/tools/fse-wizard", label: "Fragebogen zur steuerlichen Erfassung ausfüllen" },
    { to: "/ratgeber/steuernummer-beantragen", label: "Steuernummer beantragen" },
    { to: "/ust-id-beantragen", label: "USt-IdNr. beantragen" },
    { to: "/kleinunternehmer-rechner", label: "Kleinunternehmer-Rechner 2027: Status und Vorteil in Euro" },
    { to: "/dauerfristverlaengerung", label: "Dauerfristverlängerung 2027: Sondervorauszahlung berechnen" },
    { to: "/ratgeber/kleinunternehmer-2026", label: "Kleinunternehmerregelung: Grenzen und Folgen" },
    { to: "/ratgeber/oss-anmeldung", label: "One-Stop-Shop: Anmeldung und Pflichten" },
    { to: "/tools/quartal-schaetzung", label: "Steuer-Rücklage pro Quartal schätzen" },
    { to: "/pdf-in-e-rechnung-umwandeln", label: "PDF in E-Rechnung umwandeln" },
    { to: "/vorlagen/antrag-fristverlaengerung-finanzamt", label: "Vorlage: Fristverlängerung beim Finanzamt" },
    { to: "/vorlagen/antrag-stundung-finanzamt", label: "Vorlage: Stundung beantragen" },
    { to: "/vorlagen/antrag-herabsetzung-vorauszahlungen", label: "Vorlage: Vorauszahlungen herabsetzen" },
  ],
  quellen: [
    { label: "§ 18 UStG – Voranmeldung, Voranmeldungszeitraum, Neugründer (Satz 4 und 6)", url: Q.ustg18 },
    { label: "§ 18a UStG – Zusammenfassende Meldung", url: Q.ustg18a },
    { label: "§ 19 UStG – Kleinunternehmer", url: Q.ustg19 },
    { label: "§ 27 Abs. 38 UStG – Übergangsregel E-Rechnung bis 31.12.2027", url: Q.ustg27 },
    { label: "§ 46 UStDV – Dauerfristverlängerung", url: Q.ustdv46 },
    { label: "§ 47 UStDV – Sondervorauszahlung", url: Q.ustdv47 },
    { label: "§ 48 UStDV – Antrag und Anmeldung der Sondervorauszahlung", url: Q.ustdv48 },
    { label: "§ 37 EStG – Einkommensteuer-Vorauszahlungen", url: Q.estg37 },
    { label: "§ 41a EStG – Lohnsteuer-Anmeldung", url: Q.estg41a },
    { label: "§ 31 KStG – Körperschaftsteuer, Verweis auf das EStG", url: Q.kstg31 },
    { label: "§ 19 GewStG – Gewerbesteuer-Vorauszahlungen", url: Q.gewstg19 },
    { label: "§ 108 AO – Fristen und Termine", url: Q.ao108 },
    { label: "§ 149 AO – Abgabe der Steuererklärungen", url: Q.ao149 },
    { label: "§ 152 AO – Verspätungszuschlag", url: Q.ao152 },
    { label: "§ 240 AO – Säumniszuschläge, Schonfrist", url: Q.ao240 },
    { label: "Art. 97 § 36 EGAO – Übergangsfristen bis Besteuerungszeitraum 2024", url: Q.egao36 },
    { label: "§ 23 SGB IV – Fälligkeit der Sozialversicherungsbeiträge", url: Q.sgb4_23 },
    { label: "§ 28f SGB IV – Beitragsnachweis zwei Arbeitstage vor Fälligkeit", url: Q.sgb4_28f },
    { label: `Minijob-Zentrale: Fälligkeiten ${J} (05.11.2026)`, url: Q.minijob2027 },
    { label: "BZSt: One-Stop-Shop EU-Regelung (Fristen, Zahlung)", url: Q.bzstOss },
    { label: "Agencia Tributaria: Calendario del contribuyente (Modelo 303)", url: Q.aeatKalender },
    { label: "impots.gouv.fr: Calendrier fiscal (TVA)", url: Q.impotsKalender },
    { label: "Agenzia delle Entrate (Italien)", url: Q.agenziaEntrate },
  ],
  stand: STEUERTERMINE_STAND,
  seo: {
    title: `Steuertermine ${J}: alle Fristen auf einen Blick | GründerX`,
    description: `Steuertermine ${J} für Selbstständige und Gründer: USt, Lohnsteuer, Vorauszahlungen, Gewerbesteuer und Abgabefristen, mit eigenem Terminplan als PDF.`,
    keywords: `steuertermine ${J}, steuerkalender ${J}, steuerfristen ${J}, umsatzsteuervoranmeldung ${J} termine, gewerbesteuer vorauszahlung ${J}, abgabefrist steuererklärung 2026, dauerfristverlängerung ${J}, sv beiträge fälligkeit ${J}`,
    faqs: [
      {
        q: `Wann ist die Umsatzsteuer-Voranmeldung ${J} fällig?`,
        a: `Am 10. Tag nach Ablauf des Monats oder Quartals (§ 18 Abs. 1 UStG). ${J} verschiebt sich der Termin im Januar auf den ${datumDe(zehnter(1))}, im April auf den ${datumDe(zehnter(4))}, im Juli auf den ${datumDe(zehnter(7))} und im Oktober auf den ${datumDe(zehnter(10))}, weil der 10. dort auf ein Wochenende fällt. Mit Dauerfristverlängerung ist jede Voranmeldung einen Monat später fällig.`,
      },
      {
        q: `Bis wann muss die Steuererklärung 2026 abgegeben werden?`,
        a: `Ohne Steuerberater bis ${datumDe(E.ohneBerater.datum)}, weil der 31. Juli ${J} ein Samstag ist (§ 149 Abs. 2, § 108 Abs. 3 AO). Mit Steuerberater bis ${datumDe(E.mitBeraterNaechstes.datum)} (§ 149 Abs. 3 AO). Für 2025 mit Steuerberater endet die Frist am ${datumDe(E.mitBerater.datum)}.`,
      },
      {
        q: `Wann ist die Gewerbesteuer-Vorauszahlung ${J} fällig?`,
        a: `Am ${GEWSTVZ.map(datumDe).join(", ")}. Gesetzlich ist es der 15. Februar, Mai, August und November (§ 19 Abs. 1 GewStG); der 15. Mai ist ein Samstag und der 17. Mai Pfingstmontag, der 15. August ein Sonntag. Gezahlt wird an die Gemeinde.`,
      },
      {
        q: `Müssen Gründer ${J} die Umsatzsteuer monatlich anmelden?`,
        a: `Nach dem Gesetz ja: § 18 Abs. 2 Satz 4 UStG verlangt im Gründungs- und Folgejahr monatliche Voranmeldungen, die Ausnahme in Satz 6 gilt nur für 2021 bis 2026. Das betrifft ${J} Gründungen und solche aus 2026. Kleinunternehmer geben keine Voranmeldung ab. Maßgeblich ist das Schreiben deines Finanzamts.`,
      },
      {
        q: "Gibt es bei Steuerzahlungen eine Schonfrist?",
        a: "Bei Überweisung wird der Säumniszuschlag bis zu drei Tagen nach Fälligkeit nicht erhoben, bei Scheck nicht (§ 240 Abs. 3 AO). Für die Abgabe der Voranmeldung gibt es keine Schonfrist. Danach kostet jeder angefangene Monat 1 % Säumniszuschlag.",
      },
      {
        q: `Wann sind die Sozialversicherungsbeiträge ${J} fällig?`,
        a: `Am drittletzten Bankarbeitstag des Monats (§ 23 Abs. 1 SGB IV), ${J} zum Beispiel am ${datumDe(drittletzterBankarbeitstag(J, 1))} und am ${datumDe(drittletzterBankarbeitstag(J, 12))}. Im Mai ist es bei der Minijob-Zentrale der ${datumDe(SV_MAI_REG)}, weil an ihrem Sitz Fronleichnam gilt.`,
      },
      {
        q: `Wie lege ich die Termine in meinen Kalender?`,
        a: `Hier bekommst du die Liste als Text und PDF. Den automatischen Kalender-Export mit Erinnerung drei Tage vorher bietet der Steuerkalender in GründerX.`,
      },
    ],
  },
};
