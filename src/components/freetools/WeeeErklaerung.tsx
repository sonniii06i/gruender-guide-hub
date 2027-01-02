import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PublicSection } from "@/components/public/PublicBlocks";
import { KitTable } from "@/components/cockpit/kit";
import { formatCent } from "@/lib/ustRechnung";
import { WEEE_STAND, weeeKosten } from "@/lib/weeeGebuehren";

/**
 * Erklärtext unter dem WEEE-Check auf /tools/weee-check (Suchanfragen „weee registrierung“, „ear register“).
 * Aussagen nur aus den Quellen unten, live abgerufen am 28.12.2026, Gebühren am 02.01.2027. Beträge rechnet src/lib/weeeGebuehren.ts,
 * geprüft in src/test/weee-check.test.tsx. Der Text zählt im lastmod-Hash mit (scripts/lastmod-routen.ts).
 */
const GII = "https://www.gesetze-im-internet.de";
const QUELLEN = [
  { label: "stiftung ear: WEEE-Registrierung beantragen", url: "https://www.stiftung-ear.de/anleitungen/weee-registrierung-beantragen/" },
  { label: "stiftung ear: Kosten und Gebühren", url: "https://www.stiftung-ear.de/anleitungen/kosten-und-gebuehren/" },
  { label: "stiftung ear: Verzeichnisse", url: "https://www.stiftung-ear.de/verzeichnisse/" },
  { label: "ElektroGBattDGGebV: Gebührenverordnung, zuletzt geändert am 02.12.2026", url: `${GII}/elektroggebv/BJNR177600015.html` },
  { label: "§ 2 ElektroG: Kategorien und Ausnahmen", url: `${GII}/elektrog_2015/__2.html` },
  { label: "§ 3 ElektroG: wer als Hersteller gilt", url: `${GII}/elektrog_2015/__3.html` },
  { label: "§ 6 ElektroG: Registrierung und Verkaufsverbot", url: `${GII}/elektrog_2015/__6.html` },
  { label: "§ 7 ElektroG: Garantie", url: `${GII}/elektrog_2015/__7.html` },
  { label: "§ 9 ElektroG: Kennzeichnung", url: `${GII}/elektrog_2015/__9.html` },
  { label: "§ 27 ElektroG: Mengenmeldungen", url: `${GII}/elektrog_2015/__27.html` },
  { label: "§ 45 ElektroG: Bußgelder", url: `${GII}/elektrog_2015/__45.html` },
];

const A = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="font-medium text-accent-blue underline-offset-2 hover:underline">
    {children}
  </Link>
);

const FAELLE = [
  { name: "B2C, 1 Geräteart", k: weeeKosten(1, "b2c") },
  { name: "B2C, 5 Gerätearten", k: weeeKosten(5, "b2c") },
  { name: "B2B, 1 Geräteart", k: weeeKosten(1, "b2b") },
];
const text = "space-y-3 text-[15px] leading-relaxed text-foreground/85";

export default function WeeeErklaerung() {
  return (
    <div className="mt-12 space-y-12">
      <PublicSection title="Wo finde ich die WEEE-Registrierungsnummer?">
        <div className={text}>
          <p>
            Die WEEE-Nummer steht im öffentlichen Verzeichnis der stiftung ear, oft kurz EAR-Register genannt. Gib oben im Check die Marke
            ein, dann siehst du Nummer, Hersteller, Geräteart und Status. Sie beginnt mit „WEEE-Reg.-Nr. DE“. Hersteller müssen sie beim
            Anbieten und auf ihren Rechnungen nennen (§ 6 Abs. 3 ElektroG).
          </p>
          <p>
            Vergleiche beim Prüfen drei Dinge: die Marke auf dem Gerät, die Geräteart und den Status. Eine Registrierung gilt je Marke und
            Geräteart. Ist ein Hersteller mit Lampen eingetragen, sagt das über seine Kopfhörer nichts aus. Steht die Marke gar nicht im
            Verzeichnis, frag den Lieferanten vor dem Einkauf nach der Nummer.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Wer braucht eine WEEE-Registrierung?">
        <div className={text}>
          <p>
            Registrieren muss sich der Hersteller, und zwar bevor das Gerät in Deutschland auf den Markt kommt. Das Gesetz versteht darunter
            mehr als die Fabrik. Auch als Händler giltst du als Hersteller, wenn du (§ 3 Nr. 9 ElektroG):
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Geräte unter deiner eigenen Marke anbietest, auch wenn sie jemand anderes baut,</li>
            <li>Geräte aus einem anderen EU-Land oder einem Drittland als Erster in Deutschland anbietest,</li>
            <li>aus dem Ausland direkt an Kunden in Deutschland verkaufst,</li>
            <li>vorsätzlich oder fahrlässig neue Geräte von Herstellern anbietest, die nicht oder nicht ordnungsgemäß registriert sind.</li>
          </ul>
          <p>
            Der letzte Punkt trifft Reseller. Kaufst du Markenware bei einem deutschen Großhändler und ist der Hersteller richtig
            registriert, brauchst du in der Regel keine eigene Nummer. Prüfen solltest du es trotzdem, am besten vor der Bestellung.
          </p>
          <p>
            Das ElektroG gilt für sämtliche Elektro- und Elektronikgeräte, vom Kühlgerät über Monitor und Lampe bis zum Kleingerät. Die
            Ausnahmen stehen in § 2 Abs. 2.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Wie registriere ich mich bei der stiftung ear?">
        <div className={text}>
          <p>
            Du legst im ear-Portal einen Benutzeraccount an und stellst dort den Registrierungsantrag. Bei vollständigen Anträgen nennt die
            stiftung ear in der Regel 2 bis 4 Wochen. Der Account allein ist noch keine Registrierung.
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <strong>Account anlegen,</strong> im ear-Portal oder über „Mein Unternehmenskonto“, und die E-Mail-Adresse binnen 7 Tagen
              bestätigen.
            </li>
            <li>
              <strong>Firmendaten ergänzen:</strong> vertretungsberechtigte Person und Zahlungsdaten.
            </li>
            <li>
              <strong>Marke eintragen.</strong> Sie muss nicht beim DPMA eingetragen sein. „No name“ akzeptiert die stiftung ear nicht.
            </li>
            <li>
              <strong>Geräteart wählen.</strong> Für jede Kombination aus Marke und Geräteart brauchst du eine eigene Registrierung.
            </li>
            <li>
              <strong>Garantie nachweisen,</strong> wenn Privatleute das Gerät nutzen können. Bei reinen B2B-Geräten machst du das glaubhaft
              und legst ein Rücknahmekonzept vor.
            </li>
            <li>
              <strong>Antrag gebührenpflichtig abschicken.</strong> Der Bescheid mit deiner WEEE-Nummer kommt per E-Mail.
            </li>
          </ol>
          <p>
            Unterlagen, Kennzeichnung und spätere Meldungen gehst du im{" "}
            <A to="/guides/weee-registrierung">Guide zur WEEE-Registrierung</A> Schritt für Schritt durch.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Was kostet die WEEE-Registrierung?">
        <div className={text}>
          <p>
            Mit einer Marke und einer Geräteart für Privatkunden zahlst du im ersten vollen Jahr{" "}
            {formatCent(FAELLE[0].k.erstesJahr)} netto an die stiftung ear, das sind {formatCent(FAELLE[0].k.erstesJahrBrutto)} mit 19 %
            Umsatzsteuer. Darin stecken 8,60 € für die Registrierung, viermal 32,80 € Quartalsgebühr und 2,70 € für die Prüfung des
            Garantiebetrags.
          </p>
        </div>
        <KitTable caption="Gebühren der stiftung ear für eine Marke" className="mt-5 [&_td]:whitespace-nowrap">
          <thead>
            <tr>
              <th scope="col">Fall (1 Marke)</th>
              <th scope="col">Einmalig netto</th>
              <th scope="col">Pro Jahr netto</th>
              <th scope="col">1. Jahr netto</th>
              <th scope="col">1. Jahr brutto</th>
            </tr>
          </thead>
          <tbody>
            {FAELLE.map(({ name, k }) => (
              <tr key={name}>
                <td>{name}</td>
                <td>{formatCent(k.einmalig)}</td>
                <td>{formatCent(k.jaehrlich)}</td>
                <td>{formatCent(k.erstesJahr)}</td>
                <td>{formatCent(k.erstesJahrBrutto)}</td>
              </tr>
            ))}
          </tbody>
        </KitTable>
        <div className={`mt-5 ${text}`}>
          <p>
            Gerechnet ist mit vier Quartalen und bei B2C mit einer kollektiven Garantie. Was das Garantiesystem und die Entsorgung kosten,
            hängt von Menge und Anbieter ab und kommt obendrauf. Prüft die stiftung ear stattdessen eine individuelle Garantie, kostet das
            150,90 € netto.
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Was kommt nach der Registrierung?">
        <ul className={`list-disc pl-5 ${text}`}>
          <li>
            <strong>Mengen melden:</strong> bei Geräten mit Garantiepflicht monatlich bis zum 15. des Folgemonats, dazu die Jahresmeldung bis
            zum 30. April (§ 27 ElektroG). Auch ein Monat ohne Verkäufe wird gemeldet.
          </li>
          <li>
            <strong>Garantie erneuern:</strong> Der Nachweis gilt je Kalenderjahr (§ 7 ElektroG).
          </li>
          <li>
            <strong>Geräte kennzeichnen:</strong> mit Angaben zum Hersteller und dem Symbol der durchgestrichenen Mülltonne (§ 9 ElektroG).
          </li>
          <li>
            <strong>Nummer angeben:</strong> in jedem Angebot und auf jeder Rechnung.
          </li>
        </ul>
      </PublicSection>

      <PublicSection title="Was passiert ohne WEEE-Nummer?">
        <div className={text}>
          <p>
            Ohne Registrierung darf das Gerät nicht verkauft werden. Marktplätze dürfen das Angebot nicht ermöglichen, und
            Fulfilment-Dienstleister dürfen die Ware nicht lagern oder verschicken (§ 6 Abs. 2 ElektroG). Das Bußgeld kann bis zu 100.000 €
            betragen (§ 45 ElektroG).
          </p>
        </div>
      </PublicSection>

      <PublicSection title="Verpackung, CE und Batterien gehören dazu">
        <div className={text}>
          <p>
            Die WEEE-Nummer deckt nur das Gerät ab. Für Versandkarton und Produktverpackung brauchst du die Anmeldung im{" "}
            <A to="/ratgeber/lucid-verpackungsregister-anmelden">Verpackungsregister LUCID</A>. Die Konformitätserklärung für eigene Geräte
            bereitest du mit dem <A to="/tools/ce-rohs">CE- und RoHS-Tool</A> vor. Steckt ein Akku oder eine Batterie im Gerät, gibt es dafür
            eine eigene Herstellerregistrierung nach dem Batterierecht-Durchführungsgesetz (§ 5 BattDG).
          </p>
        </div>
      </PublicSection>

      <PublicSection title={`Quellen (Stand ${WEEE_STAND})`}>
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
