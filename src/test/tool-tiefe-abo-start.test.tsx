/**
 * growth-lp 19.12.2026: Zusammenführung der Textteile (Freigaben 427/486) mit dem Startangebot aus dem Funnel-Lauf 18.12.
 * Abo-Tool-Seiten mit Textteil zeigen ausgeloggt beides: erst den Startangebot-Kasten, darunter Kurzantwort und Quellen.
 * Eingeloggt bleibt nur der Textteil. Freie Tools mit Textteil (WEEE-Check) bekommen keinen Abo-Kasten.
 */
import { Suspense } from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it, vi } from "vitest";

const auth = vi.hoisted(() => ({ user: null as null | { id: string } }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => auth }));
vi.mock("@/hooks/useAccess", () => ({ useAccess: () => ({ hasActiveSub: false, isAdmin: false }) }));
vi.mock("@/components/landing/Navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/landing/Footer", () => ({ Footer: () => null }));
vi.mock("@/components/StartAngebotButton", () => ({
  StartAngebotButton: ({ cta }: { cta: string }) => <button data-cta={cta}>7 Tage für 1 € testen</button>,
}));

import ToolLanding from "@/pages/ToolLanding";

const zeig = async (slug: string) => {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/tools/${slug}`]}>
        <Suspense fallback={null}>
          <Routes><Route path="/tools/:slug" element={<ToolLanding />} /></Routes>
        </Suspense>
      </MemoryRouter>
    </HelmetProvider>,
  );
  await screen.findByRole("heading", { level: 1 });
};

describe("Textteil und Startangebot zusammen", () => {
  for (const [slug, h1] of [
    ["gewerbeanmeldung-wizard", "Gewerbeanmeldung ausfüllen: der Wizard für den GewA 1"],
    ["gewerbe-check", "Brauche ich ein Gewerbe, wenn ich nebenbei verkaufe?"],
  ] as const) {
    it(`${slug}: ausgeloggt Kasten vor der Kurzantwort, eingeloggt nur der Textteil`, async () => {
      auth.user = null;
      await zeig(slug);
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(h1);
      const kasten = screen.getByTestId("tool-abo-start");
      const kurz = document.getElementById("kurzantwort");
      expect(kurz).not.toBeNull();
      expect(kasten.compareDocumentPosition(kurz!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(document.getElementById("quellen")).not.toBeNull();
    });
  }
  it("eingeloggt: Textteil ohne Kasten", async () => {
    auth.user = { id: "x" };
    await zeig("gewerbeanmeldung-wizard");
    expect(screen.queryByTestId("tool-abo-start")).toBeNull();
    expect(document.getElementById("kurzantwort")).not.toBeNull();
    auth.user = null;
  });
  it("WEEE-Check (frei) mit Textteil, ohne Abo-Kasten", async () => {
    await zeig("weee-check");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("WEEE-Nummer prüfen");
    expect(document.getElementById("kurzantwort")).not.toBeNull();
    expect(screen.queryByTestId("tool-abo-start")).toBeNull();
  });
});
