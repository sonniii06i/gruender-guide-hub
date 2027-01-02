import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Suspense } from "react";
import { readFileSync } from "node:fs";
import ToolLanding from "@/pages/ToolLanding";
import { TOOL_TIEFE } from "@/data/toolTiefe";
import { TOOL_COPY as toolCopy } from "@/data/landingCopy.tools";
import { relatedToolsFor, relatedGuidesFor } from "@/lib/internalLinks";
import { GUIDE_INDEX_DATEN as GUIDES } from "@/data/guideIndex";

// Die Seite lädt das Werkzeug mit; abgefragt wird die stiftung ear erst beim Klick auf „Prüfen“, im Test nie.
// Tool-Seite /tools/weee-check als Textseite (growth-lp 12.12.2026): Persona Marketplace-Starter,
// Aufgabe „Pflichtregistrierungen in richtiger Reihenfolge erledigen, bevor gesperrt wird“.
const SLUG = "weee-check";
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

describe("/tools/weee-check", () => {
  it("hat Daten mit Stand, Primärquellen, Gebühren laut Verordnung und ohne Werbe-Superlative", () => {
    expect(t).toBeTruthy();
    expect(t.stand.iso).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(t.tabelle.zeilen).toHaveLength(8);
    expect(t.quellen.length).toBeGreaterThanOrEqual(12);
    expect(t.quellen.every((q) => q.href.startsWith("https://"))).toBe(true);
    const alles = JSON.stringify(t);
    expect(alles).not.toMatch(/garantiert|rechtssicher|Testsieger|die Nr\. ?1|tausende|in 2 Minuten|Abmahnung/i);
    // Gebühren aus dem Gebührenverzeichnis (Nr. 1.1, 1.2, 1.5), netto laut stiftung ear, brutto daneben.
    const kosten = t.kosten.text.join(" ");
    for (const z of ["8,60 €", "32,80 €", "2,70 €", "142,50 €", "169,58 €", "133,90 €", "netto"]) expect(kosten).toContain(z);
    expect(alles).toContain("§ 8 Abs. 5 ElektroG");
    expect(alles).toContain("100.000 €");
    const preis = t.einwaende.punkte.find((p) => /kostet/.test(p.q))!.a;
    expect(preis).toContain("64,99 €");
    expect(preis).toContain("inklusive Umsatzsteuer");
  });

  it("Rechnung im Gebührenbeispiel stimmt", () => {
    expect(Math.round((4 * 32.8 + 2.7) * 100) / 100).toBe(133.9);
    expect(Math.round((133.9 + 8.6) * 100) / 100).toBe(142.5);
    expect(Math.round(142.5 * 1.19 * 100 + 1e-6) / 100).toBe(169.58);
  });

  it("Titel und Beschreibung halten die Längen des Indexierungs-Standards und nennen das Kundenwort", () => {
    const c = toolCopy[SLUG];
    expect(c.seoTitle.length).toBeLessThanOrEqual(60);
    expect(c.seoDescription.length).toBeGreaterThanOrEqual(120);
    expect(c.seoDescription.length).toBeLessThanOrEqual(160);
    expect(c.seoTitle).toContain("WEEE-Nummer");
    expect(c.seoTitle).toContain("EAR-Register");
    expect(JSON.stringify(c)).not.toMatch(/Abmahnung|Jeder ungeprüfte Artikel/);
  });

  it("zeigt das Werkzeug, darunter Antwort, Stand, Fall-Tabelle, Quellen und genau eine H1", async () => {
    const { container } = seite();
    await waitFor(() => expect(container.querySelector("h1")).toBeTruthy(), { timeout: 5000 });
    expect(container.querySelectorAll("h1").length).toBe(1);
    expect(container.querySelector("h1")!.textContent).toBe(t.h1);
    const text = container.textContent || "";
    expect(text).toContain("Marke jetzt prüfen: kostenlos und ohne Anmeldung");
    expect(text).not.toContain("Die Rechnung läuft komplett in deinem Browser");
    expect(text).toContain(t.antwort.frage);
    expect(text).toContain(`Stand: ${t.stand.text}`);
    expect(text).toContain("Acht Fälle");
    for (const z of t.tabelle.zeilen) expect(text).toContain(z.feld);
    expect(text).not.toContain("Vordruck GewA 1Acht"); // eigene Überzeile statt der des Wizards
    expect(container.querySelector("#rechner")).toBeTruthy();
    expect(container.querySelectorAll('a[href^="https://www.gesetze-im-internet.de/"]').length).toBeGreaterThanOrEqual(7);
    expect(container.querySelector('a[href="https://www.ear-system.de/ear-verzeichnis/hersteller"]')).toBeTruthy();
    await waitFor(() => expect(container.querySelector("#weee-marke")).toBeTruthy(), { timeout: 5000 });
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

  it("Werkzeug läuft im Dashboard weiter mit Rahmen, auf der Landing ohne", () => {
    const code = readFileSync("src/pages/WeeeCheck.tsx", "utf8");
    expect(code).toContain("if (!rahmen) return inhalt;");
    expect(code).toContain("<CockpitShell");
    const landing = readFileSync("src/pages/ToolLanding.tsx", "utf8");
    expect(landing).toContain('"weee-check": lazy(() => import("./WeeeCheck.tsx"))');
  });

  it("Guide WEEE-Registrierung und Tool-Seite verlinken sich", () => {
    const g = GUIDES.find((x) => x.slug === "weee-registrierung")!;
    expect(g).toBeTruthy();
    const tools = relatedToolsFor({ text: `${g.title} ${g.tagline} ${g.outcome}` }, 4);
    expect(tools.map((x) => x.slug)).toContain(SLUG);
    const c = toolCopy[SLUG];
    const guides = relatedGuidesFor({ text: `WEEE / EAR-Register-Check ${c.seoDescription}`, topic: "ecommerce" }, 4);
    expect(guides.map((x) => x.slug)).toContain("weee-registrierung");
  });
});
