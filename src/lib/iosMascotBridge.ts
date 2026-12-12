import type { IosMascotIcon, MascotMoodSnapshot } from "@/lib/mascotMood";

/**
 * Sichere Bridge zur nativen GründerX iOS-App (GruenderXMascot Capacitor-Plugin).
 * Im Browser ein lautloser No-Op; auf iOS synchronisiert sie:
 * 1. Dynamische App-Icons (Aktiv / Side-Eye / 7-Tage-Pause / Jubel — automatisch oder manuell)
 * 2. Live-Status für WidgetKit (App-Group UserDefaults)
 * 3. Trockene, nicht-drohende lokale Erinnerungen (nur bei erteilter Push-Freigabe)
 */

const ICON_SYNC_KEY = "gx-ios-mascot-icon-v1";
const ICON_PREF_KEY = "gx-ios-mascot-icon-pref-v1";

export type IosIconPreference = "auto" | IosMascotIcon;

interface GruenderXMascotPlugin {
  setAppIcon?: (options: { icon: IosMascotIcon }) => Promise<{ applied?: boolean; icon?: string; reason?: string }>;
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

export function getIosIconPreference(): IosIconPreference {
  try {
    const raw = localStorage.getItem(ICON_PREF_KEY);
    if (raw === "default" || raw === "nudge" || raw === "slump" || raw === "cheer" || raw === "auto") {
      return raw;
    }
  } catch {
    /* ignore */
  }
  return "auto";
}

export function setIosIconPreference(pref: IosIconPreference): void {
  try {
    localStorage.setItem(ICON_PREF_KEY, pref);
  } catch {
    /* ignore */
  }
}

export async function applyManualIosMascotIcon(
  pref: IosIconPreference,
): Promise<{ applied: boolean; reason?: string }> {
  setIosIconPreference(pref);
  const plugin = getMascotPlugin();
  if (!plugin?.setAppIcon) return { applied: false, reason: "web" };
  const target: IosMascotIcon = pref === "auto" ? "default" : pref;
  try {
    localStorage.setItem(ICON_SYNC_KEY, target);
    const res = await plugin.setAppIcon({ icon: target });
    return { applied: Boolean(res?.applied), reason: res?.reason };
  } catch {
    return { applied: false, reason: "error" };
  }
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
    void Promise.resolve(
      plugin.syncMascotState?.({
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
      }),
    ).catch(() => undefined);
  } catch {
    /* ignore */
  }

  try {
    void Promise.resolve(
      plugin.scheduleReminders?.({
        nextStepTitle: input.nextStepTitle,
        streak: input.streak,
      }),
    ).catch(() => undefined);
  } catch {
    /* ignore */
  }

  // App-Icon nur wechseln, wenn der Nutzer auf "auto" steht und sich der Zustand wirklich geändert hat
  try {
    const pref = getIosIconPreference();
    if (pref !== "auto") return;
    const prev = localStorage.getItem(ICON_SYNC_KEY);
    if (prev !== input.snapshot.iosIcon) {
      localStorage.setItem(ICON_SYNC_KEY, input.snapshot.iosIcon);
      void Promise.resolve(plugin.setAppIcon?.({ icon: input.snapshot.iosIcon })).catch(() => undefined);
    }
  } catch {
    /* ignore */
  }
}
