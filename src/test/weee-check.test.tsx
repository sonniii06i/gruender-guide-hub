/** Erklärtext auf /tools/weee-check (28.12.2026): Gebühren gegen die Beispiele der stiftung ear, Links, Quellen. */
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ToolLanding from "@/pages/ToolLanding";
import { weeeKosten } from "@/lib/weeeGebuehren";

describe("weeeKosten", () => {
  it("trifft die veröffentlichten Rechenbeispiele der stiftung ear", () => {
    expect(weeeKosten(5, "b2c")).toMatchObject({ einmalig: 4750, jaehrlich: 15020 });
    expect(weeeKosten(1, "b2b")).toMatchObject({ einmalig: 2840, jaehrlich: 13120 });
    expect(weeeKosten(1, "b2c")).toEqual({ einmalig: 950, jaehrlich: 13500, erstesJahr: 14450, erstesJahrBrutto: 17196 });
  });
});

describe("/tools/weee-check", () => {
  it("zeigt Check-Einstieg, genau ein H1, Kosten, Quellen mit Stand und die nächsten Schritte", async () => {
    const { container: c } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/tools/weee-check"]}>
          <Suspense fallback={null}>
            <Routes><Route path="/tools/:slug" element={<ToolLanding />} /></Routes>
          </Suspense>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await screen.findByText("Wie registriere ich mich bei der stiftung ear?", {}, { timeout: 20000 });
    const t = c.textContent!.replace(/\u00a0/g, " ");
    expect(c.querySelectorAll("h1")).toHaveLength(1);
    expect(t).toContain("Kostenlos prüfen");
    expect(t).toContain("144,50 €");
    expect(t).toContain("171,96 €");
    expect(t).toContain("Quellen (Stand 28.12.2026)");
    expect(t).toContain("Keine Rechts- oder Steuerberatung");
    for (const z of ["/guides/weee-registrierung", "/ratgeber/lucid-verpackungsregister-anmelden", "/tools/ce-rohs"])
      expect(c.querySelector(`a[href="${z}"]`), z).not.toBeNull();
  }, 40000);
});
