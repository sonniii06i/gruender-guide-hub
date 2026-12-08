import { describe, expect, it } from "vitest";
import { botVon, eigenerAbruf } from "../../middleware";

// AEO 08.12.2026: Middleware meldet nur KI-Bots und nie die Abnahme-Abrufe des HQ-Servers.
describe("KI-Crawler-Middleware", () => {
  it("erkennt KI-Bots, spezifisch vor allgemein", () => {
    expect(botVon("Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)")).toBe("OAI-SearchBot");
    expect(botVon("Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)")).toBe("ClaudeBot");
    expect(botVon("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36")).toBeNull();
    expect(botVon("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBeNull();
    expect(botVon(null)).toBeNull();
  });
  it("lässt Abrufe vom HQ-Server aus", () => {
    expect(eigenerAbruf("46.225.78.22")).toBe(true);
    expect(eigenerAbruf("46.225.78.22, 76.76.21.21")).toBe(true);
    expect(eigenerAbruf("20.171.207.1, 46.225.78.22")).toBe(false);
    expect(eigenerAbruf(null)).toBe(false);
  });
});
