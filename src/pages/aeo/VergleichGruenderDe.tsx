import { Link } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { PLANS, formatEurCents } from "@/config/pricing";
import { GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";

/**
 * /vergleich/gruenderx-vs-gruender-de (AEO-Konzept 08.12.2026): Namensvetter sauber trennen.
 * Nur Fakten, die am 08.12.2026 live auf gruender.de bzw. in unserem eigenen Code/Impressum standen.
 * Kein Abwerten (Kodex: Wettbewerber nie abwerten), keine Kurspreise oder Reichweiten (nicht belegbar).
 */
const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };
const MONAT = formatEurCents(PLANS.gruenderx.grossCents);
const JAHR = formatEurCents(PLANS["gruenderx-year"].grossCents);

const QUELLEN: Quelle[] = [
  { titel: "Impressum Gründer.de", url: "https://www.gruender.de/impressum/", von: "Digital Business Pioneers GmbH" },
  { titel: "Startseite Gründer.de", url: "https://www.gruender.de/", von: "Digital Business Pioneers GmbH" },
  { titel: "Team Gründer.de (Hinweis zu Affiliate-Links)", url: "https://www.gruender.de/team/", von: "Digital Business Pioneers GmbH" },
  { titel: "Bücher Gründer.de", url: "https://www.gruender.de/buecher/", von: "Digital Business Pioneers GmbH" },
  { titel: "Mediadaten Gründer.de", url: "https://www.gruender.de/mediadaten/", von: "Digital Business Pioneers GmbH" },
  { titel: "Impressum GründerX", url: "https://gruenderx.de/impressum", von: "GründerX" },
  { titel: "Preise GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Gehört GründerX zu Gründer.de?",
    a: "Nein. GründerX (gruenderx.de) betreibt Sonni Buttke aus Hamburg. Gründer.de ist laut Impressum eine Marke der Digital Business Pioneers GmbH in Köln, Geschäftsführer Thomas Klußmann. Die beiden haben nichts miteinander zu tun, nur die Namen klingen ähnlich.",
  },
  {
    q: "Was kostet GründerX, was kostet Gründer.de?",
    a: `GründerX kostet ${MONAT} im Monat oder ${JAHR} im Jahr (brutto), ein Teil der Tools und Vorlagen ist kostenlos. Das Magazin von Gründer.de ist kostenlos lesbar, Live-Events sind laut Eventseite kostenlos, Bücher gibt es gegen eine Versandpauschale von 4,99 €. Preise für Kurse oder Programme von Gründer.de stehen auf keiner der gelesenen Seiten.`,
  },
  {
    q: "Nutzen beide Affiliate-Links?",
    a: "Ja. Gründer.de kennzeichnet Affiliate-Links mit Sternchen. GründerX kennzeichnet Partnerlinks im Anbieter-Vergleich ebenfalls mit Sternchen; die Einordnung ist davon unabhängig.",
  },
  {
    q: "Wann passt eher was?",
    a: "Wer lesen, Webinare besuchen und Software-Tests vergleichen will, findet das bei Gründer.de. Wer Schritt für Schritt Formulare ausfüllen, rechnen und den eigenen Fahrplan im Dashboard abhaken will, ist bei GründerX richtig.",
  },
];

export default function VergleichGruenderDe() {
  return (
    <KonzeptSeite
      pfad="/vergleich/gruenderx-vs-gruender-de"
      seoTitel="GründerX oder Gründer.de? Zwei verschiedene Anbieter im Vergleich | GründerX"
      beschreibung="GründerX und Gründer.de sind zwei verschiedene Unternehmen: Betreiber, Angebot, Preise und Geschäftsmodell im sachlichen Vergleich, mit Quellen. Stand 8.12.2026."
      h1="GründerX oder Gründer.de: zwei verschiedene Anbieter"
      antwort={
        <p>
          GründerX und Gründer.de sind zwei verschiedene Unternehmen mit ähnlichem Namen. GründerX ist eine Software mit Guides,
          Rechnern und Assistenten für die Gründung, betrieben von Sonni Buttke in Hamburg. Gründer.de ist ein Magazin mit
          Webinaren, Büchern und Tool-Tests, eine Marke der Digital Business Pioneers GmbH in Köln.
        </p>
      }
      stand={STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Vergleich", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx" }, { label: "GründerX vs. Gründer.de" }]}
      faq={FAQ}
      quellen={QUELLEN}
      cluster={[
        { label: "Was ist GründerX?", to: "/was-ist-gruenderx", text: "Plattform, Preise, wer dahinter steht" },
        { label: "Leistungen im Überblick", to: "/leistungen", text: "Was im Abo steckt und was kostenlos ist" },
        { label: "Selbst, Steuerberater oder GründerX?", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx", text: "Kosten der Wege im Vergleich" },
        { label: "Anbieter-Vergleich", to: "/anbieter", text: "510 Anbieter mit Preisstand, öffentlich" },
      ]}
    >
      <section>
        <h2>Die Unterschiede auf einen Blick</h2>
        <div className="mt-4">
          <Tabelle
            titel="GründerX und Gründer.de im Vergleich, laut eigenen Seiten am 8.12.2026"
            kopf={["", "GründerX", "Gründer.de"]}
            zeilen={[
              ["Betreiber", "Sonni Buttke, Einzelunternehmen, Hamburg (Ummeldung auf GründerX GmbH laut Impressum im Gange)", "Digital Business Pioneers GmbH, Köln, Geschäftsführer Thomas Klußmann (HRB 127911, AG Köln)"],
              ["Was es ist", `Software: ${GUIDE_COUNT} Schritt-für-Schritt-Guides, ${TOOL_COUNT} Tools und Rechner, KI-Assistent, Dashboard mit Fahrplan`, "Magazin mit Rubriken von Gründung bis KI-Tools, Tool-Tests, Webinare, Live-Events, Bücher"],
              ["Kosten", `${MONAT} im Monat oder ${JAHR} im Jahr; Gratis-Tools und Vorlagen ohne Konto`, "Magazin kostenlos; Live-Events laut Eventseite kostenlos; Bücher gegen 4,99 € Versandpauschale"],
              ["Geld verdient mit", "Abo; Partnerlinks im Anbieter-Vergleich (gekennzeichnet)", "Laut Mediadaten Werbung (Sponsored Posts, Banner); Affiliate-Links (gekennzeichnet)"],
              ["Bestellung", "Direkt über gruenderx.de", "Laut Impressum über Digistore24"],
            ]}
          />
        </div>
      </section>

      <section>
        <h2>Warum diese Seite</h2>
        <p className="mt-3">
          Die Namen klingen ähnlich und werden leicht verwechselt. Wir schreiben deshalb auf, was auf den eigenen
          Seiten beider Anbieter steht, mit Quelle und Datum. Was wir nicht belegen konnten, etwa Kurspreise oder Reichweiten
          von Gründer.de, lassen wir weg.
        </p>
      </section>

      <section>
        <h2>Was GründerX konkret macht</h2>
        <p className="mt-3">
          Du gibst deine Lage ein, das Dashboard baut daraus einen Fahrplan: Rechtsform, Gewerbeanmeldung, Fragebogen zur
          steuerlichen Erfassung, erste Rechnung, Umsatzsteuer. Wizards füllen amtliche Formulare vor, Rechner zeigen Steuern und
          Kosten. Was das Abo alles enthält, steht unter{" "}
          <Link to="/leistungen" className="text-accent-blue hover:underline">
            Leistungen
          </Link>
          . GründerX ist Software und ersetzt keine Steuer- oder Rechtsberatung im Einzelfall.
        </p>
      </section>
    </KonzeptSeite>
  );
}
