/**
 * Freier Umsatzsteuer-Rechner auf /tools/ust-rechner (25.12.2026).
 * Sollwerte: amtliches Beispiel in Abschn. 15.4 Abs. 2 und 3 UStAE (149,95 € → 23,94 € / 126,01 €) und Abschn. 15.3
 * Abs. 4 UStAE (100.000 € + 19.000 €, Anzahlung 23.800 € enthält 3.800 €, Restzahlung 47.600 € enthält 7.600 €),
 * Faktoren 15,9664 und 6,5421; Sätze FR/IT/ES laut EU-Kommission, von Hand gerechnet mit Satz / (100 + Satz).
 */
import { Suspense } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it, vi } from "vitest";
import { MAX_CENT, formatCent, leseBetrag, rechnePositionen, rechneUst } from "@/lib/ustRechnung";
import { TOOL_FAQ } from "@/data/toolFaq";
import { TOOL_COPY } from "@/data/landingCopy";

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null }) }));
vi.mock("@/hooks/useAccess", () => ({ useAccess: () => ({ hasActiveSub: false, isAdmin: false }) }));
vi.mock("@/components/landing/Navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/landing/Footer", () => ({ Footer: () => null }));
vi.mock("@/components/StartAngebotButton", () => ({ StartAngebotButton: () => <button>Start</button> }));
import ToolLanding from "@/pages/ToolLanding";

const b = (cent: number, satz: Parameters<typeof rechneUst>[1]) => rechneUst(cent, satz, "brutto");

describe("ustRechnung", () => {
  it("rechnet die amtlichen Beispiele des UStAE nach (19 %)", () => {
    expect(b(14995, "de19")).toEqual({ netto: 12601, steuer: 2394, brutto: 14995 });
    expect(rechneUst(10_000_000, "de19", "netto")).toEqual({ netto: 10_000_000, steuer: 1_900_000, brutto: 11_900_000 });
    expect(b(2_380_000, "de19").steuer).toBe(380_000);
    expect(b(4_760_000, "de19").steuer).toBe(760_000);
  });

  it("trifft die amtlichen Faktoren 15,9664 und 6,5421", () => {
    expect(b(100_000_000, "de19").steuer).toBe(15_966_387);
    expect(b(100_000_000, "de7").steuer).toBe(6_542_056);
  });

  it("rechnet 7 % in beide Richtungen", () => {
    expect(b(10700, "de7")).toEqual({ netto: 10000, steuer: 700, brutto: 10700 });
    expect(b(11900, "de7")).toEqual({ netto: 11121, steuer: 779, brutto: 11900 });
  });

  it.each([
    ["fr20", 12000, 2000, 1667],
    ["it22", 12200, 2200, 1803],
    ["es21", 12100, 2100, 1736],
  ] as const)("%s: 100 € netto, glatter Bruttobetrag und 100 € brutto", (satz, brutto, steuer, ausHundert) => {
    expect(rechneUst(10000, satz, "netto")).toEqual({ netto: 10000, steuer, brutto });
    expect(b(brutto, satz)).toEqual({ netto: 10000, steuer, brutto });
    expect(b(10000, satz).steuer).toBe(ausHundert);
  });

  it("rundet bis 4 ab und ab 5 auf (Abschn. 14.5 Abs. 20 UStAE)", () => {
    expect(rechneUst(50, "de7", "netto").steuer).toBe(4); // 3,5
    expect(rechneUst(50, "de19", "netto").steuer).toBe(10); // 9,5
    expect(rechneUst(20, "de7", "netto").steuer).toBe(1); // 1,4
  });

  it("Netto plus Steuer ergibt immer Brutto, und Netto kommt über Brutto wieder zurück", () => {
    for (const satz of ["de19", "de7", "fr20", "it22", "es21"] as const)
      for (let c = 0; c < 20000; c += 7) {
        const v = rechneUst(c, satz, "netto");
        expect(v.netto + v.steuer).toBe(v.brutto);
        expect(b(v.brutto, satz).netto).toBe(c);
      }
    expect(Number.isSafeInteger(2 * MAX_CENT * 22 + 122)).toBe(true);
  });

  it("fasst Positionen je Steuersatz zusammen und nennt die Rundungsdifferenz", () => {
    const e = rechnePositionen([{ cent: 20000, satz: "de7" }, { cent: 5000, satz: "de19" }], "netto");
    expect(e.gruppen.map((g) => [g.satz, g.steuer])).toEqual([["de19", 950], ["de7", 1400]]);
    expect(e.summe).toEqual({ netto: 25000, steuer: 2350, brutto: 27350 });
    expect(e.rundungsdifferenz).toBe(0);
    const drei = rechnePositionen(Array(3).fill({ cent: 333, satz: "de19" }), "netto");
    expect(drei.summe.steuer).toBe(190);
    expect(drei.rundungsdifferenz).toBe(-1);
  });

  it("liest deutsche Beträge und weist Unlesbares zurück", () => {
    const soll: [string, number | null][] = [
      ["1.234,56", 123456], ["1234,5", 123450], ["1234.56", 123456], ["1.234", 123400], ["100 €", 10000], ["", 0], ["12,", 1200],
      ["-5", null], ["1,234.56", null], ["1,2345", null], ["abc", null], ["1.23.4", null], ["100000001", null],
    ];
    for (const [ein, aus] of soll) expect(leseBetrag(ein), ein).toBe(aus);
  });
});

describe("/tools/ust-rechner", () => {
  const zeig = async () => {
    const r = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/tools/ust-rechner"]}>
          <Suspense fallback={null}>
            <Routes><Route path="/tools/:slug" element={<ToolLanding />} /></Routes>
          </Suspense>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await screen.findByText("Umsatzsteuer jetzt berechnen", {}, { timeout: 20000 });
    await screen.findByText("Typische Fehler", {}, { timeout: 20000 });
    return r.container;
  };

  it("rechnet auf der Seite und behält das Abo-Angebot für die übrigen Fälle", async () => {
    const c = await zeig();
    const ergebnis = () => c.querySelector('#rechner [aria-live="polite"]')!.textContent!;
    expect(ergebnis()).toContain("119,00 €");
    const feld = screen.getByLabelText("Nettobetrag in €");
    fireEvent.click(screen.getByRole("button", { name: /Brutto zu netto/ }));
    fireEvent.change(feld, { target: { value: "149,95" } });
    expect(ergebnis()).toContain("126,01 €");
    expect(ergebnis()).toContain("23,94 €");
    fireEvent.change(feld, { target: { value: "abc" } });
    expect(ergebnis()).toContain("nicht lesbar");
    fireEvent.change(feld, { target: { value: "100" } });
    fireEvent.click(screen.getByRole("button", { name: /Position hinzufügen/ }));
    fireEvent.change(screen.getAllByLabelText("Bruttobetrag in €")[1], { target: { value: "107" } });
    expect(ergebnis()).toContain("184,03 €");
    fireEvent.click(screen.getByRole("button", { name: "Position 2 entfernen" }));
    expect(ergebnis()).toContain("84,03 €");
    expect(screen.getByTestId("tool-abo-start").textContent).toContain("§ 19, § 13b, OSS");
  }, 40000);

  it("hat genau ein H1 mit dem Suchwort, Quellen mit Stand, Links und genug Text", async () => {
    const c = await zeig();
    const h1 = [...c.querySelectorAll("h1")];
    expect(h1).toHaveLength(1);
    expect(h1[0].textContent).toContain("Umsatzsteuer-Rechner");
    const t = c.textContent!;
    expect(t).toContain("Quellen (Stand 25.12.2026)");
    expect(t).toContain("Keine Rechts- oder Steuerberatung");
    for (const z of ["/kleinunternehmer-rechner", "/ratgeber/oss-anmeldung", "/tools/ust-voranmeldung", "/ust-id-beantragen", "/tools/rechnungs-generator"])
      expect(c.querySelector(`a[href="${z}"]`), z).not.toBeNull();
    // Funnel-Link mit Herkunft (Tool-Gate), intern ohne utm
    expect(c.querySelector('a[href="/preise"][data-quelle="tool:ust-rechner"]')).not.toBeNull();
    // Zahlen im Fließtext gegen die Rechnung
    expect(b(10000, "de19").steuer).toBe(1597);
    expect(t).toContain("in 100 € brutto stecken 15,97 € Umsatzsteuer");
    expect(formatCent(11900 - rechneUst(11900, "de19", "netto").steuer)).toBe("96,39 €");
    expect(t).toContain("96,39 €");
    expect(t).toContain("273,50 €");
  }, 40000);

  it("Title, Description und FAQ passen zu Standard und Rechnung", () => {
    const copy = TOOL_COPY["ust-rechner"];
    expect(copy.seoTitle.length).toBeLessThanOrEqual(60);
    expect(copy.seoDescription.length).toBeGreaterThanOrEqual(120);
    expect(copy.seoDescription.length).toBeLessThanOrEqual(160);
    const faq = TOOL_FAQ["ust-rechner"];
    for (const f of faq) expect(f.a.split(/\s+/).length).toBeLessThanOrEqual(60);
    expect(faq[0].a).toContain(`${formatCent(b(10000, "de19").netto)} netto`);
    expect(faq[0].a).toContain(formatCent(b(10000, "de19").steuer));
    expect(faq[1].a).toContain(formatCent(b(11900, "de7").steuer));
    expect(faq[1].a).toContain(formatCent(b(11900, "de7").netto));
  });
});
