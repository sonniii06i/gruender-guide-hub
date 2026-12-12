import { describe, expect, it } from "vitest";
import { quellenAusMarkdown } from "@/lib/ratgeberMarkdown";

describe("quellenAusMarkdown (AEO 08.12.2026: citation aus dem Quellen-Abschnitt)", () => {
  const md = [
    "## Einleitung",
    "Siehe [BMF](https://www.bundesfinanzministerium.de/x) – nicht im Quellenabschnitt.",
    "## Quellen",
    "- [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html)",
    "- BZSt: https://www.bzst.de/DE/Home/home_node.html.",
    "- [eigener Guide](https://gruenderx.de/guides/ug-gruendung)",
    "- [§ 19 UStG doppelt](https://www.gesetze-im-internet.de/ustg_1980/__19.html)",
    "### Unterpunkt",
    "- [ELSTER](https://www.elster.de/)",
    "## FAQ",
    "- [später](https://example.org/)",
  ].join("\n");

  it("nimmt nur externe Links aus dem Quellen-Abschnitt, jede URL einmal", () => {
    expect(quellenAusMarkdown(md)).toEqual([
      { name: "§ 19 UStG", url: "https://www.gesetze-im-internet.de/ustg_1980/__19.html" },
      { name: "bzst.de", url: "https://www.bzst.de/DE/Home/home_node.html" },
      { name: "ELSTER", url: "https://www.elster.de/" },
    ]);
  });

  it("erkennt fett gesetzte Kopfzeile und liefert ohne Abschnitt nichts", () => {
    expect(quellenAusMarkdown("Text\n\n**Quellen:** [GewO § 14](https://www.gesetze-im-internet.de/gewo/__14.html)")).toHaveLength(1);
    expect(quellenAusMarkdown("**Quellen:**\n- [GewO § 14](https://www.gesetze-im-internet.de/gewo/__14.html)")).toHaveLength(1);
    expect(quellenAusMarkdown("## Fazit\n[x](https://a.de)")).toEqual([]);
  });
});
