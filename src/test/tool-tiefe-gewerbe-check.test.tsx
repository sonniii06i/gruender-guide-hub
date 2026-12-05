import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Suspense } from "react";
import { readFileSync } from "node:fs";
import ToolLanding from "@/pages/ToolLanding";
import { TOOL_TIEFE } from "@/data/toolTiefe";
import { TOOL_COPY as toolCopy } from "@/data/landingCopy.tools";
import { relatedToolsFor } from "@/lib/internalLinks";
import { ZIELGRUPPEN } from "@/data/zielgruppen";
import { GUIDE_INDEX_DATEN as GUIDES } from "@/data/guideIndex";

// Tool-Seite /tools/gewerbe-check als Textseite (growth-lp 05.12.2026): Persona Feierabend-Händler,
// Aufgabe „Klären, ob Verkäufe schon ein Gewerbe sind“.
const SLUG = "gewerbe-check";
const t = TOOL_TIEFE[SLUG];

const seite = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/tools/${SLUG}`]}>
        <Suspense fallback={<p>lädt</p>}>
          <Routes>
            <Route path="/tools/:slug" element={<ToolLanding />} />
          </Routes>
        </Suspense>
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("/tools/gewerbe-check", () => {
  it("hat Daten mit Stand, Primärquellen, ehrlichem Preis und ohne Werbe-Superlative", () => {
    expect(t).toBeTruthy();
    expect(t.stand.iso).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(t.tabelle.zeilen).toHaveLength(7);
    expect(t.quellen.length).toBeGreaterThanOrEqual(12);
    expect(t.quellen.every((q) => q.href.startsWith("https://"))).toBe(true);
    const preis = t.einwaende.punkte.find((p) => /kostet/.test(p.q))!.a;
    expect(preis).toContain("64,99 €");
    expect(preis).toContain("inklusive Umsatzsteuer");
    const alles = JSON.stringify(t);
    expect(alles).not.toMatch(/garantiert|rechtssicher|Steuerberatung inklusive|Testsieger|die Nr\. ?1|tausende|in 2 Minuten/i);
    // Die Plattform-Meldeschwelle ist keine Gewerbegrenze, und es gibt keine feste Zahl an Verkäufen.
    expect(alles).toContain("§ 4 Abs. 5 Nr. 4");
    expect(alles).not.toMatch(/3\+ Wiederholungen/);
  });

  it("Werkzeug nennt keine erfundene Verkaufszahl mehr", () => {
    const code = readFileSync("src/pages/GewerbeCheck.tsx", "utf8");
    expect(code).not.toMatch(/3\+ Wiederholungen/);
    expect(code).toContain("Eine feste Zahl an Verkäufen nennt das Gesetz nicht.");
  });

  it("Titel und Beschreibung halten die Längen des Indexierungs-Standards", () => {
    const c = toolCopy[SLUG];
    expect(c.seoTitle.length).toBeLessThanOrEqual(60);
    expect(c.seoDescription.length).toBeGreaterThanOrEqual(120);
    expect(c.seoDescription.length).toBeLessThanOrEqual(160);
    expect(JSON.stringify(c)).not.toMatch(/in 2 Minuten|oft Jahre später/);
  });

  it("zeigt Antwort zuerst, Stand, Fall-Tabelle, Quellen und genau eine H1", async () => {
    const { container } = seite();
    await waitFor(() => expect(container.querySelector("h1")).toBeTruthy(), { timeout: 5000 });
    expect(container.querySelectorAll("h1").length).toBe(1);
    expect(container.querySelector("h1")!.textContent).toBe(t.h1);
    const text = container.textContent || "";
    expect(text).toContain(t.antwort.frage);
    expect(text).toContain(`Stand: ${t.stand.text}`);
    expect(text).toContain("Sieben Fälle");
    for (const z of t.tabelle.zeilen) expect(text).toContain(z.feld);
    expect(text).toContain("24.500 €");
    expect(text).not.toContain("Vordruck GewA 1Sieben"); // eigene Überzeile statt der des Wizards
    expect(container.querySelector('a[href="/forms/gewa1.pdf"]')).toBeTruthy();
    expect(container.querySelectorAll('a[href^="https://www.gesetze-im-internet.de/"]').length).toBeGreaterThanOrEqual(12);
  });

  it("setzt Titel, Canonical und JSON-LD mit WebPage (Stand, Autor) und allen Fragen", async () => {
    seite();
    await waitFor(() => expect(document.title).toBe(toolCopy[SLUG].seoTitle), { timeout: 5000 });
    const canon = document.head.querySelectorAll('link[rel="canonical"]');
    expect(canon.length).toBe(1);
    expect(canon[0].getAttribute("href")).toBe(`https://gruenderx.de/tools/${SLUG}`);
    const ld = Array.from(document.head.querySelectorAll('script[type="application/ld+json"]')).flatMap((s) => {
      const j = JSON.parse(s.textContent || "null");
      return Array.isArray(j) ? j : [j];
    });
    const web = ld.find((x) => x["@type"] === "WebPage");
    expect(web.dateModified).toBe(t.stand.iso);
    expect(web.author.name).toBe("Sonni Buttke");
    const faq = ld.find((x) => x["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(t.faq.length + 1);
  });

  it("wird vom Freiberufler-Guide und von /nebengewerbe verlinkt", () => {
    // Kontext wie in GuideLanding: Titel, Tagline und Ergebnis des Guides (dort landen die GSC-Anfragen „ohne gewerbeschein“).
    const g = GUIDES.find((x) => x.slug === "freiberufler-anmelden")!;
    const tools = relatedToolsFor({ text: `${g.title} ${g.tagline} ${g.outcome}` }, 4);
    expect(tools.map((x) => x.slug)).toContain(SLUG);
    const neben = ZIELGRUPPEN.find((z) => z.slug === "nebengewerbe")!;
    expect(neben.tools.map((x) => x.slug)).toContain(SLUG);
  });
});
