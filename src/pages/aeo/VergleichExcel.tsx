import { Link } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { PLANS, formatEurCents } from "@/config/pricing";
import { GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";

/**
 * /vergleich/gruenderx-vs-excel (AEO-Konzept 08.12.2026, Ebene B, Betreiber 08.12.: „alle Lücken schließen“).
 * Belegt am 8.12.2026: § 60 Abs. 4 EStDV, § 14 Abs. 2 und § 27 Abs. 38 UStG, § 33 und § 34a UStDV, § 146 Abs. 4 AO
 * (gesetze-im-internet.de); Microsoft-365-Preise und kostenlose Web-Version laut microsoft.com/de-de.
 * Excel wird nicht abgewertet: für Planung und Listen ist es gut. Keine Rechts- oder Steuerberatung.
 */
const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };
const MONAT = formatEurCents(PLANS.gruenderx.grossCents);
const JAHR = formatEurCents(PLANS["gruenderx-year"].grossCents);

const QUELLEN: Quelle[] = [
  { titel: "§ 60 EStDV (Einnahmenüberschussrechnung elektronisch übermitteln)", url: "https://www.gesetze-im-internet.de/estdv_1955/__60.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 14 UStG (Ausstellung von Rechnungen, E-Rechnung)", url: "https://www.gesetze-im-internet.de/ustg_1980/__14.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 27 UStG (Übergangsregeln E-Rechnung, Absatz 38)", url: "https://www.gesetze-im-internet.de/ustg_1980/__27.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 33 UStDV (Rechnungen über Kleinbeträge)", url: "https://www.gesetze-im-internet.de/ustdv_1980/__33.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 34a UStDV (Rechnungen von Kleinunternehmern)", url: "https://www.gesetze-im-internet.de/ustdv_1980/__34a.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 146 AO (Ordnungsvorschriften für Buchführung und Aufzeichnungen)", url: "https://www.gesetze-im-internet.de/ao_1977/__146.html", von: "Bundesministerium der Justiz" },
  { titel: "Microsoft 365 Pläne und Preise", url: "https://www.microsoft.com/de-de/microsoft-365/buy/compare-all-microsoft-365-products", von: "Microsoft" },
  { titel: "Microsoft 365 für das Web (kostenlos)", url: "https://www.microsoft.com/de-de/microsoft-365/free-office-online-for-the-web", von: "Microsoft" },
  { titel: "Preise GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Reicht Excel für die Buchhaltung als Einzelunternehmer?",
    a: "Zum Sammeln und Rechnen ja. Abgeben kannst du die Einnahmenüberschussrechnung aber nicht als Excel-Datei: Sie muss nach amtlich vorgeschriebenem Datensatz elektronisch ans Finanzamt (§ 60 Abs. 4 EStDV), in der Praxis über ELSTER oder eine Buchhaltungssoftware mit ELSTER-Versand. Außerdem dürfen Buchungen nicht so geändert werden, dass der ursprüngliche Inhalt nicht mehr feststellbar ist (§ 146 Abs. 4 AO). Eine frei überschreibbare Tabelle erfüllt das von sich aus nicht.",
  },
  {
    q: "Darf ich Rechnungen mit Excel schreiben?",
    a: "An Privatkunden ja. Rechnungen an andere Unternehmen im Inland müssen grundsätzlich E-Rechnungen sein, also ein strukturierter Datensatz wie XRechnung (§ 14 Abs. 2 UStG). Übergangsweise gehen bis Ende 2026 noch Papier oder PDF mit Zustimmung des Empfängers, 2027 nur noch bei höchstens 800.000 € Vorjahresumsatz (§ 27 Abs. 38 UStG). Kleinunternehmer und Rechnungen bis 250 € dürfen dauerhaft als normale Rechnung raus (§ 34a, § 33 UStDV).",
  },
  {
    q: "Was kostet Excel, was kostet GründerX?",
    a: `Excel im Browser ist mit einem Microsoft-Konto kostenlos. Microsoft 365 Single kostet laut Microsoft 99,00 € im Jahr oder 10,00 € im Monat (Stand 8.12.2026, ohne Aktionsrabatt). GründerX kostet ${MONAT} im Monat oder ${JAHR} im Jahr inklusive Umsatzsteuer; Rechner, Vorlagen und der PDF-zu-XRechnung-Umwandler sind ohne Konto kostenlos.`,
  },
  {
    q: "Ersetzt GründerX Excel?",
    a: "Nicht ganz, und das soll es auch nicht. Für eigene Listen, Kalkulationen und Auswertungen bleibt eine Tabellenkalkulation praktisch. GründerX nimmt dir ab, was eine leere Tabelle nicht weiß: welche Formulare in welcher Reihenfolge dran sind, welche Fristen laufen und was in welche Zeile gehört.",
  },
  {
    q: "Ersetzt GründerX einen Steuerberater?",
    a: "Nein. GründerX ist Software mit Anleitungen und Rechnern und ersetzt keine Steuer- oder Rechtsberatung im Einzelfall. Was ein Steuerberater nach Vergütungsverordnung kostet, steht im Vergleich Selbst, Steuerberater oder GründerX.",
  },
];

export default function VergleichExcel() {
  return (
    <KonzeptSeite
      pfad="/vergleich/gruenderx-vs-excel"
      seoTitel="GründerX oder Excel für die Gründung? Vergleich 2026 | GründerX"
      beschreibung="Excel oder GründerX für Gründung, Rechnungen und EÜR: was eine Tabelle kann, was das Finanzamt verlangt (§ 60 EStDV, E-Rechnung) und für wen was passt. Stand 8.12.2026, mit Quellen."
      h1="GründerX oder Excel: was du für die Gründung wirklich brauchst"
      antwort={
        <p>
          Excel reicht für Planung, Listen und Kalkulationen, und im Browser kostet es nichts. Die Einnahmenüberschussrechnung
          musst du aber elektronisch nach amtlichem Datensatz übermitteln (§ 60 Abs. 4 EStDV), und Rechnungen an andere
          Unternehmen im Inland müssen grundsätzlich E-Rechnungen sein (§ 14 Abs. 2 UStG). GründerX kostet {MONAT} im Monat und
          führt dich durch Formulare und Fristen; die Tabelle für eigene Auswertungen ersetzt es nicht.
        </p>
      }
      stand={STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Vergleich", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx" }, { label: "GründerX vs. Excel" }]}
      faq={FAQ}
      quellen={QUELLEN}
      cluster={[
        { label: "Leistungen im Überblick", to: "/leistungen", text: "Was im Abo steckt und was kostenlos ist" },
        { label: "Selbst, Steuerberater oder GründerX?", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx", text: "Kosten der Wege nach Vergütungsverordnung" },
        { label: "PDF in E-Rechnung umwandeln", to: "/pdf-in-e-rechnung-umwandeln", text: "XRechnung aus einer PDF-Rechnung, kostenlos" },
        { label: "Anlage EÜR Zeile für Zeile", to: "/tools/anlage-euer", text: "Was in welche Zeile gehört" },
        { label: "GründerX oder Steuerberater?", to: "/vergleich/gruenderx-vs-steuerberater", text: "Wer was darf und was es kostet" },
      ]}
      hinweis={
        <p>
          Diese Seite erklärt die Rechtslage allgemein und ist keine Steuer- oder Rechtsberatung. Ob eine Ausnahme für dich
          greift, klärst du im Einzelfall mit dem Finanzamt oder einer Steuerberaterin.
        </p>
      }
    >
      <section>
        <h2>Excel und GründerX auf einen Blick</h2>
        <div className="mt-4">
          <Tabelle
            titel="Excel und GründerX für typische Gründungsaufgaben, Stand 8.12.2026"
            kopf={["Aufgabe", "Excel", "GründerX"]}
            zeilen={[
              ["Kosten", "Im Browser kostenlos mit Microsoft-Konto; Microsoft 365 Single 99,00 € im Jahr oder 10,00 € im Monat", `${MONAT} im Monat oder ${JAHR} im Jahr; Rechner und Vorlagen ohne Konto kostenlos`],
              ["Was zu tun ist und wann", "Musst du selbst herausfinden", `${GUIDE_COUNT} Schritt-für-Schritt-Guides, Fahrplan im Dashboard, Steuerkalender`],
              ["Rechnung an Privatkunden", "Geht mit eigener Vorlage; Pflichtangaben selbst prüfen", "Rechnungs-Generator mit Pflichtangaben nach § 14 UStG, PDF"],
              ["Rechnung an Unternehmen (Inland)", "Keine E-Rechnung; nur in der Übergangszeit oder als Kleinunternehmer bzw. bis 250 €", "PDF in XRechnung umwandeln, kostenlos; E-Rechnungs-Check im Dashboard"],
              ["Einnahmenüberschussrechnung", "Zum Rechnen ja; Abgabe nur elektronisch über ELSTER oder Software", "Anlage EÜR Zeile für Zeile erklärt, die Abgabe machst du in ELSTER"],
              ["Eigene Auswertungen, Planung", "Stark: frei gestaltbar", `${TOOL_COUNT} feste Rechner; frei gestalten geht nicht`],
            ]}
          />
        </div>
      </section>

      <section>
        <h2>Wofür Excel gut ist</h2>
        <p className="mt-3">
          Eine Tabelle ist schnell aufgesetzt und gehört dir. Für Preiskalkulation, Liquiditätsplanung, Kundenlisten oder eine
          erste Übersicht über Einnahmen und Ausgaben ist sie ein gutes Werkzeug. Wer gern rechnet und weiß, was das Finanzamt
          wann sehen will, kommt damit lange aus.
        </p>
      </section>

      <section>
        <h2>Wo eine Tabelle an Grenzen kommt</h2>
        <p className="mt-3">
          Drei Stellen fallen bei der Gründung auf. Die Einnahmenüberschussrechnung geht nur als amtlicher Datensatz ans
          Finanzamt; die Tabelle ist dafür höchstens die Vorarbeit. Bücher und Aufzeichnungen dürfen nicht so geändert werden,
          dass der ursprüngliche Inhalt nicht mehr feststellbar ist (§ 146 Abs. 4 AO); eine Zelle, die man still überschreibt,
          erfüllt das nicht von allein. Und für Rechnungen an andere Unternehmen läuft die Übergangszeit der E-Rechnung aus:
          bis Ende 2026 für alle, bis Ende 2027 nur noch bei höchstens 800.000 € Vorjahresumsatz.
        </p>
      </section>

      <section>
        <h2>Für wen was passt</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>
            <strong>Excel allein</strong> passt, wenn du nur an Privatkunden verkaufst oder Kleinunternehmer bist, die Schritte
            der Gründung schon kennst und die Abgaben selbst in ELSTER machst.
          </li>
          <li>
            <strong>GründerX</strong> passt, wenn du nicht weißt, welches Formular als Nächstes dran ist, Fristen nicht verpassen
            willst und Rechnungen an Unternehmen schreibst. Was im Abo steckt, steht unter{" "}
            <Link to="/leistungen" className="text-accent-blue hover:underline">
              Leistungen
            </Link>
            .
          </li>
          <li>
            <strong>Beides zusammen</strong> ist häufig: GründerX für Reihenfolge, Formulare und Fristen, die Tabelle für eigene
            Zahlen.
          </li>
        </ul>
      </section>
    </KonzeptSeite>
  );
}
