// Schutz gegen Browser-Übersetzung (Chrome/Google Translate, Edge, Safari).
//
// Übersetzen ersetzt Textknoten durch <font>-Elemente. React hält aber weiter
// Verweise auf die alten Textknoten. Ändert sich danach ein Geschwisterelement
// (z. B. Schloss-Symbol → Lade-Kreisel beim Klick auf „7 Tage für 1,00 € starten“),
// ruft React insertBefore/removeChild mit einem Knoten auf, der nicht mehr im
// Elternknoten hängt. Der Browser wirft NotFoundError, React hängt den ganzen
// Baum aus und die Fehlerseite erscheint.
//
// Belegt am 02.12.2026: Ein Besucher mit französischer Übersetzung hat sich
// registriert und zweimal die Kasse gestartet; nach jedem Klick lud die Seite
// komplett neu (Auth, Onboarding 2×, Checkout 2×), zwei Stripe-Sessions liefen
// ungenutzt ab. Funnel-Lauf 04.12.2026.
//
// Abhilfe wie in facebook/react#11538 beschrieben: Hängt der Knoten nicht mehr
// am Elternknoten, wird nicht geworfen. Ohne Übersetzung ändert sich nichts,
// weil die Bedingung dann nie zutrifft.

const MARKE = "__gxUebersetzungSchutz";

/** Wird höchstens einmal je Seitenaufruf gerufen, wenn der Schutz eingegriffen hat. */
export type SchutzMelder = (art: "insertBefore" | "removeChild") => void;

export function installiereUebersetzungSchutz(melden?: SchutzMelder): void {
  if (typeof Node !== "function" || !Node.prototype) return;
  const proto = Node.prototype as Node & Record<string, unknown>;
  if (proto[MARKE]) return;
  proto[MARKE] = true;

  let gemeldet = false;
  const einmal = (art: "insertBefore" | "removeChild") => {
    if (gemeldet || !melden) return;
    gemeldet = true;
    try {
      melden(art);
    } catch {
      /* Messung darf nie eskalieren */
    }
  };

  const originalRemove = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(this: Node, kind: T): T {
    if (kind && kind.parentNode !== this) {
      // Übersetzung hat den Knoten schon ersetzt; es gibt nichts mehr zu entfernen.
      einmal("removeChild");
      return kind;
    }
    return originalRemove.call(this, kind) as T;
  };

  const originalInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(this: Node, neu: T, bezug: Node | null): T {
    if (bezug && bezug.parentNode !== this) {
      // Bezugsknoten ist weg: ans Ende hängen, statt den ganzen Baum zu verlieren.
      einmal("insertBefore");
      return originalInsert.call(this, neu, null) as T;
    }
    return originalInsert.call(this, neu, bezug) as T;
  };
}

/** true, wenn die Seite gerade vom Browser übersetzt angezeigt wird (Chrome/Google setzt diese Klassen an <html>). */
export function seiteIstUebersetzt(): boolean {
  if (typeof document === "undefined") return false;
  const html = document.documentElement;
  return html.classList.contains("translated-ltr") || html.classList.contains("translated-rtl");
}
