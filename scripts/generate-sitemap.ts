// Runs before `vite dev` and `vite build` (predev/prebuild hooks).
// Writes public/sitemap.xml with all public, INDEXABLE routes only:
// static public pages + every öffentliche Tool-Landing (/tools/:slug) + every
// published Blog-Post.
// /anbieter und /anbieter/kategorie/* sind seit 08.12.2026 öffentlich (AEO-Konzept);
// die Anbieter-Detailseiten /anbieter/<slug> (Testberichte) bleiben bezahlt.
// NICHT enthalten: /playbook/* und /anbieter/<slug> — diese liegen hinter der
// PaywallGate und zeigen Crawlern nur die Upsell-Wand (Thin/Duplicate Content),
// daher in robots.txt blockiert und bewusst aus der Sitemap raus.

import { existsSync, readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import { LANDING_TOOLS } from "../src/data/features";
import { GUIDE_LANDINGS } from "../src/data/guides";
import { isMergedGuide } from "../src/data/guideMerges";
import { fremdKanonisch } from "../src/data/ratgeberKanonisch";
import { VORLAGEN, VORLAGEN_KATEGORIEN } from "../src/data/vorlagen";
import { LEXIKON } from "../src/data/lexikon/katalog";
import { BUERO } from "../src/data/buero/katalog";
import { QUIZZES } from "../src/data/quizzes";
import { LISTICLES } from "../src/data/listicles";
import { INDEXIERBARE_KATEGORIEN, kategorieRoute } from "../src/lib/anbieterOeffentlich";
import { GEWERBE_LAENDER } from "../src/data/gewerbeLaender";

const BASE_URL = "https://gruenderx.de";
const SUPABASE_URL = process.env.VITE_SUPABASE_URL || "https://rwrjuzemkfghlziretdj.supabase.co";
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ3cmp1emVta2ZnaGx6aXJldGRqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5MTYxMjcsImV4cCI6MjA5MzQ5MjEyN30.2zNrmQwqHyrrhhetpdOjEWbFZ9FZIh8X0KLE4wFYr6U";

export interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const today = new Date().toISOString().slice(0, 10);

// lastmod nur, wo es stimmt (SEO-Runde 17.10.2026, Manifest seit 11.11.2026):
// Google ignoriert lastmod einer Sitemap, deren Werte erkennbar nicht stimmen —
// dann zaehlt auch das echte Datum der Ratgeber (updated_at aus blog_posts)
// nicht mehr. Deshalb nie pauschal das Build-Datum:
//  - Ratgeber: updated_at; /ratgeber: neuestes Ratgeber-Datum
//  - TAGESAKTUELL (/gruender-events, /gruender-chancen): Build-Datum, der
//    taegliche Sync-Commit aendert diese Seiten wirklich
//  - alle anderen Routen: scripts/lastmod-manifest.json. Dort steht je Route
//    der Hash ihres Inhalts und der Tag, an dem er sich zuletzt geaendert hat
//    (Hash-Regeln: scripts/lastmod-routen.ts, Pflege: `bun run lastmod`,
//    Pruefung: src/test/lastmodManifest.test.ts). Route ohne Eintrag = kein lastmod.
// Das Manifest ist eingecheckt, weil Vercel mit flachem Klon baut und die
// Git-Historie dort fehlt. Deshalb hier auch KEIN lastmod an den Eintraegen.

/** Seiten, die ein taeglicher Sync-Commit wirklich aendert: lastmod = Build-Datum. */
export const TAGESAKTUELL: readonly string[] = ["/gruender-events", "/gruender-chancen"];

/** Routen mit eigener Datumslogik (siehe oben); sie stehen nicht im lastmod-Manifest. */
export const EIGENE_DATUMSLOGIK: readonly string[] = ["/ratgeber", ...TAGESAKTUELL];

export const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  // Preisseite: steht hier, damit prerender.mjs sie rendert (Inhalt ohne JS im HTML).
  { path: "/preise", changefreq: "monthly", priority: "0.9" },
  { path: "/tools", changefreq: "weekly", priority: "0.9" },
  { path: "/guides", changefreq: "weekly", priority: "0.9" },
  { path: "/gratis-tools", changefreq: "weekly", priority: "0.9" },
  { path: "/vorlagen", changefreq: "weekly", priority: "0.9" },
  { path: "/businessplan-erstellen", changefreq: "weekly", priority: "0.8" },
  // Seit 22.11.2026 wieder eigene Seiten (Canonical lag bis dahin auf anwaltx.de, das eingestellt ist).
  { path: "/amazon-marken-freischaltung-widerspruch-generator", changefreq: "monthly", priority: "0.7" },
  { path: "/amazon-transparency-seriennummer-widerspruch-generator", changefreq: "monthly", priority: "0.7" },
  { path: "/gruendungskosten-rechner", changefreq: "weekly", priority: "0.8" },
  { path: "/rechtsform-finden", changefreq: "weekly", priority: "0.8" },
  { path: "/influencer", changefreq: "weekly", priority: "0.9" },
  { path: "/tiktok-shop", changefreq: "weekly", priority: "0.9" },
  { path: "/amazon-haendler", changefreq: "weekly", priority: "0.9" },
  { path: "/u18-gruenden", changefreq: "weekly", priority: "0.9" },
  { path: "/studenten-azubis", changefreq: "weekly", priority: "0.9" },
  { path: "/nebengewerbe", changefreq: "weekly", priority: "0.9" },
  { path: "/webseite-und-app", changefreq: "weekly", priority: "0.9" },
  { path: "/gruenden-ab-50", changefreq: "weekly", priority: "0.9" },
  { path: "/us-setup", changefreq: "weekly", priority: "0.9" },
  { path: "/freelancer-agentur", changefreq: "weekly", priority: "0.9" },
  { path: "/quiz", changefreq: "weekly", priority: "0.9" },
  { path: "/listicles", changefreq: "weekly", priority: "0.9" },
  { path: "/influencer-steuer-check", changefreq: "weekly", priority: "0.8" },
  { path: "/tiktok-shop-checkliste", changefreq: "weekly", priority: "0.8" },
  { path: "/pr-paket-rechner", changefreq: "weekly", priority: "0.8" },
  { path: "/ust-id-beantragen", changefreq: "weekly", priority: "0.8" },
  { path: "/elster-zertifikat-beantragen", changefreq: "weekly", priority: "0.8" },
  { path: "/gewerbe-abmelden", changefreq: "weekly", priority: "0.8" },
  { path: "/steuertermine-2027", changefreq: "weekly", priority: "0.8" },
  { path: "/kleinunternehmer-rechner", changefreq: "weekly", priority: "0.8" },
  { path: "/dauerfristverlaengerung", changefreq: "weekly", priority: "0.8" },
  { path: "/steuernummer-umrechner", changefreq: "weekly", priority: "0.8" },
  { path: "/ratgeber", changefreq: "daily", priority: "0.9" },
  // Lexikon-Hub; die Begriffe folgen als lexikonEntries aus src/data/lexikon/katalog.ts
  { path: "/lexikon", changefreq: "weekly", priority: "0.8" },
  // Büro-Kaufberatung: Hub; die Seiten folgen als bueroEntries aus src/data/buero/katalog.ts
  { path: "/buero", changefreq: "weekly", priority: "0.7" },
  { path: "/gruender-events", changefreq: "daily", priority: "0.8" },
  { path: "/gruender-chancen", changefreq: "daily", priority: "0.9" },
  { path: "/hackathon-starter-kit", changefreq: "monthly", priority: "0.7" },
  { path: "/startup-guthaben", changefreq: "weekly", priority: "0.8" },
  { path: "/ki-assistent", changefreq: "monthly", priority: "0.8" },
  { path: "/gruendungsberatung", changefreq: "daily", priority: "0.8" },
  { path: "/e-rechnung-lesen", changefreq: "monthly", priority: "0.8" },
  { path: "/pdf-in-e-rechnung-umwandeln", changefreq: "monthly", priority: "0.8" },
  { path: "/faq", changefreq: "monthly", priority: "0.6" },
  { path: "/kontakt", changefreq: "yearly", priority: "0.4" },
  { path: "/partner", changefreq: "monthly", priority: "0.6" },
  { path: "/impressum", changefreq: "yearly", priority: "0.2" },
  { path: "/datenschutz", changefreq: "yearly", priority: "0.2" },
  { path: "/agb", changefreq: "yearly", priority: "0.2" },
  // Muss in der Sitemap stehen: prerender.mjs zieht seine Routenliste genau
  // daraus. Fehlt die Seite hier, liefert sie Prüfern der Verkaufsplattformen
  // (CopeCart/Digistore24/elopage) eine leere Seite ohne JavaScript aus.
  { path: "/widerruf", changefreq: "yearly", priority: "0.2" },
  { path: "/vertrag-widerrufen", changefreq: "yearly", priority: "0.2" },
  { path: "/kuendigen", changefreq: "yearly", priority: "0.2" },
  { path: "/gruendungspaket", changefreq: "monthly", priority: "0.8" },
  // Vergleichsseite (Funnel 08.11.2026), indexierbar
  { path: "/vergleich/gruendung-selbst-steuerberater-gruenderx", changefreq: "monthly", priority: "0.7" },
];

// Tool-Landing-Slugs direkt aus der Single-Source-of-Truth (features.ts →
// LANDING_TOOLS wendet exakt dieselben live/beta+interne-Route-Filter an wie
// die /tools/:slug-Seiten), damit Sitemap und Seiten nie auseinanderlaufen.
// Vorlagen-Bibliothek (/vorlagen/:slug): öffentliche Seiten mit Vorschau,
// Download gegen bestätigte E-Mail. Quelle ist src/data/vorlagen/ (ein Eintrag
// je Vorlage), damit Sitemap und Seiten nie auseinanderlaufen.
export const vorlagenEntries: SitemapEntry[] = [
  // Kategorieseiten (/vorlagen/kategorie/<key>): eigene Landingpages je Themenfeld.
  ...VORLAGEN_KATEGORIEN.map((k) => ({
    path: `/vorlagen/kategorie/${k.key}`,
    changefreq: "weekly" as const,
    priority: "0.8",
  })),
  ...VORLAGEN.map((v) => ({
    path: `/vorlagen/${v.slug}`,
    changefreq: "monthly" as const,
    priority: "0.7",
  })),
];

export const toolEntries: SitemapEntry[] = LANDING_TOOLS.map((t) => ({
  path: `/tools/${t.slug}`,
  changefreq: "monthly",
  priority: "0.7",
}));

// Guide-Landings (/guides/:slug) — öffentliche Pitch-Seiten; der Guide-Inhalt
// selbst bleibt hinter der Paywall, daher hier nur die crawlbare Landing.
// Zusammengelegte Guides (301 auf den Ratgeber, siehe guideMerges.ts) fehlen.
export const guideEntries: SitemapEntry[] = GUIDE_LANDINGS.filter((g) => !isMergedGuide(g.slug)).map((g) => ({
  path: `/guides/${g.slug}`,
  changefreq: "monthly",
  priority: "0.7",
}));

// Lexikon (/lexikon/:slug): ein Eintrag je Begriff aus dem Katalog.
export const lexikonEntries: SitemapEntry[] = LEXIKON.map((b) => ({
  path: `/lexikon/${b.slug}`,
  changefreq: "monthly" as const,
  priority: "0.6",
}));

// Büro-Kaufberatung (/buero/:slug): ein Eintrag je Seite aus dem Katalog.
export const bueroEntries: SitemapEntry[] = BUERO.map((s) => ({
  path: `/buero/${s.slug}`,
  changefreq: "weekly" as const,
  priority: "0.6",
}));

// Quizze & Umfragen (/quiz/:slug, /umfrage/:slug)
export const quizEntries: SitemapEntry[] = QUIZZES.map((q) => ({
  path: `${q.routePrefix}/${q.slug}`,
  changefreq: "weekly" as const,
  priority: "0.8",
}));

// Listicles (/listicles/:slug)
export const listicleEntries: SitemapEntry[] = LISTICLES.map((l) => ({
  path: `/listicles/${l.slug}`,
  changefreq: "weekly" as const,
  priority: "0.8",
}));

/** Alle Routen der Sitemap ausser den Ratgebern, in Sitemap-Reihenfolge. */
/** Öffentlicher Anbieter-Vergleich: Übersicht + Kategorien mit mind. 3 Anbietern. */
export const anbieterEntries: SitemapEntry[] = [
  { path: "/anbieter", changefreq: "weekly", priority: "0.8" },
  ...INDEXIERBARE_KATEGORIEN.map((k) => ({ path: kategorieRoute(k.name), changefreq: "weekly" as const, priority: "0.7" })),
];

/** AEO-Konzeptseiten (08.12.2026): sachliche Antwortseiten mit Quellen. */
export const aeoEntries: SitemapEntry[] = [
  { path: "/was-ist-gruenderx", changefreq: "monthly", priority: "0.8" },
  { path: "/leistungen", changefreq: "monthly", priority: "0.8" },
  { path: "/vergleich/gruenderx-vs-gruender-de", changefreq: "monthly", priority: "0.6" },
  { path: "/vergleich/gruenderx-vs-excel", changefreq: "monthly", priority: "0.6" },
  { path: "/vergleich/gruenderx-vs-steuerberater", changefreq: "monthly", priority: "0.6" },
  { path: "/en", changefreq: "monthly", priority: "0.5" },
  { path: "/en/what-is-gruenderx", changefreq: "monthly", priority: "0.5" },
  { path: "/u18-gruenden/gewerbe-anmelden", changefreq: "monthly", priority: "0.7" },
  { path: "/gewerbe-anmelden", changefreq: "monthly", priority: "0.8" },
  ...GEWERBE_LAENDER.map((l) => ({ path: `/gewerbe-anmelden/${l.slug}`, changefreq: "monthly" as const, priority: "0.6" })),
];

export const festeRouten = (): SitemapEntry[] => [
  ...staticEntries,
  ...anbieterEntries,
  ...aeoEntries,
  ...quizEntries,
  ...listicleEntries,
  ...vorlagenEntries,
  ...toolEntries,
  ...guideEntries,
  ...lexikonEntries,
  ...bueroEntries,
];

function manifestLastmod(): Record<string, string> {
  const file = resolve("scripts/lastmod-manifest.json");
  if (!existsSync(file)) {
    console.warn("sitemap: scripts/lastmod-manifest.json fehlt – feste Routen ohne lastmod.");
    return {};
  }
  try {
    const roh = JSON.parse(readFileSync(file, "utf8")) as { routen?: Record<string, { lastmod?: string }> };
    const out: Record<string, string> = {};
    for (const [path, e] of Object.entries(roh.routen ?? {})) {
      if (e?.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(e.lastmod)) out[path] = e.lastmod;
    }
    return out;
  } catch (e) {
    console.warn("sitemap: lastmod-manifest.json nicht lesbar – feste Routen ohne lastmod.", e);
    return {};
  }
}

/** Setzt lastmod der festen Routen: Build-Datum nur fuer TAGESAKTUELL, sonst Manifest. */
function mitLastmod(items: SitemapEntry[], manifest: Record<string, string>): SitemapEntry[] {
  return items.map((e) => {
    if (TAGESAKTUELL.includes(e.path)) return { ...e, lastmod: today };
    const lastmod = manifest[e.path];
    return lastmod ? { ...e, lastmod } : { ...e };
  });
}

// Fetch published blog posts via Supabase REST (no schema knowledge needed at build time)
// Gibt null zurueck, wenn der Abruf scheitert -- NICHT [] ("es gibt keine
// Ratgeber"). Vorher entstand bei einem Fehler still eine Sitemap ohne alle
// Ratgeber, prerender.mjs prerenderte dann keinen einzigen, und live lieferten
// alle /ratgeber/* den SPA-Fallback mit dem Head der Startseite.
async function fetchBlogEntries(): Promise<SitemapEntry[] | null> {
  try {
    const r = await fetch(
      `${SUPABASE_URL}/rest/v1/blog_posts?select=slug,published_at,updated_at&status=eq.published&order=published_at.desc&limit=1000`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      },
    );
    if (!r.ok) {
      console.warn(`sitemap: blog fetch failed ${r.status}`);
      return null;
    }
    const rows = (await r.json()) as Array<{ slug: string; published_at: string; updated_at: string }>;
    // Ratgeber mit Canonical auf eine andere Domain (ratgeberKanonisch.ts) fehlen;
    // prerendert werden sie ueber EXTRA_ROUTES in prerender.mjs.
    return rows.filter((p) => !fremdKanonisch(p.slug)).map((p) => ({
      path: `/ratgeber/${p.slug}`,
      lastmod: (p.updated_at || p.published_at || today).slice(0, 10),
      changefreq: "weekly" as const,
      priority: "0.7",
    }));
  } catch (e) {
    console.warn("sitemap: blog fetch exception", e);
    return null;
  }
}

/** Ratgeber-Eintraege aus der bisherigen public/sitemap.xml (Rueckfall bei Abruffehler). */
function previousBlogEntries(): SitemapEntry[] {
  const file = resolve("public/sitemap.xml");
  if (!existsSync(file)) return [];
  const xml = readFileSync(file, "utf8");
  const out: SitemapEntry[] = [];
  for (const block of xml.split("<url>").slice(1)) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "";
    const path = loc.replace(BASE_URL, "");
    if (!path.startsWith("/ratgeber/")) continue;
    out.push({
      path,
      lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
      changefreq: "weekly",
      priority: "0.7",
    });
  }
  return out;
}

function generateSitemap(items: SitemapEntry[]) {
  const urls = items.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
  ].join("\n");
}

async function main() {
  const fetched = await fetchBlogEntries();
  let blogEntries: SitemapEntry[];
  if (fetched && fetched.length > 0) {
    blogEntries = fetched;
  } else {
    // Abruf gescheitert oder 0 veroeffentlichte Posts (ebenfalls verdaechtig):
    // Ratgeber aus der bisherigen Sitemap uebernehmen statt sie zu verlieren.
    const previous = previousBlogEntries();
    const grund = fetched ? "0 veröffentlichte Ratgeber geliefert" : "Ratgeber-Abruf fehlgeschlagen";
    if (previous.length > 0) {
      console.warn(`sitemap: ${grund} – übernehme ${previous.length} Ratgeber aus der bisherigen sitemap.xml`);
      blogEntries = previous;
    } else if (process.env.CI || process.env.VERCEL) {
      // Im Build lieber abbrechen (Vercel deployt dann nicht) als still alle
      // Ratgeber aus Sitemap und Prerender zu verlieren.
      console.error(`sitemap: ${grund} und keine bisherige Ratgeber-Liste – Build abgebrochen.`);
      process.exit(1);
    } else {
      console.warn(`sitemap: ${grund} – lokal ohne Ratgeber weiter.`);
      blogEntries = [];
    }
  }
  const manifest = manifestLastmod();
  const statisch = mitLastmod(staticEntries, manifest);
  const neuesterRatgeber = blogEntries.map((e) => e.lastmod ?? "").sort().pop();
  const hub = statisch.find((e) => e.path === "/ratgeber");
  if (hub && neuesterRatgeber) hub.lastmod = neuesterRatgeber;
  const entries = [
    ...statisch,
    ...mitLastmod(anbieterEntries, manifest),
    ...mitLastmod(aeoEntries, manifest),
    ...mitLastmod(quizEntries, manifest),
    ...mitLastmod(listicleEntries, manifest),
    ...mitLastmod(vorlagenEntries, manifest),
    ...mitLastmod(toolEntries, manifest),
    ...mitLastmod(guideEntries, manifest),
    ...mitLastmod(lexikonEntries, manifest),
    ...mitLastmod(bueroEntries, manifest),
    ...blogEntries,
  ];
  writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
  console.log(
    `sitemap.xml lastmod: ${entries.filter((e) => e.lastmod).length} von ${entries.length} (Manifest: ${Object.keys(manifest).length} Routen)`,
  );
  console.log(
    `sitemap.xml written: ${entries.length} entries (${staticEntries.length} static + ${anbieterEntries.length} anbieter + ${aeoEntries.length} aeo + ${vorlagenEntries.length} vorlagen + ${toolEntries.length} tools + ${guideEntries.length} guides + ${lexikonEntries.length} lexikon + ${bueroEntries.length} buero + ${blogEntries.length} ratgeber)`,
  );
}

// Im Normalfall (predev/prebuild) immer schreiben. Nur zwei Aufrufer importieren
// diese Datei allein wegen der Routenlisten und duerfen nichts schreiben:
// vitest (src/test/lastmodManifest.test.ts) und scripts/lastmod-aktualisieren.ts.
// Bewusst "schreiben, ausser …": Ein Build ohne frische Sitemap wuerde still die
// alte eingecheckte ausliefern, und der Prerender haengt an ihrer URL-Liste.
const nurRoutenlisten = !!process.env.VITEST || /lastmod-aktualisieren\.ts$/.test(process.argv[1] ?? "");
if (!nurRoutenlisten) {
  void main();
}
