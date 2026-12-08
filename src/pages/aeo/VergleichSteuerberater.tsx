import { Link } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { PLANS, formatEurCents } from "@/config/pricing";
import { EUER_HONORAR, STBVV } from "@/data/vergleichWege";

/**
 * /vergleich/gruenderx-vs-steuerberater (AEO-Konzept 08.12.2026, Ebene B, Betreiber 08.12.: „alle Lücken schließen“).
 * Eigener Winkel gegenüber /vergleich/gruendung-selbst-steuerberater-gruenderx (dort: Kosten aller Wege im Nebengewerbe):
 * hier Aufgabenteilung – was nur Befugte dürfen (§§ 2, 5 StBerG), was GründerX macht, wie beides zusammengeht.
 * Honorarzahlen aus src/data/vergleichWege.ts (StBVV am 07.12.2026 gelesen); §§ 2, 5, 6 StBerG und § 4 StBVV am 08.12.2026
 * auf gesetze-im-internet.de gelesen. Steuerberater werden nicht abgewertet. Keine Steuer- oder Rechtsberatung.
 */
const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };
const MONAT = formatEurCents(PLANS.gruenderx.grossCents);
const JAHR = formatEurCents(PLANS["gruenderx-year"].grossCents);
const EUER_VON = formatEurCents(EUER_HONORAR.nettoVon);
const EUER_BIS = formatEurCents(EUER_HONORAR.nettoBis);
const ZEIT_VON = formatEurCents(STBVV.zeitVonCents);
const ZEIT_BIS = formatEurCents(STBVV.zeitBisCents);

const QUELLEN: Quelle[] = [
  { titel: "§ 2 StBerG (Geschäftsmäßige Hilfeleistung in Steuersachen)", url: "https://www.gesetze-im-internet.de/stberg/__2.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 5 StBerG (Verbot der unbefugten Hilfeleistung in Steuersachen)", url: "https://www.gesetze-im-internet.de/stberg/__5.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 6 StBerG (Ausnahmen, u. a. laufende Buchführung)", url: "https://www.gesetze-im-internet.de/stberg/__6.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 4 StBVV (Vereinbarung der Vergütung)", url: "https://www.gesetze-im-internet.de/stbgebv/__4.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 13 StBVV (Zeitgebühr)", url: "https://www.gesetze-im-internet.de/stbgebv/__13.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 25 StBVV (Einnahmenüberschussrechnung)", url: "https://www.gesetze-im-internet.de/stbgebv/__25.html", von: "Bundesministerium der Justiz" },
  { titel: "Anlage 2 StBVV (Tabelle B)", url: "https://www.gesetze-im-internet.de/stbgebv/anlage_2.html", von: "Bundesministerium der Justiz" },
  { titel: "Preise GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Ersetzt GründerX einen Steuerberater?",
    a: "Nein. Geschäftsmäßige Hilfe in Steuersachen dürfen nur dazu Befugte leisten, vor allem Steuerberaterinnen und Steuerberater (§§ 2 und 5 StBerG). GründerX ist Software: Es erklärt Formulare, rechnet und erinnert an Fristen, prüft aber nicht deinen Einzelfall und gibt keine Erklärung für dich ab.",
  },
  {
    q: "Brauche ich für die Gründung einen Steuerberater?",
    a: "Pflicht ist er nicht. Gewerbeanmeldung, Fragebogen zur steuerlichen Erfassung und Einnahmenüberschussrechnung darfst du als Einzelunternehmer selbst erledigen. Sinnvoll wird er, wenn es kompliziert wird, etwa bei einer GmbH mit Bilanz, Angestellten, Auslandsgeschäft oder größeren Summen.",
  },
  {
    q: "Was kostet ein Steuerberater im Vergleich zu GründerX?",
    a: `Für die Einnahmenüberschussrechnung sieht die Vergütungsverordnung bei bis zu 17.500 € Betriebseinnahmen ${EUER_VON} bis ${EUER_BIS} netto im Jahr vor, nach Zeit ${ZEIT_VON} bis ${ZEIT_BIS} netto je angefangene Viertelstunde. Statt der Verordnung kann eine Vergütung in Textform vereinbart werden (§ 4 StBVV). GründerX kostet ${MONAT} im Monat oder ${JAHR} im Jahr inklusive Umsatzsteuer.`,
  },
  {
    q: "Kann ich GründerX und einen Steuerberater zusammen nutzen?",
    a: "Ja, das ist häufig der beste Weg. Mit GründerX erledigst du die Gründungsschritte und sortierst deine Unterlagen; im Dashboard gibt es ein Übergabe-Paket für die Kanzlei, einen Kosten-Nutzen-Check und eine Liste mit Fragen fürs Erstgespräch. Die Kanzlei kann dann direkt mit geordneten Daten anfangen.",
  },
  {
    q: "Darf GründerX mir sagen, was ich in den Fragebogen eintragen soll?",
    a: "GründerX erklärt allgemein, was jedes Feld bedeutet und welche Folgen eine Wahl hat, etwa bei der Kleinunternehmerregelung. Die Entscheidung und die Angaben triffst du selbst. Wer eine verbindliche Antwort für den eigenen Fall braucht, fragt eine Steuerberaterin.",
  },
];

export default function VergleichSteuerberater() {
  return (
    <KonzeptSeite
      pfad="/vergleich/gruenderx-vs-steuerberater"
      seoTitel="GründerX oder Steuerberater? Wer was darf und was es kostet | GründerX"
      beschreibung="GründerX oder Steuerberater bei der Gründung: was nur Befugte dürfen (§ 5 StBerG), was GründerX übernimmt, Honorare nach StBVV und wie beides zusammengeht. Stand 8.12.2026, mit Quellen."
      h1="GründerX oder Steuerberater: wer was übernimmt"
      antwort={
        <p>
          GründerX ersetzt keinen Steuerberater: Hilfe in Steuersachen für deinen Einzelfall dürfen geschäftsmäßig nur dazu
          Befugte leisten (§§ 2 und 5 StBerG). GründerX führt dich für {MONAT} im Monat durch Gewerbeanmeldung, Fragebogen und
          Fristen, die du als Einzelunternehmer selbst erledigen darfst. Ein Steuerberater lohnt sich, sobald es kompliziert
          wird; die Einnahmenüberschussrechnung kostet nach Vergütungsverordnung {EUER_VON} bis {EUER_BIS} netto im Jahr.
        </p>
      }
      stand={STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Vergleich", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx" }, { label: "GründerX vs. Steuerberater" }]}
      faq={FAQ}
      quellen={QUELLEN}
      cluster={[
        { label: "Selbst, Steuerberater oder GründerX?", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx", text: "Alle Wege mit Kosten im Nebengewerbe" },
        { label: "GründerX oder Excel?", to: "/vergleich/gruenderx-vs-excel", text: "Was eine Tabelle kann und was das Finanzamt verlangt" },
        { label: "Leistungen im Überblick", to: "/leistungen", text: "Was im Abo steckt und was kostenlos ist" },
        { label: "Steuerkalender", to: "/tools/steuerkalender", text: "Alle Steuertermine der nächsten 12 Monate" },
      ]}
      hinweis={
        <p>
          Diese Seite beschreibt die Rechtslage allgemein und ist keine Steuer- oder Rechtsberatung. GründerX ist Software und
          prüft keinen Einzelfall.
        </p>
      }
    >
      <section>
        <h2>Wer was übernimmt</h2>
        <div className="mt-4">
          <Tabelle
            titel="GründerX und Steuerberater bei der Gründung, Stand 8.12.2026"
            kopf={["Aufgabe", "GründerX", "Steuerberater"]}
            zeilen={[
              ["Gewerbe anmelden, Fragebogen zur steuerlichen Erfassung", "Schritt für Schritt erklärt, Formulare vorbereitet; abschicken tust du", "Übernimmt es auf Wunsch für dich"],
              ["Rechtsform wählen", "Vergleich, Test und Rechner mit allgemeinen Folgen", "Berät zu deinem Fall, auch steuerlich"],
              ["Rechnungen, Fristen, Umsatzsteuer-Voranmeldung", "Rechnungs-Generator, Steuerkalender, Voranmeldung Kennzahl für Kennzahl erklärt", "Erstellt und übermittelt die Anmeldungen"],
              ["Einnahmenüberschussrechnung, Steuererklärungen", "Anlage EÜR Zeile für Zeile erklärt; Abgabe machst du in ELSTER", "Erstellt und gibt ab, vertritt dich gegenüber dem Finanzamt"],
              ["Bilanz einer GmbH, Lohn, Betriebsprüfung", "Erklärt Abläufe und Pflichten allgemein", "Kernaufgabe der Kanzlei"],
              ["Kosten", `${MONAT} im Monat oder ${JAHR} im Jahr inkl. Umsatzsteuer`, `Nach StBVV oder Vereinbarung; EÜR bis 17.500 € Einnahmen ${EUER_VON} bis ${EUER_BIS} netto im Jahr`],
            ]}
          />
        </div>
      </section>

      <section>
        <h2>Was nur Befugte dürfen</h2>
        <p className="mt-3">
          Das Steuerberatungsgesetz erlaubt geschäftsmäßige Hilfe in Steuersachen nur dazu befugten Personen, egal ob gegen
          Geld oder kostenlos (§ 2 Abs. 1 StBerG). Wer nicht befugt ist, darf sie nicht leisten (§ 5 StBerG). Eine Ausnahme
          gilt unter anderem für das Buchen laufender Geschäftsvorfälle durch erfahrene Buchhalter (§ 6 StBerG). Deshalb bleibt
          GründerX bei allgemeinen Erklärungen, Rechnern und Vorlagen. Deine eigene Steuer darfst du dagegen selbst erledigen.
        </p>
      </section>

      <section>
        <h2>Wann sich ein Steuerberater lohnt</h2>
        <p className="mt-3">
          Für ein Einzelunternehmen mit überschaubaren Einnahmen machen viele die ersten Jahre selbst. Eine Kanzlei lohnt sich,
          wenn eine Bilanz nötig wird, du Angestellte hast, ins Ausland verkaufst, Umsatzsteuer-Sonderfälle hast oder dir die
          Zeit fehlt. Was die Wege im Nebengewerbe kosten, steht im Vergleich{" "}
          <Link to="/vergleich/gruendung-selbst-steuerberater-gruenderx" className="text-accent-blue hover:underline">
            Selbst, Steuerberater oder GründerX
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Beides zusammen</h2>
        <p className="mt-3">
          Wer später eine Kanzlei beauftragt, spart mit sauberen Unterlagen Zeit, und Zeit kostet beim Steuerberater nach
          Viertelstunden. Im Dashboard von GründerX gibt es dafür ein Übergabe-Paket mit Mandantendaten und Buchungszeitraum,
          einen Kosten-Nutzen-Check und eine Liste mit Fragen für das Erstgespräch. Was das Abo sonst enthält, steht unter{" "}
          <Link to="/leistungen" className="text-accent-blue hover:underline">
            Leistungen
          </Link>
          .
        </p>
      </section>
    </KonzeptSeite>
  );
}
