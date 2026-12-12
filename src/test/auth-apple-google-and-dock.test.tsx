import { describe, expect, it, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

let mockIosApp = false;

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      signInWithOAuth: vi.fn().mockResolvedValue({ data: { url: "https://accounts.google.com/o/oauth2" }, error: null }),
      signInWithIdToken: vi.fn().mockResolvedValue({ data: {}, error: null }),
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
    },
  },
}));
vi.mock("@/utils/analytics", () => ({ trackSignup: { started: vi.fn(), completed: vi.fn(), ssoClicked: vi.fn() } }));
vi.mock("@/utils/guestCheckout", () => ({ startGuestCheckout: vi.fn() }));
vi.mock("@/utils/adConversions", () => ({ trackAdConversion: vi.fn() }));
vi.mock("@/components/StartAngebotButton", () => ({ StartAngebotButton: () => null }));
vi.mock("@/lib/iosApp", () => ({ isGruenderXIosApp: () => mockIosApp }));

import Auth from "@/pages/Auth";
import { MobileAppTabs } from "@/components/MobileAppTabs";

describe("Upgraded Auth (Apple & Google + Nicht-Kunden) und Floating Dock", () => {
  beforeEach(() => {
    mockIosApp = false;
  });

  it("Web-Login zeigt Apple & Google ohne 'Willkommen zurück' und bietet Quiz-Einstieg ohne Konto", () => {
    render(
      <MemoryRouter initialEntries={["/auth?mode=signin"]}>
        <Auth />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: /Mit Apple fortfahren/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Mit Google fortfahren/i })).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Willkommen zurück/i);
    expect(document.querySelector('a[href="/quiz/gruendertyp"]')).not.toBeNull();
  });

  it("iOS-App-Login zeigt Apple & Google, klappbare E-Mail, 60-Sekunden-Quiz und keinerlei Preise (Apple 3.1.1)", () => {
    mockIosApp = true;
    render(
      <MemoryRouter initialEntries={["/auth"]}>
        <Auth />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: /Mit Apple fortfahren/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Mit Google fortfahren/i })).toBeTruthy();
    expect(document.querySelector("#ios-email")).toBeNull();

    // Erst nach Tipp auf „Mit E-Mail anmelden“ erscheint das Formular (keine Tastatur beim Start)
    fireEvent.click(screen.getByRole("button", { name: /Mit E-Mail anmelden/i }));
    expect(document.querySelector("#ios-email")).not.toBeNull();

    // Wechsel zu „Neu starten“ zeigt das vollständige Registrierungsformular + Zurück zu Apple & Google
    fireEvent.click(screen.getByRole("tab", { name: /Neu starten/i }));
    expect(document.querySelector("#ios-first-name")).not.toBeNull();
    expect(document.querySelector("#ios-last-name")).not.toBeNull();
    expect(screen.getByRole("button", { name: /Kostenloses Konto anlegen/i })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Apple & Google/i }));
    expect(screen.getByRole("button", { name: /Mit Apple starten/i })).toBeTruthy();

    // Apple 3.1.1: keine Preise, kein Checkout, aber freier Quiz-Einstieg
    expect(document.querySelector('a[href="/quiz/gruendertyp"]')).not.toBeNull();
    expect(document.body.textContent).not.toMatch(/1,00\s?€|Abonnieren|Kasse|Monatszugang/i);
    expect(document.body.textContent).not.toMatch(/Willkommen zurück/i);
  });

  it("Floating Dock zeigt 5 Tabs mit Konto ganz rechts", () => {
    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <MobileAppTabs />
      </MemoryRouter>,
    );

    const links = Array.from(document.querySelectorAll("nav a"));
    expect(links.map((a) => a.textContent?.trim())).toEqual(["Start", "Kurse", "Tools", "Felix", "Konto"]);
    expect(links[links.length - 1]?.getAttribute("href")).toBe("/profile");
  });
});
