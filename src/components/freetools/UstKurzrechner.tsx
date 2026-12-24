import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChoiceGroup, Field, ResultPanel, ResultRow, selectCls } from "@/components/cockpit/kit";
import { Gift, Plus, Trash2 } from "@/components/icons/gx";
import { UST_SAETZE, formatCent, leseBetrag, rechnePositionen, type Richtung, type UstSatzId } from "@/lib/ustRechnung";

interface Zeile {
  id: number;
  betrag: string;
  satz: UstSatzId;
}

const MAX_ZEILEN = 20;
const kurz = (id: UstSatzId) => {
  const s = UST_SAETZE.find((x) => x.id === id)!;
  return s.land === "Deutschland" ? `${s.prozent} %` : `${s.prozent} % ${s.land}`;
};

/** Freier Netto-/Brutto-Rechner auf /tools/ust-rechner. Rechnet nur im Browser, ohne Konto. */
export function UstKurzrechner() {
  const [richtung, setRichtung] = useState<Richtung>("netto");
  const [zeilen, setZeilen] = useState<Zeile[]>([{ id: 1, betrag: "100,00", satz: "de19" }]);
  const naechste = useRef(2);

  const aendern = (id: number, teil: Partial<Zeile>) => setZeilen((z) => z.map((x) => (x.id === id ? { ...x, ...teil } : x)));
  const gelesen = zeilen.map((z) => ({ satz: z.satz, cent: leseBetrag(z.betrag) }));
  const fehlerhaft = gelesen.some((p) => p.cent === null);
  const e = rechnePositionen(gelesen.flatMap((p) => (p.cent === null ? [] : [{ satz: p.satz, cent: p.cent }])), richtung);
  const ausland = zeilen.some((z) => !z.satz.startsWith("de"));
  const zuBrutto = richtung === "netto";

  return (
    <section id="rechner" className="scroll-mt-24 rounded-2xl border border-border bg-card p-4 shadow-card md:p-6">
      <div className="mb-5 flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green-soft text-brand-green">
          <Gift className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-semibold">Umsatzsteuer jetzt berechnen</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Kostenlos und ohne Konto. Deine Beträge bleiben in deinem Browser.
          </p>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.16fr)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-4">
          <ChoiceGroup<Richtung>
            label="Richtung"
            value={richtung}
            onChange={setRichtung}
            options={[
              { value: "netto", label: "Netto zu brutto", hint: "Steuer aufschlagen" },
              { value: "brutto", label: "Brutto zu netto", hint: "Steuer herausrechnen" },
            ]}
            className="[&>button]:flex-1"
          />

          {zeilen.map((z, i) => (
            <div key={z.id} role="group" aria-label={`Position ${i + 1}`} className="flex items-start gap-2">
              <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2">
                <Field
                  label={zuBrutto ? "Nettobetrag in €" : "Bruttobetrag in €"}
                  htmlFor={`ust-betrag-${z.id}`}
                  error={gelesen[i].cent === null ? "Bitte als Betrag eingeben, zum Beispiel 1.234,56." : undefined}
                >
                  <Input
                    id={`ust-betrag-${z.id}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={z.betrag}
                    aria-invalid={gelesen[i].cent === null}
                    onChange={(ev) => aendern(z.id, { betrag: ev.target.value })}
                    className="h-11 tabular"
                  />
                </Field>
                <Field label="Steuersatz" htmlFor={`ust-satz-${z.id}`}>
                  <select
                    id={`ust-satz-${z.id}`}
                    value={z.satz}
                    onChange={(ev) => aendern(z.id, { satz: ev.target.value as UstSatzId })}
                    className={selectCls}
                  >
                    {UST_SAETZE.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              {zeilen.length > 1 && (
                <button
                  type="button"
                  aria-label={`Position ${i + 1} entfernen`}
                  onClick={() => setZeilen((alt) => alt.filter((x) => x.id !== z.id))}
                  className="mt-[1.6rem] flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}

          {zeilen.length < MAX_ZEILEN && (
            <Button
              type="button"
              variant="outline"
              className="h-11 gap-2 rounded-xl"
              onClick={() => {
                const id = naechste.current++;
                setZeilen((alt) => [...alt, { id, betrag: "", satz: "de7" }]);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden="true" /> Position hinzufügen
            </Button>
          )}
        </div>

        <ResultPanel
          variant="ink"
          kicker="Ergebnis"
          title={zuBrutto ? "Bruttobetrag" : "Nettobetrag"}
          value={fehlerhaft ? "–" : formatCent(zuBrutto ? e.summe.brutto : e.summe.netto)}
          valueHint={fehlerhaft ? "Ein Betrag ist nicht lesbar." : undefined}
        >
          {!fehlerhaft && (
            <>
              <div className="divide-y divide-white/10 border-t border-white/10">
                <ResultRow label="Netto" value={formatCent(e.summe.netto)} />
                {e.gruppen.map((g) => (
                  <ResultRow
                    key={g.satz}
                    label={`Umsatzsteuer ${kurz(g.satz)}`}
                    hint={e.gruppen.length > 1 ? `auf ${formatCent(g.netto)} netto` : undefined}
                    value={formatCent(g.steuer)}
                  />
                ))}
                <ResultRow label="Brutto" value={formatCent(e.summe.brutto)} strong />
              </div>
              {e.rundungsdifferenz !== 0 && (
                <p className="mt-3 text-xs leading-relaxed">
                  Rundest du jede Position einzeln, weicht die Steuer um {formatCent(Math.abs(e.rundungsdifferenz))} ab. Hier ist je
                  Steuersatz einmal gerundet.
                </p>
              )}
              {ausland && (
                <p className="mt-3 text-xs leading-relaxed">
                  Auslandssätze gelten vor allem für Verkäufe an Privatkunden in diesem Land, wenn du über der EU-Schwelle von 10.000 €
                  liegst oder auf sie verzichtet hast.
                </p>
              )}
            </>
          )}
        </ResultPanel>
      </div>
    </section>
  );
}
