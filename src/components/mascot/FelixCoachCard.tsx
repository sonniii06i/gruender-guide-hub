import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Flame, MessageSquare, Target, Zap } from "@/components/icons/gx";
import { Button } from "@/components/ui/button";
import {
  DAILY_XP_GOAL,
  getLevelInfo,
  getTodayXp,
  type GamificationState,
} from "@/lib/gamification";
import { getFelixTapReaction, getMascotMood } from "@/lib/mascotMood";
import { syncIosMascot } from "@/lib/iosMascotBridge";
import { hapticLight } from "@/lib/haptics";
import { Mascot } from "@/components/landing/Mascot";
import { cn } from "@/lib/utils";

interface FelixCoachCardProps {
  gam: GamificationState;
  erledigt: number;
  gesamt: number;
  naechsterTitel?: string | null;
  nextStepTarget: string;
  offeneFristen?: number;
  className?: string;
}

const BADGE_STYLE = {
  green: "bg-brand-green-soft text-brand-green border-brand-green/25",
  navy: "bg-accent text-primary border-primary/15",
  warning: "bg-warning-soft text-warning border-warning/25",
  muted: "bg-secondary text-muted-foreground border-border",
} as const;

const ACCENT_BAR = {
  green: "bg-brand-green",
  navy: "bg-primary",
  warning: "bg-warning",
  muted: "bg-border",
} as const;

/**
 * Lebendige Duolingo-Style Coach-Kachel für das GründerX-Dashboard:
 * - Felix reagiert live auf Serie, Pausen, Fortschritt und Fristen
 * - Antippen von Felix liefert trockene Mini-Chef-Reaktionen + Haptik
 * - Tagesziel-Leiste (100 XP / Tag) füllt sich bei jedem erledigten Schritt
 */
export function FelixCoachCard({
  gam,
  erledigt,
  gesamt,
  naechsterTitel,
  nextStepTarget,
  offeneFristen = 0,
  className,
}: FelixCoachCardProps) {
  const [tapCount, setTapCount] = useState(0);
  const [tapLine, setTapLine] = useState<string | null>(null);

  const lvl = useMemo(() => getLevelInfo(gam.xp), [gam.xp]);
  const todayXp = useMemo(() => getTodayXp(gam), [gam]);
  const dailyPct = Math.min(100, Math.round((todayXp / DAILY_XP_GOAL) * 100));
  const dailyDone = todayXp >= DAILY_XP_GOAL;

  const snapshot = useMemo(
    () =>
      getMascotMood({
        gam,
        erledigt,
        gesamt,
        naechsterTitel,
        offeneFristen,
      }),
    [gam, erledigt, gesamt, naechsterTitel, offeneFristen],
  );

  const pct = Math.round((erledigt / Math.max(1, gesamt)) * 100);
  const showSeparateStreak = gam.streak > 0 && snapshot.mood !== "cheer";

  useEffect(() => {
    syncIosMascot({
      snapshot,
      streak: gam.streak,
      xp: gam.xp,
      level: lvl.level,
      levelTitle: lvl.titel,
      nextStepTitle: naechsterTitel ?? "Nächster Schritt",
      erledigt,
      gesamt,
    });
  }, [snapshot, gam.streak, gam.xp, lvl.level, lvl.titel, naechsterTitel, erledigt, gesamt]);

  useEffect(() => {
    if (!tapLine) return;
    const timer = window.setTimeout(() => setTapLine(null), 5000);
    return () => window.clearTimeout(timer);
  }, [tapLine]);

  const handleTapFelix = () => {
    hapticLight();
    const next = tapCount + 1;
    setTapCount(next);
    setTapLine(getFelixTapReaction(snapshot.mood, next - 1, naechsterTitel));
  };

  const felixPrompt = naechsterTitel
    ? `Ich bin gerade bei „${naechsterTitel}“. Was genau muss ich dabei zuerst erledigen?`
    : "Was ist mein wichtigster nächster Schritt für mein Vorhaben?";

  return (
    <section
      aria-label="Felix Status und nächster Schritt"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-white shadow-card",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("absolute inset-y-0 left-0 w-1", ACCENT_BAR[snapshot.tone])}
      />

      <div className="grid items-center gap-4 p-4 pl-5 sm:grid-cols-[128px,1fr] sm:gap-5 sm:p-5 sm:pl-6 md:grid-cols-[148px,1fr]">
        {/* Interaktiver Mini-Chef Felix — antippbar mit Haptik & Reaktion */}
        <div className="flex items-center gap-3 sm:block">
          <button
            type="button"
            onClick={handleTapFelix}
            aria-label="Felix antippen für einen kurzen Tipp"
            className="group relative flex h-24 w-24 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-border/80 bg-[#F4F7FC] p-2 transition-[transform,border-color] duration-150 hover:border-primary/35 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-32 sm:w-32 md:h-36 md:w-36"
          >
            <div key={tapCount} className={cn("h-full w-full", tapCount > 0 && "gx-animate-felix-tap")}>
              <Mascot
                name={snapshot.assetName}
                alt={`Felix im Zustand ${snapshot.badge}`}
                className="h-full w-full object-contain"
                priority
              />
            </div>
          </button>

          {/* Mobile Kompakt-Kopf neben dem Avatar */}
          <div className="min-w-0 flex-1 sm:hidden">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold",
                  BADGE_STYLE[snapshot.tone],
                )}
              >
                {snapshot.badge}
              </span>
              <span className="inline-flex items-center gap-0.5 rounded-md bg-brand-green-soft px-1.5 py-0.5 text-[11px] font-bold text-brand-green tabular">
                <Zap className="h-3 w-3" aria-hidden="true" />
                L{lvl.level} · {gam.xp} XP
              </span>
              {showSeparateStreak && (
                <span className="inline-flex items-center gap-0.5 rounded-md bg-warning-soft px-1.5 py-0.5 text-[11px] font-bold text-warning tabular">
                  <Flame className="h-3 w-3" aria-hidden="true" />
                  {gam.streak}T
                </span>
              )}
            </div>
            <h2 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-primary text-balance">
              {snapshot.headline}
            </h2>
          </div>
        </div>

        {/* Ansage, Tagesziel, Fortschritt & 1-Klick-Aktionen */}
        <div className="min-w-0">
          <div className="hidden flex-wrap items-center gap-2 sm:flex">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 text-[11px] font-bold",
                BADGE_STYLE[snapshot.tone],
              )}
            >
              {snapshot.badge}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-brand-green-soft px-2 py-0.5 text-[11px] font-bold text-brand-green tabular">
              <Zap className="h-3 w-3" aria-hidden="true" />
              L{lvl.level} · {gam.xp} XP
            </span>
            {showSeparateStreak && (
              <span className="inline-flex items-center gap-1 rounded-md bg-warning-soft px-2 py-0.5 text-[11px] font-bold text-warning tabular">
                <Flame className="h-3 w-3" aria-hidden="true" />
                {gam.streak} {gam.streak === 1 ? "Tag" : "Tage"} Serie
              </span>
            )}
          </div>

          <h2 className="mt-2 hidden text-lg font-bold leading-snug tracking-tight text-primary text-balance sm:block md:text-[1.3rem]">
            {snapshot.headline}
          </h2>

          {tapLine ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-1.5 inline-block max-w-[60ch] rounded-xl border border-primary/15 bg-[#F4F7FC] px-3 py-1.5 text-xs font-medium leading-relaxed text-primary sm:text-sm"
            >
              „{tapLine}“
            </p>
          ) : (
            <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted-foreground text-pretty">
              {snapshot.subline}
            </p>
          )}

          {/* Tagesziel-Leiste (Duolingo-Tages-Quest: 100 XP) + Fahrplan-Fortschritt */}
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-border/80 bg-[#FAFBFD] px-3 py-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 text-muted-foreground">
                  {dailyDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                  ) : (
                    <Target className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  )}
                  {dailyDone ? "Tagesziel erreicht" : "Tagesziel heute"}
                </span>
                <span className={cn("font-bold tabular", dailyDone ? "text-brand-green" : "text-primary")}>
                  {Math.min(todayXp, DAILY_XP_GOAL)} / {DAILY_XP_GOAL} XP
                </span>
              </div>
              <div
                className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-valuenow={Math.min(todayXp, DAILY_XP_GOAL)}
                aria-valuemin={0}
                aria-valuemax={DAILY_XP_GOAL}
                aria-label="Tagesziel in XP"
              >
                <div
                  className="h-full rounded-full bg-brand-green transition-[width] duration-300 ease-out"
                  style={{ width: `${Math.max(dailyPct, todayXp > 0 ? 12 : 4)}%` }}
                />
              </div>
            </div>

            {gesamt > 0 && (
              <div className="rounded-xl border border-border/80 bg-[#FAFBFD] px-3 py-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className="text-muted-foreground">Fahrplan-Stand</span>
                  <span className="font-bold text-foreground tabular">
                    {erledigt} / {gesamt} erledigt
                  </span>
                </div>
                <div
                  className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary"
                  role="progressbar"
                  aria-valuenow={erledigt}
                  aria-valuemin={0}
                  aria-valuemax={gesamt}
                  aria-label="Fahrplan-Fortschritt"
                >
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
                    style={{ width: `${Math.max(pct, 5)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Button
              asChild
              className="press min-h-11 rounded-[10px] bg-primary px-4 text-xs font-semibold text-white hover:bg-primary/90 sm:text-sm"
            >
              <Link to={nextStepTarget}>
                {snapshot.ctaLabel}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="press min-h-11 rounded-[10px] border-border bg-white px-3.5 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary sm:text-sm"
            >
              <Link to={`/felix?frage=${encodeURIComponent(felixPrompt)}`}>
                <MessageSquare className="mr-1.5 h-3.5 w-3.5 text-brand-green" aria-hidden="true" />
                Felix fragen
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
