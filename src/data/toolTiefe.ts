/**
 * Textteil je Tool-Landing (/tools/:slug), Top-1-Programm Punkt 3 „Tools zu Textseiten ausbauen“:
 * Antwort zuerst mit Stand und Autor, Tabelle, Beispiel, ehrliche Einwände, Quellen, eigene Fragen.
 * Nur für Tools mit Eintrag hier; alle anderen Tool-Seiten bleiben unverändert.
 *
 * Jede Zahl und jede Rechtsaussage hat eine Quelle in `quellen` und wurde am Stand-Datum an der Quelle gelesen.
 */
import type { LandingFaq } from "@/components/landing/LandingPage";
import { PRO_MONTH_GROSS_CENTS, formatEurCents } from "@/config/pricing";
import { START_ANGEBOT } from "@/utils/startAngebot";

export interface ToolTiefeZeile {
  feld: string;
  gefragt: string;
  achten: string;
  wizard: string;
}

export interface ToolTiefe {
  /** H1 der Seite; ohne Angabe gilt der Tool-Name */
  h1?: string;
  stand: { iso: string; text: string };
  /** Kleine Überzeilen über Tabelle und Schritten; ohne Angabe die Werte des GewA-1-Wizards */
  eyebrows?: { tabelle: string; danach: string };
  antwort: { frage: string; text: string };
  tabelle: { titel: string; lead: string; kopf: [string, string, string, string]; zeilen: ToolTiefeZeile[]; fuss: string };
  danach: { titel: string; lead: string; punkte: { titel: string; text: string }[] };
  kosten: { titel: string; text: string[] };
  vordruck?: { titel: string; text: string; href: string; label: string };
  einwaende: { titel: string; punkte: LandingFaq[] };
  faq: LandingFaq[];
  quellen: { label: string; href: string }[];
}

const GII = "https://www.gesetze-im-internet.de";
const MONAT = formatEurCents(PRO_MONTH_GROSS_CENTS);

export const TOOL_TIEFE: Record<string, ToolTiefe> = {
  "gewerbeanmeldung-wizard": {
    h1: "Gewerbeanmeldung ausfüllen: der Wizard für den GewA 1",
    stand: { iso: "2026-11-28", text: "28. November 2026" },
    antwort: {
      frage: "Wie füllst du die Gewerbeanmeldung (GewA 1) richtig aus?",
      text:
        "Die Gewerbeanmeldung ist ein amtlicher Vordruck mit 33 Feldern (Anlage 1 der Gewerbeanzeigeverordnung). Du reichst ihn beim Gewerbeamt der Gemeinde ein, in der dein Betrieb sitzt, und zwar gleichzeitig mit dem Beginn der Tätigkeit (§ 14 Abs. 1 GewO). Die meisten Felder sind Personendaten und Anschrift. Nachdenken musst du bei vier Stellen: der Tätigkeit (Feld 18), dem Nebenerwerb (Feld 19), der Art des Betriebs (Feld 21) und den Erlaubnissen (Felder 28 bis 31).",
    },
    tabelle: {
      titel: "Die Felder, bei denen du nachdenken musst",
      lead: "Feldnummern und Wortlaut wie im amtlichen Vordruck. Rechts steht, wie der Wizard dir bei dem Feld hilft.",
      kopf: ["Feld", "Was gefragt ist", "Worauf du achtest", "Im Wizard"],
      zeilen: [
        {
          feld: "18 · Angemeldete Tätigkeit",
          gefragt: "Die Tätigkeit, „möglichst genau“ beschrieben; bei mehreren Tätigkeiten den Schwerpunkt unterstreichen.",
          achten:
            "Was du verkaufst, auf welchem Weg und an wen. „Onlinehandel“ allein sagt fast nichts. Besser: „Onlinehandel mit Haushaltswaren und Küchenzubehör über eigenen Shop und Amazon“.",
          wizard: "Prüft Länge und Inhalt deiner Beschreibung während du tippst, mit Beispielen für zu ungenau und passend.",
        },
        {
          feld: "19 · Nebenerwerb",
          gefragt: "„Wird die Tätigkeit (vorerst) im Nebenerwerb betrieben?“ ja oder nein.",
          achten: "Ja, wenn das Gewerbe neben Job, Studium oder Ausbildung läuft. Für ein Nebengewerbe gibt es keinen eigenen Vordruck, es ist derselbe GewA 1.",
          wizard: "Eigene Frage im Schritt „Beginn“, die Antwort steht danach im PDF.",
        },
        {
          feld: "20 · Beginn",
          gefragt: "Datum des Beginns der angemeldeten Tätigkeit.",
          achten: "Die Anzeige ist gleichzeitig mit dem Beginn fällig. Wer sie nicht oder zu spät erstattet, handelt ordnungswidrig; die Geldbuße kann bis 1.000 € betragen (§ 146 Abs. 2 Nr. 2 und Abs. 3 GewO).",
          wizard: "Datum eintragen, der Wizard zeigt die Frist dazu.",
        },
        {
          feld: "21 · Art des Betriebes",
          gefragt: "Industrie, Handwerk, Handel oder Sonstiges.",
          achten: "Wer Waren einkauft und weiterverkauft, betreibt Handel. Handwerk passt, wenn deine Tätigkeit in der Handwerksordnung steht (Anlage A oder B); im Zweifel fragst du die Handwerkskammer. Dienstleistungen ohne Handwerk landen meist bei „Sonstiges“.",
          wizard: "Vier Kästchen mit kurzer Erklärung, Pflichtangabe vor dem PDF.",
        },
        {
          feld: "22 · Tätige Personen",
          gefragt: "Zahl der Personen bei Geschäftsaufnahme, ohne Inhaber.",
          achten: "Aushilfen und ein mithelfender Ehe- oder Lebenspartner zählen mit, du selbst nicht.",
          wizard: "Zahlenfeld mit diesem Hinweis.",
        },
        {
          feld: "28–31 · Erlaubnis, Handwerkskarte, Aufenthalt",
          gefragt: "Liegt eine Erlaubnis, eine Handwerkskarte oder ein Aufenthaltstitel vor?",
          achten: "Braucht deine Tätigkeit eine Erlaubnis oder einen Eintrag in die Handwerksrolle, berechtigt die Anzeige allein nicht zum Start. Das steht als Hinweis im Vordruck.",
          wizard: "Felder 28 bis 31 als eigener Schritt; bei deutscher Staatsangehörigkeit setzt er Feld 30 und 31 auf „nein“.",
        },
      ],
      fuss:
        "Ein Feld für einen Branchenschlüssel (WZ 2008) hat der Vordruck nicht. Entscheidend ist die Beschreibung in Feld 18. Der Wizard zeigt dir einen passenden WZ-Schlüssel nur als Hilfe für spätere Formulare.",
    },
    danach: {
      titel: "Was nach der Anmeldung passiert",
      lead: "Die Anmeldung ist der erste Schritt. Diese Stellen melden sich danach bei dir oder erwarten etwas von dir.",
      punkte: [
        {
          titel: "Empfangsbescheinigung innerhalb von drei Tagen",
          text: "Die Behörde bestätigt den Eingang deiner Anzeige innerhalb dreier Tage (§ 15 Abs. 1 GewO). Umgangssprachlich heißt sie „Gewerbeschein“.",
        },
        {
          titel: "Finanzamt: Fragebogen binnen eines Monats",
          text: "Die Gemeinde unterrichtet das Finanzamt (§ 138 Abs. 1 AO). Den Fragebogen zur steuerlichen Erfassung reichst du innerhalb eines Monats nach Beginn elektronisch über ELSTER ein (§ 138 Abs. 1b und 4 AO). Dort entscheidest du auch über die Kleinunternehmerregelung.",
        },
        {
          titel: "IHK oder Handwerkskammer, Berufsgenossenschaft und weitere Stellen",
          text: "Das Gewerbeamt übermittelt Daten aus der Anzeige regelmäßig an IHK, Handwerkskammer, Bundesagentur für Arbeit, die Deutsche Gesetzliche Unfallversicherung zur Weiterleitung an die Berufsgenossenschaft, den Zoll und weitere Behörden (§ 14 Abs. 8 GewO).",
        },
        {
          titel: "IHK-Beitrag: bis 5.200 € Gewerbeertrag frei",
          text: "Bist du nicht im Handelsregister eingetragen und liegt dein Gewerbeertrag bzw. Gewinn aus Gewerbebetrieb bei höchstens 5.200 € im Jahr, zahlst du keinen IHK-Beitrag (§ 3 Abs. 3 IHKG).",
        },
        {
          titel: "Berufsgenossenschaft: Meldung binnen einer Woche",
          text: "Unternehmer müssen den Unfallversicherungsträger binnen einer Woche nach Beginn informieren. Diese Pflicht gilt als erfüllt, wenn du die Gewerbeanzeige innerhalb dieser Woche erstattet hast (§ 192 Abs. 1 SGB VII).",
        },
      ],
    },
    kosten: {
      titel: "Was die Anmeldung beim Amt kostet",
      text: [
        "Die Gebühr ist von Gemeinde zu Gemeinde verschieden. Ein Beispiel: In Berlin kostet die Anmeldung 26,00 € je Einzelgewerbe und 15,00 €, wenn du sie elektronisch erstattest. Für eine juristische Person, etwa eine UG oder GmbH, sind es 31,00 € (service.berlin.de, gelesen am 28.11.2026).",
        "Diese Gebühr zahlst du an die Gemeinde. Sie ist nicht im GründerX-Zugang enthalten.",
      ],
    },
    vordruck: {
      titel: "Den leeren Vordruck brauchst du nur?",
      text: "Hier liegt der amtliche Vordruck GewA 1 (Anlage 1 GewAnzV, Fassung BGBl. 2024 I Nr. 411) als PDF, von uns mit Eingabefeldern versehen. Kostenlos, ohne Konto. Die Anzeige darf auch elektronisch erstattet werden (§ 2 GewAnzV); in Berlin geht das zum Beispiel online, mit oder ohne BundID-Konto.",
      href: "/forms/gewa1.pdf",
      label: "GewA 1 als ausfüllbares PDF",
    },
    einwaende: {
      titel: "Brauche ich dafür ein Tool?",
      punkte: [
        {
          q: "Geht das nicht auch ohne GründerX?",
          a: "Ja. Den Vordruck bekommst du bei deiner Gemeinde oder oben als PDF, manche Gemeinden wie Berlin nehmen die Anmeldung online an. Der Wizard lohnt sich, wenn du nicht weißt, was du bei Tätigkeit, Nebenerwerb und Art des Betriebs ankreuzen sollst: Er fragt in acht Schritten ab, prüft deine Tätigkeitsbeschreibung und füllt den amtlichen Vordruck als PDF aus.",
        },
        {
          q: "Was kostet der Wizard?",
          a: `Er ist Teil des GründerX-Zugangs für ${MONAT} im Monat inklusive Umsatzsteuer, jederzeit zum Ende der laufenden Abrechnungsperiode kündbar. Neukunden starten mit ${START_ANGEBOT.tage} Tagen für ${START_ANGEBOT.preisText}; ohne Kündigung läuft danach der Monatszugang weiter. Amtsgebühren der Gemeinde sind nicht enthalten.`,
        },
        {
          q: "Prüft GründerX meine Anmeldung rechtlich?",
          a: "Nein. Der Wizard hilft beim Ausfüllen. Ob deine Tätigkeit eine Erlaubnis braucht oder zulassungspflichtiges Handwerk ist, beantwortet im Zweifel dein Gewerbeamt, die IHK oder die Handwerkskammer.",
        },
      ],
    },
    faq: [
      {
        q: "Was trage ich bei Onlinehandel als Tätigkeit ein?",
        a: "Ware, Verkaufsweg und Kunden, zum Beispiel „Onlinehandel mit Haushaltswaren und Küchenzubehör über eigenen Shop und Amazon“. Der Vordruck verlangt, die Tätigkeit möglichst genau zu beschreiben; bei mehreren Tätigkeiten unterstreichst du den Schwerpunkt.",
      },
      {
        q: "Muss ich ein Nebengewerbe anders anmelden?",
        a: "Nein. Auch ein Nebengewerbe meldest du mit dem Vordruck GewA 1 an. In Feld 19 kreuzt du „ja“ an, wenn die Tätigkeit (vorerst) im Nebenerwerb läuft.",
      },
      {
        q: "Wie schnell bekomme ich den Gewerbeschein?",
        a: "Die Behörde bestätigt den Eingang der Anzeige innerhalb dreier Tage (§ 15 Abs. 1 GewO). Diese Empfangsbescheinigung ist das, was umgangssprachlich Gewerbeschein heißt.",
      },
      {
        q: "Brauche ich für die Gewerbeanmeldung einen WZ-Schlüssel?",
        a: "Nein. Der Vordruck GewA 1 hat kein Feld für einen Branchenschlüssel. Wichtig ist die Beschreibung der Tätigkeit in Feld 18.",
      },
      {
        q: "Was kostet die Gewerbeanmeldung?",
        a: "Das legt jede Gemeinde selbst fest. In Berlin sind es zum Beispiel 26,00 € je Einzelgewerbe, elektronisch 15,00 € (Stand 28.11.2026).",
      },
    ],
    quellen: [
      { label: "Anlage 1 GewAnzV: Vordruck Gewerbe-Anmeldung (BGBl. 2024 I Nr. 411)", href: `${GII}/gewanzv_2014/anlage_1.html` },
      { label: "§ 2 GewAnzV: Elektronische Erstattung der Gewerbeanzeige", href: `${GII}/gewanzv_2014/__2.html` },
      { label: "§ 14 GewO: Anzeigepflicht und Datenübermittlung", href: `${GII}/gewo/__14.html` },
      { label: "§ 15 GewO: Empfangsbescheinigung", href: `${GII}/gewo/__15.html` },
      { label: "§ 146 GewO: Ordnungswidrigkeiten", href: `${GII}/gewo/__146.html` },
      { label: "§ 138 AO: Anzeigen über die Erwerbstätigkeit", href: `${GII}/ao_1977/__138.html` },
      { label: "§ 3 IHKG: Beiträge", href: `${GII}/ihkg/__3.html` },
      { label: "§ 192 SGB VII: Mitteilungspflichten der Unternehmer", href: `${GII}/sgb_7/__192.html` },
      { label: "Service Berlin: Gewerbe anmelden (Gebühren)", href: "https://service.berlin.de/dienstleistung/121921/" },
    ],
  },

  // growth-lp 05.12.2026: Persona Feierabend-Händler, Aufgabe „Klären, ob Verkäufe schon ein Gewerbe sind“.
  // Alle Normen am 05.12.2026 auf gesetze-im-internet.de gelesen, BMWE-Seite am selben Tag.
  "gewerbe-check": {
    h1: "Brauche ich ein Gewerbe, wenn ich nebenbei verkaufe?",
    stand: { iso: "2026-12-05", text: "5. Dezember 2026" },
    eyebrows: { tabelle: "Sieben Fälle", danach: "Wenn es ein Gewerbe ist" },
    antwort: {
      frage: "Ab wann brauchst du ein Gewerbe?",
      text:
        "Ein Gewerbe brauchst du, sobald du selbständig, nachhaltig und mit der Absicht, Gewinn zu machen, am Markt verkaufst oder etwas anbietest, und es kein freier Beruf ist (§ 15 Abs. 2 EStG). Eine Grenze in Euro oder Stück gibt es dafür nicht. Wer nur eigene gebrauchte Sachen loswird, betreibt kein Gewerbe. Wer Ware einkauft, um sie immer wieder mit Gewinn weiterzuverkaufen, betreibt eins und meldet es gleichzeitig mit dem Beginn an (§ 14 Abs. 1 GewO).",
    },
    tabelle: {
      titel: "Sieben Fälle: Gewerbe ja oder nein?",
      lead: "Die häufigsten Lagen, wenn du neben dem Job verkaufst oder etwas anbietest. Rechts steht, mit welcher Antwort der Check den Fall einordnet.",
      kopf: ["Deine Lage", "Gewerbe", "Warum", "Im Check"],
      zeilen: [
        {
          feld: "Eigene gebrauchte Sachen verkaufen",
          gefragt: "In der Regel nein.",
          achten:
            "Du räumst aus, was du selbst genutzt hast, und kaufst nicht zum Weiterverkauf ein. Gewinne aus Gegenständen des täglichen Gebrauchs sind auch von der Einkommensteuer ausgenommen (§ 23 Abs. 1 Satz 1 Nr. 2 Satz 2 EStG).",
          wizard: "„Einmalig“ bei der Häufigkeit oder „reines Hobby“ bei der Gewinnabsicht führt zu „Du brauchst (noch) kein Gewerbe“.",
        },
        {
          feld: "Reselling: Sneaker, Konsolen, Restposten einkaufen und teurer verkaufen",
          gefragt: "Ja, sobald du es wiederholt tust.",
          achten:
            "Einkaufen, um mit Gewinn weiterzuverkaufen, ist eine Tätigkeit mit Gewinnabsicht. Hast du vor, das zu wiederholen, ist sie nachhaltig (§ 15 Abs. 2 EStG). Eine Mindestzahl an Verkäufen nennt das Gesetz nicht.",
          wizard: "Tätigkeit „Produktverkauf“ führt zu „Du brauchst ein Gewerbe“, außer du antwortest bei der Gewinnabsicht mit Hobby.",
        },
        {
          feld: "Eigener Shop, Amazon, eBay, Etsy oder TikTok Shop mit eigener Ware",
          gefragt: "Ja.",
          achten:
            "Handel ist kein freier Beruf. Du meldest beim Gewerbeamt an (§ 14 Abs. 1 GewO); im Vordruck GewA 1 ist das bei der Art des Betriebs (Feld 21) „Handel“.",
          wizard: "Tätigkeit „Dienstleistung / Handel“ oder „Produktverkauf“ führt zu „Du brauchst ein Gewerbe“ mit den Schritten danach.",
        },
        {
          feld: "Texte schreiben, übersetzen, Nachhilfe geben",
          gefragt: "Nein, aber Finanzamt.",
          achten:
            "Schriftstellerische, unterrichtende und künstlerische Tätigkeiten sowie die Berufe in § 18 Abs. 1 Nr. 1 EStG sind freie Berufe und kein Gewerbebetrieb (§ 15 Abs. 2 EStG). Die Aufnahme teilst du dem Finanzamt mit, innerhalb eines Monats (§ 138 Abs. 1 Satz 3 und Abs. 4 AO).",
          wizard: "„Kunst / Schreiben / Musik“ oder „Lehre / Unterricht“ führt zu „Du bist Freiberufler:in“, mit dem Fragebogen als nächstem Schritt.",
        },
        {
          feld: "Coaching, Beratung, IT für Kunden",
          gefragt: "Kommt auf die Tätigkeit an.",
          achten:
            "Frei sind nur die in § 18 Abs. 1 Nr. 1 EStG genannten Tätigkeiten und Berufe sowie ihnen ähnliche Berufe. Ob deine Tätigkeit dazu zählt, entscheidet das Finanzamt. Eine schriftliche Frage vor dem Start schafft Klarheit.",
          wizard: "„Coaching / Beratung“ und „Software / IT“ führen zu „Status nicht eindeutig“, mit den Wegen zur Klärung.",
        },
        {
          feld: "Nebenbei, wenig Umsatz („Kleingewerbe“)",
          gefragt: "Ja, wenn die Tätigkeit gewerblich ist.",
          achten:
            "„Kleingewerbe“ befreit nicht von der Anmeldung. Die Kleinunternehmerregelung betrifft nur die Umsatzsteuer: Vorjahr bis 25.000 €, laufendes Jahr bis 100.000 € Umsatz (§ 19 Abs. 1 UStG). Im GewA 1 kreuzt du bei Feld 19 „Nebenerwerb“ an.",
          wizard: "Die letzte Frage nach dem Umsatz zeigt, ob die Kleinunternehmerregelung für dich in Frage kommt.",
        },
        {
          feld: "Die Plattform meldet dich ans Finanzamt (30 Verkäufe oder 2.000 €)",
          gefragt: "Daran hängt es nicht.",
          achten:
            "Das ist die Meldeschwelle der Plattformen. Ausgenommen sind nur Verkäufer mit weniger als 30 Verkäufen und weniger als 2.000 € auf derselben Plattform im Kalenderjahr (§ 4 Abs. 5 Nr. 4, § 6 Abs. 6 PStTG). Die Meldung macht dich nicht zum Gewerbetreibenden. Und auch unter der Schwelle kann ein Gewerbe vorliegen.",
          wizard: "Der Check fragt nicht nach der Meldung, sondern nach Tätigkeit, Häufigkeit und Gewinnabsicht.",
        },
      ],
      fuss:
        "Die Tabelle ordnet nach dem Gesetz ein und entscheidet keinen Einzelfall. Verbindlich ist, was dein Gewerbeamt und dein Finanzamt sagen.",
    },
    danach: {
      titel: "Wenn die Antwort „Gewerbe“ ist",
      lead: "In dieser Reihenfolge kommt danach etwas auf dich zu. Ist es ein freier Beruf, gilt nur Schritt 2.",
      punkte: [
        {
          titel: "Gewerbeanmeldung gleichzeitig mit dem Beginn",
          text: "Du zeigst den Beginn beim Gewerbeamt deiner Gemeinde an (§ 14 Abs. 1 GewO). Wer die Anzeige nicht oder nicht rechtzeitig erstattet, handelt ordnungswidrig; die Geldbuße kann bis 1.000 € betragen (§ 146 Abs. 2 Nr. 2 Buchst. b und Abs. 3 GewO).",
        },
        {
          titel: "Fragebogen zur steuerlichen Erfassung innerhalb eines Monats",
          text: "Die Gemeinde unterrichtet das Finanzamt (§ 138 Abs. 1 AO). Den Fragebogen übermittelst du elektronisch, innerhalb eines Monats nach Beginn (§ 138 Abs. 1b und 4 AO). Freie Berufe teilen die Aufnahme dem Finanzamt direkt mit (§ 138 Abs. 1 Satz 3 AO).",
        },
        {
          titel: "Gewerbesteuer erst über 24.500 €",
          text: "Für Einzelunternehmer gilt ein Freibetrag von 24.500 € Gewerbeertrag im Jahr (§ 11 Abs. 1 Satz 3 Nr. 1 GewStG). Darunter fällt keine Gewerbesteuer an. Die Einkommensteuer auf deinen Gewinn ist davon unabhängig.",
        },
        {
          titel: "IHK: bis 5.200 € Gewinn beitragsfrei",
          text: "Bist du nicht im Handelsregister eingetragen und liegt dein Gewerbeertrag bei höchstens 5.200 € im Jahr, zahlst du keinen IHK-Beitrag (§ 3 Abs. 3 IHKG).",
        },
      ],
    },
    kosten: {
      titel: "Was die Frage kostet",
      text: [
        "Die Einordnung kostet dich nichts: Die Tabelle oben und die verlinkten Gesetze stehen frei im Netz. Musst du anmelden, verlangt deine Gemeinde eine Gebühr, deren Höhe sie selbst festlegt. Diese Gebühr ist nicht im GründerX-Zugang enthalten.",
        "Wer nicht anmeldet, spart dadurch weder Gewerbesteuer noch IHK-Beitrag. Die Gewerbesteuer hängt am Gewerbebetrieb, nicht an der Anzeige (§ 2 Abs. 1 GewStG), und zur IHK gehört, wer zur Gewerbesteuer veranlagt ist (§ 2 Abs. 1 IHKG).",
      ],
    },
    vordruck: {
      titel: "Es ist ein Gewerbe? Hier liegt der leere Vordruck",
      text: "Der amtliche Vordruck GewA 1 (Anlage 1 GewAnzV) als PDF, mit Eingabefeldern. Kostenlos, ohne Konto. Was in die Felder gehört, erklärt die Seite zum Gewerbeanmeldung-Wizard.",
      href: "/forms/gewa1.pdf",
      label: "GewA 1 als ausfüllbares PDF",
    },
    einwaende: {
      titel: "Brauche ich dafür den Check?",
      punkte: [
        {
          q: "Kann ich das nicht selbst entscheiden?",
          a: "Doch. Die Tabelle oben deckt die häufigsten Fälle ab, jeweils mit Paragraf. Der Check lohnt sich, wenn du zwischen zwei Zeilen hängst: Er fragt fünf Dinge ab (Tätigkeit, Häufigkeit, Gewinnabsicht, Gewinn und Umsatz) und zeigt dir die nächsten Schritte. Ist es ein Gewerbe, bekommst du dazu eine Rechtsform-Empfehlung und siehst, ob die Kleinunternehmerregelung in Frage kommt.",
        },
        {
          q: "Was kostet der Check?",
          a: `Er ist Teil des GründerX-Zugangs für ${MONAT} im Monat inklusive Umsatzsteuer, jederzeit zum Ende der laufenden Abrechnungsperiode kündbar. Neukunden starten mit ${START_ANGEBOT.tage} Tagen für ${START_ANGEBOT.preisText}; ohne Kündigung läuft danach der Monatszugang weiter. Amtsgebühren der Gemeinde sind nicht enthalten.`,
        },
        {
          q: "Ist das Ergebnis verbindlich?",
          a: "Nein. Der Check ordnet nach dem Gesetz ein und ersetzt keine Steuerberatung. Verbindlich entscheidet dein Finanzamt. Bei Grenzfällen wie Coaching oder IT schlägt der Check dir vor, dort schriftlich nachzufragen.",
        },
      ],
    },
    faq: [
      {
        q: "Kann ich ohne Gewerbeschein verkaufen?",
        a: "Ja, wenn du eigene gebrauchte Sachen verkaufst oder einen freien Beruf ausübst. Kaufst du Ware ein, um sie wiederholt mit Gewinn weiterzuverkaufen, brauchst du ein Gewerbe (§ 15 Abs. 2 EStG, § 14 Abs. 1 GewO). Der „Gewerbeschein“ ist die Empfangsbescheinigung, die du nach der Anmeldung bekommst.",
      },
      {
        q: "Ab wie viel Euro muss ich ein Gewerbe anmelden?",
        a: "Eine Euro-Grenze gibt es nicht. Es zählt, ob du selbständig, nachhaltig und mit Gewinnabsicht am Markt tätig bist. Die 410 € (§ 46 Abs. 2 Nr. 1 EStG) und die 256 € (§ 22 Nr. 3 EStG) sind Grenzen der Einkommensteuer, keine Grenzen für die Anmeldung.",
      },
      {
        q: "Muss ich ein Gewerbe anmelden, wenn eBay oder Vinted mich ans Finanzamt meldet?",
        a: "Die Meldung entscheidet das nicht. Plattformen melden alle Verkäufer, die im Kalenderjahr 30 oder mehr Verkäufe oder 2.000 € oder mehr erreichen (§ 4 Abs. 5 Nr. 4 PStTG). Ob ein Gewerbe vorliegt, hängt davon ab, ob du Eigenes verkaufst oder einkaufst, um weiterzuverkaufen.",
      },
      {
        q: "Brauche ich als Freiberufler einen Gewerbeschein?",
        a: "Nein. Freie Berufe unterliegen nicht der Pflicht zur Gewerbeanzeige. Du teilst die Aufnahme der Tätigkeit dem Finanzamt mit, innerhalb eines Monats (§ 138 Abs. 1 Satz 3 und Abs. 4 AO), in der Regel mit dem Fragebogen zur steuerlichen Erfassung über ELSTER.",
      },
      {
        q: "Was passiert, wenn ich zu spät anmelde?",
        a: "Wer die Gewerbeanzeige nicht oder nicht rechtzeitig erstattet, handelt ordnungswidrig. Die Geldbuße kann bis 1.000 € betragen (§ 146 Abs. 2 Nr. 2 Buchst. b und Abs. 3 GewO).",
      },
    ],
    quellen: [
      { label: "§ 15 EStG: Einkünfte aus Gewerbebetrieb (Abs. 2: Begriff)", href: `${GII}/estg/__15.html` },
      { label: "§ 18 EStG: Selbständige Arbeit (freie Berufe)", href: `${GII}/estg/__18.html` },
      { label: "§ 23 EStG: Private Veräußerungsgeschäfte", href: `${GII}/estg/__23.html` },
      { label: "§ 22 EStG: Sonstige Einkünfte (Nr. 3: 256 €)", href: `${GII}/estg/__22.html` },
      { label: "§ 46 EStG: Veranlagung bei Arbeitnehmern (410 €)", href: `${GII}/estg/__46.html` },
      { label: "§ 14 GewO: Anzeigepflicht", href: `${GII}/gewo/__14.html` },
      { label: "§ 146 GewO: Ordnungswidrigkeiten", href: `${GII}/gewo/__146.html` },
      { label: "§ 138 AO: Anzeigen über die Erwerbstätigkeit", href: `${GII}/ao_1977/__138.html` },
      { label: "§ 19 UStG: Kleinunternehmer", href: `${GII}/ustg_1980/__19.html` },
      { label: "§ 4 PStTG: Begriffsbestimmungen (freigestellter Anbieter)", href: `${GII}/psttg/__4.html` },
      { label: "§ 6 PStTG: Meldezeitraum", href: `${GII}/psttg/__6.html` },
      { label: "§ 2 GewStG: Steuergegenstand", href: `${GII}/gewstg/__2.html` },
      { label: "§ 11 GewStG: Freibetrag", href: `${GII}/gewstg/__11.html` },
      { label: "§ 2 IHKG: Kammerzugehörige", href: `${GII}/ihkg/__2.html` },
      { label: "§ 3 IHKG: Beiträge", href: `${GII}/ihkg/__3.html` },
      {
        label: "Existenzgründungsportal (BMWE): Unternehmensanmeldung, Gewerbe und freie Berufe",
        href: "https://www.existenzgruendungsportal.de/Navigation/DE/So-gehts/Unternehmensanmeldung/unternehmensanmeldung",
      },
    ],
  },
};
