import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flame, MessageSquare, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLevelInfo, type GamificationState } from "@/lib/gamification";
import { getMascotMood } from "@/lib/mascotMood";
import { syncIosMascot } from "@/lib/iosMascotBridge";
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
 * Felix (Mini-Chef) reagiert auf Serie, Pausen, Fortschritt und Fristen.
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
  const lvl = useMemo(() => getLevelInfo(gam.xp), [gam.xp]);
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
        {/* Mini-Chef Felix im aktuellen Zustand */}
        <div className="flex items-center gap-3 sm:block">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-[#F4F7FC] p-2 sm:h-32 sm:w-32 md:h-36 md:w-36">
            <Mascot
              name={snapshot.assetName}
              alt={`Felix im Zustand ${snapshot.badge}`}
              className="h-full w-full object-contain"
              priority
            />
          </div>

          {/* Mobile Kompakt-Kopf neben dem Avatar */}
          <div className="min-w-0 sm:hidden">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold",
                BADGE_STYLE[snapshot.tone],
              )}
            >
              {snapshot.badge}
            </span>
            <h2 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-primary">
              {snapshot.headline}
            </h2>
          </div>
        </div>

        {/* Ansage, Fortschritt & 1-Klick-Aktionen */}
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
            {gam.streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-warning-soft px-2 py-0.5 text-[11px] font-bold text-warning tabular">
                <Flame className="h-3 w-3" aria-hidden="true" />
                {gam.streak} {gam.streak === 1 ? "Tag" : "Tage"} Serie
              </span>
            )}
          </div>

          <h2 className="mt-2 hidden text-lg font-bold leading-snug tracking-tight text-primary sm:block md:text-[1.3rem]">
            {snapshot.headline}
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted-foreground text-pretty">
            {snapshot.subline}
          </p>

          {gesamt > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <div
                className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-valuenow={erledigt}
                aria-valuemin={0}
                aria-valuemax={gesamt}
                aria-label="Fahrplan-Fortschritt"
              >
                <div
                  className="h-full rounded-full bg-brand-green transition-[width] duration-300 ease-out"
                  style={{ width: `${Math.max(pct, 5)}%` }}
                />
              </div>
              <span className="shrink-0 text-xs font-bold text-foreground tabular">
                {erledigt} / {gesamt} erledigt
              </span>
            </div>
          )}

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
