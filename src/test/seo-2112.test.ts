import { describe, expect, it } from "vitest";
import { KATEGORIE_ANLEITUNGEN } from "@/data/kategorieAnleitungen";
import { LANDING_TOOLS } from "@/data/features";
import { GUIDE_LANDINGS } from "@/data/guides";
import { isMergedGuide } from "@/data/guideMerges";
import { INDEXIERBARE_KATEGORIEN } from "@/lib/anbieterOeffentlich";

// SEO 21.12.2026: Kategorieseiten verweisen auf passende Anleitungen und Tools.
describe("Kategorie → Anleitungen", () => {
  it("jede Kategorie ist eine indexierbare Seite, kein Ziel doppelt", () => {
    const slugs = new Set(INDEXIERBARE_KATEGORIEN.map((k) => k.slug));
    for (const [slug, liste] of Object.entries(KATEGORIE_ANLEITUNGEN)) {
      expect(slugs.has(slug), slug).toBe(true);
      expect(new Set(liste.map((a) => a.to)).size, slug).toBe(liste.length);
    }
  });
  it("jedes Tool- und Guide-Ziel hat eine öffentliche Seite", () => {
    const tools = new Set(LANDING_TOOLS.map((t) => `/tools/${t.slug}`));
    const guides = new Set(GUIDE_LANDINGS.filter((g) => !isMergedGuide(g.slug)).map((g) => `/guides/${g.slug}`));
    for (const a of Object.values(KATEGORIE_ANLEITUNGEN).flat()) {
      expect(tools.has(a.to) || guides.has(a.to) || /^\/ratgeber\/[a-z0-9-]+$/.test(a.to), a.to).toBe(true);
    }
  });
});
