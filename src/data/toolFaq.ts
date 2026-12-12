import type { LandingFaq } from "@/components/landing/LandingPage";

/**
 * Eigene Fragen einzelner Tool-Seiten (/tools/:slug). Sie stehen vor den drei
 * allgemeinen Fragen und gehen so auch in das FAQPage-Markup.
 *
 * Zahlen nur aus dem Tool selbst: Die Spannen und das Rechenbeispiel beim
 * Verpackungslizenz-Rechner kommen aus MATERIAL_LABELS und der 39-€-Untergrenze
 * in src/pages/LucidWizard.tsx. Ändert sich die Tariftabelle dort, muss die
 * Antwort hier mit (Test src/test/toolFaq.test.ts rechnet das Beispiel nach).
 *
 * Aussagen mit Paragraf oder Frist nur aus einer live abgerufenen Primärquelle;
 * Quelle und Abrufdatum stehen als Kommentar über dem Eintrag.
 */
export const TOOL_FAQ: Record<string, LandingFaq[]> = {
  "lucid-wizard": [
    {
      q: "Was kostet eine Verpackungslizenz?",
      a: "Der Preis hängt von Material und Jahresmenge ab. Der Rechner schätzt je Kilogramm, etwa 0,18 bis 0,32 € für Karton und 1,05 bis 1,25 € für Kunststoff. 200 kg Karton und 50 kg Kunststoff ergeben rund 89 bis 127 € im Jahr. Bei Kleinstmengen setzt er 39 € an, den Einstiegspreis von Lizenzero. Verbindlich ist der Anbietertarif. Tarifstand: Mai 2026.",
    },
    {
      q: "Was ist der Unterschied zwischen LUCID-Registrierung und Verpackungslizenz?",
      a: "Die Registrierung im Verpackungsregister LUCID erledigst du selbst bei der Zentralen Stelle Verpackungsregister. Die Verpackungslizenz, im Gesetz Systembeteiligung genannt, schließt du zusätzlich mit einem dualen System ab und bezahlst sie nach Menge. Der Rechner schätzt die Lizenzkosten und vergleicht die 10 dualen Systeme aus der Übersicht der Zentralen Stelle. Die Registrierung nimmt er dir nicht ab.",
    },
  ],
  // Quellen (abgerufen 07.12.2026): stiftung ear „WEEE-Registrierung beantragen"
  // (stiftung-ear.de/anleitungen/weee-registrierung-beantragen/: ear-Portal, je Marke und Geräteart,
  // Verfahrensdauer in der Regel 2 bis 4 Wochen, Nummer „WEEE-Reg.-Nr. DE", Verzeichnis), § 6 Abs. 1 und 3
  // und § 8 Abs. 1 und 5 ElektroG (gesetze-im-internet.de/elektrog_2015). Keine Zahl ohne diese Quellen ändern.
  // Seit 12.12.2026 hat /tools/weee-check einen Textteil (data/toolTiefe.ts); dessen Fragen ersetzen diese hier
  // auf der Seite. Inhalt beider Listen ist abgeglichen (Beantragen, Nummer finden, andere EU-Länder).
  "weee-check": [
    {
      q: "Wie beantrage ich eine WEEE-Nummer?",
      a: "Die WEEE-Nummer beantragst du bei der stiftung ear: Benutzerkonto im ear-Portal anlegen, dann den Registrierungsantrag je Marke und Geräteart stellen. Die Registrierung muss stehen, bevor du das Gerät in Deutschland in Verkehr bringst (§ 6 ElektroG). Für vollständige Anträge nennt die stiftung ear in der Regel 2 bis 4 Wochen. Stand: 07.12.2026.",
    },
    {
      q: "Wo finde ich die WEEE-Nummer eines Herstellers?",
      a: "Im öffentlichen Verzeichnis der stiftung ear, das dieser Check live abfragt. Die Nummer trägt das Kürzel „WEEE-Reg.-Nr. DE“ und steht im Registrierungsbescheid des Herstellers. Hersteller müssen sie beim Anbieten der Geräte und auf Rechnungen angeben (§ 6 Abs. 3 ElektroG). Fehlt sie im Angebot, such die Marke hier.",
    },
    {
      q: "Gilt eine WEEE-Nummer aus einem anderen EU-Land auch in Deutschland?",
      a: "Nein. Für Deutschland zählt die Registrierung bei der stiftung ear. Hersteller ohne Niederlassung in Deutschland müssen dafür einen Bevollmächtigten beauftragen (§ 8 Abs. 1 ElektroG). Umgekehrt gilt dasselbe: Wer aus Deutschland im Fernabsatz direkt an Endnutzer in einem anderen EU-Staat liefert, muss dort vorher eine niedergelassene Person bevollmächtigen (§ 8 Abs. 5 ElektroG).",
    },
  ],
};
