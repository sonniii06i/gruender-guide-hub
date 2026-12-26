import { Calculator } from "@/components/icons/gx";
import { type ToolConfig, type ToolData, s, zahl, DISCLAIMER } from "./types";
import {
  KU_JAHR,
  KU_STAND,
  type KuModus,
  type KuStart,
  type KuStatus,
  type StatusEingabe,
  type Vergleich,
  type VergleichEingabe,
  kuStatus,
  vergleiche,
  verzichtFrist,
} from "@/lib/kleinunternehmerRechner";
import { MONATE } from "@/lib/steuertermine";

// Kleinunternehmer-Rechner 2027 (Gratis-Tool, 10.12.2026). Beantwortet zwei Fragen: Gilt § 19 UStG im neuen Jahr,
// und was kostet oder bringt die Regelbesteuerung in Euro? Rechenlogik: lib/kleinunternehmerRechner.ts (Quellen dort).
// Abgrenzung: Die Regelung erklärt der Ratgeber /ratgeber/kleinunternehmer-2026; den laufenden Umsatz gegen die
// Grenze verfolgt der Kleinunternehmer-Wächter im Abo.

const J = KU_JAHR;
const V = J - 1;

export const Q = {
  ustg12: "https://www.gesetze-im-internet.de/ustg_1980/__12.html",
  ustg13b: "https://www.gesetze-im-internet.de/ustg_1980/__13b.html",
  ustg14c: "https://www.gesetze-im-internet.de/ustg_1980/__14c.html",
  ustg15: "https://www.gesetze-im-internet.de/ustg_1980/__15.html",
  ustg15a: "https://www.gesetze-im-internet.de/ustg_1980/__15a.html",
  ustg18: "https://www.gesetze-im-internet.de/ustg_1980/__18.html",
  ustg19: "https://www.gesetze-im-internet.de/ustg_1980/__19.html",
  ustg19a: "https://www.gesetze-im-internet.de/ustg_1980/__19a.html",
  ustg20: "https://www.gesetze-im-internet.de/ustg_1980/__20.html",
  ustg27: "https://www.gesetze-im-internet.de/ustg_1980/__27.html",
  ustdv34a: "https://www.gesetze-im-internet.de/ustdv_1980/__34a.html",
  ustdv44: "https://www.gesetze-im-internet.de/ustdv_1980/__44.html",
  bmf: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-03-18-sonderregelung-kleinunternehmer.pdf?__blob=publicationFile",
  bzstEuKu: "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/EU-KU-Regelung/eu_ku_regelung_node.html",
  euKmu: "https://sme-vat-rules.ec.europa.eu/national-vat-rules_en",
  euItalien: "https://sme-vat-rules.ec.europa.eu/national-vat-rules/italy-sme-rules_en",
};

export const eur = (n: number) => `${Math.round(Math.abs(n)).toLocaleString("de-DE")} €`;

/** Betragsfeld: Zahl ab 0, deutsche Schreibweise. */
export function betragFehler(v: string): string | null {
  const t = v.replace(/[€\s]/g, "");
  return /^\d{1,3}(\.\d{3})+(,\d{1,2})?$|^\d+([.,]\d{1,2})?$/.test(t) ? null : "Bitte einen Betrag ab 0 eingeben, zum Beispiel 18.500.";
}
export function prozentFehler(v: string): string | null {
  const t = v.replace(/[%\s]/g, "").replace(",", ".");
  return /^\d{1,3}(\.\d+)?$/.test(t) && Number(t) <= 100 ? null : "Bitte eine Zahl von 0 bis 100 eingeben.";
}

// ---------- Angaben ----------

export function statusEingabe(d: ToolData): StatusEingabe {
  const start = s(d, "start", "vorher") as KuStart;
  const modus = (start === "jahr" ? "ku" : s(d, "modus", "ku")) as KuModus;
  return {
    start,
    umsatzVorjahr: start === "jahr" ? 0 : zahl(s(d, "umsatzVorjahr")),
    umsatzJahr: zahl(s(d, "umsatzJahr")),
    modus,
    verzichtAb: modus === "verzicht" ? Number(s(d, "verzichtAb", String(V))) : undefined,
  };
}

export function vergleichEingabe(d: ToolData): VergleichEingabe {
  return {
    umsatz: zahl(s(d, "umsatzJahr")),
    privatProzent: zahl(s(d, "privat").replace("%", "")),
    satz: s(d, "satz", "19") === "7" ? 7 : 19,
    einkauf19: zahl(s(d, "einkauf19")),
    einkauf7: zahl(s(d, "einkauf7")),
    ausland: zahl(s(d, "ausland")),
    anschaffungUst: s(d, "start") === "jahr" ? 0 : zahl(s(d, "anschaffung")),
  };
}

export function statusSatz(st: KuStatus): string {
  switch (st.art) {
    case "pflicht":
      return `${J} bist du kein Kleinunternehmer: Dein Umsatz ${V} liegt über 25.000 €. Ab dem 1. Januar ${J} gilt die Regelbesteuerung.`;
    case "bindung":
      return `${J} bist du kein Kleinunternehmer: Dein Verzicht bindet dich bis Ende ${st.bis}.`;
    case "ku-bis":
      return `${J} startest du als Kleinunternehmer, bleibst es mit diesem Plan aber nicht das ganze Jahr: Über ${st.grenze.toLocaleString("de-DE")} € endet die Steuerbefreiung.`;
    case "ku":
      return `${J} kannst du das ganze Jahr Kleinunternehmer sein.`;
  }
}

/** Satz zum Vergleich in Euro (nur, wenn die Wahl oder der Wechsel das ganze Jahr betrifft). */
export function vergleichSatz(st: KuStatus, v: Vergleich): string {
  const n = v.vorteilRegel;
  if (Math.abs(n) < 50) return `In Euro liegen beide Wege fast gleichauf (Unterschied unter 50 € im Jahr).`;
  if (st.art === "ku")
    return n > 0
      ? `Mit Umsatzsteuer bleiben dir bei gleichen Endpreisen etwa ${eur(n)} im Jahr mehr. Der Verzicht auf die Regelung kann sich lohnen.`
      : `Als Kleinunternehmer bleiben dir bei gleichen Endpreisen etwa ${eur(n)} im Jahr mehr als mit Umsatzsteuer.`;
  return n > 0
    ? `Gegenüber der Kleinunternehmerregelung bleiben dir bei gleichen Endpreisen etwa ${eur(n)} im Jahr mehr, weil du die Umsatzsteuer aus Einkäufen zurückbekommst.`
    : `Gegenüber der Kleinunternehmerregelung bleiben dir bei gleichen Endpreisen etwa ${eur(n)} im Jahr weniger.`;
}

function rechnungZeilen(d: ToolData, v: Vergleich): string[] {
  const e = vergleichEingabe(d);
  const L: string[] = [];
  L.push(`Einnahmen ${J}: ${eur(e.umsatz)}, davon ${e.privatProzent.toLocaleString("de-DE")} % von Kunden ohne Vorsteuerabzug`);
  L.push("");
  L.push("Mit Umsatzsteuer statt als Kleinunternehmer:");
  L.push(`- Umsatzsteuer aus den Privatkunden-Einnahmen (${e.satz}/${100 + e.satz}): minus ${eur(v.ustAusPrivat)}`);
  L.push(`- Vorsteuer aus deinen Einkäufen: plus ${eur(v.vorsteuer)}`);
  if (v.steuer13b > 0) L.push(`- Steuer auf ausländische Leistungen (§ 13b UStG), die du als Kleinunternehmer selbst trägst: plus ${eur(v.steuer13b)}`);
  if (v.berichtigung15a > 0) L.push(`- Ein Fünftel der Umsatzsteuer aus der früheren Anschaffung (§ 15a UStG): plus ${eur(v.berichtigung15a)}`);
  L.push(`= Unterschied bei gleichen Endpreisen: ${v.vorteilRegel >= 0 ? "plus" : "minus"} ${eur(v.vorteilRegel)} im Jahr, vor Einkommensteuer`);
  L.push("");
  if (e.privatProzent > 0)
    L.push(`Zahlen deine Privatkunden die Umsatzsteuer zusätzlich (${e.satz} % höhere Preise) und kaufen gleich viel, sind es plus ${eur(v.vorteilRegelMitAufschlag)}.`);
  L.push(
    v.gleichstandProzent === null
      ? "Bei deinen Einkäufen lohnt sich die Umsatzsteuer sogar, wenn alle Kunden Privatkunden sind."
      : `Gleichstand: Bis etwa ${Math.floor(v.gleichstandProzent)} % Privatkundenanteil bleibt dir mit Umsatzsteuer mehr, darüber als Kleinunternehmer.`,
  );
  return L;
}

function schritte(e: StatusEingabe, st: KuStatus, v: Vergleich): string[] {
  const L: string[] = [];
  const neuMitUst = (st.art === "pflicht" || st.art === "bindung") && e.modus === "ku";
  const rhythmus =
    e.start === "vorher"
      ? `Voranmeldungen gibst du in der Regel vierteljährlich ab (§ 18 Abs. 2 UStG), die erste für das 1. Quartal bis 12.04.${J}.`
      : `Voranmeldungen gibst du als Gründer ${J} monatlich ab (§ 18 Abs. 2 Satz 4 UStG), die erste für Januar bis 10.02.${J}.`;
  if (e.start === "vorjahr" && e.modus === "ku" && e.umsatzVorjahr > 25000)
    L.push(`Achtung, schon ${V}: Im Gründungsjahr gilt die Grenze von 25.000 €. Der Umsatz, mit dem du sie überschritten hast, und alle danach sind bereits ${V} steuerpflichtig. Rechnungen und Voranmeldungen ab diesem Tag jetzt klären.`);
  if (e.start === "vorher" && e.modus === "ku" && e.umsatzVorjahr > 100000)
    L.push(`Achtung, schon ${V}: Ab dem Umsatz, mit dem du die 100.000 € überschritten hast, bist du bereits ${V} steuerpflichtig. Rechnungen und Voranmeldungen ab diesem Tag jetzt klären.`);
  if (neuMitUst) {
    L.push(`Rechnungen für Leistungen ab dem 1. Januar ${J} mit Umsatzsteuer schreiben und den Hinweis auf die Kleinunternehmerregelung streichen. Für Leistungen, die du ${V} noch steuerfrei ausgeführt hast, bleibt es dabei, auch wenn das Geld erst ${J} kommt (Abschn. 19.7 Abs. 1 UStAE).`);
    L.push("Preise für Privatkunden neu festlegen, bevor das Jahr beginnt: gleich lassen und die Steuer selbst tragen oder erhöhen. Laufende Verträge prüfen.");
    L.push(rhythmus);
    L.push(`Offene Einkäufe sortieren: Aus Leistungen, die du ab dem 1. Januar ${J} für steuerpflichtige Umsätze beziehst, ziehst du die Vorsteuer ab. Bei unverkaufter Ware und Geräten aus den Vorjahren § 15a UStG prüfen.`);
    L.push("Ist-Besteuerung beantragen, wenn du die Steuer erst zahlen willst, sobald der Kunde gezahlt hat (§ 20 UStG).");
  }
  if ((st.art === "pflicht" || st.art === "bindung") && e.modus !== "ku")
    L.push(`An deinen Rechnungen ändert sich nichts, du rechnest ${J} weiter mit Umsatzsteuer ab.`);
  if (st.art === "bindung")
    L.push(`Der Widerruf wirkt frühestens ab 1. Januar ${st.bis + 1} und muss vorher beim Finanzamt sein (Abschn. 19.3 Abs. 5 UStAE).`);
  if (st.art === "ku" || st.art === "ku-bis") {
    if (st.widerrufNoetig)
      L.push(`Deine fünf Jahre Bindung sind vorbei. Willst du ${J} wieder Kleinunternehmer sein, muss der Widerruf bis zum 31.12.${V} beim Finanzamt sein; rückwirkend geht er nicht (Abschn. 19.3 Abs. 5 UStAE).`);
    if (e.modus === "regel")
      L.push(`Die Befreiung gilt ${J} von selbst, ohne Antrag. Rechnest du in den Voranmeldungen trotzdem mit Umsatzsteuer weiter, wertet das Finanzamt das in der Regel als Verzicht, der fünf Jahre bindet (Abschn. 19.3 Abs. 1 UStAE). Entscheide dich also vor der ersten Rechnung im Januar.`);
    if (e.modus === "regel" || st.widerrufNoetig)
      L.push("Bei Geräten, für die du Vorsteuer abgezogen hast, zahlst du für jedes Jahr als Kleinunternehmer ein Fünftel zurück, wenn die Steuer je Gegenstand über 1.000 € lag und die fünf Jahre noch laufen (§ 15a UStG, § 44 UStDV).");
    if (v.vorteilRegel > 50 && st.widerrufNoetig)
      L.push("Ohne Widerruf läuft dein Verzicht Jahr für Jahr weiter, eine neue Fünfjahresfrist beginnt dabei nicht (Abschn. 19.3 Abs. 4 UStAE).");
    else if (v.vorteilRegel > 50 && st.art === "ku")
      L.push(`Wenn du verzichten willst: Der Verzicht für ${J} ist bis ${verzichtFrist(J)} möglich, formlos oder durch eine Voranmeldung mit Umsatzsteuer. Er bindet dich bis Ende ${J + 4}, also auch in Jahren mit weniger Einkäufen.`);
    L.push(`Auf jede Rechnung gehört ein Hinweis auf die Steuerbefreiung für Kleinunternehmer (§ 34a UStDV). Weise keine Umsatzsteuer aus: Was als Steuer auf der Rechnung an ein Unternehmen steht, schuldest du auch (§ 14c UStG).`);
  }
  if (st.art === "ku-bis") {
    L.push(`Bei gleichmäßigem Umsatz ab Januar überschreitest du die ${st.grenze.toLocaleString("de-DE")} € im ${MONATE[st.monat - 1]} ${J}. Schon der Umsatz, der die Grenze überschreitet, ist voll steuerpflichtig, nicht nur der Teil darüber (Abschn. 19.1 Abs. 2 UStAE).`);
    if (e.start === "jahr") L.push("Im Gründungsjahr gilt die Grenze von 25.000 €, nicht 100.000 € (Abschn. 19.1 Abs. 3 UStAE).");
    L.push("Rechnungsvorlage mit Umsatzsteuer vorbereiten und prüfen, ob du gleich ab Januar mit Umsatzsteuer rechnest. Das erspart den Wechsel mitten im Jahr.");
  }
  if (v.steuer13b > 0)
    L.push(
      st.art === "pflicht" || st.art === "bindung"
        ? "Rechnungen ausländischer Anbieter ohne Umsatzsteuer: Melde die 19 % in der Voranmeldung und zieh denselben Betrag dort als Vorsteuer ab (§ 13b, § 15 Abs. 1 UStG)."
        : "Für Leistungen ausländischer Anbieter ohne Umsatzsteuer gibst du auch als Kleinunternehmer eine Voranmeldung ab und zahlst die 19 % (§ 13b, § 18 Abs. 4a UStG).",
    );
  return L;
}

export function generate(d: ToolData): string {
  const e = statusEingabe(d);
  const st = kuStatus(e);
  const v = vergleiche(vergleichEingabe(d));
  const L: string[] = [];
  L.push(`KLEINUNTERNEHMER ${J}: DEIN ERGEBNIS`);
  L.push(`Erstellt mit dem kostenlosen Rechner von GründerX (gruenderx.de/kleinunternehmer-rechner), Rechtsstand ${KU_STAND}`);
  L.push("");
  L.push(statusSatz(st));
  if (st.art !== "ku-bis") L.push(vergleichSatz(st, v));
  L.push("");
  if (e.start !== "jahr" && e.umsatzVorjahr > 22500 && e.umsatzVorjahr <= 27500) {
    L.push(`Du liegst nah an der Grenze. Für ${V} zählt nur Geld, das bis zum 31.12.${V} bei dir eingeht, auch Anzahlungen. Verkäufe von Anlagevermögen zählen nicht mit (§ 19 Abs. 2 UStG).`);
    L.push("");
  }
  if (st.art !== "ku-bis") {
    L.push("DIE RECHNUNG");
    L.push(...rechnungZeilen(d, v));
    L.push("");
  }
  L.push("WAS DU JETZT TUST");
  schritte(e, st, v).forEach((x, i) => L.push(`${i + 1}. ${x}`));
  L.push("");
  L.push("WAS NICHT EINGERECHNET IST");
  L.push("- Einkommensteuer, Aufwand für Voranmeldungen und ein Steuerberater.");
  L.push("- Einfuhrumsatzsteuer und Einkäufe von Unternehmen aus anderen EU-Ländern ohne Umsatzsteuer.");
  L.push("- Kunden, die bei höheren Preisen weniger kaufen.");
  L.push("");
  L.push("Umsatz jeden Monat gegen die Grenze prüfen: Kleinunternehmer-Wächter in GründerX (gruenderx.de/tools/kleinunternehmer-waechter).");
  L.push("");
  L.push(DISCLAIMER);
  return L.join("\n");
}

// ---------- Rechenbeispiele der Seite (aus derselben Logik) ----------

const BEISPIELE: { name: string; e: VergleichEingabe }[] = [
  { name: "Shop für Privatkunden", e: { umsatz: 20000, privatProzent: 100, satz: 19, einkauf19: 5950, einkauf7: 0, ausland: 0, anschaffungUst: 0 } },
  { name: "Designerin für Firmen", e: { umsatz: 20000, privatProzent: 0, satz: 19, einkauf19: 2975, einkauf7: 0, ausland: 600, anschaffungUst: 0 } },
  { name: "Fotograf, halb privat", e: { umsatz: 23800, privatProzent: 50, satz: 19, einkauf19: 3570, einkauf7: 0, ausland: 500, anschaffungUst: 0 } },
  { name: "Gründer mit Werkstatt", e: { umsatz: 23800, privatProzent: 50, satz: 19, einkauf19: 17850, einkauf7: 0, ausland: 0, anschaffungUst: 0 } },
];
const mitVorzeichen = (n: number) => `${n >= 0 ? "+" : "−"}${eur(n)}`;
export const BEISPIEL_TABELLE = {
  kopf: ["Beispiel (Einnahmen im Jahr)", "Privatkunden", "Umsatzsteuer weg", "Vorsteuer und § 13b zurück", "Unterschied mit Umsatzsteuer"],
  zeilen: BEISPIELE.map(({ name, e }) => {
    const v = vergleiche(e);
    return [`${name} (${eur(e.umsatz)})`, `${e.privatProzent} %`, v.ustAusPrivat ? `−${eur(v.ustAusPrivat)}` : "0 €", `+${eur(v.vorsteuer + v.steuer13b)}`, mitVorzeichen(v.vorteilRegel)];
  }),
};
const B = BEISPIELE.map((x) => vergleiche(x.e));

export const STATUS_TABELLE = {
  kopf: [`Deine Lage Ende ${V}`, `Status ${J}`, "Grundlage"],
  zeilen: [
    [`Umsatz ${V} bis 25.000 €`, `Kleinunternehmer, solange du ${J} nicht über 100.000 € kommst`, "§ 19 Abs. 1 UStG"],
    [`Umsatz ${V} über 25.000 €`, `Umsatzsteuer ab 1. Januar ${J}, auch wenn ${J} weniger reinkommt`, "Abschn. 19.1 Abs. 2 UStAE"],
    [`${V} gegründet, Umsatz bis 25.000 €`, `Kleinunternehmer bis 100.000 €; nichts wird auf zwölf Monate hochgerechnet`, "Abschn. 19.1 Abs. 3 UStAE"],
    [`Gründung erst ${J}`, "Kleinunternehmer, solange du im Gründungsjahr nicht über 25.000 € kommst", "Abschn. 19.1 Abs. 3 UStAE"],
    [`Verzicht, der ab ${J - 4} oder später gilt`, "Umsatzsteuer, die fünf Jahre Bindung laufen noch", "§ 19 Abs. 3 UStG"],
  ],
};

const jahre = (von: number, bis: number) => Array.from({ length: bis - von + 1 }, (_, i) => bis - i);

export const kleinunternehmerRechnerConfig: ToolConfig = {
  slug: "kleinunternehmer-rechner",
  shortTitle: "Kleinunternehmer-Rechner",
  documentName: `Kleinunternehmer-Check ${J}`,
  icon: Calculator,
  accent: "from-sky-900 to-sky-700",
  badge: `Für ${J} · Stand ${KU_STAND}`,
  heroTitle: `Kleinunternehmer-Rechner ${J}: Bleibst du steuerfrei, und lohnt es sich?`,
  heroSubtitle: `Trag deinen Umsatz ${V} und deinen Plan für ${J} ein. Du siehst, ob die Kleinunternehmerregelung ab Januar noch gilt und wie viel Euro dich der Wechsel zur Umsatzsteuer kostet oder bringt. Ohne Anmeldung, die Angaben bleiben in deinem Browser.`,
  gated: false,
  resultFilename: `kleinunternehmer-check-${J}`,
  format: "rechner",
  steps: [
    {
      title: `Gilt die Regelung ${J}?`,
      subtitle: "Gründung, Umsatz und wie du heute abrechnest",
      fields: [
        {
          name: "start",
          label: "Seit wann bist du selbstständig?",
          type: "select",
          required: true,
          options: [
            { value: "vorher", label: `${V - 1} oder früher` },
            { value: "vorjahr", label: `Seit ${V}` },
            { value: "jahr", label: `Ich starte ${J}` },
          ],
        },
        {
          name: "umsatzVorjahr",
          label: `Umsatz ${V} in Euro`,
          type: "text",
          required: true,
          placeholder: "z. B. 23.400",
          condition: (d) => s(d, "start") !== "jahr",
          pruefe: betragFehler,
          help: `Geld, das bis zum 31.12.${V} eingeht, aus allen Tätigkeiten zusammen. Ohne Umsatzsteuer und ohne Verkäufe von Anlagevermögen wie Laptop oder Auto.`,
        },
        {
          name: "umsatzJahr",
          label: `Geplante Einnahmen ${J} in Euro`,
          type: "text",
          required: true,
          placeholder: "z. B. 24.000",
          pruefe: betragFehler,
          help: "Firmenkunden netto, Privatkunden mit dem Preis, den sie zahlen.",
        },
        {
          name: "modus",
          label: `Wie rechnest du ${V} ab?`,
          type: "radio",
          required: true,
          condition: (d) => s(d, "start") !== "jahr",
          options: [
            { value: "ku", label: "Als Kleinunternehmer, ohne Umsatzsteuer" },
            { value: "regel", label: "Mit Umsatzsteuer, weil ich über der Grenze lag" },
            { value: "verzicht", label: "Mit Umsatzsteuer, weil ich auf die Regelung verzichtet habe" },
          ],
        },
        {
          name: "verzichtAb",
          label: "Ab welchem Jahr gilt dein Verzicht?",
          type: "select",
          required: true,
          condition: (d) => s(d, "start") !== "jahr" && s(d, "modus") === "verzicht",
          options: [...jahre(J - 4, V).map((y) => ({ value: String(y), label: String(y) })), { value: String(J - 5), label: `${J - 5} oder früher` }],
          help: "Steht in deiner Erklärung ans Finanzamt oder ist das Jahr deiner ersten Voranmeldung mit Umsatzsteuer.",
        },
      ],
    },
    {
      title: "Was bleibt dir in Euro?",
      subtitle: `Kunden und Einkäufe ${J}; schätzen reicht, leere Felder zählen als 0`,
      fields: [
        {
          name: "privat",
          label: "Anteil der Kunden ohne Vorsteuerabzug in Prozent",
          type: "text",
          required: true,
          colSpan: 1,
          placeholder: "z. B. 60",
          pruefe: prozentFehler,
          help: "Privatleute, andere Kleinunternehmer, Arztpraxen, viele Vereine. Gemessen am Umsatz.",
        },
        {
          name: "satz",
          label: "Steuersatz auf deine Leistung",
          type: "select",
          required: true,
          colSpan: 1,
          options: [
            { value: "19", label: "19 % (Regelsatz)" },
            { value: "7", label: "7 % (z. B. Bücher, viele Lebensmittel)" },
          ],
          help: "Die Waren und Leistungen mit 7 % stehen in § 12 Abs. 2 UStG und der Anlage 2.",
        },
        {
          name: "einkauf19",
          label: `Einkäufe ${J} mit 19 % Umsatzsteuer, brutto`,
          type: "text",
          colSpan: 1,
          placeholder: "z. B. 4.500",
          pruefe: betragFehler,
          help: "Ware, Material, Geräte, Software, Telefon. Nur betrieblich, nur mit ausgewiesener Steuer.",
        },
        {
          name: "einkauf7",
          label: `Einkäufe ${J} mit 7 % Umsatzsteuer, brutto`,
          type: "text",
          colSpan: 1,
          placeholder: "z. B. 300",
          pruefe: betragFehler,
        },
        {
          name: "ausland",
          label: "Leistungen ausländischer Anbieter ohne Umsatzsteuer",
          type: "text",
          colSpan: 1,
          placeholder: "z. B. 600",
          pruefe: betragFehler,
          help: "Werbung, Software oder Plattformgebühren, auf deren Rechnung „Reverse Charge“ steht.",
        },
        {
          name: "anschaffung",
          label: "Umsatzsteuer aus einer größeren Anschaffung",
          type: "text",
          colSpan: 1,
          placeholder: "z. B. 1.900",
          pruefe: betragFehler,
          condition: (d) => s(d, "start") !== "jahr",
          help: `Nur ein Gegenstand, den du seit ${J - 4} nutzt und dessen Rechnung mehr als 1.000 € Umsatzsteuer enthält. Sonst leer lassen.`,
        },
      ],
    },
  ],
  generate,
  kurzantwort: {
    titel: `Kleinunternehmer ${J}: die Antwort in Kürze`,
    text: [
      `Kleinunternehmer bist du ${J}, wenn dein Umsatz ${V} höchstens 25.000 € betrug und ${J} nicht über 100.000 € steigt. Wer ${V} über 25.000 € lag, weist ab dem 1. Januar ${J} Umsatzsteuer aus, auch wenn das neue Jahr schwächer läuft. Eine Änderung der Grenzen für ${J} steht bis heute nicht im Gesetz (§ 19 UStG, abgerufen am ${KU_STAND}).`,
      `Ob sich die Regelung lohnt, hängt vor allem an deinen Kunden. Firmen holen sich die Umsatzsteuer zurück, für sie ist dein Nettopreis entscheidend. Bei Privatkunden gehen von 119 € Endpreis 19 € ans Finanzamt, sobald du umsatzsteuerpflichtig bist. Dagegen steht die Vorsteuer aus deinen Einkäufen.`,
    ],
    tabelle: STATUS_TABELLE,
    fussnote: `Umsatz heißt hier Gesamtumsatz nach § 19 Abs. 2 UStG: vereinnahmtes Geld ohne Umsatzsteuer, ohne Verkäufe von Anlagevermögen und ohne bestimmte steuerfreie Umsätze.`,
  },
  seoSections: [
    {
      heading: "So rechnet der Kleinunternehmer-Rechner",
      body: [
        `Im ersten Schritt prüft der Rechner deinen Status: Umsatz ${V} gegen 25.000 €, Plan ${J} gegen 100.000 €, im Gründungsjahr gegen 25.000 €. Hast du früher auf die Regelung verzichtet, zählt er außerdem die fünf Jahre Bindung.`,
        `Im zweiten Schritt vergleicht er zwei Fassungen desselben Jahres. Deine Einnahmen bleiben gleich, Privatkunden zahlen also denselben Endpreis. Mit Umsatzsteuer führst du daraus bei 19 % den Anteil 19/119 ab, bei 7 % den Anteil 7/107. Dafür bekommst du die Umsatzsteuer aus deinen Einkäufen zurück. Als Kleinunternehmer behältst du den ganzen Preis und trägst die Steuer auf Einkäufe selbst, weil der Vorsteuerabzug bei steuerfreien Umsätzen ausgeschlossen ist (§ 15 Abs. 2 UStG).`,
        `Ein Posten fehlt in vielen Vergleichen: Werbung, Software oder Plattformgebühren von Anbietern im Ausland. Auf diese Rechnungen schuldest du selbst 19 % Umsatzsteuer (§ 13b Abs. 5 UStG), auch als Kleinunternehmer (Abschn. 19.1 Abs. 1 UStAE). Bei 600 € Anzeigen im Jahr sind das 114 €. Mit Umsatzsteuer ziehst du denselben Betrag als Vorsteuer wieder ab, sodass er dich nichts kostet.`,
      ],
    },
    {
      heading: "Vier Rechenbeispiele: Wann lohnt sich die Kleinunternehmerregelung?",
      body: [
        `Die Werte sind frei gewählt und mit derselben Formel gerechnet wie dein Ergebnis oben. Plus heißt: Mit Umsatzsteuer bleibt mehr übrig. Minus heißt: Als Kleinunternehmer bleibt mehr übrig.`,
        `Beim Shop kostet die Umsatzsteuer ${eur(B[0].vorteilRegel)} im Jahr, weil fast jeder Euro von Privatleuten kommt. Die Designerin verliert als Kleinunternehmerin ${eur(B[1].vorteilRegel)}, denn ihren Firmenkunden ist es egal, ob Umsatzsteuer auf der Rechnung steht. Fotograf und Gründer haben dieselben Einnahmen und dieselben Kunden. Den Ausschlag gibt die Werkstatt für 17.850 €: In diesem Jahr lohnt sich die Umsatzsteuer, im nächsten ohne große Einkäufe vermutlich nicht mehr.`,
      ],
      tabelle: BEISPIEL_TABELLE,
    },
    {
      heading: `Über 25.000 € Umsatz ${V}: Was ab Januar ${J} anders ist`,
      body: [
        `Für den Wechsel brauchst du keinen Antrag, er kommt per Gesetz. Entscheidend ist, wann du die Leistung erbracht hast: Was du ${V} als Kleinunternehmer ausgeführt hast, bleibt steuerfrei, auch wenn der Kunde erst ${J} zahlt (Abschn. 19.7 Abs. 1 UStAE). Für Leistungen ab dem 1. Januar ${J} schreibst du Rechnungen mit Umsatzsteuer.`,
        `Voranmeldungen gibst du danach in der Regel vierteljährlich ab. Das 1. Quartal ist bis zum 12. April ${J} fällig, weil der 10. ein Samstag ist. Hast du ${V} oder ${J} gegründet, meldest du monatlich (§ 18 Abs. 2 Satz 4 UStG), zum ersten Mal bis zum 10. Februar. Eine Befreiung von den Voranmeldungen wegen kleiner Beträge gibt es im Jahr des gesetzlichen Wechsels in der Regel nicht (Abschn. 18.2 Abs. 2 UStAE).`,
        `An Firmenkunden darfst du ${J} weiter Papierrechnungen schicken und mit ihrer Zustimmung auch PDF, wenn dein Umsatz ${V} höchstens 800.000 € betrug (§ 27 Abs. 38 UStG). Ab ${J + 1} schickst du inländischen Firmen in der Regel eine E-Rechnung, solange du mit Umsatzsteuer abrechnest. Kleinunternehmer bleiben davon dauerhaft ausgenommen (§ 34a UStDV).`,
      ],
    },
    {
      heading: "Mitten im Jahr über 100.000 €: das Beispiel des Finanzministeriums",
      body: [
        `Die obere Grenze wirkt sofort. Das Bundesfinanzministerium rechnet es so vor: Ein Unternehmer hatte im Vorjahr 20.000 € Umsatz und steht im laufenden Jahr bei 80.000 €. Ein neuer Kunde bestellt für 40.000 € und zahlt sofort. Damit ist der ganze Auftrag steuerpflichtig, nicht nur die 20.000 € über der Grenze (Abschn. 19.1 Abs. 2 UStAE).`,
        `Auch ältere Leistungen können betroffen sein. Zahlt ein Kunde erst nach der Überschreitung, ist dieses Geld ebenfalls steuerpflichtig, selbst wenn die Leistung vorher erbracht war (Abschn. 19.7 Abs. 1 UStAE). Wer sich der Grenze nähert, vereinbart deshalb besser früh, dass Umsatzsteuer dazukommt, falls sie anfällt.`,
      ],
    },
    {
      heading: "Freiwillig mit Umsatzsteuer: Frist und Bindung",
      body: [
        `Zeigt dein Ergebnis ein Plus, kannst du auf die Regelung verzichten. Für ${J} geht das bis zum ${verzichtFrist(J)}, für ${V} noch bis zum ${verzichtFrist(V)} (§ 19 Abs. 3 UStG). Eine Form ist nicht vorgeschrieben. Oft reicht schon eine Voranmeldung mit Umsatzsteuer, sie gilt grundsätzlich als Verzicht.`,
        `Zurücknehmen kannst du ihn nicht, und er bindet mindestens fünf Kalenderjahre: Ein Verzicht ab ${J} gilt bis Ende ${J + 4}. Rechne deshalb auch ein normales Jahr durch, in dem keine große Anschaffung ansteht. Nach den fünf Jahren widerrufst du mit Wirkung zum nächsten Jahresanfang, rückwirkend geht es nicht. Wer ${J - 5} verzichtet hat und ${J} zurück will, muss den Widerruf bis Silvester ${V} abgeben.`,
      ],
    },
    {
      heading: "Geräte und Ware aus den Vorjahren: § 15a UStG",
      body: [
        `Beim Wechsel zählt auch, was du schon gekauft hast. Hast du als Kleinunternehmer ein Gerät angeschafft und nutzt es jetzt für steuerpflichtige Umsätze, bekommst du für jedes volle Jahr ein Fünftel der Umsatzsteuer zurück, bis fünf Jahre seit der ersten Nutzung um sind. Bei 1.900 € Umsatzsteuer sind das 380 € im Jahr. Voraussetzung ist, dass mehr als 1.000 € Steuer auf den einzelnen Gegenstand entfallen (§ 44 Abs. 1 UStDV).`,
        `Umgekehrt zahlst du ein Fünftel zurück, wenn du nach einem Vorsteuerabzug Kleinunternehmer wirst. Für Ware gilt eine eigene Regel: Bei ihr kommt es auf den Tag des Verkaufs an. Hast du sie als Kleinunternehmer gekauft und verkaufst sie mit Umsatzsteuer, kann die Steuer aus dem Einkauf nachträglich abziehbar werden (§ 15a Abs. 2 UStG).`,
      ],
    },
    {
      heading: "Kunden in Frankreich, Italien oder anderen EU-Ländern",
      body: [
        `Die deutsche Regelung befreit nur Umsätze, die in Deutschland steuerbar sind. Seit 2025 kannst du die Kleinunternehmer-Befreiung anderer EU-Länder mitnutzen, wenn dein Umsatz in der ganzen EU im Vorjahr und im laufenden Jahr höchstens 100.000 € beträgt. Dafür registrierst du dich beim Bundeszentralamt für Steuern und meldest vierteljährlich binnen eines Monats deine Umsätze (§ 19a UStG).`,
        `Jedes Land hat zusätzlich eigene Grenzen und Bedingungen. Italien nennt der EU-Kommission 85.000 € im Jahr und lässt nur natürliche Personen zu, eine UG oder GmbH also nicht. Welche Länder mitmachen und welche Grenzen dort gelten, steht im Portal der EU-Kommission, das unten verlinkt ist. Der Rechner prüft nur die deutsche Regelung.`,
      ],
    },
    {
      heading: "Typische Fehler",
      body: [
        `1. Das Gründungsjahr hochrechnen. Seit 2025 zählt nur, was wirklich eingegangen ist.`,
        `2. Im Gründungsjahr mit 100.000 € planen. Dort gilt die Grenze von 25.000 €.`,
        `3. Nebentätigkeiten getrennt zählen. Alle selbstständigen Umsätze einer Person werden addiert.`,
        `4. Umsatzsteuer auf die Rechnung schreiben, obwohl du Kleinunternehmer bist. Stellst du sie einem Unternehmen in Rechnung, schuldest du den Betrag dem Finanzamt (§ 14c Abs. 1 UStG).`,
        `5. Ausländische Werbe- und Softwarerechnungen übersehen. Auch Kleinunternehmer melden und zahlen darauf 19 % (§ 13b, § 18 Abs. 4a UStG).`,
      ],
    },
  ],
  links: [
    { to: "/ratgeber/kleinunternehmer-2026", label: "Kleinunternehmerregelung: Grenzen, Pflichten, Ausnahmen" },
    { to: "/tools/kleinunternehmer-waechter", label: "Kleinunternehmer-Wächter: Umsatz gegen die Grenze prüfen" },
    { to: "/steuertermine-2027", label: "Steuertermine 2027: Voranmeldung und Fristen" },
    { to: "/vorlagen/rechnung-kleinunternehmer", label: "Vorlage: Rechnung als Kleinunternehmer" },
    { to: "/tools/rechnungs-generator", label: "Rechnung mit Umsatzsteuer erstellen" },
    { to: "/tools/ust-voranmeldung", label: "USt-Voranmeldung in ELSTER Schritt für Schritt" },
    { to: "/dauerfristverlaengerung", label: "Dauerfristverlängerung 2027: einen Monat mehr Zeit für die Voranmeldung" },
    { to: "/tools/ust-rechner", label: "Umsatzsteuer-Rechner: netto und brutto umrechnen" },
    { to: "/ust-id-beantragen", label: "USt-IdNr. beantragen" },
    { to: "/tools/stundensatz-rechner", label: "Stundensatz-Rechner für Selbstständige" },
    { to: "/ratgeber/kleingewerbe-anmelden", label: "Kleingewerbe anmelden: Ablauf und Kosten" },
  ],
  quellen: [
    { label: "§ 19 UStG – Kleinunternehmer: Grenzen, Gesamtumsatz, Verzicht", url: Q.ustg19 },
    { label: "BMF-Schreiben vom 18.03.2025 – Sonderregelung für Kleinunternehmer (Abschn. 15a.2, 18.2, 19.1 bis 19a.4 UStAE)", url: Q.bmf },
    { label: "§ 12 UStG – Steuersätze 19 % und 7 %", url: Q.ustg12 },
    { label: "§ 13b UStG – Leistungsempfänger als Steuerschuldner", url: Q.ustg13b },
    { label: "§ 14c UStG – Unrichtiger Steuerausweis", url: Q.ustg14c },
    { label: "§ 15 UStG – Vorsteuerabzug", url: Q.ustg15 },
    { label: "§ 15a UStG – Berichtigung des Vorsteuerabzugs", url: Q.ustg15a },
    { label: "§ 44 UStDV – Grenze von 1.000 € bei der Berichtigung", url: Q.ustdv44 },
    { label: "§ 18 UStG – Voranmeldungen, Gründer, § 13b-Fälle", url: Q.ustg18 },
    { label: "§ 20 UStG – Ist-Besteuerung auf Antrag", url: Q.ustg20 },
    { label: "§ 27 Abs. 38 UStG – Übergangsregel zur E-Rechnung", url: Q.ustg27 },
    { label: "§ 34a UStDV – Rechnungen von Kleinunternehmern", url: Q.ustdv34a },
    { label: "§ 19a UStG – Meldeverfahren für andere EU-Länder", url: Q.ustg19a },
    { label: "BZSt: EU-Kleinunternehmerregelung", url: Q.bzstEuKu },
    { label: "EU-Kommission: nationale Regeln für Kleinunternehmer", url: Q.euKmu },
    { label: "EU-Kommission: Kleinunternehmerregelung in Italien", url: Q.euItalien },
  ],
  stand: KU_STAND,
  seo: {
    title: `Kleinunternehmer-Rechner ${J}: Status und Vorteil in €`,
    description: `Kleinunternehmer-Rechner ${J}: prüfen, ob die 25.000-€-Grenze hält, und in Euro sehen, ob sich Regelung oder Umsatzsteuer lohnt. Kostenlos, ohne Konto.`,
    keywords: `kleinunternehmer rechner, kleinunternehmer rechner ${J}, kleinunternehmerregelung ${J}, kleinunternehmergrenze ${J}, kleinunternehmer oder regelbesteuerung rechner, lohnt sich kleinunternehmerregelung, verzicht kleinunternehmerregelung frist`,
    faqs: [
      {
        q: `Wie hoch ist die Kleinunternehmergrenze ${J}?`,
        a: `25.000 € Umsatz im Vorjahr ${V} und 100.000 € im laufenden Jahr ${J} (§ 19 Abs. 1 UStG). Beide Bedingungen müssen erfüllt sein. Wer ${J} gründet, darf im Gründungsjahr höchstens 25.000 € umsetzen. Eine Änderung für ${J} steht nicht im Gesetz (Stand ${KU_STAND}).`,
      },
      {
        q: `Ich hatte ${V} mehr als 25.000 € Umsatz. Was passiert ${J}?`,
        a: `Ab dem 1. Januar ${J} bist du umsatzsteuerpflichtig, auch wenn du ${J} weniger einnimmst. Leistungen, die du ${V} noch als Kleinunternehmer ausgeführt hast, bleiben steuerfrei, selbst wenn der Kunde später zahlt. Ausnahme: Du lagst ${V} schon über 100.000 € oder im Gründungsjahr über 25.000 €, dann gilt die Steuerpflicht ab diesem Umsatz.`,
      },
      {
        q: "Wann lohnt sich die Kleinunternehmerregelung nicht?",
        a: "Wenn deine Kunden überwiegend Firmen mit Vorsteuerabzug sind oder du viel einkaufst. Dann trägst du als Kleinunternehmer die Umsatzsteuer aus deinen Einkäufen selbst, ohne dass deine Kunden etwas davon haben. Den Gleichstand rechnet dir das Tool als Privatkundenanteil aus.",
      },
      {
        q: "Zählt der Umsatz brutto oder netto?",
        a: "Es zählt das vereinnahmte Entgelt ohne Umsatzsteuer. Wer als Kleinunternehmer abrechnet, weist keine Umsatzsteuer aus, dort zählt also der volle Rechnungsbetrag. Es kommt auf den Geldeingang an, nicht auf das Rechnungsdatum. Verkäufe von Anlagevermögen bleiben außen vor (§ 19 Abs. 2 UStG).",
      },
      {
        q: "Bis wann kann ich auf die Kleinunternehmerregelung verzichten?",
        a: `Bis zum letzten Tag im Februar des zweiten Folgejahres: für ${V} bis ${verzichtFrist(V)}, für ${J} bis ${verzichtFrist(J)} (§ 19 Abs. 3 UStG). Der Verzicht ist unwiderruflich und bindet mindestens fünf Kalenderjahre.`,
      },
      {
        q: "Muss ich als Kleinunternehmer Umsatzsteuer auf Google- oder Meta-Anzeigen zahlen?",
        a: "Ja, wenn der Anbieter im Ausland sitzt und ohne Umsatzsteuer an dich als Unternehmer abrechnet. Dann schuldest du 19 % selbst und gibst dafür eine Voranmeldung ab (§ 13b, § 18 Abs. 4a UStG). Zurückholen kannst du sie als Kleinunternehmer nicht.",
      },
      {
        q: "Wird mein Umsatz im Gründungsjahr auf zwölf Monate hochgerechnet?",
        a: "Nein. Maßgeblich ist allein der tatsächliche Umsatz des Gründungsjahres, und die Grenze liegt in diesem Jahr bei 25.000 € (Abschn. 19.1 Abs. 3 UStAE, BMF-Schreiben vom 18.03.2025).",
      },
    ],
  },
};
