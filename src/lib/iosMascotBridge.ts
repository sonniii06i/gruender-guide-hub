import type { IosMascotIcon, MascotMoodSnapshot } from "@/lib/mascotMood";

/**
 * Sichere Bridge zur nativen GründerX iOS-App (GruenderXMascot Capacitor-Plugin).
 * Im Browser ein lautloser No-Op; auf iOS synchronisiert sie:
 * 1. Dynamische App-Icons (Aktiv / Side-Eye / 7-Tage-Pause / Jubel)
 * 2. Live-Status für WidgetKit (App-Group UserDefaults)
 * 3. Trockene, nicht-drohende lokale Erinnerungen (nur bei erteilter Push-Freigabe)
 */

const ICON_SYNC_KEY = "gx-ios-mascot-icon-v1";

interface GruenderXMascotPlugin {
  setAppIcon?: (options: { icon: IosMascotIcon }) => Promise<{ applied?: boolean }>;
  syncMascotState?: (options: {
    mood: string;
    iosIcon: IosMascotIcon;
    headline: string;
    subline: string;
    badge: string;
    streak: number;
    xp: number;
    level: number;
    levelTitle: string;
    nextStepTitle: string;
    erledigt: number;
    gesamt: number;
  }) => Promise<void>;
  scheduleReminders?: (options: { nextStepTitle: string; streak: number }) => Promise<void>;
}

function getMascotPlugin(): GruenderXMascotPlugin | null {
  if (typeof window === "undefined") return null;
  const cap = (
    window as unknown as { Capacitor?: { Plugins?: { GruenderXMascot?: GruenderXMascotPlugin } } }
  ).Capacitor;
  return cap?.Plugins?.GruenderXMascot ?? null;
}

export function syncIosMascot(input: {
  snapshot: MascotMoodSnapshot;
  streak: number;
  xp: number;
  level: number;
  levelTitle: string;
  nextStepTitle: string;
  erledigt: number;
  gesamt: number;
}): void {
  const plugin = getMascotPlugin();
  if (!plugin) return;

  try {
    void plugin.syncMascotState?.({
      mood: input.snapshot.mood,
      iosIcon: input.snapshot.iosIcon,
      headline: input.snapshot.headline,
      subline: input.snapshot.subline,
      badge: input.snapshot.badge,
      streak: input.streak,
      xp: input.xp,
      level: input.level,
      levelTitle: input.levelTitle,
      nextStepTitle: input.nextStepTitle,
      erledigt: input.erledigt,
      gesamt: input.gesamt,
    });
  } catch {
    /* ignore */
  }

  try {
    void plugin.scheduleReminders?.({
      nextStepTitle: input.nextStepTitle,
      streak: input.streak,
    });
  } catch {
    /* ignore */
  }

  // App-Icon nur wechseln, wenn sich der Zustand wirklich geändert hat
  try {
    const prev = localStorage.getItem(ICON_SYNC_KEY);
    if (prev !== input.snapshot.iosIcon) {
      localStorage.setItem(ICON_SYNC_KEY, input.snapshot.iosIcon);
      void plugin.setAppIcon?.({ icon: input.snapshot.iosIcon });
    }
  } catch {
    /* ignore */
  }
}
