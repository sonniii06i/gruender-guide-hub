import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { behalteBeimLogout } from "@/lib/logoutCleanup";
import {
  baueMeldeTicket,
  blockiereNutzerId,
  entblockeNutzerId,
  ladeBlockierteNutzer,
} from "@/lib/mitgruenderModeration";

const mockTicketInsert = vi.fn();
const mockFunctionsInvoke = vi.fn();
const mockAnfrageUpdate = vi.fn();

const mockProfileRows = [
  {
    user_id: "u-spam",
    anzeigename: "KryptoMax",
    ich_bin: "vertrieb",
    ich_suche: ["tech"],
    region: "BE",
    branche: "Krypto",
    phase: "idee",
    zeit: "nebenbei",
    pitch: "Komm jetzt in meine Telegram-Gruppe für garantierte Renditen!",
    skills: ["Sales"],
    sichtbar: true,
    updated_at: "2026-12-10T10:00:00Z",
  },
  {
    user_id: "u-ok",
    anzeigename: "Lena",
    ich_bin: "tech",
    ich_suche: ["business"],
    region: "BY",
    branche: "SaaS",
    phase: "prototyp",
    zeit: "vollzeit",
    pitch: "Baue B2B-Software für Handwerksbetriebe und suche Vertriebs-Partner.",
    skills: ["TypeScript", "Postgres"],
    sichtbar: true,
    updated_at: "2026-12-10T09:00:00Z",
  },
];

const mockAnfragenRows = [
  {
    id: "anf-1",
    von: "u-spam",
    an: "u-ich",
    nachricht: "Schau dir mein exklusives Angebot an, sofort reich werden.",
    antwort: null,
    status: "offen",
    created_at: "2026-12-10T11:00:00Z",
  },
];

const mockUser = {
  id: "u-ich",
  email: "gruender@example.de",
  user_metadata: { full_name: "Sonni" },
};

vi.mock("@/hooks/useAuth", () => ({
  useAuth: () => ({
    user: mockUser,
  }),
}));

vi.mock("@/components/cockpit/CockpitShell", () => ({
  default: ({ children, title }: { children: React.ReactNode; title: string }) => (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  ),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: (table: string) => {
      if (table === "mitgruender_profile") {
        return {
          select: () => ({
            order: () => ({
              limit: () => Promise.resolve({ data: mockProfileRows, error: null }),
            }),
            eq: () => ({
              maybeSingle: () =>
                Promise.resolve({
                  data: {
                    user_id: "u-ich",
                    anzeigename: "Sonni",
                    ich_bin: "business",
                    ich_suche: ["tech"],
                    region: "BY",
                    branche: "E-Commerce",
                    phase: "umsatz",
                    zeit: "vollzeit",
                    pitch: "Suche Tech-Mitgründer für bestehende E-Commerce-Marke.",
                    skills: ["Marketing"],
                    sichtbar: true,
                    updated_at: "2026-12-09T10:00:00Z",
                  },
                  error: null,
                }),
            }),
          }),
        };
      }
      if (table === "mitgruender_anfragen") {
        return {
          select: () => ({
            order: () => ({
              limit: () => Promise.resolve({ data: mockAnfragenRows, error: null }),
            }),
          }),
          update: (patch: unknown) => ({
            eq: (col: string, val: string) => {
              mockAnfrageUpdate(patch, col, val);
              return Promise.resolve({ error: null });
            },
          }),
        };
      }
      if (table === "contact_tickets") {
        return {
          insert: (row: unknown) => {
            mockTicketInsert(row);
            return Promise.resolve({ error: null });
          },
        };
      }
      throw new Error(`Unexpected table: ${table}`);
    },
    functions: {
      invoke: (...args: unknown[]) => {
        mockFunctionsInvoke(...args);
        return Promise.resolve({ data: { ok: true }, error: null });
      },
    },
  },
}));

import MitgruenderBoerse from "@/pages/MitgruenderBoerse";

describe("Mitgründer-Moderation: Logik & Ticket-Payload", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("speichert und entfernt blockierte IDs je Nutzer und verhindert Selbstblockierung", () => {
    expect(blockiereNutzerId("u-1", "u-1", [])).toEqual([]);
    const nachBlock = blockiereNutzerId("u-1", "u-spam", []);
    expect(nachBlock).toEqual(["u-spam"]);
    expect(ladeBlockierteNutzer("u-1")).toEqual(["u-spam"]);
    expect(ladeBlockierteNutzer("u-2")).toEqual([]);
    expect(behalteBeimLogout("gx-mg-blockiert-v1-u-1")).toBe(true);

    const nachEntblock = entblockeNutzerId("u-1", "u-spam", nachBlock);
    expect(nachEntblock).toEqual([]);
    expect(localStorage.getItem("gx-mg-blockiert-v1-u-1")).toBeNull();
  });

  it("baut ein sicheres contact_tickets-Payload innerhalb aller Grenzen", () => {
    const ticket = baueMeldeTicket({
      melderName: "Sonni",
      melderEmail: "ungueltig",
      kontext: "profil",
      zielUserId: "u-spam",
      zielName: "KryptoMax",
      grund: "spam",
      details: "Schickt wiederholt Werbelinks.",
      inhaltAuszug: "Telegram-Gruppe",
      auchBlockiert: true,
    });
    expect(ticket.email).toBe("service@gruenderx.de");
    expect(ticket.subject).toContain("Spam oder Werbung");
    expect(ticket.subject).toContain("KryptoMax");
    expect(ticket.message).toContain("User-ID: u-spam");
    expect(ticket.message).toContain("Gleichzeitig blockiert: Ja");
    expect(ticket.message).toContain("Telegram-Gruppe");
  });
});

describe("MitgruenderBoerse UI: Melden & Blockieren", () => {
  beforeEach(() => {
    localStorage.clear();
    mockTicketInsert.mockClear();
    mockFunctionsInvoke.mockClear();
    mockAnfrageUpdate.mockClear();
  });

  it("blockiert ein Mitglied, blendet Profil & offene Anfrage aus und erlaubt Aufheben", async () => {
    render(
      <MemoryRouter>
        <MitgruenderBoerse />
      </MemoryRouter>,
    );

    expect(await screen.findByText("KryptoMax")).toBeInTheDocument();
    expect(screen.getByText("Lena")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "KryptoMax blockieren" }));
    expect(await screen.findByText("KryptoMax blockieren?")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Jetzt blockieren" }));

    await waitFor(() => {
      expect(screen.queryByRole("heading", { name: "KryptoMax" })).not.toBeInTheDocument();
    });
    expect(screen.getByText("Lena")).toBeInTheDocument();
    expect(mockAnfrageUpdate).toHaveBeenCalledWith({ status: "abgelehnt" }, "id", "anf-1");
    expect(screen.getByText(/Blockierte Mitglieder \(1\)/)).toBeInTheDocument();

    // Im Anfragen-Tab ist die Anfrage des blockierten Nutzers ebenfalls verschwunden.
    fireEvent.click(screen.getByRole("tab", { name: /Anfragen/i }));
    expect(screen.queryByText(/sofort reich werden/i)).not.toBeInTheDocument();

    // Blockierung aufheben macht Profil wieder sichtbar.
    fireEvent.click(screen.getByRole("button", { name: "Blockierung aufheben" }));
    fireEvent.click(screen.getByRole("tab", { name: /Entdecken/i }));
    expect(await screen.findByRole("heading", { name: "KryptoMax" })).toBeInTheDocument();
  });

  it("sendet eine Meldung als Support-Ticket, benachrichtigt per Mail und blockiert standardmäßig", async () => {
    render(
      <MemoryRouter>
        <MitgruenderBoerse />
      </MemoryRouter>,
    );

    expect(await screen.findByText("KryptoMax")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Profil von KryptoMax melden" }));

    expect(await screen.findByText("Profil melden")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Details/i), {
      target: { value: "Offensichtlicher Telegram-Spam." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Meldung senden" }));

    await waitFor(() => {
      expect(mockTicketInsert).toHaveBeenCalledTimes(1);
    });
    const inserted = mockTicketInsert.mock.calls[0][0];
    expect(inserted.user_id).toBe("u-ich");
    expect(inserted.email).toBe("gruender@example.de");
    expect(inserted.subject).toContain("KryptoMax");
    expect(inserted.message).toContain("Offensichtlicher Telegram-Spam.");
    expect(mockFunctionsInvoke).toHaveBeenCalledWith("send-ticket-email", {
      body: { ticketId: inserted.id },
    });

    expect(
      await screen.findByText(/Meldung gesendet und KryptoMax blockiert\. Wir prüfen den Hinweis innerhalb von 24 Stunden\./i),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "KryptoMax" })).not.toBeInTheDocument();
  });

  it("ermöglicht Melden direkt an einer eingehenden Kontaktanfrage", async () => {
    render(
      <MemoryRouter>
        <MitgruenderBoerse />
      </MemoryRouter>,
    );

    expect(await screen.findByText("KryptoMax")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Anfragen/i }));
    expect(await screen.findByText(/sofort reich werden/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Anfrage von KryptoMax melden" }));
    expect(await screen.findByText("Anfrage melden")).toBeInTheDocument();
  });
});
