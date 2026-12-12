import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useAccess } from "@/hooks/useAccess";
import { invalidateGuideProgress, ladeFreischaltungKontext } from "@/hooks/useGuideFreischaltung";
import { pruefeGuideFreischaltung } from "@/lib/guideFreischaltung";
import { toast } from "sonner";
import { getPlaybook } from "@/data/playbooks";

export interface GuideStartOptionen {
  /** Nur für Admins: gesperrten Kurs zu Prüf- oder QA-Zwecken trotzdem öffnen. */
  adminBypass?: boolean;
}

export function useGuideStart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isAdmin } = useAccess();
  const [starting, setStarting] = useState<string | null>(null);

  const start = async (slug: string, opts?: GuideStartOptionen) => {
    const pb = getPlaybook(slug);
    if (!pb) return;
    if (!user) { navigate("/auth"); return; }
    if (starting) return; // Doppelklick legt sonst zwei Runs an
    setStarting(slug);
    try {
      // Jüngsten offenen Run nehmen. Bereits begonnene Läufe bleiben immer fortsetzbar.
      const { data: existing, error: findErr } = await supabase
        .from("playbook_runs")
        .select("id")
        .eq("user_id", user.id)
        .eq("playbook_slug", slug)
        .neq("status", "completed")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (findErr) { toast.error("Konnte Guide nicht starten. Bitte erneut versuchen."); return; }
      if (existing) { navigate(`/playbook/${existing.id}`); return; }

      const darfUmgehen = Boolean(opts?.adminBypass && isAdmin);
      if (!darfUmgehen) {
        const kontext = await ladeFreischaltungKontext(user.id);
        const status = pruefeGuideFreischaltung(slug, kontext);
        if (!status.freigeschaltet) {
          const ziel = status.naechsterFreierGuide?.kurzTitel ?? status.fehlend[0]?.label;
          toast.info(
            ziel
              ? `Erst „${ziel}“ abschließen — danach wird dieser Kurs freigeschaltet.`
              : "Dieser Kurs wird freigeschaltet, sobald die vorherige Stufe erledigt ist.",
          );
          navigate(`/playbook/preview/${slug}`);
          return;
        }
      }

      const { data, error } = await supabase.from("playbook_runs").insert({
        user_id: user.id,
        playbook_slug: slug,
        title: pb.title,
        total_steps: pb.steps.length,
      }).select("id").single();
      if (error || !data) { toast.error("Konnte Guide nicht starten"); return; }

      void invalidateGuideProgress({ gestartet: slug });

      await supabase.from("notifications").insert({
        user_id: user.id, kind: "info",
        title: `Guide gestartet: ${pb.title}`,
        body: "Schritt für Schritt – wir erinnern dich.",
        link: `/playbook/${data.id}`,
      });
      navigate(`/playbook/${data.id}`);
    } finally {
      setStarting(null);
    }
  };

  return { start, starting };
}
