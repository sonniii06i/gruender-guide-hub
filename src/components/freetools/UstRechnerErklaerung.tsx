import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PublicSection } from "@/components/public/PublicBlocks";
import { KitTable } from "@/components/cockpit/kit";
import { UST_SAETZE, UST_STAND, formatCent, rechneUst, type UstSatzId } from "@/lib/ustRechnung";

/**
 * Erklärtext unter dem freien Rechner auf /tools/ust-rechner. Rechtsaussagen nur aus den Quellen unten,
 * live abgerufen am 25.12.2026. Tabellenwerte kommen aus src/lib/ustRechnung.ts, die Zahlen im Fließtext
 * prüft src/test/ust-rechner.test.tsx. Der Text zählt im lastmod-Hash der Seite mit (scripts/lastmod-routen.ts).
 */
const GII = "https://www.gesetze-im-internet.de";
const QUELLEN = [
  { label: "§ 12 UStG: Steuersätze 19 %, 7 % und 0 %", url: `${GII}/ustg_1980/__12.html` },
  { label: "Anlage 2 zum UStG: Waren mit 7 %", url: `${GII}/ustg_1980/anlage_2.html` },
  { label: "§ 14 UStG: Pflichtangaben auf der Rechnung", url: `${GII}/ustg_1980/__14.html` },
  { label: "§ 14c UStG: zu hoch oder zu Unrecht ausgewiesene Steuer", url: `${GII}/ustg_1980/__14c.html` },
  { label: "§ 19 UStG: Kleinunternehmer", url: `${GII}/ustg_1980/__19.html` },
  { label: "§ 3c UStG: Fernverkauf in andere EU-Länder", url: `${GII}/ustg_1980/__3c.html` },
  { label: "§ 32 UStDV: Rechnung mit mehreren Steuersätzen", url: `${GII}/ustdv_1980/__32.html` },
  {
    label: "Umsatzsteuer-Anwendungserlass, Fassung vom 13.11.2026, Abschnitte 10.1, 14.5 und 15.4 (BMF, PDF)",
    url: "https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/Umsatzsteuer-Anwendungserlass-aktuell.pdf?__blob=publicationFile",
  },
  { label: "EU-Kommission: VAT rules and rates, Sätze je Land", url: "https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm" },
];

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-medium text-accent-blue underline-offset-2 hover:underline">
    {children}
  </Link>
);

const NETTO_BEISPIELE = [1000, 5000, 10000, 50000, 100000];
const LAENDER: UstSatzId[] = ["de19", "fr20", "it22", "es21"];
const text = "space-y-3 text-[15px] leading-relaxed text-foreground/85";

export default function UstRechnerErklaerung() {
  return (
    <div className="mt-12 space-y-12">
      <PublicSection title="Umsatzsteuer berechnen: die Formel">
        <div className={text}>
          <p>
            Von netto zu brutto rechnest du den Nettobetrag mal 1,19, beim ermäßigten Satz mal 1,07. Von brutto zu netto teilst du durch
            1,19 oder 1,07. Aus 100 € netto werden so 119 € brutto, und in 100 € brutto stecken 15,97 € Umsatzsteuer.
          </p>
          <p>
            Die Steuer allein bekommst du aus dem Bruttobetrag mit Brutto × 19 ÷ 119, beim ermäßigten Satz mit Brutto × 7 ÷ 107. So
            steht es auch im Umsatzsteuer-Anwendungserlass. Dessen Beispiel: Ein Beleg über 149,95 € mit 19 % enthält 23,94 € Steuer,
            es bleiben 126,01 € netto.
          </p>
          <p>
            Mehrwertsteuer und Umsatzsteuer meinen dabei dasselbe. Im Gesetz steht Umsatzsteuer, im Alltag und auf vielen Kassenbons
            Mehrwertsteuer.
          </p>
        </div>
        <KitTable caption="Nettobeträge mit 19 und 7 Prozent Umsatzsteuer" className="mt-5 [&_td]:whitespace-nowrap">
          <thead>
            <tr>
              <th scope="col">Netto</th>
              <th scope="col">Steuer 19 %</th>
              <th scope="col">Brutto 19 %</th>
              <th scope="col">Steuer 7 %</th>
              <th scope="col">Brutto 7 %</th>
            </tr>
          </thead>
          <tbody>
            {NETTO_BEISPIELE.map((c) => {
              const voll = rechneUst(c, "de19", "netto");
              const erm = rechneUst(c, "de7", "netto");
              return (
                <tr key={c}>
                  <td>{formatCent(c)}</td>
                  <td>{formatCent(voll.steuer)}</td>
                  <td>{formatCent(voll.brutto)}</td>
                  <td>{formatCent(erm.steuer)}</td>
                  <td>{formatCent(erm.brutto)}</td>
                </tr>
              );
            })}
          </tbody>
        </KitTable>
      </PublicSection>

      <PublicSection title="Wann 19 % und wann 7 %?">
        <div className={text}>
          <p>
            19 % sind der Normalfall. 7 % gelten nur für das, was § 12 Abs. 2 UStG und die Anlage 2 aufzählen. Findest du deine Ware oder
            Leistung dort nicht, rechnest du mit 19 %.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>7 % für viele Lebensmittel:</strong> zum Beispiel Milch, Eier, Backwaren, Kaffee und Tee als Ware. Trinkwasser in
              Flaschen für Verbraucher ist ausdrücklich ausgenommen.
            </li>
            <li>
              <strong>7 % für Bücher und Zeitungen,</strong> gedruckt und als E-Book. Ausgenommen sind Titel, die im Wesentlichen aus
              Werbung, Video oder hörbarer Musik bestehen.
            </li>
            <li>
              <strong>7 % für Speisen im Restaurant und beim Catering,</strong> Getränke bleiben bei 19 %. Bei einem Pauschalpreis für
              beides beanstandet das Finanzamt es nicht, wenn du 30 % davon den Getränken zuordnest.
            </li>
            <li>
              <strong>7 % für kurzfristige Übernachtungen.</strong> Leistungen, die nicht direkt zur Vermietung gehören, fallen nicht
              darunter.
            </li>
            <li>
              <strong>7 % für eingeräumte Urheberrechte.</strong> Ob dein Auftrag darunter fällt, hängt vom Vertrag ab. Lass das vor der
              ersten Rechnung prüfen.
            </li>
          </ul>
          <p>
            Daneben gibt es 0 % für bestimmte Photovoltaikanlagen samt Speicher und Installation (§ 12 Abs. 3 UStG). Dafür brauchst du
            keinen Rechner: Netto und brutto sind gleich.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Beispiel: Rechnung mit zwei Steuersätzen">
        <div className={text}>
          <p>
            Du lieferst ein Catering: Speisen für 200 € netto und Getränke für 50 € netto. Auf die Speisen kommen 7 %, also 14,00 €. Auf die
            Getränke kommen 19 %, also 9,50 €. Die Rechnung lautet über 250,00 € netto plus 23,50 € Umsatzsteuer, zusammen 273,50 € brutto.
          </p>
          <p>
            Zum Nachrechnen legst du oben zwei Positionen an. Auf der Rechnung trennst du das Entgelt nach Steuersätzen und nennst Satz und
            Steuerbetrag (§ 14 Abs. 4 UStG). Rechnet deine Software die Steuer automatisch aus, darf der Steuerbetrag in einer Summe stehen,
            wenn bei jedem Posten der Satz steht (§ 32 UStDV). Den Beleg selbst schreibst du mit dem{" "}
            <A to="/tools/rechnungs-generator">Rechnungs-Generator</A>.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Warum manchmal ein Cent fehlt">
        <div className={text}>
          <p>
            Die Steuer wird auf den Cent genau berechnet: bis zur Ziffer 4 abrunden, ab 5 aufrunden. Bei mehreren Positionen kommt es darauf
            an, wann du rundest. Drei Artikel zu je 3,33 € netto ergeben einzeln gerundet dreimal 0,63 €, also 1,89 € Steuer. Auf die Summe
            von 9,99 € gerechnet sind es 1,90 €.
          </p>
          <p>
            Der Rechner fasst die Positionen je Steuersatz zusammen und rundet dann einmal. Weicht die Rundung je Position ab, zeigt er dir
            die Differenz an. Bleib in deinen Rechnungen bei einem Weg, dann passen Shop, Rechnung und Buchhaltung zusammen.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Verkauf nach Frankreich, Italien und Spanien">
        <div className={text}>
          <p>
            Verkaufst du aus Deutschland an Privatkunden in anderen EU-Ländern, rechnest du zunächst mit deutscher Umsatzsteuer. Das gilt,
            solange diese Verkäufe zusammen höchstens 10.000 € im Jahr ausmachen, im Vorjahr und im laufenden Jahr (§ 3c Abs. 4 UStG). Die
            Grenze gilt für alle EU-Länder gemeinsam. Darüber zählt der Satz des Ziellandes, und bei gleichem Endpreis bleibt dir netto
            etwas anderes übrig:
          </p>
        </div>
        <KitTable caption="Netto aus 100 Euro brutto je Land" className="mt-5 [&_td]:whitespace-nowrap">
          <thead>
            <tr>
              <th scope="col">Land</th>
              <th scope="col">Normalsatz</th>
              <th scope="col">Steuer in 100 € brutto</th>
              <th scope="col">Netto</th>
            </tr>
          </thead>
          <tbody>
            {LAENDER.map((id) => {
              const s = UST_SAETZE.find((x) => x.id === id)!;
              const r = rechneUst(10000, id, "brutto");
              return (
                <tr key={id}>
                  <td>{s.land}</td>
                  <td>{s.prozent} %</td>
                  <td>{formatCent(r.steuer)}</td>
                  <td>{formatCent(r.netto)}</td>
                </tr>
              );
            })}
          </tbody>
        </KitTable>
        <div className={`mt-5 ${text}`}>
          <p>
            Die Länder haben eigene ermäßigte Sätze mit eigenen Listen. Die stehen nicht im Rechner. Prüf deine Ware bei der
            Steuerverwaltung des Landes. Wie du die Steuer gesammelt über Deutschland meldest, steht im{" "}
            <A to="/ratgeber/oss-anmeldung">Ratgeber zur OSS-Anmeldung</A>. Liegt deine Ware in einem Lager im Ausland, gelten andere Regeln.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Typische Fehler">
        <ul className={`list-disc pl-5 ${text}`}>
          <li>
            <strong>19 % vom Bruttobetrag abziehen.</strong> Aus 119 € werden so 96,39 € statt 100 €. Richtig ist teilen durch 1,19.
          </li>
          <li>
            <strong>Als Kleinunternehmer Umsatzsteuer ausweisen.</strong> Deine Umsätze sind nach § 19 UStG steuerfrei. Weist du trotzdem
            Steuer aus, schuldest du sie in der Regel dem Finanzamt (§ 14c Abs. 2 UStG). Ob du unter den Grenzen liegst, zeigt der{" "}
            <A to="/kleinunternehmer-rechner">Kleinunternehmer-Rechner</A>.
          </li>
          <li>
            <strong>19 % statt 7 % berechnen.</strong> Weist du zu viel Steuer aus, schuldest du in der Regel auch den Mehrbetrag, bis du die Rechnung
            berichtigst (§ 14c Abs. 1 UStG).
          </li>
          <li>
            <strong>Die Umsatzsteuer als eigenes Geld verplanen.</strong> Du führst sie ans Finanzamt ab, abzüglich der Vorsteuer aus deinen
            Einkäufen. Wie das geht, steht bei der <A to="/tools/ust-voranmeldung">Umsatzsteuer-Voranmeldung</A>. Mehr Zeit dafür gibt dir die{" "}
            <A to="/dauerfristverlaengerung">Dauerfristverlängerung</A>.
          </li>
          <li>
            <strong>EU-Firmenkunden wie Privatkunden behandeln.</strong> Hier gelten eigene Regeln, und du brauchst eine{" "}
            <A to="/ust-id-beantragen">USt-IdNr.</A>
          </li>
        </ul>
      </PublicSection>

      <PublicSection title="Und die schwierigeren Fälle?">
        <p className={text}>
          Netto und brutto rechnest du hier kostenlos. Kleinunternehmer, Reverse Charge nach § 13b UStG und Verkäufe an Privatkunden im
          EU-Ausland (OSS) gehören zum vollständigen Umsatzsteuer-Rechner im GründerX-Abo.{" "}
          <Link to="/preise" data-quelle="tool:ust-rechner" className="font-medium text-accent-blue hover:underline">
            Preise und Umfang ansehen
          </Link>
          .
        </p>
      </PublicSection>

      <PublicSection title={`Quellen (Stand ${UST_STAND})`}>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {QUELLEN.map((q) => (
            <li key={q.url}>
              <a href={q.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue hover:underline">
                {q.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">
          Keine Rechts- oder Steuerberatung – im Einzelfall Steuerberater oder Anwalt fragen.
        </p>
      </PublicSection>
    </div>
  );
}
