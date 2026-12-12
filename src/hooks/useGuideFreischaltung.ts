import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { ladeSupabase } from "@/integrations/supabase/lazy";
import { useAuth } from "@/hooks/useAuth";
import { GAMIFICATION_EVENT, readGamification } from "@/lib/gamification";
import {
  PROFILE_UPDATE_EVENT,
  readProfileCache,
  writeProfileCache,
  type CachedProfile,
} from "@/lib/profileCache";
import type { PlanProfil } from "@/lib/startplan";
import {
  freischaltungUebersicht,
  neuFreigeschaltetNach,
  pruefeGuideFreischaltung,
  type FreischaltungKontext,
  type FreischaltungUebersicht,
  type GuideFreischaltungStatus,
} from "@/lib/guideFreischaltung";
import type { Playbook } from "@/data/playbooks";

interface ProgressSnap {
  loading: boolean;
  known: boolean;
  profil: PlanProfil;
  dbErledigt: string[];
  dbGestartet: string[];
}

const EMPTY_SNAP: ProgressSnap = {
  loading: false,
  known: false,
  profil: {},
  dbErledigt: [],
  dbGestartet: [],
};

const REVALIDATE_MS = 60_000;

const store = {
  userId: null as string | null,
  snap: { ...EMPTY_SNAP } as ProgressSnap,
  inflight: null as Promise<void> | null,
  loadedAt: 0,
  listeners: new Set<() => void>(),
};

const emit = () => store.listeners.forEach((l) => l());
const setSnap = (patch: Partial<ProgressSnap>) => {
  store.snap = { ...store.snap, ...patch };
  emit();
};

function profilAusCache(userId: string): PlanProfil {
  const c = readProfileCache(userId);
  if (!c) return {};
  return {
    business_model: c.business_model ?? null,
    founder_stage: c.founder_stage ?? null,
    legal_form: c.legal_form ?? null,
  };
}

async function fetchGuideProgress(userId: string): Promise<void> {
  if (store.inflight) return store.inflight;
  const run = (async () => {
    if (!store.snap.known) setSnap({ loading: true });
    try {
      const supabase = await ladeSupabase();
      const [profRes, runsRes] = await Promise.all([
        supabase
          .from("profiles")
          .select("first_name, onboarding_completed, business_model, founder_stage, legal_form")
          .eq("id", userId)
          .maybeSingle(),
        supabase
          .from("playbook_runs")
          .select("playbook_slug, status")
          .eq("user_id", userId)
          .limit(300),
      ]);
      if (store.userId !== userId) return;

      const profil: PlanProfil = profRes.data
        ? {
            business_model: profRes.data.business_model ?? null,
            founder_stage: profRes.data.founder_stage ?? null,
            legal_form: profRes.data.legal_form ?? null,
          }
        : store.snap.profil;

      if (profRes.data) {
        writeProfileCache(userId, {
          ...(readProfileCache(userId) ?? { first_name: null, onboarding_completed: null }),
          first_name: profRes.data.first_name ?? null,
          onboarding_completed: profRes.data.onboarding_completed ?? null,
          business_model: profRes.data.business_model ?? null,
          founder_stage: profRes.data.founder_stage ?? null,
          legal_form: profRes.data.legal_form ?? null,
        });
      }

      const rows = (runsRes.data ?? []) as { playbook_slug: string; status: string }[];
      const dbGestartet = [...new Set(rows.map((r) => r.playbook_slug).filter(Boolean))];
      const dbErledigt = [
        ...new Set(rows.filter((r) => r.status === "completed").map((r) => r.playbook_slug).filter(Boolean)),
      ];

      store.loadedAt = Date.now();
      setSnap({
        loading: false,
        known: true,
        profil,
        dbErledigt,
        dbGestartet,
      });
    } catch (e) {
      if (store.userId !== userId) return;
      console.warn("useGuideFreischaltung: Abfrage fehlgeschlagen", e);
      setSnap({ loading: false });
    }
  })().finally(() => {
    if (store.inflight === run) store.inflight = null;
  });
  store.inflight = run;
  return run;
}

function switchUser(userId: string | null) {
  if (store.userId === userId) return;
  store.userId = userId;
  store.inflight = null;
  store.loadedAt = 0;
  if (!userId) {
    store.snap = { ...EMPTY_SNAP };
    emit();
    return;
  }
  store.snap = {
    loading: true,
    known: false,
    profil: profilAusCache(userId),
    dbErledigt: [],
    dbGestartet: [],
  };
  emit();
  void fetchGuideProgress(userId);
}

/**
 * Nach Start/Abschluss eines Kurses oder Profiländerung sofort den gemeinsamen
 * Freischalt-Stand aktualisieren (optional mit optimistischem Patch).
 */
export function invalidateGuideProgress(patch?: {
  gestartet?: string;
  erledigt?: string;
  profil?: PlanProfil;
}): Promise<void> {
  const userId = store.userId;
  if (!userId) return Promise.resolve();
  if (patch) {
    const dbGestartet = patch.gestartet && !store.snap.dbGestartet.includes(patch.gestartet)
      ? [...store.snap.dbGestartet, patch.gestartet]
      : store.snap.dbGestartet;
    const dbErledigt = patch.erledigt && !store.snap.dbErledigt.includes(patch.erledigt)
      ? [...store.snap.dbErledigt, patch.erledigt]
      : store.snap.dbErledigt;
    setSnap({
      dbGestartet,
      dbErledigt,
      ...(patch.profil ? { profil: patch.profil } : {}),
    });
  }
  store.inflight = null;
  return fetchGuideProgress(userId);
}

/**
 * Lädt für einen Nutzer den maßgeblichen Freischalt-Kontext direkt (z. B. beim
 * Deep-Link auf /playbook/<slug> vor dem Anlegen eines neuen Runs).
 */
export async function ladeFreischaltungKontext(userId: string): Promise<FreischaltungKontext> {
  switchUser(userId);
  if (!store.snap.known) {
    await fetchGuideProgress(userId);
  }
  const gam = readGamification(userId);
  const erledigteGuides = new Set<string>([...store.snap.dbErledigt, ...gam.completedGuides]);
  const gestarteteGuides = new Set<string>(store.snap.dbGestartet);
  return {
    profil: store.snap.profil,
    erledigteGuides,
    gestarteteGuides,
  };
}

/** Nur für Tests: gemeinsamen Store zurücksetzen. */
export function __resetGuideFreischaltungStore(): void {
  store.userId = null;
  store.inflight = null;
  store.loadedAt = 0;
  store.snap = { ...EMPTY_SNAP };
  emit();
}

const subscribe = (l: () => void) => {
  store.listeners.add(l);
  return () => {
    store.listeners.delete(l);
  };
};
const getSnap = () => store.snap;

export interface UseGuideFreischaltungResult {
  loading: boolean;
  known: boolean;
  profil: PlanProfil;
  erledigteGuides: Set<string>;
  gestarteteGuides: Set<string>;
  kontext: FreischaltungKontext;
  uebersicht: FreischaltungUebersicht;
  statusFuer: (slug: string) => GuideFreischaltungStatus;
  neuFreigeschaltet: (abgeschlossenerSlug: string) => Playbook[];
  refresh: () => Promise<void>;
}

export function useGuideFreischaltung(): UseGuideFreischaltungResult {
  const { user, loading: authLoading } = useAuth();
  const snap = useSyncExternalStore(subscribe, getSnap, getSnap);
  const userId = user?.id ?? null;
  const [localTick, setLocalTick] = useState(0);

  useEffect(() => {
    if (authLoading) return;
    switchUser(userId);
    if (userId && store.snap.known && Date.now() - store.loadedAt > REVALIDATE_MS) {
      void fetchGuideProgress(userId);
    }
  }, [userId, authLoading]);

  useEffect(() => {
    if (!userId) return;
    const onGam = () => setLocalTick((n) => n + 1);
    const onProfile = (e: Event) => {
      const detail = (e as CustomEvent<CachedProfile>).detail;
      if (detail && store.userId === userId) {
        setSnap({
          profil: {
            business_model: detail.business_model ?? null,
            founder_stage: detail.founder_stage ?? null,
            legal_form: detail.legal_form ?? null,
          },
        });
      }
    };
    window.addEventListener(GAMIFICATION_EVENT, onGam);
    window.addEventListener(PROFILE_UPDATE_EVENT, onProfile);
    return () => {
      window.removeEventListener(GAMIFICATION_EVENT, onGam);
      window.removeEventListener(PROFILE_UPDATE_EVENT, onProfile);
    };
  }, [userId]);

  const stale = authLoading || store.userId !== userId;
  const activeSnap = stale
    ? { ...EMPTY_SNAP, loading: authLoading || !!userId, profil: userId ? profilAusCache(userId) : {} }
    : snap;

  const gamCompleted = useMemo(() => {
    void localTick;
    return readGamification(userId).completedGuides;
  }, [userId, localTick]);

  const erledigteGuides = useMemo(
    () => new Set<string>([...activeSnap.dbErledigt, ...gamCompleted]),
    [activeSnap.dbErledigt, gamCompleted],
  );

  const gestarteteGuides = useMemo(
    () => new Set<string>(activeSnap.dbGestartet),
    [activeSnap.dbGestartet],
  );

  const kontext: FreischaltungKontext = useMemo(
    () => ({
      profil: activeSnap.profil,
      erledigteGuides,
      gestarteteGuides,
    }),
    [activeSnap.profil, erledigteGuides, gestarteteGuides],
  );

  const statusFuer = useCallback(
    (slug: string) => pruefeGuideFreischaltung(slug, kontext),
    [kontext],
  );

  const neuFreigeschaltet = useCallback(
    (abgeschlossenerSlug: string) => neuFreigeschaltetNach(abgeschlossenerSlug, kontext),
    [kontext],
  );

  const uebersicht = useMemo(() => freischaltungUebersicht(kontext), [kontext]);

  const refresh = useCallback(
    () => (userId ? invalidateGuideProgress() : Promise.resolve()),
    [userId],
  );

  return {
    loading: activeSnap.loading,
    known: activeSnap.known,
    profil: activeSnap.profil,
    erledigteGuides,
    gestarteteGuides,
    kontext,
    uebersicht,
    statusFuer,
    neuFreigeschaltet,
    refresh,
  };
}
