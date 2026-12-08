import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Flame,
  MessageSquare,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import Logo from "@/components/Logo";
import { GlobalSearch } from "@/components/GlobalSearch";
import HeaderActions from "@/components/HeaderActions";
import { useAuth } from "@/hooks/useAuth";
import {
  ALL_BADGES,
  DAILY_XP_GOAL,
  GAMIFICATION_EVENT,
  getLevelInfo,
  getTodayXp,
  readGamification,
} from "@/lib/gamification";
import { getMascotMood } from "@/lib/mascotMood";
import { hapticSelection } from "@/lib/haptics";
import { Mascot } from "@/components/landing/Mascot";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface MobileHeaderMeta {
  title: string;
  backTo?: string;
}

function resolveMobileHeader(pathname: string, search: string): MobileHeaderMeta {
  if (pathname === "/dashboard") {
    if (search.includes("view=tools")) return { title: "Tools & Rechner" };
    if (search.includes("view=themen")) return { title: "Alle Themen" };
    if (search.includes("view=meine")) return { title: "Meine Kurse" };
    return { title: "Übersicht" };
  }
  if (pathname === "/playbooks") return { title: "Kurse" };
  if (pathname.startsWith("/playbook/preview/")) return { title: "Kurs-Vorschau", backTo: "/playbooks" };
  if (pathname.startsWith("/playbook/")) return { title: "Kurs", backTo: "/playbooks" };
  if (pathname === "/felix") return { title: "Felix", backTo: "/dashboard" };
  if (pathname.startsWith("/felix/")) return { title: "Meine Chats", backTo: "/felix" };
  if (pathname === "/cockpit/anbieter") return { title: "Anbieter-Vergleich" };
  if (pathname.startsWith("/anbieter/")) return { title: "Anbieter", backTo: "/cockpit/anbieter" };
  if (pathname === "/quiz") return { title: "Quizze & Checks", backTo: "/dashboard" };
  if (pathname.startsWith("/quiz/")) return { title: "Kurz-Check", backTo: "/quiz" };
  if (pathname.startsWith("/cockpit/steuer") || pathname.startsWith("/cockpit/ust") || pathname.startsWith("/cockpit/anlage") || pathname.startsWith("/cockpit/quartals") || pathname.startsWith("/cockpit/aktuell")) {
    return { title: "Steuern & Fristen", backTo: "/dashboard" };
  }
  if (pathname.startsWith("/cockpit/chancen") || pathname.startsWith("/cockpit/foerderung") || pathname.startsWith("/gruender-chancen") || pathname.startsWith("/startup-guthaben")) {
    return { title: "Chancen & Förderung", backTo: "/dashboard" };
  }
  if (pathname.startsWith("/gruender-events") || pathname.startsWith("/cockpit/event-radar") || pathname.startsWith("/community")) {
    return { title: "Events & Netzwerk", backTo: "/dashboard" };
  }
  if (pathname.startsWith("/cockpit/") || pathname.startsWith("/wizard/")) {
    return { title: "Tool", backTo: "/dashboard?view=tools" };
  }
  if (pathname.startsWith("/profile")) return { title: "Mein Profil", backTo: "/dashboard" };
  if (pathname.startsWith("/support")) return { title: "Support", backTo: "/dashboard" };
  if (pathname.startsWith("/faq")) return { title: "FAQ", backTo: "/dashboard" };
  if (pathname.startsWith("/kuendigen")) return { title: "Kündigen", backTo: "/dashboard" };
  if (pathname.startsWith("/admin")) return { title: "Admin", backTo: "/dashboard" };
  return { title: "GründerX", backTo: "/dashboard" };
}

/**
 * Native iOS-/Mobile-Kopfzeile (nur < md sichtbar):
 * - Respektiert `env(safe-area-inset-top)` für Dynamic Island & Notch
 * - Zeigt auf Haupt-Tabs Logo + Screen-Titel, auf Unterseiten iOS-typisch `‹ Zurück`
 * - Kompakter antippbarer Felix-Status-Pill (XP & Serie) öffnet das native Status-Sheet
 */
export function MobileTopHeader() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [statusOpen, setStatusOpen] = useState(false);
  const [gamTick, setGamTick] = useState(0);
  const { title, backTo } = resolveMobileHeader(pathname, search);

  useEffect(() => {
    const onGam = () => setGamTick((n) => n + 1);
    window.addEventListener(GAMIFICATION_EVENT, onGam);
    return () => window.removeEventListener(GAMIFICATION_EVENT, onGam);
  }, []);

  const gam = useMemo(() => readGamification(user?.id), [user?.id, gamTick]);
  const lvl = useMemo(() => getLevelInfo(gam.xp), [gam.xp]);
  const todayXp = useMemo(() => getTodayXp(gam), [gam]);
  const dailyPct = Math.min(100, Math.round((todayXp / DAILY_XP_GOAL) * 100));
  const dailyDone = todayXp >= DAILY_XP_GOAL;
  const felixMood = useMemo(
    () =>
      getMascotMood({
        gam,
        erledigt: gam.completedSteps.length,
        gesamt: Math.max(6, gam.completedSteps.length),
      }),
    [gam],
  );

  const handleBack = () => {
    hapticSelection();
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(backTo ?? "/dashboard");
    }
  };

  return (
    <>
      <header
        className="sticky top-0 z-30 border-b border-border/80 bg-white/95 backdrop-blur-xl md:hidden"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="flex h-12 items-center justify-between gap-2 px-3">
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            {backTo ? (
              <>
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex min-h-[44px] -ml-1.5 shrink-0 items-center gap-0.5 rounded-lg px-1.5 text-[15px] font-semibold text-accent-blue transition-opacity active:opacity-60"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
                  <span>Zurück</span>
                </button>
                <span className="truncate text-[15px] font-bold tracking-tight text-primary">{title}</span>
              </>
            ) : (
              <Link
                to="/dashboard"
                onClick={() => hapticSelection()}
                className="inline-flex min-h-[44px] min-w-0 items-center gap-2"
              >
                <Logo asImage className="h-6 w-6 shrink-0" />
                <span className="truncate text-[17px] font-bold tracking-[-0.02em] text-primary">{title}</span>
              </Link>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {/* Interaktiver Felix-Mood + XP/Serie Pill (44px Touch-Ziel) */}
            <button
              type="button"
              onClick={() => {
                hapticSelection();
                setStatusOpen(true);
              }}
              aria-label={`Felix Status öffnen: Level ${lvl.level}, ${gam.xp} XP, ${gam.streak} Tage Serie`}
              className="press inline-flex min-h-[44px] items-center px-0.5 focus-visible:outline-none"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[#F4F7FC] py-1 pl-1 pr-2 text-[11px] font-bold text-primary tabular">
                <img
                  src={felixMood.faceSrc}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-full border border-border bg-white object-cover"
                />
                {gam.streak > 0 ? (
                  <span className="inline-flex items-center gap-0.5 text-warning">
                    <Flame className="h-3 w-3" aria-hidden="true" />
                    {gam.streak}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-brand-green">
                    <Zap className="h-3 w-3" aria-hidden="true" />
                    L{lvl.level}
                  </span>
                )}
              </span>
            </button>

            <GlobalSearch />
            <HeaderActions />
          </div>
        </div>
      </header>

      {/* Natives Felix-Status & Tagesziel Bottom-Sheet */}
      <Sheet open={statusOpen} onOpenChange={setStatusOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[85vh] overflow-y-auto rounded-t-[20px] border-t border-border bg-[#F7F8FB] p-0"
        >
          <div className="border-b border-border bg-white px-5 pb-4 pt-4 pr-12">
            <SheetHeader className="text-left">
              <SheetTitle className="text-base font-bold tracking-tight text-primary">
                Dein GründerX-Stand
              </SheetTitle>
              <SheetDescription className="text-xs text-muted-foreground">
                Level, Serie, Tagesziel und Abzeichen im Überblick.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div
            className="space-y-4 p-4"
            style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
          >
            {/* Felix Karte */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-white p-4 shadow-card">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-[#F4F7FC] p-1.5">
                <Mascot
                  name={felixMood.assetName}
                  alt={`Felix im Zustand ${felixMood.badge}`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center rounded-md bg-brand-green-soft px-2 py-0.5 text-[11px] font-bold text-brand-green">
                  Level {lvl.level} · {lvl.titel}
                </span>
                <p className="mt-1 text-sm font-bold leading-snug text-primary">{felixMood.headline}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{felixMood.subline}</p>
              </div>
            </div>

            {/* Tagesziel & Kennzahlen */}
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-border bg-white p-3 shadow-card">
                <p className="text-[11px] font-semibold text-muted-foreground">XP gesamt</p>
                <p className="mt-1 inline-flex items-center gap-1 text-base font-bold text-brand-green tabular">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  {gam.xp}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-white p-3 shadow-card">
                <p className="text-[11px] font-semibold text-muted-foreground">Serie</p>
                <p className="mt-1 inline-flex items-center gap-1 text-base font-bold text-warning tabular">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  {gam.streak} {gam.streak === 1 ? "Tag" : "Tage"}
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-white p-3 shadow-card">
                <p className="text-[11px] font-semibold text-muted-foreground">Abzeichen</p>
                <p className="mt-1 inline-flex items-center gap-1 text-base font-bold text-primary tabular">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {gam.badges.length}/{ALL_BADGES.length}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-primary">
                  {dailyDone ? (
                    <CheckCircle2 className="h-4 w-4 text-brand-green" aria-hidden="true" />
                  ) : (
                    <Target className="h-4 w-4 text-primary" aria-hidden="true" />
                  )}
                  {dailyDone ? "Tagesziel heute erreicht" : "Tagesziel heute"}
                </span>
                <span className={cn("font-bold tabular", dailyDone ? "text-brand-green" : "text-primary")}>
                  {Math.min(todayXp, DAILY_XP_GOAL)} / {DAILY_XP_GOAL} XP
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-brand-green transition-[width] duration-300"
                  style={{ width: `${Math.max(dailyPct, todayXp > 0 ? 10 : 4)}%` }}
                />
              </div>
            </div>

            {/* 1-Tap Aktionen */}
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                asChild
                className="press min-h-11 rounded-xl bg-primary text-xs font-semibold text-white"
              >
                <Link to="/quiz" onClick={() => setStatusOpen(false)}>
                  <Sparkles className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Quiz (+150 XP)
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="press min-h-11 rounded-xl bg-white text-xs font-semibold"
              >
                <Link to="/felix" onClick={() => setStatusOpen(false)}>
                  <MessageSquare className="mr-1.5 h-4 w-4 text-brand-green" aria-hidden="true" />
                  Felix fragen
                </Link>
              </Button>
            </div>
            <Button
              asChild
              variant="ghost"
              className="min-h-11 w-full rounded-xl text-xs font-semibold text-primary"
            >
              <Link to="/playbooks" onClick={() => setStatusOpen(false)}>
                <BookOpen className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Alle Kurse ansehen
              </Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
