// Hydration der Gratis-Tool-Seiten (03.12.2026): Der Prerender hält das DOM NACH dem Mount fest.
// Radix entfernt die versteckten Formular-Elemente von Select und Checkbox nach dem Mount, wenn
// kein <form> drumherum liegt; die Hydration erwartet sie dann noch -> React #418/#422.
// Mit `form` bleiben sie stehen. Dieser Test prüft das an jeder Checkbox und jedem Select im
// ersten Schritt aller Gratis-Tools (zuerst aufgefallen auf /steuertermine-2027).
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: null, loading: false }) }));
vi.mock("@/hooks/useAccess", () => ({ useAccess: () => ({ loading: false, hasActiveSub: false, isAdmin: false }) }));
vi.mock("@/lib/freetools/leads", () => ({
  EMAIL_PATTERN: /^\S+@\S+\.\S+$/,
  rememberToolUnlocked: vi.fn(),
  saveToolLead: vi.fn(),
  trackToolLead: vi.fn(),
  isToolUnlockedLocally: () => false,
}));
vi.mock("@/lib/freetools/tipps", () => ({ EINWILLIGUNG_TEXT: "Tipps", TIPPS_AKTIV: false, TIPPS_TOOLS: new Set(), tippsAnfordern: vi.fn() }));
vi.mock("@/components/NewsletterOptin", () => ({ OPTIN_TEXT: "Neuigkeiten per Mail", newsletterAnmelden: vi.fn() }));

// Radix-Checkbox misst ihre Größe (useSize); jsdom kennt ResizeObserver nicht.
if (!("ResizeObserver" in globalThis)) {
  (globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

import { FreeToolWizard } from "@/components/freetools/FreeToolWizard";
import { FREE_TOOLS } from "@/lib/freetools";

describe("Gratis-Tools: versteckte Formular-Elemente bleiben nach dem Mount", () => {
  for (const config of FREE_TOOLS) {
    it(config.slug, () => {
      const { container } = render(
        <MemoryRouter>
          <FreeToolWizard config={config} />
        </MemoryRouter>,
      );
      const checkboxen = container.querySelectorAll('button[role="checkbox"]').length;
      const versteckteInputs = container.querySelectorAll('input[type="checkbox"][aria-hidden="true"]').length;
      expect(versteckteInputs).toBe(checkboxen);
      const comboboxen = container.querySelectorAll('button[role="combobox"]').length;
      expect(container.querySelectorAll('select[aria-hidden="true"]').length).toBe(comboboxen);
    });
  }
});
