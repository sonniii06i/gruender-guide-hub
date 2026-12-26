import { Link } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";
import { GEWERBE_BUNDESRECHT, GEWERBE_LAENDER, GEWERBE_STAND } from "@/data/gewerbeLaender";
import { SITE } from "@/config/entitaet";

/** /gewerbe-anmelden – Hub der 16 Länderseiten (AEO-Konzept 08.12.2026). */

const ONLINE_LANDESWEIT = GEWERBE_LAENDER.filter((l) => l.online.art === "landesweit").map((l) => l.land);

const QUELLEN: Quelle[] = [
  ...GEWERBE_BUNDESRECHT,
  ...GEWERBE_LAENDER.filter((l) => l.normUrl).map((l) => ({ titel: `${l.land}: ${l.norm}`, url: l.normUrl!, von: l.land })),
];

const FAQ: FaqEintrag[] = [
  {
    q: "Was kostet eine Gewerbeanmeldung?",
    a: "Je nach Bundesland zwischen festen Beträgen wie 25 € (Thüringen), 26 € (NRW), 30 € (Schleswig-Holstein) oder 40 € (Rheinland-Pfalz) und Rahmengebühren wie 25 bis 100 € (Bayern) oder 22 bis 112 € (Sachsen). In Baden-Württemberg legt jede Gemeinde den Betrag fest, in Niedersachsen zählt der Zeitaufwand.",
  },
  {
    q: "In welchen Ländern kann ich landesweit online anmelden?",
    a: `Laut den amtlichen Seiten landesweit in ${ONLINE_LANDESWEIT.join(", ")}. In den übrigen Ländern hängt es von der Gemeinde ab.`,
  },
  {
    q: "Wann muss ich das Gewerbe anmelden?",
    a: "Gleichzeitig mit dem Beginn (§ 14 Abs. 1 GewO). Eine fehlende oder verspätete Anzeige kann eine Geldbuße bis 1.000 € kosten (§ 146 GewO).",
  },
  {
    q: "Muss ich bei einem Umzug in ein anderes Bundesland abmelden?",
    a: "Nach § 14 Abs. 1 GewO in der aktuellen Fassung meldest du die Aufgabe bei einer Verlegung nur bei der Behörde am neuen Ort; die gibt die Daten an die bisherige Behörde weiter. Einzelne Landesseiten nennen noch die alte Abmeldung am bisherigen Ort.",
  },
];

export default function GewerbeAnmeldenUebersicht() {
  return (
    <KonzeptSeite
      pfad="/gewerbe-anmelden"
      seoTitel="Gewerbe anmelden: Kosten und Online-Weg je Bundesland"
      beschreibung="Gewerbeanmeldung in allen 16 Bundesländern: Gebühr mit Rechtsgrundlage, landesweit online oder je Gemeinde, Zuständigkeit. Amtlich belegt am 8.12.2026."
      h1="Gewerbe anmelden: Kosten und Online-Weg in allen 16 Bundesländern"
      antwort={
        <p>
          Ein Gewerbe meldest du gleichzeitig mit dem Start bei der Gewerbebehörde deiner Gemeinde an (§ 14 GewO). Die Gebühr
          legt jedes Land selbst fest: von 25 € in Thüringen über 26 € in NRW bis zu Rahmengebühren wie 22 bis 112 € in Sachsen.
          Landesweit online geht es laut amtlichen Seiten in {ONLINE_LANDESWEIT.length} Ländern, sonst je nach Gemeinde.
        </p>
      }
      stand={GEWERBE_STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Gewerbe anmelden" }]}
      faq={FAQ}
      quellen={QUELLEN}
      hinweis="Gebühren und Online-Dienste ändern sich; maßgeblich ist die Auskunft deiner Gemeinde. GründerX ist eine Software zur Orientierung und keine Rechtsberatung."
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Gewerbe anmelden nach Bundesland",
          numberOfItems: GEWERBE_LAENDER.length,
          itemListElement: GEWERBE_LAENDER.map((l, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Gewerbe anmelden in ${l.land}`,
            url: `${SITE}/gewerbe-anmelden/${l.slug}`,
          })),
        },
      ]}
      cluster={[
        { label: "Gewerbeanmeldung-Wizard", to: "/tools/gewerbeanmeldung-wizard", text: "Füllt das amtliche Formular GewA1 mit deinen Daten" },
        { label: "Brauche ich ein Gewerbe?", to: "/tools/gewerbe-check", text: "Hobby, Freiberuf oder Gewerbe" },
        { label: "Gewerbe anmelden unter 18", to: "/u18-gruenden/gewerbe-anmelden", text: "Eltern, Familiengericht, Ablauf" },
        { label: "Gewerbe abmelden", to: "/gewerbe-abmelden", text: "Kostenloser Generator für die Abmeldung" },
        { label: "Nebengewerbe neben dem Job", to: "/nebengewerbe", text: "Arbeitgeber, Krankenkasse, ELSTER" },
        { label: "Kleingewerbe anmelden", to: "/ratgeber/kleingewerbe-anmelden", text: "Ablauf, Unterlagen und Fristen im Ratgeber" },
        { label: "Gründungspaket fürs Kleingewerbe", to: "/gruendungspaket", text: "Checklisten und Rechnungsvorlagen als Dateien, einmalig" },
        { label: "Einzelunternehmen gründen", to: "/ratgeber/einzelunternehmen-gruenden-gewerbe-freiberufler", text: "Schritt für Schritt bis zur ersten Rechnung" },
      ]}
    >
      <section>
        <h2>Gebühr und Online-Weg je Bundesland</h2>
        <div className="mt-4">
          <Tabelle
            titel={`Gewerbeanmeldung je Bundesland, Stand ${GEWERBE_STAND.text}`}
            kopf={["Bundesland", "Gebühr", "Online"]}
            zeilen={GEWERBE_LAENDER.map((l) => [
              <Link key={l.slug} to={`/gewerbe-anmelden/${l.slug}`} className="text-accent-blue hover:underline">
                {l.land}
              </Link>,
              l.gebuehrKurz,
              l.online.art === "landesweit" ? "landesweit" : "je Gemeinde",
            ])}
          />
        </div>
        <p className="mt-3 text-sm">
          Gebühren aus der jeweiligen Landesvorschrift bzw. der amtlichen Leistungsseite; Details und Lücken stehen auf der Seite
          des Landes.
        </p>
      </section>

      <section>
        <h2>Was überall gleich ist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Anmelden gleichzeitig mit dem Beginn der Tätigkeit (§ 14 Abs. 1 GewO).</li>
          <li>Die Behörde bestätigt den Empfang innerhalb von drei Tagen (§ 15 Abs. 1 GewO).</li>
          <li>Fehlende oder verspätete Anzeige: Geldbuße bis 1.000 € möglich (§ 146 GewO).</li>
          <li>
            Ob deine Tätigkeit überhaupt ein Gewerbe ist oder ein freier Beruf, klärt der{" "}
            <Link to="/tools/gewerbe-check" className="text-accent-blue hover:underline">
              Gewerbe-Check
            </Link>
            .
          </li>
          <li>
            Unter 18 brauchst du zusätzlich Eltern und Familiengericht (§ 112 BGB), siehe{" "}
            <Link to="/u18-gruenden/gewerbe-anmelden" className="text-accent-blue hover:underline">
              Gewerbe anmelden unter 18
            </Link>
            .
          </li>
        </ul>
      </section>
    </KonzeptSeite>
  );
}
