import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { trackSignup } from "@/utils/analytics";
import { startGuestCheckout } from "@/utils/guestCheckout";
import { readCartVariant, rememberCartVariant, type CartVariant } from "@/lib/cart";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "@/components/icons/gx";
import {
  Briefcase,
  Buildings,
  Compass,
  EnvelopeSimple,
  GlobeHemisphereWest,
  ShoppingBag,
  Storefront,
  type Icon as PhosphorIcon,
} from "@/components/icons/phosphor";
import Logo from "@/components/Logo";
import { Mascot } from "@/components/landing/Mascot";
import { KontoRahmen, FormFehler, kontoCta, SUPPORT_MAIL } from "@/components/KontoRahmen";
import { PLANS, formatEurCents, netCentsOf } from "@/config/pricing";
import { TOOL_COUNT, GUIDE_COUNT, ANBIETER_ANZAHL } from "@/data/kennzahlen";
import { WERBE_HINWEIS } from "@/lib/werbeHinweis";
import { trackAdConversion } from "@/utils/adConversions";
import { StartAngebotButton } from "@/components/StartAngebotButton";
import { isGruenderXIosApp } from "@/lib/iosApp";
import {
  getCapturedIosOAuthReturn,
  openExternalInIosApp,
  signInWithAppleNative,
} from "@/lib/iosBridge";
import { hapticSelection, hapticSuccess } from "@/lib/haptics";
import { cn } from "@/lib/utils";

type GoalKey = "gewerbe" | "ecom" | "gmbh" | "us" | "app";

const SIGNUP_GOALS: {
  id: GoalKey;
  label: string;
  icon: PhosphorIcon;
  headline: string;
  items: string[];
}[] = [
  {
    id: "gewerbe",
    label: "Gewerbe & Steuern",
    icon: Briefcase,
    headline: "Dein Startpaket für Gewerbe & Finanzamt",
    items: [
      "Gewerbe-Check & Gewerbeanmeldung-Wizard Schritt für Schritt",
      "Fragebogen zur steuerlichen Erfassung (ELSTER-Vorbereitung)",
      "Steuer- & Fristenkalender + Brutto-Netto-Rechner 2026",
    ],
  },
  {
    id: "ecom",
    label: "Shop & Amazon",
    icon: ShoppingBag,
    headline: "Dein Startpaket für Onlineshop & Amazon FBA",
    items: [
      "Shop-Profit-Rechner mit echter USt., Versand & Klickkosten",
      "LUCID-, WEEE/EAR- & GPSR-Pflichten-Checks vor dem Start",
      "Anbieter-Vergleich für Shop-Systeme, Payment & 3PL-Fulfillment",
    ],
  },
  {
    id: "gmbh",
    label: "UG / GmbH gründen",
    icon: Buildings,
    headline: "Dein Startpaket für UG & GmbH",
    items: [
      "Rechtsform-Wizard: Einzelunternehmen vs. UG vs. GmbH im Zahlenvergleich",
      "Kompletter Notar-, Handelsregister- & Transparenzregister-Kurs",
      "Geschäftsführer-Gehalt vs. Dividende & Holding-Rechner",
    ],
  },
  {
    id: "us",
    label: "US-LLC & Amex US",
    icon: GlobeHemisphereWest,
    headline: "Dein Startpaket für US-Setup & Global Transfer",
    items: [
      "US-Amex-Kurs: US-Adresse, Tello eSIM & Global Transfer aus DE",
      "US-LLC-Wizard, Sales-Tax-Nexus & DBA/CFC-Steuer-Check",
      "US-Banking-Vergleich: Mercury, Relay, Wise, Chase & BofA",
    ],
  },
  {
    id: "app",
    label: "Website & App",
    icon: Storefront,
    headline: "Dein Startpaket für SaaS, App & digitale Produkte",
    items: [
      "App-Store-Umsatz- & Runway-Rechner mit Cash-Verlauf",
      "Startup-Guthaben: Cloud-, Hosting- & KI-Credits im Überblick",
      "DSGVO-, Impressum- & Vertragsvorlagen-Bibliothek",
    ],
  },
];

function formatOAuthError(provider: "apple" | "google", raw: string): string {
  if (/provider is not enabled|unsupported provider/i.test(raw)) {
    return provider === "apple"
      ? "Apple-Anmeldung wird gerade eingerichtet. Nutze kurz Google oder deine E-Mail-Adresse."
      : "Google-Anmeldung ist momentan nicht erreichbar. Nutze kurz Apple oder deine E-Mail-Adresse.";
  }
  if (/cancel|abgebrochen/i.test(raw)) {
    return "Anmeldung abgebrochen.";
  }
  return raw || "Anmeldung fehlgeschlagen. Bitte versuch es erneut.";
}

const Auth = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  // AppLayout schickt ausgeloggte Besucher von Mitglieder-Seiten hierher und nennt die Seite im
  // Router-State. Dann erklärt ein Hinweis die Wand, statt kommentarlos ein Formular zu zeigen.
  const wandZiel = (useLocation().state as { wand?: unknown } | null)?.wand;
  const vonMitgliederSeite = typeof wandZiel === "string" && wandZiel.startsWith("/");
  const { user, loading: authLoading } = useAuth();
  const iosApp = isGruenderXIosApp();
  const isIosOAuthReturn = !iosApp && params.get("ios_oauth_return") === "1";

  const [mode, setMode] = useState<"signin" | "signup">(
    iosApp || params.get("mode") === "signin" ? "signin" : "signup",
  );
  // Ein Link auf ?mode=signin muss auch wirken, wenn /auth schon offen ist (z. B. aus der Link-Fehler-Leiste).
  const modeParam = params.get("mode");
  useEffect(() => {
    if (modeParam === "signin") setMode("signin");
  }, [modeParam]);
  const [goal, setGoal] = useState<GoalKey>("gewerbe");
  const [kaufPlan, setKaufPlan] = useState<"trial" | CartVariant>(() => {
    const chosen = readCartVariant();
    if (chosen === "gruenderx-year") return "gruenderx-year";
    return "trial";
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"apple" | "google" | null>(null);
  const [showPw, setShowPw] = useState(false);
  const [emailOpen, setEmailOpen] = useState<boolean>(() => {
    if (iosApp) return false;
    if (typeof window === "undefined") return true;
    return window.innerWidth >= 640;
  });
  const [signupEmail, setSignupEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(() =>
    params.get("oauth_error") === "1"
      ? "Die Anmeldung konnte nicht abgeschlossen werden. Bitte versuch es noch einmal."
      : null,
  );
  const [iosReturnLink, setIosReturnLink] = useState<string | null>(null);

  const pwChecks = {
    length: password.length >= 8,
    digit: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const pwValid = pwChecks.length && pwChecks.digit && pwChecks.special;

  // Rücksprung aus SFSafariViewController in die native GründerX iOS-App (gruenderx://auth-callback)
  useEffect(() => {
    if (!isIosOAuthReturn) return;
    let cancelled = false;

    const handoff = async () => {
      const captured = getCapturedIosOAuthReturn();
      const rawSearch = captured?.search ?? window.location.search ?? "";
      const rawHash = captured?.hash ?? window.location.hash ?? "";

      let target = "";
      if (rawHash.includes("access_token=") || rawSearch.includes("code=")) {
        target = `gruenderx://auth-callback${rawSearch}${rawHash}`;
      } else {
        try {
          const { data } = await supabase.auth.getSession();
          const s = data.session;
          if (s?.access_token && s?.refresh_token) {
            const hash = new URLSearchParams({
              access_token: s.access_token,
              refresh_token: s.refresh_token,
            }).toString();
            target = `gruenderx://auth-callback#${hash}`;
          }
        } catch {
          /* ignore */
        }
      }

      if (cancelled) return;
      const finalLink = target || "gruenderx://auth-callback?error=missing_session";
      setIosReturnLink(finalLink);
      window.location.href = finalLink;
    };

    void handoff();
    return () => {
      cancelled = true;
    };
  }, [isIosOAuthReturn]);

  useEffect(() => {
    if (isIosOAuthReturn) return;
    if (!authLoading && user) navigate("/onboarding", { replace: true });
  }, [user, authLoading, navigate, isIosOAuthReturn]);

  const signupStartedAt = useRef<number | null>(null);
  const markSignupStarted = () => {
    if (signupStartedAt.current !== null || mode !== "signup") return;
    signupStartedAt.current = Date.now();
    trackSignup.started("password");
  };

  const selectGoal = (g: GoalKey) => {
    hapticSelection();
    setGoal(g);
    try {
      sessionStorage.setItem("gx-signup-goal", g);
    } catch {
      /* ignore */
    }
  };

  const startIosOAuthInBrowser = async (provider: "google" | "apple") => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth?ios_oauth_return=1`,
        skipBrowserRedirect: true,
      },
    });
    if (error || !data?.url) {
      throw new Error(error?.message || "Anmelde-Link konnte nicht erstellt werden.");
    }
    const opened = await openExternalInIosApp(data.url);
    if (!opened) {
      window.location.href = data.url;
    }
  };

  const handleGoogleAuth = async () => {
    hapticSelection();
    trackSignup.ssoClicked("google");
    setErrorMsg(null);
    setSocialLoading("google");
    try {
      if (iosApp) {
        await startIosOAuthInBrowser("google");
        setSocialLoading(null);
        return;
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/onboarding` },
      });
      if (error) throw error;
    } catch (err: unknown) {
      const msg = formatOAuthError("google", err instanceof Error ? err.message : "");
      setErrorMsg(msg);
      toast.error(msg);
      setSocialLoading(null);
    }
  };

  const handleAppleAuth = async () => {
    hapticSelection();
    trackSignup.ssoClicked("apple");
    setErrorMsg(null);
    setSocialLoading("apple");
    try {
      if (iosApp) {
        const nativeRes = await signInWithAppleNative();
        if (nativeRes.status === "cancelled") {
          setSocialLoading(null);
          return;
        }
        if (nativeRes.status === "ok") {
          const { error } = await supabase.auth.signInWithIdToken({
            provider: "apple",
            token: nativeRes.identityToken,
            nonce: nativeRes.rawNonce,
          });
          if (error) throw error;
          if (nativeRes.givenName || nativeRes.familyName) {
            await supabase.auth
              .updateUser({
                data: {
                  given_name: nativeRes.givenName ?? "",
                  family_name: nativeRes.familyName ?? "",
                  full_name: [nativeRes.givenName, nativeRes.familyName].filter(Boolean).join(" "),
                },
              })
              .catch(() => undefined);
          }
          hapticSuccess();
          navigate("/onboarding", { replace: true });
          return;
        }
        if (nativeRes.status === "error") {
          throw new Error(nativeRes.message);
        }
        // Native Apple-Plugin nicht aktiv → sauberer SFSafariViewController-Fallback
        await startIosOAuthInBrowser("apple");
        setSocialLoading(null);
        return;
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "apple",
        options: { redirectTo: `${window.location.origin}/onboarding` },
      });
      if (error) throw error;
    } catch (err: unknown) {
      const msg = formatOAuthError("apple", err instanceof Error ? err.message : "");
      setErrorMsg(msg);
      toast.error(msg);
      setSocialLoading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      if (mode === "signup") {
        if (!pwValid) throw new Error("Passwort: min. 8 Zeichen, 1 Zahl und 1 Sonderzeichen.");
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/onboarding`,
            data: { first_name: firstName, last_name: lastName },
          },
        });
        if (error) throw error;
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setErrorMsg("Diese E-Mail ist bereits registriert. Bitte melde dich an.");
          setPassword("");
          setMode("signin");
          setEmailOpen(true);
          return;
        }
        trackSignup.completed("password", signupStartedAt.current ? Date.now() - signupStartedAt.current : undefined);
        trackAdConversion("signup", { label: "registration_password" });
        if (!data.session) {
          setSignupEmail(email);
          return;
        }
        hapticSuccess();
        toast.success("Konto erstellt. Jetzt richten wir deinen Fahrplan ein.");
        navigate("/onboarding");
        return;
      }

      const { data: signIn, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      hapticSuccess();
      if (!signIn.user?.app_metadata?.two_factor_enabled) {
        toast.success("Angemeldet.");
      }
      navigate("/dashboard");
    } catch (err: unknown) {
      const raw = err instanceof Error ? err.message : "";
      let msg = raw || "Etwas ist schiefgelaufen. Bitte versuch es erneut.";
      if (/invalid login credentials/i.test(raw))
        msg = "E-Mail oder Passwort falsch, oder es gibt noch keinen Account mit dieser E-Mail.";
      else if (/email not confirmed/i.test(raw))
        msg = "Deine E-Mail ist noch nicht bestätigt. Klick den Link in der Bestätigungs-Mail (auch im Spam-Ordner schauen).";
      else if (/rate limit|too many/i.test(raw))
        msg = "Zu viele Versuche. Bitte warte kurz und versuch es erneut.";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    if (!email) {
      setEmailOpen(true);
      setErrorMsg("Bitte gib oben deine E-Mail-Adresse ein, dann schicke ich dir einen Link.");
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    toast.success("Link zum Zurücksetzen gesendet. Schau in dein Postfach (auch Spam).");
  };

  const anyBusy = loading || socialLoading !== null;

  // SFSafariViewController-Rücksprung zurück in die native iOS-App
  if (isIosOAuthReturn) {
    return (
      <KontoRahmen
        backLink={false}
        title="Weiter zur GründerX-App"
        subtitle="Deine Anmeldung wird an die GründerX-App übergeben. Falls sie sich nicht automatisch öffnet, tippe kurz unten."
      >
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center">
            <Mascot name="felix-wave" alt="Felix" className="h-20 w-20 object-contain" priority />
          </div>
          {iosReturnLink ? (
            <Button asChild size="lg" className={kontoCta}>
              <a href={iosReturnLink}>In GründerX öffnen</a>
            </Button>
          ) : (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Anmeldung wird übergeben …
            </div>
          )}
        </div>
      </KontoRahmen>
    );
  }

  // Native GründerX iOS-App (Apple Guideline 3.1.1 & 4.8):
  // Kompakter Ein-Screen-Einstieg ohne Scrollen — sowohl für Apple/Google als auch für die E-Mail-Registrierung.
  // Strikt ohne Preise, Testwoche oder Checkout-Wege.
  if (iosApp && !signupEmail) {
    return (
      <div
        className="flex min-h-[100dvh] flex-col bg-background px-4"
        style={{
          paddingTop: "max(16px, calc(10px + env(safe-area-inset-top, 0px)))",
          paddingBottom: "max(28px, calc(16px + env(safe-area-inset-bottom, 0px)))",
        }}
      >
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-between gap-4">
          {/* Kompakte Kopfzeile: im E-Mail-Modus minimal, damit das ganze Formular ohne Scrollen passt */}
          {emailOpen ? (
            <header className="flex items-center justify-between gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  hapticSelection();
                  setErrorMsg(null);
                  setEmailOpen(false);
                }}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-xs font-semibold text-primary transition-colors hover:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Apple &amp; Google
              </button>
              <div className="inline-flex items-center gap-1.5 pr-1">
                <Logo asImage className="h-5 w-5" />
                <span className="text-xs font-bold tracking-tight text-primary">GründerX</span>
              </div>
            </header>
          ) : (
            <header className="space-y-2 pt-1 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Mascot
                  name="felix-wave"
                  alt="Felix, dein GründerX-Begleiter"
                  className="h-[72px] w-[72px] object-contain drop-shadow-sm"
                  priority
                />
                <div className="inline-flex items-center gap-1.5">
                  <Logo asImage className="h-4 w-4" />
                  <span className="text-xs font-bold tracking-tight text-primary">GründerX</span>
                </div>
              </div>

              <div className="space-y-1">
                <h1 className="text-balance text-[1.4rem] font-bold leading-[1.15] tracking-[-0.03em] text-primary">
                  {mode === "signin"
                    ? "Gründen in der richtigen Reihenfolge."
                    : "Starte deinen Gründungs-Fahrplan."}
                </h1>
                <p className="mx-auto max-w-[36ch] text-[13px] leading-snug text-muted-foreground">
                  {GUIDE_COUNT} Kurse · {TOOL_COUNT} Tools · KI-Begleiter Felix
                </p>
              </div>
            </header>
          )}

          {/* Hauptkarte: entweder kompakte SSO-Auswahl oder platzsparendes E-Mail-Formular */}
          <main className="my-auto space-y-3">
            <section className="rounded-2xl border border-border bg-white p-4 shadow-card">
              <div
                role="tablist"
                aria-label="Anmeldeart"
                className="relative mb-3.5 grid h-11 grid-cols-2 rounded-xl bg-[#E9EDF4] p-[3px] shadow-[inset_0_1px_2px_rgba(18,43,100,0.06)] ring-1 ring-inset ring-primary/[0.06]"
              >
                <span
                  aria-hidden="true"
                  style={{ transitionTimingFunction: "var(--ease-out)" }}
                  className={cn(
                    "pointer-events-none absolute inset-y-[3px] left-[3px] w-[calc(50%-3px)] rounded-[13px] bg-white shadow-[0_1px_3px_rgba(18,43,100,0.14),0_1px_1px_rgba(18,43,100,0.06)] ring-1 ring-primary/[0.06] transition-transform duration-200 motion-reduce:transition-none",
                    mode === "signup" ? "translate-x-full" : "translate-x-0",
                  )}
                />
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signin"}
                  onClick={() => {
                    hapticSelection();
                    setErrorMsg(null);
                    setMode("signin");
                  }}
                  className={cn(
                    "relative z-10 flex h-full items-center justify-center rounded-[13px] px-3 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                    mode === "signin" ? "text-primary" : "text-muted-foreground hover:text-primary/80",
                  )}
                >
                  Anmelden
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "signup"}
                  onClick={() => {
                    hapticSelection();
                    setErrorMsg(null);
                    setMode("signup");
                  }}
                  className={cn(
                    "relative z-10 flex h-full items-center justify-center rounded-[13px] px-3 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                    mode === "signup" ? "text-primary" : "text-muted-foreground hover:text-primary/80",
                  )}
                >
                  Neu starten
                </button>
              </div>

              {!emailOpen ? (
                <>
                  {/* Gleichrangige Apple + Google Buttons (Apple HIG 4.8) */}
                  <div className="space-y-2.5">
                    <AppleSignInButton
                      disabled={anyBusy}
                      loading={socialLoading === "apple"}
                      label={mode === "signin" ? "Mit Apple fortfahren" : "Mit Apple starten"}
                      onClick={() => void handleAppleAuth()}
                    />
                    <GoogleSignInButton
                      disabled={anyBusy}
                      loading={socialLoading === "google"}
                      label={mode === "signin" ? "Mit Google fortfahren" : "Mit Google starten"}
                      onClick={() => void handleGoogleAuth()}
                    />
                  </div>

                  <div className="relative my-3">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-white px-2.5 text-muted-foreground">oder mit E-Mail</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={anyBusy}
                    onClick={() => {
                      hapticSelection();
                      setEmailOpen(true);
                    }}
                    className="press h-12 w-full gap-2 rounded-xl border-border bg-[#F7F8FB] text-sm font-semibold text-primary hover:bg-secondary/70"
                  >
                    <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
                    {mode === "signin" ? "Mit E-Mail anmelden" : "Mit E-Mail registrieren"}
                  </Button>
                </>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 animate-in fade-in duration-150">
                  {mode === "signup" && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <Label htmlFor="ios-first-name" className="text-xs font-semibold">
                          Vorname
                        </Label>
                        <Input
                          id="ios-first-name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Max"
                          required
                          autoComplete="given-name"
                          className="h-11 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="ios-last-name" className="text-xs font-semibold">
                          Nachname
                        </Label>
                        <Input
                          id="ios-last-name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Muster"
                          required
                          autoComplete="family-name"
                          className="h-11 rounded-xl"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <Label htmlFor="ios-email" className="text-xs font-semibold">
                      E-Mail
                    </Label>
                    <Input
                      id="ios-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="du@firma.de"
                      required
                      autoComplete="username"
                      className="h-11 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Label htmlFor="ios-pw" className="text-xs font-semibold">
                        Passwort
                      </Label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          onClick={handleForgot}
                          className="text-xs font-semibold text-accent-blue hover:underline"
                        >
                          Vergessen?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Input
                        id="ios-pw"
                        type={showPw ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={mode === "signin" ? "Dein Passwort" : "Mind. 8 Zeichen"}
                        minLength={8}
                        required
                        className="h-11 rounded-xl pr-11"
                        autoComplete={mode === "signin" ? "current-password" : "new-password"}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((s) => !s)}
                        aria-label={showPw ? "Passwort verbergen" : "Passwort anzeigen"}
                        className="absolute inset-y-0 right-1 flex min-w-[40px] items-center justify-center text-muted-foreground"
                      >
                        {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {mode === "signup" && (
                      <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-medium">
                        {[
                          { ok: pwChecks.length, label: "Min. 8 Zeichen" },
                          { ok: pwChecks.digit, label: "1 Zahl" },
                          { ok: pwChecks.special, label: "1 Sonderzeichen" },
                        ].map((c) => (
                          <span
                            key={c.label}
                            className={cn(
                              "rounded-md px-2 py-0.5",
                              c.ok ? "bg-brand-green-soft text-brand-green" : "bg-secondary text-muted-foreground",
                            )}
                          >
                            {c.ok ? "✓ " : ""}
                            {c.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <Button type="submit" size="lg" disabled={anyBusy} className={kontoCta}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        {mode === "signin" ? "Anmeldung läuft …" : "Konto wird angelegt …"}
                      </>
                    ) : mode === "signin" ? (
                      "Anmelden"
                    ) : (
                      "Kostenloses Konto anlegen"
                    )}
                  </Button>
                </form>
              )}

              {errorMsg && (
                <div className="mt-3">
                  <FormFehler>{errorMsg}</FormFehler>
                </div>
              )}
            </section>

            {/* Einstieg für Neugierige ohne Konto (Apple 3.1.1-konform, 100 % frei) */}
            <Link
              to="/quiz/gruendertyp"
              onClick={() => hapticSelection()}
              className="press flex items-center gap-3 rounded-2xl border border-border bg-white px-3.5 py-3 shadow-card transition-colors hover:border-primary/35"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
                <Compass size={18} weight="duotone" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-muted-foreground">Noch kein Konto?</span>
                <span className="block text-[13px] font-bold leading-snug text-primary">
                  60-Sekunden-Gründer-Quiz ohne Konto testen
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            </Link>
          </main>

          <footer className="text-center text-[11px] leading-relaxed text-muted-foreground">
            EU-Server (Frankfurt) ·{" "}
            <Link to="/datenschutz" className="underline">
              Datenschutz
            </Link>{" "}
            ·{" "}
            <Link to="/agb" className="underline">
              AGB
            </Link>
          </footer>
        </div>
      </div>
    );
  }

  // Interaktiver Direkt-Kaufweg (/auth?mode=kauf, ausgeloggt) im Revolut × Lexoffice Stil
  if (params.get("mode") === "kauf" && !user) {
    const monat = PLANS.gruenderx;
    const jahr = PLANS["gruenderx-year"];
    const jahrErsparnis = (jahr.anchorCents ?? 0) - jahr.grossCents;
    const isTrial = kaufPlan === "trial";
    const activePlan = kaufPlan === "gruenderx-year" ? jahr : monat;

    return (
      <div className="flex min-h-screen flex-col bg-background">
        <header className="border-b border-border bg-white">
          <div className="container flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
            <Link to="/" aria-label="GründerX, zur Startseite" className="inline-flex items-center gap-2.5">
              <Logo asImage className="h-7 w-7" />
              <span className="text-[17px] font-bold tracking-tight text-primary">GründerX</span>
            </Link>
            <div className="flex items-center gap-3 text-sm">
              <Link to="/auth?mode=signin" className="font-semibold text-muted-foreground hover:text-primary">
                Anmelden
              </Link>
              <Link to="/preise" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Preise</span>
              </Link>
            </div>
          </div>
        </header>

        <main className="container max-w-4xl flex-1 px-4 py-8 md:py-12">
          <ol className="mb-7 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            {["1. Zugang wählen", "2. Sichere Zahlung bei Stripe", "3. Konto & Sofort-Start"].map((step, i) => (
              <li
                key={step}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1",
                  i === 0 ? "bg-primary text-white" : "bg-white text-muted-foreground ring-1 ring-border",
                )}
              >
                {step}
              </li>
            ))}
          </ol>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_340px] lg:items-start">
            <section className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">Sofort-Zugang</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-primary sm:text-[1.75rem]">
                Wähle deinen Start bei GründerX
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Voller Zugriff auf alle {GUIDE_COUNT} Kurse, {TOOL_COUNT} Tools, {ANBIETER_ANZAHL} Anbieter und Felix.
                Alle Preise sind Endpreise inkl. 19 % USt.
              </p>

              <div className="mt-5 space-y-2.5" role="radiogroup" aria-label="Zugangs-Variante wählen">
                {[
                  {
                    id: "trial" as const,
                    badge: "Günstigster Einstieg",
                    badgeTone: "bg-brand-green text-white",
                    title: "7 Tage für 1,00 € testen",
                    sub: `Danach ${formatEurCents(monat.grossCents)} / Monat, monatlich kündbar. Während der 7 Tage mit 1 Klick kündbar.`,
                    price: "1,00 €",
                    period: "für 7 Tage",
                  },
                  {
                    id: "gruenderx" as const,
                    badge: "Flexibel",
                    badgeTone: "bg-secondary text-primary",
                    title: "Monatszugang",
                    sub: "Voller Zugang ohne Bindung, monatlich zum Periodenende kündbar.",
                    price: formatEurCents(monat.grossCents),
                    period: "/ Monat",
                  },
                  {
                    id: "gruenderx-year" as const,
                    badge: `${formatEurCents(jahrErsparnis)} sparen`,
                    badgeTone: "bg-accent text-primary",
                    title: "Jahreszugang (2 Monate gratis)",
                    sub: `Einmal jährlich ${formatEurCents(jahr.grossCents)} statt ${formatEurCents(jahr.anchorCents ?? 0)}.`,
                    price: formatEurCents(jahr.grossCents),
                    period: "/ Jahr",
                  },
                ].map((opt) => {
                  const active = kaufPlan === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      data-cta={`auth-kauf-plan:${opt.id}`}
                      onClick={() => {
                        setKaufPlan(opt.id);
                        if (opt.id !== "trial") rememberCartVariant(opt.id);
                      }}
                      className={cn(
                        "press flex w-full items-start justify-between gap-3 rounded-2xl border-2 p-4 text-left transition-colors",
                        active ? "border-primary bg-accent/40" : "border-border bg-white hover:border-primary/35",
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <span className={cn("inline-flex rounded-md px-2 py-0.5 text-[11px] font-semibold", opt.badgeTone)}>
                          {opt.badge}
                        </span>
                        <p className="mt-1.5 text-[15px] font-bold text-primary">{opt.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{opt.sub}</p>
                      </div>
                      <div className="shrink-0 text-right tabular">
                        <p className="text-lg font-bold text-primary">{opt.price}</p>
                        <p className="text-[11px] text-muted-foreground">{opt.period}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-secondary/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Sofort nach Zahlung freigeschaltet</p>
                <ul className="mt-2.5 grid gap-1.5 text-xs text-foreground sm:grid-cols-2">
                  {[
                    `${GUIDE_COUNT} interaktive Kurse & Checklisten`,
                    `${TOOL_COUNT} Rechner, Wizards & Steuer-Dashboard`,
                    "KI-Co-Pilot Felix ohne Limit pro Frage",
                    `${ANBIETER_ANZAHL} Anbieter im Direkt-Vergleich`,
                  ].map((x) => (
                    <li key={x} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <aside className="rounded-2xl border-2 border-primary bg-white p-5 shadow-soft lg:sticky lg:top-8">
              <h2 className="text-base font-bold text-primary">Deine Übersicht</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">Auswahl</dt>
                  <dd className="font-semibold text-foreground">
                    {isTrial ? "7-Tage-Startangebot" : kaufPlan === "gruenderx-year" ? "Jahreszugang" : "Monatszugang"}
                  </dd>
                </div>
                {!isTrial && (
                  <div className="flex justify-between gap-2 text-xs">
                    <dt className="text-muted-foreground">davon netto (zzgl. 19 % USt.)</dt>
                    <dd className="tabular text-muted-foreground">{formatEurCents(netCentsOf(activePlan.grossCents))}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
                  <dt className="font-bold text-primary">Heute fällig (brutto)</dt>
                  <dd className="text-2xl font-bold text-primary tabular">
                    {isTrial ? "1,00 €" : formatEurCents(activePlan.grossCents)}
                  </dd>
                </div>
              </dl>

              {errorMsg && (
                <div className="mt-4">
                  <FormFehler>{errorMsg}</FormFehler>
                </div>
              )}

              <div className="mt-5">
                {isTrial ? (
                  <StartAngebotButton variant="default" cta="auth-kauf-trial" />
                ) : (
                  <Button
                    size="lg"
                    disabled={loading}
                    className="press h-12 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90"
                    onClick={async () => {
                      setLoading(true);
                      setErrorMsg(null);
                      try {
                        await startGuestCheckout("gruenderx", kaufPlan === "gruenderx-year" ? "year" : "month");
                      } catch (e) {
                        setErrorMsg((e as Error).message || "Checkout fehlgeschlagen");
                        setLoading(false);
                      }
                    }}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        Weiterleitung zur Kasse …
                      </>
                    ) : (
                      <>
                        Weiter zur sicheren Zahlung <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                )}
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-[11px] text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" /> Gesicherte Zahlung über Stripe
                </li>
                <li className="flex items-center gap-2">
                  <CreditCard className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" /> Apple Pay · Karte · Klarna · USt-Rechnung
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-green" aria-hidden="true" /> Kündigung jederzeit per 1 Klick im Dashboard
                </li>
              </ul>

              <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
                Mit dem Kauf akzeptierst du unsere{" "}
                <Link to="/agb" className="underline">
                  AGB
                </Link>
                ,{" "}
                <Link to="/datenschutz" className="underline">
                  Datenschutz
                </Link>{" "}
                und{" "}
                <Link to="/widerruf" className="underline">
                  Widerrufsbelehrung
                </Link>
                . {WERBE_HINWEIS}
              </p>

              <div className="mt-4 border-t border-border pt-3 text-center text-xs text-muted-foreground">
                Erst kostenlos reinschauen?{" "}
                <Link to="/auth" className="font-semibold text-accent-blue hover:underline">
                  Gratis-Konto anlegen
                </Link>
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  // E-Mail-Bestätigung nach Signup
  if (signupEmail) {
    return (
      <KontoRahmen
        icon={Mail}
        tone="accent"
        title="Fast geschafft"
        subtitle={
          <>
            Wir haben dir eine Bestätigungs-E-Mail an <span className="font-semibold text-foreground">{signupEmail}</span> geschickt.
            Klick den Link darin, um deinen Account zu aktivieren. Danach kannst du dich anmelden.
          </>
        }
      >
        <Button
          size="lg"
          onClick={() => {
            setSignupEmail(null);
            setPassword("");
            setMode("signin");
            setEmailOpen(true);
          }}
          className={kontoCta}
        >
          Zum Login
        </Button>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Keine E-Mail erhalten? Prüfe den Spam-Ordner oder{" "}
          <button
            onClick={() => {
              setSignupEmail(null);
              setMode("signup");
            }}
            className="font-semibold text-accent-blue hover:underline"
          >
            erneut registrieren
          </button>
          .
        </p>
      </KontoRahmen>
    );
  }

  // Web Login (Desktop & Mobile Web): ruhig, direkt, mit Apple + Google + Nicht-Kunden-Brücke
  if (mode === "signin") {
    return (
      <KontoRahmen
        title="Bei GründerX anmelden"
        subtitle="Weiter mit Apple, Google oder deiner E-Mail-Adresse."
        extra={
          <Link
            to="/quiz/gruendertyp"
            className="press flex items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-card transition-colors hover:border-primary/35"
          >
            <Mascot name="felix-wave" alt="" className="h-12 w-12 shrink-0 object-contain" />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-muted-foreground">Noch nicht dabei?</span>
              <span className="block text-sm font-bold text-primary">
                60-Sekunden-Gründer-Quiz ohne Konto testen
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          </Link>
        }
      >
        <div className="space-y-2.5">
          <AppleSignInButton
            disabled={anyBusy}
            loading={socialLoading === "apple"}
            label="Mit Apple fortfahren"
            onClick={() => void handleAppleAuth()}
          />
          <GoogleSignInButton
            disabled={anyBusy}
            loading={socialLoading === "google"}
            label="Mit Google fortfahren"
            onClick={() => void handleGoogleAuth()}
          />
        </div>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-card px-2.5 text-muted-foreground">oder mit E-Mail</span>
          </div>
        </div>

        {!emailOpen ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={anyBusy}
            onClick={() => {
              hapticSelection();
              setEmailOpen(true);
            }}
            className="press h-12 w-full gap-2 rounded-xl border-border bg-[#F7F8FB] text-sm font-semibold text-primary hover:bg-secondary/70"
          >
            <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
            Mit E-Mail anmelden
          </Button>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">E-Mail</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="du@firma.de"
                required
                className="h-11 rounded-xl"
              />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="pw">Passwort</Label>
                <button
                  type="button"
                  onClick={handleForgot}
                  className="text-xs font-medium text-accent-blue hover:underline"
                >
                  Passwort vergessen?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="pw"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Dein Passwort"
                  minLength={8}
                  required
                  className="h-11 rounded-xl pr-10"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  aria-label={showPw ? "Passwort verbergen" : "Passwort anzeigen"}
                  className="absolute inset-y-0 right-2 flex items-center px-1 text-muted-foreground hover:text-foreground"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" disabled={anyBusy} className={kontoCta}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Anmeldung läuft …
                </>
              ) : (
                "Anmelden"
              )}
            </Button>
          </form>
        )}

        {errorMsg && (
          <div className="mt-4">
            <FormFehler>{errorMsg}</FormFehler>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5 text-sm text-muted-foreground">
          <span>
            Neu hier?{" "}
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setMode("signup");
              }}
              className="font-semibold text-accent-blue hover:underline"
            >
              Kostenlos starten
            </button>
          </span>
          <Link to="/gratis-tools" className="text-xs font-semibold text-primary hover:underline">
            Gratis-Tools →
          </Link>
        </div>
      </KontoRahmen>
    );
  }

  // Web Signup (2-Spalten, optimiert für Interessenten & Neukunden)
  const activeGoal = SIGNUP_GOALS.find((g) => g.id === goal) ?? SIGNUP_GOALS[0];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-white">
        <div className="container flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" aria-label="GründerX, zur Startseite" className="inline-flex items-center gap-2.5">
            <Logo asImage className="h-7 w-7" />
            <span className="text-[17px] font-bold tracking-tight text-primary">GründerX</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-muted-foreground sm:inline">Schon ein Konto?</span>
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setMode("signin");
              }}
              className="min-h-10 rounded-xl border border-border bg-white px-3.5 py-1.5 text-sm font-semibold text-primary hover:bg-secondary"
            >
              Anmelden
            </button>
          </div>
        </div>
      </header>

      <main className="container max-w-5xl flex-1 px-4 py-7 md:py-12">
        {vonMitgliederSeite && (
          <aside
            role="note"
            data-testid="auth-wand"
            className="relative mb-6 overflow-hidden rounded-2xl border border-border bg-white p-5 pl-6 shadow-card"
          >
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-primary" />
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-primary">Diese Seite liegt im Mitgliederbereich.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Tools, Guides und der Anbieter-Vergleich im Dashboard gehören zum GründerX-Zugang. Wenn du schon dabei
                  bist, melde dich an. Sonst steht unter Preise, was der Zugang kostet. Einige Rechner und alle Vorlagen
                  gehen auch ohne Konto.
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 text-sm font-semibold text-accent-blue">
                  <button
                    type="button"
                    data-cta="auth-wand:anmelden"
                    onClick={() => setMode("signin")}
                    className="inline-flex min-h-11 items-center hover:underline"
                  >
                    Anmelden
                  </button>
                  <Link to="/preise" data-cta="auth-wand:preise" className="inline-flex min-h-11 items-center hover:underline">
                    Preise ansehen
                  </Link>
                  <Link
                    to="/gratis-tools"
                    data-cta="auth-wand:gratis-tools"
                    className="inline-flex min-h-11 items-center hover:underline"
                  >
                    Kostenlose Tools öffnen
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        )}

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-10">
          {/* Links: Interaktiver Ziel-Konfigurator für Neukunden */}
          <section className="order-2 space-y-5 lg:order-1 lg:pt-2">
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green-soft px-3 py-1 text-xs font-semibold text-brand-green">
                  Kostenloses Konto · ohne Kreditkarte
                </span>
                <h1 className="mt-3 text-balance text-2xl font-bold leading-tight tracking-[-0.025em] text-primary sm:text-3xl md:text-[2.1rem]">
                  Gründen in der richtigen Reihenfolge.
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                  Wähle kurz dein Vorhaben, dann richten wir deinen Fahrplan direkt passend ein.
                </p>
              </div>
              <Mascot
                name="felix-wave"
                alt="Felix, dein GründerX-Begleiter"
                className="hidden h-24 w-24 shrink-0 object-contain sm:block"
                priority
              />
            </div>

            {/* Interaktive Ziel-Auswahl mit Phosphor-Icons */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Wobei soll GründerX dir zuerst helfen?
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Dein erstes Ziel">
                {SIGNUP_GOALS.map((g) => {
                  const Icon = g.icon;
                  const active = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectGoal(g.id)}
                      className={cn(
                        "press inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm",
                        active
                          ? "border-primary bg-primary text-white shadow-sm"
                          : "border-border bg-white text-foreground/85 hover:border-primary/40 hover:text-primary",
                      )}
                    >
                      <Icon size={16} weight={active ? "fill" : "duotone"} aria-hidden="true" />
                      {g.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live-Vorschau des Startpakets */}
            <div className="relative overflow-hidden rounded-2xl border border-border bg-white p-5 pl-6 shadow-card">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-green" />
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">Direkt nach dem Login bereit</p>
              <h2 className="mt-1 text-base font-bold text-primary">{activeGoal.headline}</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
                {activeGoal.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-soft text-brand-green">
                      <Check className="h-3 w-3" strokeWidth={2.75} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground tabular">
                <span>
                  <strong className="text-primary">{GUIDE_COUNT}</strong> Kurse
                </span>
                <span>
                  <strong className="text-primary">{TOOL_COUNT}</strong> Rechner &amp; Tools
                </span>
                <span>
                  <strong className="text-primary">{ANBIETER_ANZAHL}</strong> Anbieter im Vergleich
                </span>
              </div>
            </div>

            {/* Erst ohne Konto reinschauen */}
            <Link
              to="/quiz/gruendertyp"
              className="press flex items-center gap-3.5 rounded-2xl border border-border bg-white p-4 shadow-card transition-colors hover:border-primary/35"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
                <Compass size={20} weight="duotone" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-primary">Erst ohne Konto testen?</span>
                <span className="block text-xs text-muted-foreground">
                  Mach das 60-Sekunden-Gründer-Quiz und sieh deinen Gründertyp sofort.
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            </Link>

            {/* Direkter 1€-Startangebot-Shortcut */}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-card">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-bold text-primary">Lieber sofort vollen Zugang testen?</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    7 Tage alle Kurse, Tools und Felix für 1 €, danach {formatEurCents(PLANS.gruenderx.grossCents)}/Monat (jederzeit kündbar).
                  </p>
                </div>
                <div className="shrink-0 sm:w-52">
                  <StartAngebotButton variant="outline" cta="auth-signup-trial" />
                </div>
              </div>
            </div>
          </section>

          {/* Rechts: Reibungsloses Signup mit Apple + Google + E-Mail */}
          <section className="order-1 rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-7 lg:order-2">
            <div className="mb-4 flex items-center justify-between text-xs font-semibold text-muted-foreground">
              <span className="text-primary">Schritt 1 von 2: Konto anlegen</span>
              <span>ca. 30 Sek.</span>
            </div>
            <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full w-1/2 rounded-full bg-brand-green" />
            </div>

            {/* 1-Klick Apple + Google Signup ganz oben */}
            <div className="space-y-2.5">
              <AppleSignInButton
                disabled={anyBusy}
                loading={socialLoading === "apple"}
                label="Mit Apple kostenlos starten"
                onClick={() => void handleAppleAuth()}
              />
              <GoogleSignInButton
                disabled={anyBusy}
                loading={socialLoading === "google"}
                label="Mit Google kostenlos starten"
                onClick={() => void handleGoogleAuth()}
              />
            </div>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-2.5 text-muted-foreground">oder mit E-Mail</span>
              </div>
            </div>

            {!emailOpen ? (
              <Button
                type="button"
                variant="outline"
                size="lg"
                disabled={anyBusy}
                onClick={() => {
                  hapticSelection();
                  setEmailOpen(true);
                }}
                className="press h-12 w-full gap-2 rounded-xl border-border bg-[#F7F8FB] text-sm font-semibold text-primary hover:bg-secondary/70"
              >
                <EnvelopeSimple size={18} weight="duotone" aria-hidden="true" />
                Mit E-Mail registrieren
              </Button>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label htmlFor="first" className="text-xs font-semibold">
                      Vorname
                    </Label>
                    <Input
                      id="first"
                      value={firstName}
                      onChange={(e) => {
                        markSignupStarted();
                        setFirstName(e.target.value);
                      }}
                      placeholder="Max"
                      required
                      className="h-11 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="last" className="text-xs font-semibold">
                      Nachname
                    </Label>
                    <Input
                      id="last"
                      value={lastName}
                      onChange={(e) => {
                        markSignupStarted();
                        setLastName(e.target.value);
                      }}
                      placeholder="Mustermann"
                      required
                      className="h-11 rounded-xl"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label htmlFor="email" className="text-xs font-semibold">
                    E-Mail
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      markSignupStarted();
                      setEmail(e.target.value);
                    }}
                    placeholder="du@firma.de"
                    required
                    className="h-11 rounded-xl"
                  />
                </div>

                <div className="space-y-1">
                  <Label htmlFor="pw" className="text-xs font-semibold">
                    Passwort
                  </Label>
                  <div className="relative">
                    <Input
                      id="pw"
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mindestens 8 Zeichen"
                      minLength={8}
                      required
                      className="h-11 rounded-xl pr-10"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((s) => !s)}
                      aria-label={showPw ? "Passwort verbergen" : "Passwort anzeigen"}
                      className="absolute inset-y-0 right-2 flex items-center px-1 text-muted-foreground hover:text-foreground"
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-medium">
                    {[
                      { ok: pwChecks.length, label: "8+ Zeichen" },
                      { ok: pwChecks.digit, label: "1 Zahl" },
                      { ok: pwChecks.special, label: "1 Sonderzeichen" },
                    ].map((c) => (
                      <span
                        key={c.label}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-md px-2 py-0.5",
                          c.ok ? "bg-brand-green-soft text-brand-green" : "bg-secondary text-muted-foreground",
                        )}
                      >
                        {c.ok ? "✓" : "○"} {c.label}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={anyBusy}
                  className="press h-12 w-full rounded-xl bg-primary text-sm font-semibold text-white hover:bg-primary/90"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      Konto wird erstellt …
                    </>
                  ) : (
                    <>
                      Kostenloses Konto erstellen <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </Button>
              </form>
            )}

            {errorMsg && (
              <div className="mt-4">
                <FormFehler>{errorMsg}</FormFehler>
              </div>
            )}

            <p className="mt-4 text-center text-[11px] leading-relaxed text-muted-foreground">
              Mit der Registrierung akzeptierst du unsere{" "}
              <Link to="/agb" className="underline hover:text-foreground">
                AGB
              </Link>{" "}
              und{" "}
              <Link to="/datenschutz" className="underline hover:text-foreground">
                Datenschutzerklärung
              </Link>
              . {WERBE_HINWEIS}
            </p>

            <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              EU-Server (Frankfurt) · Fragen?{" "}
              <a href={`mailto:${SUPPORT_MAIL}`} className="font-medium text-foreground hover:underline">
                {SUPPORT_MAIL}
              </a>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
};

const AppleSignInButton = ({
  disabled,
  loading,
  label,
  onClick,
}: {
  disabled: boolean;
  loading: boolean;
  label: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="press flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#0B1220] px-4 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  >
    {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <AppleIcon />}
    <span>{label}</span>
  </button>
);

const GoogleSignInButton = ({
  disabled,
  loading,
  label,
  onClick,
}: {
  disabled: boolean;
  loading: boolean;
  label: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="press flex h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-primary/40 hover:bg-[#F7F8FB] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  >
    {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <GoogleIcon />}
    <span>{label}</span>
  </button>
);

const AppleIcon = () => (
  <svg className="h-[18px] w-[18px] -mt-0.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

const GoogleIcon = () => (
  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.26 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z" />
  </svg>
);

export default Auth;
