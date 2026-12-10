import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { CourseCoverCard } from "@/components/CourseCoverCard";

describe("CourseCoverCard: Sperr- und Freischalt-Darstellung", () => {
  it("zeigt bei gesperrtem Kurs Stufe, Grund, Freischalten-Link und Lehrplan statt Kurs-Startknopf", () => {
    render(
      <MemoryRouter>
        <CourseCoverCard
          slug="amazon-verkaeuferkonto-setup"
          title="Amazon-Verkäuferkonto komplett einrichten"
          subtitle="Von Registrierung über Steuer bis Sicherheit"
          duration="1-2 Wochen"
          difficulty="Mittel"
          stepsCount={9}
          to="/playbook/preview/amazon-verkaeuferkonto-setup"
          locked
          stageLabel="Stufe 2"
          lockReason="Erst nach: Einzelunternehmen gründen"
          unlockActionTo="/playbook/preview/einzelunternehmen-gruendung"
          unlockActionLabel="Einzelunternehmen gründen"
        />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/Stufe 2, noch gesperrt/)).toBeInTheDocument();
    expect(screen.getByText("Stufe 2")).toBeInTheDocument();
    expect(screen.getByText("Erst nach: Einzelunternehmen gründen")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Kurs starten/i })).not.toBeInTheDocument();

    const freischalten = screen.getByRole("link", { name: /Freischalten: zuerst Einzelunternehmen gründen/i });
    expect(freischalten).toHaveAttribute("href", "/playbook/preview/einzelunternehmen-gruendung");
    expect(screen.getByRole("link", { name: /Lehrplan/i })).toHaveAttribute(
      "href",
      "/playbook/preview/amazon-verkaeuferkonto-setup",
    );
  });

  it("zeigt bei freigeschaltetem Kurs den direkten Startknopf und XP", () => {
    render(
      <MemoryRouter>
        <CourseCoverCard
          slug="einzelunternehmen-gruendung"
          title="Einzelunternehmen gründen"
          subtitle="Schnellster Weg ins eigene Business"
          duration="1-3 Wochen"
          difficulty="Einfach"
          stepsCount={11}
          to="/playbook/preview/einzelunternehmen-gruendung"
          onStart={() => undefined}
          locked={false}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole("button", { name: /Kurs starten/i })).toBeInTheDocument();
    expect(screen.getByText(/\+1100 XP/)).toBeInTheDocument();
    expect(screen.queryByText(/Gesperrt/)).not.toBeInTheDocument();
  });

  it("öffentliche Karte ohne Login-Props bleibt unverändert (Kurs ansehen)", () => {
    render(
      <MemoryRouter>
        <CourseCoverCard
          slug="amazon-fba-launch"
          title="Amazon FBA Brand launchen"
          subtitle="End-to-End-Bauanleitung"
          duration="10-18 Wochen"
          difficulty="Mittel"
          stepsCount={19}
          to="/guides/amazon-fba-launch"
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Kurs ansehen")).toBeInTheDocument();
    expect(screen.queryByText(/Gesperrt/)).not.toBeInTheDocument();
  });
});
