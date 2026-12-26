import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Lock } from "@/components/icons/gx";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageHeader } from "@/components/landing/PageHeader";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { AnbieterLink, PartnerFussnote } from "@/components/PartnerLink";
import { FaqH3, type FaqEintrag } from "@/components/public/FaqH3";
import { breadcrumbSchema, faqSchema } from "@/lib/freetools/schema";
import { partnerZiel, PARTNER_HINWEIS } from "@/config/partnerLinks";
import { GX_ORG_ID, SITE } from "@/config/entitaet";
import { anbieterKategorieTitel } from "@/lib/seoTitel";
import { useAccess } from "@/hooks/useAccess";
import { KATEGORIE_ANLEITUNGEN } from "@/data/kategorieAnleitungen";
import {
  OEFFENTLICHE_KATEGORIEN,
  MIN_ANBIETER_JE_SEITE,
  anbieterWebsite,
  einstiegBrutto,
  kategorieAusSlug,
  kategorieRoute,
  kategorieStand,
  kostenlosStartbar,
  kurzfazit,
  preisangabe,
  standVon,
  type OeffentlicheKategorie,
} from "@/lib/anbieterOeffentlich";

const ORT = "anbieter-kategorie";

function faqFuer(k: OeffentlicheKategorie, stand: string | null): FaqEintrag[] {
  const gratis = k.anbieter.filter(kostenlosStartbar).map((p) => p.name);
  return [
    {
      q: `Welche Anbieter für ${k.titel} haben einen kostenlosen Tarif?`,
      a: gratis.length
        ? `Laut den Preisangaben der Anbieter: ${gratis.join(", ")}. Meist sind Funktionen oder Mengen im Gratis-Tarif begrenzt.`
        : `Laut den Preisangaben nennt keiner der ${k.anbieter.length} Anbieter einen dauerhaft kostenlosen Tarif.`,
    },
    {
      q: "Sind die Preise brutto oder netto?",
      a: "Wo ein Anbieter netto nennt und jeder Betrag eindeutig ein Preis ist, rechnen wir 19 % Umsatzsteuer dazu und zeigen brutto. Wo das nicht sauber geht (Provisionen in Prozent, Staffeln nach Umsatz), steht der Preis wie beim Anbieter mit dem Hinweis „netto“. US-Anbieter nennen Dollar ohne Steuer.",
    },
    {
      q: "Wie aktuell sind die Preise?",
      a: stand
        ? `Die jüngste Preisprüfung in dieser Kategorie stammt von ${stand}; das Datum je Anbieter steht in der Tabelle. Anbieter ändern Preise ohne Vorankündigung, maßgeblich ist immer die Preisseite des Anbieters.`
        : "Maßgeblich ist immer die Preisseite des Anbieters; Anbieter ändern Preise ohne Vorankündigung.",
    },
    {
      q: "Verdient GründerX an den Links?",
      a: `Bei manchen Anbietern ja. Diese Links tragen ein Sternchen (*). ${PARTNER_HINWEIS}`,
    },
  ];
}

export default function AnbieterKategorie() {
  const { slug = "" } = useParams();
  const { hasActiveSub, isAdmin } = useAccess();
  const k = kategorieAusSlug(slug);
  if (!k) return <Navigate to="/anbieter" replace />;

  const pfad = kategorieRoute(k.name);
  const stand = kategorieStand(k);
  const fazit = kurzfazit(k);
  const faq = faqFuer(k, stand);
  const indexierbar = k.anbieter.length >= MIN_ANBIETER_JE_SEITE;
  const nachbarn = OEFFENTLICHE_KATEGORIEN.filter((x) => x.gruppe === k.gruppe && x.slug !== k.slug);
  const anleitungen = KATEGORIE_ANLEITUNGEN[k.slug] ?? [];
  const mitglied = hasActiveSub || isAdmin;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${k.titel}: ${k.anbieter.length} Anbieter im Vergleich`,
    description: fazit,
    url: `${SITE}${pfad}`,
    numberOfItems: k.anbieter.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    author: { "@id": GX_ORG_ID },
    itemListElement: k.anbieter.map((p, i) => {
      const preis = preisangabe(p.starting, p.category);
      const betrag = einstiegBrutto(preis);
      const partner = partnerZiel(p.url, ORT, p.slug).partner;
      const web = anbieterWebsite(p);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          // Google verlangt bei Product einen Preis; ohne belegten Preis ist es ein Service.
          "@type": betrag !== null ? "Product" : "Service",
          name: p.name,
          description: p.tagline,
          category: k.titel,
          brand: { "@type": "Brand", name: p.name },
          ...(web ? { url: web } : {}),
          ...(betrag !== null
            ? {
                additionalProperty: [
                  { "@type": "PropertyValue", name: "Einstiegspreis laut Anbieter", value: preis.text },
                  ...(standVon(p) ? [{ "@type": "PropertyValue", name: "Preisstand", value: standVon(p) }] : []),
                  ...(partner ? [{ "@type": "PropertyValue", name: "Partnerlink", value: "ja – GründerX erhält ggf. eine Provision" }] : []),
                ],
                offers: {
                  "@type": "Offer",
                  price: betrag,
                  priceCurrency: "EUR",
                  availability: "https://schema.org/InStock",
                  valueAddedTaxIncluded: true,
                  description: preis.text,
                  ...(web ? { url: web } : {}),
                },
              }
            : {}),
        },
      };
    }),
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={anbieterKategorieTitel(k.titel, k.anbieter.length)}
        description={fazit}
        path={pfad}
        noindex={!indexierbar}
        jsonLd={[
          itemList,
          faqSchema(faq),
          breadcrumbSchema([
            { name: "Start", url: `${SITE}/` },
            { name: "Anbieter-Vergleich", url: `${SITE}/anbieter` },
            { name: k.titel, url: `${SITE}${pfad}` },
          ]),
        ]}
      />
      <Navbar />
      <main id="inhalt">
        <PageHeader
          width="max-w-5xl"
          crumbs={[{ label: "Start", to: "/" }, { label: "Anbieter-Vergleich", to: "/anbieter" }, { label: k.titel }]}
          kicker={<span className="text-sm text-muted-foreground">{k.gruppe}</span>}
          title={`${k.titel}: ${k.anbieter.length} Anbieter im Vergleich`}
          lead={
            <>
              <p>{fazit}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {stand ? <>Preisstand bis {stand}. </> : null}
                Preise brutto, wo der Anbieter netto nennt, mit 19 % USt gerechnet. Bewertung = GründerX-Einschätzung, keine Kundenbewertung.
              </p>
            </>
          }
        />

        <section className="py-8">
          <div className="container max-w-5xl px-4">
            <h2 className="text-xl font-semibold text-foreground">Preise und Einordnung</h2>
            <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card">
              <table className="w-full min-w-[720px] text-left text-sm">
                <caption className="sr-only">
                  {k.titel}: Anbieter, Einstiegspreis, Region, Preisstand und GründerX-Einschätzung
                </caption>
                <thead className="border-b border-border bg-secondary/50 text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">Anbieter</th>
                    <th scope="col" className="px-4 py-3 font-medium">Einstiegspreis</th>
                    <th scope="col" className="px-4 py-3 font-medium">Region</th>
                    <th scope="col" className="px-4 py-3 font-medium">Stand</th>
                    <th scope="col" className="px-4 py-3 font-medium">Einschätzung</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {k.anbieter.map((p) => {
                    const preis = preisangabe(p.starting, p.category);
                    return (
                      <tr key={p.slug} id={p.slug} className="scroll-mt-24 align-top">
                        <td className="px-4 py-3">
                          <AnbieterLink url={p.url} ort={ORT} slug={p.slug} className="font-semibold text-accent-blue hover:underline">
                            {p.name}
                          </AnbieterLink>
                          <p className="mt-0.5 text-muted-foreground">{p.tagline}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-foreground">{preis.text}</span>
                          <p className="mt-0.5 text-xs text-muted-foreground" title={preis.art === "umgerechnet" ? `laut Anbieter: ${preis.original}` : undefined}>
                            {preis.hinweis}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{p.region}</td>
                        <td className="px-4 py-3 tabular-nums text-muted-foreground">{standVon(p) ?? "–"}</td>
                        <td className="px-4 py-3 tabular-nums text-foreground">{p.rating.toLocaleString("de-DE")} / 5</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <PartnerFussnote urls={k.anbieter.map((p) => p.url)} className="mt-3" />
          </div>
        </section>

        <section className="py-6">
          <div className="container max-w-5xl px-4">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start gap-3">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <h2 className="text-lg font-semibold text-foreground">Testberichte und 3er-Direktvergleich im Dashboard</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    Je Anbieter Stärken, Schwächen, Erfahrungen aus Foren, Dauer bis zur Freischaltung und Rechtstexte – und bis zu
                    drei Anbieter direkt nebeneinander. Das gehört zum GründerX-Abo.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {mitglied ? (
                      <Button asChild className="h-10 rounded-md">
                        <Link to={`/cockpit/anbieter?cat=${encodeURIComponent(k.name)}`}>
                          Im Dashboard vergleichen <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    ) : (
                      <Button asChild className="h-10 rounded-md">
                        <Link to="/preise">
                          Preise ansehen <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" className="h-10 rounded-md">
                      <Link to="/was-ist-gruenderx">Was ist GründerX?</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container max-w-5xl px-4">
          {anleitungen.length ? (
            <section className="pt-4" aria-labelledby="anleitungen-titel">
              <h2 id="anleitungen-titel" className="text-xl font-semibold text-foreground">
                Passende Anleitungen und Tools
              </h2>
              <ul className="mt-4 space-y-2">
                {anleitungen.map((a) => (
                  <li key={a.to}>
                    <Link to={a.to} className="text-accent-blue hover:underline">
                      {a.titel}
                    </Link>
                    <span className="text-sm text-muted-foreground"> · {a.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <FaqH3 items={faq} />

          {nachbarn.length ? (
            <section className="pb-12" aria-labelledby="nachbarn-titel">
              <h2 id="nachbarn-titel" className="text-xl font-semibold text-foreground">
                Mehr aus {k.gruppe}
              </h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {nachbarn.map((n) => (
                  <li key={n.slug}>
                    <Link to={kategorieRoute(n.name)} className="text-accent-blue hover:underline">
                      {n.titel}
                    </Link>
                    <span className="text-sm text-muted-foreground"> · {n.anbieter.length} Anbieter</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm">
                <Link to="/anbieter" className="text-accent-blue hover:underline">
                  Alle {OEFFENTLICHE_KATEGORIEN.length} Kategorien im Anbieter-Vergleich
                </Link>
              </p>
            </section>
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
}
