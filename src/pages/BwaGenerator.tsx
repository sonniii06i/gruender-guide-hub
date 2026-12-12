import { useMemo, useState } from "react";
import CockpitShell from "@/components/cockpit/CockpitShell";
import { Input } from "@/components/ui/input";
import { NumberField } from "@/components/ui/number-field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Calculator,
  Download,
  TrendingUp,
  Banknote,
  Building2,
  ArrowDown,
  ArrowUp,
  Minus,
  Check,
  Plus,
  ChevronRight,
  FileText,
  Landmark,
  Gauge,
  Lightbulb,
  XCircle,
} from "@/components/icons/gx";
import {
  Callout,
  Field,
  ResultPanel,
  ResultRow,
  StatGrid,
  StatTile,
  ToneBadge,
  ToolLayout,
  ToolSection,
  selectCls,
  type Tone,
} from "@/components/cockpit/kit";
import {
  type BranchenTyp,
  BWA_STRUCTURE,
  BRANCHEN_BENCHMARKS,
} from "@/data/bwaStruktur";
import { annualisierungsFaktor, hexToRgb, periodeMonateAus } from "@/lib/bwaKennzahlen";

type Bilanz = {
  ek: number;
  fk_langfr: number;
  fk_kurzfr: number;
  cash: number;
  forderungen: number;
  vorraete: number;
};

type Kapitaldienst = {
  tilgung_pa: number;
  zinsen_pa: number;
};

type Erweitert = {
  capex_pa: number;
  steuern_pa: number;
  mitarbeiter: number;
  kundenkonzentration_top3: number;
};

type Summary = {
  branche: string;
  branchen_typ: BranchenTyp;
  geschaeftsmodell: string;
  usp: string;
  ausblick: string;
  anlass: string;
};




type AmpelStatus = "gruen" | "gelb" | "rot" | "neutral";

const ampelMeta: Record<AmpelStatus, { label: string }> = {
  gruen: { label: "Bank-stark" },
  gelb: { label: "Akzeptabel" },
  rot: { label: "Bank-Risiko" },
  neutral: { label: "Keine Daten" },
};

const ampelHex: Record<AmpelStatus, string> = {
  gruen: "#10b981",
  gelb: "#f59e0b",
  rot: "#ef4444",
  neutral: "#9ca3af",
};

const formatEur = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const formatPct = (n: number) => `${n.toFixed(1)} %`;

const BwaGenerator = () => {
  const [values, setValues] = useState<Record<string, number>>({});
  const [valuesVor, setValuesVor] = useState<Record<string, number>>({});
  const [vorperiodeAktiv, setVorperiodeAktiv] = useState(false);
  const [bilanzAktiv, setBilanzAktiv] = useState(false);
  const [erweitertAktiv, setErweitertAktiv] = useState(false);

  const [companyName, setCompanyName] = useState("");
  const [rechtsform, setRechtsform] = useState("GmbH");
  const [zeitraum, setZeitraum] = useState("Q1 2026");
  const [zeitraumVor, setZeitraumVor] = useState("Q1 2025");
  // Periodenlänge: automatisch aus der Zeitraum-Bezeichnung, manuell überschreibbar
  const [periodeManuell, setPeriodeManuell] = useState<number | null>(null);
  const periodeMonate = periodeManuell ?? periodeMonateAus(zeitraum);
  const faktorJahr = annualisierungsFaktor(periodeMonate);

  const [bilanz, setBilanz] = useState<Bilanz>({
    ek: 0,
    fk_langfr: 0,
    fk_kurzfr: 0,
    cash: 0,
    forderungen: 0,
    vorraete: 0,
  });
  const [kapitaldienst, setKapitaldienst] = useState<Kapitaldienst>({ tilgung_pa: 0, zinsen_pa: 0 });
  const [erweitert, setErweitert] = useState<Erweitert>({
    capex_pa: 0,
    steuern_pa: 0,
    mitarbeiter: 0,
    kundenkonzentration_top3: 0,
  });
  const [summary, setSummary] = useState<Summary>({
    branche: "",
    branchen_typ: "sonstiges",
    geschaeftsmodell: "",
    usp: "",
    ausblick: "",
    anlass: "",
  });

  const update = (key: string, val: number) => setValues({ ...values, [key]: val });
  const updateVor = (key: string, val: number) => setValuesVor({ ...valuesVor, [key]: val });

  const benchmark = BRANCHEN_BENCHMARKS[summary.branchen_typ];

  // === BERECHNUNGEN ===
  const calcTotals = (v: Record<string, number>) => {
    const erloese = BWA_STRUCTURE.filter((g) => g.type === "erloes").reduce(
      (sum, g) => sum + g.positions.reduce((s, p) => s + (v[p.key] ?? 0), 0),
      0,
    );
    const material = BWA_STRUCTURE.filter((g) => g.istMaterial).reduce(
      (sum, g) => sum + g.positions.reduce((s, p) => s + (v[p.key] ?? 0), 0),
      0,
    );
    const personal = BWA_STRUCTURE.filter((g) => g.istPersonal).reduce(
      (sum, g) => sum + g.positions.reduce((s, p) => s + (v[p.key] ?? 0), 0),
      0,
    );
    const aufwand = BWA_STRUCTURE.filter((g) => g.type === "aufwand").reduce(
      (sum, g) => sum + g.positions.reduce((s, p) => s + (v[p.key] ?? 0), 0),
      0,
    );
    const afa = (v.afa_sach ?? 0) + (v.afa_immat ?? 0) + (v.gwg ?? 0);
    const zinsen = v.zinsen_kredit ?? 0;
    const gewinn = erloese - aufwand;
    const ebit = gewinn + zinsen;
    const ebitda = ebit + afa;
    const rohertrag = erloese - material;
    // Anzahl Aufwandskategorien mit Wert > 0 (für Plausibilität)
    const aufwandKategorienBefuellt = BWA_STRUCTURE.filter((g) => g.type === "aufwand")
      .filter((g) => g.positions.reduce((s, p) => s + (v[p.key] ?? 0), 0) > 0).length;
    return { erloese, material, personal, aufwand, afa, zinsen, gewinn, ebit, ebitda, rohertrag, aufwandKategorienBefuellt };
  };

  const totals = useMemo(() => calcTotals(values), [values]);
  const totalsVor = useMemo(() => (vorperiodeAktiv ? calcTotals(valuesVor) : null), [valuesVor, vorperiodeAktiv]);

  const bilanzsumme = bilanz.ek + bilanz.fk_langfr + bilanz.fk_kurzfr;
  const netDebt = bilanz.fk_langfr + bilanz.fk_kurzfr - bilanz.cash;
  const workingCapital = bilanz.forderungen + bilanz.vorraete - bilanz.fk_kurzfr;

  // === PLAUSIBILITÄTS-VALIDATION ===
  // Banker akzeptiert keinen Score wenn Daten offensichtlich unvollständig sind
  const validation = useMemo(() => {
    const issues: string[] = [];
    const warnings: string[] = [];

    if (totals.erloese === 0) issues.push("Keine Erlöse erfasst");
    if (totals.aufwandKategorienBefuellt < 3 && totals.erloese > 0) {
      issues.push(`Nur ${totals.aufwandKategorienBefuellt} Aufwandskategorie(n) befüllt — Bank verlangt vollständige Kostenstruktur`);
    }
    if (totals.personal === 0 && totals.erloese > 0 && summary.branchen_typ !== "sonstiges") {
      warnings.push("Personal-Aufwand = 0 — bei Geschäftsmodell mit Mitarbeitern unplausibel");
    }
    // Plausibilitäts-Check: EBITDA-Marge realistisch?
    const ebitdaMarge = totals.erloese > 0 ? (totals.ebitda / totals.erloese) * 100 : 0;
    if (totals.erloese > 0 && ebitdaMarge > 40 && summary.branchen_typ !== "saas_software") {
      warnings.push(`EBITDA-Marge ${ebitdaMarge.toFixed(0)}% unrealistisch hoch — vermutlich Kosten unvollständig erfasst`);
    }
    if (!summary.anlass) warnings.push("Anlass der BWA nicht angegeben — Banker erwartet klaren Kontext");
    if (!summary.branche) warnings.push("Branchen-Beschreibung fehlt");
    if (summary.branchen_typ === "sonstiges") warnings.push("Branchen-Typ nicht ausgewählt — Benchmarks nutzen Allgemein-Schwellen");

    const scoreFreigegeben = issues.length === 0;
    return { issues, warnings, scoreFreigegeben };
  }, [totals, summary]);

  // === BANK-KENNZAHLEN ===
  const kpis = useMemo(() => {
    const e = totals.erloese;
    const umsatzrendite = e > 0 ? (totals.gewinn / e) * 100 : 0;
    const ebitdaMarge = e > 0 ? (totals.ebitda / e) * 100 : 0;
    const ebitMarge = e > 0 ? (totals.ebit / e) * 100 : 0;
    const rohertragsmarge = e > 0 ? (totals.rohertrag / e) * 100 : 0;
    const personalquote = e > 0 ? (totals.personal / e) * 100 : 0;
    const aufwandsquote = e > 0 ? (totals.aufwand / e) * 100 : 0;
    const ekQuote = bilanzsumme > 0 ? (bilanz.ek / bilanzsumme) * 100 : 0;
    const verschuldungsgrad = bilanz.ek > 0 ? ((bilanz.fk_langfr + bilanz.fk_kurzfr) / bilanz.ek) * 100 : 0;
    const zinsdeckung = totals.zinsen > 0 ? totals.ebit / totals.zinsen : 0;
    const kapitaldienstGesamt = kapitaldienst.tilgung_pa + kapitaldienst.zinsen_pa;
    // Jahreswerte: Kapitaldienst, Steuern und CapEx sind p.a. erfasst, die BWA-Werte gelten für die Periode.
    // Darum EBITDA/EBIT/Umsatz auf 12 Monate hochrechnen, bevor sie gegen Jahresgrößen gestellt werden.
    const ebitdaAnnualisiert = totals.ebitda * faktorJahr;
    const ebitAnnualisiert = totals.ebit * faktorJahr;
    const erloeseAnnualisiert = e * faktorJahr;
    const dscr = kapitaldienstGesamt > 0 ? ebitdaAnnualisiert / kapitaldienstGesamt : 0;
    const currentRatio = bilanz.fk_kurzfr > 0
      ? (bilanz.cash + bilanz.forderungen + bilanz.vorraete) / bilanz.fk_kurzfr
      : 0;
    const liquiditaetsreserve = totals.aufwand > 0 ? (bilanz.cash / (totals.aufwand / periodeMonate)) : 0;

    // 2026 Banker-Kernkennzahlen
    // Net Debt / EBITDA — Leverage Ratio (Basel IV-relevant)
    // Annualisierung: Perioden-EBITDA × 12/Periodenmonate (oben berechnet)
    const leverage = ebitdaAnnualisiert > 0 ? netDebt / ebitdaAnnualisiert : null;

    // Free Cash Flow: EBITDA - Steuern - CapEx (vereinfacht, ohne ΔWC)
    const fcf = ebitdaAnnualisiert - erweitert.steuern_pa - erweitert.capex_pa;
    const fcfMarge = erloeseAnnualisiert > 0 ? (fcf / erloeseAnnualisiert) * 100 : 0;
    const fcfDscr = kapitaldienstGesamt > 0 ? fcf / kapitaldienstGesamt : 0;

    // ROCE = EBIT / (EK + langfr. FK)
    const capitalEmployed = bilanz.ek + bilanz.fk_langfr;
    const roce = capitalEmployed > 0 ? (ebitAnnualisiert / capitalEmployed) * 100 : 0;

    // Personal-Produktivität
    const umsatzProMa = erweitert.mitarbeiter > 0 ? erloeseAnnualisiert / erweitert.mitarbeiter : 0;

    // YoY-Wachstum
    const umsatzwachstum = totalsVor && totalsVor.erloese > 0
      ? ((totals.erloese - totalsVor.erloese) / totalsVor.erloese) * 100
      : null;
    const ebitdaWachstum = totalsVor && totalsVor.ebitda !== 0
      ? ((totals.ebitda - totalsVor.ebitda) / Math.abs(totalsVor.ebitda)) * 100
      : null;

    return {
      umsatzrendite, ebitdaMarge, ebitMarge, rohertragsmarge,
      personalquote, aufwandsquote, ekQuote, verschuldungsgrad,
      zinsdeckung, dscr, currentRatio, liquiditaetsreserve,
      umsatzwachstum, ebitdaWachstum, kapitaldienstGesamt,
      leverage, fcf, fcfMarge, fcfDscr, roce, umsatzProMa,
      ebitdaAnnualisiert,
    };
  }, [totals, totalsVor, bilanz, bilanzsumme, kapitaldienst, erweitert, netDebt, faktorJahr, periodeMonate]);

  // === BANK-AMPELN (branchenadjustiert) ===
  const ampel = useMemo(() => {
    const r: Record<string, { status: AmpelStatus; hint: string }> = {};
    const hasData = totals.erloese > 0;

    // EBITDA-Marge (branchen-adjustiert)
    r.ebitdaMarge = !hasData
      ? { status: "neutral", hint: "" }
      : kpis.ebitdaMarge >= benchmark.ebitda_stark
      ? { status: "gruen", hint: `Bank-stark (>${benchmark.ebitda_stark}% für ${benchmark.label})` }
      : kpis.ebitdaMarge >= benchmark.ebitda_ok
      ? { status: "gelb", hint: `Akzeptabel (${benchmark.ebitda_ok}-${benchmark.ebitda_stark}%)` }
      : { status: "rot", hint: `Kritisch (<${benchmark.ebitda_ok}%)` };

    // EBIT-Marge: >8% stark, 4-8% ok, <4% kritisch (allgemein)
    r.ebitMarge = !hasData
      ? { status: "neutral", hint: "" }
      : kpis.ebitMarge >= 8
      ? { status: "gruen", hint: "Bank-stark (>8%)" }
      : kpis.ebitMarge >= 4
      ? { status: "gelb", hint: "Akzeptabel (4-8%)" }
      : { status: "rot", hint: "Kritisch (<4%)" };

    // Rohertragsmarge (branchen-adjustiert)
    r.rohertragsmarge = !hasData
      ? { status: "neutral", hint: "" }
      : totals.material === 0
      ? { status: "neutral", hint: "Kein Materialaufwand" }
      : kpis.rohertragsmarge >= benchmark.rohertrag_stark
      ? { status: "gruen", hint: `Bank-stark (>${benchmark.rohertrag_stark}%)` }
      : kpis.rohertragsmarge >= benchmark.rohertrag_ok
      ? { status: "gelb", hint: `Akzeptabel (${benchmark.rohertrag_ok}-${benchmark.rohertrag_stark}%)` }
      : { status: "rot", hint: `Kritisch (<${benchmark.rohertrag_ok}%)` };

    // EK-Quote (Basel IV verschärft: >30% stark, >15% ok)
    r.ekQuote = bilanzsumme === 0
      ? { status: "neutral", hint: "Bilanz fehlt" }
      : kpis.ekQuote >= benchmark.ek_stark
      ? { status: "gruen", hint: `Bank-stark (>${benchmark.ek_stark}%)` }
      : kpis.ekQuote >= benchmark.ek_ok
      ? { status: "gelb", hint: `Akzeptabel (${benchmark.ek_ok}-${benchmark.ek_stark}%)` }
      : { status: "rot", hint: `Kritisch (<${benchmark.ek_ok}%)` };

    // DSCR: bankübliche Rating-Faustregel ~1,2–1,25 (Hausbankprinzip), KEINE offizielle KfW-Programmvorgabe
    r.dscr = kpis.kapitaldienstGesamt === 0
      ? { status: "neutral", hint: "Kein Kapitaldienst" }
      : kpis.dscr >= 1.3
      ? { status: "gruen", hint: "Bank-stark (>1,3 — KfW-tauglich)" }
      : kpis.dscr >= 1.1
      ? { status: "gelb", hint: "Akzeptabel (1,1-1,3)" }
      : { status: "rot", hint: "Kritisch (<1,1 — Banken verlangen ≥1,25)" };

    // Zinsdeckung
    r.zinsdeckung = totals.zinsen === 0
      ? { status: "neutral", hint: "Keine Zinsen" }
      : kpis.zinsdeckung >= 5
      ? { status: "gruen", hint: "Bank-stark (>5x)" }
      : kpis.zinsdeckung >= 2
      ? { status: "gelb", hint: "Akzeptabel (2-5x)" }
      : { status: "rot", hint: "Kritisch (<2x)" };

    // Current Ratio
    r.currentRatio = bilanz.fk_kurzfr === 0
      ? { status: "neutral", hint: "Keine kurzfr. FK" }
      : kpis.currentRatio >= 1.5
      ? { status: "gruen", hint: "Bank-stark (>1,5)" }
      : kpis.currentRatio >= 1.0
      ? { status: "gelb", hint: "Akzeptabel (1,0-1,5)" }
      : { status: "rot", hint: "Kritisch (<1,0)" };

    // Wachstum
    r.wachstum = kpis.umsatzwachstum === null
      ? { status: "neutral", hint: "Vorperiode fehlt" }
      : kpis.umsatzwachstum >= 10
      ? { status: "gruen", hint: `Wachstum +${kpis.umsatzwachstum.toFixed(1)}%` }
      : kpis.umsatzwachstum >= 0
      ? { status: "gelb", hint: `Stagnation ${kpis.umsatzwachstum.toFixed(1)}%` }
      : { status: "rot", hint: `Rückgang ${kpis.umsatzwachstum.toFixed(1)}%` };

    // Personalquote (branchen-adjustiert)
    r.personalquote = !hasData
      ? { status: "neutral", hint: "" }
      : kpis.personalquote <= benchmark.personal_max_stark
      ? { status: "gruen", hint: `Effizient (<${benchmark.personal_max_stark}%)` }
      : kpis.personalquote <= benchmark.personal_max_ok
      ? { status: "gelb", hint: `Mittel (${benchmark.personal_max_stark}-${benchmark.personal_max_ok}%)` }
      : { status: "rot", hint: `Hoch (>${benchmark.personal_max_ok}%)` };

    // Net Debt / EBITDA (Leverage Ratio — 2026 wichtigste Kennzahl)
    // <3x stark, 3-4.5x ok, >4.5x kritisch
    r.leverage = kpis.leverage === null
      ? { status: "neutral", hint: "Bilanz/EBITDA fehlt" }
      : kpis.leverage <= 0
      ? { status: "gruen", hint: "Net Cash (kein Nettoschuld)" }
      : kpis.leverage <= 3
      ? { status: "gruen", hint: "Bank-stark (<3x)" }
      : kpis.leverage <= 4.5
      ? { status: "gelb", hint: "Akzeptabel (3-4,5x)" }
      : { status: "rot", hint: "Kritisch (>4,5x — Bank stoppt meist)" };

    // FCF-Marge: >8% stark, 3-8% ok, <3% kritisch
    r.fcfMarge = (erweitert.steuern_pa === 0 && erweitert.capex_pa === 0)
      ? { status: "neutral", hint: "Steuern/CapEx fehlen" }
      : !hasData
      ? { status: "neutral", hint: "" }
      : kpis.fcfMarge >= 8
      ? { status: "gruen", hint: "Bank-stark (>8%)" }
      : kpis.fcfMarge >= 3
      ? { status: "gelb", hint: "Akzeptabel (3-8%)" }
      : { status: "rot", hint: "Kritisch (<3%)" };

    // ROCE: >15% stark, 8-15% ok, <8% kritisch
    r.roce = (bilanz.ek + bilanz.fk_langfr) === 0
      ? { status: "neutral", hint: "Bilanz fehlt" }
      : !hasData
      ? { status: "neutral", hint: "" }
      : kpis.roce >= 15
      ? { status: "gruen", hint: "Bank-stark (>15%)" }
      : kpis.roce >= 8
      ? { status: "gelb", hint: "Akzeptabel (8-15%)" }
      : { status: "rot", hint: "Kritisch (<8%)" };

    // Kunden-Konzentration (Top-3 Kunden in %)
    r.kundenkonzentration = erweitert.kundenkonzentration_top3 === 0
      ? { status: "neutral", hint: "Nicht angegeben" }
      : erweitert.kundenkonzentration_top3 <= 30
      ? { status: "gruen", hint: "Diversifiziert (<30%)" }
      : erweitert.kundenkonzentration_top3 <= 50
      ? { status: "gelb", hint: "Konzentriert (30-50%)" }
      : { status: "rot", hint: "Klumpenrisiko (>50%)" };

    return r;
  }, [kpis, bilanzsumme, totals, bilanz, benchmark, erweitert]);

  // === BANK-SCORE: 0-100 (nur wenn Validation OK) ===
  const bankScore = useMemo(() => {
    if (!validation.scoreFreigegeben) return null;

    const weights = {
      ebitdaMarge: 15,
      ebitMarge: 10,
      ekQuote: 15,
      dscr: 15,
      leverage: 15,        // Net Debt/EBITDA — 2026 zentral
      wachstum: 10,
      zinsdeckung: 8,
      fcfMarge: 7,
      roce: 5,
      currentRatio: 5,
    };
    const statusScore = (s: AmpelStatus): number =>
      s === "gruen" ? 100 : s === "gelb" ? 60 : s === "rot" ? 20 : 50;
    let total = 0;
    let weightSum = 0;
    (Object.keys(weights) as (keyof typeof weights)[]).forEach((k) => {
      const a = ampel[k];
      if (!a || a.status === "neutral") return;
      total += statusScore(a.status) * weights[k];
      weightSum += weights[k];
    });
    if (weightSum === 0) return null;
    // Mindest-Gewicht-Anteil: mind. 50% der Gewichte müssen verfügbar sein
    const totalMaxWeight = Object.values(weights).reduce((a, b) => a + b, 0);
    if (weightSum < totalMaxWeight * 0.5) return null;
    return Math.round(total / weightSum);
  }, [ampel, validation.scoreFreigegeben]);

  const bankRating = bankScore === null
    ? null
    : bankScore >= 80
    ? { grade: "A", label: "Bonität sehr gut", color: "emerald" }
    : bankScore >= 65
    ? { grade: "BBB", label: "Bonität gut (Mittelstand)", color: "emerald" }
    : bankScore >= 50
    ? { grade: "BB", label: "Bonität akzeptabel", color: "amber" }
    : bankScore >= 35
    ? { grade: "B", label: "Bonität schwach", color: "amber" }
    : { grade: "CCC", label: "Bonität kritisch", color: "red" };

  // === PDF EXPORT ===
  const downloadPdf = async () => {
    const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const PAGE_W = 210;
    const PAGE_H = 297;
    const left = 15;
    const right = PAGE_W - 15;
    const contentW = right - left;
    let y = 18;
    let pageNum = 1;

    const footer = () => {
      doc.setFontSize(7);
      doc.setTextColor(140);
      doc.setFont("helvetica", "normal");
      doc.text(`${companyName || "—"} · ${zeitraum} · BWA · vertraulich`, left, PAGE_H - 8);
      doc.text(`Seite ${pageNum}`, right, PAGE_H - 8, { align: "right" });
      doc.setTextColor(0);
    };

    const newPage = () => {
      footer();
      doc.addPage();
      pageNum++;
      y = 18;
    };

    const ensureSpace = (mm: number) => {
      if (y + mm > PAGE_H - 18) newPage();
    };

    const h1 = (text: string) => {
      doc.setFontSize(18);
      doc.setFont("helvetica", "bold");
      doc.text(text, left, y);
      y += 7;
      doc.setLineWidth(0.4);
      doc.setDrawColor(40, 90, 200);
      doc.line(left, y, left + 30, y);
      doc.setDrawColor(0);
      y += 6;
    };

    const h2 = (text: string) => {
      ensureSpace(10);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(40, 60, 100);
      doc.text(text, left, y);
      doc.setTextColor(0);
      y += 6;
    };

    const para = (text: string, opts: { size?: number; bold?: boolean } = {}) => {
      const { size = 10, bold = false } = opts;
      doc.setFontSize(size);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      const wrapped = doc.splitTextToSize(text, contentW);
      ensureSpace(wrapped.length * size * 0.42 + 2);
      doc.text(wrapped, left, y);
      y += wrapped.length * size * 0.42 + 2;
    };

    const kpiBox = (label: string, val: string, hint: string, status: AmpelStatus, x: number, boxY: number, w: number) => {
      doc.setDrawColor(...hexToRgb(ampelHex[status]));
      doc.setFillColor(...hexToRgb(ampelHex[status], 0.08));
      doc.roundedRect(x, boxY, w, 22, 2, 2, "FD");
      doc.setDrawColor(0);
      doc.setFontSize(7);
      doc.setTextColor(120);
      doc.setFont("helvetica", "normal");
      doc.text(label.toUpperCase(), x + 3, boxY + 5);
      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...hexToRgb(ampelHex[status]));
      doc.text(val, x + 3, boxY + 12);
      doc.setFontSize(7);
      doc.setTextColor(80);
      doc.setFont("helvetica", "normal");
      const wrappedHint = doc.splitTextToSize(hint, w - 6);
      doc.text(wrappedHint, x + 3, boxY + 17);
      doc.setTextColor(0);
    };

    // ========== SEITE 1: COVER + EXECUTIVE SUMMARY ==========
    doc.setFillColor(20, 50, 110);
    doc.rect(0, 0, PAGE_W, 50, "F");
    doc.setTextColor(255);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("BETRIEBSWIRTSCHAFTLICHE AUSWERTUNG", left, 18);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text(companyName || "[Firmenname]", left, 30);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`${rechtsform} · Zeitraum: ${zeitraum}`, left, 40);
    doc.text(`Erstellt: ${new Date().toLocaleDateString("de-DE")}`, right, 40, { align: "right" });
    doc.setTextColor(0);

    y = 62;

    // Bank-Score-Box (nur wenn freigegeben)
    if (bankScore !== null && bankRating) {
      const scoreColor = bankRating.color === "emerald" ? "#10b981" : bankRating.color === "amber" ? "#f59e0b" : "#ef4444";
      doc.setDrawColor(...hexToRgb(scoreColor));
      doc.setFillColor(...hexToRgb(scoreColor, 0.06));
      doc.roundedRect(left, y, contentW, 28, 3, 3, "FD");
      doc.setFontSize(8);
      doc.setTextColor(120);
      doc.text("BANK-TAUGLICHKEITS-SCORE", left + 5, y + 7);
      doc.setFontSize(26);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(...hexToRgb(scoreColor));
      doc.text(`${bankScore} / 100`, left + 5, y + 19);
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(`Rating: ${bankRating.grade}`, right - 5, y + 12, { align: "right" });
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      doc.text(bankRating.label, right - 5, y + 19, { align: "right" });
      doc.setTextColor(0);
      doc.setDrawColor(0);
      y += 34;
    } else {
      // Hinweis-Box statt Score
      doc.setDrawColor(245, 158, 11);
      doc.setFillColor(254, 243, 199);
      doc.roundedRect(left, y, contentW, 22, 3, 3, "FD");
      doc.setFontSize(9);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(146, 64, 14);
      doc.text("Hinweis: Daten unvollständig — Bank-Score nicht berechenbar", left + 5, y + 7);
      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      const issuesText = validation.issues.join(" · ") || "Bitte alle relevanten BWA-Positionen erfassen.";
      const wrapped = doc.splitTextToSize(issuesText, contentW - 10);
      doc.text(wrapped, left + 5, y + 13);
      doc.setTextColor(0);
      doc.setDrawColor(0);
      y += 28;
    }

    h2("Management-Summary");
    if (summary.anlass) para(`Anlass: ${summary.anlass}`, { bold: true });
    if (summary.branche) para(`Branche: ${summary.branche}`);
    if (summary.branchen_typ !== "sonstiges") para(`Branchen-Typ (für Benchmark): ${benchmark.label}`);
    if (summary.geschaeftsmodell) para(`Geschäftsmodell: ${summary.geschaeftsmodell}`);
    if (summary.usp) para(`USP / Wettbewerbsvorteil: ${summary.usp}`);
    if (summary.ausblick) para(`Ausblick: ${summary.ausblick}`);
    if (!summary.branche && !summary.geschaeftsmodell && !summary.usp && !summary.ausblick) {
      para("(Keine Management-Summary hinterlegt — bitte vor Bank-Vorlage ergänzen)", { size: 9 });
    }
    y += 4;

    h2("Kernzahlen auf einen Blick");
    const boxW = (contentW - 6) / 3;
    kpiBox("Umsatz", `${formatEur(totals.erloese)} €`, kpis.umsatzwachstum !== null ? `YoY ${kpis.umsatzwachstum >= 0 ? "+" : ""}${kpis.umsatzwachstum.toFixed(1)}%` : "Keine Vorperiode", ampel.wachstum.status, left, y, boxW);
    kpiBox("EBITDA", `${formatEur(totals.ebitda)} €`, `Marge ${formatPct(kpis.ebitdaMarge)}`, ampel.ebitdaMarge.status, left + boxW + 3, y, boxW);
    kpiBox("Gewinn/Verlust", `${formatEur(totals.gewinn)} €`, `Marge ${formatPct(kpis.umsatzrendite)}`, totals.gewinn >= 0 ? "gruen" : "rot", left + 2 * (boxW + 3), y, boxW);
    y += 26;

    // Warnungen bei unvollständigen Daten
    if (validation.warnings.length > 0) {
      ensureSpace(8 + validation.warnings.length * 4);
      h2("Hinweise an den Leser");
      validation.warnings.forEach((w) => para(`· ${w}`, { size: 9 }));
    }

    // ========== SEITE 2: BANK-KENNZAHLEN-DASHBOARD ==========
    newPage();
    h1("Bank-Kennzahlen-Dashboard");
    para(`Bewertung nach Banker-Praxis 2026: Sparkassen-Rating-Modell, Basel-IV-Eigenkapitalregeln (seit 01/2025), KfW-Anforderungen, BBB-Mittelstand-Schwellen. Branchen-Benchmark: ${benchmark.label}.`, { size: 9 });
    y += 4;

    const kennzahlen: { label: string; val: string; hint: string; status: AmpelStatus }[] = [
      { label: "EBITDA-Marge", val: formatPct(kpis.ebitdaMarge), hint: ampel.ebitdaMarge.hint, status: ampel.ebitdaMarge.status },
      { label: "EBIT-Marge", val: formatPct(kpis.ebitMarge), hint: ampel.ebitMarge.hint, status: ampel.ebitMarge.status },
      { label: "Rohertragsmarge", val: totals.material > 0 ? formatPct(kpis.rohertragsmarge) : "—", hint: ampel.rohertragsmarge.hint, status: ampel.rohertragsmarge.status },
      { label: "EK-Quote", val: bilanzsumme > 0 ? formatPct(kpis.ekQuote) : "—", hint: ampel.ekQuote.hint, status: ampel.ekQuote.status },
      { label: "Net Debt / EBITDA", val: kpis.leverage !== null ? `${kpis.leverage.toFixed(2)}x` : "—", hint: ampel.leverage.hint, status: ampel.leverage.status },
      { label: "DSCR", val: kpis.kapitaldienstGesamt > 0 ? `${kpis.dscr.toFixed(2)}x` : "—", hint: ampel.dscr.hint, status: ampel.dscr.status },
      { label: "FCF-Marge", val: (erweitert.steuern_pa > 0 || erweitert.capex_pa > 0) ? formatPct(kpis.fcfMarge) : "—", hint: ampel.fcfMarge.hint, status: ampel.fcfMarge.status },
      { label: "ROCE", val: (bilanz.ek + bilanz.fk_langfr) > 0 ? formatPct(kpis.roce) : "—", hint: ampel.roce.hint, status: ampel.roce.status },
      { label: "Zinsdeckung", val: totals.zinsen > 0 ? `${kpis.zinsdeckung.toFixed(1)}x` : "—", hint: ampel.zinsdeckung.hint, status: ampel.zinsdeckung.status },
      { label: "Current Ratio", val: bilanz.fk_kurzfr > 0 ? `${kpis.currentRatio.toFixed(2)}` : "—", hint: ampel.currentRatio.hint, status: ampel.currentRatio.status },
      { label: "Umsatz-Wachstum YoY", val: kpis.umsatzwachstum !== null ? `${kpis.umsatzwachstum >= 0 ? "+" : ""}${formatPct(kpis.umsatzwachstum)}` : "—", hint: ampel.wachstum.hint, status: ampel.wachstum.status },
      { label: "Personal-Quote", val: formatPct(kpis.personalquote), hint: ampel.personalquote.hint, status: ampel.personalquote.status },
    ];
    const kpiBoxW = (contentW - 6) / 3;
    let rowY = y;
    kennzahlen.forEach((kz, i) => {
      const col = i % 3;
      const x = left + col * (kpiBoxW + 3);
      if (col === 0 && i > 0) {
        rowY += 26;
        ensureSpace(26);
      }
      kpiBox(kz.label, kz.val, kz.hint, kz.status, x, rowY, kpiBoxW);
    });
    y = rowY + 30;

    // ========== SEITE 3: DETAILLIERTE GuV ==========
    newPage();
    h1("Gewinn- und Verlustrechnung (BWA-Form)");

    const showVor = vorperiodeAktiv && totalsVor !== null;
    doc.setFillColor(240, 244, 250);
    doc.rect(left, y, contentW, 7, "F");
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text("Position", left + 2, y + 5);
    if (showVor) {
      doc.text(zeitraumVor, right - 80, y + 5, { align: "right" });
      doc.text(zeitraum, right - 30, y + 5, { align: "right" });
      doc.text("Δ %", right - 2, y + 5, { align: "right" });
    } else {
      doc.text(zeitraum, right - 2, y + 5, { align: "right" });
    }
    y += 9;

    for (const g of BWA_STRUCTURE) {
      const groupTotal = g.positions.reduce((s, p) => s + (values[p.key] ?? 0), 0);
      if (groupTotal === 0 && (!showVor || g.positions.reduce((s, p) => s + (valuesVor[p.key] ?? 0), 0) === 0)) continue;
      ensureSpace(8);
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(g.type === "erloes" ? 16 : 110, g.type === "erloes" ? 130 : 60, g.type === "erloes" ? 90 : 60);
      doc.text(`${g.category}`, left + 2, y);
      if (showVor) {
        const vorTotal = g.positions.reduce((s, p) => s + (valuesVor[p.key] ?? 0), 0);
        const pct = vorTotal !== 0 ? ((groupTotal - vorTotal) / Math.abs(vorTotal)) * 100 : null;
        doc.text(`${formatEur(vorTotal)} €`, right - 80, y, { align: "right" });
        doc.text(`${formatEur(groupTotal)} €`, right - 30, y, { align: "right" });
        doc.text(pct !== null ? `${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%` : "—", right - 2, y, { align: "right" });
      } else {
        doc.text(`${formatEur(groupTotal)} €`, right - 2, y, { align: "right" });
      }
      doc.setTextColor(0);
      y += 5;

      doc.setFontSize(8);
      doc.setFont("helvetica", "normal");
      for (const p of g.positions) {
        const v = values[p.key] ?? 0;
        const vVor = valuesVor[p.key] ?? 0;
        if (v === 0 && (!showVor || vVor === 0)) continue;
        ensureSpace(4);
        doc.setTextColor(80);
        const skrSuffix = p.skr03 ? ` (${p.skr03})` : "";
        doc.text(`   ${p.name}${skrSuffix}`, left + 2, y);
        if (showVor) {
          const pct = vVor !== 0 ? ((v - vVor) / Math.abs(vVor)) * 100 : null;
          doc.text(`${formatEur(vVor)} €`, right - 80, y, { align: "right" });
          doc.text(`${formatEur(v)} €`, right - 30, y, { align: "right" });
          doc.text(pct !== null ? `${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%` : "—", right - 2, y, { align: "right" });
        } else {
          doc.text(`${formatEur(v)} €`, right - 2, y, { align: "right" });
        }
        doc.setTextColor(0);
        y += 4;
      }
      y += 2;
    }

    ensureSpace(28);
    doc.setLineWidth(0.4);
    doc.line(left, y, right, y);
    y += 5;

    const summaryRow = (label: string, val: number, valVor: number | null = null, bold = false) => {
      ensureSpace(5);
      doc.setFontSize(10);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.text(label, left + 2, y);
      if (showVor && valVor !== null) {
        doc.text(`${formatEur(valVor)} €`, right - 80, y, { align: "right" });
        doc.text(`${formatEur(val)} €`, right - 30, y, { align: "right" });
        const pct = valVor !== 0 ? ((val - valVor) / Math.abs(valVor)) * 100 : null;
        doc.text(pct !== null ? `${pct >= 0 ? "+" : ""}${pct.toFixed(0)}%` : "—", right - 2, y, { align: "right" });
      } else {
        doc.text(`${formatEur(val)} €`, right - 2, y, { align: "right" });
      }
      y += 5;
    };

    summaryRow("Gesamterlöse", totals.erloese, totalsVor?.erloese ?? null, true);
    summaryRow("./. Materialaufwand", totals.material, totalsVor?.material ?? null);
    summaryRow("= Rohertrag", totals.rohertrag, totalsVor?.rohertrag ?? null, true);
    summaryRow("./. Personalaufwand", totals.personal, totalsVor?.personal ?? null);
    summaryRow("./. sonstige Aufwendungen", totals.aufwand - totals.material - totals.personal - totals.afa - totals.zinsen,
      totalsVor ? totalsVor.aufwand - totalsVor.material - totalsVor.personal - totalsVor.afa - totalsVor.zinsen : null);
    summaryRow("= EBITDA", totals.ebitda, totalsVor?.ebitda ?? null, true);
    summaryRow("./. Abschreibungen (AfA + GWG)", totals.afa, totalsVor?.afa ?? null);
    summaryRow("= EBIT", totals.ebit, totalsVor?.ebit ?? null, true);
    summaryRow("./. Zinsaufwand", totals.zinsen, totalsVor?.zinsen ?? null);
    summaryRow("= Vorsteuerergebnis (EBT)", totals.gewinn, totalsVor?.gewinn ?? null, true);

    // ========== SEITE 4: BILANZ + CASHFLOW + LEVERAGE ==========
    if (bilanzAktiv) {
      newPage();
      h1("Bilanz-Struktur, Cashflow & Leverage");

      h2("Bilanz-Eckwerte");
      const bilanzData = [
        { label: "Eigenkapital", val: bilanz.ek },
        { label: "Fremdkapital langfristig (>1 J.)", val: bilanz.fk_langfr },
        { label: "Fremdkapital kurzfristig (<1 J.)", val: bilanz.fk_kurzfr },
        { label: "Bilanzsumme", val: bilanzsumme, bold: true },
        { label: "davon Cash + Bank", val: bilanz.cash },
        { label: "davon Forderungen", val: bilanz.forderungen },
        { label: "davon Vorräte", val: bilanz.vorraete },
      ];
      bilanzData.forEach((b) => {
        ensureSpace(5);
        doc.setFontSize(10);
        doc.setFont("helvetica", b.bold ? "bold" : "normal");
        doc.text(b.label, left + 2, y);
        doc.text(`${formatEur(b.val)} €`, right - 2, y, { align: "right" });
        y += 5;
      });
      y += 3;

      h2("Verschuldungsanalyse (Leverage 2026)");
      const levRows = [
        { label: "FK langfristig + kurzfristig", val: `${formatEur(bilanz.fk_langfr + bilanz.fk_kurzfr)} €` },
        { label: "./. Cash + Bank", val: `${formatEur(bilanz.cash)} €` },
        { label: "= Net Debt", val: `${formatEur(netDebt)} €`, bold: true },
        { label: "EBITDA (Periode)", val: `${formatEur(totals.ebitda)} €` },
        ...(periodeMonate !== 12 ? [{ label: `EBITDA hochgerechnet (× 12/${periodeMonate})`, val: `${formatEur(kpis.ebitdaAnnualisiert)} €` }] : []),
        { label: "Net Debt / EBITDA", val: kpis.leverage !== null ? `${kpis.leverage.toFixed(2)}x` : "—", bold: true },
        { label: "Banker-Schwelle", val: "<3,0x stark · 3-4,5x ok · >4,5x kritisch" },
      ];
      levRows.forEach((b) => {
        ensureSpace(5);
        doc.setFontSize(10);
        doc.setFont("helvetica", b.bold ? "bold" : "normal");
        doc.text(b.label, left + 2, y);
        doc.text(b.val, right - 2, y, { align: "right" });
        y += 5;
      });
      y += 3;

      h2("Free Cash Flow (FCF) — vereinfacht");
      const fcfRows = [
        { label: periodeMonate !== 12 ? `EBITDA p.a. (hochgerechnet × 12/${periodeMonate})` : "EBITDA", val: `${formatEur(kpis.ebitdaAnnualisiert)} €` },
        { label: "./. Steuern p.a.", val: `${formatEur(erweitert.steuern_pa)} €` },
        { label: "./. CapEx (Investitionen p.a.)", val: `${formatEur(erweitert.capex_pa)} €` },
        { label: "= Free Cash Flow", val: `${formatEur(kpis.fcf)} €`, bold: true },
        { label: "FCF-Marge", val: totals.erloese > 0 ? formatPct(kpis.fcfMarge) : "—" },
        { label: "FCF / Kapitaldienst (FCF-DSCR)", val: kpis.kapitaldienstGesamt > 0 ? `${kpis.fcfDscr.toFixed(2)}x` : "—" },
      ];
      fcfRows.forEach((b) => {
        ensureSpace(5);
        doc.setFontSize(10);
        doc.setFont("helvetica", b.bold ? "bold" : "normal");
        doc.text(b.label, left + 2, y);
        doc.text(b.val, right - 2, y, { align: "right" });
        y += 5;
      });
      y += 3;

      h2("Kapitaldienst-Fähigkeit (DSCR-Analyse)");
      const dscrRows = [
        { label: periodeMonate !== 12 ? `EBITDA p.a. (hochgerechnet × 12/${periodeMonate})` : "EBITDA (operativ)", val: `${formatEur(kpis.ebitdaAnnualisiert)} €` },
        { label: "+ Tilgung p.a.", val: `${formatEur(kapitaldienst.tilgung_pa)} €` },
        { label: "+ Zinsen p.a.", val: `${formatEur(kapitaldienst.zinsen_pa)} €` },
        { label: "= Kapitaldienst gesamt", val: `${formatEur(kpis.kapitaldienstGesamt)} €` },
        { label: "DSCR = EBITDA / Kapitaldienst", val: kpis.kapitaldienstGesamt > 0 ? `${kpis.dscr.toFixed(2)}x` : "—", bold: true },
        { label: "Banker-Schwelle", val: ">1,3x (kommerziell); ~1,2–1,25x (Hausbank-Rating-Faustregel)" },
      ];
      dscrRows.forEach((b) => {
        ensureSpace(5);
        doc.setFontSize(10);
        doc.setFont("helvetica", b.bold ? "bold" : "normal");
        doc.text(b.label, left + 2, y);
        doc.text(b.val, right - 2, y, { align: "right" });
        y += 5;
      });

      y += 4;
      h2("Strukturkennzahlen & Effizienz");
      const strukRows = [
        { label: "EK-Quote", val: `${formatPct(kpis.ekQuote)} (Branche: >${benchmark.ek_stark}% stark)` },
        { label: "Verschuldungsgrad (FK/EK)", val: bilanz.ek > 0 ? `${formatPct(kpis.verschuldungsgrad)}` : "—" },
        { label: "Current Ratio", val: bilanz.fk_kurzfr > 0 ? `${kpis.currentRatio.toFixed(2)}` : "—" },
        { label: "Working Capital", val: bilanzsumme > 0 ? `${formatEur(workingCapital)} €` : "—" },
        { label: "Liquiditätsreserve", val: totals.aufwand > 0 ? `${kpis.liquiditaetsreserve.toFixed(1)} Mon.` : "—" },
        { label: "ROCE (Return on Capital Employed)", val: (bilanz.ek + bilanz.fk_langfr) > 0 ? formatPct(kpis.roce) : "—" },
        { label: "Umsatz pro Mitarbeiter", val: erweitert.mitarbeiter > 0 ? `${formatEur(kpis.umsatzProMa)} €` : "—" },
        { label: "Top-3-Kunden-Anteil", val: erweitert.kundenkonzentration_top3 > 0 ? `${erweitert.kundenkonzentration_top3.toFixed(0)} %` : "—" },
      ];
      strukRows.forEach((b) => {
        ensureSpace(5);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text(b.label, left + 2, y);
        doc.text(b.val, right - 2, y, { align: "right" });
        y += 5;
      });
    }

    // ========== FINAL FOOTER + DISCLAIMER ==========
    ensureSpace(20);
    y += 5;
    doc.setLineWidth(0.2);
    doc.setDrawColor(200);
    doc.line(left, y, right, y);
    doc.setDrawColor(0);
    y += 4;
    doc.setFontSize(7);
    doc.setTextColor(140);
    doc.text(
      "Diese BWA ist eine Management-Auswertung auf Basis der vom Mandanten eingegebenen Werte. " +
      "Keine geprüfte Buchhaltung. Für offizielle Bilanz / Jahresabschluss bitte Steuerberater konsultieren. " +
      "SKR03-Konten als Orientierung. Benchmarks: Banker-Praxis 2026 (Basel IV, KfW, BBB-Mittelstand).",
      left,
      y,
      { maxWidth: contentW },
    );
    doc.setTextColor(0);
    footer();

    doc.save(`bwa-${(companyName || "firma").toLowerCase().replace(/[^a-z0-9]/g, "-")}-${zeitraum.replace(/\s+/g, "-")}-bankfaehig.pdf`);
  };

  const ratingTone: Tone = !bankRating
    ? "neutral"
    : bankRating.color === "emerald"
    ? "success"
    : bankRating.color === "amber"
    ? "warning"
    : "danger";
  const pdfDisabled = totals.erloese === 0 && totals.aufwand === 0;

  return (
    <CockpitShell
      eyebrow="Buchhaltung & Reporting · BWA-Generator"
      title="Bank-feste BWA mit Banker-Kennzahlen-Set 2026"
      subtitle="Management-Summary, Kennzahlen-Dashboard mit Ampeln (EBITDA, EK-Quote, Net Debt/EBITDA, DSCR, FCF, ROCE), branchenadjustierte Benchmarks, Vorjahresvergleich sowie Bilanz- und Cashflow-Analyse. Der Bank-Score erscheint erst bei plausibler Datenlage."
    >
      <ToolLayout
        className="mb-8"
        inputs={
          <>
            {/* Stammdaten */}
            <ToolSection title="Stammdaten" description="Erscheinen auf dem Deckblatt des PDFs." icon={Building2}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field className="sm:col-span-2" label="Firma" htmlFor="bwa-firma">
                  <Input id="bwa-firma" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="z. B. Mustermann GmbH" />
                </Field>
                <Field label="Rechtsform" htmlFor="bwa-rechtsform">
                  <select id="bwa-rechtsform" value={rechtsform} onChange={(e) => setRechtsform(e.target.value)} className={selectCls}>
                    {["Einzelunternehmen", "GbR", "UG (haftungsbeschränkt)", "GmbH", "GmbH & Co. KG", "AG", "Holding"].map((r) => <option key={r}>{r}</option>)}
                  </select>
                </Field>
                <Field label="Zeitraum" htmlFor="bwa-zeitraum">
                  <Input id="bwa-zeitraum" value={zeitraum} onChange={(e) => setZeitraum(e.target.value)} placeholder="z. B. Q1 2026" />
                </Field>
                <Field label="Periodenlänge" hint="DSCR, Net Debt/EBITDA, FCF und ROCE werden auf 12 Monate hochgerechnet." htmlFor="bwa-periode">
                  <select
                    id="bwa-periode"
                    value={periodeManuell ?? "auto"}
                    onChange={(e) => setPeriodeManuell(e.target.value === "auto" ? null : Number(e.target.value))}
                    className={selectCls}
                  >
                    <option value="auto">Automatisch ({periodeMonateAus(zeitraum)} Monat{periodeMonateAus(zeitraum) === 1 ? "" : "e"})</option>
                    <option value="1">1 Monat</option>
                    <option value="3">3 Monate (Quartal)</option>
                    <option value="6">6 Monate (Halbjahr)</option>
                    <option value="12">12 Monate (Jahr)</option>
                  </select>
                </Field>
              </div>
            </ToolSection>

            {/* Management-Summary */}
            <ToolSection
              title="Management-Summary"
              description="Das Anschreiben für die Bank: Banker wollen die Geschichte hinter den Zahlen sehen. Die Felder landen auf Seite 1 des PDFs."
              icon={FileText}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Anlass der BWA" htmlFor="bwa-anlass">
                  <Input id="bwa-anlass" value={summary.anlass} onChange={(e) => setSummary({ ...summary, anlass: e.target.value })} placeholder="z. B. Kreditverlängerung 2026, Wachstumsfinanzierung 500k" />
                </Field>
                <Field label="Branchen-Typ" hint="Steuert die Benchmark-Schwellen der Ampeln." htmlFor="bwa-branchentyp">
                  <select
                    id="bwa-branchentyp"
                    value={summary.branchen_typ}
                    onChange={(e) => setSummary({ ...summary, branchen_typ: e.target.value as BranchenTyp })}
                    className={selectCls}
                  >
                    {(Object.keys(BRANCHEN_BENCHMARKS) as BranchenTyp[]).map((k) => (
                      <option key={k} value={k}>{BRANCHEN_BENCHMARKS[k].label}</option>
                    ))}
                  </select>
                </Field>
                <Field className="sm:col-span-2" label="Branche (Freitext)" htmlFor="bwa-branche">
                  <Input id="bwa-branche" value={summary.branche} onChange={(e) => setSummary({ ...summary, branche: e.target.value })} placeholder="z. B. D2C-Beauty, SaaS B2B, Online-Handel" />
                </Field>
                <Field className="sm:col-span-2" label="Geschäftsmodell" hint="Ein bis zwei Sätze." htmlFor="bwa-gm">
                  <Textarea id="bwa-gm" value={summary.geschaeftsmodell} onChange={(e) => setSummary({ ...summary, geschaeftsmodell: e.target.value })} rows={2} placeholder="z. B. D2C Skincare-Brand mit Razor-Blade-Modell. 60 % Wiederkäufer, AOV 65 €, LTV/CAC 3,2x." />
                </Field>
                <Field className="sm:col-span-2" label="USP oder Wettbewerbsvorteil" htmlFor="bwa-usp">
                  <Textarea id="bwa-usp" value={summary.usp} onChange={(e) => setSummary({ ...summary, usp: e.target.value })} rows={2} placeholder="z. B. Eigene Formulierung mit Naturstoff X, patentgeschützt; Apothekenmarken konkurrieren nicht direkt." />
                </Field>
                <Field className="sm:col-span-2" label="Ausblick für die nächsten 12 Monate" htmlFor="bwa-ausblick">
                  <Textarea id="bwa-ausblick" value={summary.ausblick} onChange={(e) => setSummary({ ...summary, ausblick: e.target.value })} rows={2} placeholder="z. B. Umsatz-Plan +35 % YoY, Skalierung auf AT/CH Q3 2026, EBITDA-Marge soll auf 18 % steigen." />
                </Field>
              </div>
            </ToolSection>

            {/* GuV-Eingabe */}
            <ToolSection
              title="GuV-Positionen"
              description="Nettobeträge für den gewählten Zeitraum."
              icon={Calculator}
              actions={
                <Button
                  type="button"
                  size="sm"
                  variant={vorperiodeAktiv ? "default" : "outline"}
                  aria-pressed={vorperiodeAktiv}
                  onClick={() => setVorperiodeAktiv(!vorperiodeAktiv)}
                >
                  {vorperiodeAktiv ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                  Vorjahresvergleich
                </Button>
              }
              bodyClassName="space-y-3"
            >
              {vorperiodeAktiv && (
                <Field label="Vorperiode" hint="Bezeichnung der Vergleichsperiode, z. B. Q1 2025." htmlFor="bwa-zeitraum-vor" className="max-w-xs">
                  <Input id="bwa-zeitraum-vor" value={zeitraumVor} onChange={(e) => setZeitraumVor(e.target.value)} placeholder="z. B. Q1 2025" />
                </Field>
              )}
              {BWA_STRUCTURE.map((g) => {
                const groupTotal = g.positions.reduce((s, p) => s + (values[p.key] ?? 0), 0);
                const groupTotalVor = g.positions.reduce((s, p) => s + (valuesVor[p.key] ?? 0), 0);
                return (
                  <details
                    key={g.category}
                    className={`group overflow-hidden rounded-xl border bg-card [&_summary::-webkit-details-marker]:hidden ${groupTotal > 0 ? "border-foreground/25" : "border-border"}`}
                    open={groupTotal > 0}
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-secondary/40">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90" aria-hidden="true" />
                        <span className="truncate text-sm font-semibold">{g.category}</span>
                        <ToneBadge className="hidden sm:inline-flex" tone={g.type === "erloes" ? "success" : "neutral"}>{g.type === "erloes" ? "Erlös" : "Aufwand"}</ToneBadge>
                      </span>
                      <span className="shrink-0 text-right">
                        <span className="block text-sm font-semibold tabular">{formatEur(groupTotal)} €</span>
                        {vorperiodeAktiv && groupTotalVor > 0 && <YoyDelta now={groupTotal} prev={groupTotalVor} />}
                      </span>
                    </summary>
                    <div className="space-y-2.5 border-t border-border/70 bg-secondary/20 px-4 py-3">
                      {vorperiodeAktiv && (
                        <div className="hidden grid-cols-4 gap-2 text-xs text-muted-foreground md:grid">
                          <span className="col-span-2">Position</span>
                          <span className="text-right">{zeitraumVor}</span>
                          <span className="text-right">{zeitraum}</span>
                        </div>
                      )}
                      {g.positions.map((p) => (
                        <div key={p.key} className={`grid items-center gap-2 ${vorperiodeAktiv ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"}`}>
                          <label className={`text-sm ${vorperiodeAktiv ? "col-span-2" : "sm:col-span-2"}`}>
                            {p.name}
                            {p.skr03 && <span className="ml-1.5 text-xs text-muted-foreground tabular">SKR03 {p.skr03}</span>}
                          </label>
                          {vorperiodeAktiv && (
                            <NumberField emptyAsZero value={valuesVor[p.key] ?? 0} onChange={(n) => updateVor(p.key, n)} min={0} placeholder={`${zeitraumVor}`} aria-label={`${p.name} ${zeitraumVor}`} className="h-9 bg-secondary/40 text-right text-sm tabular" />
                          )}
                          <NumberField emptyAsZero value={values[p.key] ?? 0} onChange={(n) => update(p.key, n)} min={0} placeholder={zeitraum} aria-label={`${p.name} ${zeitraum}`} className="h-9 text-right text-sm tabular" />
                        </div>
                      ))}
                    </div>
                  </details>
                );
              })}
            </ToolSection>

            {/* Bilanz + Kapitaldienst */}
            <ToolSection
              title="Bilanz und Kapitaldienst"
              description="Für EK-Quote, Net Debt/EBITDA, DSCR, ROCE."
              icon={Landmark}
              actions={<ToggleButton active={bilanzAktiv} onClick={() => setBilanzAktiv(!bilanzAktiv)} />}
              bodyClassName={bilanzAktiv ? undefined : "hidden"}
              className={bilanzAktiv ? undefined : "[&>div:first-child]:border-b-0"}
            >
              {bilanzAktiv && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                    <BilanzInput label="Eigenkapital (€)" val={bilanz.ek} onChange={(v) => setBilanz({ ...bilanz, ek: v })} hint="Gezeichnetes Kapital, Rücklagen, Gewinnvortrag" />
                    <BilanzInput label="FK langfristig (€)" val={bilanz.fk_langfr} onChange={(v) => setBilanz({ ...bilanz, fk_langfr: v })} hint="Kredite über 1 Jahr, Anleihen, sonstige langfristige Verbindlichkeiten" />
                    <BilanzInput label="FK kurzfristig (€)" val={bilanz.fk_kurzfr} onChange={(v) => setBilanz({ ...bilanz, fk_kurzfr: v })} hint="Lieferanten, Lohn, Steuern, Kreditlinien unter 1 Jahr" />
                    <BilanzInput label="Cash und Bank (€)" val={bilanz.cash} onChange={(v) => setBilanz({ ...bilanz, cash: v })} hint="Liquide Mittel" />
                    <BilanzInput label="Forderungen (€)" val={bilanz.forderungen} onChange={(v) => setBilanz({ ...bilanz, forderungen: v })} hint="Offene Kundenrechnungen" />
                    <BilanzInput label="Vorräte (€)" val={bilanz.vorraete} onChange={(v) => setBilanz({ ...bilanz, vorraete: v })} hint="Lager, Roh-, Hilfs- und Betriebsstoffe, FBA-Inventar" />
                  </div>
                  <div className="rounded-xl border border-border bg-secondary/30 p-4">
                    <p className="text-sm font-semibold">Kapitaldienst (für DSCR)</p>
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <BilanzInput label="Tilgung p. a. (€)" val={kapitaldienst.tilgung_pa} onChange={(v) => setKapitaldienst({ ...kapitaldienst, tilgung_pa: v })} hint="Jährliche Tilgungsleistung aller Kredite" />
                      <BilanzInput label="Zinsen p. a. (€)" val={kapitaldienst.zinsen_pa} onChange={(v) => setKapitaldienst({ ...kapitaldienst, zinsen_pa: v })} hint="Jährlicher Zinsaufwand aller Kredite" />
                    </div>
                    <div className="mt-3 divide-y divide-border/70 border-t border-border/70">
                      <ResultRow
                        label="Kapitaldienst gesamt"
                        value={`${formatEur(kpis.kapitaldienstGesamt)} €`}
                      />
                      {kpis.kapitaldienstGesamt > 0 && (
                        <ResultRow label="DSCR" value={`${kpis.dscr.toFixed(2)}x`} tone={AMPEL_TONE[ampel.dscr.status]} strong />
                      )}
                      <ResultRow label="Net Debt" value={`${formatEur(netDebt)} €`} />
                      {kpis.leverage !== null && (
                        <ResultRow label="Net Debt / EBITDA" value={`${kpis.leverage.toFixed(2)}x`} tone={AMPEL_TONE[ampel.leverage.status]} strong />
                      )}
                    </div>
                  </div>
                </div>
              )}
            </ToolSection>

            {/* Erweiterte Angaben */}
            <ToolSection
              title="Steuern, CapEx, Team, Kunden"
              description="Für FCF, ROCE, Produktivität."
              icon={TrendingUp}
              actions={<ToggleButton active={erweitertAktiv} onClick={() => setErweitertAktiv(!erweitertAktiv)} />}
              bodyClassName={erweitertAktiv ? undefined : "hidden"}
              className={erweitertAktiv ? undefined : "[&>div:first-child]:border-b-0"}
            >
              {erweitertAktiv && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <BilanzInput label="Steuern p. a. (€)" val={erweitert.steuern_pa} onChange={(v) => setErweitert({ ...erweitert, steuern_pa: v })} hint="KSt, GewSt, Solidaritätszuschlag" />
                  <BilanzInput label="CapEx p. a. (€)" val={erweitert.capex_pa} onChange={(v) => setErweitert({ ...erweitert, capex_pa: v })} hint="Investitionen in Sachanlagen und immaterielle Werte" />
                  <BilanzInput label="Mitarbeiter (FTE)" val={erweitert.mitarbeiter} onChange={(v) => setErweitert({ ...erweitert, mitarbeiter: v })} hint="Vollzeit-Äquivalente" />
                  <BilanzInput label="Top-3-Kunden (%)" val={erweitert.kundenkonzentration_top3} onChange={(v) => setErweitert({ ...erweitert, kundenkonzentration_top3: v })} hint="Anteil der drei größten Kunden am Umsatz" />
                </div>
              )}
            </ToolSection>
          </>
        }
        result={
          <>
            {bankScore !== null && bankRating ? (
              <ResultPanel
                variant="ink"
                kicker="Bank-Tauglichkeits-Score"
                title={bankRating.label}
                value={
                  <>
                    {bankScore}
                    <span className="ml-1.5 text-2xl font-medium text-primary-foreground/55">/ 100</span>
                  </>
                }
                valueHint={`Benchmark: ${benchmark.label}`}
                actions={
                  <span className="rounded-lg bg-white/10 px-2.5 py-1 text-sm font-semibold tabular">Rating {bankRating.grade}</span>
                }
              >
                <div className="h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${ratingTone === "success" ? "bg-success" : ratingTone === "warning" ? "bg-warning" : "bg-danger"}`}
                    style={{ width: `${bankScore}%` }}
                  />
                </div>
              </ResultPanel>
            ) : (
              <ResultPanel variant="ink" kicker="Bank-Tauglichkeits-Score" title="Noch nicht berechenbar">
                <p className="text-sm leading-relaxed">
                  Damit der Score aussagekräftig ist, braucht es Erlöse und mindestens drei Aufwandskategorien.
                </p>
                {validation.issues.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {validation.issues.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </ResultPanel>
            )}

            <ToolSection title="Kernzahlen" description={zeitraum || undefined} icon={Banknote}>
              <div className="-my-2.5 divide-y divide-border/70">
                <ResultRow label="Gesamterlöse" value={`${formatEur(totals.erloese)} €`} />
                <ResultRow label="Rohertrag" value={`${formatEur(totals.rohertrag)} €`} />
                <ResultRow label="EBITDA" value={`${formatEur(totals.ebitda)} €`} />
                <ResultRow
                  label="Ergebnis vor Steuern"
                  value={`${formatEur(totals.gewinn)} €`}
                  tone={totals.erloese === 0 && totals.aufwand === 0 ? "neutral" : totals.gewinn >= 0 ? "success" : "danger"}
                  strong
                />
              </div>
            </ToolSection>

            {validation.warnings.length > 0 && (
              <Callout tone="warning" title="Plausibilitäts-Hinweise aus Bankensicht">
                <ul className="list-disc space-y-1 pl-4">
                  {validation.warnings.map((w) => <li key={w}>{w}</li>)}
                </ul>
              </Callout>
            )}

            <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <p className="text-base font-semibold">Bank-feste BWA als PDF</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Deckblatt mit Bank-Score, Kennzahlen-Dashboard, GuV mit Vorjahresvergleich, Bilanz, Net Debt/EBITDA, FCF und ROCE.
              </p>
              <Button onClick={downloadPdf} disabled={pdfDisabled} size="lg" className="mt-4 w-full rounded-xl">
                <Download className="h-4 w-4" aria-hidden="true" /> Bank-BWA herunterladen
              </Button>
              {pdfDisabled && <p className="mt-2 text-xs text-muted-foreground">Erfasse zuerst mindestens eine GuV-Position.</p>}
            </div>
          </>
        }
      />

      {/* Bank-Kennzahlen-Dashboard */}
      <ToolSection
        title="Bank-Kennzahlen 2026"
        description={`Ampeln nach Banker-Praxis, Benchmark: ${benchmark.label}`}
        icon={Gauge}
        className="mb-6"
      >
        <StatGrid cols={4}>
          <KpiCard label="EBITDA-Marge" val={totals.erloese > 0 ? formatPct(kpis.ebitdaMarge) : "—"} status={ampel.ebitdaMarge.status} hint={ampel.ebitdaMarge.hint} />
          <KpiCard label="EBIT-Marge" val={totals.erloese > 0 ? formatPct(kpis.ebitMarge) : "—"} status={ampel.ebitMarge.status} hint={ampel.ebitMarge.hint} />
          <KpiCard label="Rohertragsmarge" val={totals.material > 0 ? formatPct(kpis.rohertragsmarge) : "—"} status={ampel.rohertragsmarge.status} hint={ampel.rohertragsmarge.hint} />
          <KpiCard label="EK-Quote" val={bilanzsumme > 0 ? formatPct(kpis.ekQuote) : "—"} status={ampel.ekQuote.status} hint={ampel.ekQuote.hint} />
          <KpiCard label="Net Debt / EBITDA" val={kpis.leverage !== null ? `${kpis.leverage.toFixed(2)}x` : "—"} status={ampel.leverage.status} hint={ampel.leverage.hint} />
          <KpiCard label="DSCR" val={kpis.kapitaldienstGesamt > 0 ? `${kpis.dscr.toFixed(2)}x` : "—"} status={ampel.dscr.status} hint={ampel.dscr.hint} />
          <KpiCard label="FCF-Marge" val={(erweitert.steuern_pa > 0 || erweitert.capex_pa > 0) && totals.erloese > 0 ? formatPct(kpis.fcfMarge) : "—"} status={ampel.fcfMarge.status} hint={ampel.fcfMarge.hint} />
          <KpiCard label="ROCE" val={(bilanz.ek + bilanz.fk_langfr) > 0 ? formatPct(kpis.roce) : "—"} status={ampel.roce.status} hint={ampel.roce.hint} />
          <KpiCard label="Zinsdeckung" val={totals.zinsen > 0 ? `${kpis.zinsdeckung.toFixed(1)}x` : "—"} status={ampel.zinsdeckung.status} hint={ampel.zinsdeckung.hint} />
          <KpiCard label="Current Ratio" val={bilanz.fk_kurzfr > 0 ? kpis.currentRatio.toFixed(2) : "—"} status={ampel.currentRatio.status} hint={ampel.currentRatio.hint} />
          <KpiCard label="Wachstum YoY" val={kpis.umsatzwachstum !== null ? `${kpis.umsatzwachstum >= 0 ? "+" : ""}${formatPct(kpis.umsatzwachstum)}` : "—"} status={ampel.wachstum.status} hint={ampel.wachstum.hint} />
          <KpiCard label="Personal-Quote" val={totals.erloese > 0 ? formatPct(kpis.personalquote) : "—"} status={ampel.personalquote.status} hint={ampel.personalquote.hint} />
        </StatGrid>
      </ToolSection>

      {/* Tipps */}
      <ToolSection title="Banker-Praxis 2026" icon={Lightbulb}>
        <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
          <li>
            <strong className="font-semibold text-foreground">Net Debt / EBITDA</strong> ist seit Basel IV (gilt ab 01/2025) die wichtigste Kennzahl: unter 3x grün, über 4,5x stoppt die Bank fast immer.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Hausbank-Rating:</strong> DSCR um 1,2 bis 1,25 als Faustregel (KfW vergibt über das Hausbankprinzip, ohne fixe Programm-DSCR-Vorgabe), EK-Quote ab 15 % üblich.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Was Banker zuerst prüfen:</strong> Net Debt/EBITDA, EK-Quote, Stabilität des Cashflows (FCF), Personal-Quote, Kunden-Konzentration.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Tipp:</strong> Die Management-Summary auf Seite 1 unterscheidet dich. Schwammige Angaben sind beim Rating-Termin ein schlechtes Signal.
          </li>
          <li>
            <strong className="font-semibold text-foreground">Wann zur Bank?</strong> Monatlich bei laufendem Kredit, quartalsweise bei Anfragen, vor jeder Kreditverlängerung.
          </li>
        </ul>
      </ToolSection>
    </CockpitShell>
  );
};

// ===== Sub-Components =====

const AMPEL_TONE: Record<AmpelStatus, Tone> = {
  gruen: "success",
  gelb: "warning",
  rot: "danger",
  neutral: "neutral",
};

const ToggleButton = ({ active, onClick }: { active: boolean; onClick: () => void }) => (
  <Button type="button" size="sm" variant={active ? "default" : "outline"} aria-pressed={active} onClick={onClick}>
    {active ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
    {active ? "Aktiv" : "Aktivieren"}
  </Button>
);

const YoyDelta = ({ now, prev }: { now: number; prev: number }) => {
  if (prev === 0) return null;
  const pct = ((now - prev) / Math.abs(prev)) * 100;
  const color = pct > 0 ? "text-success" : pct < 0 ? "text-danger" : "text-muted-foreground";
  const Icon = pct > 0 ? ArrowUp : pct < 0 ? ArrowDown : Minus;
  return (
    <span className={`flex items-center justify-end gap-0.5 text-xs tabular ${color}`}>
      <Icon className="h-3 w-3" aria-hidden="true" /> {pct >= 0 ? "+" : ""}{pct.toFixed(0)} % YoY
    </span>
  );
};

const BilanzInput = ({ label, val, onChange, hint }: { label: string; val: number; onChange: (v: number) => void; hint?: string }) => (
  <Field label={label} hint={hint}>
    <NumberField emptyAsZero value={val} onChange={onChange} min={0} placeholder="0" aria-label={label} className="text-right tabular" />
  </Field>
);

const KpiCard = ({ label, val, status, hint }: { label: string; val: string; status: AmpelStatus; hint: string }) => (
  <StatTile
    label={label}
    value={val}
    hint={hint || ampelMeta[status].label}
    tone={AMPEL_TONE[status]}
    emphasis={status !== "neutral"}
  />
);

export default BwaGenerator;
