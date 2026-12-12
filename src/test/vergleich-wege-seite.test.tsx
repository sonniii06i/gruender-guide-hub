import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import VergleichWege from "@/pages/funnel/VergleichWege";
import { EST_HONORAR, EUER_HONORAR, EUER_HONORAR_50K, STBVV, STBVV_EST, VERGLEICH_STAND } from "@/data/vergleichWege";
import { formatEurCents } from "@/config/pricing";

// Vergleichsseite (Überarbeitung growth-lp 14.11.2026): Die Honorarspanne des Steuerberaters ist gerechnet,
// nicht getippt. Ändert sich die Verordnung, ändert man STBVV und die Seite zieht nach.
describe("/vergleich/gruendung-selbst-steuerberater-gruenderx", () => {
  it("rechnet die Einnahmenüberschussrechnung nach § 25 StBVV und Tabelle B", () => {
    expect(STBVV.mindestGegenstandswert).toBe(17500);
    expect(STBVV.volleGebuehrTabelleBCents).toBe(16600);
    expect(formatEurCents(EUER_HONORAR.nettoVon)).toBe("83,00 €");
    expect(formatEurCents(EUER_HONORAR.nettoBis)).toBe("498,00 €");
    expect(formatEurCents(EUER_HONORAR.bruttoVon)).toBe("98,77 €");
    expect(formatEurCents(EUER_HONORAR.bruttoBis)).toBe("592,62 €");
    // Tabelle B bis 50.000 € = 263 € (am 07.12.2026 gelesen)
    expect(formatEurCents(EUER_HONORAR_50K.nettoVon)).toBe("131,50 €");
    expect(formatEurCents(EUER_HONORAR_50K.nettoBis)).toBe("789,00 €");
  });

  it("rechnet das Beispiel Einkommensteuererklärung nach § 24 StBVV und Tabelle A", () => {
    expect(STBVV_EST.mindestGegenstandswert).toBe(8000);
    expect(STBVV_EST.volleGebuehrTabelleACents).toBe(112500);
    expect(formatEurCents(EST_HONORAR.nettoVon)).toBe("112,50 €");
    expect(formatEurCents(EST_HONORAR.nettoBis)).toBe("675,00 €");
  });

  it("zeigt Antwort zuerst, Stand, Kostentabelle, genau eine H1 und nur /start als Kauf-CTA", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter>
          <VergleichWege />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const text = container.textContent || "";
    expect(container.querySelectorAll("h1").length).toBe(1);
    expect(container.querySelector("h1")!.textContent).toMatch(/Nebengewerbe.*Steuerberater\?/);
    expect(text).toContain(`Stand: ${VERGLEICH_STAND.text}`);
    expect(text).toContain("83,00 € bis 498,00 € netto");
    expect(text).toContain("98,77 € bis 592,62 €");
    expect(text).toContain("Eigenes Produkt im Vergleich");
    expect(text).toContain("112,50 € bis 675,00 € netto");
    expect(text).toContain("§ 4 Abs. 3 StBerG");
    expect(container.querySelectorAll("table").length).toBe(2);
    const ctas = Array.from(container.querySelectorAll("a[data-track]")).map((a) => a.getAttribute("href"));
    expect(ctas.length).toBe(2);
    expect(ctas.every((h) => h === "/start")).toBe(true);
    expect(text).not.toMatch(/garantiert|stressfrei|steuerfrei|Steuern sparen|Testsieger|günstiger als/i);
  });

  it("ist von Startseite, Preisseite und Footer verlinkt und steht in der Sitemap", () => {
    const pfad = "/vergleich/gruendung-selbst-steuerberater-gruenderx";
    for (const f of ["src/components/landing/Comparison.tsx", "src/pages/Preise.tsx", "src/components/landing/Footer.tsx", "scripts/generate-sitemap.ts"]) {
      expect(readFileSync(f, "utf8"), f).toContain(pfad);
    }
  });
});
