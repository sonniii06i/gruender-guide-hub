import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { LandingPage, type LandingFaq } from "@/components/landing/LandingPage";
import { findLandingTool, relatedLandingTools } from "@/data/features";
import { toolDaten } from "@/lib/landingDaten";
import { RATGEBER_VORRANG, relatedGuidesFor } from "@/lib/internalLinks";
import { RelatedArticles } from "@/components/landing/RelatedArticles";
import { LexikonVerweise } from "@/components/lexikon/LexikonVerweise";
import { Gift, ArrowRight, Lock } from "@/components/icons/gx";
import { StartAngebotButton } from "@/components/StartAngebotButton";
import { useAuth } from "@/hooks/useAuth";
import { isGruenderXIosApp } from "@/lib/iosApp";
import { GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { TRIAL_TOOL_BY_SLUG, TRIAL_CLAIM } from "@/lib/freetools/trialTools";
import { PRO_MONTH_GROSS_CENTS, formatEurCents, schemaPrice } from "@/config/pricing";
import { guideHref } from "@/data/guideMerges";
import { screenFuerTool } from "@/data/screenshots";
import { NewsletterOptin } from "@/components/NewsletterOptin";
import { ToolTrialProvider } from "@/components/freetools/ToolTrial";
import { TOOL_FAQ } from "@/data/toolFaq";
import { TOOL_TIEFE } from "@/data/toolTiefe";
import { ToolTiefe } from "@/components/landing/ToolTiefe";

// Freie Tools (trialTools.frei, 11.11.2026): das Tool selbst steht direkt auf der Landing – Google bevorzugt bei
// Rechner-Suchen Seiten, auf denen man sofort rechnen kann. Dazu der Einbettcode (Linkköder, Top-1-Programm).
const FREIE_TOOLS: Record<string, LazyExoticComponent<ComponentType<{ rahmen?: boolean }>>> = {
  "lucid-wizard": lazy(() => import("./LucidWizard.tsx")),
  "weee-check": lazy(() => import("./WeeeCheck.tsx")),
};
// Überschrift, Satz und Knopf je freiem Tool: Der WEEE-Check fragt ein Verzeichnis ab, er rechnet nicht im Browser.
const FREI_TEXT: Record<string, { titel: string; text: string; knopf: string }> = {
  "lucid-wizard": {
    titel: "Jetzt rechnen: kostenlos und ohne Anmeldung",
    text: "Kein Konto, keine E-Mail, so oft du willst. Die Rechnung läuft komplett in deinem Browser.",
    knopf: "Kostenlos rechnen",
  },
  "weee-check": {
    titel: "Marke jetzt prüfen: kostenlos und ohne Anmeldung",
    text: "Kein Konto, keine E-Mail, so oft du willst. Der Check fragt live das öffentliche Verzeichnis der stiftung ear ab.",
    knopf: "Kostenlos prüfen",
  },
};
// Abo-Tools mit freiem Teil (25.12.2026): „umsatzsteuer rechner“ sucht einen Rechner, die Seite hatte nur Text und war
// nicht indexiert. Netto/Brutto rechnet jetzt jeder direkt hier, die übrigen Fälle bleiben im Abo (AboStart darunter).
const UstRechnerFrei = lazy(() => import("@/components/freetools/UstRechnerFrei"));
const UstRechnerErklaerung = lazy(() => import("@/components/freetools/UstRechnerErklaerung"));
const TEILFREI: Record<string, { bereich: string; name: string; kosten: string; aboSatz: string }> = {
  "ust-rechner": {
    bereich: "Steuern",
    name: "Umsatzsteuer-Rechner netto und brutto",
    kosten: "Die Umrechnung von netto und brutto mit 19 %, 7 % und den Normalsätzen für Frankreich, Italien und Spanien ist kostenlos, ohne Konto. Die Prüfungen zu § 19, § 13b, OSS und innergemeinschaftlicher Lieferung gehören zum GründerX-Abo",
    aboSatz: "§ 19, § 13b, OSS und EU-Lieferungen prüfst du im GründerX-Abo",
  },
};
const EINBETTCODE: Record<string, string> = {
  "lucid-wizard":
    '<iframe src="https://gruenderx.de/einbetten/verpackungslizenz-rechner" title="Verpackungslizenz-Rechner" width="100%" height="900" style="border:0;max-width:900px" loading="lazy"></iframe>\n' +
    '<p style="font-size:12px">Verpackungslizenz-Rechner von <a href="https://gruenderx.de/tools/lucid-wizard">GründerX</a></p>',
};

const TOOL_CAT_TOPIC: Record<string, string> = {
  starter: "gruendung", rechtsform: "gruendung", steuer: "steuern", buchhaltung: "buchhaltung",
  marken: "marken", launch: "ecommerce", international: "international", anbieter: "banking",
};

const SITE = "https://gruenderx.de";
const AUTOR = { "@type": "Person", name: "Sonni Buttke", jobTitle: "Gründer von GründerX", url: `${SITE}/impressum` };

/**
 * Öffentliche Marketing-Landing pro Cockpit-Tool (/tools/:slug).
 * Zeigt KEINEN Bezahl-Inhalt — nur Pitch, Ergebnis, Disclaimer, FAQ und CTA
 * in die Paywall. Crawlbar → SEO-Top-of-Funnel.
 */
const ToolLanding = () => {
  const { slug = "" } = useParams();
  const tool = findLandingTool(slug);
  // Verkaufstext nur dieses Tools laden statt der Texte aller Tools und Guides.
  const daten = tool ? toolDaten(slug) : null;

  if (!tool || !daten) {
    return (
      <div className="min-h-screen bg-background">
        <Seo title="Tool nicht gefunden | GründerX" description="Dieses Tool existiert nicht." path={`/tools/${slug}`} noindex />
        <Navbar />
        <main className="container max-w-xl px-4 pb-24 pt-36 text-center">
          <h1 className="mb-3 text-3xl font-semibold tracking-tight">Tool nicht gefunden</h1>
          <p className="mb-7 text-muted-foreground">Diese Seite existiert nicht (mehr).</p>
          <Button asChild size="lg" className="h-11 rounded-xl bg-gradient-primary font-semibold"><Link to="/tools">Alle Tools ansehen</Link></Button>
        </main>
        <Footer />
      </div>
    );
  }

  const cat = TEILFREI[slug]?.bereich ?? tool.categoryTitle.replace(/^[^\wÄÖÜäöü]+/, "").trim();
  const { copy } = daten;
  const related = relatedLandingTools(slug);
  const topic = TOOL_CAT_TOPIC[tool.categorySlug];
  const matchCtx = { text: `${tool.title} ${tool.desc}`, topic };
  const relatedGuides = relatedGuidesFor(matchCtx, 4);
  // WEEE-Check, Brand-Check, LUCID-Wizard, Gründungskosten: frei ohne Konto und ohne E-Mail (trialTools.frei).
  const trial = TRIAL_TOOL_BY_SLUG[slug];
  const teilfrei = TEILFREI[slug];

  // Textteil (Top-1-Programm Punkt 3) nur für Tools mit Eintrag in data/toolTiefe.ts.
  const tiefe = TOOL_TIEFE[slug];

  const kostenFaq: LandingFaq = {
    q: `Was kostet die Nutzung?`,
    a: trial
      ? `„${tool.title}" ist kostenlos: kein Konto, keine E-Mail-Adresse, so oft du willst. Alle anderen Rechner, Wizards und Guides nutzt du mit dem GründerX-Abo ab ${formatEurCents(PRO_MONTH_GROSS_CENTS)} im Monat inkl. USt.`
      : teilfrei
      ? `${teilfrei.kosten} ab ${formatEurCents(PRO_MONTH_GROSS_CENTS)} im Monat inkl. USt.`
      : `Das Tool ist Teil des GründerX-Abos ab ${formatEurCents(PRO_MONTH_GROSS_CENTS)} im Monat inkl. USt., mit Zugriff auf alle Rechner, Wizards und Schritt-für-Schritt-Guides. Alle Preise stehen auf gruenderx.de/preise.`,
  };

  const faq: LandingFaq[] = tiefe ? [...tiefe.faq, kostenFaq] : [
    // Eigene Fragen der Seite zuerst (Suchanfrage vor Produktfrage), dann die drei allgemeinen.
    ...(TOOL_FAQ[slug] ?? []),
    { q: `Was ist „${tool.title}"?`, a: `${tool.desc} Teil von ${cat} im GründerX-Dashboard.` },
    {
      q: `Für wen ist „${tool.title}" gedacht?`,
      a: `${tool.categoryTagline}. Gebaut für Gründerinnen und Gründer von 12 bis 70: von der ersten Website oder App über Nebengewerbe bis zu E-Commerce, Creator und US-Setup.`,
    },
    kostenFaq,
  ];

  const jsonLd = [
    ...(tiefe
      ? [
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: copy.seoTitle,
            description: copy.seoDescription,
            url: `${SITE}/tools/${tool.slug}`,
            inLanguage: "de-DE",
            dateModified: tiefe.stand.iso,
            author: AUTOR,
            publisher: { "@type": "Organization", name: "GründerX", url: SITE },
            citation: tiefe.quellen.map((q) => q.href),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: tool.title,
      description: copy.seoDescription,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE}/tools/${tool.slug}`,
      offers: {
        "@type": "Offer",
        category: "subscription",
        price: schemaPrice(PRO_MONTH_GROSS_CENTS),
        priceCurrency: "EUR",
        url: `${SITE}/preise`,
      },
      provider: { "@type": "Organization", name: "GründerX", url: SITE },
    },
    ...(teilfrei
      ? [
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: teilfrei.name,
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url: `${SITE}/tools/${tool.slug}`,
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            provider: { "@type": "Organization", name: "GründerX", url: SITE },
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Start", item: SITE },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE}/tools` },
        { "@type": "ListItem", position: 3, name: tool.title, item: `${SITE}/tools/${tool.slug}` },
      ],
    },
  ];

  return (
    <LandingPage
      ctaName="tool"
      seoTitle={copy.seoTitle}
      seoDescription={copy.seoDescription}
      path={`/tools/${tool.slug}`}
      jsonLd={jsonLd}
      crumbs={[{ label: "Start", to: "/" }, { label: "Tools", to: "/tools" }, { label: tool.title }]}
      eyebrow={cat}
      heading={tiefe?.h1 ?? tool.title}
      lead={copy.lead}
      urgency={copy.urgency}
      outcomes={copy.outcomes}
      disclaimer={copy.disclaimer}
      faq={faq}
      screenshot={trial?.frei || teilfrei ? undefined : screenFuerTool(tool.slug, tool.categorySlug)}  // freie Tools: echter Rechner statt Bild
      topSlot={
        trial && trial.frei && FREIE_TOOLS[trial.slug] ? (
          tiefe ? (
            // Freies Tool mit Textteil: erst das Werkzeug (Suchabsicht „prüfen“), darunter Antwort, Tabelle, Quellen.
            <div className="space-y-14 md:space-y-20">
              <FreiesTool slug={trial.slug} tool={trial} />
              <ToolTiefe t={tiefe} />
            </div>
          ) : (
            <FreiesTool slug={trial.slug} tool={trial} />
          )
        ) : trial ? (
          <>
            <section className="flex flex-col gap-4 rounded-2xl border border-brand-green/25 bg-brand-green-soft p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-brand-green shadow-card">
                  <Gift className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold">{TRIAL_CLAIM}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Kein Konto, keine E-Mail-Adresse, keine Zahlung: Du nutzt „{tool.title}" kostenlos und so oft du
                    willst. Das Ergebnis siehst du sofort.
                  </p>
                </div>
              </div>
              <Button asChild size="lg" className="h-11 shrink-0 gap-2 rounded-xl bg-gradient-primary font-semibold hover:opacity-95">
                <Link to={trial.trialPath}>
                  Kostenlos prüfen <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </section>
          </>
        ) : teilfrei ? (
          <>
            <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-secondary" aria-hidden="true" />}>
              <UstRechnerFrei />
            </Suspense>
            <div className="mt-6">
              <AboStart titel={tool.title} slug={tool.slug} satz={teilfrei.aboSatz} />
            </div>
            <Suspense fallback={null}>
              <UstRechnerErklaerung />
            </Suspense>
          </>
        ) : tiefe ? (
          // Abo-Tool mit Textteil (growth-lp, Zusammenführung 19.12.): erst das Startangebot (Funnel 18.12.), darunter Antwort, Tabelle, Quellen.
          <div className="space-y-14 md:space-y-20">
            <AboStart titel={tool.title} slug={tool.slug} />
            <ToolTiefe t={tiefe} />
          </div>
        ) : (
          <AboStart titel={tool.title} slug={tool.slug} />
        )
      }
      ctaTitle={trial?.frei ? "Alle weiteren Gründungs-Tools im GründerX-Dashboard" : `„${tool.title}" unbegrenzt im GründerX-Dashboard`}
      ctaText={`Mit dem Abo ab ${formatEurCents(PRO_MONTH_GROSS_CENTS)} im Monat (inkl. USt.) nutzt du dieses Tool und alle anderen Rechner, Wizards und Schritt-für-Schritt-Guides aus der Tool-Übersicht.`}
      primaryHref={trial ? trial.trialPath : "/preise"}
      primaryLabel={trial ? (trial.frei ? (FREI_TEXT[slug]?.knopf ?? "Kostenlos rechnen") : "Kostenlos prüfen") : "Preise & Leistungen"}
      secondaryHref={trial ? "/preise" : tool.route!}
      secondaryLabel={trial ? "Preise & Leistungen" : "Tool öffnen"}
      relatedTitle="Passende Tools"
      related={related.map((r) => ({ to: `/tools/${r.slug}`, title: r.title, desc: r.desc }))}
      relatedGroups={[
        {
          title: "Passende Schritt-für-Schritt-Guides",
          items: relatedGuides.map((r) => ({ to: guideHref(r.slug), title: r.title, desc: r.desc })),
        },
      ]}
      bottomSlot={
        <>
          <NewsletterOptin
            quelle={`tool:${tool.slug}`}
            titel="Fristen & Änderungen, die dich betreffen"
            text="Wir melden uns kurz, bevor eine Steuerfrist abläuft oder sich für Gründer etwas ändert (z. B. neue Pflichten, Förderungen, Gebühren). Höchstens zwei Mails pro Woche, meist seltener."
          />
          <LexikonVerweise pfad={`/tools/${tool.slug}`} className="mb-12" />
          <RelatedArticles context={matchCtx} vorrang={RATGEBER_VORRANG[slug]} />
        </>
      }
    />
  );
};

// Funnel 18.12.2026: Auf Abo-Tool-Seiten führte „Tool öffnen“ ausgeloggt nur zur Mitglieder-Wand (/auth);
// 5 von 5 Personen seit 26.10. gingen von dort zurück, 0 Klicks an der Wand. Der erste Käufer (09.12.) kam über
// eine Tool-Seite und kaufte das Startangebot. Deshalb steht es hier direkt, mit Gratis-Tools als Ausweg.
// Eingeloggt ausgeblendet (user ist im Prerender und beim ersten Client-Render null → kein Hydration-Bruch).
function AboStart({ titel, slug, satz }: { titel: string; slug: string; satz?: string }) {
  const { user } = useAuth();
  if (user || isGruenderXIosApp()) return null;
  return (
    <section
      data-testid="tool-abo-start"
      className="flex flex-col gap-4 rounded-2xl border border-brand-green/25 bg-brand-green-soft p-5 sm:flex-row sm:items-center sm:justify-between md:p-6"
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-brand-green shadow-card">
          <Lock className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold">{satz ?? `„${titel}" gehört zum GründerX-Abo`}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Teste es mit allen {TOOL_COUNT} Tools und {GUIDE_COUNT} Guides. Ohne Abo kannst du die{" "}
            <Link to="/gratis-tools" data-cta={`tool-start:${slug}:gratis-tools`} className="font-medium text-primary underline-offset-2 hover:underline">
              Gratis-Tools
            </Link>{" "}
            nutzen, ohne Konto.
          </p>
        </div>
      </div>
      <StartAngebotButton cta={`tool-start:${slug}:start1`} className="shrink-0 sm:w-64" />
    </section>
  );
}

function FreiesTool({ slug, tool }: { slug: string; tool: NonNullable<(typeof TRIAL_TOOL_BY_SLUG)[string]> }) {
  const Werkzeug = FREIE_TOOLS[slug];
  const code = EINBETTCODE[slug];
  return (
    <section id="rechner" className="rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
      <div className="mb-4 flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
          <Gift className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-semibold">{FREI_TEXT[slug]?.titel ?? FREI_TEXT["lucid-wizard"].titel}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{FREI_TEXT[slug]?.text ?? FREI_TEXT["lucid-wizard"].text}</p>
        </div>
      </div>
      <ToolTrialProvider tool={tool} ohneHinweis>
        <Suspense fallback={<div className="h-72 animate-pulse rounded-xl bg-secondary" aria-hidden="true" />}>
          <Werkzeug rahmen={false} />
        </Suspense>
      </ToolTrialProvider>
      {code && (
        <details className="mt-6 rounded-xl border border-border bg-background p-4 text-sm" id="einbinden">
          <summary className="cursor-pointer font-semibold">Rechner auf deiner Website einbinden</summary>
          <p className="mt-2 text-muted-foreground">
            Kostenlos für Blogs, Beratungen und Shop-Ratgeber. Der eingebettete Rechner lädt keine Cookies, kein Tracking
            und keine Werbung und rechnet mit denselben Tarifen wie hier.
          </p>
          <textarea
            readOnly
            rows={4}
            value={code}
            aria-label="Code zum Einbinden"
            onFocus={(e) => e.currentTarget.select()}
            className="mt-3 w-full rounded-lg border border-border bg-card p-2 font-mono text-xs"
          />
        </details>
      )}
    </section>
  );
}

export default ToolLanding;
