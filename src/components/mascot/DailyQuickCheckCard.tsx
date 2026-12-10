import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, RefreshCw, Sparkles, XCircle, Zap } from "@/components/icons/gx";
import { awardDailyCheckXp, getTodayIso, type GamificationState } from "@/lib/gamification";
import { MOOD_FACE } from "@/lib/mascotMood";
import { hapticLight, hapticSuccess, hapticWarning } from "@/lib/haptics";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DailyQuestion {
  id: string;
  kategorie: string;
  frage: string;
  optionen: { id: string; label: string; ok: boolean }[];
  erklaerung: string;
  quelle: string;
  zielLink: string;
  zielLabel: string;
}

const DAILY_QUESTIONS: DailyQuestion[] = [
  {
    id: "elster-frist",
    kategorie: "Finanzamt & Start",
    frage: "Wie lange hast du nach Start für den Fragebogen zur steuerlichen Erfassung?",
    optionen: [
      { id: "a", label: "1 Monat ab Beginn der Tätigkeit", ok: true },
      { id: "b", label: "Erst bis zur ersten Einkommensteuererklärung", ok: false },
      { id: "c", label: "6 Monate ab dem ersten Euro Umsatz", ok: false },
    ],
    erklaerung: "Die Ein-Monats-Frist läuft ab Tätigkeitsbeginn über ELSTER. Du musst dafür auf keinen Brief vom Finanzamt warten.",
    quelle: "§ 138 Abs. 4 AO",
    zielLink: "/cockpit/fse-wizard",
    zielLabel: "FsE-Wizard öffnen",
  },
  {
    id: "kleinunternehmer-grenzen",
    kategorie: "Umsatzsteuer",
    frage: "Welche Umsatzgrenzen gelten für die Kleinunternehmerregelung in Deutschland?",
    optionen: [
      { id: "a", label: "22.000 € Vorjahr und 50.000 € laufendes Jahr", ok: false },
      { id: "b", label: "25.000 € Vorjahr und 100.000 € laufendes Jahr", ok: true },
      { id: "c", label: "50.000 € Vorjahr ohne Grenze im laufenden Jahr", ok: false },
    ],
    erklaerung: "Seit 2025 liegen die Grenzen bei 25.000 € im Vorjahr und 100.000 € im laufenden Jahr. Überschreitest du 100.000 € unterjährig, fällt die Regelung sofort weg.",
    quelle: "§ 19 Abs. 1 UStG",
    zielLink: "/cockpit/kleinunternehmer-waechter",
    zielLabel: "Kleinunternehmer-Wächter",
  },
  {
    id: "transparenzregister",
    kategorie: "UG & GmbH",
    frage: "Muss eine Ein-Personen-GmbH oder UG aktiv ins Transparenzregister eingetragen werden?",
    optionen: [
      { id: "a", label: "Nein, der Handelsregister-Eintrag reicht automatisch aus", ok: false },
      { id: "b", label: "Ja, seit 2021 gilt das Vollregister für alle GmbHs und UGs", ok: true },
      { id: "c", label: "Erst ab 500.000 € Jahresumsatz", ok: false },
    ],
    erklaerung: "Die frühere Mitteilungsfiktion ist entfallen. Jede GmbH und UG trägt ihre wirtschaftlich Berechtigten aktiv im Transparenzregister ein.",
    quelle: "§ 20 GwG",
    zielLink: "/playbooks",
    zielLabel: "GmbH-/UG-Kurse öffnen",
  },
  {
    id: "lucid-verpackung",
    kategorie: "E-Commerce & Versand",
    frage: "Wann brauchst du die LUCID-Registrierung und eine Verpackungslizenz beim Online-Verkauf?",
    optionen: [
      { id: "a", label: "Vor dem allerersten Paket an private Endkunden in Deutschland", ok: true },
      { id: "b", label: "Erst ab 1.000 Paketen im Jahr", ok: false },
      { id: "c", label: "Nur bei eigenen Kartons, nie bei Amazon FBA", ok: false },
    ],
    erklaerung: "Es gibt keine Bagatellgrenze. Sobald verkaufsfertige Ware mit Verpackung an Endkunden in Deutschland geht, muss LUCID vorher stehen.",
    quelle: "§ 6, § 7 VerpackDG",
    zielLink: "/cockpit/lucid-wizard",
    zielLabel: "LUCID-Wizard starten",
  },
  {
    id: "gewerbesteuer-freibetrag",
    kategorie: "Steuern & Rechtsform",
    frage: "Ab welchem Gewinn zahlen Einzelunternehmen und GbR überhaupt Gewerbesteuer?",
    optionen: [
      { id: "a", label: "Ab dem ersten Euro Gewinn", ok: false },
      { id: "b", label: "Über 24.500 € Gewerbeertrag pro Jahr", ok: true },
      { id: "c", label: "Über 50.000 € Gewinn pro Jahr", ok: false },
    ],
    erklaerung: "Einzelunternehmen und Personengesellschaften haben 24.500 € Freibetrag pro Jahr. Bei GmbH und UG gibt es keinen Gewerbesteuer-Freibetrag.",
    quelle: "§ 11 Abs. 1 GewStG",
    zielLink: "/wizard/rechtsform",
    zielLabel: "Rechtsform-Rechner",
  },
  {
    id: "impressum-pflicht",
    kategorie: "Website & Recht",
    frage: "Welche Angabe gehört bei geschäftsmäßigen Websites immer ins Impressum?",
    optionen: [
      { id: "a", label: "Nur ein Spitzname und eine Instagram-DM", ok: false },
      { id: "b", label: "Ladungsfähige Anschrift, vollständiger Name und schnelle Kontaktmöglichkeit", ok: true },
      { id: "c", label: "Nur ein Postfach ohne E-Mail-Adresse", ok: false },
    ],
    erklaerung: "Ein reines Postfach reicht nicht. Name bzw. Firma, ladungsfähige Anschrift und E-Mail plus ein zweiter schneller Kontaktweg sind Pflicht.",
    quelle: "§ 5 DDG",
    zielLink: "/cockpit/erste-schritte-roadmap",
    zielLabel: "Erste-Schritte-Check",
  },
  {
    id: "u18-familiengericht",
    kategorie: "Start unter 18",
    frage: "Wann kommen bei Minderjährigen die Eltern und das Familiengericht dazu?",
    optionen: [
      { id: "a", label: "Schon beim ersten Programmieren einer Test-App ohne Einnahmen", ok: false },
      { id: "b", label: "Für ein eigenes, selbstständiges Gewerbe auf deinen Namen", ok: true },
      { id: "c", label: "Erst ab dem 18. Geburtstag", ok: false },
    ],
    erklaerung: "Lernen und Prototypen bauen geht sofort. Für ein eigenes Gewerbe mit dauerhafter Gewinnabsicht brauchst du die Ermächtigung über Eltern und Familiengericht.",
    quelle: "§ 112 BGB",
    zielLink: "/playbooks",
    zielLabel: "U18-Guide öffnen",
  },
  {
    id: "aufbewahrung-belege",
    kategorie: "Buchhaltung",
    frage: "Wie lange musst du Buchungsbelege wie Rechnungen in Deutschland aufbewahren?",
    optionen: [
      { id: "a", label: "2 Jahre", ok: false },
      { id: "b", label: "8 Jahre (für ab 2025 geltende Fristen; Jahresabschlüsse 10 Jahre)", ok: true },
      { id: "c", label: "Nur bis das Finanzamt den Steuerbescheid schickt", ok: false },
    ],
    erklaerung: "Seit dem Bürokratieentlastungsgesetz IV liegt die Frist für Buchungsbelege bei 8 Jahren. Bücher, Inventare und Jahresabschlüsse bleiben bei 10 Jahren.",
    quelle: "§ 147 Abs. 3 AO",
    zielLink: "/cockpit/rechnungs-generator",
    zielLabel: "Rechnungs-Generator",
  },
];

function dailyQuestionIndex(todayIso: string): number {
  let hash = 0;
  for (let i = 0; i < todayIso.length; i++) {
    hash = (hash * 31 + todayIso.charCodeAt(i)) >>> 0;
  }
  return hash % DAILY_QUESTIONS.length;
}

interface DailyQuickCheckCardProps {
  userId?: string | null;
  gam: GamificationState;
  className?: string;
}

/**
 * Interaktiver 60-Sekunden-Tages-Check im Dashboard (Duolingo-Prinzip):
 * 1 Tipp -> sofortiges Feedback mit Quellenangabe + +50 XP & Streak-Verlängerung.
 */
export function DailyQuickCheckCard({ userId, gam, className }: DailyQuickCheckCardProps) {
  const today = useMemo(() => getTodayIso(), []);
  const startIndex = useMemo(() => dailyQuestionIndex(today), [today]);
  const [offset, setOffset] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [justAwarded, setJustAwarded] = useState(false);

  const alreadySolvedToday = (gam.completedDailyChecks ?? []).includes(today);
  const question = DAILY_QUESTIONS[(startIndex + offset) % DAILY_QUESTIONS.length];
  const selectedOpt = question.optionen.find((o) => o.id === selectedId) ?? null;
  const isCorrect = Boolean(selectedOpt?.ok);
  const isPractice = offset > 0 || (alreadySolvedToday && !justAwarded);

  const handleChoose = (opt: { id: string; label: string; ok: boolean }) => {
    if (selectedId) return;
    setSelectedId(opt.id);
    if (opt.ok) {
      hapticSuccess();
      if (!alreadySolvedToday) {
        const res = awardDailyCheckXp(today, { userId, title: question.kategorie });
        if (res.earnedXp > 0) setJustAwarded(true);
      }
    } else {
      hapticWarning();
    }
  };

  const handleNextPractice = () => {
    hapticLight();
    setSelectedId(null);
    setJustAwarded(false);
    setOffset((o) => (o + 1) % DAILY_QUESTIONS.length);
  };

  const faceSrc = selectedOpt
    ? isCorrect
      ? MOOD_FACE.cheer
      : MOOD_FACE.overwhelmed
    : MOOD_FACE.working;

  return (
    <section
      aria-label="Kurz-Check des Tages"
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-white shadow-card",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-[#F4F7FC] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <img
            src={faceSrc}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg border border-border bg-white object-cover"
          />
          <div>
            <p className="text-xs font-bold tracking-tight text-primary">
              {offset === 0 ? "Kurz-Check des Tages" : "Bonus-Frage zum Üben"}
            </p>
            <p className="text-[11px] font-medium text-muted-foreground">{question.kategorie}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {alreadySolvedToday && offset === 0 ? (
            <span className="inline-flex items-center gap-1 rounded-md bg-brand-green-soft px-2 py-0.5 text-[11px] font-bold text-brand-green">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Heute erledigt
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-brand-green-soft px-2 py-0.5 text-[11px] font-bold text-brand-green tabular">
              <Zap className="h-3 w-3" aria-hidden="true" />
              {isPractice ? "Übungsmodus" : "+50 XP"}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <h3 className="text-sm font-bold leading-snug text-primary sm:text-[15px] text-balance">
          {question.frage}
        </h3>

        <div className="mt-3 space-y-2" role="group" aria-label="Antwortmöglichkeiten">
          {question.optionen.map((opt) => {
            const chosen = selectedId === opt.id;
            const showRight = Boolean(selectedOpt) && opt.ok;
            const showWrong = chosen && !opt.ok;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(selectedId)}
                onClick={() => handleChoose(opt)}
                className={cn(
                  "press flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-[background-color,border-color,transform] duration-150 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  !selectedOpt &&
                    "border-border bg-white text-foreground hover:border-primary/40 hover:bg-[#F7FAFF]",
                  showRight && "border-brand-green bg-brand-green-soft/75 font-semibold text-primary",
                  showWrong && "border-destructive/60 bg-destructive/5 text-destructive",
                  selectedOpt && !showRight && !showWrong && "border-border/70 bg-secondary/35 text-muted-foreground opacity-75",
                )}
              >
                <span className="leading-snug">{opt.label}</span>
                {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green" aria-hidden="true" />}
                {showWrong && <XCircle className="h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        {selectedOpt && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "mt-3.5 rounded-xl border p-3.5 text-xs leading-relaxed sm:text-[13px]",
              isCorrect
                ? "border-brand-green/30 bg-brand-green-soft/50 text-foreground"
                : "border-warning/30 bg-warning-soft/50 text-foreground",
            )}
          >
            <p className="font-bold text-primary">
              {isCorrect
                ? justAwarded
                  ? "Sitzt. +50 XP für heute sind drauf."
                  : "Genau richtig."
                : "Knapp daneben. So ist die Regel:"}
            </p>
            <p className="mt-1 text-muted-foreground text-pretty">
              {question.erklaerung}{" "}
              <span className="font-semibold text-foreground/80">({question.quelle})</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={handleNextPractice}
                className="press min-h-[38px] rounded-[9px] bg-white text-xs font-semibold"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Nächste Frage
              </Button>
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="min-h-[38px] rounded-[9px] text-xs font-semibold text-accent-blue hover:text-primary"
              >
                <Link to={question.zielLink}>
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  {question.zielLabel}
                  <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
