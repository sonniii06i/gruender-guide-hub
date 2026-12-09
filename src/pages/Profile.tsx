import { useEffect, useMemo, useState, type ElementType } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAccess, invalidateAccess } from "@/hooks/useAccess";
import { PLANS, formatEurCents } from "@/config/pricing";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Check,
  Crown,
  Loader2,
  RefreshCw,
  Settings2,
  Trash2,
} from "@/components/icons/gx";
import {
  ArrowsClockwise,
  BellRinging,
  Brain,
  Buildings,
  Calculator,
  CalendarDots,
  CaretRight,
  Coins,
  Compass,
  CreditCard,
  DeviceMobile,
  Fire,
  Headset,
  Key,
  Lightning,
  Link as PhLink,
  Path,
  Question,
  ShieldCheck,
  SignOut,
  SlidersHorizontal,
  Trophy,
  UserCircle,
  Vibrate,
} from "@/components/icons/phosphor";
import { Field as KitField, ResultRow, ToneBadge, ToolSection } from "@/components/cockpit/kit";
import { RECHTSFORM_OPTIONEN, rechtsformOption } from "@/lib/onboarding";
import { FelixMemoryPanel } from "@/components/profile/FelixMemoryPanel";
import { TwoFactorPanel } from "@/components/profile/TwoFactorPanel";
import { CodeEinloesenPanel } from "@/components/profile/CodeEinloesenPanel";
import { toast } from "sonner";
import { readProfileCache, writeProfileCache } from "@/lib/profileCache";
import type { Database } from "@/integrations/supabase/types";
import { interpretDeleteAccountResult } from "@/lib/deleteAccount";
import { isGruenderXIosApp } from "@/lib/iosApp";
import { isHapticsEnabled, setHapticsEnabled, hapticSelection, hapticSuccess } from "@/lib/haptics";
import {
  applyManualIosMascotIcon,
  getIosIconPreference,
  type IosIconPreference,
} from "@/lib/iosMascotBridge";
import { getMascotMood, MOOD_ASSET } from "@/lib/mascotMood";
import { GAMIFICATION_EVENT, getLevelInfo, readGamification } from "@/lib/gamification";
import { Mascot } from "@/components/landing/Mascot";
import {
  getIosPushStatus,
  getSavedIosPushTokenPreview,
  reloadIosApp,
  requestIosPushNotifications,
  type IosPushStatus,
} from "@/lib/iosBridge";
import { cn } from "@/lib/utils";

interface ProfileData {
  salutation?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  company_name?: string | null;
  legal_form?: string | null;
  phone?: string | null;
  street?: string | null;
  postal_code?: string | null;
  city?: string | null;
  vat_id?: string | null;
  tax_id?: string | null;
  country?: string | null;
  onboarding_completed?: boolean | null;
}

type AboZeile = Database["public"]["Tables"]["subscriptions"]["Row"];
type ProfileTab = "uebersicht" | "stamm" | "firma" | "abrechnung" | "app" | "felix-memory" | "sicherheit";

const VALID_TABS: ProfileTab[] = ["uebersicht", "stamm", "firma", "abrechnung", "app", "felix-memory", "sicherheit"];

/** Stripe-Status in Worten; unbekannte Werte bleiben sichtbar statt zu verschwinden. */
const ABO_STATUS: Record<string, string> = {
  active: "Aktiv",
  trialing: "Startphase",
  past_due: "Zahlung offen",
  unpaid: "Zahlung offen",
  canceled: "Gekündigt",
  incomplete: "Zahlung nicht abgeschlossen",
  incomplete_expired: "Zahlung abgelaufen",
  paused: "Pausiert",
  inactive: "Kein Abo",
};

const ICON_PREF_LABEL: Record<IosIconPreference, string> = {
  auto: "Auto (Stimmung)",
  default: "Aktiv",
  cheer: "Jubel",
  nudge: "Side-Eye",
  slump: "Kaffee kalt",
};

const Profile = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { isAdmin: accessAdmin, hasActiveSub: accessSub } = useAccess();
  const [params, setParams] = useSearchParams();
  const inIosApp = isGruenderXIosApp();
  const rawTab = params.get("tab") ?? "uebersicht";
  const normalizedTab: ProfileTab = VALID_TABS.includes(rawTab as ProfileTab)
    ? (rawTab as ProfileTab)
    : "uebersicht";
  // Apple 3.1.1: in der iOS-App keine Abrechnungs- oder Kaufansicht
  const tab: ProfileTab = inIosApp && normalizedTab === "abrechnung" ? "uebersicht" : normalizedTab;

  const [profile, setProfile] = useState<ProfileData>(() => {
    const cached = readProfileCache(user?.id);
    return cached
      ? {
          first_name: cached.first_name ?? undefined,
          legal_form: cached.legal_form ?? undefined,
          onboarding_completed: cached.onboarding_completed ?? undefined,
        }
      : {};
  });
  const [sub, setSub] = useState<AboZeile | null>(null);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [hapticsOn, setHapticsOn] = useState<boolean>(() => isHapticsEnabled());
  const [iconPref, setIconPref] = useState<IosIconPreference>(() => getIosIconPreference());
  const [iconBusy, setIconBusy] = useState(false);
  const [pushStatus, setPushStatus] = useState<IosPushStatus>("unsupported");
  const [pushBusy, setPushBusy] = useState(false);
  const [pushTokenPreview, setPushTokenPreview] = useState<string | null>(() => getSavedIosPushTokenPreview());
  const [gamTick, setGamTick] = useState(0);

  useEffect(() => {
    void getIosPushStatus().then(setPushStatus);
    const onGam = () => setGamTick((n) => n + 1);
    window.addEventListener(GAMIFICATION_EVENT, onGam);
    return () => window.removeEventListener(GAMIFICATION_EVENT, onGam);
  }, []);

  const gam = useMemo(() => readGamification(user?.id), [user?.id, gamTick]);
  const lvl = useMemo(() => getLevelInfo(gam.xp), [gam.xp]);
  const felixMood = useMemo(
    () =>
      getMascotMood({
        gam,
        erledigt: gam.completedSteps.length,
        gesamt: Math.max(6, gam.completedSteps.length),
      }),
    [gam],
  );

  const refreshSub = async () => {
    try {
      await supabase.functions.invoke("check-subscription");
      if (user) {
        const { data } = await supabase.from("subscriptions").select("*").eq("user_id", user.id).maybeSingle();
        setSub(data);
      }
    } catch {
      /* Abo-Stand bleibt beim zuletzt geladenen, die Seite zeigt ihn weiter */
    }
  };

  const [checkingSub, setCheckingSub] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteBlock, setDeleteBlock] = useState<string | null>(null);

  const handleStatusCheck = async () => {
    setCheckingSub(true);
    try {
      await supabase.functions.invoke("check-subscription");
      const { data } = await supabase.from("subscriptions").select("*").eq("user_id", user!.id).maybeSingle();
      setSub(data);
      void invalidateAccess();
      const active = data?.status === "active" || data?.status === "trialing" || !!data?.comp_access;
      toast[active ? "success" : "info"](active ? "Abo ist aktiv." : "Kein aktives Abo gefunden.");
    } catch {
      toast.error("Status konnte nicht geprüft werden.");
    } finally {
      setCheckingSub(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) setProfile(data);
      });
    supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => setSub(data));
    void refreshSub();
  }, [user]);

  const selectTab = (next: ProfileTab) => {
    hapticSelection();
    setParams(next === "uebersicht" ? {} : { tab: next });
  };

  const portal = async () => {
    setBusy("portal");
    try {
      const { data, error } = await supabase.functions.invoke("customer-portal");
      if (error) throw error;
      if (data?.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("Kundenportal gerade nicht erreichbar.");
    } catch (e) {
      toast.error(e instanceof Error && e.message ? e.message : "Kundenportal gerade nicht erreichbar.");
      setBusy(null);
    }
  };

  const save = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update(profile).eq("id", user.id);
    setSaving(false);
    if (error) {
      toast.error("Speichern fehlgeschlagen");
      return;
    }
    writeProfileCache(user.id, {
      ...(readProfileCache(user.id) ?? {}),
      first_name: profile.first_name ?? null,
      onboarding_completed: profile.onboarding_completed ?? null,
      legal_form: profile.legal_form ?? null,
    });
    hapticSuccess();
    toast.success("Profil aktualisiert");
  };

  const handleToggleHaptics = () => {
    const next = !hapticsOn;
    setHapticsEnabled(next);
    setHapticsOn(next);
    toast.success(next ? "Haptik-Feedback aktiviert." : "Haptik-Feedback deaktiviert.");
  };

  const handleSelectIcon = async (pref: IosIconPreference) => {
    hapticSelection();
    setIconBusy(true);
    try {
      setIconPref(pref);
      const res = await applyManualIosMascotIcon(pref);
      if (res.applied) {
        hapticSuccess();
        toast.success(
          pref === "auto"
            ? "Felix wechselt dein App-Icon jetzt automatisch nach Serie und Pause."
            : "Neues Felix App-Icon auf deinem Homescreen gesetzt.",
        );
      } else if (!inIosApp) {
        toast.info("Auswahl gespeichert. In der GründerX iOS-App wechselt damit direkt dein Homescreen-Icon.");
      } else {
        toast.info("Icon-Auswahl gespeichert.");
      }
    } finally {
      setIconBusy(false);
    }
  };

  const handleEnablePush = async () => {
    setPushBusy(true);
    try {
      const res = await requestIosPushNotifications();
      setPushStatus(res.status);
      if (res.token) setPushTokenPreview(res.token.slice(0, 12));
      if (res.status === "granted") {
        toast.success("Mitteilungen für dieses Gerät sind aktiv.");
      } else if (res.status === "denied") {
        toast.info("Bitte Mitteilungen in den iOS-Einstellungen unter GründerX erlauben.");
      } else {
        toast.info("Push-Mitteilungen lassen sich direkt in der GründerX iOS-App aktivieren.");
      }
    } finally {
      setPushBusy(false);
    }
  };

  const handleSignOut = async () => {
    hapticSelection();
    await signOut();
    navigate("/auth", { replace: true });
  };

  const update = (k: keyof ProfileData, v: string) => setProfile({ ...profile, [k]: v });
  const rechtsform = rechtsformOption(profile.legal_form);
  const stripeActive = sub?.status === "active" || sub?.status === "trialing";
  const isActive = stripeActive || !!sub?.comp_access || accessAdmin || accessSub;

  const fullName = [profile.first_name, profile.last_name].filter(Boolean).join(" ").trim();
  const initials = fullName
    ? fullName
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? "")
        .join("")
    : (user?.email?.slice(0, 2).toUpperCase() ?? "GX");

  const navTabs: { id: ProfileTab; label: string; icon: ElementType }[] = [
    { id: "uebersicht", label: "Konto", icon: UserCircle },
    { id: "stamm", label: "Daten", icon: SlidersHorizontal },
    { id: "firma", label: "Firma", icon: Buildings },
    { id: "app", label: "App & Icon", icon: DeviceMobile },
    ...(!inIosApp ? [{ id: "abrechnung" as const, label: "Abo", icon: CreditCard }] : []),
    { id: "felix-memory", label: "Felix-Memory", icon: Brain },
    { id: "sicherheit", label: "Sicherheit", icon: ShieldCheck },
  ];

  return (
    <div className="container max-w-4xl px-4 pb-28 pt-5 md:px-6 md:pb-16 md:pt-7">
      {/* Ruhiger Account-Hero (iOS / Revolut Stil) */}
      <section className="rounded-2xl border border-border bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-lg font-bold tracking-tight text-white shadow-sm">
              {initials}
              <img
                src={felixMood.faceSrc}
                alt=""
                width={22}
                height={22}
                className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-2 border-white bg-[#F4F7FC] object-cover"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-lg font-bold tracking-[-0.02em] text-primary sm:text-xl">
                  {fullName || "Dein GründerX-Konto"}
                </h1>
                <ToneBadge tone={isActive ? "success" : "neutral"}>
                  {isActive ? "Aktiv" : "Basis"}
                </ToneBadge>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-sm">
                {user?.email ?? ""}
                {profile.company_name ? ` · ${profile.company_name}` : ""}
              </p>
            </div>
          </div>

          {/* Kompakter Fortschritts-Block */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tabular">
            <span className="inline-flex items-center gap-1 rounded-xl bg-brand-green-soft px-2.5 py-1.5 text-brand-green">
              <Lightning size={14} weight="duotone" aria-hidden="true" />
              Level {lvl.level} · {gam.xp} XP
            </span>
            {gam.streak > 0 && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-[#F2F4F8] px-2.5 py-1.5 text-primary">
                <Fire size={14} weight="duotone" className="text-amber-600" aria-hidden="true" />
                {gam.streak}T Serie
              </span>
            )}
          </div>
        </div>

        {/* Horizontale Pill-Navigation: mobil wischbar ohne Zeilenumbruch-Chaos */}
        <nav
          aria-label="Kontobereiche"
          className="-mx-1 mt-4 flex gap-1.5 overflow-x-auto border-t border-border/80 px-1 pt-3.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {navTabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => selectTab(item.id)}
                className={cn(
                  "press inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-primary text-white shadow-sm"
                    : "bg-[#F2F4F8] text-foreground/80 hover:bg-secondary hover:text-primary",
                )}
              >
                <Icon size={15} weight={active ? "fill" : "duotone"} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </section>

      {/* TAB 1: Übersicht (iOS-gruppierter Account- & Settings-Hub) */}
      {tab === "uebersicht" && (
        <div className="mt-5 space-y-5">
          {/* Gruppe 1: Konto & Einstellungen */}
          <SettingsGroup label="Konto & Einstellungen">
            <SettingsButtonRow
              icon={UserCircle}
              title="Persönliche Daten"
              meta={fullName || "Name & Telefon ergänzen"}
              onClick={() => selectTab("stamm")}
            />
            <SettingsButtonRow
              icon={Buildings}
              title="Firma & Rechtsform"
              meta={profile.company_name || (rechtsform ? RECHTSFORM_OPTIONEN.find((r) => r.id === rechtsform)?.titel : "Optional hinterlegen")}
              onClick={() => selectTab("firma")}
            />
            <SettingsButtonRow
              icon={DeviceMobile}
              title="App, Haptik & Felix-Icon"
              meta={`Icon: ${ICON_PREF_LABEL[iconPref]} · Haptik ${hapticsOn ? "an" : "aus"}`}
              onClick={() => selectTab("app")}
            />
            <SettingsButtonRow
              icon={Brain}
              title="Felix-Memory"
              meta="Was Felix über dein Vorhaben speichert"
              onClick={() => selectTab("felix-memory")}
            />
            <SettingsButtonRow
              icon={ShieldCheck}
              title="Sicherheit & 2FA"
              meta="Zwei-Faktor, Passwort & Konto verwalten"
              onClick={() => selectTab("sicherheit")}
            />
            {!inIosApp && (
              <SettingsButtonRow
                icon={CreditCard}
                title="Abo & Abrechnung"
                meta={isActive ? (sub?.plan ?? "Zugang aktiv") : "Kein aktives Abo"}
                onClick={() => selectTab("abrechnung")}
              />
            )}
          </SettingsGroup>

          {/* Gruppe 2: Weitere Bereiche (ersetzt das alte „Mehr“-Sheet sauber) */}
          <SettingsGroup label="Bereiche & Werkzeuge">
            <SettingsLinkRow
              to="/onboarding?bearbeiten=1"
              icon={Path}
              title="Gründungs-Fahrplan anpassen"
              meta="Geschäftsmodell, Phase und Rechtsform aktualisieren"
            />
            <SettingsLinkRow
              to="/cockpit/steuer"
              icon={Calculator}
              title="Steuern & Fristen"
              meta="Rücklagen, USt-Termine und Steuer-Dashboard"
            />
            <SettingsLinkRow
              to="/cockpit/anbieter"
              icon={Buildings}
              title="Anbieter-Vergleich"
              meta="Geschäftskonten, Buchhaltung, Shop & Tools"
            />
            <SettingsLinkRow
              to="/quiz"
              icon={Trophy}
              title="Quizze & Kurz-Checks"
              meta="Wissen testen und XP sammeln"
            />
            <SettingsLinkRow
              to="/cockpit/chancen-radar"
              icon={Coins}
              title="Chancen & Förderung"
              meta="Zuschüsse, Programme und Startup-Guthaben"
            />
            <SettingsLinkRow
              to="/gruender-events"
              icon={CalendarDots}
              title="Events & Netzwerk"
              meta="Meetups, Messen und Termine in deiner Region"
            />
          </SettingsGroup>

          {/* Gruppe 3: Hilfe & Sitzung */}
          <SettingsGroup label="Hilfe & Sitzung">
            <SettingsLinkRow
              to="/faq"
              icon={Question}
              title="Häufige Fragen (FAQ)"
              meta="Antworten zu Konto, Kursen und Daten"
            />
            <SettingsLinkRow
              to="/support"
              icon={Headset}
              title="Support kontaktieren"
              meta="Direkter Draht ans GründerX-Team"
            />
            {accessAdmin && (
              <SettingsLinkRow
                to="/admin"
                icon={SlidersHorizontal}
                title="Admin-Bereich"
                meta="Verwaltung und Inhalte"
              />
            )}
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex min-h-[54px] w-full items-center gap-3.5 px-4 py-3 text-left transition-colors hover:bg-danger-soft/50 active:bg-danger-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger">
                <SignOut size={18} weight="duotone" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-danger">Abmelden</span>
                <span className="block text-xs text-muted-foreground">Sitzung auf diesem Gerät beenden</span>
              </span>
            </button>
          </SettingsGroup>
        </div>
      )}

      {/* TAB 2: Stammdaten */}
      {tab === "stamm" && (
        <div className="mt-5 max-w-3xl">
          <ToolSection title="Persönliche Angaben" description="Für Anrede und Rechnungen.">
            <Grid>
              <Field label="Anrede">
                <Select value={profile.salutation ?? ""} onValueChange={(v) => update("salutation", v)}>
                  <SelectTrigger aria-label="Anrede">
                    <SelectValue placeholder="Bitte wählen" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Herr">Herr</SelectItem>
                    <SelectItem value="Frau">Frau</SelectItem>
                    <SelectItem value="Divers">Divers</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Telefon" htmlFor="pf-phone">
                <Input id="pf-phone" type="tel" value={profile.phone ?? ""} onChange={(e) => update("phone", e.target.value)} />
              </Field>
              <Field label="Vorname" htmlFor="pf-first">
                <Input id="pf-first" value={profile.first_name ?? ""} onChange={(e) => update("first_name", e.target.value)} />
              </Field>
              <Field label="Nachname" htmlFor="pf-last">
                <Input id="pf-last" value={profile.last_name ?? ""} onChange={(e) => update("last_name", e.target.value)} />
              </Field>
              <Field label="E-Mail" hint="Die Login-Adresse lässt sich hier nicht ändern." htmlFor="pf-mail" full>
                <Input id="pf-mail" value={user?.email ?? ""} disabled />
              </Field>
            </Grid>
            <SaveBtn saving={saving} onClick={save} />
          </ToolSection>
        </div>
      )}

      {/* TAB 3: Firma */}
      {tab === "firma" && (
        <div className="mt-5 max-w-3xl">
          <ToolSection title="Firmendaten" description="Erscheinen auf Rechnungen und füllen Wizards vor.">
            <Grid>
              <Field label="Firmenname" htmlFor="pf-company" full>
                <Input id="pf-company" value={profile.company_name ?? ""} onChange={(e) => update("company_name", e.target.value)} />
              </Field>
              <Field label="Rechtsform" hint="Bestimmt die Schritte in deinem Fahrplan.">
                <Select value={rechtsform} onValueChange={(v) => update("legal_form", v)}>
                  <SelectTrigger aria-label="Rechtsform">
                    <SelectValue placeholder="Bitte wählen" />
                  </SelectTrigger>
                  <SelectContent>
                    {RECHTSFORM_OPTIONEN.map((o) => (
                      <SelectItem key={o.id} value={o.id}>
                        {o.titel}
                      </SelectItem>
                    ))}
                    {rechtsform && !RECHTSFORM_OPTIONEN.some((o) => o.id === rechtsform) && (
                      <SelectItem value={rechtsform}>{rechtsform}</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Land" htmlFor="pf-country">
                <Input id="pf-country" value={profile.country ?? "DE"} onChange={(e) => update("country", e.target.value)} />
              </Field>
              <Field label="Straße und Hausnummer" htmlFor="pf-street" full>
                <Input id="pf-street" value={profile.street ?? ""} onChange={(e) => update("street", e.target.value)} />
              </Field>
              <Field label="PLZ" htmlFor="pf-zip">
                <Input id="pf-zip" value={profile.postal_code ?? ""} onChange={(e) => update("postal_code", e.target.value)} className="tabular" />
              </Field>
              <Field label="Ort" htmlFor="pf-city">
                <Input id="pf-city" value={profile.city ?? ""} onChange={(e) => update("city", e.target.value)} />
              </Field>
              <Field label="USt-IdNr." htmlFor="pf-vat">
                <Input id="pf-vat" value={profile.vat_id ?? ""} onChange={(e) => update("vat_id", e.target.value)} placeholder="DE123456789" className="font-mono" />
              </Field>
              <Field label="Steuernummer" htmlFor="pf-tax">
                <Input id="pf-tax" value={profile.tax_id ?? ""} onChange={(e) => update("tax_id", e.target.value)} className="font-mono" />
              </Field>
            </Grid>
            <SaveBtn saving={saving} onClick={save} />
          </ToolSection>
        </div>
      )}

      {/* TAB 4: Abrechnung (nur Web, niemals in iOS-App — Apple 3.1.1) */}
      {!inIosApp && tab === "abrechnung" && (
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="space-y-6">
            <ToolSection
              title="Aktueller Plan"
              actions={<ToneBadge tone={isActive ? "success" : "neutral"}>{isActive ? "Aktiv" : "Inaktiv"}</ToneBadge>}
            >
              <p className="text-2xl font-semibold tracking-tight">{isActive ? (sub?.plan ?? "Zugang freigeschaltet") : "Kein aktives Abo"}</p>
              <div className="mt-3 divide-y divide-border/70">
                <ResultRow label="Status" value={ABO_STATUS[sub?.status ?? "inactive"] ?? sub?.status ?? "Kein Abo"} />
                {sub?.current_period_end && (
                  <ResultRow label="Verlängerung" value={new Date(sub.current_period_end).toLocaleDateString("de-DE")} />
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button onClick={portal} disabled={busy === "portal" || !stripeActive} variant="outline">
                  {busy === "portal" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Settings2 className="h-4 w-4" aria-hidden="true" />}
                  Abo verwalten
                </Button>
                <Button onClick={handleStatusCheck} disabled={checkingSub} variant="ghost">
                  {checkingSub ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <RefreshCw className="h-4 w-4" aria-hidden="true" />}
                  {checkingSub ? "Prüfe …" : "Status prüfen"}
                </Button>
              </div>
            </ToolSection>

            <CodeEinloesenPanel onRedeemed={handleStatusCheck} />
          </div>

          <section className="relative overflow-hidden rounded-2xl bg-ink p-5 text-primary-foreground md:p-6">
            <div className="relative">
              <p className="flex items-center gap-1.5 text-sm font-medium text-brand-green-glow">
                <Crown className="h-4 w-4" aria-hidden="true" /> {isActive ? "Plan ändern" : "Plan wählen"}
              </p>
              {isActive ? (
                <>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight">Plan wechseln oder kündigen</h2>
                  <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">
                    {stripeActive
                      ? "Du hast bereits ein aktives Abo. Planwechsel, Zahlungsart und Kündigung laufen über das Kundenportal, damit kein zweites Abo entsteht."
                      : "Dein Zugang ist freigeschaltet. Für Fragen zu deinem Zugang schreib uns über den Support."}
                  </p>
                  {stripeActive && (
                    <Button
                      onClick={portal}
                      disabled={busy === "portal"}
                      className="mt-5 h-11 rounded-xl bg-white text-primary hover:bg-white/90"
                    >
                      {busy === "portal" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Zum Kundenportal"}
                    </Button>
                  )}
                  <p className="mt-3 text-xs text-primary-foreground/70">
                    Oder ohne Kundenportal: <a href="/kuendigen" className="underline">Verträge hier kündigen</a>
                  </p>
                </>
              ) : (
                <>
                  <h2 className="mt-1 text-lg font-semibold tracking-tight">Wähle deinen Plan</h2>
                  <div className="mt-5 grid gap-4">
                    <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-base font-semibold">GründerX</p>
                      <p className="mt-2 text-3xl font-semibold tracking-tight tabular">
                        {formatEurCents(PLANS.gruenderx.grossCents)}
                        <span className="ml-0.5 text-sm font-normal text-primary-foreground/65">/Mon</span>
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-primary-foreground/80">
                        Felix KI, alle Wizards, Anbieter-Vergleich, Coop-Deals.
                      </p>
                      <Button asChild className="mt-5 h-11 rounded-xl bg-white text-primary hover:bg-white/90">
                        <Link to="/checkout?variant=gruenderx">Abonnieren</Link>
                      </Button>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-primary-foreground/65">
                    Den Jahreszugang findest du im Warenkorb.
                  </p>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: App & Felix-Icon */}
      {tab === "app" && (
        <div className="mt-5 max-w-3xl space-y-5">
          <ToolSection
            title="GründerX App-Einstellungen"
            description={
              inIosApp
                ? "Steuere Haptik, Mitteilungen und Synchronisierung direkt auf deinem iPhone."
                : "Einstellungen für deine GründerX-Oberfläche und die native iOS-App."
            }
            actions={<ToneBadge tone={inIosApp ? "success" : "neutral"}>{inIosApp ? "iOS-App aktiv" : "Web-App"}</ToneBadge>}
          >
            <div className="divide-y divide-border/70">
              {/* Haptik Toggle */}
              <div className="flex items-center justify-between gap-4 py-3.5 first:pt-0">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
                    <Vibrate size={18} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Haptisches Feedback</p>
                    <p className="text-xs text-muted-foreground">
                      Leichtes Tippen beim Tab-Wechsel, Abhaken von Schritten und richtigen Quiz-Antworten.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hapticsOn}
                  onClick={handleToggleHaptics}
                  className={cn(
                    "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors",
                    hapticsOn ? "bg-brand-green" : "border border-border bg-secondary",
                  )}
                >
                  <span className="sr-only">Haptisches Feedback umschalten</span>
                  <span
                    className={cn(
                      "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform",
                      hapticsOn ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </button>
              </div>

              {/* Push Notifications */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-3.5">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
                    <BellRinging size={18} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Mitteilungen für Fristen &amp; Erinnerungen</p>
                    <p className="text-xs text-muted-foreground">
                      {pushStatus === "granted"
                        ? `Aktiv auf diesem Gerät${pushTokenPreview ? ` (Geräte-ID ${pushTokenPreview}…)` : ""}.`
                        : pushStatus === "denied"
                          ? "In den iOS-Einstellungen blockiert. Dort kannst du Mitteilungen wieder einschalten."
                          : inIosApp
                            ? "Erhalte wichtige Steuerfristen und neue Kurse direkt als iOS-Mitteilung."
                            : "Direkt in der GründerX iOS-App aktivierbar."}
                    </p>
                  </div>
                </div>
                {inIosApp ? (
                  <Button
                    type="button"
                    size="sm"
                    variant={pushStatus === "granted" ? "outline" : "default"}
                    disabled={pushBusy}
                    onClick={() => void handleEnablePush()}
                    className="rounded-xl"
                  >
                    {pushBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <BellRinging size={14} weight="duotone" aria-hidden="true" />}
                    {pushStatus === "granted" ? "Neu prüfen" : "Aktivieren"}
                  </Button>
                ) : (
                  <ToneBadge tone="neutral">Nur iOS-App</ToneBadge>
                )}
              </div>

              {/* App neu laden */}
              <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 last:pb-0">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
                    <ArrowsClockwise size={18} weight="duotone" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Ansicht synchronisieren</p>
                    <p className="text-xs text-muted-foreground">
                      Lädt alle Kurse, Fortschritte und die aktuellen Anbieter-Daten frisch vom Server.
                    </p>
                  </div>
                </div>
                <Button type="button" size="sm" variant="outline" onClick={reloadIosApp} className="rounded-xl">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" /> Neu laden
                </Button>
              </div>
            </div>
          </ToolSection>

          <ToolSection
            title="Felix App-Icon"
            description="Lass Felix dein iOS-Homescreen-Icon je nach Serie und Pause automatisch anpassen oder wähle deinen Favoriten fest aus."
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {(
                [
                  { id: "auto", label: "Auto", sub: "Passt sich an", asset: MOOD_ASSET.ready },
                  { id: "default", label: "Aktiv", sub: "Standard", asset: MOOD_ASSET.ready },
                  { id: "cheer", label: "Jubel", sub: "Serie läuft", asset: MOOD_ASSET.cheer },
                  { id: "nudge", label: "Side-Eye", sub: "Erinnerung", asset: MOOD_ASSET.nudge },
                  { id: "slump", label: "Kaffee kalt", sub: "Pause", asset: MOOD_ASSET.slump },
                ] as const
              ).map((opt) => {
                const active = iconPref === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={iconBusy}
                    onClick={() => void handleSelectIcon(opt.id)}
                    aria-pressed={active}
                    className={cn(
                      "press flex flex-col items-center rounded-2xl border p-3 text-center transition-[border-color,background-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "border-primary bg-[#F4F7FC] shadow-sm"
                        : "border-border bg-white hover:border-primary/35",
                    )}
                  >
                    <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-[14px] border border-primary/20 bg-[#122B64] p-1 shadow-sm">
                      <Mascot name={opt.asset} alt="" className="h-full w-full object-contain" />
                      {active && (
                        <span className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-green text-white ring-2 ring-[#122B64]">
                          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    <span className="mt-2 text-xs font-bold text-primary">{opt.label}</span>
                    <span className="text-[10px] font-medium text-muted-foreground">{opt.sub}</span>
                  </button>
                );
              })}
            </div>
          </ToolSection>

          <ToolSection title="Native iOS-Funktionen" description="Automatisch aktiv in der GründerX-App.">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-[#F7F8FB] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                  <Compass size={15} weight="duotone" aria-hidden="true" />
                  Wischen zum Zurückgehen
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Vom linken Bildschirmrand nach rechts wischen, um zur vorigen Seite zu springen.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-[#F7F8FB] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                  <ArrowsClockwise size={15} weight="duotone" aria-hidden="true" />
                  Nach unten ziehen (Pull-to-Refresh)
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Oben an der Seite ziehen, um deinen aktuellen Stand sofort zu aktualisieren.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-[#F7F8FB] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                  <DeviceMobile size={15} weight="duotone" aria-hidden="true" />
                  In-App Safari für Anbieter
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Externe Links öffnen im integrierten Safari-Fenster, ohne GründerX zu verlassen.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-[#F7F8FB] p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                  <PhLink size={15} weight="duotone" aria-hidden="true" />
                  Universal Links &amp; Sync
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Links zu gruenderx.de öffnen direkt in der App; dein Fortschritt bleibt synchron.
                </p>
              </div>
            </div>
          </ToolSection>
        </div>
      )}

      {/* TAB 6: Felix-Memory */}
      {tab === "felix-memory" && (
        <div className="mt-5">
          <FelixMemoryPanel />
        </div>
      )}

      {/* TAB 7: Sicherheit */}
      {tab === "sicherheit" && (
        <div className="mt-5 max-w-3xl space-y-6">
          <TwoFactorPanel />

          <ToolSection title="Passwort ändern" description="Wir schicken dir einen Link zum Zurücksetzen.">
            <Button
              variant="outline"
              onClick={async () => {
                if (!user?.email) return;
                const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
                  redirectTo: `${window.location.origin}/reset-password`,
                });
                if (error) toast.error(error.message);
                else toast.success("Mail verschickt. Bitte prüfe dein Postfach.");
              }}
            >
              <Key size={15} weight="duotone" aria-hidden="true" />
              Reset-Mail senden
            </Button>
          </ToolSection>

          <section className="rounded-2xl border border-danger/30 bg-danger-soft p-5 md:p-6">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-card text-danger">
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-danger">Konto und alle Daten löschen</h2>
                <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                  Löscht dein Konto und unwiderruflich alle deine Daten (Profil, Guide-Fortschritt inkl.
                  Notar-Vorbereitung, Felix-Chats, Benachrichtigungen). Das lässt sich nicht rückgängig machen.
                  {!inIosApp && " Ein aktives Abo kündigst du vorher bitte unter „Abo“."}
                </p>
                <Button
                  variant="destructive"
                  disabled={deleting}
                  className="mt-4"
                  onClick={async () => {
                    if (!window.confirm("Wirklich dein Konto und ALLE Daten unwiderruflich löschen?")) return;
                    if (!window.confirm("Letzte Warnung: Das kann nicht rückgängig gemacht werden. Fortfahren?")) return;
                    setDeleting(true);
                    setDeleteBlock(null);
                    const outcome = await interpretDeleteAccountResult(
                      await supabase.functions.invoke("delete-account"),
                    );
                    if (outcome.kind !== "deleted") {
                      setDeleting(false);
                      if (outcome.kind === "active_subscription") setDeleteBlock(outcome.message);
                      else toast.error(outcome.message);
                      return;
                    }
                    toast.success("Konto gelöscht. Auf Wiedersehen.");
                    await signOut();
                    window.location.href = "/";
                  }}
                >
                  {deleting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  Konto endgültig löschen
                </Button>
                {deleteBlock && (
                  <div role="alert" className="mt-4 rounded-xl border border-danger/30 bg-card p-4 text-sm">
                    <p className="font-medium text-foreground">Konto nicht gelöscht</p>
                    <p className="mt-1 leading-relaxed text-foreground/80">{deleteBlock}</p>
                    {!inIosApp && (
                      <Button onClick={portal} disabled={busy === "portal"} variant="outline" className="mt-3">
                        {busy === "portal" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Settings2 className="h-4 w-4" aria-hidden="true" />}
                        Zum Kundenportal
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

const SettingsGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <section aria-label={label}>
    <h2 className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.06em] text-muted-foreground">
      {label}
    </h2>
    <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card divide-y divide-border/70">
      {children}
    </div>
  </section>
);

const SettingsButtonRow = ({
  icon: Icon,
  title,
  meta,
  onClick,
}: {
  icon: ElementType;
  title: string;
  meta?: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="flex min-h-[54px] w-full items-center gap-3.5 px-4 py-3 text-left transition-colors hover:bg-[#F7F8FB] active:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
  >
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
      <Icon size={18} weight="duotone" aria-hidden="true" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-semibold text-foreground">{title}</span>
      {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
    </span>
    <CaretRight size={15} weight="bold" className="shrink-0 text-muted-foreground/70" aria-hidden="true" />
  </button>
);

const SettingsLinkRow = ({
  to,
  icon: Icon,
  title,
  meta,
}: {
  to: string;
  icon: ElementType;
  title: string;
  meta?: string;
}) => (
  <Link
    to={to}
    onClick={() => hapticSelection()}
    className="flex min-h-[54px] w-full items-center gap-3.5 px-4 py-3 transition-colors hover:bg-[#F7F8FB] active:bg-secondary/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
  >
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F8] text-primary ring-1 ring-primary/[0.06]">
      <Icon size={18} weight="duotone" aria-hidden="true" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-semibold text-foreground">{title}</span>
      {meta && <span className="block truncate text-xs text-muted-foreground">{meta}</span>}
    </span>
    <CaretRight size={15} weight="bold" className="shrink-0 text-muted-foreground/70" aria-hidden="true" />
  </Link>
);

const Grid = ({ children }: { children: React.ReactNode }) => (
  <div className="grid gap-4 sm:grid-cols-2">{children}</div>
);

const Field = ({
  label,
  children,
  full,
  hint,
  htmlFor,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
  hint?: string;
  htmlFor?: string;
}) => (
  <KitField label={label} hint={hint} htmlFor={htmlFor} className={full ? "sm:col-span-2" : ""}>
    {children}
  </KitField>
);

const SaveBtn = ({ saving, onClick }: { saving: boolean; onClick: () => void }) => (
  <div className="mt-6 flex justify-end border-t border-border/70 pt-5">
    <Button onClick={onClick} disabled={saving}>
      {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Check className="h-4 w-4" aria-hidden="true" />}
      {saving ? "Speichert …" : "Speichern"}
    </Button>
  </div>
);

export default Profile;
