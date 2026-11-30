import type { LandingFaq } from "@/components/landing/LandingPage";

/**
 * Eigene Fragen einzelner Tool-Seiten (/tools/:slug). Sie stehen vor den drei
 * allgemeinen Fragen und gehen so auch in das FAQPage-Markup.
 *
 * Zahlen nur aus dem Tool selbst: Die Spannen und das Rechenbeispiel beim
 * Verpackungslizenz-Rechner kommen aus MATERIAL_LABELS und der 75-€-Untergrenze
 * in src/pages/LucidWizard.tsx. Ändert sich die Tariftabelle dort, muss die
 * Antwort hier mit (Test src/test/toolFaq.test.ts rechnet das Beispiel nach).
 */
export const TOOL_FAQ: Record<string, LandingFaq[]> = {
  "lucid-wizard": [
    {
      q: "Was kostet eine Verpackungslizenz?",
      a: "Der Preis hängt von Material und Jahresmenge ab. Der Rechner schätzt je Kilogramm, etwa 0,18 bis 0,32 € für Karton und 1,05 bis 1,25 € für Kunststoff. 200 kg Karton und 50 kg Kunststoff ergeben rund 89 bis 127 € im Jahr. Bei Kleinstmengen setzt er 75 € an, einzelne Anbieter beginnen darunter. Verbindlich ist der Anbietertarif. Tarifstand: Mai 2026.",
    },
    {
      q: "Was ist der Unterschied zwischen LUCID-Registrierung und Verpackungslizenz?",
      a: "Die Registrierung im Verpackungsregister LUCID erledigst du selbst bei der Zentralen Stelle Verpackungsregister. Die Verpackungslizenz, im Gesetz Systembeteiligung genannt, schließt du zusätzlich mit einem dualen System ab und bezahlst sie nach Menge. Der Rechner schätzt die Lizenzkosten und vergleicht 9 duale Systeme. Die Registrierung nimmt er dir nicht ab.",
    },
  ],
};
