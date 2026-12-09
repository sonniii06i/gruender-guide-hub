import { useEffect, useRef, useState } from "react";
import { Award, Flame, X, Zap } from "@/components/icons/gx";
import {
  FELIX_CELEBRATION_EVENT,
  getLevelInfo,
  type FelixCelebrationDetail,
} from "@/lib/gamification";
import { getCelebrationCopy, MOOD_ASSET } from "@/lib/mascotMood";
import { hapticMedium, hapticSuccess } from "@/lib/haptics";
import { Mascot } from "@/components/landing/Mascot";
import { Button } from "@/components/ui/button";

/**
 * Duolingo-Style Meilenstein- & Lektions-Jubel:
 * - Reagiert auf abgehakte Fahrplan-Schritte, Tages-Checks, Lektionen, Guides & Quizze
 * - Spielt iOS-Taptic-Feedback ab und unterstützt Swipe-Down zum Schließen
 * - Respektiert prefers-reduced-motion und lässt sich per Klick oder Escape schließen
 */
export function FelixCelebrationHost() {
  const [detail, setDetail] = useState<FelixCelebrationDetail | null>(null);
  const [dragY, setDragY] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);

  useEffect(() => {
    const onCelebrate = (e: Event) => {
      const payload = (e as CustomEvent<FelixCelebrationDetail>).detail;
      if (!payload || payload.earnedXp <= 0) return;
      setDragY(0);
      setDetail(payload);
      const isMajor = payload.kind === "guide" || payload.levelUp || payload.newBadges.length > 0;
      if (isMajor) hapticMedium();
      else hapticSuccess();
    };
    window.addEventListener(FELIX_CELEBRATION_EVENT, onCelebrate);
    return () => window.removeEventListener(FELIX_CELEBRATION_EVENT, onCelebrate);
  }, []);

  // Kleine Schritt-Jubel schließen nach 6,5 s automatisch; Guide-Abschluss & Level-Up bleiben bis Klick
  useEffect(() => {
    if (!detail) return;
    const isMajor = detail.kind === "guide" || detail.levelUp || detail.newBadges.length > 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetail(null);
    };
    window.addEventListener("keydown", onKey);
    const timer = isMajor ? null : window.setTimeout(() => setDetail(null), 6500);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (timer) window.clearTimeout(timer);
    };
  }, [detail]);

  if (!detail) return null;

  const copy = getCelebrationCopy({
    kind: detail.kind,
    earnedXp: detail.earnedXp,
    streak: detail.streak,
    newBadges: detail.newBadges,
    title: detail.title,
  });

  const isMajor = detail.kind === "guide" || detail.levelUp || detail.newBadges.length > 0;
  const lvlInfo = getLevelInfo(detail.xp);
  const remainingXp = Math.max(0, lvlInfo.nextXp - detail.xp);

  if (isMajor) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="felix-celebration-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-primary/35 p-4 backdrop-blur-[2px]"
        onClick={() => setDetail(null)}
      >
        <div
          className="gx-animate-modal relative w-full max-w-md overflow-hidden rounded-2xl border border-brand-green/40 bg-white p-6 text-center shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setDetail(null)}
            aria-label="Schließen"
            className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-2xl border border-brand-green/20 bg-brand-green-soft/60 p-2">
            <Mascot
              name={MOOD_ASSET[copy.mood]}
              alt="Felix jubelt mit grünem Haken-Abzeichen"
              className="h-full w-full object-contain"
              priority
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-bold tabular">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-green-soft px-3 py-1 text-brand-green">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              +{detail.earnedXp} XP
            </span>
            {detail.streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-warning">
                <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                {detail.streak} {detail.streak === 1 ? "Tag" : "Tage"} Serie
              </span>
            )}
            {detail.levelUp && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-white">
                Level {detail.level}: {detail.levelTitle}
              </span>
            )}
          </div>

          <h2 id="felix-celebration-title" className="mt-3 text-xl font-bold tracking-tight text-primary text-balance">
            {copy.headline}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">{copy.subline}</p>

          {/* Fortschrittsbalken zum nächsten Level */}
          <div className="mt-4 rounded-xl border border-border bg-[#FAFBFD] px-3.5 py-2.5 text-left">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-primary">
                Level {lvlInfo.level} · {lvlInfo.titel}
              </span>
              <span className="text-brand-green tabular">{detail.xp} XP</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full bg-brand-green transition-[width] duration-300 ease-out"
                style={{ width: `${Math.max(lvlInfo.progressPercent, 8)}%` }}
              />
            </div>
            {remainingXp > 0 && (
              <p className="mt-1 text-[11px] text-muted-foreground tabular">
                Noch {remainingXp} XP bis Level {lvlInfo.level + 1}
              </p>
            )}
          </div>

          {copy.badgeTitles.length > 0 && (
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {copy.badgeTitles.map((bt) => (
                <span
                  key={bt}
                  className="inline-flex items-center gap-1 rounded-lg border border-brand-green/30 bg-brand-green-soft px-2.5 py-1 text-xs font-semibold text-brand-green"
                >
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Neues Abzeichen: {bt}
                </span>
              ))}
            </div>
          )}

          <Button
            type="button"
            onClick={() => setDetail(null)}
            className="press mt-5 min-h-11 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90"
          >
            Weiter
          </Button>
        </div>
      </div>
    );
  }

  return (
    <aside
      role="status"
      aria-live="polite"
      onTouchStart={(e) => {
        touchStartY.current = e.touches[0]?.clientY ?? null;
        touchStartTime.current = Date.now();
      }}
      onTouchMove={(e) => {
        if (touchStartY.current === null) return;
        const delta = (e.touches[0]?.clientY ?? 0) - touchStartY.current;
        if (delta > 0) setDragY(Math.min(delta, 90));
      }}
      onTouchEnd={() => {
        if (touchStartY.current === null) return;
        const elapsed = Math.max(1, Date.now() - touchStartTime.current);
        const velocity = dragY / elapsed;
        if (dragY >= 44 || velocity > 0.14) {
          setDetail(null);
        }
        setDragY(0);
        touchStartY.current = null;
      }}
      style={dragY > 0 ? { transform: `translateY(${dragY}px)`, opacity: Math.max(0.3, 1 - dragY / 110) } : undefined}
      className="gx-animate-toast fixed bottom-20 right-4 z-50 w-[min(calc(100vw-2rem),360px)] overflow-hidden rounded-2xl border border-brand-green/40 bg-white p-3.5 shadow-xl transition-[transform,opacity] duration-150 md:bottom-6 md:right-6"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-brand-green-soft/70 p-1">
          <Mascot
            name={MOOD_ASSET[copy.mood]}
            alt="Felix jubelt über den abgeschlossenen Schritt"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold tabular">
            <span className="inline-flex items-center gap-0.5 rounded-md bg-brand-green-soft px-2 py-0.5 text-brand-green">
              <Zap className="h-3 w-3" aria-hidden="true" />+{detail.earnedXp} XP
            </span>
            {detail.streak > 0 && (
              <span className="inline-flex items-center gap-0.5 rounded-md bg-warning-soft px-2 py-0.5 text-warning">
                <Flame className="h-3 w-3" aria-hidden="true" />
                {detail.streak}T
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-bold leading-snug text-primary">{copy.headline}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{copy.subline}</p>
        </div>
        <button
          type="button"
          onClick={() => setDetail(null)}
          aria-label="Hinweis schließen"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-start rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
