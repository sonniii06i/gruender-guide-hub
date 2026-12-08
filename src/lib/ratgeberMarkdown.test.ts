import { describe, expect, it } from "vitest";
import { ohneTitelzeile } from "./ratgeberMarkdown";

describe("ohneTitelzeile", () => {
  it("entfernt eine führende H1-Zeile", () => {
    expect(ohneTitelzeile("# Holding GmbH gründen 2026\n\nHast du …")).toBe("Hast du …");
    expect(ohneTitelzeile("\n# Titel\r\n\r\nText")).toBe("Text");
  });
  it("lässt H2, Fließtext und spätere H1 unverändert", () => {
    expect(ohneTitelzeile("## Worum es geht\n\nText")).toBe("## Worum es geht\n\nText");
    expect(ohneTitelzeile("Ein Geschäftskonto …\n\n# Später")).toBe("Ein Geschäftskonto …\n\n# Später");
    expect(ohneTitelzeile("#Hashtag am Anfang")).toBe("#Hashtag am Anfang");
  });
});

import { faqAlsUeberschriften, faqAusMarkdown } from "./ratgeberMarkdown";

const MUSTER = [
  "## Worum es geht",
  "",
  "**Wichtig ist das hier?**",
  "",
  "## FAQ",
  "",
  "**1. Kann ich eine UG später umwandeln?**",
  "Ja, durch [Kapitalerhöhung](https://example.org) auf **25.000 €**.",
  "",
  "**2. Ist die Haftung beschränkt?**",
  "",
  "Ja, auf das Gesellschaftsvermögen.",
  "",
  "## Quellen und weiterführende Links",
  "",
  "**Nicht im FAQ?**",
].join("\n");

describe("FAQ-Abschnitt", () => {
  it("macht nur Fragen im FAQ-Abschnitt zu H3, ohne Nummer", () => {
    const aus = faqAlsUeberschriften(MUSTER);
    expect(aus).toContain("### Kann ich eine UG später umwandeln?");
    expect(aus).toContain("### Ist die Haftung beschränkt?");
    expect(aus).toContain("**Wichtig ist das hier?**");
    expect(aus).toContain("**Nicht im FAQ?**");
  });
  it("liefert Frage-Antwort-Paare als Klartext", () => {
    expect(faqAusMarkdown(MUSTER)).toEqual([
      { frage: "Kann ich eine UG später umwandeln?", antwort: "Ja, durch Kapitalerhöhung auf 25.000 €." },
      { frage: "Ist die Haftung beschränkt?", antwort: "Ja, auf das Gesellschaftsvermögen." },
    ]);
  });
  it("lässt Texte ohne FAQ unverändert", () => {
    const md = "## Titel\n\n**Frage?**\nText";
    expect(faqAlsUeberschriften(md)).toBe(md);
    expect(faqAusMarkdown(md)).toEqual([]);
  });
});
