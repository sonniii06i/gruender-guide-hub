import { Link, Navigate, useParams } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { GEWERBE_BUNDESRECHT, GEWERBE_LAENDER, GEWERBE_STAND, gewerbeLand, type GewerbeLand } from "@/data/gewerbeLaender";
import { gewerbeLandTitel } from "@/lib/seoTitel";

/** /gewerbe-anmelden/<land> – je Bundesland nur amtlich Belegtes (AEO-Konzept 08.12.2026). */

function quellenFuer(l: GewerbeLand): Quelle[] {
  const q: Quelle[] = [{ titel: l.info.titel, url: l.info.url, von: l.info.von }];
  if (l.normUrl) q.push({ titel: l.norm, url: l.normUrl, von: l.land });
  if (l.beispiel) q.push({ titel: `Gewerbe anmelden – ${l.beispiel.von}`, url: l.beispiel.url, von: l.beispiel.von });
  if (l.online.url && !q.some((x) => x.url === l.online.url)) q.push({ titel: `Online-Anmeldung – ${l.online.von ?? l.land}`, url: l.online.url, von: l.online.von ?? l.land });
  return [...q, ...GEWERBE_BUNDESRECHT];
}

function faqFuer(l: GewerbeLand): FaqEintrag[] {
  return [
    { q: `Was kostet die Gewerbeanmeldung in ${l.land}?`, a: `${l.gebuehr} Rechtsgrundlage: ${l.norm}.` },
    {
      q: `Kann ich das Gewerbe in ${l.land} online anmelden?`,
      a: l.online.art === "landesweit" ? `Ja. ${l.online.text}` : `Das hängt von deiner Gemeinde ab. ${l.online.text}`,
    },
    { q: `Wer ist in ${l.land} zuständig?`, a: l.zustaendig },
    {
      q: "Bis wann muss ich das Gewerbe anmelden?",
      a: "Gleichzeitig mit dem Beginn der Tätigkeit (§ 14 Abs. 1 GewO). Wer die Anzeige nicht oder zu spät erstattet, handelt ordnungswidrig; die Geldbuße kann bis zu 1.000 € betragen (§ 146 GewO). Die Behörde bestätigt den Empfang innerhalb von drei Tagen (§ 15 Abs. 1 GewO).",
    },
  ];
}

export default function GewerbeAnmeldenLand() {
  const { land: slug = "" } = useParams();
  const l = gewerbeLand(slug);
  if (!l) return <Navigate to="/gewerbe-anmelden" replace />;
  const andere = GEWERBE_LAENDER.filter((x) => x.slug !== l.slug);

  return (
    <KonzeptSeite
      pfad={`/gewerbe-anmelden/${l.slug}`}
      seoTitel={gewerbeLandTitel(l.land)}
      beschreibung={`Gewerbeanmeldung ${l.land}: Gebühr ${l.gebuehrKurz}, ${l.online.art === "landesweit" ? "landesweit online möglich" : "online je nach Gemeinde"}, Zuständigkeit und Rechtsgrundlage. Amtlich belegt, Stand ${GEWERBE_STAND.text}.`}
      h1={`Gewerbe anmelden in ${l.land}`}
      antwort={
        <p>
          In {l.land} meldest du dein Gewerbe bei der Gewerbebehörde am Betriebssitz an, gleichzeitig mit dem Start.{" "}
          {l.gebuehrSatz ?? `Die Gebühr beträgt ${l.gebuehrKurz}, Grundlage ist ${l.norm.split(",")[0]}.`}{" "}
          {l.online.art === "landesweit"
            ? "Online geht das landesweit über ein Portal des Landes."
            : "Ob du online anmelden kannst, hängt von deiner Gemeinde ab."}
        </p>
      }
      stand={GEWERBE_STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Gewerbe anmelden", to: "/gewerbe-anmelden" }, { label: l.land }]}
      faq={faqFuer(l)}
      quellen={quellenFuer(l)}
      hinweis="Gebühren und Online-Dienste ändern sich; maßgeblich ist die Auskunft deiner Gemeinde. GründerX ist eine Software zur Orientierung und keine Rechtsberatung."
      cluster={[
        { label: "Gewerbe anmelden: alle Bundesländer", to: "/gewerbe-anmelden", text: "Gebühren und Online-Wege im Vergleich" },
        { label: "Gewerbeanmeldung-Wizard", to: "/tools/gewerbeanmeldung-wizard", text: "Füllt das amtliche Formular GewA1 mit deinen Daten" },
        { label: "Brauche ich ein Gewerbe?", to: "/tools/gewerbe-check", text: "Hobby, Freiberuf oder Gewerbe" },
        { label: "Gewerbe anmelden unter 18", to: "/u18-gruenden/gewerbe-anmelden", text: "Eltern, Familiengericht, Ablauf" },
        { label: "Gewerbe abmelden", to: "/gewerbe-abmelden", text: "Kostenloser Generator für die Abmeldung" },
        { label: "Kleingewerbe anmelden", to: "/ratgeber/kleingewerbe-anmelden", text: "Ablauf, Unterlagen und Fristen im Ratgeber" },
        { label: "Einzelunternehmen gründen", to: "/ratgeber/einzelunternehmen-gruenden-gewerbe-freiberufler", text: "Schritt für Schritt bis zur ersten Rechnung" },
      ]}
    >
      <section>
        <h2>Das Wichtigste für {l.land}</h2>
        <div className="mt-4">
          <Tabelle
            titel={`Gewerbeanmeldung ${l.land}, Stand ${GEWERBE_STAND.text}`}
            kopf={["Frage", "Antwort laut amtlicher Quelle"]}
            zeilen={[
              ["Gebühr", l.gebuehr],
              ["Rechtsgrundlage", l.norm],
              ["Online", l.online.text],
              ["Zuständig", l.zustaendig],
              ["Frist", "Gleichzeitig mit dem Beginn (§ 14 Abs. 1 GewO)"],
            ]}
          />
        </div>
        {l.online.url ? (
          <p className="mt-3">
            Zum Online-Weg:{" "}
            <a href={l.online.url} target="_blank" rel="noopener noreferrer" className="text-accent-blue hover:underline">
              {l.online.von ?? l.land}
            </a>
          </p>
        ) : null}
      </section>

      <section>
        <h2>So läuft die Anmeldung</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>Tätigkeit klären: Gewerbe oder freier Beruf, braucht es eine Erlaubnis oder einen Eintrag in die Handwerksrolle?</li>
          <li>Formular GewA1 ausfüllen, online im Portal oder als Formular der Gemeinde. Ausweis bereithalten, bei Vertretung eine Vollmacht.</li>
          <li>Gebühr zahlen; die Behörde bestätigt den Empfang innerhalb von drei Tagen (§ 15 Abs. 1 GewO).</li>
          <li>Die Gewerbebehörde informiert unter anderem Finanzamt, Kammer und Berufsgenossenschaft.</li>
        </ol>
      </section>

      {l.besonderheiten.length ? (
        <section>
          <h2>Besonderheiten in {l.land}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
            {l.besonderheiten.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {l.luecke ? (
        <section>
          <h2>Was wir nicht amtlich belegen konnten</h2>
          <p className="mt-3">{l.luecke}</p>
        </section>
      ) : null}

      <section>
        <h2>Andere Bundesländer</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {andere.map((x) => (
            <li key={x.slug}>
              <Link to={`/gewerbe-anmelden/${x.slug}`} className="text-accent-blue hover:underline">
                {x.land}
              </Link>
              <span className="text-sm text-muted-foreground"> · {x.gebuehrKurz}</span>
            </li>
          ))}
        </ul>
      </section>
    </KonzeptSeite>
  );
}
