import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Check, CircleSlash, Clock, Flag, Inbox, Loader2, MapPin, Search, Send, ShieldCheck, UserPlus, Users } from "@/components/icons/gx";
import CockpitShell from "@/components/cockpit/CockpitShell";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Callout, EmptyState, Field, ToneBadge, ToolSection, selectCls, type Tone } from "@/components/cockpit/kit";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { BUNDESLAND_NAMES } from "@/data/foerderprogramme";
import {
  MELDE_GRUENDE,
  baueMeldeTicket,
  blockiereNutzerId,
  entblockeNutzerId,
  erzeugeTicketId,
  ladeBlockierteNutzer,
  type MeldeGrund,
} from "@/lib/mitgruenderModeration";

// Mitgründer-Börse. Tabellen: supabase/migrations/20261008120000_mitgruender_boerse.sql
// (noch nicht in den generierten Supabase-Typen, daher ein schmaler, untypisierter Zugriff).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as unknown as { from: (t: string) => any };

type Profil = {
  user_id: string;
  anzeigename: string;
  ich_bin: string;
  ich_suche: string[];
  region: string | null;
  branche: string | null;
  phase: string | null;
  zeit: string | null;
  pitch: string;
  skills: string[];
  sichtbar: boolean;
  updated_at?: string;
};
type Anfrage = { id: string; von: string; an: string; nachricht: string; antwort: string | null; status: string; created_at: string };
type ModerationsZiel = {
  userId: string;
  anzeigename: string;
  kontext: "profil" | "anfrage";
  inhaltAuszug?: string;
};

const ROLLEN: Record<string, string> = { tech: "Tech / Entwicklung", business: "Business / Finanzen", design: "Design / UX", vertrieb: "Vertrieb / Marketing", produkt: "Produkt", andere: "Andere" };
const PHASEN: Record<string, string> = { idee: "Idee", prototyp: "Prototyp", "erste-kunden": "Erste Kunden", umsatz: "Umsatz" };
const ZEIT: Record<string, string> = { vollzeit: "Vollzeit", teilzeit: "Teilzeit", nebenbei: "Nebenbei" };
const LEER: Profil = { user_id: "", anzeigename: "", ich_bin: "business", ich_suche: ["tech"], region: null, branche: "", phase: "idee", zeit: "teilzeit", pitch: "", skills: [], sichtbar: false };

/** PostgREST/Postgres: Tabelle existiert (noch) nicht. */
const istTabelleFehlt = (e: { code?: string; message?: string }) =>
  e.code === "PGRST205" || e.code === "42P01" || /does not exist|could not find the table/i.test(e.message ?? "");

const MitgruenderBoerse = () => {
  const { user } = useAuth();
  const [tab, setTab] = useState<"entdecken" | "profil" | "anfragen">("entdecken");
  const [verfuegbar, setVerfuegbar] = useState<boolean | null>(null);
  // Netz-/RLS-Fehler sind KEIN "bald verfuegbar" -- eigener Zustand mit Retry.
  const [ladeFehler, setLadeFehler] = useState<string | null>(null);
  // Eigenes Profil erst speichern lassen, wenn es sicher geladen ist -- sonst
  // wuerde ein Fehlschlag das bestehende Profil mit LEER ueberschreiben.
  const [meinsGeladen, setMeinsGeladen] = useState(false);
  const [profile, setProfile] = useState<Profil[]>([]);
  const [meins, setMeins] = useState<Profil>(LEER);
  const [anfragen, setAnfragen] = useState<Anfrage[]>([]);
  const [filter, setFilter] = useState({ rolle: "", region: "", suche: "" });
  const [nachricht, setNachricht] = useState<Record<string, string>>({});
  const [meldung, setMeldung] = useState("");
  const [blockierteIds, setBlockierteIds] = useState<string[]>([]);
  const [meldeZiel, setMeldeZiel] = useState<ModerationsZiel | null>(null);
  const [meldeGrund, setMeldeGrund] = useState<MeldeGrund>("spam");
  const [meldeDetails, setMeldeDetails] = useState("");
  const [meldeUndBlockieren, setMeldeUndBlockieren] = useState(true);
  const [meldeLaedt, setMeldeLaedt] = useState(false);
  const [meldeFehler, setMeldeFehler] = useState<string | null>(null);
  const [blockZiel, setBlockZiel] = useState<ModerationsZiel | null>(null);

  useEffect(() => {
    setBlockierteIds(ladeBlockierteNutzer(user?.id));
  }, [user?.id]);

  const laden = useCallback(async () => {
    if (!user) return;
    const [p, mein] = await Promise.all([
      db.from("mitgruender_profile").select("*").order("updated_at", { ascending: false }).limit(200),
      // Eigenes Profil separat: in der Top-200-Liste kann es herausfallen.
      db.from("mitgruender_profile").select("*").eq("user_id", user.id).maybeSingle(),
    ]);
    const fehler = p.error ?? mein.error;
    if (fehler) {
      // Nur eine fehlende Tabelle (Migration noch nicht ausgefuehrt) heisst
      // „bald verfügbar“. Alles andere ist ein echter Fehler.
      if (istTabelleFehlt(fehler)) {
        setVerfuegbar(false);
      } else {
        setLadeFehler("Die Mitgründer-Börse konnte gerade nicht geladen werden.");
      }
      return;
    }
    setLadeFehler(null);
    setVerfuegbar(true);
    const alle = (p.data ?? []) as Profil[];
    setProfile(alle.filter((x) => x.user_id !== user.id && x.sichtbar));
    setMeins((mein.data as Profil | null) ?? { ...LEER, user_id: user.id });
    setMeinsGeladen(true);
    const a = await db.from("mitgruender_anfragen").select("*").order("created_at", { ascending: false }).limit(100);
    setAnfragen((a.data ?? []) as Anfrage[]);
  }, [user]);
  useEffect(() => {
    laden();
  }, [laden]);

  const blockiertSet = useMemo(() => new Set(blockierteIds), [blockierteIds]);
  const sichtbareProfile = useMemo(
    () => profile.filter((p) => !blockiertSet.has(p.user_id)),
    [profile, blockiertSet],
  );

  const gefiltert = useMemo(() => {
    const q = filter.suche.trim().toLowerCase();
    return sichtbareProfile.filter(
      (p) =>
        (!filter.rolle || p.ich_bin === filter.rolle) &&
        (!filter.region || p.region === filter.region || p.region === "remote") &&
        (!q || [p.pitch, p.branche ?? "", p.skills.join(" "), p.anzeigename].some((s) => s.toLowerCase().includes(q))),
    );
  }, [sichtbareProfile, filter]);

  const name = (uid: string) => profile.find((p) => p.user_id === uid)?.anzeigename ?? (uid === user?.id ? "Du" : "Mitglied");

  const oeffneMelden = (ziel: ModerationsZiel) => {
    setBlockZiel(null);
    setMeldeZiel(ziel);
    setMeldeGrund("spam");
    setMeldeDetails("");
    setMeldeUndBlockieren(true);
    setMeldeFehler(null);
  };

  const blockieren = async (ziel: ModerationsZiel, opts?: { stilleMeldung?: boolean }) => {
    if (!user) return;
    setBlockierteIds((prev) => blockiereNutzerId(user.id, ziel.userId, prev));
    setBlockZiel(null);

    const offeneVonZiel = anfragen.filter(
      (a) => a.an === user.id && a.von === ziel.userId && a.status === "offen",
    );
    if (offeneVonZiel.length > 0) {
      setAnfragen((prev) =>
        prev.map((a) =>
          a.an === user.id && a.von === ziel.userId && a.status === "offen" ? { ...a, status: "abgelehnt" } : a,
        ),
      );
      void Promise.all(
        offeneVonZiel.map((a) => db.from("mitgruender_anfragen").update({ status: "abgelehnt" }).eq("id", a.id)),
      ).catch(() => {});
    }

    if (!opts?.stilleMeldung) {
      setMeldung(`${ziel.anzeigename} wurde blockiert. Profil und Anfragen werden dir nicht mehr angezeigt.`);
    }
  };

  const entblocken = (uid: string, anzeigename: string) => {
    if (!user) return;
    setBlockierteIds((prev) => entblockeNutzerId(user.id, uid, prev));
    setMeldung(`Blockierung für ${anzeigename} aufgehoben.`);
  };

  const meldenAbsenden = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !meldeZiel || meldeLaedt) return;
    setMeldeLaedt(true);
    setMeldeFehler(null);

    const ticketId = erzeugeTicketId();
    const fullName = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : undefined;
    const nutzlast = baueMeldeTicket({
      melderName: meins.anzeigename.trim() || fullName,
      melderEmail: user.email,
      kontext: meldeZiel.kontext,
      zielUserId: meldeZiel.userId,
      zielName: meldeZiel.anzeigename,
      grund: meldeGrund,
      details: meldeDetails,
      inhaltAuszug: meldeZiel.inhaltAuszug,
      auchBlockiert: meldeUndBlockieren,
    });

    const { error } = await supabase.from("contact_tickets").insert({
      id: ticketId,
      user_id: user.id,
      ...nutzlast,
    });

    if (error) {
      setMeldeLaedt(false);
      setMeldeFehler("Die Meldung konnte gerade nicht gesendet werden. Bitte versuche es erneut.");
      return;
    }

    // Sofortige Benachrichtigung an das Team (wie im Kontaktformular, nicht blockierend).
    supabase.functions.invoke("send-ticket-email", { body: { ticketId } }).catch(() => {});

    const aktuellesZiel = meldeZiel;
    const sollBlockieren = meldeUndBlockieren;
    if (sollBlockieren) {
      await blockieren(aktuellesZiel, { stilleMeldung: true });
    }

    setMeldeLaedt(false);
    setMeldeZiel(null);
    setMeldung(
      sollBlockieren
        ? `Meldung gesendet und ${aktuellesZiel.anzeigename} blockiert. Wir prüfen den Hinweis innerhalb von 24 Stunden.`
        : `Meldung zu ${aktuellesZiel.anzeigename} gesendet. Wir prüfen den Hinweis innerhalb von 24 Stunden.`,
    );
  };

  const speichern = async () => {
    if (!meinsGeladen) {
      setMeldung("Dein Profil ist noch nicht geladen. Bitte lade die Seite neu.");
      return;
    }
    const { user_id: _u, updated_at: _t, ...rest } = meins;
    const r = await db.from("mitgruender_profile").upsert({ user_id: user!.id, ...rest, skills: rest.skills.filter(Boolean) });
    setMeldung(r.error ? `Speichern fehlgeschlagen: ${r.error.message}` : meins.sichtbar ? "Profil gespeichert und veröffentlicht." : "Profil gespeichert (noch nicht sichtbar).");
    laden();
  };
  const loeschen = async () => {
    await db.from("mitgruender_profile").delete().eq("user_id", user!.id);
    setMeldung("Profil gelöscht.");
    laden();
  };
  const senden = async (an: string) => {
    const r = await db.from("mitgruender_anfragen").insert({ von: user!.id, an, nachricht: (nachricht[an] ?? "").trim() });
    setMeldung(r.error ? `Nicht gesendet: ${r.error.message.includes("row-level") ? "Limit erreicht oder Profil nicht mehr sichtbar." : r.error.message}` : "Anfrage gesendet.");
    if (!r.error) setNachricht((x) => ({ ...x, [an]: "" }));
    laden();
  };
  const beantworten = async (id: string, status: "angenommen" | "abgelehnt", antwort: string) => {
    await db.from("mitgruender_anfragen").update({ status, antwort: antwort.trim() || null }).eq("id", id);
    laden();
  };

const EVENTS_TABS = [
  { label: "Gründer-Events", to: "/gruender-events" },
  { label: "Mein Event-Radar", to: "/cockpit/event-radar" },
  { label: "Mitgründer-Börse", to: "/community/mitgruender" },
];

  if (ladeFehler)
    return (
      <CockpitShell eyebrow="Events & Netzwerk" title="Mitgründer-Börse" subtitle="Finde Mitgründer mit den Fähigkeiten, die dir fehlen." tabs={EVENTS_TABS}>
        <EmptyState
          icon={Clock}
          title="Verbindung prüfen"
          description={ladeFehler}
          action={<Button onClick={() => { setLadeFehler(null); void laden(); }}>Erneut versuchen</Button>}
        />
      </CockpitShell>
    );

  if (verfuegbar === false)
    return (
      <CockpitShell eyebrow="Events & Netzwerk" title="Mitgründer-Börse" subtitle="Finde Mitgründer mit den Fähigkeiten, die dir fehlen." tabs={EVENTS_TABS}>
        <EmptyState
          icon={Clock}
          title="Bald verfügbar"
          description="Die Mitgründer-Börse wird gerade eingerichtet. Schau in Kürze wieder vorbei."
        />
      </CockpitShell>
    );

  const eingang = anfragen.filter((a) => a.an === user?.id && !blockiertSet.has(a.von));
  const ausgang = anfragen.filter((a) => a.von === user?.id && !blockiertSet.has(a.an));
  const neu = eingang.filter((a) => a.status === "offen").length;

  return (
    <CockpitShell
      eyebrow="Events & Netzwerk · Mitgründer-Börse"
      title="Finde deinen Mitgründer"
      subtitle="Profile anderer GründerX-Mitglieder nach Rolle, Region und Branche. Deine Kontaktdaten gibst du erst weiter, wenn du eine Anfrage annimmst."
      tabs={EVENTS_TABS}
    >
      <div role="tablist" aria-label="Bereiche" className="mb-6 inline-flex flex-wrap gap-1 rounded-xl border border-border bg-secondary/60 p-1">
        {(
          [
            ["entdecken", Search, "Entdecken", sichtbareProfile.length ? String(sichtbareProfile.length) : ""],
            ["profil", UserPlus, "Mein Profil", meins.sichtbar ? "sichtbar" : ""],
            ["anfragen", Inbox, "Anfragen", neu ? `${neu} neu` : ""],
          ] as const
        ).map(([id, Icon, label, zusatz]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors sm:min-h-0 ${
              tab === id ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" /> {label}
            {zusatz && <span className="rounded-md bg-accent px-1.5 py-0.5 text-[11px] font-semibold tabular text-accent-blue">{zusatz}</span>}
          </button>
        ))}
      </div>
      {meldung && (
        <Callout tone={/fehlgeschlagen|Nicht gesendet/.test(meldung) ? "danger" : "success"} className="mb-5">
          <span aria-live="polite">{meldung}</span>
        </Callout>
      )}

      {tab === "entdecken" && (
        <div className="space-y-5">
          <ToolSection bodyClassName="p-4 md:p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1.4fr]">
              <select value={filter.rolle} onChange={(e) => setFilter((f) => ({ ...f, rolle: e.target.value }))} className={selectCls} aria-label="Rolle">
                <option value="">Alle Rollen</option>
                {Object.entries(ROLLEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <select value={filter.region} onChange={(e) => setFilter((f) => ({ ...f, region: e.target.value }))} className={selectCls} aria-label="Region">
                <option value="">Alle Regionen</option>
                {Object.entries(BUNDESLAND_NAMES).filter(([k]) => k !== "bund").map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <Input aria-label="Profile durchsuchen" value={filter.suche} onChange={(e) => setFilter((f) => ({ ...f, suche: e.target.value }))} placeholder="Suche: SaaS, Python, E-Commerce …" className="pl-9" />
              </div>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>Unangemessene Profile oder Nachrichten kannst du direkt melden oder blockieren — wir prüfen Meldungen innerhalb von 24 Stunden.</span>
            </p>
          </ToolSection>
          {verfuegbar === null ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2" aria-busy="true">
              <p className="sr-only">Lade Profile …</p>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-3 rounded-2xl border border-border bg-card p-5" aria-hidden="true">
                  <div className="h-4 w-1/3 animate-pulse rounded bg-secondary" />
                  <div className="h-3 w-2/3 animate-pulse rounded bg-secondary" />
                  <div className="h-12 w-full animate-pulse rounded bg-secondary" />
                </div>
              ))}
            </div>
          ) : gefiltert.length ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {gefiltert.map((p) => {
                const gesendet = ausgang.some((a) => a.an === p.user_id);
                const ziel: ModerationsZiel = {
                  userId: p.user_id,
                  anzeigename: p.anzeigename,
                  kontext: "profil",
                  inhaltAuszug: p.pitch,
                };
                return (
                  <article key={p.user_id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-sm font-semibold text-primary">
                          {p.anzeigename.slice(0, 2).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <h2 className="truncate font-semibold">{p.anzeigename}</h2>
                          <p className="text-xs text-muted-foreground">
                            {ROLLEN[p.ich_bin]}, sucht {p.ich_suche.map((x) => ROLLEN[x] ?? x).join(", ")}
                          </p>
                        </div>
                      </div>
                      <ToneBadge className="shrink-0">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {p.region === "remote" ? "Remote" : p.region ? BUNDESLAND_NAMES[p.region] : "ohne Region"}
                      </ToneBadge>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/85">{p.pitch}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.branche && <ToneBadge tone="accent">{p.branche}</ToneBadge>}
                      {p.phase && <ToneBadge>{PHASEN[p.phase]}</ToneBadge>}
                      {p.zeit && <ToneBadge>{ZEIT[p.zeit]}</ToneBadge>}
                      {p.skills.map((x) => <ToneBadge key={x}>{x}</ToneBadge>)}
                    </div>
                    <div className="mt-auto pt-4">
                      {gesendet ? (
                        <p className="flex items-center gap-1.5 text-sm text-success"><Check className="h-4 w-4" aria-hidden="true" /> Anfrage gesendet.</p>
                      ) : !meins.anzeigename ? (
                        <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5 text-xs text-muted-foreground">
                          <span>Lege zuerst kurz dein Profil an, um zu schreiben.</span>
                          <Button type="button" size="sm" variant="outline" onClick={() => setTab("profil")} className="shrink-0">
                            Profil anlegen
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-2 border-t border-border/70 pt-4">
                          <Input
                            aria-label={`Nachricht an ${p.anzeigename}`}
                            value={nachricht[p.user_id] ?? ""}
                            onChange={(e) => setNachricht((x) => ({ ...x, [p.user_id]: e.target.value }))}
                            placeholder="Kurz: wer du bist, was du vorhast (min. 20 Zeichen)"
                            className="h-10 text-sm"
                          />
                          <Button
                            size="sm"
                            aria-label="Anfrage senden"
                            disabled={(nachricht[p.user_id] ?? "").trim().length < 20}
                            onClick={() => senden(p.user_id)}
                            className="h-10 px-3"
                          >
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                      <div className="mt-2.5 flex flex-wrap items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => oeffneMelden(ziel)}
                          aria-label={`Profil von ${p.anzeigename} melden`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-8"
                        >
                          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                          Melden
                        </button>
                        <button
                          type="button"
                          onClick={() => setBlockZiel(ziel)}
                          aria-label={`${p.anzeigename} blockieren`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-danger-soft hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-8"
                        >
                          <CircleSlash className="h-3.5 w-3.5" aria-hidden="true" />
                          Blockieren
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title={
                sichtbareProfile.length
                  ? "Kein Profil passt zu deinen Filtern."
                  : profile.length
                    ? "Alle aktuell sichtbaren Profile sind blockiert."
                    : "Noch keine veröffentlichten Profile."
              }
              description={
                sichtbareProfile.length
                  ? "Nimm einen Filter heraus oder such nach einem anderen Stichwort."
                  : profile.length
                    ? "Du kannst Blockierungen unten jederzeit wieder aufheben."
                    : "Leg dein Profil an und sei der Erste, den andere finden."
              }
              action={
                !profile.length && (
                  <Button onClick={() => setTab("profil")}>
                    <UserPlus /> Profil anlegen
                  </Button>
                )
              }
            />
          )}
        </div>
      )}

      {tab === "profil" && (
        <ToolSection title="Mein Profil" description="Sichtbar sind nur diese Angaben, keine E-Mail und kein Nachname." icon={UserPlus} className="max-w-3xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="Anzeigename (Vorname oder Spitzname)" htmlFor="mg-name">
              <Input id="mg-name" value={meins.anzeigename} onChange={(e) => setMeins((m) => ({ ...m, anzeigename: e.target.value }))} />
            </Field>
            <Field label="Ich bin" htmlFor="mg-rolle">
              <select id="mg-rolle" value={meins.ich_bin} onChange={(e) => setMeins((m) => ({ ...m, ich_bin: e.target.value }))} className={selectCls}>
                {Object.entries(ROLLEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <fieldset className="md:col-span-2">
              <legend className="mb-1.5 text-sm font-medium">Ich suche</legend>
              <div className="flex flex-wrap gap-2">
                {Object.entries(ROLLEN).map(([k, v]) => {
                  const an = meins.ich_suche.includes(k);
                  return (
                    <label
                      key={k}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                        an ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-foreground/25"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={an}
                        onChange={(e) => setMeins((m) => ({ ...m, ich_suche: e.target.checked ? [...m.ich_suche, k] : m.ich_suche.filter((x) => x !== k) }))}
                      />
                      {an && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      {v}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <Field label="Region" htmlFor="mg-region">
              <select id="mg-region" value={meins.region ?? ""} onChange={(e) => setMeins((m) => ({ ...m, region: e.target.value || null }))} className={selectCls}>
                <option value="">bitte wählen</option>
                <option value="remote">Remote / egal</option>
                {Object.entries(BUNDESLAND_NAMES).filter(([k]) => k !== "bund").map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field label="Branche" htmlFor="mg-branche">
              <Input id="mg-branche" value={meins.branche ?? ""} onChange={(e) => setMeins((m) => ({ ...m, branche: e.target.value }))} placeholder="z. B. SaaS, E-Commerce, Handwerk" />
            </Field>
            <Field label="Phase" htmlFor="mg-phase">
              <select id="mg-phase" value={meins.phase ?? ""} onChange={(e) => setMeins((m) => ({ ...m, phase: e.target.value }))} className={selectCls}>
                {Object.entries(PHASEN).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field label="Zeit" htmlFor="mg-zeit">
              <select id="mg-zeit" value={meins.zeit ?? ""} onChange={(e) => setMeins((m) => ({ ...m, zeit: e.target.value }))} className={selectCls}>
                {Object.entries(ZEIT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field label="Pitch: Was hast du vor, wen suchst du?" hint={`20 bis 600 Zeichen, aktuell ${meins.pitch.length}.`} htmlFor="mg-pitch" className="md:col-span-2">
              <Textarea id="mg-pitch" rows={4} maxLength={600} value={meins.pitch} onChange={(e) => setMeins((m) => ({ ...m, pitch: e.target.value }))} />
            </Field>
            <Field label="Skills" hint="Mit Komma getrennt, bis zu 12." htmlFor="mg-skills" className="md:col-span-2">
              <Input id="mg-skills" value={meins.skills.join(", ")} onChange={(e) => setMeins((m) => ({ ...m, skills: e.target.value.split(",").map((x) => x.trim()).slice(0, 12) }))} />
            </Field>
            <label className="flex items-start gap-3 rounded-xl border border-border bg-secondary/40 p-4 text-sm leading-relaxed md:col-span-2">
              <input type="checkbox" className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]" checked={meins.sichtbar} onChange={(e) => setMeins((m) => ({ ...m, sichtbar: e.target.checked }))} />
              <span>
                Profil für andere GründerX-Mitglieder sichtbar machen. Sichtbar sind nur die Angaben oben, keine E-Mail, kein Nachname. Du kannst das Profil jederzeit verstecken oder löschen. Mit der Veröffentlichung stimmst du einem respektvollen Umgang ohne Spam oder Werbung zu.
              </span>
            </label>
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Button onClick={speichern} disabled={meins.anzeigename.trim().length < 2 || meins.pitch.trim().length < 20 || !meins.ich_suche.length}>Profil speichern</Button>
              {meins.updated_at && <Button variant="outline" onClick={loeschen}>Profil löschen</Button>}
            </div>
          </div>
        </ToolSection>
      )}

      {tab === "anfragen" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ToolSection title="Eingang" icon={Inbox}>
            {eingang.length ? (
              <div className="space-y-3">
                {eingang.map((a) => {
                  const absender = name(a.von);
                  const ziel: ModerationsZiel = {
                    userId: a.von,
                    anzeigename: absender,
                    kontext: "anfrage",
                    inhaltAuszug: a.nachricht,
                  };
                  return (
                    <AnfrageKarte
                      key={a.id}
                      a={a}
                      wer={absender}
                      eingang
                      beantworten={beantworten}
                      onMelden={() => oeffneMelden(ziel)}
                      onBlockieren={() => setBlockZiel(ziel)}
                    />
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Noch keine Anfragen.</p>
            )}
          </ToolSection>
          <ToolSection title="Gesendet" icon={Send}>
            {ausgang.length ? (
              <div className="space-y-3">{ausgang.map((a) => <AnfrageKarte key={a.id} a={a} wer={name(a.an)} beantworten={beantworten} />)}</div>
            ) : (
              <p className="text-sm text-muted-foreground">Du hast noch niemanden angefragt.</p>
            )}
          </ToolSection>
        </div>
      )}

      {blockierteIds.length > 0 && tab !== "profil" && (
        <div className="mt-6">
          <ToolSection
            title={`Blockierte Mitglieder (${blockierteIds.length})`}
            description="Profile und Anfragen dieser Mitglieder sind für dich ausgeblendet."
            icon={CircleSlash}
          >
            <ul className="divide-y divide-border/70">
              {blockierteIds.map((uid) => {
                const label = name(uid);
                return (
                  <li key={uid} className="flex flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                    <span className="text-sm font-medium text-foreground">{label}</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => entblocken(uid, label)}
                      className="min-h-[44px] sm:min-h-9"
                    >
                      Blockierung aufheben
                    </Button>
                  </li>
                );
              })}
            </ul>
          </ToolSection>
        </div>
      )}

      {/* Melden-Dialog */}
      <Dialog open={!!meldeZiel} onOpenChange={(open) => { if (!open && !meldeLaedt) setMeldeZiel(null); }}>
        <DialogContent className="flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg flex-col gap-0 overflow-hidden rounded-2xl p-0">
          <form onSubmit={meldenAbsenden} className="flex min-h-0 flex-1 flex-col">
            <DialogHeader className="shrink-0 border-b border-border/70 px-5 pb-3.5 pt-5 pr-12 text-left">
              <DialogTitle className="flex items-center gap-2">
                <Flag className="h-4 w-4 text-destructive" aria-hidden="true" />
                {meldeZiel?.kontext === "anfrage" ? "Anfrage melden" : "Profil melden"}
              </DialogTitle>
              <DialogDescription>
                Deine Meldung zu <strong className="font-medium text-foreground">{meldeZiel?.anzeigename}</strong> geht direkt an unser Team. Wir prüfen gemeldete Inhalte innerhalb von 24 Stunden.
              </DialogDescription>
            </DialogHeader>

            <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
              <fieldset className="space-y-1.5">
                <legend className="mb-1 text-sm font-medium text-foreground">Grund der Meldung</legend>
                {MELDE_GRUENDE.map((opt) => {
                  const aktiv = meldeGrund === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                        aktiv ? "border-primary bg-secondary/60" : "border-border bg-card hover:border-foreground/25"
                      }`}
                    >
                      <input
                        type="radio"
                        name="mg-melde-grund"
                        value={opt.id}
                        checked={aktiv}
                        onChange={() => setMeldeGrund(opt.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
                      />
                      <span className="min-w-0">
                        <span className="block font-medium leading-snug text-foreground">{opt.label}</span>
                        <span className="block text-xs leading-snug text-muted-foreground">{opt.hinweis}</span>
                      </span>
                    </label>
                  );
                })}
              </fieldset>

              <Field label="Details (optional)" htmlFor="mg-melde-details" hint="Hilft uns bei der schnellen Prüfung.">
                <Textarea
                  id="mg-melde-details"
                  rows={2}
                  maxLength={1000}
                  value={meldeDetails}
                  onChange={(e) => setMeldeDetails(e.target.value)}
                  placeholder="Was ist vorgefallen?"
                />
              </Field>

              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border border-border bg-secondary/40 p-3 text-sm leading-snug">
                <input
                  type="checkbox"
                  checked={meldeUndBlockieren}
                  onChange={(e) => setMeldeUndBlockieren(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[hsl(var(--primary))]"
                />
                <span>
                  <strong className="font-medium text-foreground">{meldeZiel?.anzeigename} gleichzeitig blockieren</strong>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    Profil und Anfragen werden für dich sofort ausgeblendet.
                  </span>
                </span>
              </label>

              {meldeFehler && (
                <Callout tone="danger">
                  <span role="alert">{meldeFehler}</span>
                </Callout>
              )}
            </div>

            <DialogFooter className="shrink-0 gap-2 border-t border-border/70 bg-card px-5 py-3.5">
              <Button type="button" variant="outline" onClick={() => setMeldeZiel(null)} disabled={meldeLaedt} className="min-h-[44px] sm:min-h-10">
                Abbrechen
              </Button>
              <Button type="submit" variant="destructive" disabled={meldeLaedt} className="min-h-[44px] sm:min-h-10">
                {meldeLaedt && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Meldung senden
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Blockieren-Dialog */}
      <Dialog open={!!blockZiel} onOpenChange={(open) => { if (!open) setBlockZiel(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-2xl">
          <DialogHeader className="text-left">
            <DialogTitle className="flex items-center gap-2">
              <CircleSlash className="h-4 w-4 text-destructive" aria-hidden="true" />
              {blockZiel?.anzeigename} blockieren?
            </DialogTitle>
            <DialogDescription>
              Profil und Anfragen von <strong className="font-medium text-foreground">{blockZiel?.anzeigename}</strong> werden dir ab sofort nicht mehr angezeigt. Offene Anfragen dieses Mitglieds werden abgelehnt. Du kannst die Blockierung jederzeit wieder aufheben.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 pt-2 sm:flex-wrap">
            <Button type="button" variant="outline" onClick={() => setBlockZiel(null)} className="min-h-[44px] sm:min-h-10">
              Abbrechen
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => { if (blockZiel) oeffneMelden(blockZiel); }}
              className="min-h-[44px] sm:min-h-10"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              Melden &amp; blockieren
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => { if (blockZiel) void blockieren(blockZiel); }}
              className="min-h-[44px] sm:min-h-10"
            >
              Jetzt blockieren
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </CockpitShell>
  );
};

const STATUS_TON: Record<string, Tone> = { offen: "info", angenommen: "success", abgelehnt: "neutral" };

const AnfrageKarte = ({
  a,
  wer,
  eingang,
  beantworten,
  onMelden,
  onBlockieren,
}: {
  a: Anfrage;
  wer: string;
  eingang?: boolean;
  beantworten: (id: string, s: "angenommen" | "abgelehnt", antwort: string) => void;
  onMelden?: () => void;
  onBlockieren?: () => void;
}) => {
  const [antwort, setAntwort] = useState("");
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{eingang ? `von ${wer}` : `an ${wer}`}</span>
        <span className="flex items-center gap-2">
          {new Date(a.created_at).toLocaleDateString("de-DE")}
          <ToneBadge tone={STATUS_TON[a.status] ?? "neutral"}>{a.status}</ToneBadge>
        </span>
      </div>
      <p className="mt-2 leading-relaxed">{a.nachricht}</p>
      {a.antwort && (
        <p className="mt-3 rounded-lg border border-success/25 bg-success-soft p-3 text-sm">
          <strong className="font-semibold">Antwort:</strong> {a.antwort}
        </p>
      )}
      {eingang && a.status === "offen" && (
        <div className="mt-3 space-y-2">
          <Textarea rows={2} aria-label="Antwort" value={antwort} onChange={(e) => setAntwort(e.target.value)} placeholder="Antwort, bei Annahme z. B. deine E-Mail oder dein LinkedIn" className="text-sm" />
          <div className="flex gap-2">
            <Button size="sm" onClick={() => beantworten(a.id, "angenommen", antwort)}>Annehmen</Button>
            <Button size="sm" variant="outline" onClick={() => beantworten(a.id, "abgelehnt", antwort)}>Ablehnen</Button>
          </div>
        </div>
      )}
      {eingang && onMelden && onBlockieren && (
        <div className="mt-3 flex flex-wrap items-center justify-end gap-1 border-t border-border/60 pt-2">
          <button
            type="button"
            onClick={onMelden}
            aria-label={`Anfrage von ${wer} melden`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-8"
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            Melden
          </button>
          <button
            type="button"
            onClick={onBlockieren}
            aria-label={`${wer} blockieren`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-danger-soft hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-8"
          >
            <CircleSlash className="h-3.5 w-3.5" aria-hidden="true" />
            Blockieren
          </button>
        </div>
      )}
    </div>
  );
};

export default MitgruenderBoerse;
