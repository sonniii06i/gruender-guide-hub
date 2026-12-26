import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, Gift, Clock, ShieldCheck } from "@/components/icons/gx";
import { Seo } from "@/components/Seo";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageHeader } from "@/components/landing/PageHeader";
import { PublicSection, FaqList } from "@/components/public/PublicBlocks";
import { FreeToolWizard } from "@/components/freetools/FreeToolWizard";
import { FreeToolPromo } from "@/components/freetools/FreeToolPromo";
import { UstProtokollVormerken } from "@/components/freetools/UstProtokollVormerken";
import { FREE_TOOLS, type ToolConfig } from "@/lib/freetools";
import type { ToolTabelle } from "@/lib/freetools/types";
import { faqSchema, howToSchema, breadcrumbSchema, serviceSchema } from "@/lib/freetools/schema";
import { trackTraffic } from "@/utils/analytics";

const SITE = "https://gruenderx.de";

function Tabelle({ t }: { t: ToolTabelle }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead className="bg-muted/50 text-foreground">
          <tr>
            {t.kopf.map((k) => (
              <th key={k} scope="col" className="px-3 py-2.5 font-semibold">{k}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.zeilen.map((z, i) => (
            <tr key={i} className="border-t border-border/70">
              {z.map((c, j) => (
                <td key={j} className={j === 0 ? "px-3 py-2.5 font-medium text-foreground" : "px-3 py-2.5 tabular-nums text-muted-foreground"}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface FreeToolPageProps {
  config: ToolConfig;
}

const TRUST = [
  { icon: Gift, label: "Sofort & kostenlos", desc: "Vollständiges Ergebnis direkt ansehen, kopieren & als PDF laden" },
  { icon: Clock, label: "In Minuten fertig", desc: "Schritt für Schritt, ohne Fachchinesisch" },
  { icon: ShieldCheck, label: "Ohne Anmeldung & E-Mail", desc: "Kein Konto, kein E-Mail-Zwang, keine Zahlung" },
];

export default function FreeToolPage({ config }: FreeToolPageProps) {
  const jsonLd = [
    serviceSchema(config.seo.title, config.seo.description),
    howToSchema(
      config.knopf ?? `${config.documentName} kostenlos erstellen`,
      config.seo.description,
      config.steps.map((st) => ({ name: st.title, text: st.subtitle || `Schritt: ${st.title}` }))
    ),
    faqSchema(config.seo.faqs),
    breadcrumbSchema([
      { name: "Start", url: `${SITE}/` },
      { name: "Gratis-Tools", url: `${SITE}/gratis-tools` },
      { name: config.shortTitle, url: `${SITE}/${config.slug}` },
    ]),
  ];

  const others = FREE_TOOLS.filter((t) => t.slug !== config.slug);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={config.seo.title}
        description={config.seo.description}
        path={`/${config.slug}`}
        canonicalUrl={config.seo.canonicalUrl}
        type="website"
        jsonLd={jsonLd}
      />
      <Navbar />
      <main>
        <PageHeader zentriert
          width="max-w-3xl"
          crumbs={[{ label: "Start", to: "/" }, { label: "Gratis-Tools", to: "/gratis-tools" }, { label: config.shortTitle }]}
          kicker={
            config.badge ? (
              <span className="inline-flex items-center rounded-full border border-foreground/25 bg-accent px-3 py-1 text-[13px] font-medium text-accent-blue">
                {config.badge}
              </span>
            ) : undefined
          }
          title={config.heroTitle}
          lead={<p>{config.heroSubtitle}</p>}
        >
          <ul className="grid gap-3 sm:grid-cols-3">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3.5 shadow-card">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground/70">
                  <t.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{t.label}</span>
                  <span className="block text-xs leading-relaxed text-muted-foreground">{t.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </PageHeader>

        {config.kurzantwort && (
          <section className="container max-w-3xl px-4 pt-10" aria-labelledby="kurzantwort">
            <h2 id="kurzantwort" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{config.kurzantwort.titel}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Von{" "}
              <Link to="/impressum" rel="author" className="font-medium text-foreground hover:underline">Sonni Buttke</Link>, Gründer von GründerX
              {config.stand && <> · Stand: {config.stand}</>}
            </p>
            <div className="mt-4 space-y-3">
              {config.kurzantwort.text.map((p, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </div>
            {config.kurzantwort.tabelle && <Tabelle t={config.kurzantwort.tabelle} />}
            {config.kurzantwort.fussnote && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{config.kurzantwort.fussnote}</p>}
            {config.downloads && config.downloads.length > 0 && (
              <ul className="mt-5 space-y-2">
                {config.downloads.map((dl) => (
                  <li key={dl.href}>
                    <a
                      href={dl.href}
                      download
                      className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:underline"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" /> {dl.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Wizard */}
        <section className="pb-16 pt-10 md:pb-20 md:pt-12" aria-label={config.knopf ?? `${config.documentName} erstellen`}>
          {/* 20%-Rabatt-Promo (Code FOUNDER) */}
          <FreeToolPromo />
          <FreeToolWizard config={config} />
        </section>

        <div className="container max-w-3xl space-y-14 px-4 pb-16 md:pb-20">
          {/* SEO-Content */}
          {config.seoSections && config.seoSections.length > 0 && (
            <article className="space-y-10 border-t border-border/70 pt-14">
              {config.seoSections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">{sec.heading}</h2>
                  <div className="mt-4 space-y-3">
                    {sec.body.map((p, i) => (
                      <p key={i} className="text-[15px] leading-relaxed text-muted-foreground">{p}</p>
                    ))}
                  </div>
                  {sec.tabelle && <Tabelle t={sec.tabelle} />}
                </section>
              ))}
            </article>
          )}

          {config.links && config.links.length > 0 && (
            <PublicSection title="Passende Ratgeber & Tools">
              <ul className="grid gap-2 sm:grid-cols-2">
                {config.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:underline">
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </PublicSection>
          )}

          {config.quellen && config.quellen.length > 0 && (
            <PublicSection title={config.stand ? `Quellen (Stand ${config.stand})` : "Quellen"}>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {config.quellen.map((q) => (
                  <li key={q.url}>
                    <a href={q.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue hover:underline">
                      {q.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Keine Rechts- oder Steuerberatung – im Einzelfall Steuerberater oder Anwalt fragen.
              </p>
            </PublicSection>
          )}

          {config.slug === "ust-id-beantragen" && <UstProtokollVormerken />}

          {/* Funnel */}
          <section className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="text-lg font-semibold tracking-tight">Alle Gründer-Schritte an einem Ort</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              Mit GründerX bekommst du deinen Fahrplan von Gewerbe bis Steuer, alle Tools unbegrenzt und Felix, deinen Gründungs-Assistenten.
            </p>
            <Link
              to="/preise"
              data-quelle={`tool:${config.slug}`}
              onClick={() => trackTraffic.internerFunnelKlick(`tool:${config.slug}`, "/preise")}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-blue hover:underline"
            >
              GründerX ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>

          {/* FAQ */}
          <PublicSection title="Häufige Fragen">
            <FaqList items={config.seo.faqs} />
          </PublicSection>

          {/* Weitere Tools */}
          <PublicSection title="Weitere kostenlose Gründer-Tools">
            <div className="grid gap-3 sm:grid-cols-2">
              {others.map((t) => (
                <Link
                  key={t.slug}
                  to={`/${t.slug}`}
                  className="press group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-foreground/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-foreground/70">
                    <t.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{t.shortTitle}</span>
                    <span className="block text-xs text-muted-foreground">Kostenlos &amp; ohne E-Mail</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent-blue" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link to="/gratis-tools" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-blue hover:underline">
              Alle kostenlosen Tools ansehen <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </PublicSection>
        </div>
      </main>

      <Footer />
    </div>
  );
}
