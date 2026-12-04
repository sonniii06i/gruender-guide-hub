/**
 * Funnel-Lauf 04.12.2026: zwei Fehlerklassen, je ein Wächter.
 *
 *  1. Browser-Übersetzung ersetzt Textknoten durch <font>. Wechselt danach ein Geschwister-Symbol
 *     (Schloss → Lade-Kreisel), warf React NotFoundError und die ganze Seite fiel auf die Fehlerseite.
 *     Belegt am 02.12.: ein übersetzter Besucher, fünf komplette Neuladen zwischen Registrierung und Kasse,
 *     zwei ungenutzte Stripe-Sessions. installiereUebersetzungSchutz() fängt das ab.
 *  2. Die Abo-Wand (PaywallGate) bot ohne Abo „Zurück zur Übersicht“ → /dashboard an. Das Dashboard
 *     liegt selbst hinter der Wand, der Knopf führte im Kreis.
 */
import { describe, expect, it, vi, beforeAll } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { useState } from "react";

vi.mock("@/hooks/useAccess", () => ({
  useAccess: () => ({ loading: false, hasActiveSub: false, isAdmin: false, error: null, known: true, refresh: vi.fn() }),
}));
vi.mock("@/components/StartAngebotButton", () => ({ StartAngebotButton: () => null }));
vi.mock("@/lib/iosApp", () => ({ isGruenderXIosApp: () => false }));

import { installiereUebersetzungSchutz, seiteIstUebersetzt } from "@/lib/uebersetzungSchutz";
import { PaywallGate } from "@/components/PaywallGate";

const Kreisel = () => <svg data-testid="kreisel" />;
const Schloss = () => <svg data-testid="schloss" />;

// Gleiches Muster wie der Knopf auf /checkout und /auth: Symbol je nach busy, nackter Text, Pfeil nur ohne busy.
function KassenKnopf() {
  const [busy, setBusy] = useState(false);
  return (
    <button onClick={() => setBusy(true)}>
      {busy ? <Kreisel /> : <Schloss />}
      {"7 Tage für 1,00 € starten"}
      {!busy && <svg data-testid="pfeil" />}
    </button>
  );
}

// So arbeitet Chrome-/Google-Übersetzen: Textknoten raus, <font><font>Übersetzung</font></font> rein.
function uebersetzen(root: Element) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texte: Text[] = [];
  while (w.nextNode()) texte.push(w.currentNode as Text);
  for (const t of texte) {
    const aussen = document.createElement("font");
    const innen = document.createElement("font");
    innen.textContent = "Commencez 7 jours pour 1,00 €";
    aussen.appendChild(innen);
    t.parentNode!.replaceChild(aussen, t);
  }
}

describe("Browser-Übersetzung lässt React nicht abstürzen", () => {
  const meldungen: string[] = [];
  beforeAll(() => {
    installiereUebersetzungSchutz((art) => meldungen.push(art));
    installiereUebersetzungSchutz(() => meldungen.push("doppelt")); // zweiter Aufruf ändert nichts
  });

  it("Klick nach Übersetzung: Knopf bleibt stehen, Kreisel erscheint, Übersetzung bleibt", () => {
    const { container } = render(<KassenKnopf />);
    uebersetzen(container);
    act(() => {
      fireEvent.click(container.querySelector("button")!);
    });
    const knopf = container.querySelector("button");
    expect(knopf).not.toBeNull();
    expect(screen.getByTestId("kreisel")).toBeTruthy();
    expect(screen.queryByTestId("schloss")).toBeNull();
    expect(screen.queryByTestId("pfeil")).toBeNull();
    expect(knopf!.textContent).toContain("Commencez");
    expect(meldungen).toEqual(["insertBefore"]); // einmal je Seitenaufruf, nicht doppelt installiert
  });

  it("ohne Übersetzung bleibt die Reihenfolge exakt wie von React gewollt", () => {
    const { container } = render(<KassenKnopf />);
    act(() => {
      fireEvent.click(container.querySelector("button")!);
    });
    const kinder = Array.from(container.querySelector("button")!.childNodes);
    expect((kinder[0] as Element).getAttribute("data-testid")).toBe("kreisel");
    expect(kinder[1].textContent).toBe("7 Tage für 1,00 € starten");
    expect(kinder).toHaveLength(2);
  });

  it("removeChild auf einen fremden Knoten wirft nicht mehr, echtes Entfernen geht weiter", () => {
    const a = document.createElement("div");
    const b = document.createElement("div");
    const kind = document.createElement("span");
    b.appendChild(kind);
    expect(() => a.removeChild(kind)).not.toThrow();
    expect(kind.parentNode).toBe(b);
    b.removeChild(kind);
    expect(kind.parentNode).toBeNull();
  });

  it("erkennt die Übersetzungs-Klasse an <html>", () => {
    expect(seiteIstUebersetzt()).toBe(false);
    document.documentElement.classList.add("translated-ltr");
    expect(seiteIstUebersetzt()).toBe(true);
    document.documentElement.classList.remove("translated-ltr");
  });

  it("main.tsx installiert den Schutz vor dem ersten Render", async () => {
    const { readFileSync } = await import("node:fs");
    const main = readFileSync("src/main.tsx", "utf8");
    const schutz = main.indexOf("installiereUebersetzungSchutz(");
    expect(schutz).toBeGreaterThan(0);
    expect(schutz).toBeLessThan(main.indexOf("createRoot(rootEl"));
    expect(schutz).toBeLessThan(main.indexOf("hydrateRoot(rootEl"));
  });
});

describe("Abo-Wand führt nicht im Kreis", () => {
  it("ohne Abo kein Link aufs gesperrte Dashboard, dafür Gratis-Tools und Plan-Wahl", () => {
    render(
      <MemoryRouter>
        <PaywallGate title="Dashboard">
          <p>geheim</p>
        </PaywallGate>
      </MemoryRouter>,
    );
    expect(screen.queryByText("geheim")).toBeNull();
    const ziele = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(ziele).not.toContain("/dashboard");
    const gratis = screen.getByRole("link", { name: "Kostenlose Tools öffnen" });
    expect(gratis.getAttribute("href")).toBe("/gratis-tools");
    expect(gratis.getAttribute("data-cta")).toBe("paywall:gratis-tools");
    expect(screen.getByRole("link", { name: /Direkt Plan wählen/ }).getAttribute("data-cta")).toBe("paywall:plan-waehlen");
  });
});

describe("Nachzug Vorschlag 2 vom 27.11.", () => {
  it("PDF-in-E-Rechnung zeigt Rückkehrern keinen Kasten „Nutzung aufgebraucht“ mehr (Tool ist frei)", async () => {
    const { readFileSync } = await import("node:fs");
    const quelle = readFileSync("src/pages/PdfInERechnung.tsx", "utf8");
    expect(quelle).not.toMatch(/<TrialUpsell[^>]*variant="spent"/);
  });

  it("Plan-Optionen der Kaufansicht tragen einen Klicknamen", async () => {
    const { readFileSync } = await import("node:fs");
    const quelle = readFileSync("src/pages/Auth.tsx", "utf8");
    expect(quelle).toContain("data-cta={`auth-kauf-plan:${opt.id}`}");
  });
});
