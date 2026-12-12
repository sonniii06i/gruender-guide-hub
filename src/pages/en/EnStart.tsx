import { Link } from "react-router-dom";
import { EnSeite } from "@/components/public/EnSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { PLANS, schemaPrice } from "@/config/pricing";
import { ANBIETER_ANZAHL, GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { GX_ORG_ID } from "@/config/entitaet";

/**
 * /en (AEO-Konzept 08.12.2026): englische Startseite. Zahlen aus Code (kennzahlen, pricing).
 * Ehrlich: Guides und Tools sind deutsch; die Seite erklärt, was GründerX ist und für wen.
 */
const STAND = { iso: "2026-12-08", text: "8 December 2026" };
const eur = (c: number) => `€${(c / 100).toFixed(2)}`;
const MONAT = eur(PLANS.gruenderx.grossCents);
const JAHR = eur(PLANS["gruenderx-year"].grossCents);

const QUELLEN: Quelle[] = [
  { titel: "Legal notice GründerX (Impressum)", url: "https://gruenderx.de/impressum", von: "GründerX" },
  { titel: "Prices GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
  { titel: "GründerX in the Hamburg startup ecosystem", url: "https://startupcity.hamburg/startups-ecosystem/grunderx", von: "Startup City Hamburg" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Is GründerX available in English?",
    a: "Not yet. The guides, tools and the AI co-pilot Felix work in German, because the forms they explain (trade registration, the tax registration questionnaire in ELSTER) are German. These English pages explain what GründerX is, so you can decide whether it fits you.",
  },
  {
    q: "What does GründerX cost?",
    a: `${MONAT} per month or ${JAHR} per year, including 19 % German VAT, cancellable at any time to the end of the current billing period. Free tools and contract templates work without an account.`,
  },
  {
    q: "Does GründerX replace a tax adviser?",
    a: "No. GründerX is software with guides and calculators. Under German law, business tax advice for an individual case may only be given by authorised persons such as a Steuerberater. GründerX explains the forms in general and you fill them in yourself.",
  },
];

export default function EnStart() {
  return (
    <EnSeite
      pfad="/en"
      seoTitel="GründerX: start a business in Germany, step by step"
      beschreibung={`GründerX is a German platform for founders: ${GUIDE_COUNT} step-by-step guides, ${TOOL_COUNT} tools and an AI co-pilot for trade registration, ELSTER, legal form and taxes. In German, from ${MONAT}/month.`}
      h1="GründerX: start a business in Germany, step by step"
      antwort={
        <p>
          GründerX is a German software platform that walks founders through starting a business in Germany: trade
          registration, the tax registration questionnaire, choosing a legal form, invoices and VAT. It has {GUIDE_COUNT}{" "}
          step-by-step guides, {TOOL_COUNT} tools and calculators and an AI co-pilot called Felix, all in German. Access costs{" "}
          {MONAT} per month; many tools are free without an account.
        </p>
      }
      stand={STAND}
      crumbs={[{ label: "GründerX", to: "/en" }, { label: "English" }]}
      faq={FAQ}
      quellen={QUELLEN}
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "GründerX",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          inLanguage: "de",
          url: "https://gruenderx.de/",
          publisher: { "@id": GX_ORG_ID },
          offers: [
            { "@type": "Offer", name: "Monthly", price: schemaPrice(PLANS.gruenderx.grossCents), priceCurrency: "EUR", url: "https://gruenderx.de/preise" },
            { "@type": "Offer", name: "Yearly", price: schemaPrice(PLANS["gruenderx-year"].grossCents), priceCurrency: "EUR", url: "https://gruenderx.de/preise" },
          ],
        },
      ]}
    >
      <section>
        <h2>Who it is for</h2>
        <p className="mt-3">
          People who start a business in Germany and want to do the paperwork themselves: a side business next to a job,
          freelancers, online sellers on Amazon or TikTok Shop, creators, students and founders under 18 together with their
          parents. You should be able to read German, because the forms and the guides are German.
        </p>
      </section>
      <section>
        <h2>What you get</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-muted-foreground">
          <li>A roadmap in the dashboard that shows which step comes next and which deadlines are running.</li>
          <li>Wizards for the trade registration (Gewerbeanmeldung) and the tax registration questionnaire (Fragebogen zur steuerlichen Erfassung).</li>
          <li>Calculators for taxes, hourly rates and costs, an invoice generator and a tax calendar.</li>
          <li>A public comparison of {ANBIETER_ANZAHL} service providers such as accounting software, banks and insurance.</li>
        </ul>
        <p className="mt-4">
          More detail, including who runs GründerX and how it differs from the similarly named magazine Gründer.de, is on{" "}
          <Link to="/en/what-is-gruenderx" className="text-accent-blue hover:underline">
            What is GründerX?
          </Link>
          . The German site starts at{" "}
          <Link to="/" hrefLang="de" className="text-accent-blue hover:underline">
            gruenderx.de
          </Link>
          .
        </p>
      </section>
    </EnSeite>
  );
}
