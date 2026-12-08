import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageHeader } from "@/components/landing/PageHeader";
import { Seo } from "@/components/Seo";
import { FaqH3, QuellenListe, citationSchema, type FaqEintrag, type Quelle } from "@/components/public/FaqH3";
import { breadcrumbSchema, faqSchema } from "@/lib/freetools/schema";
import { GX_ORG_ID, SITE, SONNI_PERSON } from "@/config/entitaet";

/**
 * Gerüst der sachlichen AEO-Seiten (Betreiber-Freigabe 08.12.2026, nur die Konzept-Seiten):
 * Antwort in den ersten drei Sätzen (lead), sichtbarer Stand + Autor, FAQ als H3 + FAQPage,
 * Quellen sichtbar und als `citation`, Cluster-Links. Die Person ist hier genau einmal voll
 * definiert (author); alles andere verweist nur per @id.
 */
export interface KonzeptSeiteProps {
  pfad: string;
  seoTitel: string;
  beschreibung: string;
  h1: string;
  /** Die Antwort: höchstens drei Sätze, steht direkt unter der H1. */
  antwort: ReactNode;
  stand: { iso: string; text: string };
  veroeffentlicht?: string;
  crumbs: { label: string; to?: string }[];
  faq: FaqEintrag[];
  quellen: Quelle[];
  cluster: { label: string; to: string; text?: string }[];
  /** Zusätzliche JSON-LD-Blöcke (z. B. Service, ItemList). */
  jsonLd?: Record<string, unknown>[];
  /** Hinweis am Seitenende, z. B. „keine Rechtsberatung“. */
  hinweis?: ReactNode;
  typ?: "Article" | "WebPage" | "AboutPage";
  children: ReactNode;
}

export function KonzeptSeite(p: KonzeptSeiteProps) {
  const url = `${SITE}${p.pfad}`;
  const haupt = {
    "@context": "https://schema.org",
    "@type": p.typ ?? "Article",
    ...(p.typ === "Article" || !p.typ ? { headline: p.h1 } : { name: p.h1 }),
    description: p.beschreibung,
    url,
    inLanguage: "de-DE",
    ...(p.veroeffentlicht ? { datePublished: p.veroeffentlicht } : {}),
    dateModified: p.stand.iso,
    author: SONNI_PERSON,
    publisher: { "@id": GX_ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(p.quellen.length ? { citation: citationSchema(p.quellen) } : {}),
  };
  const krumen = p.crumbs.map((c, i) => ({
    name: c.label,
    url: c.to ? `${SITE}${c.to === "/" ? "/" : c.to}` : url,
    i,
  }));

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={p.seoTitel}
        description={p.beschreibung}
        path={p.pfad}
        type="article"
        jsonLd={[haupt, ...(p.jsonLd ?? []), faqSchema(p.faq), breadcrumbSchema(krumen.map(({ name, url: u }) => ({ name, url: u })))]}
      />
      <Navbar />
      <main id="inhalt">
        <PageHeader
          width="max-w-4xl"
          crumbs={p.crumbs}
          title={p.h1}
          lead={
            <>
              <div className="text-lg leading-relaxed text-foreground">{p.antwort}</div>
              <p className="mt-4 text-sm text-muted-foreground">
                Stand: <time dateTime={p.stand.iso}>{p.stand.text}</time> · Autor und verantwortlich:{" "}
                <a href="https://sonnibuttke.com/" className="text-accent-blue hover:underline">
                  Sonni Buttke
                </a>
                , Gründer von GründerX
              </p>
            </>
          }
        />
        <div className="container max-w-4xl px-4">
          <article className="prose-gx space-y-10 py-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:leading-relaxed [&_p]:leading-relaxed [&_p]:text-muted-foreground">
            {p.children}
          </article>
          <FaqH3 items={p.faq} />
          <QuellenListe quellen={p.quellen} stand={p.stand.text} />
          {p.hinweis ? <p className="pb-6 text-sm text-muted-foreground">{p.hinweis}</p> : null}
          <section className="border-t border-border py-10" aria-labelledby="cluster-titel">
            <h2 id="cluster-titel" className="text-xl font-semibold text-foreground">
              Passt dazu
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.cluster.map((c) => (
                <li key={c.to}>
                  <Link to={c.to} className="font-medium text-accent-blue hover:underline">
                    {c.label}
                  </Link>
                  {c.text ? <p className="text-sm text-muted-foreground">{c.text}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

/** Einfache Tabelle für die Konzept-Seiten. */
export function Tabelle({ kopf, zeilen, titel }: { kopf: string[]; zeilen: ReactNode[][]; titel: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="sr-only">{titel}</caption>
        <thead className="border-b border-border bg-secondary/50 text-xs text-muted-foreground">
          <tr>
            {kopf.map((k) => (
              <th key={k} scope="col" className="px-4 py-3 font-medium">
                {k}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {zeilen.map((z, i) => (
            <tr key={i} className="align-top">
              {z.map((zelle, j) => (
                <td key={j} className={j === 0 ? "px-4 py-3 font-medium text-foreground" : "px-4 py-3 text-muted-foreground"}>
                  {zelle}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
