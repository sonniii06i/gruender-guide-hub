/**
 * Funnel-Lauf 18.12.2026: Auf Abo-Tool-Seiten führte „Tool öffnen“ ausgeloggt nur zur Mitglieder-Wand.
 * Jetzt steht das Startangebot direkt auf der Seite (nur ausgeloggt), Kopf- und Schluss-Knöpfe tragen
 * Klicknamen, und Absturz-Ereignisse nennen eine bereinigte Kurzmeldung.
 */
import { Suspense } from "react";
import { render, screen, within } from "@testing-library/react";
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
import { ersteKomponente, fehlerText } from "@/utils/analytics";

// Die Landing-Daten laden per import.meta.glob und suspenden → auf die Überschrift warten.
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

describe("Startangebot auf Abo-Tool-Seiten", () => {
  it("ausgeloggt: Kasten mit Startangebot und Gratis-Ausweg, Klicknamen je Tool", async () => {
    auth.user = null;
    await zeig("mahnung");
    const k = screen.getByTestId("tool-abo-start");
    expect(k).toHaveTextContent("„Mahnungs-Generator\" gehört zum GründerX-Abo");
    expect(k.querySelector('[data-cta="tool-start:mahnung:start1"]')).not.toBeNull();
    expect(within(k).getByRole("link", { name: "Gratis-Tools" })).toHaveAttribute("href", "/gratis-tools");
  });
  it("eingeloggt: kein Kasten", async () => {
    auth.user = { id: "x" };
    await zeig("mahnung");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Mahnungs-Generator");
    expect(screen.queryByTestId("tool-abo-start")).toBeNull();
    auth.user = null;
  });
  it("freie Tools behalten ihren eigenen Kasten", async () => {
    await zeig("weee-check");
    expect(screen.getAllByText(/Kostenlos prüfen|Kostenlos rechnen/, { selector: "a" }).length).toBeGreaterThan(0);
    expect(screen.queryByTestId("tool-abo-start")).toBeNull();
  });
  it("Kopf und Schluss tragen Klicknamen mit Ziel, „Tool öffnen“ wird messbar", async () => {
    await zeig("mahnung");
    const namen = [...document.querySelectorAll("a[data-cta^='tool-']")].map((a) => a.getAttribute("data-cta"));
    expect(namen).toEqual(expect.arrayContaining(["tool-oben:/preise", "tool-oben:/cockpit/mahnung", "tool-unten:/preise", "tool-unten:/cockpit/mahnung"]));
  });
});

describe("Absturz-Meldung", () => {
  it("entfernt Adressen, Links und Ziffernfolgen und kürzt", () => {
    expect(fehlerText("Cannot read properties of undefined (reading 'map') max@muster.de https://x.de/a?b=1 12345")).toBe(
      "Cannot read properties of undefined (reading 'map') <mail> <url> #",
    );
    expect(fehlerText("x".repeat(300))).toHaveLength(100);
  });
  it("liest die innerste Komponente aus Chrome- und Safari-Stacks", () => {
    expect(ersteKomponente("\n    at AuthForm (https://gruenderx.de/a.js:1:2)\n    at Auth")).toBe("AuthForm");
    expect(ersteKomponente("AuthForm@https://gruenderx.de/a.js:1:2\nAuth@…")).toBe("AuthForm");
    expect(ersteKomponente(undefined)).toBe("");
  });
});
