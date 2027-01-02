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
    expect(weeeKosten(5, "b2c")).toMatchObject({ einmalig: 4300, jaehrlich: 14470 });
    expect(weeeKosten(1, "b2b")).toMatchObject({ einmalig: 3410, jaehrlich: 13120 });
    expect(weeeKosten(1, "b2c")).toEqual({ einmalig: 860, jaehrlich: 13390, erstesJahr: 14250, erstesJahrBrutto: 16958 });
  });
});

describe("/tools/weee-check", () => {
  it("zeigt den Check, genau ein H1, Kosten, Meldepflichten, Quellen mit Stand und die nächsten Schritte", async () => {
    const { container: c } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/tools/weee-check"]}>
          <Suspense fallback={null}>
            <Routes><Route path="/tools/:slug" element={<ToolLanding />} /></Routes>
          </Suspense>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await screen.findByText("So bekommst du eine eigene WEEE-Nummer", { selector: "h2 *, h2" }, { timeout: 20000 });
    const t = c.textContent!.replace(/\u00a0/g, " ");
    expect(c.querySelectorAll("h1")).toHaveLength(1);
    expect(t).toContain("Marke jetzt prüfen: kostenlos und ohne Anmeldung");
    expect(t).toContain("142,50 €");
    expect(t).toContain("169,58 €");
    expect(t).toContain("187,70 €");
    expect(t).toContain("165,30 €");
    expect(t).toContain("bis zum 15. des Folgemonats");
    expect(t).toContain("Stand: 2. Januar 2027");
    expect(t).toContain("ersetzt keine Steuer- oder Rechtsberatung");
    for (const z of ["/guides/weee-registrierung", "/ratgeber/lucid-verpackungsregister-anmelden", "/tools/ce-rohs"])
      expect(c.querySelector(`a[href="${z}"]`), z).not.toBeNull();
  }, 40000);
});
