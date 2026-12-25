import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

// 27.10.2026: Abgelaufene oder schon benutzte Auth-Links (Bestätigung, Passwort-Reset,
// Magic Link) leiten Supabase mit #error_code=… zurück. Bisher landete man ohne
// Hinweis auf der Startseite/Anmeldung. Diese Leiste erklärt es und bietet einen neuen Link an.
// Funnel 25.12.2026: Wer den Bestätigungslink zweimal öffnet (erst in der Mail-App, dann im Browser),
// ist längst bestätigt. Die Leiste riet trotzdem zu einem neuen Link, den Supabase bestätigten Konten nicht
// schickt. Deshalb steht bei otp_expired jetzt die Anmeldung vorn und der neue Link dahinter.
const TEXTE: Record<string, string> = {
  otp_expired: "Dieser Link ist abgelaufen oder wurde schon benutzt.",
  access_denied: "Dieser Link ist ungültig oder abgelaufen.",
};

export function AuthLinkFehler() {
  const [fehler, setFehler] = useState<string | null>(null);
  const [benutzt, setBenutzt] = useState(false);
  const [neu, setNeu] = useState(false);
  const [mail, setMail] = useState("");
  const [status, setStatus] = useState<"" | "sende" | "ok" | "fehler">("");

  useEffect(() => {
    const roh = (window.location.hash || "").replace(/^#/, "") || window.location.search.replace(/^\?/, "");
    const p = new URLSearchParams(roh);
    const code = p.get("error_code") || (p.get("error") ? "access_denied" : "");
    if (!code) return;
    // Der Code kommt aus der URL: nur eigene Schlüssel, sonst träfe „constructor“ das Objekt-Erbe.
    setFehler(Object.prototype.hasOwnProperty.call(TEXTE, code) ? TEXTE[code] : TEXTE.access_denied);
    // Passwort-Links tragen denselben Code, dort hilft „schon bestätigt“ nicht.
    setBenutzt(code === "otp_expired" && !window.location.pathname.startsWith("/reset-password"));
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  if (!fehler) return null;

  const neuSenden = async () => {
    const adresse = mail.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(adresse)) { setStatus("fehler"); return; }
    setStatus("sende");
    const { error } = await supabase.auth.resend({
      type: "signup", email: adresse, options: { emailRedirectTo: `${window.location.origin}/onboarding` },
    });
    setStatus(error ? "fehler" : "ok");
  };

  return (
    <div role="alert" data-testid="auth-link-fehler" className="fixed inset-x-0 top-0 z-[100] flex justify-center p-3">
      <div className="w-full max-w-lg rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950 shadow-lg">
        <p className="font-semibold">{fehler}</p>
        {benutzt && (
          <>
            <p className="mt-1">Hast du ihn vorhin schon einmal geöffnet? Dann ist deine E-Mail-Adresse bestätigt und du kannst dich direkt anmelden.</p>
            <Link to="/auth?mode=signin" data-cta="auth-link:anmelden" onClick={() => setFehler(null)}
              className="mt-3 flex min-h-11 items-center justify-center rounded-md bg-amber-900 px-4 py-2 font-semibold text-white">
              Jetzt anmelden
            </Link>
          </>
        )}
        {benutzt && !neu ? (
          <button type="button" data-cta="auth-link:neu" className="mt-1 inline-flex min-h-11 items-center underline" onClick={() => setNeu(true)}>
            Noch nicht bestätigt? Neuen Link holen
          </button>
        ) : (
          <p className="mt-2">Bestätigungslinks gelten 24 Stunden und nur einmal. Hol dir einfach einen neuen:</p>
        )}
        {benutzt && !neu ? null : status === "ok" ? (
          <p className="mt-3 font-medium">Wenn es zu dieser Adresse ein unbestätigtes Konto gibt, ist ein neuer Link unterwegs. Schau auch im Spam-Ordner nach.</p>
        ) : (
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input type="email" value={mail} onChange={(e) => setMail(e.target.value)} placeholder="deine@mail.de"
              className="min-w-0 flex-1 rounded-md border border-amber-300 bg-white px-3 py-2" aria-label="E-Mail-Adresse" />
            <button type="button" onClick={neuSenden} disabled={status === "sende"}
              className="rounded-md bg-amber-900 px-4 py-2 font-semibold text-white disabled:opacity-60">
              {status === "sende" ? "Sende …" : "Bestätigungslink neu senden"}
            </button>
          </div>
        )}
        {status === "fehler" && <p className="mt-2 text-red-700">Das hat nicht geklappt. Bitte prüfe die Adresse und versuch es in einer Minute erneut.</p>}
        <p className="mt-2">Passwort-Link abgelaufen? <Link className="underline" to="/auth?mode=signin" onClick={() => setFehler(null)}>Hier neu anfordern</Link>. · <button type="button" className="underline" onClick={() => setFehler(null)}>Schließen</button></p>
        <p className="mt-1 text-xs text-amber-800">GründerX</p>
      </div>
    </div>
  );
}
