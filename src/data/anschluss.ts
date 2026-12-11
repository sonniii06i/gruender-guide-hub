/**
 * Themengenauer Anschluss für die zwei größten Sackgassen (Funnel-Prüfung 11.12.2026).
 *
 * Gemessen 30.11.–11.12.: 139 Personen-Tage mit Vorlagen-Download, 0 Klicks auf den allgemeinen Kasten danach;
 * 8 von 274 Vorlagen-Einstiegen öffneten eine zweite Seite. Ratgeber seit 16.11.: 6 von 104. Der Kasten bot
 * jedem dasselbe an (Abo oder Konto), egal ob Kfz-Kaufvertrag oder GbR-Austritt. Hier steht je Thema, was
 * sachlich als Nächstes kommt.
 *
 * Regeln: nur öffentliche Seiten (Test prüft die Sitemap), nur fachlich eindeutige Paare, `frei` nur, wenn die
 * Seite ihr Ergebnis ohne Konto liefert. Titel und Text nennen nur, was auf der Zielseite steht.
 */
import type { VorlagenKategorie } from "@/data/vorlagen/types";

export interface Anschluss {
  to: string;
  titel: string;
  text: string;
  /** true = ohne Konto nutzbar; false = öffentliche Beschreibung, Inhalt im Abo. */
  frei: boolean;
}

export const zugangText = (a: Anschluss) => (a.frei ? "Kostenlos, ohne Konto" : "Im Abo, Überblick frei");

const A = {
  rechtsform: { to: "/rechtsform-finden", titel: "Rechtsform-Finder", text: "Einzelunternehmen, GbR, UG oder GmbH: Empfehlung mit Begründung.", frei: true },
  gruendungskosten: { to: "/gruendungskosten-rechner", titel: "Gründungskosten-Rechner", text: "Notar, Handelsregister und laufende Kosten, jede Position mit Paragraf.", frei: true },
  kleinunternehmer: { to: "/kleinunternehmer-rechner", titel: "Kleinunternehmer-Rechner 2027", text: "Hält die 25.000-€-Grenze, und lohnt sich die Regelung in Euro?", frei: true },
  gewerbeAnmelden: { to: "/gewerbe-anmelden", titel: "Gewerbe anmelden in deinem Bundesland", text: "Gebühr, Zuständigkeit und ob es online geht.", frei: true },
  gewerbeAbmelden: { to: "/gewerbe-abmelden", titel: "Gewerbe abmelden: Formular GewA 3", text: "Amtliches Formular als PDF ausfüllen, mit Fristen und Checkliste.", frei: true },
  steuertermine: { to: "/steuertermine-2027", titel: "Steuertermine 2027", text: "Alle Abgabe- und Zahlungsfristen, mit eigenem Terminplan als PDF.", frei: true },
  ustId: { to: "/ust-id-beantragen", titel: "USt-ID beantragen und prüfen", text: "Welcher Weg für dich gilt, dazu ein Prüf-Tool.", frei: true },
  lucid: { to: "/tools/lucid-wizard", titel: "Verpackungslizenz-Rechner (LUCID)", text: "Mengen eingeben, Kostenspanne der dualen Systeme sehen.", frei: true },
  weee: { to: "/tools/weee-check", titel: "WEEE-Check", text: "Marke im EAR-Verzeichnis nachschlagen, bevor du Elektroware verkaufst.", frei: true },
  marke: { to: "/tools/brand-check", titel: "Brand-Check", text: "Name gegen Markenregister, Domains und Social-Handles prüfen.", frei: true },
  kfz: { to: "/tools/kfz-optimizer", titel: "1-%-Regel oder Fahrtenbuch?", text: "Beide Wege für deinen Wagen nebeneinander rechnen, auch für E-Auto und Hybrid.", frei: false },
  afa: { to: "/tools/abschreibung", titel: "Abschreibungs-Rechner", text: "GWG, Sammelposten oder lineare AfA: was der Kauf an Steuern spart.", frei: false },
  iab: { to: "/ratgeber/investitionsabzugsbetrag-2026-7g-estg", titel: "Investitionsabzugsbetrag (§ 7g EStG)", text: "Voraussetzungen, Fristen und Rechenweg für geplante Anschaffungen.", frei: true },
  dac7: { to: "/guides/dac7", titel: "DAC7: Was Plattformen ans Finanzamt melden", text: "Welche Verkaufsdaten gemeldet werden und wie du sie abgleichst.", frei: false },
  eRechnung: { to: "/ratgeber/e-rechnung-pflicht-b2b-2026", titel: "E-Rechnungspflicht im B2B", text: "Ab wann du empfangen und senden können musst.", frei: true },
  schein: { to: "/tools/scheinselbststaendigkeit", titel: "Scheinselbstständigkeits-Check", text: "Risiko-Ampel nach den Kriterien der Rentenversicherung.", frei: false },
  stundensatz: { to: "/tools/stundensatz-rechner", titel: "Stundensatz-Rechner", text: "Vom Wunsch-Netto rückwärts zum Stundensatz.", frei: false },
  festanstellung: { to: "/guides/hiring-festanstellung", titel: "Der erste feste Mitarbeiter", text: "Vertrag nach Nachweisgesetz, Meldungen, Probezeit und Kündigungsschutz.", frei: false },
  minijob: { to: "/guides/hiring-minijob-werkstudent", titel: "Minijob und Werkstudent anmelden", text: "Grenzen, Abgaben und Meldungen Schritt für Schritt.", frei: false },
  gbr: { to: "/guides/gbr-gruenden", titel: "GbR mit Mitgründer gründen", text: "Alle Schritte vom Vertrag bis zum Finanzamt, mit Haftung im Blick.", frei: false },
  ug: { to: "/guides/ug-gruendung", titel: "UG gründen", text: "Schritt für Schritt ab 1 € Stammkapital.", frei: false },
  ugGmbh: { to: "/ratgeber/ug-oder-gmbh", titel: "UG oder GmbH?", text: "Kosten, Haftung und Steuern im Vergleich.", frei: true },
  coFounder: { to: "/guides/co-founder-agreement", titel: "Anteile und Vesting unter Gründern regeln", text: "Leaver-Regeln und Konfliktwege schriftlich festlegen.", frei: false },
  unternehmenskauf: { to: "/guides/unternehmenskauf", titel: "Unternehmen kaufen", text: "Asset Deal oder Share Deal, Due Diligence, Finanzierung und Übergabe.", frei: false },
  schutzrechte: { to: "/guides/patente-schutzrechte", titel: "Technik und Design schützen", text: "Patent, Gebrauchsmuster und Design, ohne vorher zu veröffentlichen.", frei: false },
  mahnung: { to: "/tools/mahnung", titel: "Mahnungs-Generator", text: "Verzugszinsen, 40-€-Pauschale und Mahnstufen fertig als PDF.", frei: false },
  rechnung: { to: "/tools/rechnungs-generator", titel: "Rechnungs-Generator", text: "Rechnung mit Pflichtangaben-Check als PDF.", frei: false },
  cashflow: { to: "/guides/cashflow-forecasting", titel: "13-Wochen-Plan für dein Geld", text: "Wochengenau sehen, ob Raten und Rücklagen passen.", frei: false },
  foerderung: { to: "/ratgeber/foerderung-gruender-2026", titel: "Förderung für Gründer 2026", text: "Zuschüsse und Darlehen, bevor du privat leihst.", frei: true },
  dsgvo: { to: "/guides/dsgvo-shop", titel: "Pflichttexte und Cookie-Einwilligung für den Shop", text: "AGB, Impressum, Widerruf und AV-Verträge in einer Reihenfolge.", frei: false },
  elster: { to: "/guides/elster-fse-fillout", titel: "ELSTER-Fragebogen Abschnitt für Abschnitt", text: "Was du im Fragebogen zur steuerlichen Erfassung wo einträgst.", frei: false },
  buchhaltung: { to: "/guides/buchhaltung-setup", titel: "Buchhaltung einrichten", text: "Tool wählen, Bank und Marktplätze anbinden, an die Kanzlei übergeben.", frei: false },
  tiktok: { to: "/guides/tiktok-shop-starten", titel: "TikTok Shop starten", text: "Von Gewerbe und Steuernummer über LUCID und WEEE bis zum ersten Verkauf.", frei: false },
  creator: { to: "/guides/creator-setup", titel: "Creator-Setup", text: "Gewerbe, Kooperationsvertrag, Werbekennzeichnung und KSK der Reihe nach.", frei: false },
} satisfies Record<string, Anschluss>;

/** Je Kategorie zwei Anschlüsse: was für jede Vorlage dieser Gruppe stimmt. */
export const VORLAGEN_ANSCHLUSS: Record<VorlagenKategorie, [Anschluss, Anschluss]> = {
  gesellschaft: [A.ugGmbh, A.rechtsform],
  kauf: [A.afa, A.iab],
  arbeit: [A.festanstellung, A.minijob],
  dienstleistung: [A.schein, A.eRechnung],
  geheimhaltung: [A.schutzrechte, A.marke],
  miete: [A.gruendungskosten, A.gewerbeAnmelden],
  finanzen: [A.cashflow, A.foerderung],
  ecommerce: [A.dsgvo, A.lucid],
  verwaltung: [A.steuertermine, A.kleinunternehmer],
};

/** Vorlagen, bei denen der Anlass genauer ist als die Kategorie. */
export const VORLAGEN_ANSCHLUSS_SLUG: Record<string, [Anschluss, Anschluss]> = {
  "kaufvertrag-firmenwagen": [A.kfz, A.iab],
  "kaufvertrag-privat-gebraucht": [A.dac7, A.gewerbeAnmelden],
  "kaufvertrag-warenlager": [A.lucid, A.weee],
  "kaufvertrag-domain": [A.marke, A.afa],
  "kaufvertrag-website-onlineshop": [A.unternehmenskauf, A.marke],
  "unternehmenskaufvertrag-asset-deal": [A.unternehmenskauf, A.ugGmbh],
  "kaufvertrag-amazon-fba-business": [A.unternehmenskauf, A.ustId],
  "gbr-gesellschaftsvertrag": [A.gbr, A.gewerbeAnmelden],
  "austritt-gbr-vereinbarung": [A.gewerbeAbmelden, A.rechtsform],
  "ug-gesellschaftsvertrag": [A.ug, A.gruendungskosten],
  "gmbh-gesellschaftsvertrag": [A.gruendungskosten, A.ugGmbh],
  "gruendervereinbarung": [A.coFounder, A.rechtsform],
  "vesting-vereinbarung": [A.coFounder, A.rechtsform],
  "minijob-vertrag": [A.minijob, A.festanstellung],
  "werkstudentenvertrag": [A.minijob, A.festanstellung],
  "influencer-kooperationsvertrag": [A.creator, A.eRechnung],
  "virtuelle-assistenz-vertrag": [A.schein, A.stundensatz],
  "mietvertrag-lagerflaeche": [A.lucid, A.gewerbeAnmelden],
  "quittung": [A.rechnung, A.kleinunternehmer],
  "rechnung-kleinunternehmer": [A.kleinunternehmer, A.rechnung],
  "zahlungserinnerung": [A.mahnung, A.cashflow],
  "letzte-mahnung": [A.mahnung, A.cashflow],
};

export const anschlussFuerVorlage = (slug: string, kategorie: VorlagenKategorie): [Anschluss, Anschluss] =>
  VORLAGEN_ANSCHLUSS_SLUG[slug] ?? VORLAGEN_ANSCHLUSS[kategorie];

/** Ein Anschluss je Ratgeber. Neue Artikel ohne Eintrag nutzen den ersten passenden Guide (RatgeberPost). */
export const RATGEBER_ANSCHLUSS: Record<string, Anschluss> = {
  "us-llc-gruenden-deutschland": { to: "/us-setup", titel: "US-Bank, US-Adresse und Amex US aus Deutschland", text: "Kosten, Reihenfolge und Risiken der Bausteine rund um deine LLC.", frei: true },
  "hk-limited-gruenden": { to: "/tools/hk-limited-wizard", titel: "HK-Limited Setup-Wizard", text: "Vom Director bis zur Bank in elf Schritten.", frei: false },
  "steuernummer-beantragen": A.elster,
  "einzelunternehmen-gruenden-gewerbe-freiberufler": A.elster,
  "kleingewerbe-anmelden": A.gewerbeAnmelden,
  "tiktok-shop-verkaeufer-werden": A.tiktok,
  "tiktok-shop-affiliate-steuern": A.tiktok,
  "ugc-creator-gewerbe-rechnung": A.creator,
  "influencer-steuern-2026": A.creator,
  "pr-pakete-versteuern": { to: "/pr-paket-rechner", titel: "PR-Paket-Rechner", text: "Wert deiner PR-Pakete und was davon zu versteuern ist.", frei: true },
  "datev-export-buchhaltung-guide": A.buchhaltung,
  "bestes-geschaeftskonto-gruender-vergleich-2026": A.buchhaltung,
  "brutto-netto-selbstaendig": A.kleinunternehmer,
  "kleinunternehmer-2026": A.kleinunternehmer,
  "gpsr-verordnung-haendler": A.weee,
  "lucid-verpackungsregister-anmelden": A.lucid,
  "marke-anmelden-dpma": A.marke,
  "oss-anmeldung": A.ustId,
  "ug-oder-gmbh": A.rechtsform,
  "gmbh-gruenden-kosten-2026": A.gruendungskosten,
  "holding-gmbh-gruenden": { to: "/tools/holding-designer", titel: "Holding-Konstrukt-Designer", text: "Acht Holding-Strukturen mit Steuer-Effekt und Sperrfristen vergleichen.", frei: false },
  "crypto-steuer-deutschland-2026": { to: "/tools/crypto-steuer", titel: "Crypto-Steuer-Modul", text: "Gewinne nach FIFO mit Haltefrist und Freigrenze rechnen.", frei: false },
  "investitionsabzugsbetrag-2026-7g-estg": { to: "/tools/iab-rechner", titel: "IAB-Rechner", text: "Voraussetzungen prüfen und die Steuerersparnis rechnen.", frei: false },
  "versicherung-selbststaendige": { to: "/tools/versicherungs-basis-check", titel: "Versicherungs-Basis-Check", text: "Sieben Fragen, dann sortiert nach Pflicht, dringend und optional.", frei: false },
  "e-rechnung-pflicht-b2b-2026": { to: "/pdf-in-e-rechnung-umwandeln", titel: "PDF in E-Rechnung umwandeln", text: "Aus deiner PDF-Rechnung eine XRechnung machen.", frei: true },
  "foerderung-gruender-2026": { to: "/tools/foerderung-db", titel: "Förder-Datenbank", text: "Programme nach Land, Typ und Phase filtern.", frei: false },
  "amazon-fba-starten-deutschland": { to: "/guides/amazon-verkaeuferkonto-setup", titel: "Amazon-Verkäuferkonto einrichten", text: "Das Konto Schritt für Schritt anlegen.", frei: false },
};
