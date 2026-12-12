import { Link } from "react-router-dom";
import { EnSeite } from "@/components/public/EnSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { PLANS } from "@/config/pricing";
import { ANBIETER_ANZAHL, ANBIETER_KATEGORIEN, GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { FREE_TOOLS } from "@/lib/freetools";
import { VORLAGEN } from "@/data/vorlagen";
import { GX_ORG_ID, GX_SAME_AS, SITE } from "@/config/entitaet";

/**
 * /en/what-is-gruenderx (AEO-Konzept 08.12.2026): englische Entitätsseite, Gegenstück zu /was-ist-gruenderx.
 * Gleiche belegten Fakten (Impressum, pricing, kennzahlen, §§ 2 StBerG / 2 RDG), kein zusätzliches Versprechen.
 */
const STAND = { iso: "2026-12-08", text: "8 December 2026" };
const eur = (c: number) => `€${(c / 100).toFixed(2)}`;
const MONAT = eur(PLANS.gruenderx.grossCents);
const JAHR = eur(PLANS["gruenderx-year"].grossCents);

const QUELLEN: Quelle[] = [
  { titel: "Legal notice GründerX (Impressum)", url: "https://gruenderx.de/impressum", von: "GründerX" },
  { titel: "Prices GründerX", url: "https://gruenderx.de/preise", von: "GründerX" },
  { titel: "GründerX in the Hamburg startup ecosystem", url: "https://startupcity.hamburg/startups-ecosystem/grunderx", von: "Startup City Hamburg" },
  { titel: "GründerX on OMR Reviews", url: "https://omr.com/de/reviews/product/gruenderx", von: "OMR" },
  { titel: "Section 2 StBerG – assistance in tax matters (German)", url: "https://www.gesetze-im-internet.de/stberg/__2.html", von: "Federal Ministry of Justice" },
  { titel: "Section 2 RDG – definition of legal services (German)", url: "https://www.gesetze-im-internet.de/rdg/__2.html", von: "Federal Ministry of Justice" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Is GründerX the same as Gründer.de?",
    a: "No. Gründer.de is a magazine brand of Digital Business Pioneers GmbH in Cologne. GründerX (gruenderx.de) is run by Sonni Buttke in Hamburg. The two companies are not related; only the names sound alike.",
  },
  {
    q: "Is GründerX a tax adviser or a law firm?",
    a: "No. GründerX is software. In Germany, tax advice for an individual case may only be given by the professions named in the Tax Advisers Act (section 2 StBerG), and legal advice for an individual case is regulated by the Legal Services Act (section 2 RDG). GründerX explains forms and rules in general; the decisions and entries are yours.",
  },
  {
    q: "What can I use for free?",
    a: `${FREE_TOOLS.length} free tools such as a business plan generator, a start-up cost calculator and a legal form finder, ${VORLAGEN.length} contract templates and the category pages of the provider comparison. No account and no email address needed. All of them are in German.`,
  },
  {
    q: "How much does full access cost?",
    a: `${MONAT} per month or ${JAHR} per year, final prices including 19 % German VAT. You can cancel in your account at any time; access ends with the current billing period.`,
  },
];

export default function EnWasIst() {
  return (
    <EnSeite
      typ="AboutPage"
      pfad="/en/what-is-gruenderx"
      seoTitel="What is GründerX? Founder software for Germany"
      beschreibung={`GründerX is software for founders in Germany: ${GUIDE_COUNT} guides, ${TOOL_COUNT} tools, a provider comparison and an AI assistant. Who runs it, prices, what is free and what it is not.`}
      h1="What is GründerX?"
      antwort={
        <p>
          GründerX is software for people starting a business in Germany: {GUIDE_COUNT} guides, {TOOL_COUNT} tools and an AI
          assistant take you through legal form, trade registration, taxes and the first months after. It is run by Sonni
          Buttke in Hamburg and is not part of Gründer.de. Full access costs {MONAT} per month; some tools and templates are free
          without an account.
        </p>
      }
      stand={STAND}
      crumbs={[{ label: "GründerX", to: "/en" }, { label: "What is GründerX?" }]}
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
          disambiguatingDescription: "GründerX (gruenderx.de) is an independent learning and tools platform by Sonni Buttke and is not part of Gründer.de.",
        },
      ]}
    >
      <section>
        <h2>What GründerX does</h2>
        <p className="mt-3">
          Starting a business in Germany means many small duties in the right order. GründerX puts them into a roadmap in the
          dashboard: choose a legal form, register the trade (Gewerbeanmeldung), fill in the tax registration questionnaire in
          ELSTER, write the first invoice, handle VAT and bookkeeping. Wizards prepare official forms, calculators show taxes
          and costs, and the AI assistant Felix answers questions in between. On top comes a comparison of {ANBIETER_ANZAHL}{" "}
          providers in {ANBIETER_KATEGORIEN} categories, from business bank accounts to shipping.
        </p>
      </section>

      <section>
        <h2>Language</h2>
        <p className="mt-3">
          The product is German. The official forms it explains are German, and so are the guides, the tools and Felix. These
          English pages describe GründerX for readers who want to know what it is before they switch to the German site.
        </p>
      </section>

      <section>
        <h2>What it is not</h2>
        <p className="mt-3">
          GründerX does not file tax returns for you, does not prepare annual accounts and does not give individual tax or legal
          advice. If your case needs a binding answer, ask a Steuerberater (tax adviser) or a lawyer.
        </p>
      </section>

      <section>
        <h2>Who is behind it</h2>
        <p className="mt-3">
          GründerX is run by Sonni Buttke, according to the legal notice as a sole proprietorship based in Hamburg; the transfer
          to GründerX GmbH is in progress. Sonni also runs Arbitragex, software for Amazon sellers. GründerX is listed in the
          Hamburg startup ecosystem and on OMR Reviews. The German version of this page is{" "}
          <Link to="/was-ist-gruenderx" hrefLang="de" className="text-accent-blue hover:underline">
            Was ist GründerX?
          </Link>
          , the English start page is{" "}
          <Link to="/en" className="text-accent-blue hover:underline">
            GründerX in English
          </Link>
          .
        </p>
      </section>
    </EnSeite>
  );
}
