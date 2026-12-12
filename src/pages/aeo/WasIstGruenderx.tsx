import { Link } from "react-router-dom";
import { KonzeptSeite } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { CANCEL_NOTE, FOUNDER_SATZ, NOT_INCLUDED, PLANS, formatEurCents } from "@/config/pricing";
import { ANBIETER_ANZAHL, ANBIETER_KATEGORIEN, GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { FREE_TOOLS } from "@/lib/freetools";
import { VORLAGEN } from "@/data/vorlagen";
import { ZIELGRUPPEN } from "@/data/zielgruppen";
import { GX_ORG_ID, GX_SAME_AS, SITE } from "@/config/entitaet";

/**
 * /was-ist-gruenderx (AEO-Konzept 08.12.2026): Entitätsseite. Alle Zahlen aus Code (kennzahlen, pricing,
 * freetools, vorlagen), Firmenangaben aus dem Impressum. Abgrenzung zu Gründer.de sichtbar.
 */
const ZIELGRUPPE_NAME: Record<string, string> = {
  influencer: "Influencer und Creator",
  "tiktok-shop": "TikTok-Shop-Seller",
  "amazon-haendler": "Amazon-Händler",
  "u18-gruenden": "Unter 18 mit Eltern",
  "studenten-azubis": "Studium und Ausbildung",
  nebengewerbe: "Nebengewerbe neben dem Job",
  "webseite-und-app": "Eigene Website oder App",
  "gruenden-ab-50": "Gründen ab 50",
  "us-setup": "US-LLC und US-Konto",
  "freelancer-agentur": "Freelancer und Agenturen",
};

const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };
const MONAT = formatEurCents(PLANS.gruenderx.grossCents);
const JAHR = formatEurCents(PLANS["gruenderx-year"].grossCents);

const QUELLEN: Quelle[] = [
  { titel: "Impressum GründerX", url: "https://gruenderx.de/impressum", von: "GründerX" },
  { titel: "Preise GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
  { titel: "GründerX im Startup-Ökosystem Hamburg", url: "https://startupcity.hamburg/startups-ecosystem/grunderx", von: "Startup City Hamburg" },
  { titel: "GründerX bei OMR Reviews", url: "https://omr.com/de/reviews/product/gruenderx", von: "OMR" },
  { titel: "§ 2 StBerG – Hilfeleistung in Steuersachen", url: "https://www.gesetze-im-internet.de/stberg/__2.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 2 RDG – Begriff der Rechtsdienstleistung", url: "https://www.gesetze-im-internet.de/rdg/__2.html", von: "Bundesministerium der Justiz" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Ist GründerX ein Steuerberater?",
    a: `Nein. ${NOT_INCLUDED}`,
  },
  {
    q: "Was kostet GründerX?",
    a: `${MONAT} im Monat oder ${JAHR} im Jahr, Endpreise inklusive 19 % Umsatzsteuer. ${FOUNDER_SATZ} ${CANCEL_NOTE}`,
  },
  {
    q: "Was kann ich ohne Konto nutzen?",
    a: `${FREE_TOOLS.length} Gratis-Tools wie Businessplan-Generator, Gründungskosten-Rechner und Rechtsform-Finder, ${VORLAGEN.length} Vertragsvorlagen und die Kategorieseiten des Anbieter-Vergleichs. Kein Konto, keine E-Mail-Adresse.`,
  },
  {
    q: "Gehört GründerX zu Gründer.de?",
    a: "Nein. Gründer.de ist eine Marke der Digital Business Pioneers GmbH in Köln. GründerX betreibt Sonni Buttke in Hamburg; die beiden Unternehmen haben nichts miteinander zu tun.",
  },
];

export default function WasIstGruenderx() {
  return (
    <KonzeptSeite
      typ="AboutPage"
      pfad="/was-ist-gruenderx"
      seoTitel="Was ist GründerX? Software für Gründung, Steuern und die ersten Monate | GründerX"
      beschreibung={`GründerX ist eine Software für Gründer in Deutschland: ${GUIDE_COUNT} Guides, ${TOOL_COUNT} Tools, Anbieter-Vergleich und KI-Assistent. Betreiber, Preise, was kostenlos ist und was nicht.`}
      h1="Was ist GründerX?"
      antwort={
        <p>
          GründerX ist eine Software für Gründer in Deutschland: {GUIDE_COUNT} Guides, {TOOL_COUNT} Tools und ein KI-Assistent
          führen durch Rechtsform, Gewerbeanmeldung, Steuern und die ersten Monate danach. Dahinter steht Sonni Buttke aus
          Hamburg; GründerX gehört nicht zu Gründer.de. Der volle Zugang kostet {MONAT} im Monat, ein Teil der Tools und Vorlagen
          ist kostenlos und ohne Konto nutzbar.
        </p>
      }
      stand={STAND}
      crumbs={[{ label: "Start", to: "/" }, { label: "Was ist GründerX?" }]}
      faq={FAQ}
      quellen={QUELLEN}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": GX_ORG_ID,
          name: "GründerX",
          url: `${SITE}/`,
          sameAs: GX_SAME_AS,
          disambiguatingDescription: "GründerX (gruenderx.de) ist eine eigenständige Lern- und Werkzeug-Plattform von Sonni Buttke und gehört nicht zu Gründer.de.",
        },
      ]}
      cluster={[
        { label: "Leistungen im Überblick", to: "/leistungen", text: "Was im Abo steckt, was kostenlos ist" },
        { label: "Preise", to: "/preise", text: `${MONAT} im Monat, ${JAHR} im Jahr` },
        { label: "GründerX oder Gründer.de?", to: "/vergleich/gruenderx-vs-gruender-de", text: "Zwei verschiedene Anbieter" },
        { label: "GründerX oder Excel?", to: "/vergleich/gruenderx-vs-excel", text: "Was eine Tabelle kann und was das Finanzamt verlangt" },
        { label: "Anbieter-Vergleich", to: "/anbieter", text: `${ANBIETER_ANZAHL} Anbieter in ${ANBIETER_KATEGORIEN} Kategorien` },
        { label: "Kostenlose Gründer-Tools", to: "/gratis-tools", text: "Ohne Konto, Ergebnis sofort" },
        { label: "Gewerbe anmelden nach Bundesland", to: "/gewerbe-anmelden", text: "Gebühr und Online-Weg je Land" },
        { label: "What is GründerX? (English)", to: "/en/what-is-gruenderx", text: "Diese Seite auf Englisch" },
      ]}
    >
      <section>
        <h2>Was GründerX macht</h2>
        <p className="mt-3">
          Gründen besteht aus vielen kleinen Pflichten in der richtigen Reihenfolge. GründerX legt sie in einen Fahrplan im
          Dashboard: Rechtsform wählen, Gewerbe anmelden, Fragebogen zur steuerlichen Erfassung, erste Rechnung, Umsatzsteuer,
          Buchhaltung. Wizards füllen amtliche Formulare vor, Rechner zeigen Steuern und Kosten, der KI-Assistent Felix
          beantwortet Fragen dazwischen. Dazu kommt ein Vergleich von {ANBIETER_ANZAHL} Anbietern vom Geschäftskonto bis zum
          Versand.
        </p>
      </section>

      <section>
        <h2>Für wen</h2>
        <p className="mt-3">Für alle, die in Deutschland ein Gewerbe oder eine Firma starten, mit eigenen Seiten für:</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {ZIELGRUPPEN.map((z) => (
            <li key={z.slug}>
              <Link to={`/${z.slug}`} className="text-accent-blue hover:underline">
                {ZIELGRUPPE_NAME[z.slug] ?? z.seoTitle.split(/[:|–]/)[0].trim()}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Was es nicht ist</h2>
        <p className="mt-3">
          {NOT_INCLUDED} Steuerberatung im Einzelfall dürfen nur die Berufe nach dem Steuerberatungsgesetz leisten (§ 2 StBerG),
          Rechtsberatung im Einzelfall regelt das Rechtsdienstleistungsgesetz (§ 2 RDG).
        </p>
      </section>

      <section>
        <h2>Wer dahinter steht</h2>
        <p className="mt-3">
          GründerX betreibt Sonni Buttke, laut Impressum als Einzelunternehmen mit Sitz in Hamburg; die Ummeldung auf die
          GründerX GmbH läuft. Sonni betreibt außerdem Arbitragex, eine Software für Amazon-Händler. GründerX ist im
          Startup-Ökosystem von Hamburg und bei OMR Reviews gelistet.
        </p>
      </section>
    </KonzeptSeite>
  );
}
