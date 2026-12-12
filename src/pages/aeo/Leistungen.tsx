import { Link } from "react-router-dom";
import { KonzeptSeite } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { CANCEL_NOTE, FOUNDER_SATZ, NOT_INCLUDED, PLANS, SOLO_CONTENTS, formatEurCents, schemaPrice } from "@/config/pricing";
import { ANBIETER_ANZAHL, ANBIETER_KATEGORIEN, GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { FREE_TOOLS } from "@/lib/freetools";
import { VORLAGEN } from "@/data/vorlagen";
import { GX_ORG_ID, SITE } from "@/config/entitaet";

/**
 * /leistungen (AEO-Konzept 08.12.2026): vollständige, maschinenlesbare Leistungsliste. Inhalt kommt aus
 * SOLO_CONTENTS (pricing.ts) – dieselbe Liste wie auf /preise, damit nichts auseinanderläuft.
 */
const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };
const MONAT = formatEurCents(PLANS.gruenderx.grossCents);
const JAHR = formatEurCents(PLANS["gruenderx-year"].grossCents);

const BLOECKE = SOLO_CONTENTS.map((z) => {
  const i = z.indexOf(":");
  return i > 0 ? { titel: z.slice(0, i).trim(), text: z.slice(i + 1).trim() } : { titel: z, text: "" };
});

const GRATIS = [
  { label: `${FREE_TOOLS.length} Gratis-Tools`, to: "/gratis-tools", text: "Businessplan, Gründungskosten, Rechtsform, Gewerbe abmelden, Steuertermine und mehr" },
  { label: `${VORLAGEN.length} Vertragsvorlagen`, to: "/vorlagen", text: "Word, PDF und Text, je mit Hinweisen und FAQ" },
  { label: `Anbieter-Vergleich in ${ANBIETER_KATEGORIEN} Kategorien`, to: "/anbieter", text: "Kurzfazit, Einstiegspreis brutto, Preisstand" },
  { label: "Ratgeber und Lexikon", to: "/ratgeber", text: "Gründung, Steuern, E-Commerce, US-Setup" },
];

const QUELLEN: Quelle[] = [
  { titel: "Preise und Leistungsumfang GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
  { titel: "§ 2 StBerG – Hilfeleistung in Steuersachen", url: "https://www.gesetze-im-internet.de/stberg/__2.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 2 RDG – Begriff der Rechtsdienstleistung", url: "https://www.gesetze-im-internet.de/rdg/__2.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 355 BGB – Widerrufsrecht bei Verbraucherverträgen", url: "https://www.gesetze-im-internet.de/bgb/__355.html", von: "Bundesministerium der Justiz" },
];

const FAQ: FaqEintrag[] = [
  { q: "Was kostet der volle Zugang?", a: `${MONAT} im Monat oder ${JAHR} im Jahr, brutto. ${FOUNDER_SATZ}` },
  { q: "Kann ich jederzeit kündigen?", a: CANCEL_NOTE },
  { q: "Was ist nicht enthalten?", a: NOT_INCLUDED },
  {
    q: "Gibt es verschiedene Tarife?",
    a: "Nein, es gibt einen Zugang mit vollem Funktionsumfang, monatlich oder jährlich bezahlt. Der Jahreszugang kostet so viel wie zehn Monate.",
  },
];

export default function Leistungen() {
  return (
    <KonzeptSeite
      typ="WebPage"
      pfad="/leistungen"
      seoTitel="Leistungen von GründerX: alles, was im Zugang steckt | GründerX"
      beschreibung={`Alle Leistungen von GründerX: ${GUIDE_COUNT} Guides, ${TOOL_COUNT} Tools, Steuer-Dashboard, Anbieter-Vergleich, KI-Assistent. ${MONAT} im Monat; was kostenlos ist und was nicht enthalten ist.`}
      h1="Leistungen von GründerX"
      antwort={
        <p>
          Der GründerX-Zugang enthält {GUIDE_COUNT} Schritt-für-Schritt-Guides, {TOOL_COUNT} Tools und Rechner, das
          Steuer-Dashboard, den Vergleich von {ANBIETER_ANZAHL} Anbietern und den KI-Assistenten Felix. Er kostet {MONAT} im
          Monat oder {JAHR} im Jahr und ist zum Ende jeder Periode kündbar. Gratis-Tools, Vorlagen und die Kategorieseiten des
          Anbieter-Vergleichs nutzt du ohne Konto.
        </p>
      }
      stand={STAND}
      crumbs={[{ label: "Start", to: "/" }, { label: "Leistungen" }]}
      faq={FAQ}
      quellen={QUELLEN}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "GründerX-Zugang",
          serviceType: "Software für Unternehmensgründung, Steuern und Buchhaltung",
          areaServed: { "@type": "Country", name: "Deutschland" },
          provider: { "@id": GX_ORG_ID },
          url: `${SITE}/leistungen`,
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Leistungen im GründerX-Zugang",
            itemListElement: BLOECKE.map((b) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: b.titel, description: b.text || b.titel } })),
          },
          offers: [
            { "@type": "Offer", name: "monatlich", price: schemaPrice(PLANS.gruenderx.grossCents), priceCurrency: "EUR", valueAddedTaxIncluded: true, url: `${SITE}/preise` },
            { "@type": "Offer", name: "jährlich", price: schemaPrice(PLANS["gruenderx-year"].grossCents), priceCurrency: "EUR", valueAddedTaxIncluded: true, url: `${SITE}/preise` },
          ],
        },
      ]}
      cluster={[
        { label: "Was ist GründerX?", to: "/was-ist-gruenderx", text: "Plattform und Betreiber" },
        { label: "Preise", to: "/preise", text: "Monat oder Jahr, Code FOUNDER" },
        { label: "Alle Tools", to: "/tools", text: `${TOOL_COUNT} Tools mit Beschreibung` },
        { label: "Alle Guides", to: "/guides", text: `${GUIDE_COUNT} Schritt-für-Schritt-Guides` },
        { label: "Selbst, Steuerberater oder GründerX?", to: "/vergleich/gruendung-selbst-steuerberater-gruenderx", text: "Kosten der Wege im Vergleich" },
        { label: "GründerX oder Gründer.de?", to: "/vergleich/gruenderx-vs-gruender-de", text: "Zwei verschiedene Anbieter" },
        { label: "GründerX oder Excel?", to: "/vergleich/gruenderx-vs-excel", text: "Was eine Tabelle kann und was das Finanzamt verlangt" },
      ]}
    >
      <section>
        <h2>Im Zugang enthalten</h2>
        <div className="mt-4 space-y-5">
          {BLOECKE.map((b) => (
            <div key={b.titel}>
              <h3>{b.titel}</h3>
              {b.text ? <p className="mt-1">{b.text}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Kostenlos, ohne Konto</h2>
        <ul className="mt-4 space-y-3">
          {GRATIS.map((g) => (
            <li key={g.to}>
              <Link to={g.to} className="font-medium text-accent-blue hover:underline">
                {g.label}
              </Link>
              <p className="text-sm text-muted-foreground">{g.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Nicht enthalten</h2>
        <p className="mt-3">{NOT_INCLUDED}</p>
      </section>
    </KonzeptSeite>
  );
}
