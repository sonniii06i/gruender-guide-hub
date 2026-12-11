import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "@/components/icons/gx";
import { StartAngebotButton } from "@/components/StartAngebotButton";
import { anschlussFuerVorlage, zugangText } from "@/data/anschluss";
import type { VorlagenKategorie } from "@/data/vorlagen/types";

interface Props {
  slug: string;
  kategorie: VorlagenKategorie;
  eingeloggt: boolean;
  /** Schmale Fassung für die Seitenleiste. */
  schmal?: boolean;
}

/**
 * Kasten nach dem ersten Download (VorlageDetail). Zuerst, was nach genau dieser Vorlage sachlich ansteht,
 * darunter das Startangebot. Der frühere allgemeine Kasten (Abo oder Konto) hatte 30.11.–11.12. bei
 * 139 Personen-Tagen mit Download keinen Klick.
 */
export function NachDemDownload({ slug, kategorie, eingeloggt, schmal = false }: Props) {
  return (
    <div
      className={`rounded-2xl border border-foreground/25 bg-accent/40 ${schmal ? "p-4" : "mt-6 p-5"}`}
      data-testid="vorlage-weiter"
      role="status"
    >
      <h2 className={`flex items-center gap-2 font-semibold text-foreground ${schmal ? "text-base" : "text-lg"}`}>
        <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" /> Geladen. Das steht danach an:
      </h2>
      <ul className={`mt-3 grid gap-2 ${schmal ? "" : "sm:grid-cols-2"}`}>
        {anschlussFuerVorlage(slug, kategorie).map((a) => (
          <li key={a.to}>
            <Link
              to={a.to}
              data-cta={`vorlage-danach:${a.to}`}
              className="press group flex h-full min-h-11 flex-col rounded-xl border border-border bg-card p-3.5 transition-colors hover:border-foreground/30"
            >
              <span className="flex items-start justify-between gap-2 text-sm font-semibold leading-snug text-foreground">
                {a.titel}
                <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
              </span>
              <span className="mt-1 text-[13px] leading-snug text-muted-foreground">{a.text}</span>
              <span className={`mt-1.5 text-xs font-medium ${a.frei ? "text-brand-green" : "text-muted-foreground"}`}>{zugangText(a)}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        Im Abo erklärt dir Felix, der KI-Assistent von GründerX, außerdem jede Klausel deiner Vorlage.
      </p>
      <StartAngebotButton cta="vorlage-weiter:start1" variant="outline" className={schmal ? "mt-3" : "mt-3 sm:max-w-sm"} />
      {!eingeloggt && (
        <p className="mt-2 text-sm">
          <Link to="/auth" data-cta="vorlage-weiter:konto" className="inline-flex min-h-11 items-center font-semibold text-accent-blue hover:underline sm:min-h-0">
            Erst mal kostenloses Konto
          </Link>
        </p>
      )}
    </div>
  );
}
