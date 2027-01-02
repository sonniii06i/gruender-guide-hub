import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, Download, FileUp, Loader2, ShieldCheck, XCircle } from "@/components/icons/gx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { HubNav } from "@/components/landing/HubNav";
import { PageHeader } from "@/components/landing/PageHeader";
import { KitTable } from "@/components/cockpit/kit";
import { PublicSection, FaqList, CtaBand, ctaPrimaryOnInk } from "@/components/public/PublicBlocks";
import { breadcrumbSchema, faqSchema } from "@/lib/freetools/schema";
import { ErFehler, einheitName, pruefeERechnung, typName, type ErPartei, type ErRechnung } from "@/lib/eRechnungLesen";
import { KeineXmlImPdf, leseDatei, type ErAnhang, type GeleseneDatei } from "@/lib/eRechnungDatei";
import { baueXRechnung } from "@/lib/xrechnung";
import { PRO_MONTH_GROSS_CENTS, formatEurCents } from "@/config/pricing";

const SITE = "https://gruenderx.de";
const STAND = "02.01.2027";
const STAND_ISO = "2027-01-02";
const geld = (n: number, w = "EUR") => {
  // Ungültige Währungscodes dürfen die Seite nicht abstürzen lassen (RangeError: Invalid currency code)
  try {
    return n.toLocaleString("de-DE", { style: "currency", currency: w || "EUR" });
  } catch {
    return `${n.toFixed(2).replace(".", ",")} ${w}`;
  }
};
const tag = (iso: string) => (iso ? iso.split("-").reverse().join(".") : "–");

const faqs = [
  { q: "Werden meine Rechnungen hochgeladen?", a: "Nein. Die Datei wird nur in deinem Browser gelesen, auch das PDF entsteht dort. Es gibt keinen Upload, kein Konto und keine E-Mail-Abfrage." },
  { q: "Kann ich eine E-Rechnung auch am Handy öffnen?", a: "Ja. Speichere den Anhang aus der E-Mail auf dem Handy und wähle ihn hier aus. Du brauchst nur den Browser, keine App." },
  { q: "Wie drucke ich eine E-Rechnung aus?", a: "Öffne die Datei hier, tippe auf „Als PDF speichern“ und drucke das PDF. Der Ausdruck ist eine Lesekopie. Aufbewahren musst du die XML-Datei oder das ZUGFeRD-PDF, das du bekommen hast." },
  { q: "Muss ich als Kleinunternehmer E-Rechnungen annehmen?", a: "Ja. Seit dem 1. Januar 2025 müssen alle Unternehmen in Deutschland E-Rechnungen empfangen können, auch Kleinunternehmer. Ein E-Mail-Postfach genügt laut Bundesfinanzministerium. Selbst ausstellen müssen Kleinunternehmer keine (§ 34a Satz 4 UStDV)." },
  { q: "XML und PDF zeigen verschiedene Beträge. Was gilt?", a: "Bei einer ZUGFeRD-Rechnung gelten die Daten in der XML. Lade das PDF hier hoch und vergleiche die Beträge mit dem, was du im PDF siehst. Weichen sie ab, frag vor dem Bezahlen beim Absender nach." },
];

const QUELLEN: { text: string; url: string }[] = [
  { text: "Bundesfinanzministerium, FAQ zur E-Rechnung (Frage 12: Empfang; 12a: lesbar machen, ZUGFeRD, ELSTER-Viewer; 13: Aufbewahrung; gelesen am 02.01.2027)", url: "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html" },
  { text: "ELSTER, E-Rechnung ansehen (gelesen am 02.01.2027)", url: "https://www.elster.de/eportal/e-rechnung" },
  { text: "§ 14 UStG (Abs. 1: was eine E-Rechnung ist; Abs. 2: Pflicht zwischen inländischen Unternehmern)", url: "https://www.gesetze-im-internet.de/ustg_1980/__14.html" },
  { text: "§ 14b UStG (Abs. 1: acht Jahre, Beginn mit dem Schluss des Kalenderjahres)", url: "https://www.gesetze-im-internet.de/ustg_1980/__14b.html" },
  { text: "§ 27 Abs. 38 UStG (Übergang bis 31.12.2027, Grenze 800.000 €)", url: "https://www.gesetze-im-internet.de/ustg_1980/__27.html" },
  { text: "§ 33 UStDV (Rechnungen bis 250 €)", url: "https://www.gesetze-im-internet.de/ustdv_1980/__33.html" },
  { text: "§ 34a UStDV (Rechnungen von Kleinunternehmern)", url: "https://www.gesetze-im-internet.de/ustdv_1980/__34a.html" },
  { text: "BMF-Schreiben vom 15.10.2025 (UStAE 14.1 Abs. 14: ZUGFeRD ab 2.0.1 ohne MINIMUM und BASIC-WL)", url: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile&v=5" },
  { text: "KoSIT: Standard XRechnung und Validator", url: "https://xeinkauf.de/xrechnung/" },
];

const linkKlasse = "font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground";

const anhangLaden = (a: ErAnhang) => {
  // Immer als Download: ein Anhang aus einer fremden Rechnung wird nie auf gruenderx.de geöffnet.
  const url = URL.createObjectURL(new Blob([a.inhalt.slice()], { type: "application/octet-stream" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = a.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const Partei = ({ titel, p }: { titel: string; p: ErPartei }) => (
  <div className="rounded-2xl border border-border bg-card p-5 text-sm shadow-card">
    <div className="mb-1.5 text-sm text-muted-foreground">{titel}</div>
    <div className="font-semibold">{p.name || "–"}</div>
    <div className="text-muted-foreground">{p.strasse}</div>
    <div className="text-muted-foreground">{[p.plz, p.ort].filter(Boolean).join(" ")} {p.land && p.land !== "DE" ? `(${p.land})` : ""}</div>
    {(p.ustId || p.steuernummer) && <div className="mt-2 text-xs">{p.ustId ? `USt-IdNr. ${p.ustId}` : `St.-Nr. ${p.steuernummer}`}</div>}
    {(p.kontakt || p.email) && <div className="text-xs text-muted-foreground">{[p.kontakt, p.email].filter(Boolean).join(" · ")}</div>}
  </div>
);

export function rechnungAlsPdf(r: ErRechnung): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const w = r.waehrung;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(`${typName(r.typ)} ${r.nummer}`, 14, 18);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text([`Datum: ${tag(r.datum)}`, `Leistung: ${tag(r.leistungsdatum)}`, `Fällig: ${tag(r.faellig)}`, r.kaeuferReferenz && `Referenz: ${r.kaeuferReferenz}`].filter(Boolean) as string[], 140, 14);
  const block = (p: ErPartei, x: number, titel: string) =>
    doc.text([titel, p.name, p.strasse, [p.plz, p.ort].filter(Boolean).join(" "), p.ustId ? `USt-IdNr. ${p.ustId}` : p.steuernummer ? `St.-Nr. ${p.steuernummer}` : ""].filter(Boolean), x, 36);
  block(r.verkaeufer, 14, "Von:");
  block(r.kaeufer, 110, "An:");
  autoTable(doc, {
    startY: 66,
    head: [["Position", "Menge", "Einzelpreis", "USt", "Netto"]],
    body: r.positionen.map((p) => [p.name, `${p.menge.toLocaleString("de-DE")} ${einheitName(p.einheit)}`, geld(p.preis, w), p.satz === null ? p.kategorie : `${p.satz} %`, geld(p.netto, w)]),
    styles: { fontSize: 8.5 },
    columnStyles: { 1: { halign: "right" }, 2: { halign: "right" }, 3: { halign: "right" }, 4: { halign: "right" } },
  });
  let y = ((doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 80) + 6;
  const zeile = (l: string, v: string, fett = false) => {
    doc.setFont("helvetica", fett ? "bold" : "normal");
    doc.text(l, 130, y);
    doc.text(v, 196, y, { align: "right" });
    y += 5;
  };
  r.zuAbschlaege.forEach((z) => zeile(z.grund.slice(0, 28), geld(z.betrag, w)));
  zeile("Netto", geld(r.summen.netto, w));
  r.steuern.forEach((s) => zeile(`USt ${s.satz} %`, geld(s.betrag, w)));
  zeile("Brutto", geld(r.summen.brutto, w), true);
  if (r.summen.vorausbezahlt) zeile("bereits gezahlt", geld(r.summen.vorausbezahlt, w));
  if (r.summen.rundung) zeile("Rundung", geld(r.summen.rundung, w));
  zeile("Zu zahlen", geld(r.summen.zahlbar, w), true);
  doc.setFont("helvetica", "normal");
  y += 4;
  const zahlung = [r.zahlung.iban && `IBAN ${r.zahlung.iban}${r.zahlung.bic ? ` · BIC ${r.zahlung.bic}` : ""}`, r.zahlung.verwendungszweck && `Verwendungszweck: ${r.zahlung.verwendungszweck}`, r.zahlung.bedingungen].filter(Boolean) as string[];
  // Lange Texte umbrechen und bei Bedarf neue Seite beginnen (unten liegt die Fußzeile bei 288 mm)
  const textBlock = (text: string, zeilenHoehe: number, abstand: number) => {
    const zeilen = doc.splitTextToSize(text, 182) as string[];
    for (const z of zeilen) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(z, 14, y);
      y += zeilenHoehe;
    }
    y += abstand;
  };
  if (zahlung.length) textBlock(zahlung.join("\n"), 5, 4);
  for (const s of r.steuern.filter((x) => x.grund)) textBlock(s.grund!, 5, 1);
  for (const n of r.notizen) textBlock(n, 4.5, 2);
  doc.setFontSize(7);
  doc.text("Lesefassung einer E-Rechnung, erstellt mit GründerX. Rechtlich maßgeblich ist die XML-Datei (aufbewahren!).", 14, 288);
  return doc;
}

export default function ERechnungLesen() {
  const [gelesen, setGelesen] = useState<GeleseneDatei | null>(null);
  const [fehler, setFehler] = useState("");
  const [nurPdf, setNurPdf] = useState(false);
  const [laden, setLaden] = useState(false);
  const [datei, setDatei] = useState("");
  const lauf = useRef(0);
  const r = gelesen?.r ?? null;

  const scheitern = (text: string, ohneXml = false) => {
    setGelesen(null);
    setNurPdf(ohneXml);
    setFehler(text);
  };
  const lesen = async (f: File | undefined) => {
    if (!f) return;
    const nr = ++lauf.current;
    setLaden(false);
    if (f.size > 10_000_000) return scheitern("Die Datei ist größer als 10 MB. Das ist für eine Rechnung ungewöhnlich; bitte prüfe, ob es die richtige ist.");
    setLaden(true);
    try {
      // pdf.js lädt erst, wenn wirklich ein PDF kommt
      const g = await leseDatei(await f.arrayBuffer(), async (d) => (await import("@/lib/pdfText")).pdfInhalt(d));
      if (nr !== lauf.current) return;
      setGelesen(g);
      setDatei(f.name);
      setFehler("");
    } catch (e) {
      if (nr === lauf.current) scheitern(e instanceof ErFehler ? e.message : "Die Datei konnte nicht gelesen werden.", e instanceof KeineXmlImPdf);
    } finally {
      if (nr === lauf.current) setLaden(false);
    }
  };
  const beispiel = () =>
    lesen(new File([
      baueXRechnung({
        verkaeufer: { name: "Muster Webdesign Erika Muster", strasse: "Hauptstraße 1", plzOrt: "10115 Berlin", steuernummer: "", ustId: "DE123456789", iban: "DE02120300000000202051", bic: "BYLADEM1001", email: "rechnung@muster.example", telefon: "+49 30 1234567", kontaktName: "Erika Muster" },
        kunde: { name: "Kunde GmbH", strasse: "Marktplatz 5", plzOrt: "80331 München", land: "Deutschland", ustId: "", email: "buchhaltung@kunde.example" },
        kaeuferReferenz: "PO-4711", rechnungsnummer: "RE-2026-042", rechnungsdatum: "2026-10-08", leistungsdatum: "2026-10-01", zahlungsziel: 14, modus: "standard",
        positionen: [{ beschreibung: "Webdesign Startseite", menge: 1, einzelpreisNetto: 1200, ustSatz: 19 }, { beschreibung: "Fachbuch", menge: 2, einzelpreisNetto: 24.99, ustSatz: 7 }],
        freitext: "Vielen Dank für Ihren Auftrag.",
      }),
    ], "beispiel-xrechnung.xml", { type: "application/xml" }));

  const pruefung = r ? pruefeERechnung(r) : [];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="E-Rechnung öffnen & lesen: XRechnung als PDF speichern"
        description="XRechnung (XML) oder ZUGFeRD-PDF öffnen, Beträge prüfen, als PDF speichern und ausdrucken. Kostenlos, ohne Anmeldung, ohne Upload auf einen Server."
        path="/e-rechnung-lesen"
        jsonLd={[breadcrumbSchema([{ name: "Start", url: `${SITE}/` }, { name: "E-Rechnung lesen", url: `${SITE}/e-rechnung-lesen` }]), faqSchema(faqs), {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "E-Rechnung öffnen und lesen",
          url: `${SITE}/e-rechnung-lesen`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          inLanguage: "de-DE",
          dateModified: STAND_ISO,
          description: "Zeigt XRechnungen (XML) und ZUGFeRD-PDFs im Browser als lesbare Rechnung, rechnet die Summen nach und speichert sie als PDF.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "Kostenlos, ohne Konto und ohne E-Mail-Adresse" },
          publisher: { "@type": "Organization", name: "GründerX", url: SITE },
        }]}
      />
      <Navbar />
      <main>
        <PageHeader
          width="max-w-4xl"
          kicker={
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/25 bg-brand-green-soft px-3 py-1 text-[13px] font-medium text-brand-green">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Kostenlos und ohne Anmeldung, die Datei bleibt auf deinem Gerät
            </span>
          }
          title="E-Rechnung öffnen und lesen"
          lead={
            <p>
              Im Anhang liegt eine XML-Datei und du siehst nur Code? Wähle sie hier aus. Du bekommst die Rechnung lesbar
              angezeigt, mit nachgerechneten Summen, und kannst sie als PDF speichern oder ausdrucken.
            </p>
          }
        />

        <div className="container max-w-4xl space-y-12 px-4 py-12 md:py-16">
          <section aria-label="Datei hochladen" className="space-y-3">
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                lesen(e.dataTransfer.files?.[0]);
              }}
              className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-foreground/25 bg-card px-6 py-12 text-center shadow-card transition-colors hover:border-foreground/30 hover:bg-accent/40 focus-within:border-accent-blue focus-within:ring-[3px] focus-within:ring-ring/25"
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-foreground/70 transition-transform group-hover:-translate-y-0.5">
                {laden ? <Loader2 className="h-6 w-6 motion-safe:animate-spin" aria-hidden="true" /> : <FileUp className="h-6 w-6" aria-hidden="true" />}
              </span>
              <span className="text-base font-semibold">{laden ? "Datei wird gelesen …" : "E-Rechnung hierher ziehen oder auswählen"}</span>
              <span className="mt-1 text-sm text-muted-foreground">XRechnung (.xml) oder ZUGFeRD/Factur-X (.pdf), bis 10 MB</span>
              <input type="file" accept=".xml,.pdf,text/xml,application/xml,application/pdf" className="sr-only" onChange={(e) => {
                lesen(e.target.files?.[0]);
                e.target.value = ""; // dieselbe Datei noch einmal wählen können
              }} aria-label="E-Rechnung auswählen" />
            </label>
            <div className="text-center">
              <button type="button" onClick={beispiel} className="min-h-11 px-3 text-sm font-medium text-accent-blue hover:underline">Keine Datei zur Hand? Beispiel-XRechnung anzeigen</button>
            </div>
            {fehler && (
              <div role="alert" className="flex gap-2.5 rounded-xl border border-danger/25 bg-danger-soft p-4 text-sm">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                <span>
                  {fehler}
                  {nurPdf && (
                    <>
                      {" "}Brauchst du daraus eine E-Rechnung?{" "}
                      <Link to="/pdf-in-e-rechnung-umwandeln" data-quelle="tool:e-rechnung-lesen" className="font-medium underline">PDF in E-Rechnung umwandeln</Link>
                    </>
                  )}
                </span>
              </div>
            )}
          </section>

          {gelesen && r && (
            <section aria-label="Gelesene Rechnung" className="space-y-4" aria-live="polite">
              {gelesen.ausPdf && !gelesen.ausPdf.eRechnung && (
                <div className="flex gap-2.5 rounded-xl border border-warning/30 bg-warning-soft p-4 text-sm">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                  <span>
                    Die XML in diesem PDF nutzt {gelesen.ausPdf.profil === "unbekanntes Profil" ? "ein unbekanntes Profil" : <>das Profil {gelesen.ausPdf.profil}</>}.
                    {/MINIMUM|BASIC-WL/.test(gelesen.ausPdf.profil)
                      ? " Darin fehlen Pflichtangaben wie die Positionen, deshalb gilt es nicht als E-Rechnung. Lies die Einzelheiten im PDF."
                      : " Ob es als E-Rechnung zählt, kann das Tool nicht sagen. Vergleiche die Angaben mit dem PDF."}
                  </span>
                </div>
              )}
              <div className="overflow-hidden rounded-2xl bg-ink text-primary-foreground shadow-soft">
                <div className="flex flex-wrap items-end justify-between gap-6 p-6 md:p-7">
                  <div className="min-w-0">
                    <div className="text-sm text-primary-foreground/65">
                      <span className="break-all">{datei}</span>, {gelesen.ausPdf ? `XML aus dem PDF (${gelesen.ausPdf.profil})` : `${r.syntax}${r.spezifikation.includes("xrechnung") ? ", XRechnung" : r.spezifikation.includes("factur-x") || r.spezifikation.includes("zugferd") ? ", ZUGFeRD" : ""}`}
                    </div>
                    <h2 className="mt-1 break-words text-2xl font-semibold tracking-tight">{typName(r.typ)} {r.nummer}</h2>
                    <div className="mt-1 text-sm text-primary-foreground/70 tabular">
                      vom {tag(r.datum)}, Leistung {tag(r.leistungsdatum)}, fällig {tag(r.faellig)}{r.kaeuferReferenz ? `, Referenz ${r.kaeuferReferenz}` : ""}
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-sm text-primary-foreground/65">Zu zahlen</div>
                    <div className="text-4xl font-semibold tracking-[-0.02em] tabular">{geld(r.summen.zahlbar, r.waehrung)}</div>
                    <Button size="sm" className="mt-3 rounded-lg bg-card font-semibold text-primary shadow-none hover:bg-card/90" onClick={() => rechnungAlsPdf(r).save(`${(r.nummer || "e-rechnung").replace(/[^a-z0-9-]+/gi, "-")}.pdf`)}>
                      <Download className="h-4 w-4" /> Als PDF speichern
                    </Button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Partei titel="Von (Rechnungssteller)" p={r.verkaeufer} />
                <Partei titel="An (Rechnungsempfänger)" p={r.kaeufer} />
              </div>
              <KitTable caption="Rechnungspositionen" className="shadow-card">
                <thead>
                  <tr>
                    <th>Position</th><th className="!text-right">Menge</th><th className="!text-right">Einzelpreis</th><th className="!text-right">USt</th><th className="!text-right">Netto</th>
                  </tr>
                </thead>
                <tbody>
                  {r.positionen.map((p, i) => (
                    <tr key={i}>
                      <td className="min-w-[12rem]">{p.name}</td>
                      <td className="whitespace-nowrap text-right">{p.menge.toLocaleString("de-DE")} {einheitName(p.einheit)}</td>
                      <td className="whitespace-nowrap text-right">{geld(p.preis, r.waehrung)}</td>
                      <td className="whitespace-nowrap text-right">{p.satz === null ? p.kategorie : `${p.satz} %`}</td>
                      <td className="whitespace-nowrap text-right">{geld(p.netto, r.waehrung)}</td>
                    </tr>
                  ))}
                </tbody>
              </KitTable>
              <div className="ml-auto max-w-sm space-y-1.5 rounded-2xl border border-border bg-card p-5 text-sm shadow-card tabular">
                {r.zuAbschlaege.map((z, i) => <div key={i} className="flex justify-between gap-4 text-muted-foreground"><span>{z.grund}</span><span>{geld(z.betrag, r.waehrung)}</span></div>)}
                <div className="flex justify-between gap-4"><span>Netto</span><span>{geld(r.summen.netto, r.waehrung)}</span></div>
                {r.steuern.map((s, i) => <div key={i} className="flex justify-between gap-4 text-muted-foreground"><span>USt {s.satz} %</span><span>{geld(s.betrag, r.waehrung)}</span></div>)}
                <div className="flex justify-between gap-4 border-t border-border pt-2 text-base font-semibold"><span>Brutto</span><span>{geld(r.summen.brutto, r.waehrung)}</span></div>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5 text-sm shadow-card">
                  <h3 className="mb-2 font-semibold">Zahlung</h3>
                  {r.zahlung.iban ? <div>IBAN <span className="font-mono">{r.zahlung.iban}</span>{r.zahlung.bic ? `, BIC ${r.zahlung.bic}` : ""}</div> : <div className="text-muted-foreground">Keine Bankverbindung angegeben</div>}
                  {r.zahlung.verwendungszweck && <div className="mt-1">Verwendungszweck: {r.zahlung.verwendungszweck}</div>}
                  {r.zahlung.bedingungen && <div className="mt-1.5 text-xs text-muted-foreground">{r.zahlung.bedingungen}</div>}
                  {r.steuern.filter((s) => s.grund).map((s, i) => <div key={i} className="mt-1.5 text-xs text-muted-foreground">{s.grund}</div>)}
                  {r.notizen.map((n, i) => <div key={i} className="mt-1.5 text-xs text-muted-foreground">{n}</div>)}
                </div>
                <div className="rounded-2xl border border-border bg-card p-5 text-sm shadow-card">
                  <h3 className="mb-2 font-semibold">Prüfung</h3>
                  <ul className="space-y-1.5 text-sm">
                    {pruefung.map((p, i) => (
                      <li key={i} className="flex gap-2">
                        {p.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-label="in Ordnung" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-label="Fehler" />}
                        <span className={p.ok ? "text-foreground/85" : "font-medium text-danger"}>{p.text}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted-foreground">Rechnerische Prüfung; die vollständige Formatprüfung macht der KoSIT-Validator.</p>
                </div>
              </div>
              {gelesen.anhaenge.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5 text-sm shadow-card">
                  <h3 className="mb-2 font-semibold">Anhänge in der Rechnung</h3>
                  <ul className="space-y-1">
                    {gelesen.anhaenge.map((a, i) => (
                      <li key={i} className="flex flex-wrap items-center justify-between gap-x-4">
                        <span className="min-w-0 break-words">{a.name}{a.beschreibung ? <span className="text-muted-foreground"> ({a.beschreibung})</span> : null}</span>
                        {a.inhalt.length > 0 && (
                          <button type="button" onClick={() => anhangLaden(a)} aria-label={`${a.name} speichern`} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent-blue hover:underline">
                            <Download className="h-4 w-4" aria-hidden="true" /> Speichern
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          <section aria-labelledby="kurzantwort" className="space-y-3">
            <h2 id="kurzantwort" className="text-2xl font-semibold tracking-tight md:text-[1.75rem]">Wie öffne ich eine E-Rechnung?</h2>
            <p className="text-sm text-muted-foreground">
              Von <Link to="/impressum" rel="author" className="font-medium text-foreground hover:underline">Sonni Buttke</Link>, Gründer von GründerX · Stand: <time dateTime={STAND_ISO}>{STAND}</time>
            </p>
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Mit einem Viewer wie dem auf dieser Seite. Eine XRechnung ist eine XML-Datei ohne Bild, deshalb zeigt dir der
              Browser oder Texteditor nur Code. Der Viewer macht daraus wieder eine Rechnung zum Lesen. So gehst du vor:
            </p>
            <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground">
              <li><strong className="text-foreground">Anhang speichern.</strong> Lade die XML- oder PDF-Datei aus der E-Mail auf dein Gerät.</li>
              <li><strong className="text-foreground">Datei oben auswählen.</strong> Absender, Positionen, Steuer, Bankverbindung und Anhänge erscheinen sofort.</li>
              <li><strong className="text-foreground">Mit deiner Bestellung vergleichen.</strong> Stimmen Absender, Leistung, Betrag und IBAN?</li>
              <li><strong className="text-foreground">Als PDF speichern oder ausdrucken.</strong> Das PDF ist deine Lesekopie.</li>
              <li><strong className="text-foreground">Original ablegen.</strong> Bewahre die Datei auf, die du bekommen hast, nicht nur das PDF von hier.</li>
            </ol>
          </section>

          <PublicSection title="XML oder PDF: Welche Datei hast du bekommen?">
            <KitTable caption="Dateiarten bei Rechnungen und wie du sie liest" className="shadow-card">
              <thead>
                <tr><th scope="col">Datei</th><th scope="col">Was es ist</th><th scope="col">So liest du sie</th></tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="min-w-[7rem] font-medium">.xml</td>
                  <td className="min-w-[11rem]">Meist eine XRechnung. Sie enthält nur Daten, kein Bild.</td>
                  <td className="min-w-[12rem]">Oben auswählen und als Rechnung ansehen.</td>
                </tr>
                <tr className="align-top">
                  <td className="font-medium">.pdf mit XML darin</td>
                  <td>ZUGFeRD oder Factur-X. Eine E-Rechnung ist das ab Version 2.0.1, außer in den Profilen MINIMUM und BASIC-WL.</td>
                  <td>Das PDF öffnet sich normal. Maßgeblich ist die XML: Lade das PDF oben hoch und vergleiche.</td>
                </tr>
                <tr className="align-top">
                  <td className="font-medium">.pdf ohne XML</td>
                  <td>Keine E-Rechnung, das Gesetz nennt sie „sonstige Rechnung“.</td>
                  <td>Ganz normal öffnen. Einen Viewer brauchst du nicht.</td>
                </tr>
              </tbody>
            </KitTable>
            <p className="mt-3 text-sm text-muted-foreground">
              Du siehst einem PDF nicht an, ob eine XML darin steckt. Wähle es oben aus, dann sagt dir das Tool, was es gefunden hat.
              Grundlage: § 14 Abs. 1 UStG, Umsatzsteuer-Anwendungserlass 14.1 Abs. 14 und die FAQ des Bundesfinanzministeriums, Stand {STAND}.
            </p>
          </PublicSection>

          <PublicSection title="Was prüft der Viewer und was nicht?">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Er rechnet nach, ob die Beträge in der Datei zusammenpassen. Ob du die Rechnung bezahlen solltest, entscheidest du.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground">
              <li><strong className="text-foreground">Summen und Steuer:</strong> Positionen, Nettobetrag, Steuer je Satz, Bruttobetrag und Zahlbetrag.</li>
              <li><strong className="text-foreground">IBAN:</strong> Die Prüfziffer deckt Tippfehler auf. Sie sagt nicht, wem das Konto gehört. Hat ein bekannter Absender plötzlich eine neue IBAN, frag ihn über einen Weg, den du schon kennst.</li>
              <li><strong className="text-foreground">Absender:</strong> Steht eine USt-IdNr. oder Steuernummer in der Datei?</li>
              <li><strong className="text-foreground">Nicht geprüft:</strong> ob jede Formatregel der XRechnung erfüllt ist. Das macht der amtliche KoSIT-Validator. Ob die Leistung stimmt, weißt nur du.</li>
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              Auch die Steuerverwaltung hat einen Viewer:{" "}
              <a href="https://www.elster.de/eportal/e-rechnung" target="_blank" rel="noopener noreferrer" className={linkKlasse}>E-Rechnung ansehen bei ELSTER</a>.
              Laut Bundesfinanzministerium zeigt er XRechnung und ZUGFeRD an. ELSTER nennt ihn einen „unverbindlichen Service“.
            </p>
          </PublicSection>

          <PublicSection title="Die E-Rechnung lässt sich nicht öffnen?">
            <p className="text-[15px] leading-relaxed text-muted-foreground">Das Tool nennt dir den Grund. Das kannst du dann tun:</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted-foreground">
              <li><strong className="text-foreground">Kein gültiges XML:</strong> Die Datei ist beschädigt oder etwas anderes. Speichere den Anhang noch einmal oder lass ihn dir neu schicken.</li>
              <li><strong className="text-foreground">ZUGFeRD 1.0:</strong> Das Format ist veraltet und zählt nicht als E-Rechnung. Bitte den Absender um eine aktuelle Fassung.</li>
              <li><strong className="text-foreground">PDF mit Passwort:</strong> Öffne es mit dem Passwort und frag nach einer Datei ohne Schutz.</li>
              <li><strong className="text-foreground">Unbekanntes Format:</strong> Der Viewer liest die XML-Sprachen CII und UBL, in denen XRechnungen geschrieben werden. Ausländische Formate wie FatturaPA aus Italien liest er nicht.</li>
            </ul>
          </PublicSection>

          <PublicSection title="Muss ich die XML-Datei aufbewahren?">
            <p className="text-[15px] leading-relaxed text-muted-foreground">
              Ja, acht Jahre lang und unverändert (§ 14b Abs. 1 UStG). Die Frist beginnt am Ende des Jahres, in dem die Rechnung
              ausgestellt wurde: Eine Rechnung vom 8. Oktober 2026 bewahrst du bis zum 31. Dezember 2034 auf. Bei ZUGFeRD
              steckt die XML im PDF, hebe also genau dieses PDF auf. Der Ausdruck oder das hier gespeicherte PDF ersetzt das Original nicht.
            </p>
          </PublicSection>

          <CtaBand
            title="Und wenn du selbst Rechnungen schreibst?"
            actions={
              <Button asChild size="lg" className={ctaPrimaryOnInk}>
                <Link to="/tools/rechnungs-generator" data-quelle="tool:e-rechnung-lesen">Rechnungs-Generator ansehen <ArrowRight /></Link>
              </Button>
            }
          >
            An Unternehmen in Deutschland brauchst du für Leistungen ab 2027 eine E-Rechnung, wenn dein Umsatz 2026 über 800.000 € lag,
            sonst für Leistungen ab 2028. Ausgenommen sind unter anderem Kleinunternehmer und Rechnungen bis 250 €. Der Rechnungs-Generator erstellt PDF und
            XRechnung aus denselben Angaben. Er gehört zum GründerX-Abo für {formatEurCents(PRO_MONTH_GROSS_CENTS)} im Monat inkl. USt.
          </CtaBand>

          <PublicSection title="Häufige Fragen">
            <FaqList items={faqs} />
            <p className="mt-6 text-sm text-muted-foreground">
              Alle Fristen und Ausnahmen stehen im Ratgeber{" "}
              <Link to="/ratgeber/e-rechnung-pflicht-b2b-2026" className={linkKlasse}>E-Rechnung-Pflicht: Fristen, Formate, Ausnahmen</Link>.
              Umgekehrt geht es auch:{" "}
              <Link to="/pdf-in-e-rechnung-umwandeln" data-quelle="tool:e-rechnung-lesen" className={linkKlasse}>PDF in E-Rechnung umwandeln</Link>.
            </p>
          </PublicSection>

          <section className="border-t border-border/70 pt-6" aria-labelledby="quellen">
            <h2 id="quellen" className="text-sm font-semibold text-muted-foreground">Quellen (Stand {STAND})</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {QUELLEN.map((q) => (
                <li key={q.url}>
                  {q.text}:{" "}
                  <a href={q.url} target="_blank" rel="noopener noreferrer" className="break-all underline underline-offset-2 hover:text-foreground">{q.url.replace(/^https?:\/\//, "").replace(/\?.*$/, "")}</a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Keine Rechts- oder Steuerberatung. Im Einzelfall Anwalt oder Steuerberater fragen.</p>
          </section>

          <HubNav show={["tools", "guides", "ratgeber"]} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
