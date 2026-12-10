import { describe, expect, it } from "vitest";
import { empfohleneGuides } from "@/lib/guideEmpfehlung";
import { PLAYBOOKS } from "@/data/playbooks";

describe("Guide-Empfehlung nach Geschäftsmodell", () => {
  it("ohne Angabe wie bisher die ersten 6", () => {
    expect(empfohleneGuides(null).map((p) => p.slug)).toEqual(PLAYBOOKS.slice(0, 6).map((p) => p.slug));
  });
  it("Creator bekommt Creator- und TikTok-Shop-Guides in sinnvoller Reihenfolge zuerst", () => {
    const s = empfohleneGuides("creator").map((p) => p.slug);
    expect(s.slice(0, 4)).toEqual(["creator-setup", "tiktok-shop-starten", "creator-influencer-setup", "creator-tiktok-instagram"]);
    expect(s).toHaveLength(6);
  });
  it("Amazon FBA bekommt Verkäuferkonto vor FBA-Launch", () => {
    const s = empfohleneGuides("amazon_fba").map((p) => p.slug);
    expect(s.indexOf("amazon-verkaeuferkonto-setup")).toBe(0);
    expect(s.indexOf("amazon-fba-launch")).toBe(1);
  });
  it("mehrere Modelle ohne Dubletten", () => {
    const s = empfohleneGuides("creator,amazon_fba", 20).map((p) => p.slug);
    expect(new Set(s).size).toBe(s.length);
    expect(s).toContain("amazon-fba-launch");
  });
});
