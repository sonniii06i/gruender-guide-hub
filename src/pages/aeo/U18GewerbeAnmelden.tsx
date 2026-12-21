import { Link } from "react-router-dom";
import { KonzeptSeite, Tabelle } from "@/components/public/KonzeptSeite";
import type { FaqEintrag, Quelle } from "@/components/public/FaqH3";

/**
 * /u18-gruenden/gewerbe-anmelden (AEO-Konzept 08.12.2026, Betreiber-Freigabe „für diese Seiten“).
 * Vertiefung zu /u18-gruenden (Zielgruppen-Seite bleibt Hub). Jede Rechtsaussage steht am Gesetzestext
 * (gesetze-im-internet.de, am 08.12.2026 gelesen) oder an einer amtlichen Leistungsbeschreibung.
 * Bewusst KEINE Gerichtsgebühr als Betrag: nicht amtlich für den Fall belegt.
 */
const STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };

const QUELLEN: Quelle[] = [
  { titel: "§ 2 BGB – Eintritt der Volljährigkeit", url: "https://www.gesetze-im-internet.de/bgb/__2.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 106 BGB – Beschränkte Geschäftsfähigkeit Minderjähriger", url: "https://www.gesetze-im-internet.de/bgb/__106.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 107 BGB – Einwilligung des gesetzlichen Vertreters", url: "https://www.gesetze-im-internet.de/bgb/__107.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 112 BGB – Selbständiger Betrieb eines Erwerbsgeschäfts", url: "https://www.gesetze-im-internet.de/bgb/__112.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 1645 BGB – Neues Erwerbsgeschäft (Anzeige beim Familiengericht)", url: "https://www.gesetze-im-internet.de/bgb/__1645.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 1852 BGB – Genehmigung für handels- und gesellschaftsrechtliche Rechtsgeschäfte", url: "https://www.gesetze-im-internet.de/bgb/__1852.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 1643 BGB – Genehmigungspflichtige Rechtsgeschäfte der Eltern", url: "https://www.gesetze-im-internet.de/bgb/__1643.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 14 GewO – Anzeigepflicht", url: "https://www.gesetze-im-internet.de/gewo/__14.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 15 GewO – Empfangsbescheinigung", url: "https://www.gesetze-im-internet.de/gewo/__15.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 146 GewO – Bußgeldvorschriften", url: "https://www.gesetze-im-internet.de/gewo/__146.html", von: "Bundesministerium der Justiz" },
  { titel: "Gewerbe anmelden – Hamburg Service", url: "https://www.hamburg.de/service/info/11258072/n0/", von: "Freie und Hansestadt Hamburg" },
  { titel: "Gewerbeanzeige; Gewerbeanmeldung – BayernPortal", url: "https://www.bayernportal.de/dokumente/leistung/5777574439", von: "Freistaat Bayern" },
  { titel: "Gewerbe-Anmeldung – Gewerbeamt München (FAQ Minderjährige)", url: "https://stadt.muenchen.de/service/info/gewerbeamt/10164604/", von: "Landeshauptstadt München" },
  { titel: "Gewerbe online anmelden – Wirtschafts-Service-Portal.NRW", url: "https://service.wirtschaft.nrw/unternehmensgruendung/gewerbe-anmelden-online/", von: "Land Nordrhein-Westfalen" },
];

const FAQ: FaqEintrag[] = [
  {
    q: "Ab wie vielen Jahren kann man ein Gewerbe anmelden?",
    a: "Ein festes Mindestalter nennt das Gesetz nicht. Ab 7 Jahren ist man beschränkt geschäftsfähig (§ 106 BGB), mit 18 volljährig (§ 2 BGB). Dazwischen braucht ein eigenes Gewerbe die Ermächtigung der Eltern und die Genehmigung des Familiengerichts nach § 112 BGB.",
  },
  {
    q: "Reicht die Unterschrift der Eltern?",
    a: "Für ein selbständiges Erwerbsgeschäft nach § 112 BGB nicht: Die Ermächtigung der Eltern wird erst mit der Genehmigung des Familiengerichts wirksam. Das Gewerbeamt München schreibt auf seiner Seite, bei nebenberuflicher Tätigkeit genüge die Einverständniserklärung der Erziehungsberechtigten; Hamburg, das BayernPortal und das Portal des Landes NRW nennen dagegen beides. Frag vorher bei deinem Gewerbeamt nach, welche Unterlagen es verlangt.",
  },
  {
    q: "Wo stellen die Eltern den Antrag?",
    a: "Beim Familiengericht, das ist eine Abteilung des Amtsgerichts. Hamburg nennt dafür das zuständige Amtsgericht (Abteilung für Familiensachen). Welches Amtsgericht das ist, sagt dir das Gewerbeamt oder das Amtsgericht selbst.",
  },
  {
    q: "Was darf ich nach der Genehmigung allein?",
    a: "Alle Rechtsgeschäfte, die dein Geschäftsbetrieb mit sich bringt, zum Beispiel Ware einkaufen, Rechnungen schreiben oder einen Hosting-Vertrag abschließen (§ 112 Abs. 1 BGB). Ausgenommen sind Geschäfte, für die auch deine Eltern eine Genehmigung des Familiengerichts bräuchten, etwa ein Gesellschaftsvertrag für eine GbR oder GmbH (§ 1852 BGB).",
  },
  {
    q: "Was passiert, wenn ich ohne Anmeldung verkaufe?",
    a: "Wer ein Gewerbe beginnt, muss es gleichzeitig anzeigen (§ 14 GewO). Eine fehlende oder verspätete Anzeige ist eine Ordnungswidrigkeit, die mit bis zu 1.000 € Geldbuße belegt werden kann (§ 146 GewO). Ohne Genehmigung nach § 112 BGB brauchst du außerdem für jeden Vertrag, der dir nicht nur einen rechtlichen Vorteil bringt, die Einwilligung deiner Eltern (§ 107 BGB).",
  },
];

export default function U18GewerbeAnmelden() {
  return (
    <KonzeptSeite
      pfad="/u18-gruenden/gewerbe-anmelden"
      seoTitel="Gewerbe anmelden unter 18: Alter, Eltern, Familiengericht"
      beschreibung="Ab welchem Alter? Ein festes Mindestalter gibt es nicht. Mit 16 oder 17 brauchst du die Ermächtigung der Eltern und die Genehmigung des Familiengerichts."
      h1="Gewerbe anmelden unter 18: So geht es mit Eltern und Familiengericht"
      antwort={
        <p>
          Ein festes Mindestalter gibt es nicht. Unter 18 kannst du ein Gewerbe anmelden, wenn deine Eltern dich zum selbständigen Betrieb ermächtigen und das
          Familiengericht diese Ermächtigung genehmigt (§ 112 BGB). Mit dem Beschluss gehst du zum Gewerbeamt und meldest das
          Gewerbe wie jeder andere an (§ 14 GewO). Danach darfst du alle Geschäfte, die dein Betrieb mit sich bringt, allein
          abschließen.
        </p>
      }
      stand={STAND}
      veroeffentlicht="2026-12-08"
      crumbs={[{ label: "Start", to: "/" }, { label: "Unter 18 gründen", to: "/u18-gruenden" }, { label: "Gewerbe anmelden" }]}
      faq={FAQ}
      quellen={QUELLEN}
      hinweis="GründerX ist eine Software zur Orientierung und keine Rechtsberatung. Was dein Gewerbeamt und dein Familiengericht im Einzelfall verlangen, entscheiden diese Stellen."
      cluster={[
        { label: "Unter 18 gründen: der Überblick", to: "/u18-gruenden", text: "Was ohne Amt geht und wann die Eltern dazukommen" },
        { label: "Brauche ich überhaupt ein Gewerbe?", to: "/tools/gewerbe-check", text: "Hobby, Freiberuf oder Gewerbe" },
        { label: "Gewerbeanmeldung-Wizard", to: "/tools/gewerbeanmeldung-wizard", text: "Füllt das amtliche Formular GewA1 mit deinen Daten" },
        { label: "Einzelunternehmen gründen", to: "/ratgeber/einzelunternehmen-gruenden-gewerbe-freiberufler", text: "Schritt für Schritt bis zur ersten Rechnung" },
        { label: "Gewerbe anmelden nach Bundesland", to: "/gewerbe-anmelden", text: "Online-Portal, Gebühr und Zuständigkeit je Land" },
        { label: "Gewerbe abmelden", to: "/gewerbe-abmelden", text: "Kostenloser Generator für die Abmeldung" },
      ]}
    >
      <section>
        <h2>Ab welchem Alter kann man ein Gewerbe anmelden?</h2>
        <p className="mt-3">
          Allein ab 18, denn dann bist du volljährig (§ 2 BGB). Mit 16 oder 17 geht es auch, aber nur mit Ermächtigung der Eltern
          und Genehmigung des Familiengerichts. Der Grund: Zwischen 7 und 18 bist du beschränkt geschäftsfähig (§ 106 BGB): Für jeden
          Vertrag, der dir nicht nur einen rechtlichen Vorteil bringt, brauchst du die Einwilligung deiner Eltern (§ 107 BGB).
          Ein Gewerbe besteht aus genau solchen Verträgen, vom Wareneinkauf bis zum Kundenauftrag. Damit du nicht für jeden
          einzelnen deine Eltern fragen musst, gibt es § 112 BGB: Die Eltern ermächtigen dich zum selbständigen Betrieb, das
          Familiengericht genehmigt das, und für den Betrieb bist du dann voll geschäftsfähig.
        </p>
      </section>

      <section>
        <h2>Ablauf in vier Schritten</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>
            <strong className="text-foreground">Geschäftsidee aufschreiben.</strong> Was du verkaufst, wo, ab wann und mit welchem
            Geld. Damit zeigst du deinen Eltern und dem Gericht, was genau du vorhast.
          </li>
          <li>
            <strong className="text-foreground">Eltern ermächtigen dich.</strong> Deine Eltern als gesetzliche Vertreter erklären,
            dass du das Geschäft selbständig betreiben darfst.
          </li>
          <li>
            <strong className="text-foreground">Familiengericht genehmigt.</strong> Antrag beim Amtsgericht, Abteilung für
            Familiensachen. Ohne diese Genehmigung ist die Ermächtigung nicht wirksam (§ 112 Abs. 1 BGB).
          </li>
          <li>
            <strong className="text-foreground">Gewerbe anmelden.</strong> Beim Gewerbeamt deiner Gemeinde, gleichzeitig mit dem
            Start (§ 14 GewO). Das Amt bestätigt den Empfang innerhalb von drei Tagen (§ 15 GewO) und gibt die Anmeldung unter
            anderem an das Finanzamt weiter.
          </li>
        </ol>
      </section>

      <section>
        <h2>Welche Unterlagen das Gewerbeamt verlangt</h2>
        <p className="mt-3">
          Wir haben die amtlichen Leistungsbeschreibungen von Hamburg, Bayern, München und NRW gelesen. Drei von vier nennen
          Ermächtigung und Genehmigung als Pflicht; München lässt bei nebenberuflicher Tätigkeit die Einverständniserklärung
          der Erziehungsberechtigten genügen.
        </p>
        <div className="mt-4">
          <Tabelle
            titel="Was Gewerbeämter bei Minderjährigen verlangen, laut amtlicher Seite"
            kopf={["Stelle", "Verlangt laut eigener Seite"]}
            zeilen={[
              ["Hamburg", "Ermächtigung durch die gesetzlichen Vertreter und Genehmigung durch das Amtsgericht (Familiensachen), vor der Anmeldung"],
              ["Bayern (BayernPortal)", "Ermächtigung der gesetzlichen Vertreter sowie Genehmigung des Familiengerichts"],
              ["München (Gewerbeamt)", "Nebenberuflich: Einverständniserklärung der Erziehungsberechtigten. Hauptberuflich: Genehmigung des Familiengerichts"],
              ["Nordrhein-Westfalen (Wirtschafts-Service-Portal)", "Zustimmung der Eltern bzw. des gesetzlichen Vertreters und Zustimmung des Familiengerichts"],
            ]}
          />
        </div>
        <p className="mt-3">
          Dazu kommen die Unterlagen, die jeder braucht: Ausweis, bei Bevollmächtigung eine Vollmacht. Welche Seite für dein
          Bundesland gilt, steht in unserer{" "}
          <Link to="/gewerbe-anmelden" className="text-accent-blue hover:underline">
            Übersicht Gewerbe anmelden nach Bundesland
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>Was die Genehmigung nicht abdeckt</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Gesellschaftsverträge: Willst du mit anderen eine GbR oder GmbH gründen, braucht der Vertrag eine eigene Genehmigung
            des Familiengerichts (§ 1852 Nr. 2 BGB, über § 1643 BGB auch für Eltern).
          </li>
          <li>
            Geschäfte außerhalb des Betriebs: Ein privates Handy kaufen deckt § 112 nicht ab, dafür gilt weiter § 107 BGB.
          </li>
          <li>
            Ein Erwerbsgeschäft, das deine Eltern in deinem Namen beginnen, ist etwas anderes: Das zeigen sie nur beim
            Familiengericht an (§ 1645 BGB).
          </li>
          <li>
            Die Eltern können die Ermächtigung zurücknehmen, aber auch nur mit Genehmigung des Familiengerichts (§ 112 Abs. 2
            BGB).
          </li>
        </ul>
      </section>

      <section>
        <h2>Wenn du nur eine Website oder App baust</h2>
        <p className="mt-3">
          Lernen, bauen und testen geht ohne Amt. Die Anmeldepflicht beginnt erst, wenn du dauerhaft und mit Gewinnabsicht
          verkaufst. Ob du schon so weit bist, klärt der{" "}
          <Link to="/tools/gewerbe-check" className="text-accent-blue hover:underline">
            Gewerbe-Check
          </Link>{" "}
          in wenigen Fragen.
        </p>
      </section>
    </KonzeptSeite>
  );
}
