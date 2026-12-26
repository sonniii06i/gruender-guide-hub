// Relativ, nicht "@/": scripts/generate-sitemap.ts laedt diese Datei per tsx ohne Alias.
import { DISCORD_INVITE_URL } from "../config/links";
import {
  Globe2,
  Calculator,
  Building2,
  Rocket,
  Tag,
  BookOpen,
  Trophy,
  HeartHandshake,
  Sprout,
  type LucideIcon,
} from "@/components/icons/gx";

export type FeatureStatus = "live" | "beta" | "soon" | "planned";

export interface Feature {
  slug: string;
  title: string;
  desc: string;
  status: FeatureStatus;
  route?: string;
  /** Wenn true: route ist eine externe URL → öffnet in neuem Tab. */
  external?: boolean;
}

export interface FeatureCategory {
  slug: string;
  title: string;
  emoji: string;
  icon: LucideIcon;
  tagline: string;
  features: Feature[];
}

const _CATEGORIES_RAW: FeatureCategory[] = [
  {
    slug: "starter",
    title: "Erste Schritte",
    emoji: "🌱",
    icon: Sprout,
    tagline: "Für komplette Anfänger ohne Gewerbe, von 'Idee' bis 'erste Rechnung'",
    // Reihenfolge folgt der Gründer-Journey:
    // Entscheidung → Schwellen-Check → Anmeldung → 90-Tage-Roadmap →
    // StB-Frage → Pricing → erste Rechnung → Netto-Check → Versicherung → Glossar
    features: [
      { slug: "gewerbe-check", title: "Brauche ich ein Gewerbe?", desc: "Decision-Tree für komplette Anfänger: Hobby vs. Freiberufler vs. Gewerbe. Mit Schwellen-Check (Gewinnerzielungsabsicht, §22 EStG, Liebhaberei) und klarer Empfehlung was du JETZT machen musst.", status: "beta", route: "/cockpit/gewerbe-check" },
      { slug: "schwellen-check", title: "Nebenerwerb-Schwellen-Check", desc: "Alle Freibeträge + Freigrenzen 2026 (§22 Sonstige 256€, Übungsleiter 3.300€, Ehrenamt 960€, §23 Crypto 1.000€, KU 25k/100k, Sparerpauschbetrag 1.000€) plus DAC7-Plattform-Meldung ab 30 Verkäufen/2.000€.", status: "beta", route: "/cockpit/schwellen-check" },
      { slug: "gruendungszuschuss", title: "Gründungszuschuss-Check & Antrag", desc: "Bekomme ich den Gründungszuschuss? Ampel-Check aller Voraussetzungen nach §§ 93, 94 SGB III (150 Resttage, 15 Std., Antrag vor Start, 24-Monats-Sperre), Rechner für Phase 1 + 2, Antrags-Reihenfolge mit Online-Antrag, Unterlagen-Checkliste und IHK-Gebühren für die Tragfähigkeitsbescheinigung.", status: "beta", route: "/cockpit/gruendungszuschuss" },
      { slug: "gruendungsunterlagen", title: "Finanzplan-Generator (Gründungszuschuss, Einstiegsgeld, Bank)", desc: "Kapitalbedarf, Finanzierung, Rentabilitätsvorschau über 3 Jahre, Liquiditätsplan über 12 Monate und Lebenshaltungskosten, genau die Zahlen für IHK-Stellungnahme, Arbeitsagentur, Jobcenter und Bank. Tragfähigkeits-Ampel, Mindestumsatz, KfW-Darlehen mit tilgungsfreier Zeit, PDF-Export.", status: "beta", route: "/cockpit/gruendungsunterlagen" },
      { slug: "einstiegsgeld", title: "Einstiegsgeld-Rechner (Grundsicherungsgeld)", desc: "Gründen aus dem Grundsicherungsgeld (früher Bürgergeld): Höchstbetrag nach Einstiegsgeld-Verordnung mit Regelbedarfen 2026, Grundbetrag, Langzeit- und Familienzuschlag, Deckel, bis 24 Monate, plus § 16c-Zuschuss bis 5.000 € für Ausstattung.", status: "beta", route: "/cockpit/einstiegsgeld" },
      { slug: "bafa-beratung", title: "BAFA-Beratungsförderung: Check & Rechner", desc: "Bis 80 % Zuschuss zur Unternehmensberatung (max. 2.800 €), Richtlinie verlängert bis 31.12.2028 mit neuen Regeln ab 01.01.2027. Förderfähigkeits-Ampel nach aktueller Richtlinie, Zuschuss-Rechner nach Region (Ost/West, Leipzig, Lüneburg, Trier) und brutto/netto, Ablauf mit Leitstelle und Informationsgespräch.", status: "beta", route: "/cockpit/bafa-beratung" },
      { slug: "pitch-deck", title: "Pitch-Deck-Generator", desc: "10 Folien im Aufbau, den Jurys und Investoren erwarten (Problem, Lösung, Markt, Produkt, Geschäftsmodell, Traction, Wettbewerb, Team, Ask). Live-Jury-Check gegen Textwüsten, Markt ohne Quelle, Traction ohne Zahl, 16:9-PDF und 60-Sekunden-Elevator-Pitch.", status: "beta", route: "/cockpit/pitch-deck" },
      { slug: "steuerkalender", title: "Steuer- & Fristenkalender", desc: "Alle Abgabe- und Zahlungstermine der nächsten 12 Monate für deine Situation: USt-Voranmeldung (inkl. Neugründer-Regel 2027, Dauerfristverlängerung), ESt-/KSt-/GewSt-Vorauszahlungen, Lohnsteuer, SV-Beiträge, ZM, Jahreserklärungen nach § 149 AO, Offenlegung, verschoben nach § 108 AO, als Kalender mit Erinnerung.", status: "beta", route: "/cockpit/steuerkalender" },
      { slug: "scheinselbststaendigkeit", title: "Scheinselbstständigkeits-Check", desc: "Für Freelancer mit Hauptkunden: Risiko-Ampel nach den DRV-Kriterien (Weisung, Eingliederung, Unternehmerrisiko …) plus Rentenversicherungspflicht nach § 2 Nr. 9 SGB VI mit 5/6-Regel, Minijobber-Grenze 603 €, Beiträgen 2026 und 3-Jahres-Befreiung für Gründer.", status: "beta", route: "/cockpit/scheinselbststaendigkeit" },
      { slug: "gz-phase2", title: "Gründungszuschuss Phase 2: Bericht", desc: "Der Bericht über deine Geschäftstätigkeit, den die Arbeitsagentur für weitere 9 × 300 € sehen will: Aktivitäten, Einnahmen/Ausgaben je Monat, Auftragslage, Ausblick, mit Prüfung (15 Std., Eigenleistungsfähigkeit) und PDF.", status: "beta", route: "/cockpit/gz-phase2" },
      { slug: "bankgespraech", title: "Bankgespräch & KfW-StartGeld", desc: "Kreditrechner ERP-Gründerkredit StartGeld (bis 200.000 €, aktuelle KfW-Maximalzinsen, tilgungsfreie Jahre), Unterlagen-Checkliste der KfW, die 14 typischen Bankfragen zum Vorbereiten und Gesprächsmappe als PDF.", status: "beta", route: "/cockpit/bankgespraech" },
      { slug: "mahnung", title: "Mahnungs-Generator", desc: "Zahlungserinnerung, 1./2. und letzte Mahnung als PDF: Verzugsbeginn nach § 286 BGB (30-Tage-Regel, Verbraucher-Hinweis), Verzugszinsen je Basiszins-Halbjahr (B2B +9, Verbraucher +5 Prozentpunkte), 40-€-Pauschale, Verjährung, Weg zum Mahnbescheid.", status: "beta", route: "/cockpit/mahnung" },
      { slug: "kleinunternehmer-waechter", title: "Kleinunternehmer-Wächter", desc: "Monatsumsätze eintragen und sehen, wie nah du an 25.000 € (Gründungsjahr/Vorjahr) bzw. 100.000 € bist, wann du die Grenze bei gleichem Tempo reißt und ob du nächstes Jahr noch Kleinunternehmer bist, nach § 19 UStG ab 2025.", status: "beta", route: "/cockpit/kleinunternehmer-waechter" },
      { slug: "gewerbeanmeldung-wizard", title: "Gewerbeanmeldung-Wizard", desc: "8-Step-Wizard, der das amtliche GewA1 (Mustervordruck Anlage 1 GewAnzV) mit deinen Daten füllt: Person · Anschrift · Rechtsform · Tätigkeit (Live-Qualitäts-Check) · WZ-2008-Branchenschlüssel · Beginn+§19 · Behörden-Status.", status: "beta", route: "/cockpit/gewerbeanmeldung-wizard" },
      { slug: "erste-schritte-roadmap", title: "Erste-Schritte-Roadmap (90 Tage)", desc: "Personalisierte 30/60/90-Tage-Timeline mit 15-25 Pflicht-/Soll-Aufgaben (FA-Anmeldung, KV-Wahl, Geschäftskonto, USt-ID, IHK, BU, USt-VA, RV-Pflicht-Check, etc). Status-Tracking lokal, MUSS/SOLL/KANN-Filter.", status: "beta", route: "/cockpit/erste-schritte-roadmap" },
      { slug: "fse-wizard", title: "FsE Erklär-Begleiter (Fragebogen steuerliche Erfassung)", desc: "1:1 Walkthrough aller 24 Teilseiten des ELSTER-FsE für Einzelunternehmen (Stand 2026), nummeriert in ELSTER-Reihenfolge mit Erklärung was zu beantworten ist. Für die 4 binding-critical Entscheidungen (KU §19, EÜR/Bilanz, Soll/Ist, USt-IdNr) interaktive Empfehlungs-Widgets. Du füllst direkt in ELSTER aus, diese Seite liest parallel.", status: "beta", route: "/cockpit/fse-wizard" },
      { slug: "fse-kapitalgesellschaft", title: "FsE Kapitalgesellschaft (GmbH/UG/AG/eG)", desc: "Walkthrough aller 23 Teilseiten des echten ELSTER-FsE für Kapitalgesellschaften (Stand 2026), in ELSTER-Reihenfolge mit Zeilennummern: Stammkapital, Anteilseigner, Sach-/Bargründung, Organschaft, Soll-/Istversteuerung, USt-IdNr, OSS. Du füllst in ELSTER aus, diese Seite erklärt parallel.", status: "beta", route: "/cockpit/fse-kapitalgesellschaft" },
      { slug: "fse-personengesellschaft", title: "FsE Personengesellschaft (GbR/OHG/KG)", desc: "Walkthrough aller 22 Teilseiten des echten ELSTER-FsE für Personengesellschaften (Stand 2026), in ELSTER-Reihenfolge mit Zeilennummern: Vertretung, Beteiligte + Gewinnanteile (gesonderte+einheitliche Feststellung), Gewinnermittlung, USt/KU §19, USt-IdNr, OSS. Du füllst in ELSTER aus, diese Seite erklärt parallel.", status: "beta", route: "/cockpit/fse-personengesellschaft" },
      { slug: "stb-cost-benefit", title: "Steuerberater Cost-Benefit-Check", desc: "Brauche ich überhaupt einen StB? 3-Szenarien-Vergleich (Voll-StB / DIY-lexoffice / Hybrid) mit StBVV-Mittelgebühren + Opportunitätskosten Eigenzeit. Empfehlung welche Option für deinen Umsatz/Gewinn am günstigsten ist.", status: "beta", route: "/cockpit/stb-cost-benefit" },
      { slug: "buchhaltungssoftware-guide", title: "Buchhaltungssoftware-Guide", desc: "Lexware Office vs sevDesk vs ELSTER-direkt: Funktions-Vergleich, Kosten-Richtwerte 2026 und welches Tool zu dir passt (Solo / E-Commerce / Kleinunternehmer), plus Schritt-für-Schritt wie du buchst und per ELSTER abgibst.", status: "beta", route: "/cockpit/buchhaltungssoftware-guide" },
      { slug: "ust-voranmeldung", title: "USt-Voranmeldung-Walkthrough", desc: "Schritt für Schritt durch den echten ELSTER-Vordruck USt 1 A (Stand 2026): alle relevanten Kennzahlen erklärt, Abgabe-Fristen, plus Dauerfristverlängerung + Sondervorauszahlung 1/11 (USt 1 H) mit Rechner.", status: "beta", route: "/cockpit/ust-voranmeldung" },
      { slug: "anlage-euer", title: "Anlage EÜR Walkthrough", desc: "Jahres-Gewinnermittlung Zeile für Zeile: echter ELSTER-Vordruck Anlage EÜR (§ 4 Abs. 3 EStG, Vordruckmuster 2025) mit den Zeilen für Solo & E-Commerce, Brutto-Methode erklärt + Mini-Gewinnrechner.", status: "beta", route: "/cockpit/anlage-euer" },
      { slug: "stundensatz-rechner", title: "Stundensatz-Rechner Anfänger", desc: "Rückwärts-Rechnung: Wunsch-Netto + Lebenshaltung + KV + Rücklage → nötiger Brutto → ÷ Billable-Stunden (70 %) = realistischer Stundensatz. Fixt den Anfänger-Fehler 'ich nehme 30 €/h wie meine Vollzeitstelle'.", status: "beta", route: "/cockpit/stundensatz-rechner" },
      { slug: "rechnungs-generator", title: "Rechnungs-Generator (PDF)", desc: "Erste richtige Rechnung schreiben: §14 UStG-konform mit 4 USt-Modi (Standard 19/7 % · §19 KU · §13b RC · §6a IGL). Live-Pflichtangaben-Check (10 Felder) + PDF-Download. Firmen-Profil + Logo werden gespeichert.", status: "beta", route: "/cockpit/rechnungs-generator" },
      { slug: "brutto-netto-solo", title: "Brutto-Netto Solo-Selbstständig", desc: "Was bleibt am Ende übrig? Umsatz → BA → Gewinn → ESt-Progression + SolZ + ggf. GewSt + KV/PV freiwillig (Mindest 260€) → Netto. Mit Step-by-Step-Erklärung + Fair-Vergleich gegen 'gleiches AG-Total als Angestellter'.", status: "beta", route: "/cockpit/brutto-netto-solo" },
      { slug: "versicherungs-basis-check", title: "Versicherungs-Basis-Check Solo", desc: "Welche Versicherungen brauchst du WIRKLICH? 7-Frage-Setup → 11 Versicherungs-Typen sortiert nach PFLICHT/DRINGEND/SINNVOLL/OPTIONAL. Mit Schadenbeispielen, Beitrags-Schätzung und Worauf-Achten-Liste. Neutral, kein Verkauf.", status: "beta", route: "/cockpit/versicherungs-basis-check" },
      { slug: "steuer-abc", title: "Steuer-ABC Glossar", desc: "60+ deutsche Steuer-Begriffe einfach erklärt, von ESt, EÜR, Anlage S bis Reverse Charge §13b, Holding, KSK. Suchbar, 10 Kategorien, mit §-Verweisen + Cross-Links zum passenden Tool. Nachschlagewerk fürs ganze Jahr.", status: "beta", route: "/cockpit/steuer-abc" },
    ],
  },
  {
    slug: "international",
    title: "Internationale Setups",
    emoji: "🌍",
    icon: Globe2,
    tagline: "US-LLC, HK-Limited, Banking & Substance",
    features: [
      { slug: "us-llc-wizard", title: "US-LLC Setup-Wizard", desc: "10-Step-Wizard: Bundesstaat → Name → Agent → EIN → BOI-Status → W-8BEN-E → Bank. Inkl. Form 5472 $25k-Falle + Cost-Calculator.", status: "beta", route: "/cockpit/us-llc-wizard" },
      { slug: "hk-limited-wizard", title: "HK-Limited Setup-Wizard", desc: "11-Step-Wizard: Director → Name → CompSec → NNC1+BR → SCR → Profits Tax + FSIE → Bank. Two-Tier 8,25%/16,5%.", status: "beta", route: "/cockpit/hk-limited-wizard" },
      { slug: "us-tax-helper", title: "US-Tax-Helper (welche Abgaben?)", desc: "Setup wählen (SMLLC/Partnership/C-Corp/US-Person) → alle Pflicht-Filings IRS + State: Form 5472, 1120, 1065, 1040-NR, W-8BEN-E mit Fristen, $25k-Falle, BOI-Entwarnung 2025 + Formular-Downloads + PDF-Checkliste.", status: "beta", route: "/cockpit/us-tax-helper" },
      { slug: "hk-tax-helper", title: "HK-Tax-Helper (welche Abgaben?)", desc: "Setup wählen (Ltd./Sole/Partnership) → alle IRD-Filings: Profits Tax Return (BIR51/52/54), Employer's Return, Audit-Pflicht, BR-Renewal, NAR1. Fristen per N/D/M-Code + Formular-Quellen + PDF-Checkliste.", status: "beta", route: "/cockpit/hk-tax-helper" },
      { slug: "us-hk-banking", title: "US + HK Banking + Closure-Risk-Vergleich", desc: "9 Anbieter: Wise Personal/Business, Mercury, Relay, Brex, Statrys, Airwallex, Currenxie, HSBC HK. Closure-Risk-Score + Trustpilot + 12 Survival-Tipps.", status: "beta", route: "/cockpit/intl-banking" },
      { slug: "sales-tax-nexus", title: "Sales-Tax-Nexus-Check", desc: "46 US-Staaten + DC mit Wayfair-Schwellen 2026. FBA-Logik, Foreign-Seller-Block (4 Staaten ohne SSN), Marketplace-Facilitator + SSTRS-Workaround.", status: "beta", route: "/cockpit/sales-tax-nexus" },
      { slug: "substance-checker", title: "Substance-Requirements-Checker", desc: "Mailbox-Risiko-Score (0-100) für §50d EStG + §AStG + §10 AO (ATAD III withdrawn Jun 2025). 12 EU-/CH-Länder. GF-Wohnsitz, lokale MA, Büro, Aktivität, Umsatz, PPT-Grund.", status: "beta", route: "/cockpit/substance-checker" },
      { slug: "dba-cfc", title: "DBA-CFC-Rechner", desc: "§AStG Hinzurechnungsbesteuerung + DBA-Quellensteuer-Reduktion + Mutter-Tochter-RL für 14 Länder. Step-by-Step Berechnung Ausland → DE.", status: "beta", route: "/cockpit/dba-cfc" },
      { slug: "us-kreditkarten", title: "US-Kreditkarten + Miles-Strategien", desc: "22 Karten + 15 Miles-Sweet-Spots + DE→US Amex-MR-Transfer-Strategie (~17% FX-Bonus) + Velocity-Strategie (€8-12k SUB/Jahr).", status: "beta", route: "/cockpit/us-kreditkarten" },
      { slug: "ust-rechner", title: "Umsatzsteuer-Rechner: netto und brutto", desc: "Netto und brutto kostenlos umrechnen. Im Abo dazu: Kleinunternehmer §19 (Reform 2025), Reverse-Charge §13b, OSS B2C-EU, IGL §6a mit Voraussetzungen.", status: "beta", route: "/cockpit/ust-rechner" },
      { slug: "abschreibung", title: "Abschreibungs-Rechner + Steuer-Ersparnis", desc: "Asset-Cart-Rechner für 18 Asset-Types (Sofortabschreibung Computer, GWG, Sammelposten, Lineare AfA). Steuer-Ersparnis GmbH vs ESt + Liquiditäts-Effekt.", status: "beta", route: "/cockpit/abschreibung" },
    ],
  },
  {
    slug: "steuer",
    title: "DE-Steuer-Dashboard",
    emoji: "💰",
    icon: Calculator,
    tagline: "Fristen, IAB, Crypto, Pre-Year-End",
    features: [
      { slug: "frist-kalender", title: "Frist-Kalender", desc: "USt-VA, ESt, KSt, GewSt, personalisiert nach Rechtsform.", status: "beta", route: "/cockpit/steuer" },
      { slug: "amazon-buchungen", title: "Amazon-Buchungstexte", desc: "AMA-SG-DE, AMA-BG-IT, AUSZ-DE, MZNFS, FBAFees & 130+ Codes, Live-Lookup mit SKR03/04-Konto und USt-Behandlung.", status: "beta", route: "/cockpit/amazon-buchungen" },
      { slug: "pre-year-end", title: "Pre-Year-End-Check", desc: "7 Hebel ab November mit Live-Steuer-Berechnung: IAB · Investitionen vorziehen · Boni/Tantiemen · Pensionszusage · Verlustverrechnung · OSS-Deadlines · Spendenabzug. Ankreuz-Mode + Ersparnis-Summe.", status: "beta", route: "/cockpit/pre-year-end" },
      { slug: "iab-rechner", title: "IAB-Rechner", desc: "§7g EStG Investitionsabzugsbetrag bis 200.000 € · Voraussetzungs-Check (Gewinn <200k Einzel / Bilanzsumme <235k GmbH) · 3-Jahres-Auflösung-Plan · Live-Steuerersparnis · Hinzurechnungs-Berechnung bei Investition.", status: "beta", route: "/cockpit/iab-rechner" },
      { slug: "kfz-optimizer", title: "Kfz-Versteuerung-Optimizer", desc: "1%-Regel vs. Fahrtenbuch live durchgerechnet · E-Auto/Hybrid-Bonus (0,25 %/0,5 %) · Pendlerpauschale-Anrechnung · Side-by-Side mit Empfehlung.", status: "beta", route: "/cockpit/kfz-optimizer" },
      { slug: "reisekosten", title: "Reisekosten + Bewirtung-Logger", desc: "Reisen mit DE/Ausland-Verpflegungspauschalen 2026 (28 € ganzer / 14 € halber Tag) · 35+ Länder · Kfz 0,30 €/km · Bewirtung 70 % BA mit voller Vorsteuer.", status: "beta", route: "/cockpit/reisekosten-logger" },
      { slug: "salary-vs-dividende", title: "Salary-vs-Dividende-Optimizer", desc: "GF-Gehalt vs. Ausschüttung mit echter Steuer-Berechnung 2026 (KSt 15% + GewSt + SolZ vs. Abgeltung 25% / TEV 60%) · 5 Gehalts-Szenarien · SV-Pflicht-Toggle für beherrschende GF.", status: "beta", route: "/cockpit/salary-dividende" },
      { slug: "crypto-steuer", title: "Crypto-Steuer-Modul", desc: "FIFO-Berechnung Veräußerungsgewinne pro Trade · 1-Jahres-Haltefrist auto-erkannt · Freigrenze 1.000 € (§23 EStG) · CSV-Export für StB.", status: "beta", route: "/cockpit/crypto-steuer" },
      { slug: "pension", title: "Rürup / bAV / Riester-Optimizer", desc: "4-Vehikel-Vergleich (ETF · Rürup 30.826 € · bAV 8 % BBG = 8.112 € · Riester) mit NPV-Diskontierung, bAV-KV-Freibetrag 197,75 €/Mon und Riester-Reform-Hinweis ab 2027.", status: "beta", route: "/cockpit/pension-optimizer" },
      { slug: "kv-optimizer", title: "Krankenkassen-Spar-Optimizer", desc: "GKV-Zusatzbeitrag-Vergleich 2026 (BKK firmus 2,18 % - DAK 4,39 %), Spar-Potenzial pro Jahr · PKV-Hebel (§204 VVG Tarifwechsel 15-30 %, Selbstbehalt, BRE) · Wechsel-Check GKV ↔ PKV mit JAEG 77.400 €.", status: "beta", route: "/cockpit/kv-optimizer" },
      { slug: "quartal-schaetzung", title: "Quartals-Steuerschätzung", desc: "ESt + KSt + GewSt + SolZ Vorauszahlungen für Q1-Q4 mit echten Termine 10.3 / 10.6 / 10.9 / 10.12 · Soll-Ist-Abgleich gegen bisherige Vorauszahlung · Adjustment-Empfehlung Anpassungs-Antrag · Cashflow-Plan + Rücklage 30 %.", status: "beta", route: "/cockpit/quartals-steuer" },
    ],
  },
  {
    slug: "rechtsform",
    title: "Rechtsform & Struktur",
    emoji: "🏗️",
    icon: Building2,
    tagline: "Holding, IP-Box, Stiftung, Familien-Pool",
    features: [
      { slug: "rechtsform-wizard", title: "Rechtsform-Wizard", desc: "Einzelunternehmer → UG → GmbH → Holding.", status: "beta", route: "/wizard/rechtsform" },
      { slug: "holding-designer", title: "Holding-Konstrukt-Designer", desc: "8 echte Holding-Strukturen (2-Stufen, Familien-Pool, Stiftung, Multi-Brand, VC-Doppel, GmbH&Co.KG, IP-Holding, VV-Holding) mit Steuer-Effekt, Sperrfristen, Real-Beispielen + Empfehlung-Wizard.", status: "beta", route: "/cockpit/holding-designer" },
      { slug: "mehrstufig", title: "Mehrstufige Konstrukte", desc: "Stiftung, Familien-Pool, KG-Strukturen.", status: "soon" },
      { slug: "ip-box", title: "IP-Box-Vergleich", desc: "9 EU-/CH-Patent-Boxes (CY 2,5% bis NL 9%) mit Live-Steuer-Berechnung, BEPS-Nexus, AStG-Risiko, Min-Royalties.", status: "beta", route: "/cockpit/ip-box" },
      { slug: "eu-alternativen", title: "EU-/CH-Alternativen", desc: "13 Länder (EE 0% thesauriert, CH 11,9% Zug, AT FlexCo, IE, LU, CY, PL, CZ, LT, MT, BG) + 5 Multi-Jurisdiktion-Konstrukte.", status: "beta", route: "/cockpit/eu-alternativen" },
      { slug: "entscheidungs-engine", title: "Entscheidungs-Engine", desc: "9-Fragen-Wizard quer über alle Strukturen (Einzel · UG · GmbH · Holding · Multi-Brand · Familien-Pool · Stiftung · VC-Doppel · IP · EU-Alt · US-LLC) → Top-3-Empfehlungen mit Begründung.", status: "beta", route: "/cockpit/entscheidungs-engine" },
      { slug: "auszahlung-optimizer", title: "Gewinn-Auszahlungs-Optimizer", desc: "7 Auszahlungs-Wege im Vergleich (GF-Gehalt · Standard-Dividende · TEV · Holding · Mix · Pension · Tantieme) mit konkreter Steuer-Berechnung pro Variante.", status: "beta", route: "/cockpit/auszahlung-optimizer" },
    ],
  },
  {
    slug: "launch",
    title: "Launch-Phase Compliance",
    emoji: "🚀",
    icon: Rocket,
    tagline: "Brand-Gründung, CPNP, WEEE, LUCID, EXIST",
    features: [
      { slug: "ecom-roadmap", title: "ECom-Brand-Roadmap", desc: "8 Kategorien (Beauty, Supplement, Electronics, Toys, Apparel, Food, Pet, Hardware) mit DE/EU/US-Compliance-Stack 2026 + Stolperfallen.", status: "beta", route: "/cockpit/ecom-roadmap" },
      { slug: "lucid-wizard", title: "Verpackungslizenz-Rechner (LUCID)", desc: "5-Step-Wizard mit Kosten-Rechner: Material-Mengen rein → Lizenz-Kostenrange + Anbieter-Empfehlung aus 10 dualen Systemen. Tarife 2026. Kein Verzeichnis.", status: "beta", route: "/cockpit/lucid-wizard" },
      { slug: "ce-rohs", title: "CE/RoHS-Konformitätserklärung", desc: "PDF-Generator für 8 Produkt-Kategorien (Elektronik, Spielzeug, Maschine, Medizinprodukt, Kosmetik, PSA, Funk, Wearable) mit GPSR + Battery-Reg.", status: "beta", route: "/cockpit/ce-generator" },
      { slug: "weee-check", title: "WEEE / EAR-Register-Check", desc: "Marke eingeben → Live-Abfrage des offiziellen EAR-Verzeichnisses (stiftung ear): WEEE-Reg.-Nr., Hersteller/Bevollmächtigter, Kategorie + Geräteart, aktiv/ausgetreten. Offizielle Schnittstelle, kein Scraping.", status: "beta", route: "/cockpit/weee-check" },
      { slug: "labor-vergleich", title: "Labor-Anbieter-Vergleich", desc: "44 etablierte Labore DE/EU (ISO 17025) für 14 Kategorien, Kosmetik, Food, Electronics, Spielzeug, Textil, MDR, PSA. 8 Use-Case-Stacks mit Kosten-Ballparks.", status: "beta", route: "/cockpit/labor-vergleich" },
      { slug: "visa-helper", title: "Visa-Helper international (beide Richtungen)", desc: "🇩🇪 NACH Deutschland: 6 Aufenthaltstitel mit Profil-Score. 🌍 AUS Deutschland raus: 27 Visa weltweit + §6 AStG Wegzugs-Block + AVOID-Liste.", status: "beta", route: "/cockpit/visa-helper" },
      { slug: "foerderung-db", title: "Förderung-Datenbank international", desc: "40+ Programme in 12 Ländern: KfW/EXIST, EIC, BPI, WBSO, YC/Techstars, SEIS/EIS, Innosuisse, Antler. Filter nach Land/Typ/Phase + Watchouts.", status: "beta", route: "/cockpit/foerderung" },
      { slug: "app-umsatz-rechner", title: "App-Store-Umsatz-Rechner", desc: "Von 9,99 € Store-Preis zu ~7,14 € Erlös: USt + Store-Cut (15/30 %) raus, dann MRR, Abo-LTV mit Churn und Break-even gegen deine Entwicklungskosten. Companion zum App-Launch-Guide.", status: "beta", route: "/cockpit/app-umsatz-rechner" },
    ],
  },
  {
    slug: "marken",
    title: "Marken & Domain",
    emoji: "🛠️",
    icon: Tag,
    tagline: "DPMA, EUIPO, USPTO, Domain, Social-Handles",
    features: [
      { slug: "brand-check", title: "Marken + Domain + Social + App-Store Live-Check", desc: "DPMA + EUIPO via TMView · 8 TLDs (.de/.com/.net/.io/.shop/.co/.app/.store) · 5 Social-Handles (IG/TikTok/YouTube/X/GitHub) · Apple App Store via iTunes Search API, in einem Klick.", status: "beta", route: "/cockpit/check" },
      { slug: "dpma-wizard", title: "DPMA-Anmeldungs-Wizard", desc: "Schritt-für-Schritt mit Branchen-basierter Nizza-Klassen-Empfehlung + Live-Kostenrechner + Direkt-Link zur offiziellen Anmeldung.", status: "beta", route: "/cockpit/marken-wizard" },
      { slug: "marken-monitor", title: "Markenüberwachung", desc: "Watchlist deiner Marken · manueller Recheck-Button · Diff-Alert bei neuen Anmeldungen seit letzter Prüfung.", status: "beta", route: "/cockpit/marken-monitor" },
    ],
  },
  {
    slug: "buchhaltung",
    title: "Buchhaltung & Reporting",
    emoji: "📊",
    icon: BookOpen,
    tagline: "Amazon, Stripe, Shopify, DATEV-Export",
    features: [
      { slug: "amazon-erstattungen", title: "Amazon Erstattungen & Seller-Automation", desc: "Hol dir verlorene FBA-Ware, Wareneingangs-Differenzen & unterbezahlte Erstattungen automatisch als fertige Amazon-Cases mit KI-Antworten zurück. Gewinn & Bestand wie in Sellerboard.", status: "live", route: "/cockpit/amazon-erstattungen" },
      { slug: "amazon-parser", title: "Amazon-Settlement-Parser", desc: "Amazon-Settlement-CSV → automatisch aufgesplittet pro Fee-Typ + SKR03/04-Mapping über die 130+ Amazon-Buchungs-Codes. CSV-Export für StB.", status: "beta", route: "/cockpit/settlement-parser?mode=amazon" },
      { slug: "datev-mapping", title: "DATEV / Lexoffice Auto-Mapper", desc: "Bank-CSV einfügen → 30+ Auto-Regeln (Amazon, Stripe IE, PayPal LU, Klarna SE, Shopify, AWS, Meta/TikTok/Google Ads, OpenAI vs Anthropic, DHL, StB) mit RC §13b automatisch. Lexoffice + DATEV-Export.", status: "beta", route: "/cockpit/datev-mapper" },
      { slug: "amazon-ust", title: "Amazon-USt EU vs US Lookup", desc: "6 Konstellationen (DE-Verkauf, DE-Provisionen seit Aug 2024 mit 19% VSt, IT/FR/ES/NL §13b RC, EU-FBA-Lager + OSS, US Marketplace-Facilitator, UK Brexit) mit Konten + Steuerschlüsseln + Pflicht-Registrierungen.", status: "beta", route: "/cockpit/amazon-ust" },
      { slug: "stripe-parser", title: "Stripe-Payout-Parser", desc: "Stripe-Payout-CSV → Verkäufe / Fees / Refunds / Chargebacks / Trinkgelder / Auszahlungen aufgesplittet + SKR03/04. CSV-Export.", status: "beta", route: "/cockpit/settlement-parser?mode=stripe" },
      { slug: "marge-tracker", title: "Multi-Channel-Marge-Tracker", desc: "7 Channels (Shopify · Amazon FBA/FBM · eBay · Kaufland · Otto · Etsy) mit kanal-spezifischen Provisions + Payment-Fees + Werbung + Retouren-Quote · Marge & ROAS pro SKU & Kanal.", status: "beta", route: "/cockpit/marge-tracker" },
      { slug: "shop-profit-rechner", title: "Shop-Profit-Rechner (eigener Shop)", desc: "EK brutto rein, VK brutto rein, Vorsteuer und USt werden herausgerechnet, dann Versand, PayPal-Gebühren (2,49 % + 0,35 €, ohne Vorsteuer) und Klickkosten je Bestellung gegengerechnet. Mit Break-even: wie viele Klicks eine Bestellung trägt und welche Conversion-Rate sie braucht.", status: "beta", route: "/cockpit/shop-profit-rechner" },
      { slug: "bwa", title: "BWA-Generator (Bank-tauglich)", desc: "Bank-feste BWA 2026: Net Debt/EBITDA, DSCR, FCF, ROCE, branchen-adjustierte Benchmarks (Basel IV / KfW). Score nur bei plausibler Datenlage, mit YoY + Bilanz + Cashflow.", status: "beta", route: "/cockpit/bwa-generator" },
      { slug: "runway-rechner", title: "Runway- & Burn-Rate-Rechner", desc: "Wie lange reicht dein Geld? Cash + Kosten + Umsatz-Wachstum → simulierter Runway, Cash-Tiefpunkt und Paul Grahams \"Default Alive or Default Dead?\", mit Handlungs-Stufen je Runway-Länge.", status: "beta", route: "/cockpit/runway-rechner" },
      { slug: "datev-export", title: "StB-Hand-off Übergabe-Bundle", desc: "30+ Pflicht-Posten in 5 Gruppen (Buchführung, Steuer-Tools, International, Personal, Sonstiges) · Manifest-PDF mit Mandantendaten + Periode + Anhängen · Email-Helper mit fertigem Body.", status: "beta", route: "/cockpit/stb-handoff" },
      { slug: "geschaeftskreditkarten", title: "Geschäftskreditkarten-Vergleich", desc: "12 Karten/Spend-Cards (Amex, Qonto, Pleo, Moss, Revolut, Vivid, Wise, Finom …) gefiltert nach Gründer-Typ: SCHUFA-frei, Solo ab Tag 1, native DATEV, 0 €-Einstieg.", status: "beta", route: "/cockpit/geschaeftskreditkarten" },
    ],
  },
  {
    slug: "anbieter",
    title: "Anbieter-Vergleichs-Engine",
    emoji: "🏆",
    icon: Trophy,
    tagline: "Versand, Banking, Buchhaltung, 3PL, LUCID …",
    features: [
      { slug: "vergleich-versand-de", title: "Versand DACH", desc: "DHL, DPD, GLS, Hermes, UPS.", status: "beta", route: "/anbieter?cat=Versand+DACH" },
      { slug: "vergleich-versand-int", title: "Versand International", desc: "Sendcloud, Easyship, ShipBob.", status: "beta", route: "/anbieter?cat=Versand+DACH" },
      { slug: "vergleich-buchhaltung", title: "Buchhaltung", desc: "Lexoffice, sevDesk, DATEV, Candis.", status: "beta", route: "/anbieter?cat=Buchhaltung" },
      { slug: "vergleich-banking-de", title: "Banking DE", desc: "Holvi, Qonto, Finom, Vivid.", status: "beta", route: "/anbieter?cat=Banking+DE" },
      { slug: "vergleich-banking-us", title: "Banking US", desc: "Mercury, Wise, Relay, Brex.", status: "beta", route: "/anbieter?cat=Banking+US" },
      { slug: "vergleich-3pl", title: "3PL / Fulfillment", desc: "Byrd, ShipBob, Warehousing1.", status: "beta", route: "/anbieter?cat=3PL" },
      { slug: "vergleich-lucid", title: "LUCID / Verpackung", desc: "Lizenzero, Reclay, BellandVision.", status: "beta", route: "/anbieter?cat=LUCID" },
      { slug: "vergleich-shop", title: "Shop-Systeme", desc: "Shopify, Shopware, Woo, Headless.", status: "beta", route: "/anbieter?cat=Shop-System" },
      { slug: "vergleich-email", title: "Pixel / Email", desc: "Klaviyo, Brevo, ActiveCampaign.", status: "beta", route: "/anbieter?cat=Email" },
      { slug: "vergleich-tracking", title: "Tracking", desc: "Hyros, Triple Whale, Wicked Reports.", status: "beta", route: "/anbieter?cat=Tracking" },
      { slug: "stb-marketplace", title: "StB-Auswahl-Wizard", desc: "5 Spezialisierungen (E-Com / Crypto / Holding / International / Standard) mit Pflicht-Knowledge + Bonus-Knowledge + Honorar-Range + Erst-Termin-Frage-Katalog + Red-Flags. Kein Marketplace, sondern Operator-Knowledge.", status: "beta", route: "/cockpit/stb-finder" },
    ],
  },
  {
    slug: "premium",
    title: "Premium-Add-ons",
    emoji: "🤝",
    icon: HeartHandshake,
    tagline: "STB-Hand-off, Community, 1:1-Bookings",
    features: [
      { slug: "stb-handoff", title: "Steuerberater-Hand-off (3-Angebote-Modell)", desc: "3-Step-Wizard mit 10 Gründer-Gruppen (Solo, GmbH, E-Com, Holding, International, Crypto, SaaS, Lohn, F&E, Stiftung), jede mit eigenen Pflichtfeldern + Trick-Fragen. Briefing-PDF + Email an Top-3-Kanzleien (§9 StBerG-konform).", status: "beta", route: "/cockpit/stb-match" },
      { slug: "community", title: "Founder-Discord-Community", desc: "Geprüfte Gründer-Community auf Discord, Austausch, Fragen, Off-Topic, Live-Channels für Steuern, Holding, US-LLC, Marketing.", status: "live", route: DISCORD_INVITE_URL, external: true },
      { slug: "webinare", title: "Live-Webinare", desc: "HK-Setup, Holding, Exit, komplexe Themen.", status: "planned" },
      { slug: "experten-bookings", title: "1:1-Berater-Termin buchen", desc: "Buche einen 30-min-Call: Rechtsform, Holding, US-LLC, Steuer-Setup, ECom-Brand-Strategie. Direkt im Kalender Slot wählen.", status: "beta", route: "/booking" },
      { slug: "coop-deals", title: "Exklusive Coop-Deals", desc: "Verhandelte Sonderkonditionen bei allen Anbietern.", status: "soon" },
    ],
  },
];

// Reihenfolge nach Relevanz für die breite Masse der (DE-)Gründer.
const ORDER = ["starter", "rechtsform", "steuer", "buchhaltung", "marken", "anbieter", "launch", "international", "premium"];
export const CATEGORIES: FeatureCategory[] = ORDER
  .map((slug) => _CATEGORIES_RAW.find((c) => c.slug === slug)!)
  .filter(Boolean);

// Nutzbare Tools einer Kategorie (gleiche Zählweise wie TOOL_COUNT: nur live/beta, interne Route) —
// "Bald"/"Geplant" und externe Links zählen nicht als Tool.
export const categoryToolCount = (slug: string): number =>
  LANDING_TOOLS.filter((t) => t.categorySlug === slug).length;

export const STATUS_LABEL: Record<FeatureStatus, string> = {
  live: "Live",
  beta: "Beta",
  soon: "Bald",
  planned: "Geplant",
};

// ---- SEO-Marketing-Landings (öffentlich, /tools/:slug) ----
// Ein Tool ist landing-fähig, wenn es nutzbar ist (live/beta) und eine INTERNE
// App-Route hat (kein externer Link wie Discord, kein "soon"/"planned").
export interface ToolLandingEntry extends Feature {
  categorySlug: string;
  categoryTitle: string;
  categoryTagline: string;
}

export const LANDING_TOOLS: ToolLandingEntry[] = (() => {
  const out: ToolLandingEntry[] = [];
  const seen = new Set<string>();
  for (const cat of CATEGORIES) {
    for (const f of cat.features) {
      const usable = (f.status === "live" || f.status === "beta") && !!f.route && !f.external && f.route.startsWith("/");
      if (!usable || seen.has(f.slug)) continue;
      seen.add(f.slug);
      out.push({ ...f, categorySlug: cat.slug, categoryTitle: cat.title, categoryTagline: cat.tagline });
    }
  }
  return out;
})();

/** Anzahl öffentlich verlinkter Tools (/tools). Einzige Quelle für Tool-Zahlen in Texten. */
export const TOOL_COUNT = LANDING_TOOLS.length;

export const findLandingTool = (slug: string): ToolLandingEntry | undefined =>
  LANDING_TOOLS.find((t) => t.slug === slug);

// Verwandte Tools derselben Kategorie (für interne Verlinkung), exkl. self.
export const relatedLandingTools = (slug: string, limit = 4): ToolLandingEntry[] => {
  const self = findLandingTool(slug);
  if (!self) return [];
  // Rotation statt „die ersten 4 der Kategorie“ (SEO-Befund 22.11.2026): Vorher bekamen
  // Tools ab Platz 5 einer Kategorie von keiner Geschwisterseite einen Link (u. a.
  // /tools/visa-helper, /tools/reisekosten, /tools/auszahlung-optimizer mit nur 1
  // internem Link). Jetzt verlinkt jedes Tool die nächsten `limit` seiner Kategorie,
  // ringförmig – damit hat jedes Tool min(limit, n−1) eingehende Links.
  const kat = LANDING_TOOLS.filter((t) => t.categorySlug === self.categorySlug);
  const i = kat.findIndex((t) => t.slug === slug);
  const n = Math.min(limit, kat.length - 1);
  return Array.from({ length: n }, (_, k) => kat[(i + 1 + k) % kat.length]);
};
