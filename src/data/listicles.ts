/**
 * Indexierbare Listicles für SEO, AI-Suche und schnelle Orientierung (/listicles & /listicles/:slug).
 * Geschrieben in der GründerX Marken-Stimme (Stand 20.11.2026) + Human Writing, Fakten am 07.12.2026 an Primärquellen geprüft:
 * kurz, scannbar, ein Gedanke je Punkt, Stand-Datum, keine erfundenen Zahlen oder Garantien.
 */

export interface ListiclePunkt {
  nummer: number;
  titel: string;
  kurz: string;
  detail: string;
  praxisTipp: string;
  risikoHinweis?: string;
  /** Weiterführende eigene Seite zum Punkt (Themen-Cluster): ein Satz, ein Link, nur öffentliche Ziele. */
  verweis?: { text: string; to: string; label: string };
}

export interface ListicleTabelle {
  titel: string;
  lead: string;
  kopf: string[];
  zeilen: string[][];
  fuss: string;
}

export interface Listicle {
  slug: string;
  kategorie: "US-Setup" | "Gründung" | "Unter 18" | "Nebengewerbe" | "Website & App";
  lesezeit: string;
  stand: string;
  standIso: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  titel: string;
  lead: string;
  zielgruppe: string;
  punkte: ListiclePunkt[];
  vergleichTabelle?: ListicleTabelle;
  voraussetzungenBox?: {
    titel: string;
    eintraege: { label: string; text: string }[];
  };
  naechsterSchritt: {
    titel: string;
    text: string;
    guideTo: string;
    guideLabel: string;
    quizTo: string;
    quizLabel: string;
  };
  quellen: { label: string; url: string }[];
}

export const LISTICLES: Listicle[] = [
  {
    slug: "amex-us-privat-vorteile",
    kategorie: "US-Setup",
    lesezeit: "4 Min.",
    stand: "Dezember 2026",
    standIso: "2026-12-07",
    seoTitle: "US-Amex privat aus Deutschland: 7 Vorteile & Voraussetzungen",
    seoDescription: "Private US-Amex aus Deutschland per Global Transfer: 4x Punkte in Restaurants, 325 $ Jahresgebühr, Transferkurse zu Hilton & Avios und was du an Adresse, eSIM & Bankkonto brauchst.",
    eyebrow: "US-Setup · Stand Dezember 2026",
    titel: "Private US-Amex aus Deutschland: 7 Gründe, warum sie sich lohnt",
    lead: "Eine private US-Amex beantragst du über den Global Transfer, den Amex heute Global Card Relationship nennt. Schon die US Amex Gold bringt deutlich stärkere Punkte-Raten und Transferkurse als deutsche Karten. Hier stehen die 7 wichtigsten Vorteile, die Kosten und die echten Voraussetzungen.",
    zielgruppe: "Reisende, Gründer und Selbstständige mit bestehender deutscher Amex",
    punkte: [
      {
        nummer: 1,
        titel: "Beantragung mit deiner deutschen Amex-Historie per Global Transfer",
        kurz: "Du brauchst keinen US-Credit-Score, wenn du bereits eine deutsche Amex hältst.",
        detail: "Beim Global Transfer (offiziell: Global Card Relationship) meldest du dich mit deinem bestehenden Amex-Konto an, damit Amex US deine Kontohistorie sehen kann. Amex schreibt dazu: „We may use your Account history to make a decision on your application.“ So startest du mit deiner ersten privaten US-Karte, ohne erst jahrelang US-Kreditpunkte aufzubauen. Dein Member-Since-Datum darfst du mitnehmen.",
        praxisTipp: "Amex nennt auf der Seite keine Mindestdauer für die deutsche Karte. In Erfahrungsberichten ist von rund drei Monaten sauber bezahlter Karte die Rede; früher solltest du nicht anfragen.",
        risikoHinweis: "Amex beschreibt den Dienst für Karteninhaber, die in ein anderes Land ziehen: Beantragt wird „using the address in the country you are moving to“. Jede Angabe im Antrag muss stimmen. Wohnst du nicht in den USA, kläre vorher, ob deine Adresse den Antragsbedingungen entspricht.",
      },
      {
        nummer: 2,
        titel: "Deutsche Punkte in die USA holen: laut Community bis zu zweimal im Jahr",
        kurz: "Gesammelte deutsche Membership-Rewards-Punkte sind im US-Konto oft mehr wert.",
        detail: "Einen Punktetransfer von Deutschland in die USA listet Amex auf seinen Seiten nicht. In der Community berichten Karteninhaber, dass der Amex-Support bis zu zweimal pro Jahr deutsche Membership-Rewards-Punkte auf das US-Punktekonto bucht. Durch die besseren US-Transferkurse landet dann mehr Gegenwert auf deinem US-Konto.",
        praxisTipp: "Lass dir den Transfer vom Support für dein Konto bestätigen, bevor du Punkte dafür einplanst. Sammle in Deutschland regulär weiter und bündele die Anfragen auf zwei feste Zeitpunkte im Jahr.",
      },
      {
        nummer: 3,
        titel: "4x Punkte auf Restaurantbesuche auch in Deutschland",
        kurz: "Jedes Essen im Restaurant bringt viermal so viele Punkte, ohne Fremdwährungsgebühr.",
        detail: "Die US Amex Gold vergibt 4x Membership-Rewards-Punkte „at restaurants worldwide“, auf bis zu 50.000 $ Umsatz im Kalenderjahr, und berechnet keine Fremdwährungsgebühr. Damit zählt auch der normale Restaurantbesuch in Deutschland. Zum Vergleich: Deutsche Amex-Karten sammeln 1 Punkt je Euro, mit dem Zusatzprogramm Turbo 50 % mehr.",
        praxisTipp: "Prüfe vor dem Zahlen kurz die Amex-Akzeptanz. Wird der Händler bei Amex als Restaurant geführt, zählt der Umsatz in der 4x-Kategorie.",
      },
      {
        nummer: 4,
        titel: "Bessere Transferkurse zu Avios und Hilton Honors",
        kurz: "In den USA tauschst du Punkte zu stärkeren Raten in Flüge und Hotels.",
        detail: "Auf der deutschen Amex-Seite stehen 5 Membership-Rewards-Punkte = 4 Avios (British Airways Club) und 1 Punkt = 1 Hilton-Honors-Punkt (Stand 07.12.2026). US-Konten tauschen nach den gängigen US-Partnerübersichten Avios 1:1 und Hilton Honors 1:2. Die US-Partnerliste zeigt Amex erst nach dem Login, deshalb gilt der Kurs in deinem Konto. In den USA laufen außerdem regelmäßig Transfer-Boni.",
        praxisTipp: "Übertrage Punkte erst, wenn dein Flug oder Hotel verfügbar ist. Ein Transfer lässt sich nicht zurückbuchen.",
      },
      {
        nummer: 5,
        titel: "Schon die US Amex Gold reicht als starker Einstieg",
        kurz: "Du musst nicht sofort mit der teuersten Karte starten.",
        detail: "Die US Amex Gold kostet 325 $ Jahresgebühr für die Hauptkarte, bis zu fünf Zusatzkarten sind ohne Gebühr. Dafür bekommst du die 4x-Restaurant-Rate, 4x auf US-Supermärkte (bis 25.000 $ im Jahr), 3x auf direkt bei der Airline gebuchte Flüge und keine Fremdwährungsgebühr. Danach kannst du dein Setup Schritt für Schritt ausbauen.",
        praxisTipp: "Rechne die 325 $ gegen deine echten Restaurant- und Reiseumsätze. Erst eine Karte sauber einrichten und monatlich pünktlich über dein US-Bankkonto ausgleichen, dann die nächste planen.",
      },
      {
        nummer: 6,
        titel: "Hohe Willkommensboni: Größenordnung 500.000 Punkte über mehrere Karten",
        kurz: "Mehrere US-Karten-Boni summieren sich auf Gegenwerte für mehrere Business-Class-Flüge.",
        detail: "Wer über Zeit neben der Gold-Karte weitere US-Karten beantragt und die jeweiligen Mindestumsätze regulär erfüllt, kommt in Größenordnungen von rund 500.000 Punkten. Je nach Strecke, Saison und Verfügbarkeit entspricht das grob vier Business-Class-Flügen. Höhe und Bedingungen der Boni ändert Amex regelmäßig.",
        praxisTipp: "Rechenbeispiel ohne Garantie: Plane nur Umsätze, die du ohnehin hast, und gleiche jede Abrechnung jeden Monat vollständig aus.",
      },
      {
        nummer: 7,
        titel: "Saubere Basis für den späteren Schritt zur US-Business-Amex",
        kurz: "Mit der ersten privaten US-Karte baust du Vertrauen bei American Express US auf.",
        detail: "Wenn du später zusätzlich mit einer US-LLC und EIN (Employer Identification Number, die US-Steuernummer der Firma) eine US-Business-Amex beantragen möchtest, hilft dir deine laufende US-Kartenhistorie. Private und geschäftliche Konten hältst du dabei streng getrennt.",
        praxisTipp: "Erst die private US-Amex sauber laufen lassen, danach Business-Karten oder EIN-only-Alternativen wie Mercury IO prüfen.",
        verweis: { text: "US-Kreditkarten für Firmen mit EIN im Überblick:", to: "/tools/us-kreditkarten", label: "US-Kreditkarten-Vergleich" },
      },
    ],
    vergleichTabelle: {
      titel: "Vergleich: Deutsche Amex vs. Private US-Amex & Setup-Kosten (Stand 07.12.2026)",
      lead: "Konkrete Werte und Praxis-Bedingungen auf einen Blick, damit du Aufwand und Nutzen vor dem Antrag ehrlich abwägen kannst.",
      kopf: ["Bereich", "Deutsche Amex (Standard)", "Private US-Amex (z. B. Gold)", "Praxis-Hinweis"],
      zeilen: [
        ["Jahresgebühr", "je nach Karte", "Gold: 325 $, bis zu 5 Zusatzkarten 0 $", "Gegen echte Umsätze rechnen"],
        ["Restaurants in DE", "1x (mit Turbo 1,5x) Punkte", "4x Punkte weltweit bis 50.000 $/Jahr, 0 % FX", "Lohnt sich im deutschen Alltag sofort"],
        ["Transfer zu Avios", "5 Punkte = 4 Avios", "1:1 laut US-Partnerübersichten", "Kurs im eigenen Konto prüfen"],
        ["Transfer zu Hilton Honors", "1:1", "1:2 laut US-Partnerübersichten", "Transfer nicht umkehrbar"],
        ["DE-zu-US-Transfer", "nur als Abgang", "laut Community bis zu 2x pro Jahr über den Support", "Keine veröffentlichte Amex-Regel"],
        ["US-Wohnadresse + Utility-Bill", "nicht nötig", "z. B. Cloud Residence, ca. 300 € / Quartal", "Adresse muss zu deinen Antragsangaben passen"],
        ["US-Mobilfunknummer", "nicht nötig", "Tello eSIM ab ca. 5 bis 10 $ / Monat", "Pflicht für Amex-Verifizierungsanruf"],
        ["US-Bankkonto", "DE-IBAN reicht", "Chase / Bank of America (sicher) vs. Wise (Risiko)", "Filialbank braucht US-Besuch + Reisepass"],
      ],
      fuss: "Stand 07.12.2026. Jahresgebühr, Punkteraten und deutsche Transferkurse laut den Seiten von American Express; US-Transferkurse laut US-Partnerübersichten, weil Amex sie nur im eingeloggten Konto zeigt. Preise für Adresse und eSIM laut Anbietern, nicht von uns nachgekauft. Alle Werte können sich jederzeit ändern.",
    },
    voraussetzungenBox: {
      titel: "Ehrliche Voraussetzungen vor dem Antrag (Reihenfolge einhalten)",
      eintraege: [
        {
          label: "US-Wohnadresse + Utility-Bill",
          text: "Echte US-Wohnadresse (z. B. über Cloud Residence, ca. 300 € im Quartal) plus Utility-Rechnung als Adressnachweis (oft direkt über Cloud Residence oder über die US-Mobilfunkrechnung). Amex fragt nach der Adresse in dem Land, in das du ziehst; deine Angaben müssen stimmen.",
        },
        {
          label: "US-Telefonnummer per eSIM",
          text: "Echter US-Provider wie Tello per eSIM aus Deutschland nutzbar. Amex ruft regelmäßig zur Verifizierung an und erwartet ein kurzes Gespräch.",
        },
        {
          label: "US-Bankkonto (ehrlicher Risiko-Hinweis)",
          text: "Mit Wise kannst du es versuchen: Kommt keine Bankprüfung, hast du Glück; kommt eine Rückfrage, scheitert der Antrag. Auf der sicheren Seite bist du mit einer echten US-Filialbank (z. B. Chase oder Bank of America) per Filialbesuch in den USA und Reisepass.",
        },
        {
          label: "Bestehende deutsche Amex",
          text: "Das Kartenkonto muss beim Antrag offen und ohne Rückstände sein („open and in good standing“). Auf seiner Global-Transfer-Seite schließt Amex Firmenkarten (Corporate Cards) und Amex-Karten aus, die eine andere Bank herausgibt.",
        },
      ],
    },
    naechsterSchritt: {
      titel: "Schritt für Schritt zur eigenen US-Amex",
      text: "Im Amex-US-Guide gehen wir jede Voraussetzung in der richtigen Reihenfolge durch. Oder prüfe im 60-Sekunden-Check, was dir noch fehlt.",
      guideTo: "/guides/amex-us-beantragen",
      guideLabel: "Zum Amex-US-Guide",
      quizTo: "/quiz/us-amex-check",
      quizLabel: "US-Amex-Check starten",
    },
    quellen: [
      { label: "American Express: Global Card Relationship (Global Transfer)", url: "https://www.americanexpress.com/us/customer-service/global-card-relationship/" },
      { label: "American Express US: Gold Card (Punkte, Jahresgebühr)", url: "https://www.americanexpress.com/us/credit-cards/card/gold-card/" },
      { label: "American Express Deutschland: Transferpartner und Kurse", url: "https://www.americanexpress.com/de-de/rewards/membership-rewards/travel/all" },
      { label: "American Express: Global Transfer, Voraussetzungen der Karte", url: "https://www.americanexpress.com/en-us/support/global-card-relationship/other-countries/" },
      { label: "Tello Mobile (US eSIM & Wi-Fi Calling)", url: "https://tello.com" },
    ],
  },
  {
    slug: "gruendung-fehler-reihenfolge",
    kategorie: "Gründung",
    lesezeit: "4 Min.",
    stand: "Dezember 2026",
    standIso: "2026-12-07",
    seoTitle: "5 Reihenfolge-Fehler beim Gründen und wie du sie vermeidest",
    seoDescription: "Erst Gewerbe, dann Fragebogen, LUCID vor dem ersten Paket: 5 häufige Reihenfolge-Fehler beim Start in Deutschland mit Fristen, Paragrafen und Kosten.",
    eyebrow: "Gründung · Stand Dezember 2026",
    titel: "5 Reihenfolge-Fehler beim Gründen, die dich Wochen kosten",
    lead: "Beim Gründen scheitern die meisten an der falschen Reihenfolge. Wenn du diese fünf Schritte sauber nacheinander erledigst, bleiben Formulare und Marktplätze ruhig. Unten steht die ganze Reihenfolge mit Fristen und Kosten als Tabelle.",
    zielgruppe: "Alle, die in Deutschland ihr erstes Gewerbe oder ihren ersten Shop starten",
    punkte: [
      {
        nummer: 1,
        titel: "Erst verkaufen, dann anmelden",
        kurz: "Das Gewerbe meldest du gleichzeitig mit dem Start an (§ 14 GewO).",
        detail: "Das Gesetz sagt „gleichzeitig“: Wer ein Gewerbe anfängt, zeigt das dem Gewerbeamt im selben Moment an. Viele testen erst monatelang und holen den Gewerbeschein später. Gerade auf Marktplätzen wie Amazon oder TikTok Shop führt das schnell zu gesperrten Auszahlungen oder inaktiven Angeboten. Die Gebühr legt jede Gemeinde selbst fest; Hamburg bestätigt die Anmeldung nach eigener Angabe in der Regel innerhalb von 2 Wochen.",
        praxisTipp: "Zuerst prüfen, ob du ein Gewerbe oder einen freien Beruf ausübst, dann vor dem ersten Verkauf anmelden. Viele Gewerbeämter nehmen die Anmeldung online an.",
        verweis: { text: "Gewerbe oder freier Beruf? Das klärst du in zwei Minuten:", to: "/tools/gewerbe-check", label: "Gewerbe-Check" },
      },
      {
        nummer: 2,
        titel: "Die Ein-Monats-Frist beim Finanzamt übersehen",
        kurz: "Der Fragebogen zur steuerlichen Erfassung muss innerhalb eines Monats raus (§ 138 Abs. 4 AO).",
        detail: "Der Fragebogen zur steuerlichen Erfassung ist das Formular, mit dem das Finanzamt dich als Unternehmer anlegt und dir eine Steuernummer gibt. Die Frist läuft ab der Betriebseröffnung, nicht erst ab einem Brief vom Finanzamt. Abgegeben wird elektronisch über Mein ELSTER (§ 138 Abs. 1b AO); Papier gibt es nur auf Antrag bei unbilliger Härte.",
        praxisTipp: "ELSTER-Zugang direkt am ersten Tag beantragen, weil der Aktivierungsbrief per Post einige Tage dauert.",
        verweis: { text: "Den Fragebogen Teilseite für Teilseite ausfüllen:", to: "/guides/elster-fse-fillout", label: "Fragebogen in ELSTER ausfüllen" },
      },
      {
        nummer: 3,
        titel: "Bei der Kleinunternehmerregelung im falschen Feld ankreuzen",
        kurz: "Ein Verzicht auf die Kleinunternehmerregelung bindet dich mindestens fünf Kalenderjahre (§ 19 Abs. 3 UStG).",
        detail: "Seit 2025 gelten die Grenzen von 25.000 € Umsatz im Vorjahr und 100.000 € im laufenden Jahr. Als Kleinunternehmer weist du keine Umsatzsteuer aus und gibst keine Umsatzsteuer-Voranmeldung ab. Wer verzichtet, bleibt mindestens fünf Jahre bei der Regelbesteuerung. Den Verzicht kannst du bis Ende Februar des zweiten Folgejahres erklären; du musst dich also nicht am ersten Tag festlegen.",
        praxisTipp: "Vor dem Kreuz im Fragebogen prüfen, ob du an Privatkunden oder Unternehmen verkaufst und wie hoch deine Start-Einkäufe sind. Bei viel Wareneinkauf mit Vorsteuer kann sich der Verzicht rechnen.",
        verweis: { text: "Wo du bei den Umsatzgrenzen gerade stehst:", to: "/tools/kleinunternehmer-waechter", label: "Kleinunternehmer-Wächter" },
      },
      {
        nummer: 4,
        titel: "Das erste Paket ohne LUCID-Nummer verschicken",
        kurz: "Verpackungen registrierst du vor dem ersten Versand an Privatkunden (§ 6 VerpackDG).",
        detail: "Seit dem Verpackungsrecht-Durchführungsgesetz (VerpackDG) gilt: Vor dem erstmaligen Bereitstellen meldest du dich bei der Zentralen Stelle Verpackungsregister an, deren Register LUCID heißt (§ 6). Für Verpackungen, die bei Privatkunden landen, schließt du zusätzlich einen Vertrag mit einem dualen System (Systembeteiligung, § 7). Das gilt auch für den Versandkarton. Marktplätze fragen die Registrierungsnummer aktiv ab.",
        praxisTipp: "Mit unserem LUCID-Wizard siehst du in zwei Minuten, welche Mengen und Kosten auf dich zukommen.",
        verweis: { text: "Mengen schätzen und Lizenzkosten vergleichen:", to: "/tools/lucid-wizard", label: "LUCID-Wizard" },
      },
      {
        nummer: 5,
        titel: "Privatkonto und Geschäftsgeld mischen",
        kurz: "Ein getrenntes Konto spart dir ab der ersten Rechnung Stunden bei der Steuer.",
        detail: "Wenn private Einkäufe, Miete und geschäftliche Einnahmen auf demselben Konto landen, wird jede Einnahmenüberschussrechnung (EÜR, die einfache Gewinnermittlung für Einzelunternehmer) unnötig kompliziert und fehleranfällig.",
        praxisTipp: "Für Einzelunternehmen reicht zum Start ein Konto ohne Grundgebühr. Laut unserem Anbieter-Vergleich (Stand 12/2026) gibt es das z. B. bei N26 Business Standard, FYRST BASE, Qonto Starter oder Kontist Free, jeweils mit Grenzen bei Buchungen oder Funktionen.",
        verweis: { text: "Geschäftskonten mit Gebühren und Grenzen im Vergleich:", to: "/tools/vergleich-banking-de", label: "Banking-Vergleich" },
      },
    ],
    vergleichTabelle: {
      titel: "Die Reihenfolge auf einen Blick (Stand 07.12.2026)",
      lead: "Jeder Schritt mit Frist, Rechtsgrundlage und dem, was er kostet, wenn du ihn selbst machst oder abgibst.",
      kopf: ["Schritt", "Frist", "Grundlage", "Selbst oder abgeben"],
      zeilen: [
        ["1. Gewerbe anmelden", "gleichzeitig mit dem Start", "§ 14 GewO", "Selbst beim Gewerbeamt, meist online; Gebühr je Gemeinde"],
        ["2. Fragebogen zur steuerlichen Erfassung", "1 Monat nach Betriebseröffnung", "§ 138 Abs. 1b und 4 AO", "Selbst in Mein ELSTER für 0 €; Steuerberater nach Zeit 16,50 bis 41 € netto je angefangene Viertelstunde (§ 13 StBVV)"],
        ["3. Kleinunternehmer ja oder nein", "Verzicht bis Ende Februar des zweiten Folgejahres", "§ 19 UStG", "Selbst im Fragebogen; Verzicht bindet mindestens 5 Jahre"],
        ["4. LUCID-Registrierung und Systemvertrag", "vor dem ersten Versand", "§§ 6 und 7 VerpackDG", "Registrierung selbst; Systembeteiligung bei einem dualen System nach Menge"],
        ["5. Geschäftskonto", "vor der ersten Rechnung (Empfehlung)", "keine eigene Frist", "Konten ohne Grundgebühr laut Anbieter-Vergleich"],
        ["IHK-Mitgliedschaft", "automatisch mit der Anmeldung", "§ 3 Abs. 3 IHKG", "Ohne Handelsregister-Eintrag beitragsfrei bis 5.200 € Gewinn; Neugründer in den ersten zwei Jahren bis 25.000 € Gewinn befreit"],
      ],
      fuss: "Stand 07.12.2026. Fristen und Beträge am Gesetzestext geprüft. Die Gebühr für die Gewerbeanmeldung legt deine Gemeinde fest; die IHK-Befreiung für Neugründer gilt nur, wenn du in den fünf Jahren davor nicht selbstständig warst und an keiner Kapitalgesellschaft zu mehr als einem Zehntel beteiligt.",
    },
    naechsterSchritt: {
      titel: "Deinen persönlichen Start-Fahrplan holen",
      text: "Mach den 60-Sekunden-Gründertyp-Check und sieh genau, was bei dir zuerst kommt und was warten kann.",
      guideTo: "/ratgeber/einzelunternehmen-gruenden-gewerbe-freiberufler",
      guideLabel: "Zum Gründungs-Ratgeber",
      quizTo: "/quiz/gruendertyp",
      quizLabel: "Gründertyp-Quiz starten",
    },
    quellen: [
      { label: "§ 14 GewO (Gewerbeanzeige)", url: "https://www.gesetze-im-internet.de/gewo/__14.html" },
      { label: "§ 138 AO (Steuerliche Erfassung)", url: "https://www.gesetze-im-internet.de/ao_1977/__138.html" },
      { label: "§ 19 UStG (Kleinunternehmerregelung)", url: "https://www.gesetze-im-internet.de/ustg_1980/__19.html" },
      { label: "§ 6 VerpackDG (Registrierung bei der Zentralen Stelle)", url: "https://www.gesetze-im-internet.de/verpackdg/__6.html" },
      { label: "§ 3 IHKG (Beiträge und Befreiung)", url: "https://www.gesetze-im-internet.de/ihkg/__3.html" },
      { label: "§ 13 StBVV (Zeitgebühr)", url: "https://www.gesetze-im-internet.de/stbgebv/__13.html" },
      { label: "Hamburg Service: Gewerbe anmelden (Bearbeitungszeit)", url: "https://www.hamburg.de/service/info/11258072/n0/" },
    ],
  },
  {
    slug: "u18-gruenden-regeln",
    kategorie: "Unter 18",
    lesezeit: "4 Min.",
    stand: "Dezember 2026",
    standIso: "2026-12-07",
    seoTitle: "Unter 18 gründen: 6 Regeln für Jugendliche und Eltern (2026)",
    seoDescription: "Ab 12 bis 17 ein Projekt oder Gewerbe starten: Was Eltern unterschreiben müssen, wann das Familiengericht (§ 112 BGB) prüft, welche Grenzen 2026 gelten und was ohne Gewerbe geht.",
    eyebrow: "Unter 18 & Eltern · Stand Dezember 2026",
    titel: "Unter 18 ein eigenes Business starten: 6 Dinge, die du und deine Eltern wissen müssen",
    lead: "Du bist zwischen 12 und 17 und willst eine Website, eine App, einen Kanal oder ein erstes Produkt aufbauen? Das geht in Deutschland klar geregelt, wenn du deine Eltern früh einbindest. Die wichtigsten Grenzen für 2026 stehen unten in einer Tabelle.",
    zielgruppe: "Schülerinnen, Schüler (12 bis 17 Jahre) und ihre Eltern",
    punkte: [
      {
        nummer: 1,
        titel: "Lernen, bauen und testen geht sofort ohne Amt",
        kurz: "Website bauen, App programmieren, Portfolio erstellen: dafür brauchst du noch kein Gewerbe.",
        detail: "Ein Gewerbe wird erst Thema, wenn du dauerhaft mit Gewinnabsicht Geld verdienst. Du kannst also erst dein Projekt fertig bauen und prüfen, ob es echte Nachfrage gibt.",
        praxisTipp: "Nutze die Zeit vor der ersten Einnahme, um dein Produkt, deine Website oder deine App sauber fertigzustellen.",
      },
      {
        nummer: 2,
        titel: "Eltern von Anfang an ins Boot holen",
        kurz: "Bis zum 18. Geburtstag vertreten dich deine Erziehungsberechtigten rechtlich.",
        detail: "Verträge, Zahlungsanbieter, Domain-Registrierungen und Behördenanträge laufen unter 18 mit Zustimmung der Eltern. Ein offenes Gespräch am Küchentisch spart später viel Ärger.",
        praxisTipp: "Zeigt euch gemeinsam den U18-Check: Dort stehen alle Schritte und Kosten schwarz auf weiß.",
      },
      {
        nummer: 3,
        titel: "Wann das Familiengericht ins Spiel kommt (§ 112 BGB)",
        kurz: "Für ein eigenes Gewerbe auf deinen Namen braucht es Eltern und Familiengericht.",
        detail: "Wenn du ein eigenes Erwerbsgeschäft selbstständig führen möchtest, ermächtigen dich deine Eltern dazu, und das Familiengericht muss das genehmigen (§ 112 BGB). Danach darfst du alle Geschäfte, die dein Betrieb mit sich bringt, allein abschließen. Ausgenommen bleiben Geschäfte, für die auch deine Eltern eine Genehmigung des Familiengerichts bräuchten. Zurücknehmen können die Eltern die Ermächtigung ebenfalls nur mit Genehmigung des Gerichts. Das Gericht fragt meist nach einem kurzen Konzept und schaut oft auch auf die Schule.",
        praxisTipp: "Im GründerX-Guide Einzelunternehmen (U18-Spezial) findest du die komplette Vorlage für den Antrag ans Familiengericht.",
      },
      {
        nummer: 4,
        titel: "Auf Plattform-Altersgrenzen achten",
        kurz: "Google Play verlangt 18 Jahre, Apple die Volljährigkeit. Zahlungsanbieter haben eigene Regeln.",
        detail: "Google schreibt: „You must be at least 18 years of age to sign up for a Play Console account.“ Bei Apple müssen Einzelpersonen im Developer Program volljährig sein; wer jünger ist, nutzt das Konto, das ein Elternteil anmeldet und teilt. Auch viele Zahlungsanbieter und Verkaufsplattformen lassen eigene Konten erst ab 18 zu, selbst mit genehmigtem Gewerbe.",
        praxisTipp: "Lest vor dem Launch gemeinsam die Teilnahmebedingungen jeder Plattform. Läuft das Store-Konto auf ein Elternteil, laufen auch die Auszahlungen dorthin; das sollte vorher geklärt sein.",
      },
      {
        nummer: 5,
        titel: "Familienversicherung und Kindergeld im Blick behalten",
        kurz: "2026 bleibst du familienversichert bis 565 € Einkommen im Monat, beim Minijob bis 603 €.",
        detail: "In der gesetzlichen Familienversicherung darf dein regelmäßiges Gesamteinkommen 2026 höchstens ein Siebtel der Bezugsgröße betragen, also 565 € im Monat (§ 10 SGB V). Bei Gewinn aus einem Gewerbe zählt der Gewinn, nicht der Umsatz. Für einen Minijob gilt die Minijob-Grenze von 603 €. Wer hauptberuflich selbstständig ist, fällt aus der Familienversicherung heraus. Das Kindergeld hängt bis zum 18. Geburtstag nicht von deinem Einkommen ab.",
        praxisTipp: "Einnahmen und Ausgaben von Tag 1 in einer simplen Liste festhalten, damit ihr die Zahlen immer kennt. Bevor der Gewinn über 565 € im Monat steigt, kurz bei der Krankenkasse nachfragen.",
      },
      {
        nummer: 6,
        titel: "Steuern erst ab dem Grundfreibetrag, Meldung aber trotzdem sauber",
        kurz: "Einkommensteuer fällt 2026 erst über 12.348 € zu versteuerndem Einkommen an, die Anmeldung bleibt Pflicht.",
        detail: "Der Grundfreibetrag liegt 2026 bei 12.348 € (§ 32a EStG). Auch wenn am Ende 0 € Einkommensteuer fällig sind, musst du Einnahmen aus einer selbstständigen Tätigkeit erfassen und in der Steuererklärung angeben. Für die Gewerbesteuer gibt es einen eigenen Freibetrag von 24.500 € Gewinn.",
        praxisTipp: "Prüft beim Start die Kleinunternehmerregelung: Sie passt, wenn ihr an Privatpersonen verkauft und im Jahr unter 25.000 € Umsatz bleibt.",
      },
    ],
    vergleichTabelle: {
      titel: "Grenzen 2026 auf einen Blick",
      lead: "Die Zahlen, die für Schüler-Business und Eltern 2026 zählen, jeweils mit Fundstelle.",
      kopf: ["Grenze", "Wert 2026", "Grundlage", "Was sie bedeutet"],
      zeilen: [
        ["Grundfreibetrag Einkommensteuer", "12.348 € im Jahr", "§ 32a EStG", "Darunter 0 € Einkommensteuer"],
        ["Familienversicherung", "565 € im Monat", "§ 10 SGB V, Bezugsgröße 3.955 €", "Regelmäßiges Gesamteinkommen, bei Gewerbe der Gewinn"],
        ["Minijob", "603 € im Monat", "Kopplung an den Mindestlohn 13,90 €", "Beim Minijob gilt diese Grenze auch für die Familienversicherung"],
        ["Kleinunternehmerregelung", "25.000 € Vorjahr, 100.000 € laufendes Jahr", "§ 19 UStG", "Keine Umsatzsteuer auf der Rechnung"],
        ["Gewerbesteuer-Freibetrag", "24.500 € Gewinn", "§ 11 GewStG", "Darunter keine Gewerbesteuer"],
        ["Plattform-Meldung (DAC7)", "ab 30 Verkäufen oder 2.000 € je Plattform", "§ 4 PStTG", "Marktplatz meldet deine Verkäufe ans Bundeszentralamt für Steuern"],
      ],
      fuss: "Stand 07.12.2026, Werte am Gesetzestext und bei der Deutschen Rentenversicherung geprüft. Bezugsgröße und Minijob-Grenze ändern sich jedes Jahr.",
    },
    naechsterSchritt: {
      titel: "U18-Check mit deinen Eltern machen",
      text: "Prüft in 60 Sekunden, was du in deinem Alter sofort starten kannst und welche Dokumente ihr braucht.",
      guideTo: "/u18-gruenden",
      guideLabel: "Zur U18-Übersicht",
      quizTo: "/quiz/u18-check",
      quizLabel: "U18-Check starten",
    },
    quellen: [
      { label: "§ 112 BGB (Selbstständiger Betrieb eines Erwerbsgeschäfts)", url: "https://www.gesetze-im-internet.de/bgb/__112.html" },
      { label: "§ 14 GewO (Gewerbeanzeige)", url: "https://www.gesetze-im-internet.de/gewo/__14.html" },
      { label: "§ 10 SGB V (Familienversicherung)", url: "https://www.gesetze-im-internet.de/sgb_5/__10.html" },
      { label: "§ 1 SvBezGrV 2026 (Bezugsgröße 3.955 € im Monat)", url: "https://www.gesetze-im-internet.de/svbezgrv_2026/__1.html" },
      { label: "Deutsche Rentenversicherung: Minijob-Grenze 2026 (603 €)", url: "https://www.deutsche-rentenversicherung.de/BadenWuerttemberg/DE/Presse/Pressemitteilungen/2025/251222_Minijob.html" },
      { label: "§ 32a EStG (Grundfreibetrag 2026)", url: "https://www.gesetze-im-internet.de/estg/__32a.html" },
      { label: "Google Play Console: Registrierung und Mindestalter", url: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=en" },
      { label: "Apple Developer Program: Anmeldung", url: "https://developer.apple.com/programs/enroll/" },
    ],
  },
  {
    slug: "nebengewerbe-7-pflichten",
    kategorie: "Nebengewerbe",
    lesezeit: "5 Min.",
    stand: "Dezember 2026",
    standIso: "2026-12-07",
    seoTitle: "Nebengewerbe anmelden: 7 Pflichten der Reihe nach",
    seoDescription: "Neben dem Hauptjob gründen: Arbeitgeber informieren, Gewerbeamt, ELSTER, 24.500 € Freibetrag, Krankenkasse, DAC7 und was ein Steuerberater dafür kostet.",
    eyebrow: "Nebengewerbe · Stand Dezember 2026",
    titel: "Nebengewerbe neben dem Hauptjob: 7 Pflichten von zuerst bis kann warten",
    lead: "70 % aller Gründungen 2025 liefen laut KfW-Gründungsmonitor im Nebenerwerb. Wenn du diese sieben Punkte in Reihenfolge abhakst, kollidiert dein Nebenprojekt weder mit dem Hauptjob noch mit dem Finanzamt. Was du selbst machst und was ein Steuerberater kostet, steht in der Tabelle unten.",
    zielgruppe: "Angestellte, die abends oder am Wochenende ihr erstes eigenes Projekt aufbauen",
    punkte: [
      {
        nummer: 1,
        titel: "Arbeitsvertrag prüfen und Arbeitgeber informieren",
        kurz: "Zuerst ein kurzer Blick in deinen Vertrag, dann eine sachliche Anzeige.",
        detail: "Viele Arbeitsverträge verlangen eine Mitteilung bei Nebentätigkeiten. Solange du keine Konkurrenz machst und deine Hauptarbeit nicht leidet, darf der Arbeitgeber das in der Regel nicht einfach verbieten. Für kaufmännische Angestellte gilt außerdem § 60 HGB: ohne Einwilligung kein eigenes Handelsgewerbe und keine Geschäfte im Handelszweig des Arbeitgebers.",
        praxisTipp: "Kurz schriftlich anzeigen: Art der Tätigkeit, maximaler Wochenumfang und Hinweis, dass sie außerhalb der Arbeitszeit stattfindet.",
        risikoHinweis: "Beamte brauchen für jede bezahlte Nebentätigkeit vorher eine Genehmigung (für Bundesbeamte § 99 BBG, für Landesbeamte das Beamtengesetz ihres Landes).",
      },
      {
        nummer: 2,
        titel: "Gewerbe oder Freiberuf sauber trennen",
        kurz: "Nicht jede Tätigkeit braucht einen Gewerbeschein.",
        detail: "Handel, E-Commerce und klassische Agentur-Vermittlung sind Gewerbe. Reine Beratung in Katalogberufen, Design oder Text können freiberuflich sein. Das spart den Gang zum Gewerbeamt, die IHK-Mitgliedschaft und die Gewerbesteuer.",
        praxisTipp: "Im Zweifel prüfst du die Abgrenzung vorab mit unserem Gewerbe-Check.",
        verweis: {
          text: "Wie die Anmeldung beim Gewerbeamt abläuft und was sie kostet:",
          to: "/ratgeber/kleingewerbe-anmelden",
          label: "Kleingewerbe anmelden",
        },
      },
      {
        nummer: 3,
        titel: "Krankenkasse kurz melden",
        kurz: "Bei Vollzeitjob bleibt das Nebengewerbe für die Krankenkasse in der Regel Nebensache.",
        detail: "Die Krankenkassen gehen nach den Hinweisen ihres Spitzenverbands so vor: Arbeitest du im Hauptjob mehr als 20 Stunden pro Woche und verdienst mehr als die halbe Bezugsgröße (2026: 1.977,50 € im Monat), gilt die Selbstständigkeit als nebenberuflich. Dann zahlst du auf das Nebengewerbe keine eigenen Kassenbeiträge. Arbeitest du höchstens 20 Stunden für höchstens die halbe Bezugsgröße, vermuten die Kassen das Gegenteil und schauen genauer hin.",
        praxisTipp: "Einmal kurz bei deiner Krankenkasse melden, damit du eine schriftliche Bestätigung der Nebenberuflichkeit hast.",
        verweis: { text: "Wie sich Beiträge bei Selbstständigkeit berechnen:", to: "/tools/kv-optimizer", label: "Krankenversicherungs-Rechner" },
      },
      {
        nummer: 4,
        titel: "Fragebogen zur steuerlichen Erfassung binnen eines Monats",
        kurz: "Geht komplett digital über Mein ELSTER und ist dort Pflicht.",
        detail: "Der Fragebogen muss innerhalb eines Monats nach der Betriebseröffnung beim Finanzamt sein (§ 138 Abs. 4 AO), elektronisch über ELSTER. Darin schätzt du deinen Gewinn für das laufende und das nächste Jahr und entscheidest dich für oder gegen die Kleinunternehmerregelung (Grenzen: 25.000 € Vorjahr, 100.000 € laufendes Jahr).",
        praxisTipp: "Realistisch schätzen: Zu hoch führt zu Vorauszahlungen, die du vorstrecken musst, zu niedrig zu einer Nachzahlung im Folgejahr.",
        verweis: { text: "Jede Teilseite mit Zeilennummern erklärt:", to: "/guides/elster-fse-fillout", label: "Fragebogen in ELSTER ausfüllen" },
      },
      {
        nummer: 5,
        titel: "Den 24.500-€-Freibetrag richtig verstehen",
        kurz: "Der Freibetrag gilt nur für die Gewerbesteuer, nicht für die Einkommensteuer.",
        detail: "Dein Gewinn aus dem Nebengewerbe wird bei der Einkommensteuer zu deinem regulären Gehalt addiert und mit deinem persönlichen Grenzsteuersatz besteuert. Der Freibetrag von 24.500 € (§ 11 GewStG) bewahrt dich nur vor Gewerbesteuer. Bei der IHK bist du ohne Handelsregister-Eintrag bis 5.200 € Gewinn beitragsfrei.",
        praxisTipp: "Lege von jedem Gewinn direkt eine Steuer-Rücklage auf ein separates Unterkonto.",
      },
      {
        nummer: 6,
        titel: "Plattform-Meldegrenze kennen (30 Verkäufe oder 2.000 € je Plattform)",
        kurz: "Marktplätze melden dich ab 30 Verkäufen oder 2.000 € im Jahr ans BZSt (PStTG).",
        detail: "Diese Schwelle ist eine automatische Meldepflicht von Amazon, eBay, Vinted oder Etsy an das Bundeszentralamt für Steuern (DAC7). Nicht gemeldet wird nur, wer auf derselben Plattform weniger als 30 Verkäufe hat und dabei weniger als 2.000 € bekommt. Die Grenze gilt je Plattform. Mit einer Befreiung von der Einkommensteuer hat sie nichts zu tun.",
        praxisTipp: "Wenn du planmäßig mit Gewinnabsicht verkaufst, melde dich sauber an statt auf eine Grenze zu hoffen.",
      },
      {
        nummer: 7,
        titel: "Einfache Belegablage ab Tag 1",
        kurz: "Jede Rechnung und jeden Einkaufsbeleg monatlich in einen Ordner legen.",
        detail: "Für die Anlage EÜR am Jahresende brauchst du keine doppelte Buchführung, aber lückenlose Belege für Einnahmen und Ausgaben (§ 4 Abs. 3 EStG). Die Steuererklärung ist bis 31. Juli des Folgejahres fällig (§ 149 Abs. 2 AO). Erstellt sie ein Steuerberater, verschiebt sich die Frist bis Ende Februar des zweiten Folgejahres (§ 149 Abs. 3 AO).",
        praxisTipp: "Monatlich 15 Minuten am Monatsende reichen, wenn du von Beginn an Ordnung hältst. Buchhaltungsprogramme mit EÜR und ELSTER-Versand kosten laut Anbietern ab etwa 20 € netto im Monat, z. B. Lexware Office L 21,90 €.",
        verweis: {
          text: "Gibst du das Nebengewerbe später wieder auf, meldest du es mit dem Formular GewA 3 ab:",
          to: "/gewerbe-abmelden",
          label: "Gewerbe abmelden",
        },
      },
    ],
    vergleichTabelle: {
      titel: "Selbst oder abgeben: was das Nebengewerbe im Jahr kostet (Stand 07.12.2026)",
      lead: "Beispiel Einzelunternehmen im Nebenerwerb mit bis zu 17.500 € Betriebseinnahmen. Steuerberater-Honorare nach der Steuerberatervergütungsverordnung (StBVV), eigene Rechnung.",
      kopf: ["Aufgabe", "Selbst", "Mit Software", "Mit Steuerberater"],
      zeilen: [
        ["Fragebogen zur steuerlichen Erfassung", "0 € in Mein ELSTER", "nicht nötig", "nach Zeit: 16,50 bis 41 € netto je angefangene Viertelstunde (§ 13 StBVV)"],
        ["Laufende Belege und EÜR", "0 € mit Tabelle und ELSTER", "z. B. Lexware Office L 21,90 € netto im Monat", "83 bis 498 € netto im Jahr (§ 25 StBVV, Tabelle B)"],
        ["Einkommensteuererklärung", "0 € in Mein ELSTER", "Steuersoftware, je nach Anbieter", "1/10 bis 6/10 Gebühr (§ 24 StBVV); bei 40.000 € Einkünften inkl. Gehalt 112,50 bis 675 € netto"],
        ["Abgabefrist", "31. Juli des Folgejahres", "31. Juli des Folgejahres", "Ende Februar des zweiten Folgejahres"],
        ["Lohnsteuerhilfeverein als Ausweg?", "entfällt", "entfällt", "Darf bei Einkünften aus Gewerbebetrieb nicht helfen (§ 4 Abs. 3 StBerG)"],
      ],
      fuss: "Stand 07.12.2026. StBVV-Gebühren netto zzgl. Auslagen und Umsatzsteuer; der Steuerberater kann in Textform eine andere Vergütung vereinbaren. Softwarepreis laut Lexware-Preisseite ohne Aktionsrabatt.",
    },
    naechsterSchritt: {
      titel: "Nebengewerbe sauber aufsetzen",
      text: "Starte mit dem Steuer-Quiz oder öffne unsere Nebengewerbe-Übersicht mit allen Gratis-Checks.",
      guideTo: "/nebengewerbe",
      guideLabel: "Zur Nebengewerbe-Seite",
      quizTo: "/quiz/steuern-wissen",
      quizLabel: "Steuer-Quiz starten",
    },
    quellen: [
      { label: "§ 11 GewStG (24.500 € Freibetrag)", url: "https://www.gesetze-im-internet.de/gewstg/__11.html" },
      { label: "§ 4 PStTG (Plattformen-Steuertransparenzgesetz)", url: "https://www.gesetze-im-internet.de/psttg/__4.html" },
      { label: "§ 138 AO (Fragebogen, Frist ein Monat)", url: "https://www.gesetze-im-internet.de/ao_1977/__138.html" },
      { label: "§ 149 AO (Abgabefristen)", url: "https://www.gesetze-im-internet.de/ao_1977/__149.html" },
      { label: "§ 60 HGB (Wettbewerbsverbot für Angestellte)", url: "https://www.gesetze-im-internet.de/hgb/__60.html" },
      { label: "§ 99 BBG (Nebentätigkeit von Bundesbeamten)", url: "https://www.gesetze-im-internet.de/bbg_2009/__99.html" },
      { label: "GKV-Spitzenverband: Besprechung vom 20.03.2019 zur hauptberuflichen Selbstständigkeit", url: "https://www.informationsportal.de/wp-content/uploads/document__4735__bsperg-20190320-fkb.pdf" },
      { label: "§ 3 IHKG (Beitragsfreiheit bis 5.200 € Gewinn)", url: "https://www.gesetze-im-internet.de/ihkg/__3.html" },
      { label: "§ 25 StBVV (Gebühr für die EÜR)", url: "https://www.gesetze-im-internet.de/stbgebv/__25.html" },
      { label: "§ 4 StBerG (Grenzen der Lohnsteuerhilfevereine)", url: "https://www.gesetze-im-internet.de/stberg/__4.html" },
      { label: "KfW-Gründungsmonitor 2026 (Pressemitteilung)", url: "https://www.kfw.de/%C3%9Cber-die-KfW/Newsroom/Aktuelles/Pressemitteilungen-Details_888064.html" },
    ],
  },
  {
    slug: "website-app-launch-schritte",
    kategorie: "Website & App",
    lesezeit: "4 Min.",
    stand: "Dezember 2026",
    standIso: "2026-12-07",
    seoTitle: "Eigene Website oder App starten: 7 Schritte bis zum Launch",
    seoDescription: "Von der Idee zur ersten Website oder App im App Store und Play Store: Name, Marke, Impressum, Cookie-Banner, Store-Konten, Steuern und Kosten in der richtigen Reihenfolge.",
    eyebrow: "Website & App · Stand Dezember 2026",
    titel: "Von der Idee zur eigenen Website oder App: 7 Schritte bis zum Launch",
    lead: "Eine Website oder App steht heute schnell online. Die häufigsten Hürden liegen bei Markenrechten, Impressum, Store-Konten und der ersten Auszahlung. Was das bis zum Launch kostet, steht in der Tabelle unten.",
    zielgruppe: "Einsteiger, Schüler, Studierende, Entwickler und Gründer mit digitaler Idee",
    punkte: [
      {
        nummer: 1,
        titel: "Namen gegen Marken und Domains prüfen",
        kurz: "Vor Logo und Code einmal DPMA, EUIPO und Domains checken.",
        detail: "Nichts bremst härter als ein fertiges Produkt unter einem Namen, der bereits markenrechtlich geschützt ist. Willst du den Namen selbst schützen: Eine deutsche Marke kostet beim DPMA online 290 € für bis zu drei Klassen, jede weitere Klasse 100 € (Patentkostengesetz).",
        praxisTipp: "Nutze unseren Brand-Check, um Name, Domain und Handles in einem Durchgang zu prüfen.",
        verweis: { text: "Wie die Markenanmeldung beim DPMA abläuft:", to: "/ratgeber/marke-anmelden-dpma", label: "Marke beim DPMA anmelden" },
      },
      {
        nummer: 2,
        titel: "Klein starten: Ein Problem, eine klare Seite oder ein Screen",
        kurz: "Lieber in zwei Wochen mit einer funktionierenden Kernfunktion live gehen.",
        detail: "Die meisten Projekte bleiben liegen, weil der Umfang zu groß geplant wird. Definiere genau ein Ziel, das ein Nutzer am Ende erreicht.",
        praxisTipp: "Schreibe in einem Satz auf, was dein erster Nutzer in 60 Sekunden auf deiner Seite oder App erledigen kann.",
      },
      {
        nummer: 3,
        titel: "Pflichtangaben direkt mit einbauen",
        kurz: "Impressum, Datenschutzerklärung und, wenn nötig, Cookie-Banner gehören ab dem ersten öffentlichen Aufruf dazu.",
        detail: "Sobald deine Website oder App geschäftsmäßig und in der Regel gegen Entgelt angeboten wird, auch über Werbung oder Affiliate-Links, brauchst du ein leicht erkennbares, unmittelbar erreichbares Impressum (§ 5 DDG) und eine passende Datenschutzerklärung. Für Cookies und Tracking, die nicht unbedingt nötig sind, brauchst du vorher eine Einwilligung (§ 25 TDDDG). Rechtstexte bekommst du selbst aus Generatoren oder im Abo, z. B. bei eRecht24, der IT-Recht Kanzlei oder dem Händlerbund.",
        praxisTipp: "Verlinke Impressum und Datenschutz von jeder Seite und im App-Store-Eintrag. Ein Cookie-Banner brauchst du nur, wenn du einwilligungspflichtige Dienste einbindest; ohne Tracking sparst du dir das Tool.",
        risikoHinweis: "Seit dem 28. Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz (BFSG) auch für Shops und Buchungsstrecken an Verbraucher. Ausgenommen sind Kleinstunternehmen mit Dienstleistungen: weniger als 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme (§ 3 Abs. 3 BFSG).",
      },
      {
        nummer: 4,
        titel: "Für Apps: Developer-Konten früh anlegen",
        kurz: "Apple Developer und Google Play Console brauchen Verifizierung und Vorlauf.",
        detail: "Apple kostet 99 USD im Jahr (bei der Anmeldung in Landeswährung angezeigt) und verlangt bei Firmen eine D-U-N-S-Nummer, eine neunstellige Firmenkennung von Dun & Bradstreet. Google Play kostet einmalig 25 USD. Neue private Entwicklerkonten, die nach dem 13. November 2023 angelegt wurden, müssen vor der Veröffentlichung einen geschlossenen Test mit mindestens 12 Testern über 14 Tage am Stück laufen lassen.",
        praxisTipp: "Lege die Store-Konten mindestens 3 bis 4 Wochen vor deinem geplanten Launch-Tag an.",
        risikoHinweis: "Wer in der EU als Händler (Trader) Apps anbietet, dessen Kontaktdaten zeigt Apple auf der Produktseite. Bei Einzelpersonen sind das Adresse oder Postfach, Telefonnummer und E-Mail. Überleg vorher, welche Adresse dort stehen soll.",
      },
      {
        nummer: 5,
        titel: "Sichtbarkeit von Tag 1 einplanen (SEO & AI)",
        kurz: "Klare Überschriften, echte Antworten, Sitemap und Search Console.",
        detail: "Wenn deine Website nur leeres JavaScript ausliefert, übersehen Suchmaschinen und KI-Antwortmaschinen deinen Inhalt. Statisches HTML, klare Fragen und saubere Meta-Daten machen den Unterschied.",
        praxisTipp: "Melde deine Domain direkt am Launch-Tag in der Google Search Console und in den Bing Webmaster Tools an und reiche die Sitemap ein.",
      },
      {
        nummer: 6,
        titel: "Zahlung und Steuern vor dem ersten Euro klären",
        kurz: "Bei App-Store-Auszahlungen und Stripe-Umsätzen gelten klare Umsatzsteuer-Regeln.",
        detail: "Apple und Google sitzen für Europa in Irland. Deine Auszahlungen sind häufig Reverse-Charge-Umsätze: Die Steuer schuldet der Empfänger in Irland. Dafür brauchst du eine USt-IdNr. und gibst eine Zusammenfassende Meldung (ZM) ans Bundeszentralamt für Steuern ab, jeweils bis zum 25. Tag nach Ende des Quartals (§ 18a UStG).",
        praxisTipp: "Beantrage deine USt-IdNr. direkt im Fragebogen zur steuerlichen Erfassung mit.",
        verweis: { text: "Was von einem App-Umsatz nach Gebühren und Steuern übrig bleibt:", to: "/tools/app-umsatz-rechner", label: "App-Umsatz-Rechner" },
      },
      {
        nummer: 7,
        titel: "Erste 10 Nutzer beobachten und direkt verbessern",
        kurz: "Echtes Feedback schlägt jedes geratene Feature.",
        detail: "Schau zu, wo echte Menschen hängen bleiben, kürze Texte und vereinfache Klickwege.",
        praxisTipp: "Starte mit unserem Website- oder App-Guide im GründerX-Dashboard und hake jeden Schritt nacheinander ab.",
      },
    ],
    vergleichTabelle: {
      titel: "Was der Launch kostet (Stand 07.12.2026)",
      lead: "Feste Gebühren der Ämter und Stores, dazu die Posten, die du selbst machen oder abgeben kannst.",
      kopf: ["Posten", "Kosten", "Grundlage", "Selbst oder abgeben"],
      zeilen: [
        ["Deutsche Marke (DPMA)", "290 € online inkl. 3 Klassen, je weitere Klasse 100 €", "Patentkostengesetz, Nr. 331000 und 331300", "Selbst anmelden oder über einen Anwalt"],
        ["Apple Developer Program", "99 USD im Jahr", "Apple", "Firmen brauchen eine D-U-N-S-Nummer"],
        ["Google Play Console", "25 USD einmalig", "Google", "Ab 18 Jahren; Testpflicht für neue private Konten"],
        ["Impressum und Datenschutz", "0 € mit Generator, sonst Abo", "§ 5 DDG, DSGVO", "z. B. IT-Recht Kanzlei Datenschutz-Paket 5,90 € netto im Monat laut Anbieter-Vergleich"],
        ["Cookie-Banner", "0 € ohne Tracking, sonst Abo", "§ 25 TDDDG", "z. B. Cookiebot Premium Lite 7 € im Monat für eine Domain laut Anbieter-Vergleich"],
        ["Zusammenfassende Meldung", "0 € über ELSTER", "§ 18a UStG", "Selbst quartalsweise oder Steuerberater"],
      ],
      fuss: "Stand 07.12.2026. Gebühren von DPMA, Apple und Google an den amtlichen bzw. offiziellen Seiten geprüft; Abo-Preise laut GründerX-Anbieter-Vergleich, Stand 12/2026.",
    },
    naechsterSchritt: {
      titel: "Website oder App Schritt für Schritt live bringen",
      text: "Im GründerX-Lernsystem klickst du dich durch den kompletten Website- oder App-Launch-Guide.",
      guideTo: "/webseite-und-app",
      guideLabel: "Zur Website- & App-Seite",
      quizTo: "/quiz/gruendertyp",
      quizLabel: "Deinen Lernpfad finden",
    },
    quellen: [
      { label: "§ 5 DDG (Impressumspflicht)", url: "https://www.gesetze-im-internet.de/ddg/__5.html" },
      { label: "§ 25 TDDDG (Einwilligung für Cookies)", url: "https://www.gesetze-im-internet.de/ttdsg/__25.html" },
      { label: "§ 3 BFSG (Ausnahme für Kleinstunternehmen)", url: "https://www.gesetze-im-internet.de/bfsg/__3.html" },
      { label: "Patentkostengesetz, Gebührenverzeichnis (Marke)", url: "https://www.gesetze-im-internet.de/patkostg/anlage.html" },
      { label: "§ 18a UStG (Zusammenfassende Meldung)", url: "https://www.gesetze-im-internet.de/ustg_1980/__18a.html" },
      { label: "Apple Developer Program: Anmeldung und Gebühr", url: "https://developer.apple.com/programs/enroll/" },
      { label: "Apple: EU-Händlerstatus nach dem Digital Services Act", url: "https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/" },
      { label: "Google Play Console: Registrierung und Gebühr", url: "https://support.google.com/googleplay/android-developer/answer/6112435?hl=en" },
      { label: "Google Play Console: Testpflicht für neue private Konten", url: "https://support.google.com/googleplay/android-developer/answer/14151465?hl=en" },
    ],
  },
];

export const getListicle = (slug: string) => LISTICLES.find((l) => l.slug === slug);
