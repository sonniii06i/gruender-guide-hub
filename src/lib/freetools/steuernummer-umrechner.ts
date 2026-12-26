import { ArrowLeftRight } from "@/components/icons/gx";
import { type ToolConfig, type ToolData, s, DISCLAIMER } from "./types";
import { FINANZAEMTER, FINANZAMT_DATENSTAND } from "@/lib/finanzaemter";
import {
  LAENDER,
  LAND_CODES,
  STNR_STAND,
  type LandCode,
  type Pruefung,
  bescheidFormat,
  istBundformat,
  werteAus,
  ziffern,
} from "@/lib/steuernummer";

// Steuernummer-Umrechner (Gratis-Tool, 24.12.2026): Bescheidnummer ↔ 13 Stellen (ELSTER-Format), Prüfziffer und
// Finanzamt. Rechenlogik und Quelle: lib/steuernummer.ts, Finanzämter: lib/finanzaemter.ts. Abgrenzung: Wie man eine
// Steuernummer bekommt, erklärt /ratgeber/steuernummer-beantragen; USt-IdNrn prüft /ust-id-beantragen.

export const Q = {
  elsterPruefung: "https://download.elster.de/download/schnittstellen/Pruefung_der_Steuer_und_Steueridentifikatsnummer.pdf",
  finanzaemter: "https://download.elster.de/download/schnittstellen/Finanzamtsdaten.xlsx",
  ao139a: "https://www.gesetze-im-internet.de/ao_1977/__139a.html",
  ao139b: "https://www.gesetze-im-internet.de/ao_1977/__139b.html",
  ao139c: "https://www.gesetze-im-internet.de/ao_1977/__139c.html",
  ustg14: "https://www.gesetze-im-internet.de/ustg_1980/__14.html",
  ustg27a: "https://www.gesetze-im-internet.de/ustg_1980/__27a.html",
  bzstWid: "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Wirtschafts-Identifikationsnummer/wirtschaftsidentifikationsnummer_node.html",
};

const landCode = (d: ToolData): LandCode | undefined => {
  const c = s(d, "land");
  return c in LAENDER ? (c as LandCode) : undefined;
};
const istUstId = (v: string) => /^\s*DE[\s\d-]+$/i.test(v);

function nummerFehler(v: string): string | null {
  if (istUstId(v)) return null;
  const n = ziffern(v).length;
  if (n === 0) return "Bitte die Steuernummer mit Ziffern eingeben, zum Beispiel 93/815/08150.";
  if (n < 7) return `Das sind nur ${n} Ziffern. Eine Steuernummer hat auf dem Bescheid 10 oder 11, im ELSTER-Format 13.`;
  if (n > 13) return `Das sind ${n} Ziffern. Eine Steuernummer hat höchstens 13. Bei der Grundsteuer verlangen viele Bundesländer ein längeres Aktenzeichen, das lässt sich hier nicht umrechnen.`;
  return null;
}

function finanzamtZeile(p: Pruefung): string {
  const nr = p.dreizehn.slice(0, 4);
  if (p.testFinanzamt) return `Finanzamt: ${nr} ist ein Test- oder Schulungsfinanzamt. Auf einem echten Bescheid steht diese Nummer nicht.`;
  return p.finanzamt ? `Finanzamt: ${p.finanzamt} (Finanzamtsnummer ${nr})` : `Finanzamt: ${nr} ist in der ELSTER-Liste nicht enthalten`;
}

export function generate(d: ToolData): string {
  const eingabe = s(d, "nummer");
  const r = werteAus(eingabe, landCode(d));
  const T: string[] = [];
  const fuss = () => {
    T.push("");
    T.push(`Geprüft nach der ELSTER-Spezifikation vom 16.11.2026 und der Finanzamtsliste mit Datenstand ${FINANZAMT_DATENSTAND}.`);
    T.push("Erstellt mit dem kostenlosen Umrechner von GründerX (gruenderx.de/steuernummer-umrechner).");
    T.push("");
    T.push(DISCLAIMER);
    return T.join("\n");
  };

  if (r.art === "ustId") {
    T.push("DAS IST KEINE STEUERNUMMER");
    T.push(`${eingabe} beginnt mit DE. So sehen die Umsatzsteuer-Identifikationsnummer (DE und 9 Ziffern) und die Wirtschafts-Identifikationsnummer (DE, 9 Ziffern und 5 weitere nach einem Bindestrich) aus.`);
    T.push("Beide haben im ganzen Land denselben Aufbau, umzurechnen gibt es nichts. Eine USt-IdNr prüfst du auf gruenderx.de/ust-id-beantragen.");
    return fuss();
  }
  if (r.art === "idNr") {
    T.push("DAS IST DEINE STEUER-ID, KEINE STEUERNUMMER");
    T.push(`${eingabe} hat Aufbau und Prüfziffer einer Steueridentifikationsnummer (11 Ziffern, vom Bundeszentralamt für Steuern).`);
    T.push("Sie gilt bundesweit und lässt sich nicht in eine Steuernummer umrechnen. Die Steuernummer vergibt dein Finanzamt, sie steht auf dem Steuerbescheid.");
    return fuss();
  }
  const p = r.pruefung;
  if (r.art === "fehler" || !p) {
    T.push("SO LÄSST SICH DIE NUMMER NICHT UMRECHNEN");
    T.push(r.fehler ?? "Die Nummer passt zu keinem Aufbau.");
    if (r.laender?.length) T.push(`Vollständig passen würde sie zu: ${r.laender.map((c) => LAENDER[c].name).join(", ")}. Ist das Bundesland richtig gewählt?`);
    return fuss();
  }

  if (!p.ok) T.push("VORSICHT, DIESE NUMMER STIMMT SO NICHT");
  else T.push(r.art === "zuBund" ? "DEINE STEUERNUMMER MIT 13 STELLEN" : "DEINE STEUERNUMMER WIE AUF DEM BESCHEID");
  const bescheid = r.bescheid ?? "nicht bestimmbar";
  T.push(r.art === "zuBund" ? p.dreizehn : bescheid);
  T.push("");
  T.push("ALLE SCHREIBWEISEN");
  T.push(`- ELSTER-Format, 13 Stellen: ${p.dreizehn}`);
  T.push(`- Ohne die eingeschobene 0, 12 Stellen: ${p.dreizehn.slice(0, 4)}${p.dreizehn.slice(5)}`);
  T.push(`- Auf dem Bescheid: ${bescheid}`);
  if (p.land === "HE" && r.bescheid) T.push(`- Hessen ohne die führende 0: ${r.bescheid.slice(1)}`);
  T.push("");
  T.push("DIE PRÜFUNG");
  if (p.ok) {
    T.push(`- Aufbau und Prüfziffer (${p.dreizehn[12]}) stimmen.`);
  } else {
    for (const f of p.fehler) T.push(`- ${f}`);
    if (p.land && !p.pruefzifferOk) T.push(`- Die Prüfziffer ${p.dreizehn[12]} passt nicht zu den übrigen Stellen. Mindestens eine Ziffer ist falsch oder vertauscht${r.art === "zuBund" ? ", oder das Bundesland ist falsch gewählt" : ""}. Vergleich die Nummer Stelle für Stelle mit dem Bescheid.`);
  }
  if (p.land) T.push(`- Bundesland: ${LAENDER[p.land].name}`);
  T.push(`- ${finanzamtZeile(p)}`);
  if (!p.ok && r.laender?.length) T.push(`- Vollständig passen würde die Nummer zu: ${r.laender.map((c) => LAENDER[c].name).join(", ")}. Maßgeblich ist das Bundesland des Finanzamts.`);
  T.push("");
  if (p.ok) {
    T.push("WAS DAS HEISST");
    T.push("Die Nummer ist richtig aufgebaut. Ob sie vergeben ist und zu wem sie gehört, weiß nur das Finanzamt.");
    if (r.laender?.length) {
      const andere = r.laender.map((c) => LAENDER[c].name).join(", ");
      T.push(`Achtung: Dieselben Ziffern passen auch zu ${andere}. Vergleich deshalb das Finanzamt oben mit dem auf deinem Bescheid. Steht dort ein anderes, wähl das andere Bundesland.`);
    }
  } else {
    T.push("SO GEHT ES WEITER");
    T.push("Schick mit dieser Nummer noch nichts ab. Findest du keinen Tippfehler, frag das Finanzamt, das auf dem Bescheid steht.");
  }
  return fuss();
}

// ---------- Tabellen der Seite (aus derselben Logik) ----------

/** Beispielnummern der Spezifikation (Tabelle 4-1); sie gehören zu Test- und Schulungsfinanzämtern. */
export const BEISPIELE: Record<LandCode, string> = {
  BW: "2866081508156", BY: "9198081508152", BE: "1197081508154", BB: "3098081508157", HB: "2497012301233",
  HH: "2293081508150", HE: "2653081508158", MV: "4098081508157", NI: "2388081508158", NW: "5400081508159",
  RP: "2799081508152", SL: "1096081508187", SN: "3248081508156", ST: "3198081508152", SH: "2138081508154", TH: "4198081508152",
};
export const LAENDER_TABELLE = {
  kopf: ["Bundesland", "Auf dem Bescheid", "Mit 13 Stellen"],
  zeilen: LAND_CODES.map((c) => [LAENDER[c].name, bescheidFormat(BEISPIELE[c]) ?? "–", BEISPIELE[c]]),
};
export const NUMMERN_TABELLE = {
  kopf: ["Nummer", "Aufbau", "Von wem", "Ändert sie sich?"],
  zeilen: [
    ["Steuernummer", "10 oder 11 Ziffern, im ELSTER-Format 13", "Finanzamt", "Ja, mit dem zuständigen Finanzamt"],
    ["Steuer-ID (IdNr)", "11 Ziffern", "Bundeszentralamt für Steuern", "Nein, sie ist dauerhaft (§ 139a AO)"],
    ["USt-IdNr", "DE + 9 Ziffern", "Bundeszentralamt für Steuern, auf Antrag", "Unabhängig vom Finanzamt"],
    ["W-IdNr", "DE + 9 Ziffern + 5 Stellen, z. B. -00001", "Bundeszentralamt für Steuern, ohne Antrag", "Nein, auch nicht bei neuem Firmensitz"],
  ],
};

export const steuernummerUmrechnerConfig: ToolConfig = {
  slug: "steuernummer-umrechner",
  shortTitle: "Steuernummer-Umrechner",
  documentName: "Steuernummer-Umrechnung",
  knopf: "Steuernummer umrechnen",
  icon: ArrowLeftRight,
  accent: "from-emerald-900 to-emerald-700",
  badge: `Alle 16 Bundesländer · Stand ${STNR_STAND}`,
  heroTitle: "Steuernummer-Umrechner: vom Bescheid zu 13 Stellen und zurück",
  heroSubtitle:
    "Gib deine Steuernummer so ein, wie sie auf dem Bescheid steht, oder die 13-stellige aus ELSTER. Du bekommst die andere Schreibweise, dein Finanzamt und die Prüfung, ob die Prüfziffer stimmt. Die Nummer bleibt in deinem Browser.",
  gated: false,
  resultFilename: "steuernummer-umrechnung",
  format: "rechner",
  steps: [
    {
      title: "Deine Steuernummer",
      subtitle: "Vom Steuerbescheid oder aus ELSTER, mit oder ohne Schrägstriche",
      fields: [
        {
          name: "nummer",
          label: "Steuernummer",
          type: "text",
          required: true,
          placeholder: "z. B. 93/815/08150 oder 2293081508150",
          pruefe: nummerFehler,
          help: "Vom Bescheid sind es 10 oder 11 Ziffern, im ELSTER-Format 13. Die Richtung erkennt der Umrechner selbst.",
        },
        {
          name: "land",
          label: "Bundesland deines Finanzamts",
          type: "select",
          required: true,
          condition: (d) => !istBundformat(s(d, "nummer")) && !istUstId(s(d, "nummer")),
          options: LAND_CODES.map((c) => ({ value: c, label: LAENDER[c].name })),
          help: "Es zählt das Finanzamt auf dem Bescheid, auch wenn du inzwischen woanders wohnst. Bei 13 Stellen steckt das Land schon in der Nummer.",
        },
      ],
    },
  ],
  generate,
  kurzantwort: {
    titel: "Steuernummer umrechnen: die Antwort in Kürze",
    text: [
      "Die 13-stellige Steuernummer ist dieselbe Nummer wie auf deinem Bescheid, nur anders geschrieben. Vorn stehen vier Stellen für das Finanzamt, dann folgt immer eine 0, danach Bezirk, Unterscheidungsnummer und Prüfziffer. Aus 93/815/08150 in Hamburg wird 2293081508150: die 22 für Hamburg, die 93 vom Bescheid, die 0 und der Rest ohne Schrägstriche.",
      "Wie viele Stellen vorn fehlen, hängt vom Bundesland ab. In der Tabelle steht je Land ein Beispiel aus der Spezifikation von ELSTER.",
    ],
    tabelle: LAENDER_TABELLE,
    fussnote: "Die Beispielnummern gehören zu Test- und Schulungsfinanzämtern, also zu keiner echten Person oder Firma.",
  },
  seoSections: [
    {
      heading: "So wird aus der Bescheidnummer die 13-stellige",
      body: [
        "Auf dem Bescheid druckt jedes Bundesland seine eigene Schreibweise, mit Schrägstrichen, mit Leerzeichen oder in Baden-Württemberg mit nur einem Schrägstrich. ELSTER arbeitet bundesweit und braucht deshalb die volle Finanzamtsnummer. Programme, die Daten über ELSTER ans Finanzamt schicken, rechnen mit diesem Format.",
        "Von Hand geht es in drei Schritten. Erstens lässt du Schrägstriche und Leerzeichen weg. Zweitens setzt du die fehlenden Stellen des Bundeslands davor: 28 in Baden-Württemberg, 9 in Bayern, 11 in Berlin, 24 in Bremen, 22 in Hamburg, 26 in Hessen, 23 in Niedersachsen, 5 in Nordrhein-Westfalen, 27 in Rheinland-Pfalz, 21 in Schleswig-Holstein, 1 im Saarland, 3 in Brandenburg, Sachsen und Sachsen-Anhalt, 4 in Mecklenburg-Vorpommern und Thüringen. Drittens schiebst du nach den ersten vier Stellen eine 0 ein.",
        "Beispiel Bayern: 198/815/08152 wird zu 19881508152, mit der 9 davor zu 919881508152 und mit der eingeschobenen 0 zu 9198081508152. Beispiel Nordrhein-Westfalen: 400/8150/8159 wird zu 5400081508159. Dort hat der Bezirk vier Stellen und die Unterscheidungsnummer drei, die 0 steht trotzdem an fünfter Stelle.",
        "Manche Programme fragen nach zwölf Stellen. Das ist dieselbe Nummer ohne die eingeschobene 0. Der Umrechner zeigt dir beide.",
      ],
    },
    {
      heading: "Was die Prüfziffer verrät",
      body: [
        "Die letzte Stelle jeder Steuernummer ist aus den übrigen berechnet. Passt sie nicht, ist mindestens eine Ziffer falsch oder du hast das falsche Bundesland gewählt. Der Umrechner rechnet sie nach dem Verfahren nach, das die Finanzverwaltung für dein Land vorgibt.",
        "So sieht die Rechnung in Bayern aus, mit der Beispielnummer 9198081508152: Jede der ersten zwölf Stellen wird mit einem festen Faktor malgenommen (0, 5, 4, 3, 0, 2, 7, 6, 5, 4, 3, 2). Die Summe ist 163, die nächste durch 11 teilbare Zahl 165. Die Differenz ist 2, und 2 ist auch die letzte Stelle.",
        "Dieses 11er-Verfahren nutzen zwölf Länder mit eigenen Faktoren, Nordrhein-Westfalen nimmt dabei den Rest der Teilung durch 11. In Berlin entscheiden Finanzamt und Bezirk darüber, welche von zwei Faktorreihen gilt. Baden-Württemberg, Hessen und Schleswig-Holstein rechnen nach dem 2er-Verfahren, Rheinland-Pfalz nach einem abgewandelten 11er-Verfahren. Käme eine zweistellige Prüfziffer heraus, vergibt das Finanzamt die Nummer gar nicht.",
        "Eine passende Prüfziffer heißt, dass die Nummer richtig aufgebaut ist. Ob es sie gibt und wem sie gehört, kann nur das Finanzamt sagen.",
      ],
    },
    {
      heading: "Warum das richtige Bundesland so wichtig ist",
      body: [
        "Ein falsch gewähltes Bundesland fällt an der Prüfziffer oft nicht auf. Baden-Württemberg, Hessen und Schleswig-Holstein rechnen mit denselben Faktoren, ebenso Bayern, das Saarland und die ostdeutschen Länder ohne Berlin. Die Ziffern vom Bescheid ergeben dann in zwei Ländern eine gültige 13-stellige Nummer, aber für zwei verschiedene Finanzämter.",
        "Wir haben das am 24.12.2026 mit rund 79.000 zufällig erzeugten, gültigen Nummern über alle Finanzämter der ELSTER-Liste durchgerechnet. Etwa 40 Prozent davon passten auch zu mindestens einem weiteren Bundesland. Echte Nummern sind nicht zufällig verteilt, der Anteil ist also nur ein Anhaltspunkt.",
        "Deshalb nennt dir der Umrechner das Finanzamt mit Namen und sagt dazu, wenn ein zweites Land infrage kommt. Steht auf deinem Bescheid ein anderes Finanzamt, wähl das andere Bundesland.",
      ],
    },
    {
      heading: "Welches Finanzamt steckt in der Nummer?",
      body: [
        `Die ersten vier Stellen sind die Bundesfinanzamtsnummer. Der Umrechner schlägt sie in der Liste nach, die ELSTER veröffentlicht (${FINANZAEMTER.size} Finanzämter, Datenstand ${FINANZAMT_DATENSTAND}). Steht eine Nummer nicht darin, ist meist die Eingabe oder das Bundesland falsch. Ämter, die nur für Steuerfahndung oder Großbetriebsprüfung zuständig sind, können ebenfalls fehlen.`,
        "Sieben Kölner Finanzämter führt die Liste bereits mit neuem Namen, zum Beispiel Köln (5214) mit dem Zusatz „bis 29.01.2027: Köln-Altstadt“. Die vier Stellen in der Steuernummer sind dieselben wie vorher.",
        "Weil das Finanzamt Teil der Nummer ist, bekommst du eine neue Steuernummer, wenn ein anderes Finanzamt für dich zuständig wird. Dann gehören Rechnungsvorlage, Website und Buchhaltung angepasst.",
      ],
    },
    {
      heading: "Steuernummer, Steuer-ID, USt-IdNr, W-IdNr",
      body: [
        "Vier Nummern, die oft verwechselt werden. Umrechnen lässt sich nur die Steuernummer, denn nur sie hat zwei Schreibweisen.",
        "Auf Rechnungen gehört die Steuernummer, die dir das Finanzamt erteilt hat, oder deine USt-IdNr (§ 14 Abs. 4 Satz 1 Nr. 2 UStG). Mit einer USt-IdNr musst du die Steuernummer also auf keine Rechnung schreiben. Die Steuer-ID gehört dort nicht hin, sie ist deine persönliche Nummer.",
        "Das Bundeszentralamt für Steuern schreibt, dass die W-IdNr die Steuernummer nach einer Übergangsphase ablösen soll. Bis dahin gelten beide nebeneinander, und in Steuererklärungen bleibt die W-IdNr freiwillig, bis alle eine haben.",
      ],
      tabelle: NUMMERN_TABELLE,
    },
    {
      heading: "Typische Fehler",
      body: [
        "1. Die Steuer-ID eintragen. Sie hat 11 Ziffern, genau wie eine Steuernummer aus Bayern oder Nordrhein-Westfalen. Der Umrechner erkennt sie an ihrer eigenen Prüfziffer.",
        "2. In Hessen die 0 vorn mitzählen. Auf dem Bescheid steht 053 815 08158, in der 13-stelligen Nummer folgt auf die 26 direkt die 53. Viele lassen die 0 weg, beides ist hier in Ordnung.",
        "3. In Bayern das Finanzamt vergessen. Manche Ämter drucken nur Bezirk und Nummer, etwa 815/08152. Die drei Stellen des Finanzamts musst du dann davorsetzen.",
        "4. Das Bundesland der eigenen Wohnung wählen. Es zählt das Land des Finanzamts, das den Bescheid geschickt hat.",
        "5. Alte Bescheide abtippen. Rheinland-Pfalz schrieb früher 99/815/0815/2, heute 99/815/08152. Schleswig-Holstein nutzte Leerzeichen und nimmt jetzt Schrägstriche. Die Ziffern sind gleich geblieben.",
        "6. Das Aktenzeichen der Grundsteuer umrechnen wollen. In den meisten Bundesländern ist es länger und hat einen eigenen Aufbau.",
      ],
    },
  ],
  links: [
    { to: "/ratgeber/steuernummer-beantragen", label: "Steuernummer beantragen: Ablauf für Gründer" },
    { to: "/tools/fse-wizard", label: "Fragebogen zur steuerlichen Erfassung ausfüllen" },
    { to: "/elster-zertifikat-beantragen", label: "ELSTER-Zertifikat beantragen" },
    { to: "/ust-id-beantragen", label: "USt-IdNr beantragen und prüfen" },
    { to: "/tools/rechnungs-generator", label: "Rechnung mit Steuernummer erstellen" },
    { to: "/tools/ust-voranmeldung", label: "USt-Voranmeldung in ELSTER Schritt für Schritt" },
    { to: "/steuertermine-2027", label: "Steuertermine 2027 auf einen Blick" },
    { to: "/kleinunternehmer-rechner", label: "Kleinunternehmer-Rechner 2027" },
  ],
  quellen: [
    { label: "ELSTER / Bayerisches Landesamt für Steuern: Prüfung der Steuer- und Steueridentifikationsnummer (Stand 16.11.2026, PDF)", url: Q.elsterPruefung },
    { label: `ELSTER: Finanzamtsdaten (Datenstand ${FINANZAMT_DATENSTAND}, Excel)`, url: Q.finanzaemter },
    { label: "§ 14 UStG – Steuernummer oder USt-IdNr auf der Rechnung", url: Q.ustg14 },
    { label: "§ 27a UStG – Umsatzsteuer-Identifikationsnummer", url: Q.ustg27a },
    { label: "§ 139a AO – Identifikationsmerkmal", url: Q.ao139a },
    { label: "§ 139b AO – Identifikationsnummer", url: Q.ao139b },
    { label: "§ 139c AO – Wirtschafts-Identifikationsnummer", url: Q.ao139c },
    { label: "BZSt: Wirtschafts-Identifikationsnummer, Aufbau und Einführung", url: Q.bzstWid },
  ],
  stand: STNR_STAND,
  seo: {
    title: "Steuernummer-Umrechner: 13-stellig und zurück, mit Prüfung",
    description:
      "Steuernummer vom Bescheid in 13 Stellen für ELSTER umrechnen und zurück, für alle 16 Bundesländer. Mit Prüfziffer und Finanzamt. Kostenlos, ohne Konto.",
    keywords:
      "steuernummer umrechner, steuernummer umrechnen, 13 stellige steuernummer ermitteln, steuernummer 13 stellig, steuernummer prüfen, bundeseinheitliche steuernummer, steuernummer aufbau, elster steuernummer format",
    faqs: [
      {
        q: "Wie bekomme ich meine 13-stellige Steuernummer?",
        a: "Du rechnest sie aus der Nummer auf dem Bescheid um, beantragen musst du nichts. Trennzeichen weglassen, die Stellen deines Bundeslands davorsetzen, nach der vierten Stelle eine 0 einschieben. Aus 93/815/08150 in Hamburg wird 2293081508150.",
      },
      {
        q: "Wie viele Ziffern hat eine Steuernummer?",
        a: "Auf dem Bescheid 10 in Baden-Württemberg, Berlin, Bremen, Hamburg, Niedersachsen, Rheinland-Pfalz und Schleswig-Holstein, sonst 11. In Hessen ist die erste der 11 Ziffern eine 0, die oft weggelassen wird. Im ELSTER-Format sind es immer 13.",
      },
      {
        q: "Kann ich online prüfen, ob eine Steuernummer echt ist?",
        a: "Prüfen lässt sich, ob Aufbau, Finanzamt und Prüfziffer stimmen. Das fängt Tippfehler. Ob die Nummer vergeben ist und wem sie gehört, weiß nur das Finanzamt. Bei Geschäftspartnern hilft die USt-IdNr weiter, die du beim Bundeszentralamt für Steuern abfragen kannst.",
      },
      {
        q: "Ist die Steuernummer dasselbe wie die Steuer-ID?",
        a: "Nein. Die Steuer-ID hat 11 Ziffern, kommt vom Bundeszentralamt für Steuern und ist dauerhaft (§§ 139a, 139b AO). Die Steuernummer vergibt dein Finanzamt, und sie ändert sich, wenn ein anderes Finanzamt zuständig wird.",
      },
      {
        q: "Welche Schreibweise gehört auf die Rechnung?",
        a: "Das Gesetz verlangt die vom Finanzamt erteilte Steuernummer oder die USt-IdNr (§ 14 Abs. 4 Satz 1 Nr. 2 UStG). Eine bestimmte Schreibweise nennt es nicht. Nimm am besten die Nummer so, wie sie auf deinem Bescheid steht.",
      },
      {
        q: "Werden meine Eingaben gespeichert?",
        a: "Nein. Die Umrechnung läuft in deinem Browser, die Nummer wird nicht übertragen. Eine E-Mail-Adresse oder ein Konto brauchst du nicht.",
      },
    ],
  },
};
