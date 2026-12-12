import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { citationSchema, type FaqEintrag, type Quelle } from "@/components/public/FaqH3";
import { breadcrumbSchema, faqSchema } from "@/lib/freetools/schema";
import { GX_ORG_ID, SITE, SONNI_PERSON } from "@/config/entitaet";
import { SPRACH_PAARE } from "@/config/sprachen";

/**
 * Gerüst der englischen Kernseiten (AEO-Konzept 08.12.2026, Betreiber: „alle Lücken schließen“).
 * Wie KonzeptSeite (Antwort zuerst, Stand + Autor, FAQ als H3 + FAQPage, Quellen + citation,
 * Person genau einmal voll definiert), aber mit englischer Kopf- und Fußzeile: Navbar und Footer
 * der Seite sind deutsch. hreflang setzt die Seo-Komponente aus src/config/sprachen.ts.
 */
export interface EnSeiteProps {
  pfad: string;
  seoTitel: string;
  beschreibung: string;
  h1: string;
  antwort: ReactNode;
  stand: { iso: string; text: string };
  crumbs: { label: string; to?: string }[];
  faq: FaqEintrag[];
  quellen: Quelle[];
  jsonLd?: Record<string, unknown>[];
  typ?: "WebPage" | "AboutPage";
  children: ReactNode;
}

export function EnSeite(p: EnSeiteProps) {
  const url = `${SITE}${p.pfad}`;
  const deutsch = SPRACH_PAARE.find((x) => x.en === p.pfad)?.de ?? "/";
  const haupt = {
    "@context": "https://schema.org",
    "@type": p.typ ?? "WebPage",
    name: p.h1,
    description: p.beschreibung,
    url,
    inLanguage: "en",
    dateModified: p.stand.iso,
    author: SONNI_PERSON,
    publisher: { "@id": GX_ORG_ID },
    about: { "@id": GX_ORG_ID },
    ...(p.quellen.length ? { citation: citationSchema(p.quellen) } : {}),
  };
  const krumen = p.crumbs.map((c) => ({ name: c.label, url: c.to ? `${SITE}${c.to}` : url }));

  return (
    <div className="min-h-screen bg-background" lang="en">
      <Seo
        title={p.seoTitel}
        description={p.beschreibung}
        path={p.pfad}
        jsonLd={[haupt, ...(p.jsonLd ?? []), faqSchema(p.faq), breadcrumbSchema(krumen)]}
      />
      <header className="border-b border-border">
        <div className="container flex max-w-4xl items-center justify-between px-4 py-4">
          <Link to="/en" className="text-lg font-bold text-foreground">
            GründerX
          </Link>
          <nav aria-label="Language and main pages" className="flex items-center gap-5 text-sm">
            <Link to="/en/what-is-gruenderx" className="text-muted-foreground hover:text-foreground">
              What is GründerX?
            </Link>
            <Link to={deutsch} hrefLang="de" lang="de" className="font-medium text-accent-blue hover:underline">
              Deutsch
            </Link>
          </nav>
        </div>
      </header>
      <main id="inhalt" className="container max-w-4xl px-4">
        <nav aria-label="Breadcrumb" className="pt-8 text-sm text-muted-foreground">
          {p.crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 ? " / " : ""}
              {c.to ? (
                <Link to={c.to} className="hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">{p.h1}</h1>
        <div className="mt-5 text-lg leading-relaxed text-foreground">{p.antwort}</div>
        <p className="mt-4 text-sm text-muted-foreground">
          Last checked: <time dateTime={p.stand.iso}>{p.stand.text}</time> · Author and responsible:{" "}
          <a href="https://sonnibuttke.com/" className="text-accent-blue hover:underline">
            Sonni Buttke
          </a>
          , founder of GründerX
        </p>
        <article className="space-y-10 py-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_li]:leading-relaxed [&_p]:leading-relaxed [&_p]:text-muted-foreground">
          {p.children}
        </article>
        <section className="py-10" aria-labelledby="faq-titel">
          <h2 id="faq-titel" className="text-2xl font-semibold text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
            {p.faq.map((f) => (
              <div key={f.q} className="px-5 py-5 md:px-6">
                <h3 className="text-base font-semibold text-foreground">{f.q}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="py-8" aria-labelledby="quellen-titel">
          <h2 id="quellen-titel" className="text-xl font-semibold text-foreground">
            Sources
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Checked on {p.stand.text}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {p.quellen.map((q) => (
              <li key={q.url}>
                <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
                  {q.titel}
                </a>
                {q.von ? <span className="text-muted-foreground"> – {q.von}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="container flex max-w-4xl flex-wrap gap-x-6 gap-y-2 px-4 py-8 text-sm text-muted-foreground">
          <span>GründerX · Sonni Buttke · Hamburg, Germany</span>
          <Link to="/impressum" hrefLang="de" className="hover:underline">
            Legal notice (Impressum, German)
          </Link>
          <Link to="/datenschutz" hrefLang="de" className="hover:underline">
            Privacy policy (German)
          </Link>
          <Link to="/preise" hrefLang="de" className="hover:underline">
            Prices (German)
          </Link>
          <Link to="/" hrefLang="de" className="hover:underline">
            German website
          </Link>
        </div>
      </footer>
    </div>
  );
}
