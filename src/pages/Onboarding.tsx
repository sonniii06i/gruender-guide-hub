import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, ChevronDown, Loader2 } from "@/components/icons/gx";
import {
  Briefcase,
  Buildings,
  GraduationCap,
  Package,
  Path,
  RocketLaunch,
  ShoppingBag,
  Sparkle,
  Storefront,
  Wrench,
  type Icon as PhosphorIcon,
} from "@/components/icons/phosphor";
import Logo from "@/components/Logo";
import { Mascot } from "@/components/landing/Mascot";
import { MOOD_ASSET } from "@/lib/mascotMood";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useAccess, invalidateAccess } from "@/hooks/useAccess";
import { invalidateGuideProgress } from "@/hooks/useGuideFreischaltung";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/data/features";
import { GUIDE_COUNT, TOOL_COUNT } from "@/data/kennzahlen";
import { empfohleneGuides } from "@/lib/guideEmpfehlung";
import { readProfileCache, writeProfileCache } from "@/lib/profileCache";
import {
  GRUENDUNGS_GUIDE,
  empfohleneToolSlugs,
  fahrplan,
  profilMerkmale,
  rechtsformVon,
  type PlanSchritt,
} from "@/lib/startplan";
import {
  ALTER_OPTIONEN,
  MODELL_OPTIONEN,
  PHASE_OPTIONEN,
  RECHTSFORM_OPTIONEN,
  SCHRITTE_AENDERN,
  SCHRITTE_NEU,
  SCHRITT_FERTIG,
  einstieg,
  fehlerIn,
  rechtsformOption,
  type OnbSchritt,
} from "@/lib/onboarding";
import { isGruenderXIosApp } from "@/lib/iosApp";
import { hapticSelection, hapticSuccess } from "@/lib/haptics";
import { cn } from "@/lib/utils";

const MODELL_ICON: Record<string, PhosphorIcon> = {
  amazon_fba: ShoppingBag,
  shopify: Storefront,
  creator: Sparkle,
  agency: Briefcase,
  saas: RocketLaunch,
  other: Package,
};

const ART_LABEL: Record<PlanSchritt["art"], string> = {
  tool: "Tool",
  guide: "Guide",
  vergleich: "Vergleich",
};
const TOOL_TITEL = new Map(CATEGORIES.flatMap((c) => c.features).map((f) => [f.slug, f.title]));

const FRAGE: Record<OnbSchritt, { titel: string; text: string; felix: string; tipp: string }> = {
  name: {
    titel: "Wie heißt du?",
    text: "So sprechen wir dich im Dashboard an.",
    felix: "felix-wave",
    tipp: "Dauert unter einer Minute — danach steht dein Fahrplan.",
  },
  modell: {
    titel: "Was baust du auf?",
    text: "Mehrere Antworten sind möglich. Danach richten sich Tools und Kurse in deinem Dashboard.",
    felix: MOOD_ASSET.ready,
    tipp: "Tipp einfach alles an, was für dich spannend ist.",
  },
  phase: {
    titel: "Wo stehst du gerade?",
    text: "Davon hängt ab, welche Schritte dein Fahrplan zeigt und welche Kurse sofort freigeschaltet sind.",
    felix: MOOD_ASSET.working,
    tipp: "Hast du schon ein Unternehmen, starten Aufbau- und Marktplatz-Kurse direkt ohne Umweg.",
  },
  rechtsform: {
    titel: "Welche Rechtsform hast oder planst du?",
    text: "„Noch offen“ passt bestens, wenn du dich noch nicht entschieden hast.",
    felix: MOOD_ASSET.working,
    tipp: "Kannst du später jederzeit im Konto umstellen.",
  },
  details: {
    titel: "Firma und Anschrift",
    text: "Komplett freiwillig. Über die PLZ zeigt das Event-Radar Termine in deiner Nähe. Du kannst alles später im Konto ergänzen.",
    felix: MOOD_ASSET.ready,
    tipp: "Du kannst direkt überspringen und sofort deinen Fahrplan sehen.",
  },
};

function prefillNameFromMetadata(user: { user_metadata?: Record<string, unknown> } | null) {
  const meta = user?.user_metadata ?? {};
  const given = typeof meta.given_name === "string" ? meta.given_name.trim() : typeof meta.first_name === "string" ? meta.first_name.trim() : "";
  const family = typeof meta.family_name === "string" ? meta.family_name.trim() : typeof meta.last_name === "string" ? meta.last_name.trim() : "";
  if (given || family) return { first: given, last: family };
  const full = typeof meta.full_name === "string" ? meta.full_name.trim() : typeof meta.name === "string" ? meta.name.trim() : "";
  if (!full) return { first: "", last: "" };
  const parts = full.split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

function readSignupGoalModel(): string[] {
  try {
    const goal = sessionStorage.getItem("gx-signup-goal");
    if (goal === "ecom") return ["amazon_fba"];
    if (goal === "app") return ["saas"];
  } catch {
    /* ignore */
  }
  return [];
}

const Onboarding = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const aendernGewuenscht = params.get("bearbeiten") === "1";
  const nachZahlung = params.get("willkommen") === "1";
  const inIosApp = isGruenderXIosApp();
  const { user, loading: authLoading, signOut } = useAuth();
  const { loading: accLoading, hasActiveSub, isAdmin } = useAccess();
  const hatZugang = hasActiveSub || isAdmin;

  const [modus, setModus] = useState<"neu" | "aendern">("neu");
  const [schritt, setSchritt] = useState<OnbSchritt | "plan">("name");
  const [geladen, setGeladen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [detailsOpen, setDetailsOpen] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return window.innerWidth >= 640;
  });

  const [salutation, setSalutation] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [modelle, setModelle] = useState<string[]>([]);
  const [phase, setPhase] = useState("");
  const [rechtsform, setRechtsform] = useState("");
  const [street, setStreet] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("DE");
  const [vatId, setVatId] = useState("");
  const [taxId, setTaxId] = useState("");

  const titelRef = useRef<HTMLHeadingElement>(null);
  const vornameRef = useRef<HTMLInputElement>(null);
  const nachnameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Hierher führen nur Registrierung, Bestätigungslink und Kauf: Wer ohne Sitzung ankommt, hat meist schon ein Konto.
    if (!authLoading && !user) navigate("/auth?mode=signin", { replace: true });
  }, [user, authLoading, navigate]);

  // Profil genau einmal je Konto laden. Ein erneuter Lauf (Token-Erneuerung tauscht
  // das user-Objekt) würde sonst Eingaben überschreiben oder von der Plan-Seite wegleiten.
  const geladenFuer = useRef<string | null>(null);
  useEffect(() => {
    if (!user || geladenFuer.current === user.id) return;
    geladenFuer.current = user.id;
    const metaName = prefillNameFromMetadata(user);
    supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.onboarding_completed && !aendernGewuenscht) {
          navigate("/dashboard", { replace: true });
          return;
        }
        if (data) {
          const m = data.business_model
            ? data.business_model
                .split(",")
                .map((x) => x.trim())
                .filter(Boolean)
            : readSignupGoalModel();
          const form = rechtsformOption(data.legal_form);
          const initFirst = (data.first_name ?? "").trim() || metaName.first;
          const initLast = (data.last_name ?? "").trim() || metaName.last;
          setSalutation(data.salutation ?? "");
          setFirstName(initFirst);
          setLastName(initLast);
          setAgeGroup((data as any).age_group ?? readProfileCache(user.id)?.age_group ?? "");
          setCompanyName(data.company_name ?? "");
          setPhone(data.phone ?? "");
          setModelle(m);
          setPhase(data.founder_stage ?? "");
          setRechtsform(form);
          setStreet(data.street ?? "");
          setPostalCode(data.postal_code ?? "");
          setCity(data.city ?? "");
          setCountry(data.country ?? "DE");
          setVatId(data.vat_id ?? "");
          setTaxId(data.tax_id ?? "");
          if (data.onboarding_completed) {
            setModus("aendern");
            setSchritt(SCHRITTE_AENDERN[0]);
          } else {
            setSchritt(
              einstieg(
                {
                  firstName: initFirst,
                  lastName: initLast,
                  modelle: m,
                  phase: data.founder_stage ?? "",
                  rechtsform: form,
                },
                data.onboarding_step,
              ),
            );
          }
        } else {
          setFirstName(metaName.first);
          setLastName(metaName.last);
          setModelle(readSignupGoalModel());
        }
        setGeladen(true);
      });
  }, [user, aendernGewuenscht, navigate]);

  const schritte = modus === "aendern" ? SCHRITTE_AENDERN : SCHRITTE_NEU;
  const index = schritt === "plan" ? schritte.length : schritte.indexOf(schritt);
  const daten = useMemo(
    () => ({ firstName, lastName, modelle, phase, rechtsform }),
    [firstName, lastName, modelle, phase, rechtsform],
  );
  const profil = useMemo(
    () => ({ business_model: modelle.join(","), founder_stage: phase || null, legal_form: rechtsform || null }),
    [modelle, phase, rechtsform],
  );
  const plan = useMemo(() => fahrplan(profil), [profil]);

  // Jede neue Antwort räumt die Fehlermeldung weg.
  useEffect(() => {
    setFehler(null);
  }, [daten]);

  // Schrittwechsel: nach oben, Fokus auf die Frage (auf Desktop beim Namen direkt ins Feld).
  const bereit = geladen && !authLoading && !accLoading && !!user;
  useEffect(() => {
    if (!bereit) return;
    window.scrollTo(0, 0);
    if (schritt === "name" && window.matchMedia("(pointer: fine)").matches) vornameRef.current?.focus();
    else titelRef.current?.focus();
  }, [schritt, bereit]);

  const patch = (s: OnbSchritt) => {
    switch (s) {
      case "name":
        return { first_name: firstName.trim(), last_name: lastName.trim() };
      case "modell":
        return { business_model: modelle.join(",") };
      case "phase":
        return { founder_stage: phase || null };
      case "rechtsform":
        return { legal_form: rechtsform || "unsure" };
      case "details":
        return {
          salutation: salutation || null,
          company_name: companyName.trim() || null,
          phone: phone.trim() || null,
          street: street.trim() || null,
          postal_code: postalCode.trim() || null,
          city: city.trim() || null,
          country: country.trim() || "DE",
          vat_id: vatId.trim() || null,
          tax_id: taxId.trim() || null,
        };
    }
  };

  const abschliessen = async (mitDetails: boolean) => {
    if (!user) return;
    setSaving(true);
    const felder = {
      ...patch("modell"),
      ...patch("phase"),
      ...patch("rechtsform"),
      ...(modus === "neu"
        ? {
            ...patch("name"),
            ...(mitDetails ? patch("details") : {}),
            onboarding_completed: true,
            onboarding_step: SCHRITT_FERTIG,
          }
        : {}),
    };
    const { error } = await supabase.from("profiles").update(felder).eq("id", user.id);
    setSaving(false);
    if (error) {
      setFehler("Das Speichern hat nicht geklappt. Bitte versuch es noch einmal.");
      return;
    }
    writeProfileCache(user.id, {
      ...(readProfileCache(user.id) ?? {}),
      first_name: firstName.trim() || null,
      onboarding_completed: true,
      business_model: modelle.join(","),
      founder_stage: phase || null,
      legal_form: rechtsform || "unsure",
      age_group: ageGroup || null,
    });
    void invalidateGuideProgress({
      profil: {
        business_model: modelle.join(","),
        founder_stage: phase || null,
        legal_form: rechtsform || "unsure",
      },
    });
    if (ageGroup) {
      supabase
        .from("profiles")
        .update({ age_group: ageGroup } as any)
        .eq("id", user.id)
        .then(
          () => undefined,
          () => undefined,
        );
    }
    if (modus === "neu") void invalidateAccess({ onboardingCompleted: true });
    hapticSuccess();
    setSchritt("plan");
  };

  const weiter = (e?: FormEvent) => {
    e?.preventDefault();
    if (!user || schritt === "plan" || saving) return;
    const f = fehlerIn(schritt, daten);
    if (f) {
      setFehler(f);
      if (schritt === "name") (firstName.trim() ? nachnameRef : vornameRef).current?.focus();
      return;
    }
    hapticSelection();
    if (index === schritte.length - 1) {
      void abschliessen(true);
      return;
    }
    if (modus === "neu") {
      supabase
        .from("profiles")
        .update({ ...patch(schritt), onboarding_step: index + 1 })
        .eq("id", user.id)
        .then(
          () => undefined,
          () => undefined,
        );
    }
    setSchritt(schritte[index + 1]);
  };

  const zurueck = () => {
    if (index > 0 && schritt !== "plan") {
      hapticSelection();
      setSchritt(schritte[index - 1]);
    }
  };

  if (!bereit) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-background" role="status">
        <Loader2 className="h-6 w-6 animate-spin text-accent-blue" aria-hidden="true" />
        <span className="sr-only">Lädt…</span>
      </div>
    );
  }

  const fortschritt = Math.round(((index + (schritt === "plan" ? 0 : 1)) / (schritte.length + (schritt === "plan" ? 0 : 1))) * 100);
  const freieRechtsform = rechtsform && !RECHTSFORM_OPTIONEN.some((o) => o.id === rechtsform) ? rechtsform : null;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      {/* Safe-Area Sticky Header mit segmentierter Fortschrittsanzeige */}
      <header
        className="sticky top-0 z-30 border-b border-border/80 bg-white/95 backdrop-blur-xl"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <div className="flex min-w-0 items-center gap-2">
            {schritt !== "plan" && index > 0 ? (
              <button
                type="button"
                onClick={zurueck}
                disabled={saving}
                className="inline-flex min-h-[44px] -ml-1.5 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-primary hover:bg-secondary sm:hidden"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Zurück
              </button>
            ) : null}
            <div className={cn("flex items-center gap-2", schritt !== "plan" && index > 0 && "hidden sm:flex")}>
              <Logo asImage className="h-7 w-7" />
              <span className="font-bold tracking-tight text-primary">GründerX</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
            {schritt !== "plan" && (
              <span className="rounded-lg bg-[#F2F4F8] px-2.5 py-1 text-xs font-semibold text-primary tabular">
                {index + 1} / {schritte.length}
              </span>
            )}
            {schritt !== "plan" &&
              (modus === "aendern" ? (
                <Link
                  to="/dashboard"
                  className="inline-flex min-h-[44px] items-center px-1 font-medium hover:text-foreground hover:underline"
                >
                  Abbrechen
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex min-h-[44px] items-center px-1 font-medium hover:text-foreground hover:underline"
                >
                  Abmelden
                </button>
              ))}
          </div>
        </div>

        {/* Segmentierte Pill-Fortschrittsanzeige (Duolingo × Revolut) */}
        <div
          className="mx-auto flex max-w-5xl gap-1.5 px-4 pb-3"
          role="progressbar"
          aria-valuenow={fortschritt}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Fortschritt der Einrichtung"
        >
          {schritte.map((s, i) => {
            const done = schritt === "plan" || i < index;
            const current = schritt !== "plan" && i === index;
            return (
              <span
                key={s}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-200",
                  done ? "bg-brand-green" : current ? "bg-primary" : "bg-[#E4E8F0]",
                )}
              />
            );
          })}
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-8 pt-5 md:py-10">
        {schritt === "plan" ? (
          <PlanSeite
            titelRef={titelRef}
            plan={plan}
            merkmale={profilMerkmale(profil)}
            vorname={firstName.trim()}
            geaendert={modus === "aendern"}
            hatZugang={hatZugang}
            inIosApp={inIosApp}
            tools={empfohleneToolSlugs(profil, 3)
              .map((s) => TOOL_TITEL.get(s))
              .filter((t): t is string => !!t)}
            guides={empfohleneGuides(
              profil.business_model,
              3,
              (() => {
                if (phase === "running") return null;
                const f = rechtsformVon(rechtsform);
                return f ? GRUENDUNGS_GUIDE[f] : "einzelunternehmen-gruendung";
              })(),
              ageGroup,
            ).map((g) => g.title)}
            hatUnternehmen={phase === "running"}
            rundgangHinweis={modus === "neu" && hatZugang}
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <form
              onSubmit={weiter}
              noValidate
              className="flex flex-col rounded-2xl border border-border bg-white shadow-card"
            >
              <div className="px-5 py-6 md:px-8 md:py-8">
                {/* Kompakter Mini-Chef Felix Hinweis */}
                <div className="mb-4 flex items-center gap-3 rounded-xl border border-border/80 bg-[#F7F8FB] px-3.5 py-2.5">
                  <Mascot
                    name={FRAGE[schritt].felix}
                    alt=""
                    className="h-10 w-10 shrink-0 object-contain"
                  />
                  <p className="text-xs font-medium leading-snug text-primary/90">
                    {index === 0 && nachZahlung
                      ? "Dein Konto steht. Noch vier kurze Fragen, dann ist dein Fahrplan fertig."
                      : index === 0 && modus === "aendern"
                        ? "Angaben anpassen — dein Fahrplan richtet sich sofort neu aus."
                        : FRAGE[schritt].tipp}
                  </p>
                </div>

                <h1
                  ref={titelRef}
                  tabIndex={-1}
                  className="text-balance text-2xl font-bold leading-tight tracking-[-0.025em] text-primary focus:outline-none md:text-[1.75rem]"
                >
                  {FRAGE[schritt].titel}
                </h1>
                <p className="mt-1.5 max-w-[58ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  {FRAGE[schritt].text}
                </p>

                <div className="mt-6">
                  {schritt === "name" && (
                    <div className="space-y-6">
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <div className="space-y-1.5">
                          <Label htmlFor="ob-vorname" className="text-xs font-semibold">
                            Vorname
                          </Label>
                          <Input
                            ref={vornameRef}
                            id="ob-vorname"
                            name="given-name"
                            autoComplete="given-name"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            aria-invalid={!!fehler && !firstName.trim()}
                            placeholder="z. B. Max"
                            className="h-12 rounded-xl text-[16px]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="ob-nachname" className="text-xs font-semibold">
                            Nachname
                          </Label>
                          <Input
                            ref={nachnameRef}
                            id="ob-nachname"
                            name="family-name"
                            autoComplete="family-name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            aria-invalid={!!fehler && !!firstName.trim() && !lastName.trim()}
                            placeholder="z. B. Muster"
                            className="h-12 rounded-xl text-[16px]"
                          />
                        </div>
                      </div>

                      <fieldset>
                        <legend className="mb-2.5 text-sm font-semibold text-primary">
                          Alter{" "}
                          <span className="font-normal text-muted-foreground">
                            (freiwillig, für passende Kurse)
                          </span>
                        </legend>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          {ALTER_OPTIONEN.map((o) => (
                            <Wahl
                              key={o.id}
                              typ="radio"
                              name="ageGroup"
                              titel={o.titel}
                              text={o.text}
                              checked={ageGroup === o.id}
                              onChange={() => {
                                hapticSelection();
                                setAgeGroup(o.id);
                              }}
                            />
                          ))}
                        </div>
                        {ageGroup === "12-17" && (
                          <p className="mt-3 rounded-xl border border-brand-green/30 bg-brand-green-soft/60 px-3.5 py-2.5 text-xs leading-relaxed text-foreground">
                            Hinweis für Jugendliche und Eltern: Du startest mit der Gründungs-Basis und schaltest die
                            Folgekurse Schritt für Schritt frei. Wo Verträge oder ein Gewerbe nötig sind, zeigen wir
                            direkt den Ablauf mit Eltern und Familiengericht (§ 112 BGB).
                          </p>
                        )}
                      </fieldset>
                    </div>
                  )}

                  {schritt === "modell" && (
                    <fieldset>
                      <legend className="sr-only">Geschäftsmodell, Mehrfachauswahl</legend>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {MODELL_OPTIONEN.map((o) => (
                          <Wahl
                            key={o.id}
                            typ="checkbox"
                            name="modell"
                            titel={o.titel}
                            text={o.text}
                            icon={MODELL_ICON[o.id]}
                            checked={modelle.includes(o.id)}
                            onChange={() => {
                              hapticSelection();
                              setModelle((alt) =>
                                alt.includes(o.id) ? alt.filter((x) => x !== o.id) : [...alt, o.id],
                              );
                            }}
                          />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {schritt === "phase" && (
                    <fieldset>
                      <legend className="sr-only">Phase</legend>
                      <div className="grid gap-2.5">
                        {PHASE_OPTIONEN.map((o) => (
                          <Wahl
                            key={o.id}
                            typ="radio"
                            name="phase"
                            titel={o.titel}
                            text={o.text}
                            checked={phase === o.id}
                            onChange={() => {
                              hapticSelection();
                              setPhase(o.id);
                            }}
                          />
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {schritt === "rechtsform" && (
                    <fieldset>
                      <legend className="sr-only">Rechtsform</legend>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {RECHTSFORM_OPTIONEN.map((o) => (
                          <Wahl
                            key={o.id}
                            typ="radio"
                            name="rechtsform"
                            titel={o.titel}
                            text={o.text}
                            checked={rechtsform === o.id}
                            onChange={() => {
                              hapticSelection();
                              setRechtsform(o.id);
                            }}
                          />
                        ))}
                        {freieRechtsform && (
                          <Wahl
                            typ="radio"
                            name="rechtsform"
                            titel={freieRechtsform}
                            text="Aus deinem Profil"
                            checked
                            onChange={() => undefined}
                          />
                        )}
                      </div>
                    </fieldset>
                  )}

                  {schritt === "details" && (
                    <div className="space-y-4">
                      {/* Progressive Disclosure auf dem Handy: Erst 1-Tap-Abschluss oder bewusst aufklappen */}
                      <button
                        type="button"
                        onClick={() => {
                          hapticSelection();
                          setDetailsOpen((o) => !o);
                        }}
                        aria-expanded={detailsOpen}
                        className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border border-border bg-[#F7F8FB] px-4 py-3 text-left transition-colors hover:border-primary/35"
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-primary/[0.08]">
                            <Buildings size={18} weight="duotone" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-primary">
                              Firma &amp; Anschrift jetzt eintragen
                            </span>
                            <span className="block text-xs text-muted-foreground">
                              Freiwillig — füllt Rechnungen &amp; regionale Events vor
                            </span>
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150",
                            detailsOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {detailsOpen && (
                        <div className="space-y-4 pt-1 animate-in fade-in duration-150">
                          <div className="grid gap-3.5 sm:grid-cols-[160px_minmax(0,1fr)]">
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-anrede" className="text-xs font-semibold">
                                Anrede
                              </Label>
                              <Select value={salutation} onValueChange={setSalutation}>
                                <SelectTrigger id="ob-anrede" className="h-12 rounded-xl text-[16px]">
                                  <SelectValue placeholder="Keine Angabe" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Herr">Herr</SelectItem>
                                  <SelectItem value="Frau">Frau</SelectItem>
                                  <SelectItem value="Divers">Divers</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-firma" className="text-xs font-semibold">
                                Firmenname
                              </Label>
                              <Input
                                id="ob-firma"
                                name="organization"
                                autoComplete="organization"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                placeholder="z. B. Muster Handels UG…"
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="ob-strasse" className="text-xs font-semibold">
                              Straße und Hausnummer
                            </Label>
                            <Input
                              id="ob-strasse"
                              name="street-address"
                              autoComplete="street-address"
                              value={street}
                              onChange={(e) => setStreet(e.target.value)}
                              className="h-12 rounded-xl text-[16px]"
                            />
                          </div>
                          <div className="grid grid-cols-[110px_minmax(0,1fr)] gap-3.5 sm:grid-cols-[110px_minmax(0,1fr)_110px]">
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-plz" className="text-xs font-semibold">
                                PLZ
                              </Label>
                              <Input
                                id="ob-plz"
                                name="postal-code"
                                autoComplete="postal-code"
                                inputMode="numeric"
                                value={postalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-ort" className="text-xs font-semibold">
                                Ort
                              </Label>
                              <Input
                                id="ob-ort"
                                name="address-level2"
                                autoComplete="address-level2"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                            <div className="col-span-2 space-y-1.5 sm:col-span-1">
                              <Label htmlFor="ob-land" className="text-xs font-semibold">
                                Land
                              </Label>
                              <Input
                                id="ob-land"
                                name="country"
                                autoComplete="country"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                          </div>
                          <div className="grid gap-3.5 sm:grid-cols-3">
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-ustid" className="text-xs font-semibold">
                                USt-IdNr.
                              </Label>
                              <Input
                                id="ob-ustid"
                                name="vat-id"
                                autoComplete="off"
                                spellCheck={false}
                                value={vatId}
                                onChange={(e) => setVatId(e.target.value)}
                                placeholder="DE123456789"
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-steuernr" className="text-xs font-semibold">
                                Steuernummer
                              </Label>
                              <Input
                                id="ob-steuernr"
                                name="tax-id"
                                autoComplete="off"
                                spellCheck={false}
                                value={taxId}
                                onChange={(e) => setTaxId(e.target.value)}
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <Label htmlFor="ob-telefon" className="text-xs font-semibold">
                                Telefon
                              </Label>
                              <Input
                                id="ob-telefon"
                                name="tel"
                                type="tel"
                                autoComplete="tel"
                                inputMode="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="+49…"
                                className="h-12 rounded-xl text-[16px]"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <p
                  role="alert"
                  aria-live="polite"
                  className={cn("text-sm font-medium text-destructive", fehler ? "mt-4" : "sr-only")}
                >
                  {fehler}
                </p>
              </div>

              {/* Sticky Thumb-Zone Action-Bar auf Smartphones */}
              <div
                className="sticky bottom-0 z-20 rounded-b-2xl border-t border-border/80 bg-white/95 px-5 pt-3.5 backdrop-blur-xl sm:static sm:bg-transparent sm:px-8 sm:py-5 sm:backdrop-blur-none"
                style={{ paddingBottom: "calc(14px + env(safe-area-inset-bottom, 0px))" }}
              >
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                  {index > 0 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={zurueck}
                      disabled={saving}
                      className="hidden sm:inline-flex"
                    >
                      <ArrowLeft aria-hidden="true" /> Zurück
                    </Button>
                  ) : (
                    <span className="hidden sm:block" />
                  )}

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    {schritt === "details" && detailsOpen && (
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => void abschliessen(false)}
                        disabled={saving}
                        className="h-12 w-full rounded-xl sm:w-auto"
                      >
                        Überspringen
                      </Button>
                    )}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={saving}
                      onClick={
                        schritt === "details" && !detailsOpen
                          ? (ev) => {
                              ev.preventDefault();
                              void abschliessen(false);
                            }
                          : undefined
                      }
                      className="press h-12 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90 sm:w-auto sm:min-w-[180px]"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="animate-spin" aria-hidden="true" /> Speichert…
                        </>
                      ) : index === schritte.length - 1 ? (
                        <>
                          {modus === "aendern"
                            ? "Speichern"
                            : detailsOpen
                              ? "Speichern & Fahrplan ansehen"
                              : "Fertig — Fahrplan ansehen"}{" "}
                          <ArrowRight aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Weiter <ArrowRight aria-hidden="true" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </form>

            <PlanVorschau plan={plan} merkmale={profilMerkmale(profil)} />
          </div>
        )}
      </main>
    </div>
  );
};

/** Taktile Auswahlkarte mit nativem Radio bzw. Checkbox dahinter. */
const Wahl = ({
  typ,
  name,
  titel,
  text,
  icon: Icon,
  checked,
  onChange,
}: {
  typ: "radio" | "checkbox";
  name: string;
  titel: string;
  text?: string;
  icon?: PhosphorIcon;
  checked: boolean;
  onChange: () => void;
}) => (
  <label
    className={cn(
      "flex min-h-[58px] cursor-pointer items-center gap-3.5 rounded-2xl border-2 px-4 py-3.5 transition-[border-color,background-color,transform] duration-150 active:scale-[0.985] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring/40",
      checked
        ? "border-primary bg-[#F4F7FC] shadow-sm"
        : "border-border bg-white hover:border-primary/35",
    )}
  >
    <input type={typ} name={name} checked={checked} onChange={onChange} className="sr-only" />
    {Icon ? (
      <span
        aria-hidden="true"
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
          checked ? "bg-primary text-white" : "bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]",
        )}
      >
        <Icon size={18} weight={checked ? "fill" : "duotone"} />
      </span>
    ) : null}
    <span className="min-w-0 flex-1">
      <span className="block text-[14.5px] font-semibold leading-snug text-primary">{titel}</span>
      {text && <span className="mt-0.5 block text-[12.5px] leading-snug text-muted-foreground">{text}</span>}
    </span>
    <span
      aria-hidden="true"
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors duration-150",
        typ === "radio" ? "rounded-full" : "rounded-md",
        checked ? "border-primary bg-primary text-white" : "border-foreground/25 bg-white",
      )}
    >
      {checked &&
        (typ === "radio" ? (
          <span className="h-2 w-2 rounded-full bg-current" />
        ) : (
          <Check className="h-3 w-3" strokeWidth={3} />
        ))}
    </span>
  </label>
);

const Merkmale = ({ merkmale, className }: { merkmale: string[]; className?: string }) =>
  merkmale.length === 0 ? null : (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Deine Angaben">
      {merkmale.map((m) => (
        <li
          key={m}
          className="rounded-lg border border-border bg-[#F7F8FB] px-2.5 py-1 text-xs font-semibold text-primary/85"
        >
          {m}
        </li>
      ))}
    </ul>
  );

/** Rechte Spalte während der Fragen (Desktop): Live-Vorschau des persönlichen Fahrplans. */
const PlanVorschau = ({ plan, merkmale }: { plan: PlanSchritt[]; merkmale: string[] }) => (
  <aside className="hidden lg:sticky lg:top-24 lg:block" aria-label="Vorschau auf deinen Fahrplan">
    <div className="rounded-2xl border border-border bg-white shadow-card">
      <div className="border-b border-border px-4 py-3.5">
        <h2 className="flex items-center gap-2 text-[15px] font-bold leading-tight text-primary">
          <Path size={17} weight="duotone" className="shrink-0" aria-hidden="true" />
          Dein Fahrplan
        </h2>
        <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
          Passt sich mit jeder Antwort an.
        </p>
        <Merkmale merkmale={merkmale} className="mt-2.5" />
      </div>
      <ol className="divide-y divide-border">
        {plan.map((s, i) => (
          <li key={s.id} className="flex items-start gap-3 px-4 py-2.5">
            <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F2F4F8] text-[11px] font-bold text-primary tabular">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 text-sm leading-snug text-foreground">{s.titel}</span>
          </li>
        ))}
      </ol>
      <p className="border-t border-border px-4 py-2.5 text-xs leading-relaxed text-muted-foreground tabular">
        Dazu im Dashboard: {TOOL_COUNT} Tools und {GUIDE_COUNT} Kurse.
      </p>
    </div>
  </aside>
);

const KurzListe = ({
  titel,
  icon: Icon,
  punkte,
  hinweis,
}: {
  titel: string;
  icon: PhosphorIcon;
  punkte: string[];
  hinweis?: string;
}) =>
  punkte.length === 0 ? null : (
    <section className="rounded-2xl border border-border bg-white shadow-card">
      <h2 className="flex items-center gap-2 border-b border-border px-4 py-3 text-[15px] font-bold leading-tight text-primary">
        <Icon size={17} weight="duotone" className="shrink-0" aria-hidden="true" />
        {titel}
      </h2>
      <ul className="divide-y divide-border">
        {punkte.map((p) => (
          <li key={p} className="px-4 py-2.5 text-sm leading-snug">
            {p}
          </li>
        ))}
      </ul>
      {hinweis && (
        <p className="border-t border-border bg-[#FAFBFD] px-4 py-2.5 text-xs leading-relaxed text-muted-foreground">
          {hinweis}
        </p>
      )}
    </section>
  );

/** Abschluss: der fertige Fahrplan mit jubelndem Felix und 1-Tap-Start. */
const PlanSeite = ({
  titelRef,
  plan,
  merkmale,
  vorname,
  geaendert,
  hatZugang,
  inIosApp,
  tools,
  guides,
  hatUnternehmen,
  rundgangHinweis,
}: {
  titelRef: React.RefObject<HTMLHeadingElement>;
  plan: PlanSchritt[];
  merkmale: string[];
  vorname: string;
  geaendert: boolean;
  hatZugang: boolean;
  inIosApp: boolean;
  tools: string[];
  guides: string[];
  hatUnternehmen?: boolean;
  rundgangHinweis?: boolean;
}): ReactNode => {
  const erster = plan[0];
  return (
    <div className="mx-auto max-w-3xl pb-6">
      <section className="rounded-2xl border border-border bg-white shadow-card">
        <div className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center md:px-8 md:py-8">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-bold text-brand-green">
              <Check className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden="true" />
              {geaendert ? "Angaben gespeichert" : "Profil eingerichtet"}
            </p>
            <h1
              ref={titelRef}
              tabIndex={-1}
              className="mt-2.5 text-balance text-2xl font-bold leading-tight tracking-[-0.025em] text-primary focus:outline-none md:text-[1.75rem]"
            >
              {geaendert ? "Dein Fahrplan ist angepasst" : "Dein Fahrplan steht"}
              {vorname ? `, ${vorname}` : ""}.
            </h1>
            <p className="mt-2 max-w-[54ch] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              <span className="tabular font-semibold text-primary">{plan.length}</span> Schritte für deine Phase. Im
              Dashboard hakst du sie ab und siehst immer, was als Nächstes dran ist.
            </p>
            <Merkmale merkmale={merkmale} className="mt-4" />
          </div>
          <Mascot
            name={MOOD_ASSET.cheer}
            alt="Felix freut sich über deinen Fahrplan"
            className="mx-auto h-24 w-24 shrink-0 object-contain sm:mx-0 sm:h-28 sm:w-28"
          />
        </div>

        <ol className="divide-y divide-border border-t border-border">
          {plan.map((s, i) => (
            <li key={s.id} className={cn("flex items-start gap-3 px-5 py-3.5 md:px-8", i === 0 && "bg-[#F4F7FC]")}>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold tabular",
                  i === 0 ? "bg-primary text-white" : "bg-[#F2F4F8] text-primary",
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-snug text-primary">{s.titel}</span>
                <span className="mt-0.5 block text-pretty text-[13px] leading-snug text-muted-foreground">
                  {s.warum}
                </span>
              </span>
              <span className="mt-0.5 hidden shrink-0 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-muted-foreground ring-1 ring-border sm:inline">
                {ART_LABEL[s.art]}
              </span>
            </li>
          ))}
        </ol>

        <div className="border-t border-border px-5 py-5 md:px-8">
          {hatZugang || inIosApp ? (
            <>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                {erster && hatZugang && (
                  <Button asChild size="lg" className="press h-12 rounded-xl bg-primary text-white hover:bg-primary/90">
                    <Link to={erster.ziel}>
                      {erster.art === "guide" ? "Ersten Kurs öffnen" : "Ersten Schritt öffnen"}{" "}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                )}
                <Button
                  asChild
                  size="lg"
                  variant={hatZugang ? "outline" : "default"}
                  className={cn("press h-12 rounded-xl", !hatZugang && "bg-primary text-white hover:bg-primary/90")}
                >
                  <Link to="/dashboard">
                    Zum Dashboard {!hatZugang && <ArrowRight aria-hidden="true" />}
                  </Link>
                </Button>
              </div>
              {rundgangHinweis && (
                <p className="mt-3 text-pretty text-[13px] leading-relaxed text-muted-foreground">
                  Beim ersten Besuch im Dashboard zeigen wir dir kurz, wo alles steht.
                </p>
              )}
            </>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[46ch] text-pretty text-[13px] leading-relaxed text-muted-foreground">
                Tools und Guides gehören zum GründerX-Zugang. Den Preis siehst du auf der nächsten Seite.
              </p>
              <Button asChild size="lg" className="press h-12 shrink-0 rounded-xl bg-primary text-white hover:bg-primary/90">
                <Link to="/dashboard">
                  Zugang freischalten <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <KurzListe titel="Passende Tools" icon={Wrench} punkte={tools} />
        <KurzListe
          titel="Passende Kurse"
          icon={GraduationCap}
          punkte={guides}
          hinweis={
            hatUnternehmen
              ? "Aufbau- und Marktplatz-Kurse sind über deinen Status direkt frei. Weiterführende Stufen schalten sich nach Abschluss frei."
              : "Du startest mit deinem Gründungs-Kurs — nach Abschluss schalten sich Konto-, Shop- und Marktplatz-Kurse automatisch frei."
          }
        />
      </div>
    </div>
  );
};

export default Onboarding;
