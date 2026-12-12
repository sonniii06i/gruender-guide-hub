/**
 * Funnel-Lauf 11.12.2026: Sackgassen nach Vorlagen-Download und im Ratgeber.
 * Jeder Anschluss führt auf eine öffentliche Seite, jede Vorlage hat zwei verschiedene, und der Kasten
 * erscheint dort, wo geladen wurde (Kopf oder Seitenleiste).
 */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null }) }));
vi.mock("@/hooks/useAccess", () => ({ useAccess: () => ({ hasActiveSub: false, isAdmin: false }) }));
vi.mock("@/components/landing/Navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/landing/Footer", () => ({ Footer: () => null }));
vi.mock("@/components/vorlagen/VorlagenGateDialog", () => ({ VorlagenGateDialog: () => null }));
vi.mock("@/components/StartAngebotButton", () => ({
  StartAngebotButton: ({ cta }: { cta: string }) => <button data-cta={cta}>7 Tage für 1 € testen</button>,
}));
vi.mock("@/lib/vorlagen/export", () => ({
  vorlageAlsPdf: vi.fn(), vorlageAlsText: vi.fn(), vorlageAlsWord: vi.fn(() => Promise.resolve()), vorlageKopieren: vi.fn(() => Promise.resolve(true)),
}));

import VorlageDetail from "@/pages/VorlageDetail";
import { anschlussFuerVorlage, RATGEBER_ANSCHLUSS, VORLAGEN_ANSCHLUSS, VORLAGEN_ANSCHLUSS_SLUG } from "@/data/anschluss";
import { VORLAGEN, VORLAGE_BY_SLUG } from "@/data/vorlagen";

const sitemap = new Set(
  [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/gruenderx\.de([^<]*)<\/loc>/g)].map((m) => m[1]),
);

describe("Anschluss-Daten", () => {
  it("alle Ziele stehen in der Sitemap", () => {
    const ziele = [
      ...Object.values(VORLAGEN_ANSCHLUSS).flat(), ...Object.values(VORLAGEN_ANSCHLUSS_SLUG).flat(), ...Object.values(RATGEBER_ANSCHLUSS),
    ].map((a) => a.to);
    expect(ziele.filter((z) => !sitemap.has(z))).toEqual([]);
  });
  it("jede Vorlage hat zwei verschiedene Anschlüsse, kein Sondereintrag ohne Vorlage", () => {
    for (const v of VORLAGEN) {
      const [a, b] = anschlussFuerVorlage(v.slug, v.kategorie);
      expect(a.to, v.slug).not.toBe(b.to);
    }
    expect(Object.keys(VORLAGEN_ANSCHLUSS_SLUG).filter((s) => !VORLAGE_BY_SLUG[s])).toEqual([]);
  });
  it("kein Ratgeber verweist auf sich selbst, jeder Eintrag gehört zu einem Ratgeber", () => {
    for (const [slug, a] of Object.entries(RATGEBER_ANSCHLUSS)) {
      expect(a.to).not.toBe(`/ratgeber/${slug}`);
      expect(sitemap.has(`/ratgeber/${slug}`), slug).toBe(true);
    }
  });
  it("der Ratgeber-Kasten verspricht keine Gratis-Tools gegen Konto mehr", () => {
    expect(readFileSync("src/pages/RatgeberPost.tsx", "utf8")).not.toContain("bekommst du mit dem kostenlosen Konto");
  });
});

describe("Kasten nach dem Download", () => {
  const zeig = async () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/vorlagen/kaufvertrag-firmenwagen"]}>
          <Routes><Route path="/vorlagen/:slug" element={<VorlageDetail />} /></Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await screen.findByRole("button", { name: /Als Text/ });
  };
  const klick = async (cta: string) => act(async () => { fireEvent.click(document.querySelector(`[data-cta="${cta}"]`)!); });

  it("Kopf-Knopf: Kasten im Kopf mit Kfz-Thema und Klicknamen", async () => {
    await zeig();
    expect(screen.queryByTestId("vorlage-weiter")).toBeNull();
    await klick("vorlage-laden:text");
    const k = screen.getByTestId("vorlage-weiter");
    expect(k.closest("aside")).toBeNull();
    expect(within(k).getByRole("link", { name: /1-%-Regel oder Fahrtenbuch/ })).toHaveAttribute("data-cta", "vorlage-danach:/tools/kfz-optimizer");
    expect(k.querySelector('[data-cta="vorlage-weiter:start1"]')).not.toBeNull();
  });
  it("Seitenleiste: genau ein Kasten, und zwar in der Seitenleiste", async () => {
    await zeig();
    await klick("vorlage-laden-seite:text");
    expect(screen.getAllByTestId("vorlage-weiter")).toHaveLength(1);
    expect(screen.getByTestId("vorlage-weiter").closest("aside")).not.toBeNull();
  });
});
