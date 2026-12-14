import { Link, Navigate, useLocation, useSearchParams } from "react-router-dom";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageHeader } from "@/components/landing/PageHeader";
import { Seo } from "@/components/Seo";
import { anbieterUebersichtTitel } from "@/lib/seoTitel";
import { FaqH3, type FaqEintrag } from "@/components/public/FaqH3";
import { breadcrumbSchema, faqSchema } from "@/lib/freetools/schema";
import { PARTNER_HINWEIS } from "@/config/partnerLinks";
import { GX_ORG_ID, SITE } from "@/config/entitaet";
import { useAccess } from "@/hooks/useAccess";
import { PROVIDERS } from "@/data/anbieter";
import { KATEGORIE_GRUPPEN, OEFFENTLICHE_KATEGORIEN, kategorieAusName, kategorieRoute } from "@/lib/anbieterOeffentlich";

const ANZAHL = PROVIDERS.length;
const KATS = OEFFENTLICHE_KATEGORIEN.length;

const FAQ: FaqEintrag[] = [
  {
    q: "Was ist im Anbieter-Vergleich kostenlos?",
    a: `Alle ${KATS} Kategorieseiten mit Kurzfazit, Einstiegspreisen, Preisstand und GründerX-Einschätzung sind frei zugänglich. Testberichte je Anbieter (Stärken, Schwächen, Erfahrungen aus Foren) und der 3er-Direktvergleich gehören zum GründerX-Abo.`,
  },
  {
    q: "Sind die Preise brutto?",
    a: "Ja, wo es sauber geht: Nennt ein Anbieter netto, rechnen wir 19 % Umsatzsteuer dazu. Provisionen in Prozent und Staffeln nach Umsatz zeigen wir wie beim Anbieter, mit dem Hinweis „netto“. US-Anbieter nennen Dollar ohne Steuer.",
  },
  {
    q: "Ist die Bewertung eine Kundenbewertung?",
    a: "Nein. Die Zahl von 1 bis 5 ist die Einschätzung der GründerX-Redaktion für Gründer und kleine Unternehmen. Kundenbewertungen der Anbieter findest du auf deren Bewertungsportalen.",
  },
  {
    q: "Verdient GründerX an den Links?",
    a: `Bei manchen Anbietern ja; diese Links tragen ein Sternchen (*). ${PARTNER_HINWEIS}`,
  },
];

export default function AnbieterUebersicht() {
  const { hasActiveSub, isAdmin } = useAccess();
  const [params] = useSearchParams();
  const { search } = useLocation();

  // Mitglieder landen im vollen Vergleich im Dashboard (alte Links /anbieter?cat=… inklusive).
  if (hasActiveSub || isAdmin) return <Navigate to={`/cockpit/anbieter${search}`} replace />;
  const cat = params.get("cat");
  const ziel = cat ? kategorieAusName(cat) : undefined;
  if (ziel) return <Navigate to={kategorieRoute(ziel.name)} replace />;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Anbieter-Vergleich für Gründer: ${ANZAHL} Anbieter in ${KATS} Kategorien`,
      url: `${SITE}/anbieter`,
      publisher: { "@id": GX_ORG_ID },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: KATS,
        itemListElement: OEFFENTLICHE_KATEGORIEN.map((k, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: `${k.titel} (${k.anbieter.length} Anbieter)`,
          url: `${SITE}${kategorieRoute(k.name)}`,
        })),
      },
    },
    faqSchema(FAQ),
    breadcrumbSchema([
      { name: "Start", url: `${SITE}/` },
      { name: "Anbieter-Vergleich", url: `${SITE}/anbieter` },
    ]),
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={anbieterUebersichtTitel(ANZAHL, KATS)}
        description={`Geschäftskonto, Buchhaltung, Versand, Shop-System, LUCID und mehr: ${ANZAHL} Anbieter in ${KATS} Kategorien mit Einstiegspreisen (brutto), Preisstand und Kurzfazit.`}
        path="/anbieter"
        jsonLd={jsonLd}
      />
      <Navbar />
      <main id="inhalt">
        <PageHeader
          width="max-w-5xl"
          crumbs={[{ label: "Start", to: "/" }, { label: "Anbieter-Vergleich" }]}
          title={`Anbieter-Vergleich für Gründer: ${ANZAHL} Anbieter in ${KATS} Kategorien`}
          lead={
            <p>
              GründerX vergleicht {ANZAHL} Anbieter, die Gründer in den ersten Monaten brauchen: vom Geschäftskonto über
              Buchhaltung und Versand bis zur LUCID-Registrierung. Jede Kategorie hat eine eigene Seite mit Kurzfazit,
              Einstiegspreis brutto, Preisstand und unserer Einschätzung. Testberichte und den 3er-Direktvergleich gibt es im
              Dashboard.
            </p>
          }
        />

        <div className="container max-w-5xl px-4">
          {KATEGORIE_GRUPPEN.map((g) => {
            const kats = OEFFENTLICHE_KATEGORIEN.filter((k) => k.gruppe === g.label);
            return (
              <section key={g.id} className="border-b border-border py-8" aria-labelledby={`gruppe-${g.id}`}>
                <h2 id={`gruppe-${g.id}`} className="text-xl font-semibold text-foreground">
                  {g.label}
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {kats.map((k) => (
                    <li key={k.slug} className="rounded-lg border border-border bg-card p-4">
                      <Link to={kategorieRoute(k.name)} className="font-semibold text-accent-blue hover:underline">
                        {k.titel}
                      </Link>
                      <span className="text-sm text-muted-foreground"> · {k.anbieter.length} Anbieter</span>
                      <p className="mt-1 text-sm text-muted-foreground">
                        u. a. {k.anbieter.slice(0, 3).map((p) => p.name).join(", ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          <FaqH3 items={FAQ} />
          <p className="pb-12 text-sm text-muted-foreground">
            Mehr über die Plattform: <Link to="/was-ist-gruenderx" className="text-accent-blue hover:underline">Was ist GründerX?</Link>
            {" · "}
            <Link to="/leistungen" className="text-accent-blue hover:underline">Leistungen im Überblick</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
