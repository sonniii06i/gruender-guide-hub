import { ALL_BADGES, getLevelInfo, type GamificationState } from "@/lib/gamification";

export type MascotMood = "ready" | "nudge" | "cheer" | "overwhelmed" | "slump" | "working";
export type IosMascotIcon = "default" | "nudge" | "slump" | "cheer";

export interface MascotMoodSnapshot {
  mood: MascotMood;
  /** Dateiname ohne Endung in /public/mascots/ (1x + @2x WebP) */
  assetName: string;
  /** Quadratischer Avatar-Pfad für kompakte Pills & Chat */
  faceSrc: string;
  /** Ziel-Icon für die native iOS-App (CFBundleAlternateIcons) */
  iosIcon: IosMascotIcon;
  badge: string;
  tone: "green" | "navy" | "warning" | "muted";
  headline: string;
  subline: string;
  ctaLabel: string;
  daysInactive: number | null;
}

export const MOOD_ASSET: Record<MascotMood, string> = {
  ready: "felix-mood-ready",
  nudge: "felix-mood-nudge",
  cheer: "felix-mood-cheer",
  overwhelmed: "felix-mood-overwhelmed",
  slump: "felix-mood-slump",
  working: "felix-mood-working",
};

export const MOOD_FACE: Record<MascotMood, string> = {
  ready: "/mascots/felix-face-192.webp",
  nudge: "/mascots/felix-face-nudge.webp",
  cheer: "/mascots/felix-face-cheer.webp",
  overwhelmed: "/mascots/felix-face-overwhelmed.webp",
  slump: "/mascots/felix-face-slump.webp",
  working: "/mascots/felix-face-working.webp",
};

function currentTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Ganze Tage seit dem letzten aktiven Tag (ISO YYYY-MM-DD). */
export function daysSinceIso(lastActiveDay: string | null, todayIso = currentTodayIso()): number | null {
  if (!lastActiveDay) return null;
  const a = Date.parse(`${lastActiveDay}T12:00:00Z`);
  const b = Date.parse(`${todayIso}T12:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.max(0, Math.round((b - a) / 86_400_000));
}

function shortenStep(title?: string | null): string {
  const clean = (title ?? "").trim();
  if (!clean) return "Dein nächster Schritt";
  if (clean.length <= 34) return clean;
  return `${clean.slice(0, 31).trim()}...`;
}

/**
 * Zentrale Duolingo-Zustandsmaschine für Felix (GründerX Mini-Chef).
 * Reagiert auf Streak, Inaktivität, Fahrplan-Fortschritt und offene Fristen.
 * Harte Markenregel: trocken, konkret, entlastend, nie drohend.
 */
export function getMascotMood(input: {
  gam: GamificationState;
  erledigt: number;
  gesamt: number;
  naechsterTitel?: string | null;
  offeneFristen?: number;
  todayIso?: string;
}): MascotMoodSnapshot {
  const { gam, erledigt, gesamt, naechsterTitel, offeneFristen = 0 } = input;
  const today = input.todayIso ?? currentTodayIso();
  const daysInactive = daysSinceIso(gam.lastActiveDay, today);
  const activeToday = daysInactive === 0;
  const lvl = getLevelInfo(gam.xp);
  const restXp = Math.max(0, lvl.nextXp - gam.xp);
  const stepShort = shortenStep(naechsterTitel);
  const allDone = gesamt > 0 && erledigt >= gesamt;

  // 1. Längere Pause (>= 5 Tage): ikonische Duo-Hommage (Kaffee kalt)
  if (daysInactive !== null && daysInactive >= 5 && !allDone) {
    return {
      mood: "slump",
      assetName: MOOD_ASSET.slump,
      faceSrc: MOOD_FACE.slump,
      iosIcon: "slump",
      badge: `Tag ${daysInactive} Pause`,
      tone: "warning",
      headline: `Tag ${daysInactive} Pause. Mein Kaffee ist kalt.`,
      subline: `${stepShort} dauert nur wenige Minuten. Ein Klick und wir sind wieder im Geschäft.`,
      ctaLabel: "Kurz weitermachen",
      daysInactive,
    };
  }

  // 2. Alle Schritte dieser Phase erledigt: Jubel
  if (allDone) {
    return {
      mood: "cheer",
      assetName: MOOD_ASSET.cheer,
      faceSrc: MOOD_FACE.cheer,
      iosIcon: "cheer",
      badge: `${erledigt} / ${gesamt} erledigt`,
      tone: "green",
      headline: "Alle Schritte dieser Phase erledigt. Saubere Arbeit.",
      subline:
        gam.streak >= 2
          ? `${gam.streak} Tage Serie · Level ${lvl.level} (${lvl.titel}). Such dir den nächsten Kurs aus.`
          : `Level ${lvl.level} (${lvl.titel}) · Zeit für den nächsten Kurs oder ein kurzes Quiz.`,
      ctaLabel: "Alle Kurse öffnen",
      daysInactive,
    };
  }

  // 3. 2 bis 4 Tage Pause oder akute offene Fristen (nicht heute aktiv): Side-Eye + Uhr
  if ((daysInactive !== null && daysInactive >= 2) || (offeneFristen > 0 && !activeToday)) {
    const fristHinweis =
      offeneFristen > 0
        ? `${offeneFristen === 1 ? "1 Termin" : `${offeneFristen} Termine`} in den nächsten 14 Tagen. Kurz prüfen, +100 XP sichern.`
        : "Kurz abhaken, +100 XP sichern und den Kopf frei haben.";
    return {
      mood: "nudge",
      assetName: MOOD_ASSET.nudge,
      faceSrc: MOOD_FACE.nudge,
      iosIcon: "nudge",
      badge: offeneFristen > 0 ? `${offeneFristen} offen in 14 T.` : `${daysInactive} Tage Pause`,
      tone: "warning",
      headline: `${stepShort} wartet. Mein Mittagsschlaf auch.`,
      subline: fristHinweis,
      ctaLabel: "Schritt jetzt starten",
      daysInactive,
    };
  }

  // 4. Viele offene Pflichten am Anfang: Papierberg sortieren
  if (erledigt === 0 && offeneFristen >= 2) {
    return {
      mood: "overwhelmed",
      assetName: MOOD_ASSET.overwhelmed,
      faceSrc: MOOD_FACE.overwhelmed,
      iosIcon: "nudge",
      badge: "Reihenfolge zuerst",
      tone: "navy",
      headline: "Sieht nach Papierberg aus. Wir starten mit Nr. 1.",
      subline: `Zuerst ${stepShort}, der Rest kann warten.`,
      ctaLabel: "Mit Schritt 1 starten",
      daysInactive,
    };
  }

  // 5. Heute aktiv oder Streak >= 3: Feier-Zustand
  if (activeToday || gam.streak >= 3) {
    const streakText = gam.streak >= 2 ? `${gam.streak} Tage Serie` : "Heute aktiv";
    return {
      mood: "cheer",
      assetName: MOOD_ASSET.cheer,
      faceSrc: MOOD_FACE.cheer,
      iosIcon: "cheer",
      badge: streakText,
      tone: "green",
      headline: gam.streak >= 3 ? `${gam.streak} Tage Serie. Läuft sauber.` : "Heute schon abgeliefert. Weiter so.",
      subline:
        restXp > 0
          ? `Level ${lvl.level} (${lvl.titel}) · noch ${restXp} XP bis Level ${lvl.level + 1}.`
          : `Level ${lvl.level} (${lvl.titel}) erreicht.`,
      ctaLabel: "Nächsten Schritt öffnen",
      daysInactive,
    };
  }

  // 6. Frischer Start / Standard-Zustand: Souveräner Mini-Chef
  return {
    mood: "ready",
    assetName: MOOD_ASSET.ready,
    faceSrc: MOOD_FACE.ready,
    iosIcon: "default",
    badge: `Level ${lvl.level} · ${lvl.titel}`,
    tone: "navy",
    headline: `Bereit? Zuerst ${stepShort}.`,
    subline: "Ein Schritt nach dem anderen, der Rest kann warten.",
    ctaLabel: "Schritt jetzt öffnen",
    daysInactive,
  };
}

/** Trockene Duolingo-Feiertexte für abgeschlossene Lektionen, Guides, Tages-Checks und Quizze. */
export function getCelebrationCopy(input: {
  kind: "step" | "guide" | "quiz" | "daily" | "roadmap";
  earnedXp: number;
  streak: number;
  newBadges: string[];
  title?: string;
  score?: number | null;
  total?: number;
}): { mood: MascotMood; headline: string; subline: string; badgeTitles: string[] } {
  const badgeTitles = ALL_BADGES.filter((b) => input.newBadges.includes(b.id)).map((b) => b.titel);

  if (input.kind === "guide") {
    return {
      mood: "cheer",
      headline: "Kompletter Kurs abgehakt. Jetzt erstmal Kaffee.",
      subline: input.title
        ? `${input.title} abgeschlossen (+${input.earnedXp} XP).`
        : `Kurs komplett abgeschlossen (+${input.earnedXp} XP).`,
      badgeTitles,
    };
  }

  if (input.kind === "daily") {
    return {
      mood: "cheer",
      headline: input.streak >= 2 ? `Tages-Check drin. ${input.streak} Tage Serie.` : "Tages-Check bestanden.",
      subline: `+${input.earnedXp} XP gutgeschrieben. So bleibst du locker im Takt.`,
      badgeTitles,
    };
  }

  if (input.kind === "roadmap") {
    return {
      mood: "cheer",
      headline: input.title ? `${shortenStep(input.title)} erledigt.` : "Fahrplan-Schritt abgehakt.",
      subline: `+${input.earnedXp} XP gutgeschrieben. Ein Punkt weniger auf dem Zettel.`,
      badgeTitles,
    };
  }

  if (input.kind === "quiz") {
    const perfect = input.score !== null && input.score !== undefined && input.total && input.score >= input.total;
    return {
      mood: "cheer",
      headline: perfect ? "Volltreffer. Du kennst die Spielregeln." : "Check durch. Jetzt weißt du, was zuerst kommt.",
      subline: `+${input.earnedXp} XP für dein Gründer-Level gutgeschrieben.`,
      badgeTitles,
    };
  }

  return {
    mood: "cheer",
    headline:
      input.streak >= 3
        ? `Abgehakt. ${input.streak} Tage Serie stehen.`
        : "Abgehakt. Ein Formularpunkt weniger auf der Liste.",
    subline: `+${input.earnedXp} XP gutgeschrieben. Der nächste Schritt wartet schon.`,
    badgeTitles,
  };
}

/** Kurze, trockene Antworten beim Antippen von Mini-Chef Felix im Dashboard. */
export function getFelixTapReaction(mood: MascotMood, tapCount: number, nextStep?: string | null): string {
  const step = shortenStep(nextStep);
  const pools: Record<MascotMood, string[]> = {
    ready: [
      `Kaffee steht. Als Erstes: ${step}.`,
      "Fünf Minuten heute sparen dir nächste Woche zwei Stunden.",
      "Ein Haken nach dem anderen. Der Papierkram rennt nicht weg.",
    ],
    cheer: [
      "Läuft sauber. Heute abgeliefert.",
      "Serie steht. Hol dir noch den Tages-Check oder mach direkt weiter.",
      "So gefällt mir das: erst machen, dann Kaffee.",
    ],
    nudge: [
      `${step} wartet immer noch. Mein Mittagsschlaf auch.`,
      "Zwei Klicks, +100 XP und der Kopf ist wieder frei.",
      "Ich schau auf die Uhr, du machst kurz den nächsten Haken.",
    ],
    slump: [
      "Mein Kaffee ist kalt. Ein einziger Schritt reicht fürs Comeback.",
      `Komm, wir ziehen ${step} in drei Minuten zusammen durch.`,
      "Kein Stress wegen der Pause. Hauptsache, du steigst heute wieder ein.",
    ],
    overwhelmed: [
      "Atmen. Wir sortieren den Stapel von oben nach unten.",
      `Vergiss den Rest für heute: nur ${step}.`,
      "Behördendeutsch klären wir zusammen im Chat, wenn du hängst.",
    ],
    working: [
      "Ich rechne schon mal mit. Mach ruhig im eigenen Tempo.",
      "Guter Fokus. Direkt abhaken, sobald du durch bist.",
    ],
  };
  const list = pools[mood] ?? pools.ready;
  return list[Math.abs(tapCount) % list.length];
}

/** Einzeiler für den Felix-Chat-Startzustand, abgestimmt auf den aktuellen Stand. */
export function getChatEmptyLine(
  gam: GamificationState,
  todayIso = currentTodayIso(),
): { mood: MascotMood; badge: string; line: string } {
  const days = daysSinceIso(gam.lastActiveDay, todayIso);
  if (days !== null && days >= 5) {
    return {
      mood: "slump",
      badge: `Tag ${days} Pause`,
      line: "Schön, dass du wieder da bist. Welche Formularzeile klären wir zuerst?",
    };
  }
  if (gam.streak >= 3) {
    return {
      mood: "cheer",
      badge: `${gam.streak} Tage Serie`,
      line: "Serie läuft. Stell deine nächste Frage zu Rechtsform, ELSTER oder Shop-Setup.",
    };
  }
  if (gam.xp > 0) {
    return {
      mood: "ready",
      badge: `${gam.xp} XP`,
      line: "Kurz fragen, Quelle bekommen, weiterarbeiten.",
    };
  }
  return {
    mood: "ready",
    badge: "Mini-Chef · KI-Co-Pilot",
    line: "Sag mir kurz, wo du gerade hängst. Ich zeig dir die Reihenfolge.",
  };
}

/** Live-Reaktion in der interaktiven Hero-Vorschau auf der Landingpage. */
export function getDemoMood(
  doneCount: number,
  totalCount: number,
): { mood: MascotMood; badge: string; line: string } {
  if (doneCount >= totalCount && totalCount > 0) {
    return {
      mood: "cheer",
      badge: "Alle 3 abgehakt",
      line: "Sauber. Genau so klickst du dich durch alle 81 Kurse.",
    };
  }
  if (doneCount === 0) {
    return {
      mood: "nudge",
      badge: "0 erledigt",
      line: "Hake oben Schritt 1 ab. Dauert zwei Sekunden.",
    };
  }
  return {
    mood: "ready",
    badge: `${doneCount} von ${totalCount} erledigt`,
    line: "Guter Start. Klick den nächsten Punkt ab, dann siehst du den Ablauf.",
  };
}
