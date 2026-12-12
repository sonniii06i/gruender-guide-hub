import { describe, expect, it, beforeEach } from "vitest";
import {
  awardDailyCheckXp,
  awardQuizXp,
  awardRoadmapStepXp,
  awardStepXp,
  FELIX_CELEBRATION_EVENT,
  getTodayXp,
  type FelixCelebrationDetail,
  type GamificationState,
} from "@/lib/gamification";
import {
  daysSinceIso,
  getCelebrationCopy,
  getChatEmptyLine,
  getDemoMood,
  getFelixTapReaction,
  getMascotMood,
} from "@/lib/mascotMood";

const BASE_GAM: GamificationState = {
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  completedSteps: [],
  completedGuides: [],
  completedQuizzes: [],
  badges: [],
};

const BANNED_PATTERNS: [string, RegExp][] = [
  ["GEDANKENSTRICH", /[–—]/],
  ["NICHT_SONDERN", /\b(nicht|kein\w*|selten)\b[^.!?\n]{0,80}\bsondern\b/i],
  ["DROHUNG", /sonst droht|droht dir|drohen dir|bevor es zu spät ist|amazon sperrt|sperrt amazon|finanzamt/i],
  ["HYPE", /🚀|garantiert|stressfrei|kinderleicht|gamechanger|anwaltx/i],
];

describe("Duolingo-Zustandsmaschine (mascotMood)", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("berechnet Tage seit letzter Aktivität stabil", () => {
    expect(daysSinceIso(null, "2026-12-08")).toBeNull();
    expect(daysSinceIso("2026-12-08", "2026-12-08")).toBe(0);
    expect(daysSinceIso("2026-12-01", "2026-12-08")).toBe(7);
  });

  it("schaltet bei >= 5 Tagen Pause in den slump-Zustand (Duo-Hommage)", () => {
    const snap = getMascotMood({
      gam: { ...BASE_GAM, xp: 200, streak: 1, lastActiveDay: "2026-12-01" },
      erledigt: 1,
      gesamt: 6,
      naechsterTitel: "Fragebogen zur steuerlichen Erfassung",
      todayIso: "2026-12-08",
    });
    expect(snap.mood).toBe("slump");
    expect(snap.iosIcon).toBe("slump");
    expect(snap.headline).toContain("Tag 7 Pause");
  });

  it("schaltet bei 2 bis 4 Tagen Pause oder offenen Fristen in den nudge-Zustand (Side-Eye)", () => {
    const snap = getMascotMood({
      gam: { ...BASE_GAM, xp: 100, streak: 1, lastActiveDay: "2026-12-05" },
      erledigt: 1,
      gesamt: 6,
      naechsterTitel: "Gewerbe anmelden",
      todayIso: "2026-12-08",
    });
    expect(snap.mood).toBe("nudge");
    expect(snap.iosIcon).toBe("nudge");
    expect(snap.headline).toContain("Mittagsschlaf");
  });

  it("schaltet bei aktiver Serie oder heutigem Fortschritt in den cheer-Zustand", () => {
    const snap = getMascotMood({
      gam: { ...BASE_GAM, xp: 350, streak: 4, lastActiveDay: "2026-12-08" },
      erledigt: 2,
      gesamt: 6,
      naechsterTitel: "LUCID anmelden",
      todayIso: "2026-12-08",
    });
    expect(snap.mood).toBe("cheer");
    expect(snap.iosIcon).toBe("cheer");
    expect(snap.headline).toContain("4 Tage Serie");
  });

  it("schaltet bei frischem Start ohne Aktivität in ready", () => {
    const snap = getMascotMood({
      gam: BASE_GAM,
      erledigt: 0,
      gesamt: 6,
      naechsterTitel: "Rechtsform prüfen",
      todayIso: "2026-12-08",
    });
    expect(snap.mood).toBe("ready");
    expect(snap.iosIcon).toBe("default");
  });

  it("emittiert FELIX_CELEBRATION_EVENT bei XP-Gewinn in Guides und Quizzen", () => {
    const events: FelixCelebrationDetail[] = [];
    const listener = (e: Event) => events.push((e as CustomEvent<FelixCelebrationDetail>).detail);
    window.addEventListener(FELIX_CELEBRATION_EVENT, listener);
    try {
      awardStepXp("einzelunternehmen-gruendung", "schritt-1", {
        userId: "u-test",
        title: "Einzelunternehmen gründen",
      });
      awardQuizXp("gruendertyp", "u-test");
      expect(events.length).toBe(2);
      expect(events[0].kind).toBe("step");
      expect(events[0].earnedXp).toBe(100);
      expect(events[1].kind).toBe("quiz");
      expect(events[1].earnedXp).toBe(150);

      const roadmapRes = awardRoadmapStepXp("step-gewerbe", { userId: "u-test", title: "Gewerbe anmelden" });
      expect(roadmapRes.earnedXp).toBe(100);
      // Zweiter Aufruf für denselben Fahrplan-Schritt vergibt keine doppelten XP
      expect(awardRoadmapStepXp("step-gewerbe", { userId: "u-test" }).earnedXp).toBe(0);

      const dailyRes = awardDailyCheckXp("2026-12-08", { userId: "u-test", title: "Umsatzsteuer" });
      expect(dailyRes.earnedXp).toBe(50);
      expect(awardDailyCheckXp("2026-12-08", { userId: "u-test" }).earnedXp).toBe(0);
      expect(getTodayXp(dailyRes.state)).toBeGreaterThanOrEqual(400);
    } finally {
      window.removeEventListener(FELIX_CELEBRATION_EVENT, listener);
    }
  });

  it("hält alle Maskottchen-Texte frei von verbotenen Mustern, Gedankenstrichen und Drohungen", () => {
    const samples = [
      getMascotMood({ gam: BASE_GAM, erledigt: 0, gesamt: 6, naechsterTitel: "Gewerbe anmelden", todayIso: "2026-12-08" }),
      getMascotMood({ gam: { ...BASE_GAM, lastActiveDay: "2026-12-01", xp: 100 }, erledigt: 1, gesamt: 6, naechsterTitel: "ELSTER", todayIso: "2026-12-08" }),
      getMascotMood({ gam: { ...BASE_GAM, lastActiveDay: "2026-12-05", xp: 100 }, erledigt: 1, gesamt: 6, naechsterTitel: "ELSTER", offeneFristen: 2, todayIso: "2026-12-08" }),
      getMascotMood({ gam: { ...BASE_GAM, lastActiveDay: "2026-12-08", streak: 5, xp: 600 }, erledigt: 3, gesamt: 6, naechsterTitel: "LUCID", todayIso: "2026-12-08" }),
      getMascotMood({ gam: BASE_GAM, erledigt: 6, gesamt: 6, todayIso: "2026-12-08" }),
      getCelebrationCopy({ kind: "step", earnedXp: 100, streak: 1, newBadges: ["first_step"] }),
      getCelebrationCopy({ kind: "roadmap", earnedXp: 100, streak: 2, newBadges: [], title: "Gewerbe anmelden" }),
      getCelebrationCopy({ kind: "daily", earnedXp: 50, streak: 3, newBadges: [] }),
      getCelebrationCopy({ kind: "guide", earnedXp: 350, streak: 4, newBadges: ["first_guide"], title: "UG gründen" }),
      getCelebrationCopy({ kind: "quiz", earnedXp: 150, streak: 2, newBadges: ["quiz_starter"], score: 5, total: 5 }),
      getChatEmptyLine(BASE_GAM, "2026-12-08"),
      getChatEmptyLine({ ...BASE_GAM, lastActiveDay: "2026-12-01" }, "2026-12-08"),
      getDemoMood(0, 3),
      getDemoMood(1, 3),
      getDemoMood(3, 3),
      ...(["ready", "cheer", "nudge", "slump", "overwhelmed", "working"] as const).flatMap((m) =>
        [0, 1, 2].map((i) => getFelixTapReaction(m, i, "UG gründen")),
      ),
    ];

    const payload = JSON.stringify(samples);
    for (const [name, re] of BANNED_PATTERNS) {
      expect(payload, `Verbotenes Muster ${name} gefunden`).not.toMatch(re);
    }
  });
});
