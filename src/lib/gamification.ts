/**
 * Gamification-Engine für GründerX (XP, Level, Tages-Streak, Meilenstein-Abzeichen).
 * Funktioniert sofort lokal im Browser/App (localStorage) und synchronisiert optional
 * mit bestehenden Playbook-Fortschritten. Alle Werte bleiben faktisch nachvollziehbar.
 */

export interface GamificationBadge {
  id: string;
  titel: string;
  kurz: string;
  freigeschaltetAm?: string;
}

export interface GamificationState {
  xp: number;
  streak: number;
  lastActiveDay: string | null;
  completedSteps: string[];
  completedGuides: string[];
  completedQuizzes: string[];
  badges: string[];
  /** Heute gesammelte XP für das Duolingo-Tagesziel (100 XP/Tag). */
  dailyXp?: number;
  /** ISO-Datum (YYYY-MM-DD), zu dem `dailyXp` gehört. */
  dailyXpDate?: string | null;
  /** Gelöste Tages-Checks (ISO-Datum YYYY-MM-DD). */
  completedDailyChecks?: string[];
}

export const DAILY_XP_GOAL = 100;

export interface LevelInfo {
  level: number;
  titel: string;
  minXp: number;
  nextXp: number;
  progressPercent: number;
}

export const LEVELS: { level: number; titel: string; minXp: number }[] = [
  { level: 1, titel: "Startklar", minXp: 0 },
  { level: 2, titel: "Ideen-Prüfer", minXp: 150 },
  { level: 3, titel: "Reihenfolge-Profi", minXp: 400 },
  { level: 4, titel: "Anmelde-Ready", minXp: 750 },
  { level: 5, titel: "Steuer-Sicher", minXp: 1200 },
  { level: 6, titel: "Launch-Macher", minXp: 1800 },
  { level: 7, titel: "Marktplatz-Profi", minXp: 2600 },
  { level: 8, titel: "System-Bauer", minXp: 3600 },
  { level: 9, titel: "Skalierer", minXp: 5000 },
  { level: 10, titel: "GründerX-Meister", minXp: 7000 },
];

export const ALL_BADGES: GamificationBadge[] = [
  { id: "first_step", titel: "Erster Schritt", kurz: "Den ersten Guide-Schritt abgehakt" },
  { id: "first_guide", titel: "Erster Guide fertig", kurz: "Einen kompletten Guide bis zum Ziel durchgezogen" },
  { id: "quiz_starter", titel: "Check bestanden", kurz: "Ein interaktives Quiz abgeschlossen" },
  { id: "streak_3", titel: "3 Tage dran", kurz: "An 3 Tagen in Folge weitergearbeitet" },
  { id: "streak_7", titel: "7-Tage-Serie", kurz: "Eine ganze Woche täglich einen Schritt erledigt" },
  { id: "us_ready", titel: "US-Setup-Starter", kurz: "Einen Schritt im Amex-US- oder US-LLC-Guide erledigt" },
  { id: "five_steps", titel: "5 Schritte erledigt", kurz: "Fünf konkrete Schritte in Guides abgeschlossen" },
];

export const GAMIFICATION_EVENT = "gx-gamification-updated";
export const FELIX_CELEBRATION_EVENT = "gx-felix-celebration";

export interface FelixCelebrationDetail {
  kind: "step" | "guide" | "quiz" | "daily" | "roadmap";
  earnedXp: number;
  streak: number;
  newBadges: string[];
  xp: number;
  level: number;
  levelTitle: string;
  levelUp: boolean;
  title?: string;
}

function emitCelebration(detail: FelixCelebrationDetail): void {
  if (typeof window === "undefined" || detail.earnedXp <= 0) return;
  try {
    window.dispatchEvent(new CustomEvent(FELIX_CELEBRATION_EVENT, { detail }));
  } catch {
    /* ignore */
  }
}

const KEY_PREFIX = "gx-gamification-v1-";

const DEFAULT_STATE: GamificationState = {
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  completedSteps: [],
  completedGuides: [],
  completedQuizzes: [],
  badges: [],
  dailyXp: 0,
  dailyXpDate: null,
  completedDailyChecks: [],
};

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function todayIso(): string {
  return getTodayIso();
}

/** Gibt die heute gesammelten XP zurück (setzt sich an einem neuen Kalendertag sauber auf 0). */
export function getTodayXp(state: GamificationState, today = todayIso()): number {
  if (state.dailyXpDate !== today) return 0;
  return Math.max(0, Number(state.dailyXp) || 0);
}

function addDailyXp(state: GamificationState, earnedXp: number, today = todayIso()): { dailyXp: number; dailyXpDate: string } {
  const base = state.dailyXpDate === today ? Math.max(0, Number(state.dailyXp) || 0) : 0;
  return { dailyXp: base + Math.max(0, earnedXp), dailyXpDate: today };
}

function yesterdayIso(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function readGamification(userId?: string | null): GamificationState {
  const key = `${KEY_PREFIX}${userId || "guest"}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<GamificationState>;
    return {
      xp: Number(parsed.xp) || 0,
      streak: Number(parsed.streak) || 0,
      lastActiveDay: parsed.lastActiveDay ?? null,
      completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : [],
      completedGuides: Array.isArray(parsed.completedGuides) ? parsed.completedGuides : [],
      completedQuizzes: Array.isArray(parsed.completedQuizzes) ? parsed.completedQuizzes : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      dailyXp: Number(parsed.dailyXp) || 0,
      dailyXpDate: parsed.dailyXpDate ?? null,
      completedDailyChecks: Array.isArray(parsed.completedDailyChecks) ? parsed.completedDailyChecks : [],
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function writeGamification(state: GamificationState, userId?: string | null): void {
  const key = `${KEY_PREFIX}${userId || "guest"}`;
  try {
    localStorage.setItem(key, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(GAMIFICATION_EVENT, { detail: state }));
  } catch {
    /* localStorage blockiert */
  }
}

function updateStreak(state: GamificationState): { streak: number; lastActiveDay: string } {
  const today = todayIso();
  if (state.lastActiveDay === today) {
    return { streak: Math.max(1, state.streak), lastActiveDay: today };
  }
  if (state.lastActiveDay === yesterdayIso()) {
    return { streak: state.streak + 1, lastActiveDay: today };
  }
  return { streak: 1, lastActiveDay: today };
}

function evaluateBadges(state: GamificationState): string[] {
  const set = new Set(state.badges);
  if (state.completedSteps.length >= 1) set.add("first_step");
  if (state.completedSteps.length >= 5) set.add("five_steps");
  if (state.completedGuides.length >= 1) set.add("first_guide");
  if (state.completedQuizzes.length >= 1) set.add("quiz_starter");
  if (state.streak >= 3) set.add("streak_3");
  if (state.streak >= 7) set.add("streak_7");
  if (state.completedSteps.some((s) => s.startsWith("amex-us-beantragen:") || s.startsWith("us-llc:"))) {
    set.add("us_ready");
  }
  return [...set];
}

export function awardStepXp(
  guideSlug: string,
  stepSlug: string,
  opts?: { userId?: string | null; bonusXp?: number; guideCompleted?: boolean; title?: string },
): { state: GamificationState; earnedXp: number; newBadges: string[] } {
  const prev = readGamification(opts?.userId);
  const prevLvl = getLevelInfo(prev.xp).level;
  const key = `${guideSlug}:${stepSlug}`;
  const already = prev.completedSteps.includes(key);
  let earnedXp = already ? 0 : 100;
  if (opts?.bonusXp) earnedXp += opts.bonusXp;

  const completedSteps = already ? prev.completedSteps : [...prev.completedSteps, key];
  const completedGuides =
    opts?.guideCompleted && !prev.completedGuides.includes(guideSlug)
      ? [...prev.completedGuides, guideSlug]
      : prev.completedGuides;

  if (opts?.guideCompleted && !prev.completedGuides.includes(guideSlug)) {
    earnedXp += 250;
  }

  const streakInfo = updateStreak(prev);
  const dailyInfo = addDailyXp(prev, earnedXp);
  const draft: GamificationState = {
    ...prev,
    xp: prev.xp + earnedXp,
    streak: streakInfo.streak,
    lastActiveDay: streakInfo.lastActiveDay,
    dailyXp: dailyInfo.dailyXp,
    dailyXpDate: dailyInfo.dailyXpDate,
    completedSteps,
    completedGuides,
  };
  const badges = evaluateBadges(draft);
  const newBadges = badges.filter((b) => !prev.badges.includes(b));
  const next: GamificationState = { ...draft, badges };
  writeGamification(next, opts?.userId);
  const nextLvl = getLevelInfo(next.xp);
  if (earnedXp > 0) {
    emitCelebration({
      kind: opts?.guideCompleted ? "guide" : "step",
      earnedXp,
      streak: next.streak,
      newBadges,
      xp: next.xp,
      level: nextLvl.level,
      levelTitle: nextLvl.titel,
      levelUp: nextLvl.level > prevLvl,
      title: opts?.title,
    });
  }
  return { state: next, earnedXp, newBadges };
}

export function awardQuizXp(
  quizSlug: string,
  userId?: string | null,
): { state: GamificationState; earnedXp: number; newBadges: string[] } {
  const prev = readGamification(userId);
  const prevLvl = getLevelInfo(prev.xp).level;
  const already = prev.completedQuizzes.includes(quizSlug);
  const earnedXp = already ? 25 : 150;
  const completedQuizzes = already ? prev.completedQuizzes : [...prev.completedQuizzes, quizSlug];
  const streakInfo = updateStreak(prev);
  const dailyInfo = addDailyXp(prev, earnedXp);
  const draft: GamificationState = {
    ...prev,
    xp: prev.xp + earnedXp,
    streak: streakInfo.streak,
    lastActiveDay: streakInfo.lastActiveDay,
    dailyXp: dailyInfo.dailyXp,
    dailyXpDate: dailyInfo.dailyXpDate,
    completedQuizzes,
  };
  const badges = evaluateBadges(draft);
  const newBadges = badges.filter((b) => !prev.badges.includes(b));
  const next: GamificationState = { ...draft, badges };
  writeGamification(next, userId);
  const nextLvl = getLevelInfo(next.xp);
  emitCelebration({
    kind: "quiz",
    earnedXp,
    streak: next.streak,
    newBadges,
    xp: next.xp,
    level: nextLvl.level,
    levelTitle: nextLvl.titel,
    levelUp: nextLvl.level > prevLvl,
  });
  return { state: next, earnedXp, newBadges };
}

/** Vergibt einmalig +100 XP beim Abhaken eines Schritts im Dashboard-Fahrplan (+250 Bonus bei kompletter Phase). */
export function awardRoadmapStepXp(
  stepId: string,
  opts?: { userId?: string | null; title?: string; allDone?: boolean },
): { state: GamificationState; earnedXp: number; newBadges: string[] } {
  const prev = readGamification(opts?.userId);
  const prevLvl = getLevelInfo(prev.xp).level;
  const key = `roadmap:${stepId}`;
  const already = prev.completedSteps.includes(key);
  let earnedXp = already ? 0 : 100;
  if (opts?.allDone && !already) earnedXp += 150;

  if (earnedXp <= 0) {
    return { state: prev, earnedXp: 0, newBadges: [] };
  }

  const streakInfo = updateStreak(prev);
  const dailyInfo = addDailyXp(prev, earnedXp);
  const draft: GamificationState = {
    ...prev,
    xp: prev.xp + earnedXp,
    streak: streakInfo.streak,
    lastActiveDay: streakInfo.lastActiveDay,
    dailyXp: dailyInfo.dailyXp,
    dailyXpDate: dailyInfo.dailyXpDate,
    completedSteps: [...prev.completedSteps, key],
  };
  const badges = evaluateBadges(draft);
  const newBadges = badges.filter((b) => !prev.badges.includes(b));
  const next: GamificationState = { ...draft, badges };
  writeGamification(next, opts?.userId);
  const nextLvl = getLevelInfo(next.xp);
  emitCelebration({
    kind: opts?.allDone ? "guide" : "roadmap",
    earnedXp,
    streak: next.streak,
    newBadges,
    xp: next.xp,
    level: nextLvl.level,
    levelTitle: nextLvl.titel,
    levelUp: nextLvl.level > prevLvl,
    title: opts?.title,
  });
  return { state: next, earnedXp, newBadges };
}

/** Vergibt einmal pro Tag +50 XP für den interaktiven 60-Sekunden-Kurz-Check des Tages. */
export function awardDailyCheckXp(
  dateKey = todayIso(),
  opts?: { userId?: string | null; title?: string },
): { state: GamificationState; earnedXp: number; newBadges: string[] } {
  const prev = readGamification(opts?.userId);
  const prevLvl = getLevelInfo(prev.xp).level;
  const doneDays = prev.completedDailyChecks ?? [];
  const already = doneDays.includes(dateKey);
  const earnedXp = already ? 0 : 50;

  if (earnedXp <= 0) {
    return { state: prev, earnedXp: 0, newBadges: [] };
  }

  const streakInfo = updateStreak(prev);
  const dailyInfo = addDailyXp(prev, earnedXp);
  const draft: GamificationState = {
    ...prev,
    xp: prev.xp + earnedXp,
    streak: streakInfo.streak,
    lastActiveDay: streakInfo.lastActiveDay,
    dailyXp: dailyInfo.dailyXp,
    dailyXpDate: dailyInfo.dailyXpDate,
    completedDailyChecks: [...doneDays.slice(-30), dateKey],
  };
  const badges = evaluateBadges(draft);
  const newBadges = badges.filter((b) => !prev.badges.includes(b));
  const next: GamificationState = { ...draft, badges };
  writeGamification(next, opts?.userId);
  const nextLvl = getLevelInfo(next.xp);
  emitCelebration({
    kind: "daily",
    earnedXp,
    streak: next.streak,
    newBadges,
    xp: next.xp,
    level: nextLvl.level,
    levelTitle: nextLvl.titel,
    levelUp: nextLvl.level > prevLvl,
    title: opts?.title,
  });
  return { state: next, earnedXp, newBadges };
}

export function getLevelInfo(xp: number): LevelInfo {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] ?? { ...LEVELS[i], minXp: LEVELS[i].minXp + 1000 };
    }
  }
  const span = Math.max(1, next.minXp - current.minXp);
  const progressPercent = Math.min(100, Math.round(((xp - current.minXp) / span) * 100));
  return {
    level: current.level,
    titel: current.titel,
    minXp: current.minXp,
    nextXp: next.minXp,
    progressPercent,
  };
}
