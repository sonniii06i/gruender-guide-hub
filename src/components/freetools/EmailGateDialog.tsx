import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Mail, Unlock } from "@/components/icons/gx";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EMAIL_PATTERN, rememberToolUnlocked, saveToolLead, trackToolLead } from "@/lib/freetools/leads";
import { Checkbox } from "@/components/ui/checkbox";
import { EINWILLIGUNG_TEXT, TIPPS_AKTIV, TIPPS_TOOLS, tippsAnfordern } from "@/lib/freetools/tipps";
import { OPTIN_TEXT, newsletterAnmelden } from "@/components/NewsletterOptin";

interface EmailGateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Nach dem Speichern der Adresse: Ergebnis freischalten. */
  onUnlocked: () => void;
  /** z. B. „WEEE-Check-Ergebnis" — erscheint in Titel und Bestätigung. */
  resultName: string;
  /** Tool-Slug, landet als Herkunft `gx-tool:<slug>` am Lead. */
  slug: string;
  /** Hinweis auf die eine kostenlose Nutzung im Dialogtext (Checks und Generatoren). */
  singleUse?: boolean;
  /** Optionale Zeile unter dem Dialogtext (z. B. Rabatt-Hinweis des Rechtsform-Tests). Ohne Angabe bleibt der Dialog unverändert. */
  hinweis?: ReactNode;
}

// Tor vor dem Ergebnis der kostenlosen Tools: Ergebnis gegen E-Mail-Adresse.
//
// Schwester von EmailGateDialog.tsx in AnwaltX. Es entsteht KEIN Konto —
// das entsteht bei GründerX erst mit dem Abo (pay-first). Früher stand hier
// ein Registrierungsdialog (AccountGateDialog, supabase.auth.signUp): ein
// zweiter Weg zu einem Konto ohne Zahlung, den /auth bewusst nicht mehr hat.
//
// Die Adresse allein ist keine Werbeeinwilligung. Tipps per Mail gibt es nur
// über das freiwillige, nicht vorangekreuzte Häkchen und danach per
// Double-Opt-in (tipps-anfordern → Bestätigungsmail → tipps-bestaetigen).
export function EmailGateDialog({
  open,
  onOpenChange,
  onUnlocked,
  resultName,
  slug,
  singleUse = false,
  hinweis,
}: EmailGateDialogProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [tipps, setTipps] = useState(false);
  // Zweites, eigenes Häkchen (27.10.2026): Steuerfristen & Neuigkeiten (HQ-Liste, Double-Opt-in), nicht vorausgewählt.
  const [newsletter, setNewsletter] = useState(false);
  const tippsMoeglich = TIPPS_AKTIV && TIPPS_TOOLS.has(slug);

  const handleUnlock = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (loading) return;
    const clean = email.trim();
    if (!EMAIL_PATTERN.test(clean)) {
      toast.error("Bitte eine gültige E-Mail-Adresse angeben.");
      return;
    }
    setLoading(true);
    // Freigeschaltet wird in jedem Fall, auch wenn das Speichern scheitert.
    await saveToolLead({ email: clean, slug });
    const tippsAngefordert = tippsMoeglich && tipps ? await tippsAnfordern(clean, slug) : false;
    const newsletterAngefordert = newsletter ? await newsletterAnmelden(clean, `tool-ergebnis:${slug}`) : false;
    setLoading(false);
    rememberToolUnlocked(slug);
    trackToolLead(slug);
    toast.success(`Dein ${resultName} ist freigeschaltet.`, tippsAngefordert || newsletterAngefordert
      ? { description: "Bitte bestätige die Anmeldung über den Link in der Mail, die wir dir gerade geschickt haben." }
      : undefined);
    onUnlocked();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Unlock className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-xl">{resultName} kostenlos freischalten</DialogTitle>
          <DialogDescription className="text-center">
            {singleUse
              ? "Dein Ergebnis ist fertig. Gib deine E-Mail-Adresse an und sieh es dir sofort an – kein Konto, keine Zahlung. Das ist deine eine kostenlose Nutzung dieses Tools."
              : "Dein Ergebnis ist fertig. Gib deine E-Mail-Adresse an und lade es sofort herunter – kein Konto, keine Zahlung."}
          </DialogDescription>
        </DialogHeader>

        {hinweis && (
          <div data-testid="gate-hinweis" className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
            {hinweis}
          </div>
        )}

        <form onSubmit={handleUnlock} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="gate-email">E-Mail-Adresse</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="gate-email"
                type="email"
                required
                autoComplete="email"
                placeholder="du@beispiel.de"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          {tippsMoeglich && (
            <div className="flex items-start gap-2.5">
              <Checkbox
                id="gate-tipps"
                checked={tipps}
                onCheckedChange={(v) => setTipps(v === true)}
                className="mt-0.5"
              />
              <Label htmlFor="gate-tipps" className="text-sm font-normal leading-snug text-muted-foreground">
                {EINWILLIGUNG_TEXT} <span className="text-xs">(freiwillig, Bestätigung per Mail)</span>
              </Label>
            </div>
          )}

          <div className="flex items-start gap-2.5">
            <Checkbox
              id="gate-newsletter"
              checked={newsletter}
              onCheckedChange={(v) => setNewsletter(v === true)}
              className="mt-0.5"
            />
            <Label htmlFor="gate-newsletter" className="text-sm font-normal leading-snug text-muted-foreground">
              {OPTIN_TEXT} <span className="text-xs">(freiwillig, Bestätigung per Mail)</span>
            </Label>
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                <Unlock className="mr-2 h-4 w-4" />
                Ergebnis kostenlos freischalten
              </>
            )}
          </Button>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Wir speichern deine Adresse zusammen mit dem genutzten Tool, um die kostenlose Nutzung
            nachzuhalten, und löschen sie nach 12 Monaten. Werbung senden wir dir nur, wenn du ein
            Häkchen setzt und per Mail bestätigst. Mehr in der{" "}
            <a href={tippsMoeglich ? "/datenschutz#tipps" : newsletter ? "/datenschutz#newsletter" : "/datenschutz#kostenlose-tools"} target="_blank" className="text-primary hover:underline">
              Datenschutzerklärung
            </a>
            .
          </p>

          <p className="text-center text-xs text-muted-foreground">
            Schon GründerX-Kunde?{" "}
            <Link to="/auth?mode=signin" className="text-primary hover:underline">
              Anmelden
            </Link>{" "}
            – mit Abo ist jedes Tool unbegrenzt frei.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
