import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { resend: vi.fn() } } }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock("@/lib/iosApp", () => ({ isGruenderXIosApp: () => false }));

import { AuthLinkFehler } from "@/components/AuthLinkFehler";
import Auth from "@/pages/Auth";

const zeig = () => render(<MemoryRouter><AuthLinkFehler /></MemoryRouter>);

const mitHash = (hash: string) => window.history.replaceState(null, "", `/${hash}`);

describe("AuthLinkFehler", () => {
  afterEach(() => mitHash(""));

  it("erklärt einen abgelaufenen Link", () => {
    mitHash("#error=access_denied&error_code=otp_expired");
    zeig();
    expect(screen.getByRole("alert").textContent).toContain("abgelaufen oder wurde schon benutzt");
  });

  // Der Banner steht außerhalb der AppErrorBoundary: ein Fehler hier wäre eine weiße Seite.
  it.each(["constructor", "__proto__", "toString"])("übersteht den Code %s aus der URL", (code) => {
    mitHash(`#error_code=${code}`);
    zeig();
    expect(screen.getByRole("alert").textContent).toContain("ungültig oder abgelaufen");
    expect(document.querySelector('[data-cta="auth-link:anmelden"]')).toBeNull();
  });

  // 24.12.2026: Ein frisch bestätigtes Konto öffnete den Link ein zweites Mal, bekam „hol dir einen neuen“
  // und dahinter das Registrierungsformular.
  it("bietet beim zweiten Klick auf den Bestätigungslink zuerst die Anmeldung an, den neuen Link dahinter", () => {
    mitHash("#error=access_denied&error_code=otp_expired");
    zeig();
    expect(document.querySelector('[data-cta="auth-link:anmelden"]')?.getAttribute("href")).toBe("/auth?mode=signin");
    expect(screen.queryByLabelText("E-Mail-Adresse")).toBeNull();
    fireEvent.click(screen.getByText(/Neuen Link holen/));
    expect(screen.getByLabelText("E-Mail-Adresse")).toBeTruthy();
  });

  it("spricht bei einem Passwort-Link nicht von bestätigter E-Mail", () => {
    window.history.replaceState(null, "", "/reset-password#error_code=otp_expired");
    zeig();
    expect(screen.getByRole("alert").textContent).not.toContain("bestätigt und du kannst");
  });

  it("schaltet ein schon offenes /auth von Registrieren auf Anmelden um", async () => {
    mitHash("#error=access_denied&error_code=otp_expired");
    render(<MemoryRouter initialEntries={["/auth"]}><AuthLinkFehler /><Auth /></MemoryRouter>);
    expect(screen.queryByText("Bei GründerX anmelden")).toBeNull();
    fireEvent.click(screen.getByText("Jetzt anmelden"));
    expect(await screen.findByText("Bei GründerX anmelden")).toBeTruthy();
    expect(screen.queryByTestId("auth-link-fehler")).toBeNull();
  });
});

describe("Wer sich anmelden soll, landet nicht auf der Registrierung", () => {
  it.each(["Onboarding", "Willkommen", "Booking"])("%s führt auf /auth?mode=signin", (seite) => {
    const q = readFileSync(`src/pages/${seite}.tsx`, "utf8");
    expect(q).toContain('"/auth?mode=signin"');
    expect(q).not.toContain('"/auth"');
  });
});
