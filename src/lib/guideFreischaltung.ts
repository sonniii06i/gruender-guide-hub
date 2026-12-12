/**
 * Sequenzielle Kurs-Freischaltung (Reihenfolge & Voraussetzungen für alle 81 Guides).
 *
 * Reine Logik ohne Seiteneffekte, damit Dashboard, Kursbibliothek, Vorschau,
 * PlaybookRun, GlobalSearch und Tests dieselben Regeln nutzen.
 *
 * Grundprinzip:
 * - Stufe 1 (Start & Gründung): immer offen, damit jeder sofort starten kann.
 * - Stufe 2 (Aufbau, Konten & Fundament): erfordert eine abgeschlossene Gründung
 *   ODER den Onboarding-Status „Ich habe schon ein Unternehmen“ (founder_stage = "running").
 *   Für Kapitalgesellschafts- und US-Guides gilt zusätzlich die passende Rechtsform.
 * - Stufe 3–5 (Launch, Marke, Marketing, Team & Skalierung): bauen logisch auf dem
 *   vorherigen Guide auf – auch bei bestehenden Unternehmern, damit die Reihenfolge
 *   stimmt und das Abo Schritt für Schritt freigeschaltet wird.
 * - Bereits gestartete Guides (bestehender Run in playbook_runs) bleiben immer offen,
 *   damit niemand laufende Arbeit verliert.
 */

import { PLAYBOOKS, getPlaybook, type Playbook } from "@/data/playbooks";
import {
  GRUENDUNGS_GUIDE,
  modelleVon,
  phaseVon,
  rechtsformVon,
  type Modell,
  type PlanProfil,
} from "@/lib/startplan";

export type GuideStufe = 1 | 2 | 3 | 4 | 5;

export const STUFE_LABEL: Record<GuideStufe, string> = {
  1: "Stufe 1 · Start & Gründung",
  2: "Stufe 2 · Aufbau & Konten",
  3: "Stufe 3 · Launch & Praxis",
  4: "Stufe 4 · Marke & Wachstum",
  5: "Stufe 5 · Skalierung & Profi",
};

export const STUFE_KURZ: Record<GuideStufe, string> = {
  1: "Stufe 1",
  2: "Stufe 2",
  3: "Stufe 3",
  4: "Stufe 4",
  5: "Stufe 5",
};

/** Alle Gründungs-Guides, die den Meilenstein „Unternehmen vorhanden“ erfüllen. */
export const GRUENDUNGS_SLUGS = [
  "einzelunternehmen-gruendung",
  "freiberufler-anmelden",
  "gbr-gruenden",
  "ug-gruendung",
  "gmbh-gruendung",
  "handwerk-gruenden",
  "restaurant-eroeffnen",
  "verein-gug",
  "ag-gruenden",
  "unternehmenskauf",
  "us-llc",
  "hk-limited",
] as const;

export const KAPITALGESELLSCHAFT_SLUGS = [
  "gmbh-gruendung",
  "ug-gruendung",
  "ag-gruenden",
] as const;

export const MARKTPLATZ_ODER_SHOP_SLUGS = [
  "amazon-verkaeuferkonto-setup",
  "shopify-launch",
  "kaufland-launch",
  "tiktok-shop-starten",
  "otto-produkt-anlegen",
  "amazon-fba-launch",
  "reseller-marketplace-setup",
  "brand-owner-d2c-setup",
] as const;

export const ONLINE_PRAESENZ_SLUGS = [
  "shopify-launch",
  "erste-webseite-seo",
  "eigene-app-launchen",
  "creator-setup",
  "coach-experte-setup",
  "agency-services-setup",
] as const;

export const TIKTOK_ADS_BASIS_SLUGS = [
  "tiktok-shop-starten",
  "shopify-launch",
  "erste-webseite-seo",
  "creator-setup",
] as const;

export const ADS_KANAL_SLUGS = [
  "meta-ads-setup",
  "google-ads-merchant-console-setup",
  "tiktok-ads-setup",
] as const;

export type GuideVoraussetzung =
  | { art: "unternehmen" }
  | { art: "kapitalgesellschaft" }
  | { art: "us_basis" }
  | { art: "guide"; slug: string }
  | {
      art: "einer_von";
      slugs: readonly string[];
      label: string;
      bevorzugtNachModell?: Partial<Record<Modell, string>>;
    };

export interface GuideRegel {
  stufe: GuideStufe;
  voraussetzungen: readonly GuideVoraussetzung[];
}

const UNTERNEHMEN: GuideVoraussetzung = { art: "unternehmen" };
const KAPITALGESELLSCHAFT: GuideVoraussetzung = { art: "kapitalgesellschaft" };
const US_BASIS: GuideVoraussetzung = { art: "us_basis" };
const guide = (slug: string): GuideVoraussetzung => ({ art: "guide", slug });

const MARKTPLATZ_ODER_SHOP: GuideVoraussetzung = {
  art: "einer_von",
  slugs: MARKTPLATZ_ODER_SHOP_SLUGS,
  label: "Verkaufskanal eingerichtet (Amazon, Shopify, Kaufland oder TikTok Shop)",
  bevorzugtNachModell: {
    amazon_fba: "amazon-verkaeuferkonto-setup",
    shopify: "shopify-launch",
    creator: "tiktok-shop-starten",
  },
};

const ONLINE_PRAESENZ: GuideVoraussetzung = {
  art: "einer_von",
  slugs: ONLINE_PRAESENZ_SLUGS,
  label: "Erste Webseite, Shop, App oder Basis-Setup fertig",
  bevorzugtNachModell: {
    shopify: "shopify-launch",
    amazon_fba: "erste-webseite-seo",
    creator: "creator-setup",
    agency: "agency-services-setup",
    saas: "eigene-app-launchen",
  },
};

const TIKTOK_ADS_BASIS: GuideVoraussetzung = {
  art: "einer_von",
  slugs: TIKTOK_ADS_BASIS_SLUGS,
  label: "TikTok Shop, Online-Shop, Webseite oder Creator-Setup",
  bevorzugtNachModell: {
    amazon_fba: "tiktok-shop-starten",
    shopify: "shopify-launch",
    creator: "creator-setup",
  },
};

const RESELLER_KONTO: GuideVoraussetzung = {
  art: "einer_von",
  slugs: ["amazon-verkaeuferkonto-setup", "kaufland-launch"],
  label: "Amazon- oder Kaufland-Verkäuferkonto eingerichtet",
  bevorzugtNachModell: {
    amazon_fba: "amazon-verkaeuferkonto-setup",
  },
};

const ERSTER_WERBEKANAL: GuideVoraussetzung = {
  art: "einer_von",
  slugs: ADS_KANAL_SLUGS,
  label: "Mindestens einen Werbekanal eingerichtet (Meta, Google oder TikTok Ads)",
  bevorzugtNachModell: {
    shopify: "meta-ads-setup",
    creator: "tiktok-ads-setup",
    amazon_fba: "google-ads-merchant-console-setup",
  },
};

const stufe1: GuideRegel = { stufe: 1, voraussetzungen: [] };

/**
 * Vollständige Regelkarte für alle 81 Playbooks.
 * Ein Unit-Test (guide-freischaltung.test.ts) garantiert:
 * - Jeder Guide in PLAYBOOKS hat genau einen Eintrag.
 * - Alle referenzierten Slugs existieren.
 * - Der Abhängigkeitsgraph ist zyklenfrei und vollständig aus Stufe 1 erreichbar.
 */
export const GUIDE_FREISCHALTUNG: Record<string, GuideRegel> = {
  // ── Stufe 1: Start, Gründung & vor der Anmeldung (18 Guides) ──────────────
  "einzelunternehmen-gruendung": stufe1,
  "freiberufler-anmelden": stufe1,
  "gbr-gruenden": stufe1,
  "ug-gruendung": stufe1,
  "gmbh-gruendung": stufe1,
  "handwerk-gruenden": stufe1,
  "restaurant-eroeffnen": stufe1,
  "verein-gug": stufe1,
  "ag-gruenden": stufe1,
  unternehmenskauf: stufe1,
  "us-llc": stufe1,
  "hk-limited": stufe1,
  kleinunternehmer: stufe1,
  "foerderung-stipendium": stufe1,
  "co-founder-agreement": stufe1,
  "erste-webseite-seo": stufe1,
  "eigene-app-launchen": stufe1,
  "amex-us-beantragen": stufe1,

  // ── Stufe 2: Aufbau, Konten & Fundament (19 Guides) ───────────────────────
  "elster-fse-fillout": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "buchhaltung-setup": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "insurance-stack": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "marke-anmelden": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "dsgvo-shop": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "amazon-verkaeuferkonto-setup": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "shopify-launch": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "tiktok-shop-starten": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "kaufland-launch": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "otto-produkt-anlegen": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "creator-setup": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "agency-services-setup": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "coach-experte-setup": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "b2b-saas-spezifika": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  "crowdfunding-token": { stufe: 2, voraussetzungen: [UNTERNEHMEN] },
  holding: { stufe: 2, voraussetzungen: [KAPITALGESELLSCHAFT] },
  "immobilien-gmbh": { stufe: 2, voraussetzungen: [KAPITALGESELLSCHAFT] },
  wegzugsbesteuerung: { stufe: 2, voraussetzungen: [KAPITALGESELLSCHAFT] },
  "us-accounts-deutscher": { stufe: 2, voraussetzungen: [US_BASIS] },

  // ── Stufe 3: Launch, Kanäle & laufender Betrieb (28 Guides) ───────────────
  "amazon-produkt-anlegen": { stufe: 3, voraussetzungen: [guide("amazon-verkaeuferkonto-setup")] },
  "amazon-fba-launch": { stufe: 3, voraussetzungen: [guide("amazon-verkaeuferkonto-setup")] },
  "reseller-marketplace-setup": { stufe: 3, voraussetzungen: [RESELLER_KONTO] },
  "kaufland-produkt-anlegen": { stufe: 3, voraussetzungen: [guide("kaufland-launch")] },
  "tiktok-shop-launch": { stufe: 3, voraussetzungen: [guide("tiktok-shop-starten")] },
  "gpsr-compliance": { stufe: 3, voraussetzungen: [MARKTPLATZ_ODER_SHOP] },
  "weee-registrierung": { stufe: 3, voraussetzungen: [MARKTPLATZ_ODER_SHOP] },
  "oss-anmeldung": { stufe: 3, voraussetzungen: [MARKTPLATZ_ODER_SHOP] },
  dac7: { stufe: 3, voraussetzungen: [MARKTPLATZ_ODER_SHOP] },
  "logistik-3pl": { stufe: 3, voraussetzungen: [MARKTPLATZ_ODER_SHOP] },
  "seo-step-by-step": { stufe: 3, voraussetzungen: [guide("erste-webseite-seo")] },
  "seo-ecommerce": { stufe: 3, voraussetzungen: [guide("shopify-launch")] },
  "klaviyo-setup": { stufe: 3, voraussetzungen: [guide("shopify-launch")] },
  "email-marketing-stack": { stufe: 3, voraussetzungen: [ONLINE_PRAESENZ] },
  "meta-ads-setup": { stufe: 3, voraussetzungen: [UNTERNEHMEN, ONLINE_PRAESENZ] },
  "google-ads-merchant-console-setup": { stufe: 3, voraussetzungen: [UNTERNEHMEN, ONLINE_PRAESENZ] },
  "tiktok-ads-setup": { stufe: 3, voraussetzungen: [UNTERNEHMEN, TIKTOK_ADS_BASIS] },
  "patente-schutzrechte": { stufe: 3, voraussetzungen: [guide("marke-anmelden")] },
  "creator-influencer-setup": { stufe: 3, voraussetzungen: [guide("creator-setup")] },
  "creator-tiktok-instagram": { stufe: 3, voraussetzungen: [guide("creator-setup")] },
  "creator-youtube-longform": { stufe: 3, voraussetzungen: [guide("creator-setup")] },
  "creator-twitter-reddit": { stufe: 3, voraussetzungen: [guide("creator-setup")] },
  "creator-pinterest": { stufe: 3, voraussetzungen: [guide("creator-setup")] },
  "coach-1-on-1": { stufe: 3, voraussetzungen: [guide("coach-experte-setup")] },
  "cashflow-forecasting": { stufe: 3, voraussetzungen: [guide("buchhaltung-setup")] },
  "hiring-freelancer": { stufe: 3, voraussetzungen: [guide("buchhaltung-setup")] },
  "hiring-minijob-werkstudent": { stufe: 3, voraussetzungen: [guide("buchhaltung-setup")] },
  "crowdfunding-reward": { stufe: 3, voraussetzungen: [guide("crowdfunding-token")] },

  // ── Stufe 4: Marke, Team & Wachstum (12 Guides) ───────────────────────────
  "amazon-brand-registry": {
    stufe: 4,
    voraussetzungen: [guide("amazon-verkaeuferkonto-setup"), guide("marke-anmelden")],
  },
  "reseller-freischaltung": { stufe: 4, voraussetzungen: [guide("reseller-marketplace-setup")] },
  "brand-owner-d2c-setup": {
    stufe: 4,
    voraussetzungen: [guide("shopify-launch"), guide("marke-anmelden")],
  },
  "performance-marketing-stack": { stufe: 4, voraussetzungen: [ERSTER_WERBEKANAL] },
  "coach-group-mastermind": { stufe: 4, voraussetzungen: [guide("coach-1-on-1")] },
  "coach-online-course": { stufe: 4, voraussetzungen: [guide("coach-1-on-1")] },
  "coach-membership": { stufe: 4, voraussetzungen: [guide("coach-1-on-1")] },
  "hiring-festanstellung": { stufe: 4, voraussetzungen: [guide("cashflow-forecasting")] },
  "crowdfunding-equity": {
    stufe: 4,
    voraussetzungen: [KAPITALGESELLSCHAFT, guide("crowdfunding-token")],
  },
  "crowdfunding-token-launch": {
    stufe: 4,
    voraussetzungen: [KAPITALGESELLSCHAFT, guide("crowdfunding-token")],
  },
  "vc-pitch-deck": {
    stufe: 4,
    voraussetzungen: [KAPITALGESELLSCHAFT, guide("cashflow-forecasting")],
  },
  "ma-sell-side": {
    stufe: 4,
    voraussetzungen: [KAPITALGESELLSCHAFT, guide("cashflow-forecasting")],
  },

  // ── Stufe 5: Profi-Ausbau & Internationalisierung (4 Guides) ──────────────
  "amazon-transparency": { stufe: 5, voraussetzungen: [guide("amazon-brand-registry")] },
  "pan-eu-fba": {
    stufe: 5,
    voraussetzungen: [guide("amazon-fba-launch"), guide("oss-anmeldung")],
  },
  "hiring-erste-10": { stufe: 5, voraussetzungen: [guide("hiring-festanstellung")] },
  "mitarbeiter-beteiligung": {
    stufe: 5,
    voraussetzungen: [KAPITALGESELLSCHAFT, guide("hiring-festanstellung")],
  },
};

export interface FreischaltungKontext {
  profil?: PlanProfil | null;
  /** Guide-Slugs, die vollständig abgeschlossen wurden (DB + lokal). */
  erledigteGuides: Iterable<string>;
  /** Guide-Slugs, die bereits gestartet wurden (Bestandsschutz: nie nachträglich sperren). */
  gestarteteGuides?: Iterable<string>;
}

export interface GepruefteVoraussetzung {
  art: GuideVoraussetzung["art"];
  /** Klare Bezeichnung für die Oberfläche. */
  label: string;
  /** Kurze Erklärung, falls über Status oder mehrere Optionen erfüllbar. */
  hinweis?: string;
  erfuellt: boolean;
  /** true, wenn über den Onboarding-Status („schon selbstständig“) erfüllt. */
  durchStatusErfuellt: boolean;
  /** Konkreter empfohlener Guide-Slug zum Erfüllen dieser Voraussetzung. */
  empfohlenerSlug: string;
  /** Titel des empfohlenen Guides. */
  empfohlenerTitel: string;
}

export interface GuideFreischaltungStatus {
  slug: string;
  stufe: GuideStufe;
  stufeLabel: string;
  stufeKurz: string;
  freigeschaltet: boolean;
  erledigt: boolean;
  /** true, wenn schon vor dem Stufenmodell gestartet (Bestandsschutz). */
  bestandsschutz: boolean;
  /** Alle Voraussetzungen mit Erfüllungsstatus. */
  voraussetzungen: GepruefteVoraussetzung[];
  /** Noch offene Voraussetzungen. */
  fehlend: GepruefteVoraussetzung[];
  /** true, wenn mindestens eine fehlende Voraussetzung durch Status „schon selbstständig“ gelöst würde. */
  statusAnpassbar: boolean;
  /** Nächster direkt freier Kurs, mit dem der Nutzer diesen Pfad sofort starten kann. */
  naechsterFreierGuide: { slug: string; title: string; kurzTitel: string } | null;
  /** Kompakter Einzeiler für Kurskarten, z. B. „Erst nach: Einzelunternehmen gründen“. */
  kurzGrund: string | null;
}

/** Kürzt lange Playbook-Titel für schmale Karten-Zeilen, ohne Sinn zu verlieren. */
export function guideKurzTitel(slug: string): string {
  const pb = getPlaybook(slug);
  if (!pb) return slug;
  const ohneKlammer = pb.title.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const vorDoppelpunkt = ohneKlammer.includes(":") && ohneKlammer.length > 42
    ? ohneKlammer.split(":")[0].trim()
    : ohneKlammer;
  return vorDoppelpunkt || pb.title;
}

/** Passender Gründungs-Guide anhand der im Onboarding gewählten Rechtsform. */
export function empfohlenerGruendungsSlug(profil?: PlanProfil | null): string {
  const form = rechtsformVon(profil?.legal_form);
  return form ? GRUENDUNGS_GUIDE[form] : "einzelunternehmen-gruendung";
}

function waehleBevorzugtenSlug(
  slugs: readonly string[],
  bevorzugtNachModell: Partial<Record<Modell, string>> | undefined,
  profil?: PlanProfil | null,
): string {
  if (bevorzugtNachModell) {
    for (const modell of modelleVon(profil?.business_model)) {
      const treffer = bevorzugtNachModell[modell];
      if (treffer && slugs.includes(treffer)) return treffer;
    }
  }
  return slugs[0];
}

function pruefeVoraussetzung(
  v: GuideVoraussetzung,
  erledigtSet: Set<string>,
  profil?: PlanProfil | null,
): GepruefteVoraussetzung {
  const phase = phaseVon(profil?.founder_stage);
  const form = rechtsformVon(profil?.legal_form);
  const hatUnternehmen = phase === "running";

  if (v.art === "unternehmen") {
    const empfohlenerSlug = empfohlenerGruendungsSlug(profil);
    const empfohlenerTitel = getPlaybook(empfohlenerSlug)?.title ?? "Einzelunternehmen gründen";
    const durchGuide = GRUENDUNGS_SLUGS.some((s) => erledigtSet.has(s));
    const erfuellt = hatUnternehmen || durchGuide;
    return {
      art: v.art,
      label: guideKurzTitel(empfohlenerSlug),
      hinweis: "oder einen anderen Gründungs-Guide abschließen",
      erfuellt,
      durchStatusErfuellt: hatUnternehmen && !durchGuide,
      empfohlenerSlug,
      empfohlenerTitel,
    };
  }

  if (v.art === "kapitalgesellschaft") {
    const empfohlenerSlug = form === "ug" ? "ug-gruendung" : "gmbh-gruendung";
    const empfohlenerTitel = getPlaybook(empfohlenerSlug)?.title ?? "GmbH in Deutschland gründen";
    const durchStatus = hatUnternehmen && (form === "gmbh" || form === "ug");
    const durchGuide = KAPITALGESELLSCHAFT_SLUGS.some((s) => erledigtSet.has(s));
    return {
      art: v.art,
      label: form === "ug" ? "UG gründen" : "GmbH oder UG gründen",
      hinweis: "Kapitalgesellschaft erforderlich",
      erfuellt: durchStatus || durchGuide,
      durchStatusErfuellt: durchStatus && !durchGuide,
      empfohlenerSlug,
      empfohlenerTitel,
    };
  }

  if (v.art === "us_basis") {
    const empfohlenerSlug = "us-llc";
    const empfohlenerTitel = getPlaybook(empfohlenerSlug)?.title ?? "US-LLC gründen";
    const durchStatus = hatUnternehmen && form === "us_llc";
    const durchGuide = erledigtSet.has("us-llc");
    return {
      art: v.art,
      label: "US-LLC gründen",
      erfuellt: durchStatus || durchGuide,
      durchStatusErfuellt: durchStatus && !durchGuide,
      empfohlenerSlug,
      empfohlenerTitel,
    };
  }

  if (v.art === "guide") {
    const titel = getPlaybook(v.slug)?.title ?? v.slug;
    return {
      art: v.art,
      label: guideKurzTitel(v.slug),
      erfuellt: erledigtSet.has(v.slug),
      durchStatusErfuellt: false,
      empfohlenerSlug: v.slug,
      empfohlenerTitel: titel,
    };
  }

  // art === "einer_von"
  const empfohlenerSlug = waehleBevorzugtenSlug(v.slugs, v.bevorzugtNachModell, profil);
  const empfohlenerTitel = getPlaybook(empfohlenerSlug)?.title ?? empfohlenerSlug;
  const erfuellt = v.slugs.some((s) => erledigtSet.has(s));
  return {
    art: v.art,
    label: guideKurzTitel(empfohlenerSlug),
    hinweis: v.label,
    erfuellt,
    durchStatusErfuellt: false,
    empfohlenerSlug,
    empfohlenerTitel,
  };
}

/**
 * Findet rekursiv den ersten tatsächlich freigeschalteten Kurs auf dem Weg zu `slug`,
 * damit ein Klick auf einen gesperrten Kurs nie in einer weiteren Sperre endet.
 */
function findeNaechstenFreienGuide(
  zielSlug: string,
  erledigtSet: Set<string>,
  gestartetSet: Set<string>,
  profil: PlanProfil | null | undefined,
  besucht: Set<string>,
): { slug: string; title: string; kurzTitel: string } | null {
  if (besucht.has(zielSlug)) return null;
  besucht.add(zielSlug);

  const regel = GUIDE_FREISCHALTUNG[zielSlug] ?? stufe1;
  if (gestartetSet.has(zielSlug) || erledigtSet.has(zielSlug) || regel.voraussetzungen.length === 0) {
    const pb = getPlaybook(zielSlug);
    return pb ? { slug: pb.slug, title: pb.title, kurzTitel: guideKurzTitel(pb.slug) } : null;
  }

  const geprueft = regel.voraussetzungen.map((v) => pruefeVoraussetzung(v, erledigtSet, profil));
  const offen = geprueft.filter((g) => !g.erfuellt);
  if (offen.length === 0) {
    const pb = getPlaybook(zielSlug);
    return pb ? { slug: pb.slug, title: pb.title, kurzTitel: guideKurzTitel(pb.slug) } : null;
  }

  for (const fehlende of offen) {
    const frei = findeNaechstenFreienGuide(
      fehlende.empfohlenerSlug,
      erledigtSet,
      gestartetSet,
      profil,
      besucht,
    );
    if (frei) return frei;
  }
  return null;
}

export function guideRegelFuer(slug: string): GuideRegel {
  return GUIDE_FREISCHALTUNG[slug] ?? stufe1;
}

export function pruefeGuideFreischaltung(
  slug: string,
  kontext: FreischaltungKontext,
): GuideFreischaltungStatus {
  const regel = guideRegelFuer(slug);
  const erledigtSet = new Set(kontext.erledigteGuides);
  const gestartetSet = new Set(kontext.gestarteteGuides ?? []);

  const erledigt = erledigtSet.has(slug);
  const voraussetzungen = regel.voraussetzungen.map((v) =>
    pruefeVoraussetzung(v, erledigtSet, kontext.profil),
  );
  const fehlend = voraussetzungen.filter((v) => !v.erfuellt);
  const alleErfuellt = fehlend.length === 0;
  const bestandsschutz = !erledigt && !alleErfuellt && gestartetSet.has(slug);
  const freigeschaltet = erledigt || alleErfuellt || bestandsschutz;

  const statusAnpassbar = fehlend.some(
    (v) => v.art === "unternehmen" || v.art === "kapitalgesellschaft" || v.art === "us_basis",
  );

  const naechsterFreierGuide = freigeschaltet
    ? null
    : findeNaechstenFreienGuide(slug, erledigtSet, gestartetSet, kontext.profil, new Set());

  const kurzGrund = freigeschaltet
    ? null
    : fehlend.length === 1
      ? `Erst nach: ${fehlend[0].label}`
      : `Erst nach: ${fehlend.map((f) => f.label).join(" & ")}`;

  return {
    slug,
    stufe: regel.stufe,
    stufeLabel: STUFE_LABEL[regel.stufe],
    stufeKurz: STUFE_KURZ[regel.stufe],
    freigeschaltet,
    erledigt,
    bestandsschutz,
    voraussetzungen,
    fehlend,
    statusAnpassbar,
    naechsterFreierGuide,
    kurzGrund,
  };
}

/** Priorisierte Slugs pro Geschäftsmodell, damit „Neu freigeschaltet“ zuerst das Relevante zeigt. */
const MODELL_PRIORITAET: Record<Modell, readonly string[]> = {
  amazon_fba: [
    "amazon-verkaeuferkonto-setup",
    "amazon-fba-launch",
    "amazon-produkt-anlegen",
    "reseller-marketplace-setup",
    "marke-anmelden",
    "amazon-brand-registry",
    "amazon-transparency",
    "oss-anmeldung",
    "pan-eu-fba",
    "gpsr-compliance",
    "reseller-freischaltung",
    "buchhaltung-setup",
  ],
  shopify: [
    "shopify-launch",
    "dsgvo-shop",
    "marke-anmelden",
    "klaviyo-setup",
    "meta-ads-setup",
    "brand-owner-d2c-setup",
    "seo-ecommerce",
    "performance-marketing-stack",
    "logistik-3pl",
    "buchhaltung-setup",
  ],
  creator: [
    "creator-setup",
    "tiktok-shop-starten",
    "creator-influencer-setup",
    "creator-tiktok-instagram",
    "creator-youtube-longform",
    "tiktok-shop-launch",
    "tiktok-ads-setup",
    "buchhaltung-setup",
  ],
  agency: [
    "agency-services-setup",
    "buchhaltung-setup",
    "insurance-stack",
    "hiring-freelancer",
    "cashflow-forecasting",
    "hiring-festanstellung",
    "coach-experte-setup",
  ],
  saas: [
    "b2b-saas-spezifika",
    "buchhaltung-setup",
    "cashflow-forecasting",
    "vc-pitch-deck",
    "hiring-festanstellung",
    "mitarbeiter-beteiligung",
    "holding",
  ],
  other: [
    "buchhaltung-setup",
    "elster-fse-fillout",
    "insurance-stack",
    "cashflow-forecasting",
  ],
};

/**
 * Ermittelt alle Guides, die durch den Abschluss von `abgeschlossenerSlug`
 * gerade neu freigeschaltet wurden – sortiert nach Relevanz fürs Onboarding-Modell.
 */
export function neuFreigeschaltetNach(
  abgeschlossenerSlug: string,
  kontext: FreischaltungKontext,
): Playbook[] {
  const vorherSet = new Set(kontext.erledigteGuides);
  vorherSet.delete(abgeschlossenerSlug);
  const nachherSet = new Set(vorherSet);
  nachherSet.add(abgeschlossenerSlug);

  const vorherKontext: FreischaltungKontext = { ...kontext, erledigteGuides: vorherSet };
  const nachherKontext: FreischaltungKontext = { ...kontext, erledigteGuides: nachherSet };

  const neu = PLAYBOOKS.filter((pb) => {
    if (pb.slug === abgeschlossenerSlug) return false;
    const davor = pruefeGuideFreischaltung(pb.slug, vorherKontext);
    if (davor.freigeschaltet) return false;
    const danach = pruefeGuideFreischaltung(pb.slug, nachherKontext);
    return danach.freigeschaltet;
  });

  const modelle = modelleVon(kontext.profil?.business_model);
  const prioListe = [
    ...modelle.flatMap((m) => MODELL_PRIORITAET[m] ?? []),
    ...MODELL_PRIORITAET.other,
  ];
  const prioIndex = new Map<string, number>();
  prioListe.forEach((s, idx) => {
    if (!prioIndex.has(s)) prioIndex.set(s, idx);
  });

  return neu.sort((a, b) => {
    const pa = prioIndex.get(a.slug) ?? 999;
    const pb = prioIndex.get(b.slug) ?? 999;
    if (pa !== pb) return pa - pb;
    const sa = guideRegelFuer(a.slug).stufe;
    const sb = guideRegelFuer(b.slug).stufe;
    if (sa !== sb) return sa - sb;
    return a.title.localeCompare(b.title, "de");
  });
}

export interface FreischaltungUebersicht {
  gesamt: number;
  freigeschaltet: number;
  erledigt: number;
  gesperrt: number;
}

export function freischaltungUebersicht(kontext: FreischaltungKontext): FreischaltungUebersicht {
  let freigeschaltet = 0;
  let erledigt = 0;
  for (const pb of PLAYBOOKS) {
    const st = pruefeGuideFreischaltung(pb.slug, kontext);
    if (st.erledigt) erledigt++;
    if (st.freigeschaltet) freigeschaltet++;
  }
  return {
    gesamt: PLAYBOOKS.length,
    freigeschaltet,
    erledigt,
    gesperrt: PLAYBOOKS.length - freigeschaltet,
  };
}
