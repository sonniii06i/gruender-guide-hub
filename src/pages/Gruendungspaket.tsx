import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download, FileSpreadsheet, FileText, ShieldCheck } from "@/components/icons/gx";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageHeader } from "@/components/landing/PageHeader";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { NewsletterOptin } from "@/components/NewsletterOptin";
import { FaqList } from "@/components/public/PublicBlocks";
import { supabase } from "@/integrations/supabase/client";
import { PAKET_DOKUMENTE, PAKET_FAQ, PAKET_QUELLEN, PAKET_SCHRITTE, PAKET_STAND, PAKET_VERKAUF_AKTIV, SEITE_STAND } from "@/data/gruendungspaket";
import { WERBE_HINWEIS } from "@/lib/werbeHinweis";
import {
  KENNTNIS_TEXT, PAKET_ABRUF_TAGE, PAKET_NAME, PAKET_PREIS_CENT, ZUSTIMMUNG_TEXT, preisText,
} from "../../supabase/functions/_shared/gruendungspaketTexte";

/**
 * Gründungspaket 2026 (Freigabe #5, 26.10.2026): Einmalkauf, Download nach
 * bezahlter Stripe-Session. Der Kauf-Knopf hängt an PAKET_VERKAUF_AKTIV und
 * ist aus, bis ein Live-Testkauf möglich war; bis dahin zeigt die Seite das
 * Opt-in „Steuerfristen & Neuigkeiten“.
 *
 * Widerruf (§ 356 Abs. 6 Nr. 2 BGB): zwei getrennte, nicht vorausgewählte
 * Häkchen; paket-checkout prüft sie serverseitig noch einmal.
 *
 * growth-lp 26.12.2026: Kaufabsicht „Gründungspaket“. Wer das sucht, meint oft ein UG-/GmbH-Paket mit Notar. Die Seite
 * sagt deshalb zuerst, für wen das Paket ist, und schickt UG/GmbH weiter. Paketinhalt, Preis und Checkout unverändert.
 */
const PREIS = preisText(PAKET_PREIS_CENT);
const TITEL = "Gründungspaket Kleingewerbe: Vorlagen & Checklisten";
const BESCHREIBUNG =
  `Gründungspaket für Kleingewerbe und Einzelunternehmen: Checklisten für Gewerbeamt, ELSTER und Finanzamt, 3 Rechnungsvorlagen. ${PREIS} einmalig.`;
const SITE = "https://gruenderx.de";
const DATEIEN = PAKET_DOKUMENTE.reduce((n, d) => n + d.formate.length, 0);

const symbol = (f: string) => (f === "xlsx" ? FileSpreadsheet : FileText);

const Gruendungspaket = () => {
  const [params] = useSearchParams();
  const [zustimmung, setZustimmung] = useState(false);
  const [kenntnis, setKenntnis] = useState(false);
  const [laeuft, setLaeuft] = useState(false);
  const [fehler, setFehler] = useState("");
  const abgebrochen = params.get("abgebrochen") === "1";

  const kaufen = async () => {
    setFehler("");
    if (!zustimmung || !kenntnis) {
      setFehler("Bitte bestätige beide Punkte – sonst können wir den Download nicht sofort freigeben.");
      return;
    }
    setLaeuft(true);
    const utm: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]) {
      const v = params.get(k);
      if (v) utm[k] = v;
    }
    const { data, error } = await supabase.functions.invoke("paket-checkout", { body: { zustimmung, kenntnis, ...utm } });
    if (error || !data?.url) {
      setLaeuft(false);
      setFehler("Der Checkout konnte gerade nicht starten. Bitte versuch es gleich noch einmal oder schreib an service@gruenderx.de.");
      return;
    }
    window.location.href = data.url as string;
  };

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={TITEL}
        description={BESCHREIBUNG}
        path="/gruendungspaket"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: TITEL,
            description: BESCHREIBUNG,
            url: `${SITE}/gruendungspaket`,
            inLanguage: "de-DE",
            dateModified: SEITE_STAND.iso,
            author: { "@type": "Person", name: "Sonni Buttke", jobTitle: "Gründer von GründerX", url: `${SITE}/impressum` },
            publisher: { "@type": "Organization", name: "GründerX", url: SITE },
            citation: PAKET_QUELLEN.map((q) => q.url),
          },
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: PAKET_NAME,
            description: BESCHREIBUNG,
            brand: { "@type": "Brand", name: "GründerX" },
            url: "https://gruenderx.de/gruendungspaket",
            image: `${SITE}/screens/2026-12/gruendungspaket-rechnung.webp`,
            ...(PAKET_VERKAUF_AKTIV
              ? { offers: { "@type": "Offer", price: (PAKET_PREIS_CENT / 100).toFixed(2), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: "https://gruenderx.de/gruendungspaket" } }
              : {}),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: PAKET_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <Navbar />
      <main>
        <PageHeader
          width="max-w-4xl"
          kicker={
            <span className="inline-flex items-center rounded-full border border-foreground/25 bg-accent px-3 py-1 text-[13px] font-medium text-accent-blue">
              Für Einzelunternehmen, Kleingewerbe und Freiberufler
            </span>
          }
          title="Gründungspaket fürs Kleingewerbe: Vorlagen und Checklisten vom Gewerbeamt bis zur ersten Rechnung"
          lead={
            <p>
              Gewerbeamt, ELSTER, Finanzamt, Rechnung: Du bekommst {PAKET_DOKUMENTE.length} fertige Dokumente in der
              Reihenfolge, in der die Schritte dran sind. {PREIS} einmalig, kein Abo.
            </p>
          }
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-12 w-full sm:w-auto">
              <a href="#kaufen" data-cta="paket-hero">
                {PAKET_VERKAUF_AKTIV ? `Paket für ${PREIS} holen` : "Zum Paket"} <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <p className="text-sm text-muted-foreground">
              inkl. 19 % USt · {DATEIEN} Dateien als Word, PDF und Excel · jede Rechtsaussage mit amtlicher Quelle
            </p>
          </div>
        </PageHeader>

        <div className="container max-w-4xl space-y-14 px-4 py-10 md:py-14">
          {abgebrochen && (
            <div className="rounded-xl border border-border bg-secondary/40 p-4 text-sm">
              Der Kauf wurde abgebrochen – es wurde nichts berechnet.
            </div>
          )}

          <section aria-labelledby="kurzantwort">
            <h2 id="kurzantwort" className="text-balance text-2xl font-semibold tracking-tight">Was ist im Gründungspaket enthalten?</h2>
            <p className="mt-3 max-w-3xl text-pretty text-lg leading-relaxed text-foreground/85">
              Drei Rechnungsvorlagen, vier Checklisten (Gewerbeanmeldung, ELSTER-Zugang, Fragebogen fürs Finanzamt, USt-IdNr.), ein
              Leitfaden zur E-Rechnung und ein Gründer-Tracker für Excel. Eine Übersicht zeigt dir, was wann dran ist.
              Ausfüllen und einreichen machst du selbst.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Stand der Seite: <time dateTime={SEITE_STAND.iso}>{SEITE_STAND.text}</time> · Stand der Dateien: {PAKET_STAND} · Autor:{" "}
              <Link to="/impressum" className="font-medium text-foreground underline">Sonni Buttke</Link>, Gründer von GründerX
            </p>
          </section>

          <section aria-labelledby="passt" className="space-y-4">
            <h2 id="passt" className="text-balance text-2xl font-semibold tracking-tight">Passt das Gründungspaket zu deiner Rechtsform?</h2>
            <p className="max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              „Gründungspaket“ heißen auch Angebote, die eine UG oder GmbH mit Notartermin gründen. Das hier ist etwas anderes.
            </p>
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              <li className="p-4 sm:p-5">
                <p className="font-semibold">Einzelunternehmen oder Kleingewerbe: ja</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">Dafür ist es gemacht, auch neben dem Job.</p>
              </li>
              <li className="p-4 sm:p-5">
                <p className="font-semibold">Freiberufler: ja, ohne den Teil zum Gewerbeamt</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                  Du meldest deine Tätigkeit direkt beim Finanzamt (§ 138 Abs. 1 AO). Die Checkliste zur Gewerbeanmeldung brauchst du nicht.
                </p>
              </li>
              <li className="p-4 sm:p-5">
                <p className="font-semibold">UG oder GmbH: nein</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
                  Der Gesellschaftsvertrag muss zum Notar (<a href="https://www.gesetze-im-internet.de/gmbhg/__2.html" target="_blank" rel="noopener noreferrer" className="text-accent-blue underline">§ 2 GmbHG</a>).
                  Lies zuerst <Link to="/ratgeber/ug-oder-gmbh" className="text-accent-blue underline">UG oder GmbH</Link> und{" "}
                  <Link to="/ratgeber/gmbh-gruenden-kosten-2026" className="text-accent-blue underline">was eine GmbH-Gründung kostet</Link>.
                </p>
              </li>
            </ul>
          </section>

          <section aria-labelledby="schritte" className="space-y-4">
            <h2 id="schritte" className="text-balance text-2xl font-semibold tracking-tight">Was musst du nach der Gründung bis wann erledigen?</h2>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">Schritte, Fristen und passende Datei im Gründungspaket, Stand {SEITE_STAND.text}</caption>
                <thead className="hidden bg-secondary/60 text-sm text-muted-foreground md:table-header-group">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-medium">Schritt</th>
                    <th scope="col" className="px-4 py-3 font-medium">Bis wann</th>
                    <th scope="col" className="px-4 py-3 font-medium">Im Paket</th>
                  </tr>
                </thead>
                <tbody>
                  {PAKET_SCHRITTE.map((z) => (
                    <tr key={z.schritt} className="block border-t border-border p-4 first:border-t-0 md:table-row md:p-0 md:first:border-t">
                      <th scope="row" className="block font-semibold leading-snug md:table-cell md:w-[28%] md:px-4 md:py-4 md:align-top">{z.schritt}</th>
                      <td className="block pt-1 leading-relaxed text-muted-foreground md:table-cell md:px-4 md:py-4 md:align-top">{z.frist}</td>
                      <td className="block pt-1 text-foreground/85 md:table-cell md:w-[27%] md:px-4 md:py-4 md:align-top">
                        <span className="font-medium md:hidden">Im Paket: </span>{z.datei}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="inhalt" className="space-y-4">
            <h2 id="inhalt" className="text-2xl font-semibold tracking-tight">Alle Dateien im Überblick</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {PAKET_DOKUMENTE.map((d) => {
                const Icon = symbol(d.formate[0]);
                return (
                  <li key={d.datei} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-blue" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">{d.titel}</p>
                      <p className="text-sm text-muted-foreground">{d.nutzen}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{d.formate.join(" · ")}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="beispiel" className="grid gap-6 md:grid-cols-2 md:items-center">
            <div>
              <h2 id="beispiel" className="text-balance text-2xl font-semibold tracking-tight">So sieht eine Vorlage aus</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                Das ist die Rechnung für Kleinunternehmer aus dem Paket. Du ersetzt die Klammern durch deine Angaben. Unter der
                Rechnung steht, welche Angaben Pflicht sind und aus welchem Paragrafen das kommt.
              </p>
            </div>
            <img
              src="/screens/2026-12/gruendungspaket-rechnung.webp"
              width={940}
              height={1110}
              loading="lazy"
              alt="Rechnungsvorlage für Kleinunternehmer aus dem Gründungspaket mit Feldern für Name, Datum, Leistung und Hinweis auf § 19 UStG"
              className="w-full rounded-2xl border border-border bg-white"
            />
          </section>

          <section aria-labelledby="kaufen" className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
            <h2 id="kaufen" className="scroll-mt-28 text-2xl font-semibold tracking-tight">Gründungspaket kaufen: {PREIS} einmalig, kein Abo</h2>
            <p className="mt-1 text-sm text-muted-foreground">inkl. 19 % USt · Download sofort nach der Zahlung · Rechnung per Mail</p>
            <ul className="mt-4 space-y-2 text-[15px] leading-relaxed">
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />Du speicherst die Dateien bei dir. Neue Download-Links bekommst du {PAKET_ABRUF_TAGE} Tage lang.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />Rechtslage vom {PAKET_STAND}, die Fristen zur E-Rechnung für 2027 und 2028 sind schon drin.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-success" aria-hidden="true" />Kein Konto und kein GründerX-Abo nötig.</li>
            </ul>

            {PAKET_VERKAUF_AKTIV ? (
              <div className="mt-5 space-y-4">
                <label className="flex items-start gap-3 text-sm leading-relaxed">
                  <input type="checkbox" className="mt-1 h-4 w-4" checked={zustimmung} onChange={(e) => setZustimmung(e.target.checked)} />
                  <span>{ZUSTIMMUNG_TEXT}</span>
                </label>
                <label className="flex items-start gap-3 text-sm leading-relaxed">
                  <input type="checkbox" className="mt-1 h-4 w-4" checked={kenntnis} onChange={(e) => setKenntnis(e.target.checked)} />
                  <span>{KENNTNIS_TEXT}</span>
                </label>
                <Button size="lg" onClick={kaufen} disabled={laeuft} className="w-full sm:w-auto">
                  <Download className="mr-2 h-4 w-4" aria-hidden="true" />
                  {laeuft ? "Checkout wird geöffnet …" : `Jetzt für ${PREIS} kaufen`}
                </Button>
                {fehler && <p role="alert" className="text-sm text-danger">{fehler}</p>}
                <p className="text-xs text-muted-foreground">
                  Mit dem Kauf gelten unsere <Link to="/agb" className="underline">AGB</Link>. Informationen zum Widerrufsrecht:{" "}
                  <Link to="/widerruf" className="underline">Widerrufsbelehrung</Link>. Bezahlung über Stripe. {WERBE_HINWEIS}
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <p className="text-[15px]">
                  Der Verkauf startet in Kürze. Trag dich ein – wir sagen dir Bescheid, sobald das Paket da ist, und schicken dir
                  vorher die wichtigsten Steuerfristen.
                </p>
                <NewsletterOptin quelle="gruendungspaket" />
              </div>
            )}
            <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Arbeitshilfe, keine Steuer- oder Rechtsberatung. Jede Aussage im Paket ist mit einer amtlichen Quelle belegt.
            </p>
          </section>

          <section aria-labelledby="gratis" className="space-y-4">
            <h2 id="gratis" className="text-balance text-2xl font-semibold tracking-tight">Geht das auch kostenlos?</h2>
            <p className="max-w-3xl text-[15px] leading-relaxed">
              Ja, einen Teil davon bekommst du bei uns gratis. Brauchst du nur eine einzelne Vorlage oder eine einzelne Antwort, reicht das:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed marker:text-muted-foreground">
              <li><Link to="/vorlagen/rechnung-kleinunternehmer" className="text-accent-blue underline">Rechnung für Kleinunternehmer</Link> als einzelne Vorlage</li>
              <li><Link to="/gewerbe-anmelden" className="text-accent-blue underline">Gewerbe anmelden</Link>: Gebühr und Online-Weg für dein Bundesland</li>
              <li><Link to="/elster-zertifikat-beantragen" className="text-accent-blue underline">ELSTER-Zertifikat beantragen</Link>, Schritt für Schritt</li>
              <li><Link to="/e-rechnung-lesen" className="text-accent-blue underline">E-Rechnung lesen</Link>, wenn dir eine Firma eine XML-Datei schickt</li>
            </ul>
            <p className="max-w-3xl text-[15px] leading-relaxed">
              Das Paket lohnt sich, wenn du alles auf einmal in eigenen Dateien haben willst, ohne dir die Teile zusammenzusuchen.
            </p>
          </section>

          <section aria-labelledby="faq" className="space-y-4">
            <h2 id="faq" className="text-2xl font-semibold tracking-tight">Häufige Fragen</h2>
            <FaqList items={PAKET_FAQ} />
          </section>

          <section aria-labelledby="quellen" className="space-y-2">
            <h2 id="quellen" className="text-xl font-semibold tracking-tight">Quellen</h2>
            <p className="text-sm text-muted-foreground">Quellen des Pakets, geprüft am {PAKET_STAND}. Die Fristen auf dieser Seite haben wir am {SEITE_STAND.text} noch einmal nachgelesen.</p>
            <ul className="grid gap-1 text-sm sm:grid-cols-2">
              {PAKET_QUELLEN.map((q) => (
                <li key={q.url}><a href={q.url} target="_blank" rel="noopener noreferrer" className="text-accent-blue underline">{q.titel}</a></li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Gruendungspaket;
