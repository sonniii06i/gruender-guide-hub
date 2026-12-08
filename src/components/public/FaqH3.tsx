import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * FAQ als echte Überschriften (AEO-Konzept 08.12.2026): Jede Frage ist eine H3,
 * die Antwort steht direkt darunter im Text – nicht in einem zugeklappten <details>.
 * Dazu gehört immer ein FAQPage-JSON-LD mit denselben Fragen (faqSchema).
 */
export interface FaqEintrag {
  q: string;
  /** Klartext für das Schema; ohne `inhalt` auch die sichtbare Antwort. */
  a: string;
  inhalt?: ReactNode;
}

export function FaqH3({ items, titel = "Häufige Fragen", className }: { items: FaqEintrag[]; titel?: string; className?: string }) {
  return (
    <section className={cn("py-10", className)} aria-labelledby="faq-titel">
      <h2 id="faq-titel" className="text-2xl font-semibold text-foreground">
        {titel}
      </h2>
      <div className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
        {items.map((f) => (
          <div key={f.q} className="px-5 py-5 md:px-6">
            <h3 className="text-base font-semibold text-foreground">{f.q}</h3>
            <div className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{f.inhalt ?? <p>{f.a}</p>}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export interface Quelle {
  titel: string;
  url: string;
  /** Herausgeber, z. B. „Bundesministerium der Justiz“ */
  von?: string;
}

/** Sichtbare Quellenliste; dieselben URLs gehören ins `citation`-Array des JSON-LD. */
export function QuellenListe({ quellen, stand }: { quellen: Quelle[]; stand?: string }) {
  return (
    <section className="py-8" aria-labelledby="quellen-titel">
      <h2 id="quellen-titel" className="text-xl font-semibold text-foreground">
        Quellen
      </h2>
      {stand ? <p className="mt-1 text-sm text-muted-foreground">Geprüft am {stand}</p> : null}
      <ul className="mt-4 space-y-2 text-sm">
        {quellen.map((q) => (
          <li key={q.url}>
            <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
              {q.titel}
            </a>
            {q.von ? <span className="text-muted-foreground"> – {q.von}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export const citationSchema = (quellen: Quelle[]) =>
  quellen.map((q) => ({ "@type": "CreativeWork", name: q.titel, url: q.url, ...(q.von ? { publisher: { "@type": "Organization", name: q.von } } : {}) }));
