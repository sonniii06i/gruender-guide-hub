/**
 * KI-Crawler-Zählung gruenderx.de (AEO-Konzept 08.12.2026, Abschnitt 0.4 Messsystem).
 *
 * Vercel Routing Middleware: Nur wenn der User-Agent ein bekannter KI-Crawler ist (Liste wie
 * /root/hq/ki_crawler.py BOTS), meldet sie {tag, bot, pfad} an den HQ-Server (web.py /px/kc,
 * Schlüssel in der Umgebungsvariable GX_KI_CRAWLER_KEY). Keine IP, kein User-Agent-Text, nichts
 * zu menschlichen Besuchern; die Antwort an den Crawler bleibt unverändert und wartet nicht.
 * Abrufe vom HQ-Server selbst (index_abnahme mit Bot-Kennungen) werden nicht gemeldet; die
 * Adresse wird dafür nur verglichen, nie gesendet oder gespeichert.
 */
export const config = {
  // Bilder, Skripte, Schriften und Stile nie: Crawler-Abrufe auf Seiten, robots.txt, llms.txt und Sitemaps zählen.
  matcher: ["/((?!assets/|api/|.*\\.(?:js|mjs|css|map|png|jpe?g|gif|svg|ico|webp|avif|woff2?|ttf|otf|mp4|webm|pdf)$).*)"],
};

const BOTS: [string, RegExp][] = [
  ["OAI-SearchBot", /OAI-SearchBot/], ["ChatGPT-User", /ChatGPT-User/], ["GPTBot", /GPTBot/],
  ["PerplexityBot", /PerplexityBot/], ["Perplexity-User", /Perplexity-User/],
  ["Claude-SearchBot", /Claude-SearchBot/], ["Claude-User", /Claude-User/], ["ClaudeBot", /ClaudeBot/],
  ["Google-Extended", /Google-Extended/], ["Applebot-Extended", /Applebot-Extended/],
  ["meta-externalagent", /meta-externalagent/], ["Bytespider", /Bytespider/], ["CCBot", /CCBot/],
  ["Amazonbot", /Amazonbot/], ["DuckAssistBot", /DuckAssistBot/], ["MistralAI-User", /MistralAI-User/],
];
const EIGENE_ADRESSEN = new Set(["46.225.78.22", "127.0.0.1", "::1"]);
const ZIEL = "https://arbitragex.de/px/kc";

export function botVon(ua: string | null): string | null {
  if (!ua) return null;
  for (const [name, muster] of BOTS) if (muster.test(ua)) return name;
  return null;
}

export function eigenerAbruf(xff: string | null): boolean {
  const erste = (xff ?? "").split(",")[0]?.trim() ?? "";
  return EIGENE_ADRESSEN.has(erste);
}

type Kontext = { waitUntil?: (p: Promise<unknown>) => void };

export default function middleware(request: Request, context?: Kontext): undefined {
  const bot = botVon(request.headers.get("user-agent"));
  if (!bot || eigenerAbruf(request.headers.get("x-forwarded-for"))) return undefined;
  const key = process.env.GX_KI_CRAWLER_KEY;
  if (!key) return undefined;
  const pfad = new URL(request.url).pathname.slice(0, 300);
  const meldung = fetch(ZIEL, {
    method: "POST",
    headers: { "content-type": "application/json", "x-kc-key": key },
    body: JSON.stringify({ tag: new Date().toISOString().slice(0, 10), bot, pfad }),
    signal: AbortSignal.timeout(3000),
  }).catch(() => undefined);
  if (context?.waitUntil) context.waitUntil(meldung);
  return undefined;
}
