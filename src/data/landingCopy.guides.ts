import type { LandingCopy } from "./landingCopy";

// Bespoke-Landing-Copy pro Guide-Slug. Generiert; fehlt ein Slug, greift der Fallback.
export const GUIDE_COPY: Record<string, LandingCopy> = {
  "gmbh-gruendung": {
    "seoTitle": "GmbH gründen 2026, Anleitung, Ablauf & Kosten",
    "seoDescription": "GmbH in Deutschland gründen: vom Notar bis zum Handelsregister-Eintrag. Schritt für Schritt zu Konto, Steuernummer & Gewerbeschein in 4-6 Wochen.",
    "lead": "Dieser Guide führt dich Schritt für Schritt von der Idee zur eingetragenen GmbH, Notartermin, Stammkapital, Handelsregister und alle Pflicht-Anmeldungen inklusive. Für Gründer, die sauber mit Haftungsbeschränkung starten wollen.",
    "urgency": "Die GmbH ist die Rechtsform für ernsthaftes Wachstum, aber genau hier passieren die teuren Fehler. Ein schiefer Gesellschaftsvertrag, eine vergessene Anmeldung oder ein falsch eingezahltes Stammkapital kosten dich Wochen, zusätzliche Notargebühren und im schlimmsten Fall die persönliche Haftung. Jede verschobene Woche ist Umsatz, den du nicht abrechnen kannst. Geh den Weg Schritt für Schritt mit GründerX und hab am Ende eine GmbH, die rechtlich und steuerlich von Tag eins sauber steht.",
    "outcomes": [
      "Eine im Handelsregister eingetragene GmbH mit eigener Rechtspersönlichkeit",
      "Geschäftskonto mit eingezahltem Stammkapital und Einzahlungsbestätigung",
      "Steuernummer vom Finanzamt und ausgefüllter Fragebogen zur steuerlichen Erfassung",
      "Gewerbeschein und alle Pflicht-Anmeldungen (IHK, ggf. Berufsgenossenschaft)",
      "Notariell beurkundeter Gesellschaftsvertrag und Geschäftsführer-Bestellung"
    ],
    "disclaimer": "Dieser Guide ist eine strukturierte Orientierung, keine Rechts- oder Steuerberatung, Notar-, Handelsregister- und Behörden-Anforderungen können sich ändern."
  },
  "ug-gruendung": {
    "seoTitle": "UG gründen 2026, Anleitung, Kosten & Ablauf",
    "seoDescription": "UG (haftungsbeschränkt) gründen ab 1 € Stammkapital: schnell & günstig zur eingetragenen Mini-GmbH mit Konto und Steuernummer in 3-5 Wochen.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du eine UG (haftungsbeschränkt) günstig per Musterprotokoll oder mit Individualsatzung gründest, inklusive Geschäftskonto, Steuernummer und Roadmap zur späteren GmbH. Ideal für Gründer mit kleinem Budget.",
    "urgency": "Die UG ist der schnellste Weg zur Haftungsbeschränkung, schon ab 1 € Stammkapital. Doch wer beim Musterprotokoll falsch abbiegt oder die Rücklagenpflicht ignoriert, baut sich Probleme ein, die später bei der GmbH-Umwandlung teuer werden. Jede Woche ohne Haftungsschutz ist ein vermeidbares Risiko für dein Privatvermögen. Geh die Gründung Schritt für Schritt mit GründerX und starte mit einer UG, die sauber sitzt und auf Wachstum vorbereitet ist.",
    "outcomes": [
      "Eine im Handelsregister eingetragene UG (haftungsbeschränkt)",
      "Geschäftskonto mit eingezahltem Stammkapital",
      "Steuernummer und ausgefüllter Fragebogen zur steuerlichen Erfassung",
      "Gewerbe- und IHK-Anmeldung sowie Eintrag im Transparenzregister",
      "Konkrete Roadmap und Rücklagen-Plan zur späteren Umwandlung in eine GmbH"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine Rechts- oder Steuerberatung, Musterprotokoll- und Behörden-Vorgaben können sich ändern."
  },
  "einzelunternehmen-gruendung": {
    "seoTitle": "Einzelunternehmen gründen, Anleitung & Kosten",
    "seoDescription": "Einzelunternehmen anmelden, der schnellste Weg ins Business. Mit GewA1, Steuernummer & Konto in 1-3 Wochen, inkl. Familiengericht-Antrag für U18.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt zum angemeldeten Einzelunternehmen, mit ausgefülltem GewA1-Formular, Steuernummer und Geschäftskonto. Inklusive Spezial-Track für Minderjährige mit familiengerichtlicher Genehmigung.",
    "urgency": "Ein Einzelunternehmen ist in Tagen angemeldet, aber genau die scheinbar simplen Schritte stolpern viele: falsch ausgefülltes GewA1, vergessene Finanzamt-Anmeldung oder bei U18 ein fehlender Familiengerichts-Beschluss, der das ganze Business blockiert. Jeder Tag ohne Anmeldung ist Umsatz, den du nicht legal abrechnen kannst, und Verzug kann ein Bußgeld kosten. Geh die Anmeldung Schritt für Schritt mit GründerX und sei in Tagen statt Wochen offiziell startklar.",
    "outcomes": [
      "Angemeldetes Einzelunternehmen mit ausgefülltem GewA1 und Gewerbeschein",
      "Steuernummer und eingereichter Fragebogen zur steuerlichen Erfassung",
      "Getrenntes Geschäftskonto für saubere Buchhaltung",
      "Klärung der Kleinunternehmer-Frage nach §19 UStG",
      "Bei U18: gestellter Familiengericht-Antrag und Genehmigungs-Beschluss"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechts- oder Steuerberatung, Gewerbeamt- und Familiengericht-Anforderungen können je nach Bundesland abweichen."
  },
  "holding": {
    "seoTitle": "Holding gründen 2026, Struktur, Steuer & Kosten",
    "seoDescription": "Holding-Struktur aufbauen: Holding-GmbH + operative GmbH für ~1,5 % Steuer auf Ausschüttungen (§ 8b KStG, ab 15 % Beteiligung). Schritt für Schritt zur 2-Stufen-Struktur in 6-10 Wochen.",
    "lead": "Dieser Guide erklärt dir Schritt für Schritt, wie du eine Holding-GmbH über deiner operativen GmbH aufbaust, für rund 1,5 % Steuer auf Ausschüttungen und gezielten Vermögensaufbau in der Holding. Für Gründer, die langfristig clever strukturieren.",
    "urgency": "Eine Holding-Struktur spart bei Ausschüttungen und Exit massiv Steuern, aber nur, wenn die Reihenfolge stimmt. Wer die operative GmbH zuerst gründet und die Holding nachschiebt, verschenkt das Steuerprivileg oder löst eine Schenkungssteuer aus. Solche Fehler lassen sich später kaum noch heilen und kosten fünfstellig. Bau die zweistufige Struktur Schritt für Schritt mit GründerX in der richtigen Abfolge auf und sichere dir die steuerlichen Vorteile von Anfang an.",
    "outcomes": [
      "Eingetragene Holding-GmbH mit 25.000 € Stammkapital als Muttergesellschaft",
      "Operative GmbH, deren Anteile von der Holding gehalten werden",
      "Steuerlich optimierte 2-Stufen-Struktur mit ~1,5 % Last auf Ausschüttungen",
      "Saubere Beteiligungs-Dokumentation und Konzern-Buchhaltungs-Setup",
      "Strategie für Vermögensaufbau und Reinvestition innerhalb der Holding"
    ],
    "disclaimer": "Dieser Guide gibt strukturierte Orientierung und ersetzt keine Steuer- oder Rechtsberatung, Holding-Gestaltungen sind komplex und steuerliche Rahmenbedingungen können sich ändern."
  },
  "kleinunternehmer": {
    "seoTitle": "Kleinunternehmer-Regelung §19 UStG nutzen",
    "seoDescription": "Kleinunternehmer-Regelung clever nutzen: keine Umsatzsteuer nach §19 UStG. Saubere Anmeldung & Roadmap zur Regelbesteuerung, in 1 Woche erledigt.",
    "lead": "Dieser Guide führt dich Schritt für Schritt durch die Kleinunternehmer-Regelung nach §19 UStG, von der korrekten Anmeldung bis zur Roadmap, wann sich der Wechsel zur Regelbesteuerung lohnt. Für Gründer mit kleinem Umsatz, die es einfach halten wollen.",
    "urgency": "Die Kleinunternehmer-Regelung spart dir Umsatzsteuer-Voranmeldungen und Bürokratie, aber sie ist nicht für jeden die richtige Wahl. Wer sie blind ankreuzt, verschenkt bei hohen Anfangsinvestitionen den Vorsteuerabzug oder rutscht unbemerkt über die Umsatzgrenze und schuldet dem Finanzamt rückwirkend USt. Diese Fehler kosten bares Geld. Triff die Entscheidung Schritt für Schritt mit GründerX, mit klarer Anmeldung und einer Roadmap, die zu deinem Geschäft passt.",
    "outcomes": [
      "Korrekt im Fragebogen zur steuerlichen Erfassung gewählte §19-Option",
      "Verständnis, wann sich die Regelung lohnt, und wann nicht",
      "Rechnungs-Vorlage mit dem korrekten §19-UStG-Hinweis",
      "Überblick über die aktuellen Umsatzgrenzen und Folgen beim Überschreiten",
      "Klare Roadmap für den Wechsel zur Regelbesteuerung"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Steuerberatung, Umsatzgrenzen und Vorgaben des §19 UStG können sich ändern."
  },
  "marke-anmelden": {
    "seoTitle": "Marke anmelden 2026, DPMA, EUIPO & Kosten",
    "seoDescription": "Marke anmelden bei DPMA, EUIPO oder WIPO: Schritt für Schritt zu 10 Jahren Schutz für deine Brand ab 290 €. Inkl. Domain-Check & Watch-Setup.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du deine Marke bei DPMA, EUIPO oder international über Madrid (WIPO) anmeldest, inklusive Marken-Typ-Wahl, Domain-Check, Klassen-Auswahl und Watch-Setup. Für Brands, die ihren Namen sauber aufgesetzt schützen wollen.",
    "urgency": "Ein Markenname ohne Schutz ist offen für jeden, und im E-Commerce wird genau das ausgenutzt. Meldet ein anderer deine Brand zuerst an, kannst du Abmahnungen kassieren oder musst deinen eigenen Namen aufgeben, nachdem du Tausende in Marketing gesteckt hast. Falsch gewählte Nizza-Klassen lassen den Schutz ins Leere laufen. Sichere deine Marke Schritt für Schritt mit GründerX, sauber recherchiert, richtig klassifiziert und mit Watch-Strategie für die nächsten 10 Jahre.",
    "outcomes": [
      "Eingetragene Marke bei DPMA (290 €), EUIPO (850 €) oder Madrid (ab 653 CHF)",
      "10 Jahre Markenschutz, sauber in den richtigen Nizza-Klassen abgesichert",
      "Durchgeführte Ähnlichkeits- und Verfügbarkeits-Recherche inkl. Domain-Check",
      "Anmeldefähig vorbereitete Wort- oder Wort-Bild-Marke mit Logo-Datei",
      "Eingerichteter Marken-Watch und Strategie zur rechtserhaltenden Benutzung"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine markenrechtliche Beratung, Ähnlichkeits-Beurteilungen und Amtsanforderungen können im Einzelfall abweichen."
  },
  "shopify-launch": {
    "seoTitle": "Shopify-Store erstellen 2026, Anleitung & Kosten",
    "seoDescription": "Shopify-Store aufsetzen: Plan (ab 27 €/Monat), Steuern, Rechtstexte, LUCID, Zahlung, Versand und Tracking. Schritt für Schritt bis zur ersten Bestellung.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt vom leeren Shopify-Account zum ersten Sale, mit Zahlungs-Setup, allen DACH-Compliance-Anmeldungen, Tracking, App-Auswahl und Spar-Optionen bei der Plan-Wahl. Für angehende D2C-Brands.",
    "urgency": "Ein Shopify-Store ist schnell angelegt. Teuer werden die Details: ein Plan, der nicht zu deinem Umsatz passt, eine externe Zahlart, für die Shopify zusätzlich bis zu 2 % nimmt, fehlende Rechtstexte oder eine vergessene LUCID-Registrierung. Dieser Guide geht die Einrichtung in der Reihenfolge durch, in der du sie brauchst, mit Preisen von den offiziellen Seiten und Anbietern zum Vergleichen.",
    "outcomes": [
      "Live geschalteter Shopify-Store mit eigener Domain und Theme",
      "Zahlungsarten mit bekannten Gebühren (Shopify Payments, PayPal, Klarna)",
      "Rechtstexte, Consent-Banner und LUCID-Registrierung nach VerpackDG",
      "Versand selbst oder über einen Fulfillment-Dienstleister, mit Vergleichskriterien",
      "Ein Plan, der zu deinem Umsatz passt, mit Rechenbeispiel Basic gegen Grow"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechtsberatung, plattform- und rechtliche Anforderungen für den Online-Handel können sich ändern."
  },
  "amazon-fba-launch": {
    "seoTitle": "Amazon FBA starten 2026, Anleitung & Kosten",
    "seoDescription": "Amazon FBA mit eigener Marke starten: Produktrecherche, Sourcing, Qualitätskontrolle, Brand Registry, GPSR, LUCID, Listing, Werbung. Mit Gebühren von Amazon selbst.",
    "lead": "Dieser Guide führt dich Schritt für Schritt durch den kompletten Amazon-FBA-Launch, von Produkt-Recherche über Sourcing, Qualitätskontrolle und Versand bis zum ersten organischen Sale mit eigener Marke, A+ Content und PPC. Für Seller, die in DE/EU eine Brand aufbauen.",
    "urgency": "Bei FBA steckt das meiste Geld in der Erstbestellung. Ein Lieferant ohne Qualitätskontrolle, fehlende GPSR-Angaben, eine vergessene LUCID-Registrierung oder eine Kalkulation ohne alle Amazon-Gebühren binden Kapital, das du für Nachbestellung und Werbung brauchst. Der Guide führt durch die Schritte in der richtigen Reihenfolge, mit Gebühren von Amazons eigener Preisseite und Anbietern, die du für einzelne Schritte beauftragen kannst.",
    "outcomes": [
      "Kalkulation mit echten Amazon-Gebühren (Tarif, Verkaufsgebühr, FBA)",
      "Lieferant mit Muster, schriftlicher Spezifikation und unabhängiger Qualitätskontrolle",
      "Brand Registry mit angemeldeter Marke, A+ Content und Markenshop",
      "GTIN, LUCID nach VerpackDG und GPSR-Angaben vor dem ersten Verkauf",
      "Werbung mit Break-even-ACoS statt Bauchgefühl"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine Rechts-, Steuer- oder Compliance-Beratung, Amazon-Richtlinien und gesetzliche Pflichten können sich ändern."
  },
  "kaufland-launch": {
    "seoTitle": "Kaufland Marketplace verkaufen, Anleitung 2026",
    "seoDescription": "Auf Kaufland verkaufen: Voraussetzungen (Gewerbeschein reicht), Gebühren ab 39,95 €/Monat, Provision 7-16 %, Anbindung, Smart Pricing, Service-Kennzahlen und 9 Länder.",
    "lead": "Dieser Guide führt dich vom Händlerkonto bis zum laufenden Verkauf auf Kaufland: Voraussetzungen, Gebühren, Produktdaten, Anbindung über Portal, Datei oder Software, BuyBox mit Smart Pricing und die Service-Kennzahlen, an denen Kaufland dich misst.",
    "urgency": "Kaufland verlangt für jedes Produkt eine offizielle EAN, misst Lieferzeit, Ticketantwort und Stornos wöchentlich und berechnet die Provision auch auf die Versandkosten. Wer das vorher weiß, kalkuliert richtig und startet ohne Ärger mit den Kennzahlen. Alle Zahlen im Guide stammen von Kauflands eigenen Seiten.",
    "outcomes": [
      "Freigeschaltetes Händlerkonto (Einzelunternehmen mit Gewerbeschein reicht)",
      "Produkte mit allen Pflichtattributen, angebunden über Portal, Datei-Import oder Software",
      "BuyBox-Strategie mit Kauflands Smart Pricing",
      "Service-Kennzahlen im Ziel: 48-Stunden-Antwort, Stornos unter 1 %, Tracking ab 80 %",
      "Steuerlich sauberer Verkauf in weitere Kaufland-Länder (OSS oder lokale USt-IdNr.)"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Steuer- oder Rechtsberatung, Marktplatz-Regeln und EU-Steuerpflichten (OSS) können sich ändern."
  },
  "creator-setup": {
    "seoTitle": "Creator werden 2026, Setup, Steuer & Monetization",
    "seoDescription": "Creator-Setup 2026: Gewerbe und Fragebogen, Kleinunternehmer-Frage, Creator Rewards und YouTube-Partnerprogramm, Affiliate, Mediakit, Vertrag, Werbekennzeichnung und KSK.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt zum sauberen Creator-Setup: Gewerbe und Fragebogen, Umsatzsteuer-Entscheidung, Plattform-Programme wie TikTok Creator Rewards und YouTube-Partnerprogramm, Affiliate und TikTok Shop, Mediakit, Kooperationsvertrag, Werbekennzeichnung und Künstlersozialkasse. Für Creator, die mit Content Geld verdienen oder gerade damit anfangen.",
    "urgency": "Wer regelmäßig für Marken wirbt und dafür Geld, Provisionen oder Produkte bekommt, erzielt nach Ansicht der Finanzverwaltung Einkünfte aus Gewerbebetrieb, und das ab dem ersten Euro, nicht erst ab einer Follower-Zahl. Gratis-Produkte, die du behältst, zählen als Einnahme. Eine fehlende Werbekennzeichnung ist unlauter und kann abgemahnt werden. Und die Künstlersozialkasse führt Influencer ausdrücklich in ihrem Katalog. Mit GründerX gehst du alles in der richtigen Reihenfolge durch, mit Quellen zu jedem Schritt.",
    "outcomes": [
      "Gewerbe angemeldet und Fragebogen zur steuerlichen Erfassung abgegeben",
      "Kleinunternehmer oder Regelbesteuerung durchgerechnet, inklusive Reverse Charge bei Werbung im Ausland",
      "Plattform-Programme, Affiliate und TikTok Shop mit den aktuellen Voraussetzungen eingerichtet",
      "Mediakit mit Preisen aus deiner echten Reichweite und ein Kooperationsvertrag mit klaren Nutzungsrechten",
      "Werbekennzeichnung nach § 5a UWG, KSK geprüft und Steuer-Rücklage eingerichtet"
    ],
    "disclaimer": "Dieser Guide gibt strukturierte Orientierung und ersetzt keine Rechts- oder Steuerberatung, Kennzeichnungspflichten und Plattform-Regeln können sich ändern."
  },
  "us-llc": {
    "seoTitle": "US-LLC gründen 2026, Anleitung für Deutsche",
    "seoDescription": "US-LLC gründen (Wyoming, Delaware, New Mexico) als Gründer aus Deutschland: EIN ohne SSN, Form 5472, US-Bankkonto und die deutsche Steuerseite. Mit Gebühren Stand 12/2026.",
    "lead": "Dieser Guide führt dich durch die Gründung einer US-LLC als Nicht-US-Gründer: Bundesstaat, Registered Agent, Articles, EIN per Telefon oder Fax, Form 5472 mit Pro-forma-1120, US-Bankkonto und die Frage, wie Deutschland deine LLC besteuert.",
    "urgency": "Eine US-LLC ist schnell gegründet, die Pflichten danach unterschätzen viele. Fehlt Form 5472, drohen 25.000 $ Strafe je Formular. Und wer die LLC von Deutschland aus führt, zahlt die Steuer meist hier, egal was in den USA anfällt. Der Guide zeigt dir Formulare, Fristen, Adressen und die Kosten, die ab dem zweiten Jahr wirklich anfallen.",
    "outcomes": [
      "Registrierte US-LLC im passenden Bundesstaat, mit Gebühren für Gründung und Folgejahre im Blick",
      "EIN der IRS über Telefon, Fax oder Post, mit korrekt ausgefülltem SS-4",
      "US-Konto bei einem Anbieter, der deine Adresse akzeptiert",
      "Jährliche Form 5472 mit Pro-forma-1120 fristgerecht eingereicht (die BOI-Meldung ist für US-LLCs entfallen)",
      "Geklärte deutsche Seite: Typenvergleich, Ort der Geschäftsleitung, Meldung nach § 138 AO"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechts- oder Steuerberatung, US- und deutsche Steuer- sowie Meldepflichten sind komplex und können sich ändern."
  },
  "hk-limited": {
    "seoTitle": "Hong Kong Limited gründen, Anleitung & Steuer",
    "seoDescription": "Hong Kong Limited gründen: Gebühren der Companies Registry und IRD 2026, Company Secretary, Two-tiered Profits Tax, Offshore-Claim nach DIPN 21 und die deutsche Steuerseite.",
    "lead": "Dieser Guide führt dich durch die Gründung einer Hong Kong Limited: Name, Company Secretary, Gründung über e-Registry, Business Registration, Significant Controllers Register, Bankkonto, Profits Tax, Audit und Auflösung. Dazu die deutsche Seite, die für Gründer mit Wohnsitz in Deutschland meist entscheidet.",
    "urgency": "Eine HK-Limited kostet jedes Jahr Geld: Business Registration, Annual Return, Company Secretary und Pflicht-Audit. Steuerlich bringt sie nur etwas, wenn Geschäftsleitung und Gewinne wirklich in Hongkong liegen. Wer in Deutschland wohnt und von hier steuert, zahlt die Steuer meist in Deutschland, und ein DBA mit Hongkong gibt es nicht. Der Guide zeigt dir Gebühren, Fristen und die Prüfpunkte, bevor du gründest.",
    "outcomes": [
      "Registrierte HK-Limited mit Business Registration Certificate",
      "Company Secretary und Significant Controllers Register sauber aufgesetzt",
      "Geschäftskonto nach bestandener Prüfung",
      "Audit-Prozess für die jährliche Prüfungspflicht eingerichtet",
      "Geprüft, ob ein Offshore-Claim trägt und was die deutsche Seite (§ 10 AO, AStG, § 138 AO) dazu sagt"
    ],
    "disclaimer": "Dieser Guide gibt strukturierte Orientierung und ersetzt keine Rechts- oder Steuerberatung, HK- und deutsche Steuer-, Substanz- und Meldepflichten sind komplex und können sich ändern."
  },
  "dsgvo-shop": {
    "seoTitle": "DSGVO, AGB & Impressum für Online-Shops 2026",
    "seoDescription": "Sauber geprüfter Online-Shop: Impressum, Datenschutz, AGB, Widerruf, Cookie-Banner & AVV. Alle Pflicht-Texte in 1-2 Wochen, bevor der erste Kunde kauft.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt zu allen Pflicht-Rechtstexten für deinen Online-Shop, Impressum, Datenschutzerklärung, AGB, Widerrufsbelehrung, Cookie-Consent-Banner und AVVs mit allen Daten-Verarbeitern. Für Shop-Betreiber, die sauber geprüft starten wollen.",
    "urgency": "Im deutschen E-Commerce wird abgemahnt, bevor du den ersten Umsatz siehst, ein fehlendes Impressum, eine lückenhafte Datenschutzerklärung oder ein nicht DSGVO-konformer Cookie-Banner reichen. Eine einzige Abmahnung kostet schnell mehrere hundert bis tausend Euro plus Unterlassungserklärung, und ohne AVVs verstößt du bei jedem Tool gegen die DSGVO. Setz die Pflicht-Texte Schritt für Schritt mit GründerX auf, vollständig und sauber geprüft, bevor der erste Kunde kauft.",
    "outcomes": [
      "Vollständiges, korrektes Impressum nach §5 DDG (vormals §5 TMG)",
      "Auf deine Tools zugeschnittene Datenschutzerklärung",
      "AGB und saubere Widerrufsbelehrung mit Muster-Formular",
      "DSGVO-konformer Cookie-Consent-Banner mit Opt-in",
      "Abgeschlossene AVVs mit allen Auftragsverarbeitern"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechtsberatung, Pflichtangaben und DSGVO-Anforderungen für Online-Shops können sich ändern."
  },
  "gpsr-compliance": {
    "seoTitle": "GPSR-Compliance 2026, Pflichten, Kosten & Anleitung",
    "seoDescription": "GPSR (EU 2023/988) richtig umsetzen: EU-Responsible-Person, Risk-Assessment, Technical Doc & konforme Listings. In 2-4 Wochen sauber aufgesetzt verkaufen.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du deinen EU-Vertrieb GPSR-konform aufstellst, für Online-Händler, Hersteller und Importeure, die Produkte im EU-Markt verkaufen.",
    "urgency": "Die GPSR gilt verbindlich seit dem 13.12.2024 für jedes Produkt im EU-Markt. Fehlt eine EU-Responsible-Person oder das Risk-Assessment, drohen Listing-Sperren bei Amazon und Co., Bußgelder und im Ernstfall der Verkaufsstopp. Wer das jetzt aufschiebt, riskiert eingefrorene Umsätze mitten im laufenden Geschäft. Bring deine Compliance Schritt für Schritt mit GründerX sauber auf den Stand.",
    "outcomes": [
      "Eine benannte EU-Responsible-Person für deine Produkte (relevant für Non-EU-Seller)",
      "Ein dokumentiertes Risk-Assessment je Produkt",
      "Vollständige Technical Documentation als Nachweis",
      "Ein funktionierendes Recall- und Beschwerde-System",
      "Marketplace-konforme Listings mit allen Pflichtangaben"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Rechtsberatung, die konkreten Anforderungen können je nach Produkt und Marktplatz variieren und sich ändern."
  },
  "oss-anmeldung": {
    "seoTitle": "OSS-Anmeldung beim BZSt, Anleitung & Kosten 2026",
    "seoDescription": "One-Stop-Shop richtig anmelden: eine USt-Meldung in DE statt 27 USt-IDs. Freiwillig, relevant ab 10.000 € EU-Fernverkäufen. In 2-4 Wochen sauber registriert.",
    "lead": "Dieser Guide führt dich durch die OSS-Registrierung beim BZSt und die quartalsweise Meldung, für E-Commerce-Händler mit grenzüberschreitenden B2C-Verkäufen in der EU.",
    "urgency": "Sobald deine EU-weiten B2C-Verkäufe 10.000 € im Jahr übersteigen, bist du meldepflichtig. Ohne OSS müsstest du dich in jedem Zielland einzeln umsatzsteuerlich registrieren, und falsch abgeführte Umsatzsteuer kann teure Nachzahlungen und Säumniszuschläge auslösen. Je länger du wartest, desto mehr Quartale musst du rückwirkend korrigieren. Registrier dich Schritt für Schritt mit GründerX richtig.",
    "outcomes": [
      "Eine aktive OSS-Registrierung beim Bundeszentralamt für Steuern",
      "Eine korrekte, fristgerechte Quartalsmeldung aller EU-B2C-Verkäufe",
      "Klarheit über die Marketplace-Ausnahme (Amazon & Co. als Steuerschuldner)",
      "Ein sauberer Workflow zwischen Buchhaltung und OSS-Meldung",
      "Eine USt-konforme Grundlage für deine EU-Skalierung"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung, steuerliche Anforderungen und Schwellenwerte können sich ändern und hängen von deinem Einzelfall ab."
  },
  "pan-eu-fba": {
    "seoTitle": "Pan-EU FBA einrichten 2026: Länder, USt & Kosten",
    "seoDescription": "Amazon Pan-EU aufsetzen: neun EU-Shops, Lager in mindestens zwei Ländern, USt-Registrierung je Lagerland, OSS, ZM, Intrastat, EPR. Pan-EU, EFN oder Programm Mitteleuropa?",
    "lead": "Dieser Guide erklärt die Pan-EU-Einrichtung mit allem, was steuerlich und rechtlich dazugehört: welche Länder Amazon anbietet, welche Registrierungen du brauchst, welche Meldungen anfallen und wann EFN oder das Programm Mitteleuropa die einfachere Wahl ist.",
    "urgency": "Sobald Amazon deine Ware in einem anderen Land lagert, bist du dort umsatzsteuerpflichtig. OSS hilft dabei nur teilweise: lokale Verkäufe und Umlagerungen brauchen eigene Meldungen. Seit September 2026 verlangt Amazon für Pan-EU zudem ein aktives Angebot in den Niederlanden. Der Guide zeigt die Reihenfolge, in der du das sauber aufsetzt.",
    "outcomes": [
      "Begründete Wahl zwischen Pan-EU, EFN und Programm Mitteleuropa",
      "USt-Registrierung in jedem Lagerland, ohne unnötigen Fiskalvertreter",
      "Klare Trennung der Meldungen: lokal, OSS, ZM, Intrastat",
      "Übersetzte Listings mit Suchbegriffen je Land",
      "EPR-Pflichten (Verpackung, Elektro, Batterien) je Verkaufsland erfüllt"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Steuer- oder Rechtsberatung, USt-Pflichten und Amazon-Vorgaben unterscheiden sich je Land und können sich ändern."
  },
  "tiktok-shop-starten": {
    "seoTitle": "TikTok Shop starten 2026, Anmeldung & Pflichten",
    "seoDescription": "TikTok Shop in Deutschland starten: Gewerbe, Steuernummer, Registrierungsweg, LUCID, WEEE, Plattform-Meldung und Affiliate-Provisionen, Schritt für Schritt.",
    "lead": "Dieser Guide bringt dich in der richtigen Reihenfolge zum ersten Verkauf oder zur ersten Provision im TikTok Shop, Gewerbe, Fragebogen, der passende Registrierungsweg, Produktpflichten und eine saubere Buchhaltung inklusive. Für Verkäufer:innen, Creator-Affiliates und alle, die beides machen.",
    "urgency": "TikTok Shop läuft in Deutschland seit März 2025, laut TikTok sind über 25.000 Verkäufer:innen aktiv. TikTok berechnet 9 % Provision auf abgeschlossene Bestellungen, neue Shops können bis zu 60 Tage 4 % bekommen. Wer ohne Steuernummer, ohne LUCID-Registrierung oder mit dem falschen Registrierungsweg startet, bleibt in der Verifizierung hängen oder darf betroffene Produkte gar nicht anbieten. Und ab 30 Verkäufen oder 2.000 € im Jahr meldet die Plattform deine Umsätze ans Bundeszentralamt für Steuern. Bau dein Setup mit GründerX Schritt für Schritt, bevor das erste Video viral geht.",
    "outcomes": [
      "Gewerbe und Steuernummer, und der richtige Registrierungsweg bei TikTok",
      "Erledigte Produktpflichten: LUCID, bei Elektro WEEE, Produktsicherheit",
      "Klare Kleinunternehmer-Entscheidung",
      "Creator-Affiliates und eigene Provisionen sauber erfasst",
      "Verkäufe, Gebühren und Provisionen getrennt gebucht"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Steuer- oder Rechtsberatung, TikTok-Richtlinien und Registrierungsvoraussetzungen können sich ändern."
  },
  "tiktok-shop-launch": {
    "seoTitle": "TikTok Shop Launch 2026, Anleitung für Brands",
    "seoDescription": "TikTok Shop für Marken: Registrierung ohne Handelsregister, Listings mit GPSR-Angaben, Shop-Tab, LIVE-Shopping, Creator-Affiliates und Spark Ads. 9 % Provision einkalkuliert.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt zum aktiven TikTok Shop für deine Marke: Registrierung, Produkt-Listings mit allen Pflichtangaben, Shop-Tab, LIVE-Shopping, Creator-Affiliates und Spark Ads. Für Marken, Händler mit eigenen Produkten und Creator mit eigenem Sortiment.",
    "urgency": "TikTok Shop gibt es in Deutschland seit März 2025. TikTok berechnet 9 % Provision auf abgeschlossene Bestellungen, dazu kommt die Provision für Creator, die du selbst festlegst. Wer das nicht einrechnet, verkauft mit Verlust. Und für Produkte im TikTok Shop gelten dieselben Pflichten wie überall: LUCID, GPSR, bei Elektro WEEE. Mit GründerX gehst du Registrierung, Listings, LIVE und Creator-Programm in der richtigen Reihenfolge durch.",
    "outcomes": [
      "Verifizierter TikTok-Shop-Account mit aktivem Shop-Tab",
      "Produkt-Listings mit EAN, Video und GPSR-Angaben",
      "LIVE-Shopping mit festem Ablauf und Terminen",
      "Creator-Affiliate-Programm mit Provision aus deiner echten Marge",
      "Spark Ads mit Testbudget und klarer Kennzahl"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung, TikTok-Shop-Richtlinien, Gebühren und Verfügbarkeit in einzelnen Ländern können sich jederzeit ändern."
  },
  "email-marketing-stack": {
    "seoTitle": "Email-Marketing-Stack aufbauen 2026, Anleitung",
    "seoDescription": "Klaviyo, MailerLite oder Brevo aufsetzen: Welcome, Cart-Recovery & Win-Back DSGVO-konform. 20-40 % vom DTC-Umsatz aus Email in 2-4 Wochen.",
    "lead": "Dieser Guide zeigt dir den Aufbau eines kompletten Email-Stacks mit allen wichtigen Flows, für D2C-Shops und Online-Händler, die wiederkehrenden Umsatz aus E-Mail holen wollen.",
    "urgency": "Bei vielen D2C-Brands kommen 20-40 % des Umsatzes aus Email, jeder Tag ohne automatisierte Flows ist verschenkter Umsatz aus Traffic, den du längst bezahlt hast. Verlassene Warenkörbe und kalte Leads gehen ohne Welcome- und Cart-Recovery-Strecke dauerhaft verloren. Und ein nicht DSGVO-konformes Setup kann zur Abmahnung werden. Bau deinen Stack Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Ein aktiver Email-Anbieter mit verifizierter Domain und Tracking",
      "Welcome-, Cart-Recovery- und Browse-Abandonment-Flows live",
      "Post-Purchase- und Win-Back-Strecken zur LTV-Steigerung",
      "Ein DSGVO-konformes Opt-in mit Double-Opt-in und Pop-up",
      "Ein wiederholbarer Newsletter-Prozess mit Segmentierung"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Rechtsberatung, datenschutzrechtliche Anforderungen können sich ändern und hängen von deinem Einzelfall ab."
  },
  "buchhaltung-setup": {
    "seoTitle": "Buchhaltung-Setup 2026: Lexoffice, sevDesk, DATEV",
    "seoDescription": "Buchhaltungstool wählen & einrichten: Bank-Sync, GoBD-Belege, USt-VA & E-Rechnung. Lexoffice vs. sevDesk vs. DATEV in 1-3 Wochen startklar.",
    "lead": "Dieser Guide hilft dir bei Tool-Wahl und Einrichtung deiner Buchhaltung samt Bank-Sync und StB-Anbindung, für Gründer, Solo-Selbstständige und kleine Teams.",
    "urgency": "Belege im Schuhkarton und Excel-Listen sind nicht GoBD-konform und kosten dich bei jeder Betriebsprüfung Nerven und Geld. Seit 2025 gilt zudem die E-Rechnungs-Pflicht im B2B, wer nicht empfangs- und revisionsfähig aufgestellt ist, gerät schnell in Verzug. Je länger du das aufschiebst, desto teurer wird die nachträgliche Migration. Richte dein System Schritt für Schritt mit GründerX ein.",
    "outcomes": [
      "Ein passendes Buchhaltungstool für deine Unternehmensgröße",
      "Automatischer Bank-Sync mit zugeordneten Transaktionen",
      "GoBD-konforme, revisionssichere Belegerfassung",
      "USt-Voranmeldung per Export und sauberer StB-Schnittstelle",
      "Ein Setup, das die E-Rechnungs-Pflicht ab 2025 erfüllt"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung, buchhalterische und gesetzliche Anforderungen können sich ändern und hängen von deinem Einzelfall ab."
  },
  "wegzugsbesteuerung": {
    "seoTitle": "Wegzugsbesteuerung § 6 AStG: Wegzug mit GmbH-Anteilen",
    "seoDescription": "Wegzugsteuer bei GmbH-Anteilen ab 1 %: wer betroffen ist, wie die Steuer berechnet wird, sieben zinslose Jahresraten, Rückkehrregel und typische Fehler. Gesetzesstand 12/2026.",
    "lead": "Dieser Guide erklärt § 6 AStG für Gesellschafter, die aus Deutschland wegziehen wollen: wer betroffen ist, wie die Steuer berechnet wird, wie die Ratenzahlung funktioniert und welche Gestaltungen Berater prüfen.",
    "urgency": "Wer mit GmbH-Anteilen ab 1 % auswandert, wird so besteuert, als hätte er die Anteile verkauft. Bei einer wertvollen Firma sind das schnell sechsstellige Beträge ohne einen Euro Verkaufserlös. Die Steuer lässt sich auf sieben zinslose Jahresraten verteilen, meist nur gegen Sicherheit. Gestaltungen brauchen Vorlauf und einen Berater, der UmwStG und AStG zusammen kennt.",
    "outcomes": [
      "Klarheit, ob § 6 AStG dich betrifft",
      "Eine nachvollziehbare Berechnung der Steuer für deinen Fall",
      "Ein vorbereiteter Antrag auf sieben Jahresraten mit Plan für die Sicherheit",
      "Ein sauberer Wohnsitzwechsel, der die unbeschränkte Steuerpflicht wirklich beendet",
      "Eine Liste der Gestaltungsfragen für deinen Steuerberater"
    ],
    "disclaimer": "Dieser Guide bietet ausschließlich Orientierung und ersetzt keine individuelle Steuer- oder Rechtsberatung, internationale Steuerregeln sind komplex und können sich ändern."
  },
  "mitarbeiter-beteiligung": {
    "seoTitle": "Mitarbeiterbeteiligung 2026: VSOP, ESOP & Anteile",
    "seoDescription": "Talente halten ohne Cash: Virtual Stock, ESOP oder echte Anteile mit Vesting & §19a EStG. Beteiligungsprogramm in 4-8 Wochen aufsetzen.",
    "lead": "Dieser Guide vergleicht VSOP, ESOP und echte Anteile und führt dich durch die Umsetzung, für Startup-Gründer, die Talente langfristig binden wollen.",
    "urgency": "Gute Leute bleiben, wenn sie am Erfolg beteiligt sind, ohne Beteiligungsmodell verlierst du Schlüsselpersonen an besser strukturierte Wettbewerber. Ein schlecht aufgesetztes Programm kann dagegen ungewollte Steuerlast beim Mitarbeiter (Dry-Income) oder juristische Streitfälle auslösen. Das Zukunftsfinanzierungsgesetz und §19a EStG bieten 2026 echte Vorteile, wenn du sie richtig nutzt. Setz dein Programm Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Eine fundierte Wahl zwischen VSOP, ESOP und echten Anteilen",
      "Ein klarer Vesting-Schedule mit Cliff und Bad-Leaver-Regeln",
      "Eine steuerlich optimierte Struktur (§19a EStG / ZuFinG)",
      "Saubere juristische Dokumentation des Programms",
      "Ein verständliches Modell, das du Kandidaten erklären kannst"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechts- oder Steuerberatung, die Regeln zur Mitarbeiterbeteiligung sind komplex und können sich ändern."
  },
  "co-founder-agreement": {
    "seoTitle": "Co-Founder-Agreement: Equity, Vesting & Konflikte",
    "seoDescription": "Founder-Streit vermeiden: Equity-Split, 4-Jahres-Vesting, Cliff & Bad-Leaver sauber regeln. Co-Founder-Agreement in 2-4 Wochen aufsetzen.",
    "lead": "Dieser Guide führt dich durch ein wasserdichtes Co-Founder-Agreement mit Equity, Vesting und Konfliktregeln, für Gründerteams, die vor dem Wachstum klare Verhältnisse schaffen wollen.",
    "urgency": "Founder-Streit ist einer der häufigsten Startup-Killer, ohne klares Agreement kann ein aussteigender Mitgründer mit voller Equity gehen und deine Cap-Table für jeden Investor unbrauchbar machen. Solche Konflikte lassen sich im Nachhinein kaum noch fair lösen. Genau deshalb regelst du Vesting, Cliff und Exit-Klauseln, solange das Verhältnis noch gut ist. Setz euer Agreement Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Ein fair begründeter Equity-Split zwischen den Gründern",
      "Ein 4-Jahres-Vesting mit Cliff für alle Beteiligten",
      "Saubere Good-Leaver- und Bad-Leaver-Klauseln",
      "Drag-Along- und Tag-Along-Regelungen für den Exit-Fall",
      "Ein definierter Mechanismus zur Konfliktlösung"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung, die konkrete Ausgestaltung sollte juristisch geprüft werden und hängt von eurer Rechtsform ab."
  },
  "foerderung-stipendium": {
    "seoTitle": "Förderungen für Gründer: KfW, EXIST & INVEST 2026",
    "seoDescription": "Bis zu 250k+ € Förder-Cash sichern: KfW-StartGeld, EXIST, INVEST & Länderstipendien, meist non-dilutiv. Anträge Schritt für Schritt stellen.",
    "lead": "Dieser Guide zeigt dir, welche Förderprogramme zu dir passen und wie du sie beantragst, für Gründer, die Cash-Runway ohne Anteilsverlust aufbauen wollen.",
    "urgency": "Viele Förderprogramme sind non-dilutiv, du bekommst Kapital, ohne Anteile abzugeben. Programme wie EXIST oder INVEST haben jedoch enge Fristen und Voraussetzungen, und nach der Gründung oder dem ersten Umsatz bist du oft schon raus. Wer zu spät beantragt, lässt fünf- bis sechsstellige Beträge liegen. Bau deinen Förder-Stack Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Eine Übersicht der für dich relevanten Förderprogramme",
      "Geklärte Förderfähigkeit und Timing je Programm",
      "Gestellte Anträge für KfW, EXIST, INVEST und Co.",
      "Mehr Cash-Runway ohne Verwässerung deiner Anteile",
      "Klarheit über Reporting- und Verwendungs-Pflichten"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung, Förderbedingungen, Fristen und Programme ändern sich regelmäßig und sind im Einzelfall mit der jeweiligen Förderstelle zu klären."
  },
  "vc-pitch-deck": {
    "seoTitle": "VC-Runde vorbereiten: Pitch-Deck & Term-Sheet 2026",
    "seoDescription": "Series-A-ready werden: Pitch-Deck, Cap-Table, Datenraum & Term-Sheet-Basics. Von der Vorbereitung bis zum Closing Schritt für Schritt.",
    "lead": "Dieser Guide bereitet dich auf eine VC-Runde vor, von Pitch-Deck über Cap-Table und Datenraum bis Term-Sheet, für Gründer, die institutionelles Kapital aufnehmen wollen.",
    "urgency": "Investoren entscheiden in Minuten, ein schwaches Deck oder eine unsaubere Cap-Table killt dein Investment, bevor es ein Gespräch gibt. Schlecht verhandelte Term-Sheet-Klauseln kosten dich später Kontrolle und Anteile, die du nicht zurückbekommst. Wer unvorbereitet in Gespräche geht, verbrennt Investoren-Kontakte, die endlich sind. Mach deine Runde Schritt für Schritt mit GründerX startklar.",
    "outcomes": [
      "Ein überzeugendes Pitch-Deck mit den 12 Kern-Slides",
      "Eine saubere Cap-Table in einem geeigneten Tool",
      "Ein vorbereiteter, strukturierter Datenraum",
      "Eine recherchierte, passende Investorenliste",
      "Verständnis der wichtigsten Term-Sheet-Standards"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung, Term-Sheets und Beteiligungsverträge sollten vor Unterschrift juristisch geprüft werden."
  },
  "performance-marketing-stack": {
    "seoTitle": "Performance-Marketing-Stack 2026: Meta, TikTok, Google",
    "seoDescription": "Ad-Accounts, Pixel, CAPI, server-side Tracking, GA4 & Attribution sauber aufsetzen. Foundation für skalierbaren Ad-Spend in 3-6 Wochen.",
    "lead": "Dieser Guide bringt dir den kompletten Performance-Stack inklusive Tracking und Attribution bei, für D2C-Brands und Performance-Marketer, die skalierbaren Ad-Spend fahren wollen.",
    "urgency": "Ohne sauberes Server-Side-Tracking und CAPI verlierst du durch iOS-Restriktionen und Adblocker einen relevanten Teil deiner Conversion-Signale, und blinde Algorithmen verbrennen Budget. Jeder Euro Ad-Spend auf einem fehlerhaften Setup ist schlechter optimiert als nötig. Je länger du mit lückenhaftem Tracking skalierst, desto teurer wird der spätere Umbau. Bau deinen Stack Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Eingerichtete Ad-Accounts in Meta, TikTok und Google",
      "Pixel, Conversion-API und server-side GTM live",
      "Sauber konfiguriertes GA4 mit relevanten Events",
      "Ein Attribution-Tool für ehrliche Kanal-Bewertung",
      "Ein Reporting-Dashboard als Entscheidungsgrundlage"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung, Tracking-Setups müssen DSGVO-konform mit Einwilligung umgesetzt werden, und Plattform-Vorgaben können sich ändern."
  },
  "hiring-erste-10": {
    "seoTitle": "Erste 10 Mitarbeiter einstellen, Anleitung 2026",
    "seoDescription": "Recruiting, Verträge & Onboarding sauber aufgesetzt aufsetzen: Stellenanzeige, ATS, Probezeit & Onboarding. Skalierbarer Hiring-Prozess für die ersten Hires.",
    "lead": "Dieser Guide baut dir einen skalierbaren Hiring-Prozess von der Stellenanzeige bis zum Onboarding, für Gründer, die ihre ersten 10 Mitarbeiter sauber aufgesetzt einstellen.",
    "urgency": "Deine ersten Hires prägen die Kultur und entscheiden über dein Wachstum, eine Fehlbesetzung kostet schnell ein Vielfaches eines Jahresgehalts an Zeit, Geld und Momentum. Fehlerhafte Arbeitsverträge oder falsch gehandhabte Probezeiten können zu teuren arbeitsrechtlichen Streitfällen führen. Ohne strukturierten Prozess wird jeder Hire zur Improvisation. Bau deinen Recruiting-Prozess Schritt für Schritt mit GründerX auf.",
    "outcomes": [
      "Wiederverwendbare Stellenanzeigen-Templates",
      "Ein eingerichtetes ATS für deinen Bewerber-Funnel",
      "Geprüfte Vertrags-Templates inklusive Probezeit-Regeln",
      "Klarheit über die wichtigsten arbeitsrechtlichen Pflichten",
      "Ein strukturiertes, wiederholbares Onboarding"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung, Arbeitsverträge und arbeitsrechtliche Vorgaben sollten im Einzelfall juristisch geprüft werden."
  },
  "cashflow-forecasting": {
    "seoTitle": "Cashflow-Forecasting: 13-Wochen-Plan & Runway",
    "seoDescription": "Cashflow-Forecasting für Founder: 13-Wochen-Plan, Burn-Rate und Runway in 1-2 Wochen aufsetzen. Frühwarn-System gegen Liquiditäts-Krisen.",
    "lead": "Dieser Guide zeigt dir, wie du einen aktiv geführten 13-Wochen-Cashflow-Forecast mit Burn-Rate- und Runway-Tracking aufbaust. Für Founder, E-Commerce und Solo-Selbstständige, die ihre Liquidität im Griff behalten wollen.",
    "urgency": "Rund 80 % der Startup-Failures sind Cashflow- statt Markt-Probleme - und das Geld wird meist still knapp, lange bevor du es merkst. Wer erst beim leeren Konto rechnet, verhandelt aus der Schwäche und zahlt teure Brückenkredite oder verschenkt Anteile. Bau dir das Frühwarn-System jetzt auf, solange du noch Optionen hast. Mit GründerX gehst du Schritt für Schritt durch Setup und laufendes Tracking.",
    "outcomes": [
      "Aktiv geführter 13-Wochen-Cashflow-Forecast als zentrale Steuerungsbasis",
      "Monatliches Burn-Rate-Tracking und transparente Runway-Visibility in Monaten",
      "Frühwarn-System, das Liquiditäts-Engpässe Wochen im Voraus sichtbar macht",
      "Klare Entscheidungsgrundlage für Hiring, Ausgaben und den nächsten Funding-Zeitpunkt",
      "Verhandlungsstärke gegenüber Investoren und Banken durch belastbare Zahlen"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine individuelle Steuer- oder Finanzberatung; Tools und Marktbedingungen können sich ändern."
  },
  "insurance-stack": {
    "seoTitle": "Insurance-Stack für Startups: D&O, Cyber & BU",
    "seoDescription": "Versicherungs-Check für Gründer: D&O, Cyber, Produkthaftpflicht und BU in 2-4 Wochen passend bündeln und vor existenzbedrohenden Risiken schützen.",
    "lead": "Dieser Guide hilft dir, ein risiko-angepasstes Versicherungs-Paket aus D&O, Cyber, Produkthaftpflicht, Berufshaftpflicht und BU zusammenzustellen. Für Gründer und Solo-Selbstständige, die sich gegen existenzbedrohende Risiken absichern wollen.",
    "urgency": "Ein einziger Produktfehler, Datenleck oder Haftungsfall kann dich privat in den Ruin treiben - besonders ohne D&O- oder Produkthaftpflicht. Wer erst nach dem Schaden vergleicht, ist nicht versichert und bleibt auf den Kosten sitzen. Schließe Lücken jetzt, bevor das Risiko teuer wird. Mit GründerX prüfst du Schritt für Schritt, welche Policen du wirklich brauchst und welche nicht.",
    "outcomes": [
      "Risiko-angepasstes Versicherungs-Paket statt teurer Über- oder gefährlicher Unterversicherung",
      "D&O-Schutz für persönliche Manager-Haftung, besonders ab Series A relevant",
      "Cyber- und Produkthaftpflicht passend zu deinem Geschäftsmodell abgesichert",
      "Berufshaftpflicht und BU als Absicherung deiner Person und Arbeitskraft",
      "Überblick über realistische Beiträge und Sparpotenzial durch Vergleich"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Versicherungs- oder Rechtsberatung; Tarife, Deckungen und Anforderungen können sich ändern."
  },
  "logistik-3pl": {
    "seoTitle": "Logistik skalieren: Self-Ship zu 3PL & Multi-Lager",
    "seoDescription": "Logistik-Skalierung für E-Commerce: von DIY-Versand zu 3PL und Multi-Warehouse. In 4-12 Wochen auf 1.000+ Bestellungen/Tag vorbereiten.",
    "lead": "Dieser Guide zeigt dir, wie du deine Logistik vom Self-Ship über einen 3PL-Partner bis zum Multi-Warehouse für EU und US skalierst. Für E-Commerce- und D2C-Founder, die wachsen, ohne im Versand zu ersticken.",
    "urgency": "Ab etwa 30-50 Bestellungen am Tag frisst dich der eigene Versand auf - Zeit, die du fürs Wachstum brauchst. Wer den 3PL-Wechsel verschleppt, riskiert verspätete Lieferungen, schlechte Reviews und verbrannte Skalierungs-Chancen im Peak. Plane die Integration jetzt, statt mitten im Hype zu improvisieren. Mit GründerX gehst du den Aufbau Schritt für Schritt durch.",
    "outcomes": [
      "Skalierbare Logistik vom DIY-Versand bis zu 1.000+ Bestellungen pro Tag",
      "3PL-Partner integriert und sauber an deinen Shop angebunden",
      "Multi-Warehouse-Setup für EU und US mit kürzeren Lieferzeiten",
      "Automatisierte Versand-Labels und ein funktionierendes Retoure-System",
      "B2B/B2C-Mix-fähige Prozesse, die mit deinem Umsatz mitwachsen"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine individuelle Rechts- oder Steuerberatung; Anbieter, Konditionen und Zoll-Anforderungen können sich ändern."
  },
  "seo-ecommerce": {
    "seoTitle": "SEO für E-Commerce: Technical, Content & Backlinks",
    "seoDescription": "E-Commerce-SEO als Skalierungs-Hebel: Technical-SEO, Schema, Content und Backlinks aufbauen. Bei reifen Brands 30-50 % vom Umsatz aus Google.",
    "lead": "Dieser Guide führt dich durch Technical-SEO, Schema-Markup, Content-Strategie und Backlink-Aufbau für deinen Shop. Für E-Commerce- und D2C-Founder, die organischen Traffic als langfristigen Wachstumshebel nutzen wollen.",
    "urgency": "Bei reifen DTC-Brands kommen oft 30-50 % vom Umsatz aus Google - aber SEO braucht 12-24 Monate Vorlauf, bis es trägt. Wer zu spät startet, bleibt dauerhaft von teurem Paid-Traffic abhängig und zahlt jeden Klick aufs Neue. Lege das Fundament jetzt, damit der Effekt eintritt, wenn du ihn brauchst. Mit GründerX arbeitest du dich strukturiert durch Technical, Content und Backlinks.",
    "outcomes": [
      "Technisch sauberer Shop ohne Crawling-, Index- und Ladezeit-Bremsen",
      "Schema-Markup für Rich-Results und bessere Klickraten in der Suche",
      "Content-Strategie mit konkretem Plan für 50+ Blog-Artikel",
      "Aktiver Backlink-Aufbau, der deine Domain-Autorität wachsen lässt",
      "Wachsender organischer Traffic-Kanal, der Paid-Abhängigkeit senkt"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung; Ranking-Ergebnisse sind nicht vorhersagbar und Google-Algorithmen sowie Best Practices können sich jederzeit ändern."
  },
  "b2b-saas-spezifika": {
    "seoTitle": "B2B-SaaS: Pricing, Customer-Success & Enterprise",
    "seoDescription": "B2B-SaaS für DACH aufsetzen: Pricing-Tiers, MRR-Tracking, Customer-Success und Enterprise-Sales mit MEDDIC in 8-16 Wochen live bringen.",
    "lead": "Dieser Guide zeigt dir die SaaS-Spezifika für den DACH-Markt: Pricing-Tiers, Subscriptions, MRR-Tracking, Customer-Success-Prozess und Enterprise-Sales mit MEDDIC. Für B2B-SaaS-Founder, die professionell skalieren wollen.",
    "urgency": "Falsch gesetzte Pricing-Tiers und fehlender Customer-Success kosten dich planbar MRR durch Churn - und im Enterprise-Deal scheiterst du ohne sauberen Procurement-Prozess oft erst beim Einkauf. Wer das spät nachzieht, verbrennt Pipeline und Vertrauen bei großen Kunden. Bau den Stack jetzt richtig auf. Mit GründerX gehst du Pricing, Success und Sales Schritt für Schritt durch.",
    "outcomes": [
      "Durchdachte Pricing-Tiers und Stripe-Subscriptions live im Einsatz",
      "MRR-, Churn- und Retention-Tracking als Steuerungs-Cockpit",
      "Strukturierter Customer-Success-Prozess gegen vermeidbaren Churn",
      "Enterprise-Sales-Pipeline mit MEDDIC-Framework für größere Deals",
      "Auf den DACH-Markt zugeschnittene Procurement- und Vertrags-Basics"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine individuelle Rechts- oder Steuerberatung; Tools, Gebühren und Marktstandards können sich ändern."
  },
  "patente-schutzrechte": {
    "seoTitle": "Patent, Gebrauchsmuster & Design anmelden (DPMA)",
    "seoDescription": "Gewerbliche Schutzrechte sichern: Patent, Gebrauchsmuster und Design beim DPMA, EPA oder WIPO anmelden. IP-Strategie vom Sofort-Schutz bis EP-Patent.",
    "lead": "Dieser Guide führt dich durch Patent, Gebrauchsmuster und Design als gewerbliche Schutzrechte - von der Recherche über die Anmeldung bei DPMA, EPA oder WIPO bis zur kombinierten IP-Strategie. Für Gründer mit eigener Technik oder eigenem Produktdesign.",
    "urgency": "Patentschutz gilt nur für Neues - sobald du deine Erfindung öffentlich zeigst oder verkaufst, ist sie oft nicht mehr schützbar. Wer zu spät anmeldet, verliert den Schutz an Wettbewerber, die schneller waren. Sichere deine Idee, bevor du sie zeigst, und nutze das Gebrauchsmuster als Sofort-Schutz. Mit GründerX gehst du Recherche und Anmeldung strukturiert durch.",
    "outcomes": [
      "Patent-Recherche, die teure Doppel- und Fehl-Anmeldungen vermeidet",
      "Gebrauchsmuster als schneller Sofort-Schutz für deine Erfindung",
      "Patent-Anmeldung bei DPMA, EPA oder WIPO sauber vorbereitet",
      "Design-Anmeldung zum Schutz der Optik deines Produkts",
      "Kombinierte IP-Strategie aus Schutzrechten und Marken (siehe marke-anmelden)"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine patentanwaltliche Beratung; Gebühren, Fristen und Schutzvoraussetzungen können sich ändern."
  },
  "ma-sell-side": {
    "seoTitle": "M&A Sell-Side: Exit vorbereiten & Firma verkaufen",
    "seoDescription": "Unternehmen verkaufen: Sell-Side-Prozess von Vendor-DD über Information Memorandum bis SPA-Signing. Strukturierter Exit in 6-18 Monaten.",
    "lead": "Dieser Guide führt dich durch den Sell-Side-Prozess: Exit-Readiness-Audit, Käufer-Liste, Vendor-DD-Paket, Information Memorandum, Term-Sheet und SPA-Verhandlung bis zum Closing. Für Founder, die ihren Exit professionell vorbereiten.",
    "urgency": "Ein Firmenverkauf zieht sich oft über viele Monate. Schlecht vorbereitete Zahlen, Verträge oder Cap Table drücken den Preis oder kippen den Deal in der Due Diligence. Und wer erst kurz vor dem Verkauf an eine Holding denkt, ist zu spät dran. Der Guide geht den Prozess mit dir Schritt für Schritt durch.",
    "outcomes": [
      "Exit-Readiness-Audit, das Deal-Breaker früh aufdeckt und behebt",
      "Strukturierte Käufer-Liste und gezielte Ansprache statt Zufallstreffer",
      "Vendor-DD-Paket und Information Memorandum, die im Due-Diligence-Prozess bestehen",
      "Term-Sheet- und SPA-Verhandlung mit klarer Strategie geführt",
      "Geordnetes Closing ohne böse Überraschungen in letzter Minute"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine M&A-, rechts- oder steuerberatende Begleitung; Marktbedingungen und Anforderungen können sich ändern."
  },
  "crowdfunding-token": {
    "seoTitle": "Crowdfunding oder Token-Launch: Finanzierung ohne VC",
    "seoDescription": "Equity-Crowdfunding, Reward-Crowdfunding oder Token nach MiCA: Regeln, Grenzen (5 Mio €, 6 Mio €, 8 Mio €), Gebühren und Pflichtdokumente im Vergleich.",
    "lead": "Dieser Guide hilft dir, zwischen Equity-Crowdfunding, Reward-Crowdfunding und einem Token-Launch zu wählen und den gewählten Weg sauber vorzubereiten. Für Gründer, die Kapital von vielen Unterstützern statt von einem Investor holen wollen.",
    "urgency": "Jede der drei Formen hat eigene Regeln: Beim Equity-Crowdfunding entscheidet das Instrument über Informationsblatt und Obergrenze, beim Reward-Crowdfunding wird Umsatzsteuer schon auf die Vorauszahlungen fällig, und ein Token braucht nach MiCA ein Whitepaper, für dessen Angaben du haftest. Wer das erst nach dem Start merkt, muss Kampagnen anpassen oder stoppen. Der Guide zeigt dir für jeden Weg die Pflichten, die Gebühren der Plattformen und die Dokumente, bevor du Geld einsammelst.",
    "outcomes": [
      "Begründete Wahl zwischen Equity, Reward und Token",
      "Überblick über Obergrenzen: ECSP 5 Mio €, § 2a VermAnlG 6 Mio €, WIB 8 Mio €",
      "Plattformgebühren durchgerechnet (Companisto, Startnext, Kickstarter)",
      "Pflichtdokumente je Weg: Informationsblatt oder MiCA-Whitepaper",
      "Plan für Berichte und Lieferung nach der Finanzierung"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Kapitalmarkt- und Kryptorecht ändern sich, Gebühren der Plattformen ebenfalls (Stand 12/2026)."
  },
  "elster-fse-fillout": {
    "seoTitle": "ELSTER FsE ausfüllen: Fragebogen steuerliche Erfassung",
    "seoDescription": "ELSTER-Fragebogen zur steuerlichen Erfassung selbst ausfüllen: Sektion für Sektion zu Steuernummer und USt-ID - in 2-4 Stunden, ohne teure Tools.",
    "lead": "Dieser Guide führt dich Sektion für Sektion durch den ELSTER-Fragebogen zur steuerlichen Erfassung (FsE) - mit optimierten Vorauszahlungen und richtiger USt-Strategie. Für Einzelunternehmer und Freiberufler, die den FsE ohne Lexware oder sevDesk selbst meistern wollen.",
    "urgency": "Der FsE entscheidet über Kleinunternehmer-Status, Ist- oder Soll-Versteuerung und deine Vorauszahlungen - Fehler hier verfolgen dich oft über Jahre und kosten unnötig Liquidität. Wer planlos ausfüllt, riskiert zu hohe Vorauszahlungen oder eine ungünstige USt-Wahl. Geh jetzt strukturiert durch jede Sektion. Mit GründerX füllst du den FsE Schritt für Schritt sauber aus.",
    "outcomes": [
      "Korrekt eingereichter FsE ohne typische Anfänger-Fehler",
      "Bewusste Wahl zwischen Kleinunternehmer-Regelung und Regelbesteuerung",
      "Optimierte Vorauszahlungen, die deine Liquidität schonen",
      "Richtige USt-Strategie inkl. Ist-Versteuerung wo sinnvoll",
      "Steuernummer und USt-ID am Ende des Prozesses erhalten"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Steuerberatung; Formulare, Felder und steuerliche Anforderungen können sich ändern."
  },
  "brand-owner-d2c-setup": {
    "seoTitle": "Brand-Owner & D2C: Komplett-Setup für eigene Brand",
    "seoDescription": "Eigene Marke aufbauen: Rechtsform und Holding, Marke beim DPMA ab 290 €, Produktpflichten (GPSR, LUCID, WEEE, CPNP), Shop, Amazon Markenregistrierung, Marketing und Logistik.",
    "lead": "Dieser Guide orchestriert den kompletten Brand-Owner-Stack: Rechtsform, IP-Schutz, Produkt-Compliance, eigener Shop und Performance-Marketing samt Logistik. Für Founder, die eine eigene Brand aufbauen und direkt an Endkunden verkaufen wollen.",
    "urgency": "Beim Aufbau einer eigenen Marke hängt alles zusammen. Ein Name ohne Markenrecherche kann nach dem Launch Verpackung und Listings kosten. Ohne LUCID- oder WEEE-Registrierung dürfen betroffene Produkte nicht angeboten werden. Und wer die Holding erst später einzieht, läuft in eine Sperrfrist von sieben Jahren. Mit GründerX gehst du von der Rechtsform bis zur Logistik Schritt für Schritt durch.",
    "outcomes": [
      "Passende Rechtsform, Holding-Frage mit Steuerberater geklärt",
      "Marke und ggf. Design angemeldet, Amazon Markenregistrierung möglich",
      "Produktpflichten erledigt, bevor du verkaufst",
      "Eigener Shop mit Rechtstexten, Zahlarten und Messung",
      "Logistik, die vom Selbstversand bis zum Fulfillment-Dienstleister mitwächst"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Rechts- oder Steuerberatung; Compliance-Vorgaben und Plattform-Anforderungen können sich ändern."
  },
  "reseller-marketplace-setup": {
    "seoTitle": "Reseller & Marketplace-Arbitrage: Komplett-Setup",
    "seoDescription": "Reseller-Setup für Amazon, eBay, Kaufland und OTTO: Kleinunternehmer-Rechnung, Warenwirtschaft, Repricing, OSS, Bezugsquellen mit Rechnung und Kapitalumschlag.",
    "lead": "Dieser Guide führt dich durch das Reseller-Setup für Amazon, eBay, Kaufland und OTTO: Rechtsform und Umsatzsteuer, Marktplatz-Konten, Warenwirtschaft am Beispiel Billbee, Repricing, OSS, Bezugsquellen und Kapitalumschlag. Für Gründer, die Markenware einkaufen und über Marktplätze verkaufen.",
    "urgency": "Im Handel entscheidet nicht nur die Marge, sondern wie schnell dein Geld aus der Ware zurückkommt. Die Kleinunternehmerregel zählt Umsatz, nicht Gewinn, und ist im Handel schnell vorbei. Über 10.000 € Verkäufe in andere EU-Länder gilt die Umsatzsteuer des Ziellands. Und ohne Rechnungen kannst du Markenbeschwerden nicht widerlegen. Mit GründerX gehst du Steuer, Marktplätze, Tools und Bezugsquellen Schritt für Schritt durch.",
    "outcomes": [
      "Rechtsform und Umsatzsteuer-Entscheidung mit echter Rechnung",
      "Konten auf Amazon, eBay, Kaufland und OTTO mit bekannten Gebühren",
      "Warenwirtschaft und Repricer mit Mindestpreisen",
      "OSS-Plan für Verkäufe in andere EU-Länder",
      "Mehrere Bezugsquellen mit sauberen Rechnungen und Kapitalumschlag im Blick"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Steuer- oder Rechtsberatung; Marketplace-Regeln, Gebühren und OSS-Vorgaben können sich ändern."
  },
  "agency-services-setup": {
    "seoTitle": "Agentur gründen: Verträge, Preise, Freelancer",
    "seoDescription": "Agentur oder Service-Business gründen: Rechtsform, Dienst- oder Werkvertrag mit Abnahme, Preismodell, Freelancer ohne Scheinselbstständigkeit, Akquise im Rahmen des UWG.",
    "lead": "Dieser Guide hilft dir, ein Service-Business sauber aufzusetzen: Rechtsform, Verträge, Preismodell, Tools, Freelancer und Akquise. Für Gründer von Marketing-, Design- und Entwicklungsagenturen sowie Beratungen.",
    "urgency": "In Agenturen entsteht Ärger meist an drei Stellen: ein Werkvertrag ohne Abnahmeregel, Freelancer, die wie Angestellte arbeiten, und Kaltakquise per E-Mail, die auch gegenüber Firmen nur mit Einwilligung erlaubt ist. Stellt die Rentenversicherung eine Beschäftigung fest, werden Beiträge für bis zu vier Jahre nachgefordert. Der Guide geht diese Punkte vor dem ersten großen Kunden mit dir durch.",
    "outcomes": [
      "Rechtsform und Steuer-Einordnung für dein Service-Business",
      "Vertragsvorlagen mit Leistungsumfang, Abnahme und Nutzungsrechten",
      "Preismodell auf Basis eines durchgerechneten Stundensatzes",
      "Freelancer-Setup, das die Statusprüfung besteht",
      "Akquise und Tool-Stack im Rahmen von UWG, DSGVO und E-Rechnungspflicht"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Tool-Preise und rechtliche Vorgaben können sich ändern (Stand 12/2026)."
  },
  "creator-influencer-setup": {
    "seoTitle": "Creator & Influencer: Setup, Steuern und PR-Samples",
    "seoDescription": "Creator-Business sauber aufsetzen: Gewerbe statt Hobby-Mythos, Werbekennzeichnung nach UWG, PR-Samples und Pauschalsteuer nach § 37b EStG, Verträge, Affiliate und KSK.",
    "lead": "Dieser Guide zeigt dir, wie du dein Creator-Business sauber aufsetzt: Anmeldung, Umsatzsteuer-Entscheidung, Werbekennzeichnung, Kooperationsverträge, Affiliate-Programme, die richtige Behandlung von PR-Samples und Reisen und die Künstlersozialkasse. Für Creator, Influencer und Affiliates.",
    "urgency": "Eine Hobby-Grenze in Euro gibt es nicht: Wer mit Content dauerhaft Geld verdienen will, ist unternehmerisch tätig. Gratis-Produkte, die du nach der Werbung behältst, und Hotelnächte gegen Werbung sind Betriebseinnahmen, außer die Marke versteuert sie pauschal nach § 37b EStG und sagt dir das. Fehlende Kennzeichnung ist unlauter und kann abgemahnt werden. Mit GründerX gehst du das Setup Schritt für Schritt durch, mit Quellen zu jeder Regel.",
    "outcomes": [
      "Gewerbe angemeldet, Fragebogen abgegeben, keine offenen Altlasten",
      "Werbekennzeichnung nach § 5a UWG für Kooperation, Affiliate und Gratisprodukt",
      "Kooperationsvertrag mit Zeitraum für Nutzungsrechte und Anzeigen-Nutzung",
      "Affiliate-Programme mit aktuellen Vergütungssätzen eingerichtet",
      "PR-Samples, Reisen und Pauschalsteuer der Marke korrekt erfasst, KSK geprüft"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Rechts- oder Steuerberatung; Kennzeichnungspflichten und steuerliche Vorgaben können sich ändern."
  },
  "coach-experte-setup": {
    "seoTitle": "Coaching-Business gründen: FernUSG-Check & Setup",
    "seoDescription": "Coaching oder Online-Kurs aufsetzen: FernUSG nach den BGH-Urteilen 2025/2026, ZFU-Zulassung (150 % des Kurspreises, mind. 1.050 €), Steuer, Plattform, Widerruf.",
    "lead": "Dieser Guide bringt dein Wissens-Business sauber an den Start: Format, Steuer-Einordnung, FernUSG und ZFU, Kursplattform, Widerruf, Preise und Launch. Für Coaches, Berater und Kursanbieter.",
    "urgency": "Seit 2025 hat der Bundesgerichtshof mehrfach entschieden: Coaching- und Mentoring-Programme mit Videos und Fragemöglichkeit können Fernunterricht sein, und ohne ZFU-Zulassung sind die Verträge nichtig, auch mit Unternehmern. Reine Live-Kommunikation zählt dagegen nicht als Fernunterricht. Der Guide zeigt dir, wie du dein Angebot einordnest, was eine Zulassung kostet und welche Widerrufsregeln für Videokurse gelten.",
    "outcomes": [
      "FernUSG-Frage für dein Angebot geklärt, bei Bedarf ZFU-Antrag vorbereitet",
      "Freiberuf oder Gewerbe und Kleinunternehmerregelung geprüft",
      "Kursplattform gewählt: Reseller oder eigener Verkauf",
      "Widerruf, Widerrufsfunktion und Kündigungsbutton umgesetzt",
      "Preismodell und Launch-Plan"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Ob dein Angebot unter das FernUSG fällt, ist eine Einzelfallfrage. Stand 12/2026."
  },
  "freiberufler-anmelden": {
    "seoTitle": "Freiberufler anmelden: Ohne Gewerbeschein starten",
    "seoDescription": "Als Freiberufler anmelden ohne Gewerbeschein, nur Finanzamt nötig. Steuernummer, KSK- & Haftpflicht-Check und erste Rechnung in 1-3 Wochen.",
    "lead": "Dieser Guide zeigt dir, wie du dich als Freiberufler oder Freelancer korrekt beim Finanzamt anmeldest, ohne Gewerbeschein. Für Selbstständige in Katalogberufen wie Designer, Texter, Entwickler, Berater und kreative Köpfe.",
    "urgency": "Wer sich fälschlich als Gewerbe statt freiberuflich anmeldet, zahlt unnötig Gewerbesteuer und IHK-Beiträge, Geld, das du nie zurückbekommst. Auch die Abgrenzung zur KSK und eine fehlende Haftpflicht werden oft zu spät bedacht. Klärst du das vor dem Start, sparst du dir Nachzahlungen und Ärger mit dem Finanzamt. GründerX führt dich Schritt für Schritt durch Anmeldung, Status-Check und deine erste saubere Rechnung.",
    "outcomes": [
      "Steuernummer als Freiberufler beim Finanzamt beantragt",
      "Geklärt, ob du wirklich freiberuflich oder doch gewerblich bist",
      "KSK-Pflicht und mögliche Mitgliedschaft geprüft",
      "Sinnvolle Berufshaftpflicht für deine Tätigkeit eingeordnet",
      "Erste saubere Rechnung mit allen Pflichtangaben erstellt"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuer- oder Rechtsberatung; die Einstufung als freiberuflich entscheidet im Zweifel das Finanzamt und kann sich je nach Tätigkeit unterscheiden."
  },
  "gbr-gruenden": {
    "seoTitle": "GbR gründen: Schritt für Schritt mit Mitgründer",
    "seoDescription": "GbR mit Mitgründer gründen ohne Notar: Vertrag, Steuernummer, Geschäftskonto & GmbH-Roadmap. Schnellste Rechtsform für 2+ Personen, in 1-2 Wochen.",
    "lead": "Dieser Guide bringt dich und deinen Mitgründer mit der GbR schnell an den Start, Gesellschaftsvertrag, Steuernummer, Geschäftskonto und eine Roadmap zur späteren GmbH-Umwandlung. Für Teams ab zwei Personen, die ohne Notar loslegen wollen.",
    "urgency": "Die GbR ist schnell gegründet, aber ihr haftet beide unbeschränkt mit eurem Privatvermögen, ohne sauberen Vertrag wird jeder Streit über Gewinne oder Ausstieg zur Falle. Genau hier scheitern viele Gründerteams. Ein klarer Gesellschaftsvertrag von Anfang an schützt euch vor teuren Konflikten und legt den Pfad zur GmbH schon fest. GründerX führt euch Schritt für Schritt durch Vertrag, Anmeldung und Konto.",
    "outcomes": [
      "GbR-Gesellschaftsvertrag mit klaren Regeln zu Gewinn, Stimmen und Ausstieg",
      "Gewerbe angemeldet und Steuernummer für die GbR beantragt",
      "Geschäftskonto auf die GbR eröffnet",
      "Haftungsrisiken verstanden und bewusst akzeptiert",
      "Roadmap für die spätere Umwandlung in eine GmbH skizziert"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung; gerade beim Gesellschaftsvertrag und der Haftung lohnt sich im Zweifel anwaltliche Prüfung."
  },
  "restaurant-eroeffnen": {
    "seoTitle": "Restaurant eröffnen: Erlaubnis, Hygiene, Kasse",
    "seoDescription": "Restaurant eröffnen in Deutschland: Gaststättenerlaubnis oder Anzeige je Bundesland, Belehrung nach § 43 IfSG, TSE-Kasse mit ELSTER-Meldung, GEMA, Personal, 7 % auf Speisen.",
    "lead": "Dieser Guide führt dich durch die Eröffnung eines Restaurants: Standort und Mietvertrag, Rechtsform, Gaststättenerlaubnis oder Anzeige, Hygiene, Kasse, GEMA und Personal. Für Gründer in der Gastronomie.",
    "urgency": "Welche Genehmigung du brauchst, hängt vom Bundesland ab: Das Bundesgaststättengesetz verlangt eine Erlaubnis nur beim Alkoholausschank, mehrere Länder haben eigene Gesetze, Berlin stellt ab 2027 auf eine Anzeige um. Dazu kommen Belehrungen vor dem ersten Arbeitstag, die Meldung der Kasse beim Finanzamt binnen eines Monats und Sofortmeldungen für jeden Mitarbeiter. Der Guide bringt diese Schritte in die richtige Reihenfolge, damit am Eröffnungstag nichts fehlt.",
    "outcomes": [
      "Mietfläche vor der Unterschrift auf Gaststättennutzung geprüft",
      "Erlaubnis oder Anzeige nach dem Recht deines Bundeslands",
      "Belehrung, Registrierung und HACCP-Eigenkontrollen",
      "TSE-Kasse gemeldet, Belegausgabe und Steuersätze eingestellt",
      "GEMA, Rundfunkbeitrag und Personal korrekt angemeldet"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung. Gaststättenrecht ist teilweise Landesrecht, Gebühren und Auflagen legt deine Kommune fest. Stand 12/2026."
  },
  "handwerk-gruenden": {
    "seoTitle": "Handwerksbetrieb gründen: Meisterpflicht & HWK",
    "seoDescription": "Handwerk gründen: Anlage A (53 Handwerke) oder B, Alternativen zum Meister (Altgesellen, Ausnahmebewilligung), Handwerksrolle, Gewerbe, Berufsgenossenschaft binnen einer Woche.",
    "lead": "Dieser Guide bringt deinen Handwerksbetrieb in die Handwerksrolle: Einordnung nach Anlage A oder B, Wege ohne Meisterbrief, Eintragung, Gewerbe, Berufsgenossenschaft, Versicherungen und Einkauf. Für Gesellen, Meister und Quereinsteiger.",
    "urgency": "Wer ein zulassungspflichtiges Handwerk ohne Eintragung betreibt, riskiert ein Bußgeld bis 10.000 €, bei Leistungen in erheblichem Umfang bis 50.000 € nach dem Schwarzarbeitsgesetz. Gleichzeitig gibt es mehr Wege in die Handwerksrolle, als viele kennen: Altgesellenregelung, Ausnahmebewilligung, Ausübungsberechtigung oder ein angestellter Betriebsleiter. Der Guide zeigt dir, welcher Weg für dich passt, und führt dich danach durch Gewerbe, Berufsgenossenschaft und Versicherungen.",
    "outcomes": [
      "Einordnung deines Gewerks nach Anlage A, B1 oder B2",
      "Passender Weg zur Eintragung, mit oder ohne Meisterbrief",
      "Eintragung in die Handwerksrolle mit Gründer-Beitragsbefreiung",
      "Gewerbe, Steuer und Bauabzugsteuer geklärt",
      "Berufsgenossenschaft binnen einer Woche angemeldet, Versicherungen abgeschlossen"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung. Über die Zuordnung zur Meisterpflicht entscheidet die Handwerkskammer im Einzelfall. Gebühren je Kammer, Stand 12/2026."
  },
  "immobilien-gmbh": {
    "seoTitle": "Immobilien-GmbH gründen: erweiterte Kürzung nutzen",
    "seoDescription": "Vermögensverwaltende Immobilien-GmbH gründen: erweiterte Kürzung nach § 9 Nr. 1 GewStG, 15,825 % Steuer auf Mietgewinne, schädliche Tätigkeiten, 20-%-Grenze für PV-Strom, AfA.",
    "lead": "Dieser Guide zeigt dir, wie du eine vermögensverwaltende Immobilien-GmbH mit erweiterter gewerbesteuerlicher Kürzung aufsetzt, sodass auf reine Mieterträge nur die Körperschaftsteuer anfällt. Für Vermieter und Investoren, die Mieteinnahmen steueroptimiert bündeln wollen.",
    "urgency": "Die erweiterte Kürzung spart die Gewerbesteuer auf Mietgewinne, aber nur, wenn die GmbH im ganzen Jahr ausschließlich eigenen Grundbesitz verwaltet. Vermietung an die eigene Firma, zu viele Nebenleistungen oder Objekthandel kosten sie für das ganze Jahr. Der Guide zeigt dir, was erlaubt ist, wo die Grenzen liegen und wie du die Kürzung jedes Jahr sicher beantragst.",
    "outcomes": [
      "Vermögensverwaltende GmbH mit kürzungssicherem Satzungszweck gegründet",
      "Erweiterte Kürzung nach § 9 GewStG korrekt beantragt",
      "Schädliche Tätigkeiten identifiziert und vermieden",
      "Steuerberater-Setup für laufende Buchhaltung und Jahresabschluss aufgebaut",
      "Mieterträge steueroptimiert in der GmbH gebündelt"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuer- oder Rechtsberatung; die erweiterte Kürzung ist fehleranfällig und die Voraussetzungen können sich durch Rechtsprechung ändern."
  },
  "ag-gruenden": {
    "seoTitle": "AG gründen: Aktiengesellschaft für VC & ESOP",
    "seoDescription": "AG gründen Schritt für Schritt: Aufsichtsrat, Vorstand, Aktienregister & Gründungsprüfung. Für Startups mit VC-Plänen oder Aktien-Programmen.",
    "lead": "Dieser Guide führt dich durch die Gründung einer Aktiengesellschaft, mit Aufsichtsrat, Vorstand, Aktienregister und Gründungsprüfung. Für ambitionierte Startups mit VC-Plänen, IPO-Ambitionen oder Mitarbeiter-Aktien-Programmen.",
    "urgency": "Die AG bietet maximale Flexibilität für VC-Runden und Aktienprogramme, ist aber formaler und teurer als jede GmbH, Fehler bei Satzung, Gründungsprüfung oder Aufsichtsrat verzögern die Eintragung um Monate. Wer das unterschätzt, verbrennt Anwalts- und Notarkosten und verpasst Investoren-Timing. Sauber geplant gehst du runden-ready an den Markt. GründerX führt dich Schritt für Schritt durch Gründung, Organe und Aktienregister.",
    "outcomes": [
      "AG mit klarer abgegrenzt Satzung notariell gegründet",
      "Vorstand und Aufsichtsrat korrekt bestellt",
      "Gründungsprüfung durchlaufen und Eintragung im Handelsregister erreicht",
      "Aktienregister und Kapitalstruktur sauber aufgesetzt",
      "Struktur vorbereitet für VC-Runde, ESOP oder späteren IPO"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung; die AG-Gründung ist komplex und sollte von Notar und Fachanwalt begleitet werden."
  },
  "verein-gug": {
    "seoTitle": "Verein (e.V.) oder gUG gründen: Gemeinnützigkeit",
    "seoDescription": "e.V. oder gemeinnützige UG gründen: Satzung, Anerkennung der Gemeinnützigkeit & Spendenquittungen. Für Social Impact & NGOs, in 6-12 Wochen.",
    "lead": "Dieser Guide zeigt dir, wie du einen e.V. oder eine gemeinnützige UG gründest und die Anerkennung der Gemeinnützigkeit beim Finanzamt erhältst, inklusive Berechtigung für Spendenquittungen. Für Social-Impact-Projekte, NGOs und Sportclubs.",
    "urgency": "Ohne wasserdichte Satzung verweigert das Finanzamt die Gemeinnützigkeit, dann darfst du keine Spendenquittungen ausstellen und verlierst Förderungen und Steuervorteile. Genau an der Satzungsformulierung scheitern viele Initiativen. Wer die Mustervorgaben von Anfang an einhält, bekommt die Anerkennung sauber durch. GründerX führt dich Schritt für Schritt durch Satzung, Eintragung und Gemeinnützigkeits-Antrag.",
    "outcomes": [
      "Rechtsform e.V. vs. gUG bewusst für dein Vorhaben gewählt",
      "Mustersatzung mit gemeinnützigem Zweck erstellt",
      "Eintragung ins Vereins- bzw. Handelsregister erledigt",
      "Anerkennung der Gemeinnützigkeit beim Finanzamt beantragt",
      "Berechtigung zum Ausstellen von Spendenquittungen erhalten"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechts- oder Steuerberatung; über die Gemeinnützigkeit entscheidet das Finanzamt anhand deiner Satzung und tatsächlichen Tätigkeit."
  },
  "unternehmenskauf": {
    "seoTitle": "Unternehmen kaufen: Asset vs. Share Deal & DD",
    "seoDescription": "Unternehmen kaufen Schritt für Schritt: Suche über nexxt-change und Kammern, Due Diligence, Asset Deal vs. Share Deal, KfW-Finanzierung bis 500.000 € und Übergabe mit 100-Tage-Plan.",
    "lead": "Dieser Guide führt dich durch den Kauf eines bestehenden Unternehmens, von Asset- vs. Share-Deal über Due Diligence und Finanzierung bis zur Übergabe und dem 100-Tage-Plan. Für Nachfolger und Käufer, die statt bei null lieber etabliert starten.",
    "urgency": "Beim Unternehmenskauf übernimmst du im Share Deal auch verborgene Schulden, Altlasten und Risiken, eine schlampige Due Diligence kann dich teurer kommen als der Kaufpreis selbst. Diesen Punkt unterschätzen viele Käufer im Verhandlungseifer. Wer Struktur und Prüfung von Anfang an ernst nimmt, kauft sicher und finanzierbar. GründerX führt dich Schritt für Schritt durch Deal-Struktur, Prüfung, Finanzierung und Übernahme.",
    "outcomes": [
      "Asset Deal vs. Share Deal für deinen Fall bewertet",
      "Strukturierte Due Diligence zu Finanzen, Verträgen und Risiken durchgeführt",
      "Kaufpreis verhandelt und Finanzierung gesichert",
      "Kaufvertrag mit Garantien und Übergabe-Regeln aufgesetzt",
      "100-Tage-Plan für die Integration nach Übernahme erstellt"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts-, Steuer- oder M&A-Beratung; ein Unternehmenskauf sollte stets von Fachberatern begleitet werden."
  },
  "meta-ads-setup": {
    "seoTitle": "Meta Ads Setup: Pixel, CAPI & erste Kampagne",
    "seoDescription": "Meta Ads Manager click-by-click aufsetzen: Business Manager, Pixel, CAPI, Audiences & erste Conversion-Kampagne. Komplett in 4-6 Stunden live.",
    "lead": "Dieser Guide führt dich click-by-click durch das komplette Meta-Ads-Setup, Business Manager, Pixel, Conversions API, Domain-Verifizierung, Custom Audiences, Lookalikes und deine erste publishbare Conversion-Kampagne. Für Shop-Betreiber und Werbetreibende, die sauber tracken wollen.",
    "urgency": "Ohne korrekt eingerichteten Pixel und CAPI verbrennt Meta dein Budget auf falsche Zielgruppen, fehlerhaftes Tracking kostet dich täglich Geld und verfälscht jede Optimierung. Genau dieses Fundament wird im Eifer oft übersprungen. Wer Pixel, Domain und Audiences von Anfang an sauber aufsetzt, holt aus jedem Euro mehr raus. GründerX führt dich Schritt für Schritt bis zur ersten startklaren Kampagne.",
    "outcomes": [
      "Business Manager und Werbekonto sauber strukturiert angelegt",
      "Meta-Pixel und Conversions API mit verifizierter Domain installiert",
      "Custom Audiences und Lookalike-Audiences aufgebaut",
      "Tracking-Events geprüft und korrekt feuernd",
      "Erste Conversion-Kampagne publishbar eingerichtet"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; Meta ändert Interface, Tracking-Vorgaben und Datenschutz-Anforderungen regelmäßig, sodass einzelne Schritte abweichen können."
  },
  "klaviyo-setup": {
    "seoTitle": "Klaviyo Setup: Bis zum Welcome-Flow live",
    "seoDescription": "Klaviyo Schritt für Schritt einrichten: Shop-Sync, DKIM-Sender-Domain, Pop-Up & Welcome-Flow. Erste Sales aus E-Mail in 7 Tagen, in 1 Tag live.",
    "lead": "Dieser Guide bringt dein Klaviyo von null bis zum aktiven Welcome-Flow, Account, Shopify-/WooCommerce-Sync, DKIM-konforme Sender-Domain, Pop-Up und automatisierte Willkommensstrecke. Für Shop-Betreiber, die mit E-Mail wiederkehrenden Umsatz aufbauen wollen.",
    "urgency": "Ohne authentifizierte Sender-Domain landen deine Mails im Spam, und jeder Tag ohne Pop-Up und Welcome-Flow bedeutet verlorene Subscriber und entgangene Sales, die du nie zurückholst. Diesen Hebel lassen viele Shops monatelang liegen. Einmal sauber aufgesetzt, verdient die Strecke automatisch im Hintergrund. GründerX führt dich an einem Tag durch Setup, Domain-Auth und Welcome-Flow.",
    "outcomes": [
      "Klaviyo-Account mit Shopify- oder WooCommerce-Sync verbunden",
      "DKIM-konforme Sender-Domain eingerichtet für hohe Zustellraten",
      "Pop-Up zur E-Mail-Sammlung auf der Webseite live",
      "Automatisierter Welcome-Flow aktiv geschaltet",
      "Erste Sales aus E-Mail-Automation messbar"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; Klaviyo-Oberfläche, Preise und Zustell-Anforderungen ändern sich laufend, und Versand muss DSGVO-konform mit Double-Opt-in erfolgen."
  },
  "google-ads-merchant-console-setup": {
    "seoTitle": "Google Ads, Merchant Center & Console Setup",
    "seoDescription": "Google Ads, Merchant Center & Search Console verknüpfen: Produkt-Feed, Property-Check & erste Search-Kampagne. Komplett-Setup in 1-2 Tagen.",
    "lead": "Dieser Guide verknüpft alle drei Google-Properties, Ads, Merchant Center und Search Console, bis zum Produkt-Feed, verifizierter Property und erster publishbarer Search-Kampagne. Für Shop-Betreiber, die Paid, Shopping und SEO-Tracking sauber aufstellen wollen.",
    "urgency": "Ein fehlerhafter Produkt-Feed oder eine unverknüpfte Search Console kostet dich Shopping-Sichtbarkeit und blinde SEO-Daten, Reichweite, die du ohne Fundament nie aufholst. Diese Verknüpfungen werden oft halbfertig liegengelassen. Wer alle drei Properties von Anfang an sauber koppelt, sieht jeden Klick und jeden Verkauf. GründerX führt dich Schritt für Schritt bis zur ersten aktiven Kampagne.",
    "outcomes": [
      "Google-Ads-Konto angelegt und Abrechnung eingerichtet",
      "Merchant Center mit validem Produkt-Feed verbunden",
      "Search Console mit verifizierter Property eingerichtet",
      "Alle drei Properties korrekt miteinander verknüpft",
      "Erste Brand-Defense-Search-Kampagne aktiv geschaltet"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; Google ändert Oberflächen, Feed-Vorgaben und Richtlinien regelmäßig, sodass einzelne Schritte abweichen können."
  },
  "seo-step-by-step": {
    "seoTitle": "SEO Step-by-Step: Von Setup bis Top-3-Rankings",
    "seoDescription": "SEO click-by-click aufbauen: Technical, Content, Backlinks & Monitoring. Bis Money-Keywords Top-10 ranken, erste Rankings in 3-6 Monaten.",
    "lead": "Dieser Guide baut deine SEO von Grund auf, Search Console, Sitemap, Schema-Markup, fünf Pillar-Content-Stücke und ein Backlink-Outreach-Prozess. Für Gründer und Shop-Betreiber, die organischen Traffic statt dauerhafter Ad-Kosten wollen.",
    "urgency": "SEO ist ein Marathon: Jeder Monat ohne saubere Foundation und Content ist verlorene Zeit, die Wettbewerber nutzen, um die Top-Plätze für deine Money-Keywords zu besetzen. Wer erst spät startet, kämpft jahrelang gegen den Vorsprung anderer. Früh angefangen, kompoundiert organischer Traffic kostenlos weiter. GründerX führt dich Schritt für Schritt durch Technical, Content, Backlinks und Monitoring.",
    "outcomes": [
      "Search Console, Sitemap und Schema-Markup sauber eingerichtet",
      "Technische SEO-Basis ohne Crawling- und Indexierungsfehler",
      "Fünf Pillar-Content-Stücke für deine Money-Keywords erstellt",
      "Backlink-Outreach-Prozess aufgesetzt und am Laufen",
      "Monitoring aktiv, um Rankings und Fortschritt zu verfolgen"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; SEO-Ergebnisse sind nicht vorhersagbar, hängen von Wettbewerb und Aufwand ab, und Google-Algorithmen ändern sich laufend."
  },
  "tiktok-ads-setup": {
    "seoTitle": "TikTok Ads Setup: Konto, Pixel & erste Kampagne",
    "seoDescription": "TikTok Ads von 0 aufsetzen: Business Center, Pixel, Events API, Werbekonto und erste Spark Ad. Click-by-click bis live in 3-5 Stunden.",
    "lead": "Dieser Guide bringt dich click-by-click von null bis zur ersten live geschalteten TikTok-Spark-Ad: Business Center, Pixel, Events API und Werbekonto inklusive. Für Gründer, D2C-Shops und Creator, die TikTok als Paid-Kanal erschließen wollen.",
    "urgency": "TikTok-CPMs sind in vielen Nischen noch deutlich günstiger als Meta, aber der Vorsprung schrumpft mit jedem neuen Werbetreibenden. Ein falsch aufgesetzter Pixel oder fehlendes Events-API-Tracking bedeutet, dass du Budget verbrennst, ohne Conversions sauber messen zu können, und Lookalikes nie sauber lernen. Setz das Fundament jetzt richtig auf, statt später teuer nachzubessern. Mit GründerX hast du jeden Schritt vom Business Center bis zur Spark Ad an einem Ort.",
    "outcomes": [
      "Live TikTok-Werbekonto mit verifiziertem Business Center",
      "Pixel plus Events API sauber installiert und Conversions tracken korrekt",
      "Custom-Audiences und Retargeting-Basis eingerichtet",
      "Eine publishbare Conversion-Spark-Ad fertig zum Launch",
      "Klare Test-Budget-Logik ab 30 Euro pro Tag"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung zum Setup, ersetzt keine Steuer- oder Rechtsberatung, und Plattform-Richtlinien von TikTok können sich jederzeit ändern."
  },
  "creator-tiktok-instagram": {
    "seoTitle": "TikTok & Instagram Creator werden: Short-Form-Guide",
    "seoDescription": "Short-Form auf TikTok & Instagram aufbauen: Nische, Profil, fester Posting-Rhythmus, eigene Auswertung und alle Einnahmewege bis Creator Rewards und Kooperationen.",
    "lead": "Dieser Guide zeigt dir den Aufbau von TikTok- und Instagram-Konten mit kurzen Videos: Nische und Format, Profil, Posting-Rhythmus, Auswertung deiner Zahlen und die Einnahmewege mit ihren aktuellen Voraussetzungen. Für angehende Creator und Selbstständige, die mit Video Reichweite aufbauen wollen.",
    "urgency": "Reichweite mit kurzen Videos baut sich über Wochen auf, nicht über einen Glückstreffer. Wer ohne festen Rhythmus und ohne eigene Auswertung postet, sieht keine Muster und gibt schnell auf. Die Einnahmewege haben feste Schwellen: Das TikTok Creator Rewards Program verlangt zum Beispiel 10.000 Follower und 100.000 Aufrufe in 30 Tagen. Mit GründerX hast du Routine, Auswertung und Einnahmewege strukturiert vor dir.",
    "outcomes": [
      "TikTok- und Instagram-Konto mit klarer Nische und gleichem Auftritt",
      "Fester Posting-Rhythmus mit Produktionstag",
      "Eigene Auswertung statt Algorithmus-Mythen",
      "Einnahmewege mit aktuellen Voraussetzungen: Affiliate, TikTok Shop, Creator Rewards, LIVE, Kooperationen",
      "Schlankes Setup mit kostenlosen Schnitt-Tools"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung, ersetzt keine Steuer- oder Rechtsberatung, und Plattform-Programme sowie Monetarisierungs-Bedingungen können sich jederzeit ändern."
  },
  "creator-youtube-longform": {
    "seoTitle": "YouTube Channel aufbauen: Long-Form & Monetarisierung",
    "seoDescription": "YouTube Long-Form starten: 1.000 Abos und 4.000 Stunden für das Partnerprogramm, Mid-Rolls ab 8 Minuten, US-Steuerangaben, Sponsoring-Preise und Shorts als Zubringer.",
    "lead": "Dieser Guide führt dich durch den Aufbau eines YouTube-Kanals mit langen Videos: Nische und Serie, Ton und Licht, Titel und Thumbnails, Partnerprogramm und AdSense, Sponsoring und Shorts. Für Creator und Gründer, die auf Suche und treue Zuschauer setzen.",
    "urgency": "Bis zum YouTube-Partnerprogramm brauchst du 1.000 Abonnenten und 4.000 Stunden Wiedergabezeit in 12 Monaten oder 10 Millionen Shorts-Aufrufe in 90 Tagen. Das dauert meist Monate. Wer ohne Themenplan, ohne A/B-Tests für Titel und Thumbnails und ohne US-Steuerangaben in AdSense startet, verliert Zeit oder Geld: Ohne Steuerangaben kann Google bis zu 24 % der YouTube-Einnahmen einbehalten. Mit GründerX planst du Kanal, Monetarisierung und Sponsoring von Anfang an sauber.",
    "outcomes": [
      "YouTube-Kanal mit Nische, Serie und 20 geplanten Themen",
      "Ton und Licht, die Zuschauer halten",
      "Titel und Thumbnails mit A/B-Test in YouTube Studio",
      "Partnerprogramm, AdSense mit US-Steuerangaben und Mid-Rolls ab 8 Minuten",
      "Sponsoring-Preis aus deinen durchschnittlichen Aufrufen"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung, ersetzt keine Steuer- oder Rechtsberatung, und die Monetarisierungs-Bedingungen des YouTube-Partnerprogramms können sich jederzeit ändern."
  },
  "creator-twitter-reddit": {
    "seoTitle": "Twitter (X) & Reddit aufbauen: Text-First Creator-Guide",
    "seoDescription": "Audience auf X und Reddit aufbauen: eigene Beobachtungen, gute Antworten, Subreddit-Regeln, Newsletter mit Double-Opt-in und Geld über eigene Angebote.",
    "lead": "Dieser Guide zeigt dir, wie du auf Twitter (X) über Insights und Threads sowie auf Reddit über Niche-Authority eine Audience aufbaust und sie in Newsletter und Coaching überführst. Für text-affine Gründer, Experten und Solo-Selbstständige.",
    "urgency": "Text-Plattformen belohnen Ausdauer und eigene Beobachtungen. Viele scheitern, weil sie sporadisch posten oder auf Reddit gegen die Regeln zur Eigenwerbung verstoßen und gesperrt werden. Ohne eigenen Newsletter bleiben Follower ein Konto auf einer fremden Plattform. Mit GründerX hast du Posting-Logik, Subreddit-Regeln und Newsletter-Aufbau strukturiert vor dir.",
    "outcomes": [
      "X- und Reddit-Profil mit klarer Positionierung",
      "Routine aus eigenen Beiträgen und Antworten",
      "Kenntnis der Subreddit-Regeln, die Sperren vermeidet",
      "Newsletter mit Double-Opt-in, AVV und Impressum",
      "Weg zu eigenen Angeboten, Sponsoren und Affiliate"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung, ersetzt keine Steuer- oder Rechtsberatung, und die Plattform- und Subreddit-Regeln können sich jederzeit ändern."
  },
  "creator-pinterest": {
    "seoTitle": "Pinterest Marketing: Pins, SEO und Traffic für Gründer",
    "seoDescription": "Pinterest als visuelle Suchmaschine: Unternehmenskonto, Website beanspruchen, Pins im Format 2:3, Suchbegriffe, Affiliate-Regeln und Traffic zu Shop und Newsletter.",
    "lead": "Dieser Guide nutzt Pinterest als visuelle Suchmaschine: Unternehmenskonto, beanspruchte Website, Boards nach Suchbegriffen, Pins im empfohlenen Format und Wege zu Shop, Newsletter und Affiliate. Für Marken mit eigenem Shop und Creator mit visuellen Themen.",
    "urgency": "Auf Pinterest suchen Menschen nach Ideen und speichern Pins für später. Wer Board-Namen, Titel und Beschreibungen nicht auf Suchbegriffe ausrichtet, wird dort kaum gefunden. Seit 2023 gibt es ein einheitliches Pin-Format mit Links in allen Pins, viele Anleitungen sind veraltet. Mit GründerX baust du den Kanal mit den aktuellen Vorgaben von Pinterest auf.",
    "outcomes": [
      "Pinterest-Unternehmenskonto mit beanspruchter Website",
      "Boards nach echten Suchbegriffen",
      "Pins im Format 2:3 mit passendem Titel und Beschreibung",
      "Affiliate-Links und Kooperationen nach den Pinterest-Richtlinien gekennzeichnet",
      "Messbare Klicks zu Shop, Newsletter oder Affiliate-Zielen"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung, ersetzt keine Steuer- oder Rechtsberatung, und Pinterest-Richtlinien sowie Tool-Preise können sich jederzeit ändern."
  },
  "coach-1-on-1": {
    "seoTitle": "1:1-Coaching starten: Vertrag, Preis, FernUSG",
    "seoDescription": "1:1-Coaching aufsetzen: Stundensatz rechnen, Buchungstool, Vertrag mit Widerruf, Freiberuf oder Gewerbe und wann auch ein 1:1-Programm unter das FernUSG fällt.",
    "lead": "Dieser Guide bringt dein 1:1-Coaching in ein bis zwei Wochen an den Start: Zielgruppe, Stundensatz, Buchungstool, Vertrag und die Steuerfrage. Für Experten, die individuell beraten wollen.",
    "urgency": "Individuelles Coaching live per Video ist nach der BGH-Rechtsprechung meist kein Fernunterricht, weil Live-Kommunikation in beide Richtungen nicht als räumliche Trennung gilt. Das ändert sich, sobald du Videomodule, Workbooks oder aufgezeichnete Calls zum Abruf ergänzt. Der Guide zeigt dir, wo die Grenze liegt, und setzt Vertrag, Widerrufsregeln und Buchung so auf, dass du ohne Streit über Absagen und Leistungsumfang abrechnen kannst.",
    "outcomes": [
      "Zielgruppe und Stundensatz festgelegt",
      "Buchungstool mit Puffer und Absageregel",
      "Coaching-Vertrag mit Widerrufsbelehrung und Zustimmung zum vorzeitigen Beginn",
      "FernUSG-Grenze für dein Format geklärt",
      "Freiberuf oder Gewerbe und Kleinunternehmerregelung geprüft"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Ob dein Angebot unter das FernUSG fällt, ist eine Einzelfallfrage. Stand 12/2026."
  },
  "coach-group-mastermind": {
    "seoTitle": "Gruppencoaching & Mastermind aufbauen",
    "seoDescription": "Gruppenprogramm oder Mastermind starten: Format, Preis, Community-Plattform (Skool, Circle), Verkauf und die FernUSG-Frage bei Modulen und Aufzeichnungen.",
    "lead": "Dieser Guide zeigt dir, wie du ein Gruppenprogramm oder eine Mastermind aufbaust: Format, Preis, Community-Plattform, Verkauf und Ablauf. Für Coaches, die mehrere Kunden pro Termin betreuen wollen.",
    "urgency": "Gruppenprogramme mit Videomodulen, Workbooks und aufgezeichneten Calls sind genau die Fälle, die der Bundesgerichtshof 2025 und 2026 als zulassungspflichtigen Fernunterricht eingestuft hat, auch gegenüber Selbstständigen. Live-Gruppentermine mit Austausch in beide Richtungen sind anders zu bewerten. Der Guide hilft dir, das Format bewusst zu wählen, und plant Plattform, Verkauf und Ablauf darum herum.",
    "outcomes": [
      "Format mit Laufzeit, Gruppengröße und Terminrhythmus",
      "FernUSG-Frage geklärt: Live-Format oder ZFU-Zulassung",
      "Community-Plattform mit durchgerechneten Gebühren",
      "Verkaufsprozess mit Warteliste, Gespräch und Vertrag",
      "Ablauf, der Teilnehmer bis zum Ende hält"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Ob dein Programm unter das FernUSG fällt, ist eine Einzelfallfrage. Stand 12/2026."
  },
  "coach-online-course": {
    "seoTitle": "Online-Kurs verkaufen: FernUSG & ZFU-Zulassung",
    "seoDescription": "Selbstlernkurs rechtssicher verkaufen: ZFU-Zulassung (150 % des Kurspreises, mind. 1.050 €, bis 3 Monate), Plattformwahl, Widerruf bei Videokursen, Launch.",
    "lead": "Dieser Guide führt dich durch den Aufbau eines Online-Kurses mit Videos: FernUSG und ZFU-Zulassung, Plattformwahl, Kursaufbau, Widerruf und Launch. Für Experten, die ihr Wissen als Kurs verkaufen wollen.",
    "urgency": "Ein Videokurs mit Fragemöglichkeit ist in aller Regel Fernunterricht. Ohne Zulassung der ZFU sind die Verträge nichtig, und Kunden können ihr Geld zurückverlangen, auch Unternehmer. Die ZFU entscheidet innerhalb von drei Monaten nach vollständigem Antrag, die Gebühr liegt bei 150 % des Kurspreises, mindestens 1.050 €. Der Guide plant Antrag, Plattform und Launch so, dass du nicht vor der Zulassung verkaufst.",
    "outcomes": [
      "FernUSG-Einordnung und ZFU-Antrag vorbereitet",
      "Plattform gewählt: Reseller oder eigener Verkauf",
      "Kurs mit Lernzielen, Lektionen und geregeltem Fragen-Kanal",
      "Widerrufsregelung für Videokurse, die wirklich greift",
      "Launch-Plan mit E-Mail-Liste und Webinar"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. ZFU-Gebühren und Plattformpreise Stand 12/2026."
  },
  "coach-membership": {
    "seoTitle": "Membership aufbauen: Community, Abo, Recht",
    "seoDescription": "Membership oder Community im Abo starten: Modell, Plattform (Skool, Circle, Mighty Networks), Kündigungsbutton, FernUSG-Frage und Kündigungsquote senken.",
    "lead": "Dieser Guide zeigt dir den Aufbau einer Membership mit monatlichen Einnahmen: Modell, Plattform, Rechtliches, Wochenrhythmus und Kündigungen. Für Coaches und Creator mit einer Community.",
    "urgency": "Eine Membership lebt davon, dass Mitglieder bleiben. Dafür brauchst du einen festen Rhythmus, und rechtlich einen Kündigungsbutton, eine Widerrufsfunktion und eine geklärte FernUSG-Frage, sobald die Bibliothek wie ein Kurs aufgebaut ist. Die Plattformpreise haben sich 2026 geändert: Viele kombinieren Grundgebühr und Transaktionsgebühr. Der Guide rechnet das mit deinem erwarteten Umsatz durch.",
    "outcomes": [
      "Membership-Modell mit Monats- und Jahrespreis",
      "Plattform gewählt und Gebühren mit deinem Umsatz verglichen",
      "Kündigungsbutton und Widerrufsfunktion umgesetzt",
      "FernUSG-Frage für deine Bibliothek geklärt",
      "Wochenrhythmus und Messung der Kündigungsquote"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Plattformpreise Stand 12/2026."
  },
  "crowdfunding-equity": {
    "seoTitle": "Equity-Crowdfunding starten: Plattform, Regeln, Kosten",
    "seoDescription": "Equity-Crowdfunding in Deutschland: ECSP-Plattform (bis 5 Mio €) oder Vermögensanlage (bis 6 Mio €), Informationsblatt, Pool für VC-Runden und Gebühren wie 15 % bei Companisto.",
    "lead": "Dieser Guide führt dich durch eine Equity-Crowdfunding-Kampagne: Plattformwahl, Instrument, Informationsblatt, Kampagne und die Bündelung der Anleger für spätere Finanzierungsrunden. Für GmbHs und UGs, die von vielen Kleinanlegern Kapital einsammeln wollen.",
    "urgency": "Beim Equity-Crowdfunding entscheiden Plattform und Instrument über die Regeln: ECSP-Plattformen erlauben bis 5 Mio € in 12 Monaten, Vermögensanlagen nach § 2a VermAnlG bis 6 Mio € mit Anlegergrenzen. Für das Informationsblatt haftest du, und ohne Pool stehen später viele Kleinanleger in deinem Gesellschafterkreis. Der Guide zeigt dir, welche Fragen du der Plattform vor der Unterschrift stellst und was nach der Kampagne an Pflichten bleibt.",
    "outcomes": [
      "Plattform passend zum Instrument gewählt",
      "Informationsblatt (Anlagebasisinformationsblatt, VIB oder WIB) vorbereitet",
      "Anleger über Pool oder Darlehensmodell gebündelt",
      "Interessentenliste vor dem Kampagnenstart",
      "Berichtspflichten nach der Finanzierung im Kalender"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Equity-Crowdfunding ist reguliert, lass Verträge und Informationsblatt anwaltlich prüfen. Gebühren Stand 12/2026."
  },
  "crowdfunding-reward": {
    "seoTitle": "Reward-Crowdfunding: Startnext & Kickstarter planen",
    "seoDescription": "Reward-Crowdfunding mit Startnext oder Kickstarter: Gebühren (5–14 % bzw. 5 % plus Zahlung), Belohnungsstufen mit Marge, Umsatzsteuer auf Vorauszahlungen, Lieferung.",
    "lead": "Dieser Guide zeigt dir eine Reward-Kampagne vom Vorlauf bis zur Lieferung: Plattformwahl, Interessentenliste, Belohnungsstufen mit Marge, Umsatzsteuer und Versand. Für Gründer mit einem Produkt, das Unterstützer vorab kaufen sollen.",
    "urgency": "Reward-Crowdfunding finanziert die erste Produktion, ohne dass du Anteile abgibst. Die meisten Probleme entstehen danach: Belohnungsstufen ohne Marge, Versandkosten ins Ausland, Umsatzsteuer auf die Vorauszahlungen und Lieferverzögerungen. Der Guide rechnet die Gebühren von Startnext und Kickstarter mit dir durch und plant Produktion, Versand und Updates, bevor die Kampagne startet.",
    "outcomes": [
      "Plattform passend zur Zielgruppe gewählt",
      "Gebühren und Marge je Belohnungsstufe durchgerechnet",
      "Interessentenliste mit Double-Opt-in vor dem Start",
      "Plan für Umfrage, Produktion, Versand und Updates",
      "Umsatzsteuer und Verpackungsregistrierung eingeplant"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Plattformgebühren und Bedingungen können sich ändern (Stand 12/2026)."
  },
  "crowdfunding-token-launch": {
    "seoTitle": "Token-Launch nach MiCA: Whitepaper & BaFin",
    "seoDescription": "Utility-Token in der EU nach MiCA anbieten: Einordnung, Whitepaper, Übermittlung an die BaFin 20 Arbeitstage vorher, Werbung nach Art. 7, Widerruf, Haftung.",
    "lead": "Dieser Guide führt dich durch ein öffentliches Token-Angebot nach der EU-Verordnung MiCA: Einordnung des Tokens, Whitepaper, Übermittlung an die BaFin, Werbung, Widerruf und Verwahrung. Für Gründer mit einer GmbH oder UG und einem Token, der im Produkt eine Funktion hat.",
    "urgency": "Seit dem 30.12.2024 gilt MiCA vollständig. Für Utility-Token brauchst du keine Lizenz, aber ein Whitepaper, das spätestens 20 Arbeitstage vor der Veröffentlichung an die BaFin geht. Die BaFin genehmigt es nicht, du haftest für jede Angabe, und Werbung ist erst danach erlaubt. Der Guide zeigt, wie du den Token einordnest, welche Ausnahmen es gibt und welche Pflichten nach dem Start bleiben.",
    "outcomes": [
      "Token sauber eingeordnet: MiCA, Stablecoin oder Finanzinstrument",
      "Ausnahmen geprüft (unter 150 Personen je Land, unter 1 Mio €, nur qualifizierte Anleger)",
      "Whitepaper nach Art. 6 MiCA erstellt und an die BaFin übermittelt",
      "Werbung mit Pflichthinweis nach Art. 7 MiCA",
      "Widerrufs-, KYC- und Verwahrungsprozess geklärt"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Ein Token-Angebot ist reguliert und gehört in die Hände einer spezialisierten Kanzlei. Stand 12/2026."
  },
  "hiring-festanstellung": {
    "seoTitle": "Ersten Mitarbeiter einstellen: Festanstellung-Guide",
    "seoDescription": "Erste Festanstellung sauber aufsetzen: KSchG-konformer Arbeitsvertrag, Sozialvers-Meldung und Onboarding. In 2-4 Wochen sauber aufgesetzt.",
    "lead": "Dieser Guide bringt dich durch deine erste Festanstellung: KSchG-konformer Arbeitsvertrag, Sozialversicherungs-Meldung und korrektes Onboarding. Für Gründer und Solo-Selbstständige, die ihren ersten Vollzeit-Mitarbeiter einstellen wollen.",
    "urgency": "Der erste Hire ist der Schritt mit den höchsten rechtlichen Anforderungen: Ein fehlerhafter Arbeitsvertrag, eine verpasste Sozialversicherungs-Meldung oder ignoriertes KSchG können schnell vierstellige Nachzahlungen und Streit auslösen. Wer hier ohne sauberen Process startet, baut sich Risiken ein, die ein Jahr später teuer werden. Mit dem richtigen Setup wird aus deinem ersten Mitarbeiter ein echter Hebel statt eines Klotzes am Bein. Mit GründerX gehst du Vertrag, Meldung und Onboarding strukturiert durch.",
    "outcomes": [
      "Erster Mitarbeiter sauber aufgesetzt eingestellt",
      "KSchG-konformer Arbeitsvertrag aufgesetzt",
      "Sozialversicherungs-Meldung korrekt durchgeführt",
      "Sauberer Onboarding-Process etabliert",
      "Klarer Blick auf AG-Anteil und laufende Lohnkosten"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung, ersetzt keine Rechts- oder Steuerberatung; Arbeitsverträge sollten anwaltlich geprüft werden, und arbeits- sowie sozialversicherungsrechtliche Anforderungen können sich ändern."
  },
  "hiring-freelancer": {
    "seoTitle": "Freelancer beauftragen: Werkvertrag sauber aufgesetzt",
    "seoDescription": "Freelancer sauber aufgesetzt beauftragen: sauberer Werkvertrag, Scheinselbstständigkeit vermeiden, Statusfeststellung bei DRV-Risiko. In 1-2 Wochen.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du als Gründer oder E-Commerce-Händler Freelancer über Werk- oder Dienstverträge beauftragst - und wie du die teure Scheinselbstständigkeits-Falle umgehst.",
    "urgency": "Wenn ein Freelancer faktisch wie ein Angestellter arbeitet, kann die Deutsche Rentenversicherung rückwirkend Sozialabgaben für bis zu vier Jahre nachfordern - plus Säumniszuschläge und im Ernstfall strafrechtliche Folgen. Gerade bei langfristigen 1-Klient-Beziehungen wird es schnell teuer, wenn der Vertrag und die gelebte Praxis nicht sauber sind. Bau deinen Freelancer-Pool von Anfang an richtig auf, statt später teuer nachzubessern. Mit GründerX gehst du jeden Schritt strukturiert durch und erkennst Risiko-Fälle, bevor sie zum Problem werden.",
    "outcomes": [
      "Live Freelancer-Pool mit 3-5 Subunternehmern und sauberen Verträgen",
      "Saubere Werk- bzw. Dienstverträge als Vorlage",
      "Klarheit über die Merkmale der Scheinselbstständigkeit",
      "Statusfeststellungs-Verfahren bei DRV-Risiko-Fällen eingeleitet",
      "Keine böse Überraschung bei einer DRV-Betriebsprüfung"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung; sozialversicherungsrechtliche Bewertungen sind Einzelfallentscheidungen und Anforderungen können sich ändern."
  },
  "hiring-minijob-werkstudent": {
    "seoTitle": "Minijob & Werkstudent einstellen: die Anleitung",
    "seoDescription": "Minijobber (603 EUR) und Werkstudenten richtig einstellen: Verträge, Minijob-Zentrale, Werkstudent-Status. Geringe Lohnnebenkosten in 1-2 Wochen.",
    "lead": "Dieser Guide führt dich durch die erste Einstellung von Minijobbern und Werkstudenten - mit korrekten Verträgen, Anmeldung und Status-Bestätigung. Ideal für die Test-Phase oder den Start deiner Skalierung.",
    "urgency": "Minijob und Werkstudent sind die günstigsten Wege, dir erste Unterstützung zu holen - aber Fehler bei der Anmeldung oder der 20-Stunden-Grenze beim Werkstudenten kosten dich nachträglich volle Sozialabgaben. Wird die Geringfügigkeitsgrenze überschritten oder die Minijob-Zentrale-Anmeldung versäumt, drohen Nachzahlungen und Ärger mit der Krankenkasse. Mach es einmal sauber, statt später rückzurechnen. Mit GründerX hast du die korrekten Verträge, Fristen und Grenzen direkt an der Hand.",
    "outcomes": [
      "Erste Minijobber oder Werkstudenten mit korrekten Verträgen eingestellt",
      "Anmeldung bei der Minijob-Zentrale sauber durchgeführt",
      "Werkstudent-Status korrekt geprüft und bestätigt",
      "Reduzierte Lohnnebenkosten richtig kalkuliert",
      "Saubere Basis für den Schritt zur sozialversicherungspflichtigen Stelle"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Lohn-, Steuer- oder Rechtsberatung; Geringfügigkeitsgrenzen und Anforderungen können sich ändern."
  },
  "amazon-brand-registry": {
    "seoTitle": "Amazon Brand Registry freischalten: Anleitung 2026",
    "seoDescription": "Amazon Brand Registry freischalten: angemeldete Marke reicht, Wort- oder Wort-Bildmarke, Verifizierungscode, A+ Content, Markenshop und Anreize für neue Marken.",
    "lead": "Dieser Guide zeigt dir, wie du deine eingetragene Marke im Amazon Brand Registry freischaltest und damit Zugriff auf A+ Content, Brand Store, Sponsored Brands und Markenschutz-Tools bekommst.",
    "urgency": "Ohne Brand Registry hast du keine Kontrolle über die Produktdaten deiner Marke, kein A+ Content und kein Werkzeug gegen Fälschungen. Laut Amazon reicht inzwischen eine anhängige Markenanmeldung, du musst also nicht monatelang auf die Eintragung warten. Der Guide zeigt, woran Anträge scheitern und wie du sie gleich beim ersten Mal durchbekommst.",
    "outcomes": [
      "Marke im Amazon Brand Registry freigeschaltet",
      "Zugriff auf A+ Content für höhere Conversion",
      "Eigener Brand Store und Sponsored Brands nutzbar",
      "Brand Analytics für datenbasierte Entscheidungen",
      "Markenschutz-Tools gegen Hijacker und Counterfeits aktiv"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Markenberatung; Amazon-Anforderungen und Markenrecht können sich ändern."
  },
  "amazon-transparency": {
    "seoTitle": "Amazon Transparency einrichten: Schutz vor Fälschungen",
    "seoDescription": "Amazon Transparency einrichten: Voraussetzungen, Codes pro Einheit, eigene Seriennummern, Kosten je Code und was beim Druck und bei FBA zu beachten ist.",
    "lead": "Dieser Guide erklärt dir, wie du deine Produkte im Amazon-Transparency-Programm anmeldest und mit eindeutigen Echtheitscodes pro Einheit gegen Fälschungen und Hijacker absicherst.",
    "urgency": "Transparency gibt jeder Einheit einen eigenen Code, den Amazon beim Wareneingang prüft. Einheiten ohne gültigen Code werden abgelehnt, auch deine eigenen. Deshalb gehört die Planung in die Produktion, bevor die nächste Charge gedruckt wird. Der Guide zeigt Voraussetzungen, Kosten je Code und den Ablauf bis zum Scan.",
    "outcomes": [
      "Produkte im Transparency-Programm registriert",
      "Eindeutiger Code auf jeder produzierten Einheit",
      "Fälschungen werden beim Wareneingang bei Amazon abgefangen",
      "Codes im Druck- und Produktionsprozess eingeplant",
      "Kosten je Code bekannt und kalkuliert"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechtsberatung; Amazon-Programmbedingungen und Code-Gebühren können sich ändern."
  },
  "weee-registrierung": {
    "seoTitle": "WEEE-Registrierung: Elektrogeräte bei stiftung ear melden",
    "seoDescription": "WEEE-Registrierung nach ElektroG: Reg.-Nr. bei stiftung ear, Garantie, Mengenmeldung. Marktplatz-konform werden in 2-6 Wochen.",
    "lead": "Dieser Guide führt dich durch die WEEE-Registrierung nach ElektroG bei der stiftung ear - von der Reg.-Nr. über die insolvenzsichere Garantie bis zur laufenden Mengenmeldung.",
    "urgency": "Wer Elektrogeräte ohne gültige WEEE-Reg.-Nr. verkauft, riskiert Bußgelder bis zu 100.000 EUR, Vertriebsverbote und sofortige Sperrung durch Marktplätze wie Amazon. Plattformen prüfen die Registrierung inzwischen automatisch ab - fehlt sie, sind deine Listings raus. Da die ear-Registrierung Wochen dauern kann, solltest du jetzt starten, statt vor dem Launch festzustecken. Mit GründerX gehst du jeden Schritt der Registrierung sauber durch.",
    "outcomes": [
      "Gültige WEEE-Reg.-Nr. (DE...) bei der stiftung ear",
      "Insolvenzsichere Garantie für den B2C-Vertrieb hinterlegt",
      "Reg.-Nr. bei allen relevanten Marktplätzen eingetragen",
      "Laufende Mengenmeldung korrekt aufgesetzt",
      "Vertriebsverbote und Marktplatz-Sperren vermieden"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung; ElektroG-Pflichten, Gebühren und ear-Anforderungen können sich ändern."
  },
  "amazon-produkt-anlegen": {
    "seoTitle": "Amazon-Listing erstellen: Titel, Bilder, A+ & Keywords",
    "seoDescription": "Amazon-Listing anlegen: GTIN (GS1 ab 60 €/Jahr) oder Befreiung, andocken oder neu, Keywords, Titel, Bilder, A+, GPSR, LUCID und die ersten Wochen nach dem Start.",
    "lead": "Dieser Guide zeigt dir, wie du ein conversion-optimiertes Amazon-Listing erstellst - keyword-recherchiert, mit starken Bildern und A+, korrekter GTIN und sauberer Compliance.",
    "urgency": "Ein schwaches Listing verbrennt jeden Euro PPC, den du reinsteckst: schlechter Titel, lahme Bilder und falsche Keywords kosten dich Ranking und Conversion ab der ersten Stunde. Wer hier schlampt, kämpft später monatelang gegen ein totes Listing - und Änderungen am Ranking sind mühsam. Bau dein Listing einmal richtig auf, bevor du Traffic darauf lenkst. Mit GründerX hast du die komplette Reihenfolge von Keyword bis Compliance an der Hand.",
    "outcomes": [
      "Veröffentlichtes, conversion-optimiertes Amazon-Listing",
      "Keyword-recherchierter Titel und Bullet Points",
      "Starke Produktbilder und A+ Content",
      "Korrekte GTIN und saubere Compliance-Angaben",
      "Listing bereit zum Ranken und Verkaufen"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechtsberatung; Amazon-Richtlinien und GTIN-Anforderungen können sich ändern."
  },
  "reseller-freischaltung": {
    "seoTitle": "Amazon Ungating: Marke & Kategorie freischalten lassen",
    "seoDescription": "Gated Marken und Kategorien zum Reselling freischalten: korrekte Distributor-Rechnung, Echtheitsnachweise, akzeptierter Antrag. In 1-4 Wochen.",
    "lead": "Dieser Guide erklärt dir, wie du gated Marken und Kategorien auf Amazon, Kaufland, eBay & Co. zum Weiterverkauf freischalten lässt - mit Rechnungen und Nachweisen, die den Antrag durchgehen lassen.",
    "urgency": "Ohne Ungating sitzt du auf Ware, die du nicht listen darfst - Kapital ist gebunden, der Cashflow steht. Die meisten Anträge scheitern an formalen Details wie einer nicht passenden Distributor-Rechnung oder fehlenden Echtheitsnachweisen, und jede Ablehnung verzögert deinen Verkaufsstart. Geh den Antrag von Anfang an formal sauber an, statt mehrfach abgelehnt zu werden. Mit GründerX weißt du genau, welche Rechnungen und Nachweise akzeptiert werden.",
    "outcomes": [
      "Freigeschaltete Marke oder Kategorie auf Amazon, Kaufland und eBay",
      "Korrekte Distributor-Rechnung für den Antrag vorbereitet",
      "Passende Echtheitsnachweise zusammengestellt",
      "Antrag formal sauber und akzeptierbar eingereicht",
      "Weniger Ablehnungen und damit weniger Ware, die du nicht listen darfst"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung; Freischaltungskriterien der Marktplätze können sich jederzeit ändern."
  },
  "dac7": {
    "seoTitle": "DAC7: Plattform-Meldepflicht meistern für Verkäufer",
    "seoDescription": "DAC7 verstehen: Was Marktplätze ans Finanzamt melden und welche Daten du liefern musst. Keine Konto- oder Auszahlungssperre. In 1-2 Tagen.",
    "lead": "Dieser Guide erklärt dir die DAC7-Meldepflicht: was Plattformen wie Amazon, eBay und Etsy ans Finanzamt melden und welche Steuerdaten du hinterlegen musst.",
    "urgency": "Fehlen deine DAC7-Daten oder passen sie nicht, friert die Plattform schnell deine Auszahlungen ein oder sperrt das Konto - mitten im laufenden Geschäft. Gleichzeitig gleicht das Finanzamt die gemeldeten Umsätze direkt mit deiner Steuererklärung ab, und Abweichungen fallen sofort auf. Bring deine Daten in Ordnung, bevor eine Sperre dich blockiert. Mit GründerX hinterlegst du alles korrekt und konsistent über alle Plattformen.",
    "outcomes": [
      "Korrekt hinterlegte Steuerdaten bei allen Plattformen",
      "Keine DAC7-bedingten Konto- oder Auszahlungssperren",
      "Gemeldete Umsätze konsistent mit der Steuererklärung",
      "Klarheit, was die Marktplätze tatsächlich melden",
      "Ruhe vor Nachfragen des Finanzamts"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung; DAC7-Meldepflichten und Schwellen können sich ändern."
  },
  "amazon-verkaeuferkonto-setup": {
    "seoTitle": "Amazon-Verkäuferkonto einrichten: komplette Anleitung",
    "seoDescription": "Amazon-Verkäuferkonto einrichten: Tarif (39 € zzgl. USt), Verifizierung, Steuern und OSS, Rechnungen, Versand, Retouren, Rechtstexte und Sicherheit.",
    "lead": "Dieser Guide führt dich Schritt für Schritt durch die komplette Einrichtung deines Amazon-Verkäuferkontos - von Steuer- und USt-Einstellungen über Versand und Rechtstexte bis zur Absicherung.",
    "urgency": "Ein lückenhaft eingerichtetes Konto rächt sich früh: fehlende USt-Einstellungen, falsche Rechnungen oder unvollständige Rechtstexte führen zu Abmahnungen, Steuerproblemen und im schlimmsten Fall zur Konto-Sperrung samt eingefrorenen Guthaben. Die Verifizierung dauert ohnehin oft Wochen - jeder Fehler verlängert das. Richte das Konto einmal vollständig und sauber ein, bevor das erste Produkt live geht. Mit GründerX arbeitest du jeden der Einrichtungsschritte strukturiert ab.",
    "outcomes": [
      "Vollständig eingerichtetes Amazon-Verkäuferkonto",
      "Korrekte Steuer-, USt- und Rechnungs-Einstellungen",
      "Versand-, Retouren-Regeln und Rechtstexte hinterlegt",
      "Bankdaten verifiziert und Konto abgesichert",
      "Bereit für das erste Produkt und sauberes Wachstum"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Steuer- oder Rechtsberatung; Amazon-Vorgaben und steuerliche Pflichten können sich ändern."
  },
  "kaufland-produkt-anlegen": {
    "seoTitle": "Produkt auf Kaufland Marketplace anlegen: Anleitung",
    "seoDescription": "Produkt auf Kaufland anlegen: EAN-Katalog, Pflichtattribute, Angebot, Smart Pricing, Versand, LUCID, WEEE, GPSR und EPR für FR, IT, ES, NL.",
    "lead": "Dieser Guide zeigt dir, wie du über das Kaufland Seller-Portal ein Produkt anlegst - am EAN-Katalog andockst oder neu erfasst, inklusive Preis, Bestand und korrekter Compliance.",
    "urgency": "Ohne offizielle EAN und vollständige Pflichtattribute geht ein Produkt bei Kaufland nicht online, und fehlende Registriernummern führen zu Sperren. Mit der falschen EAN hängst du dein Angebot an ein fremdes Produkt. Der Guide geht Katalog, Angebot und Compliance in der richtigen Reihenfolge durch.",
    "outcomes": [
      "Veröffentlichtes Angebot im Kaufland Seller Portal",
      "Richtig an den EAN-Katalog angehängt oder mit allen Pflichtattributen neu angelegt",
      "Preis, Bestand, Lieferzeit und optional Smart Pricing eingerichtet",
      "LUCID, WEEE, GPSR und ggf. EPR-Pflichten erfüllt",
      "Zweiter Marktplatz-Kanal neben Amazon"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechts- oder Steuerberatung; Kaufland-Vorgaben und Compliance-Pflichten können sich ändern."
  },
  "otto-produkt-anlegen": {
    "seoTitle": "Produkt auf OTTO Market anlegen: Bewerbung & Connect",
    "seoDescription": "Auf OTTO Market verkaufen: Voraussetzungen (EU-Lager reicht, keine Kleinunternehmer), 99,90 €/Monat, Provisionen, Partner Connect, API und Versandregeln.",
    "lead": "Dieser Guide begleitet dich durch den Verkaufsstart auf OTTO Market - von der Partner-Bewerbung über die technische Partner-Connect-Anbindung bis zu konformen, datenvollständigen Listings.",
    "urgency": "OTTO prüft jede Bewerbung, schließt Kleinunternehmer aus und berechnet die Grundgebühr ab dem Monat nach der technischen Anbindung, auch wenn noch nichts verkauft wird. Wer Bewerbung, Produktdaten und Anbindung vorbereitet, zahlt nicht für Leerlauf. Der Guide nennt die aktuellen Voraussetzungen und Gebühren von OTTO selbst.",
    "outcomes": [
      "Bewerbung mit erfüllten Voraussetzungen eingereicht",
      "OTTO Partner Connect und OTTO Payments eingerichtet",
      "Anbindung über API oder Dienstleister",
      "Vollständige Produktdaten in freigegebenen Produktgruppen",
      "Versand- und Retourenprozess nach OTTO-Vorgaben"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung; OTTO-Aufnahmekriterien und technische Anforderungen können sich ändern."
  },
  "erste-webseite-seo": {
    "seoTitle": "Erste Webseite erstellen & bei Google sichtbar werden",
    "seoDescription": "Webseite live bringen und organisch ranken: Search Console verifizieren, Sitemap einreichen, On-Page-SEO setzen. Startklar in 1-2 Wochen.",
    "lead": "Dieser Guide zeigt dir, wie du deine erste Webseite technisch sauber live bringst, in der Google Search Console verifizierst und mit On-Page-SEO startklar fürs organische Ranking machst.",
    "urgency": "Jeder Tag ohne sichtbare Webseite ist ein Tag, an dem deine Wunschkunden bei der Konkurrenz landen - und SEO wirkt nicht sofort, sondern braucht Vorlauf, bis Google dich rankt. Wer ohne Search Console, Sitemap und saubere On-Page-Basis startet, verschenkt Monate an Sichtbarkeit, die später schwer aufzuholen sind. Je früher die Basis steht, desto früher kommt organischer Traffic. Mit GründerX gehst du von der Seite bis zur Indexierung jeden Schritt durch.",
    "outcomes": [
      "Live-Webseite mit sauberer technischer Basis",
      "In der Google Search Console verifiziert",
      "Sitemap eingereicht und Indexierung angestoßen",
      "On-Page-SEO für deine Keywords gesetzt",
      "Startklar, um organisch gefunden zu werden"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; SEO-Ergebnisse sind nicht vorhersagbar und Suchmaschinen-Anforderungen können sich jederzeit ändern."
  },
  "eigene-app-launchen": {
    "seoTitle": "Eigene App erstellen 2026, App Store & Play Store Guide",
    "seoDescription": "Eigene App entwickeln und in Apple App Store + Google Play launchen: Tech-Stack, Developer-Accounts, Review bestehen, Monetarisierung & Steuern. Schritt für Schritt.",
    "lead": "Dieser Guide führt dich von der App-Idee bis zur Live-App in beiden Stores, Tech-Stack-Wahl, Entwicklung (auch ohne Programmierkenntnisse mit KI-Tools), Apple- und Google-Developer-Accounts, Review bestehen, Abo-Monetarisierung, DSGVO-Rechtstexte und die korrekte steuerliche Verbuchung der Store-Auszahlungen.",
    "urgency": "2026 ist die beste Zeit aller Zeiten, eine eigene App zu launchen, mit KI-Tools und Cross-Platform-Frameworks baust du heute allein, wofür früher eine Agentur 30.000 € verlangt hat. Aber die Stores sind ein Minenfeld für Erstgründer: Googles 12-Tester-Pflicht blockiert deinen Launch um Wochen, wenn du sie zu spät entdeckst, Apples Review lehnt Template-Apps gnadenlos ab, und wer die Store-Auszahlungen falsch verbucht, zahlt doppelt Umsatzsteuer. Jeder dieser Fehler kostet Wochen oder Geld, dieser Guide räumt sie in der richtigen Reihenfolge ab, damit deine App beim ersten ernsthaften Anlauf live geht.",
    "outcomes": [
      "Deine App live im Apple App Store und Google Play Store",
      "Developer-Accounts korrekt aufgesetzt (inkl. D-U-N-S, Trader-Status und Googles 12-Tester-Pflicht)",
      "Bestandener App-Review mit Vorab-Check gegen die häufigsten Ablehnungsgründe",
      "Monetarisierung mit Abo/In-App-Käufen und 15 % statt 30 % Store-Provision",
      "DSGVO-konforme Rechtstexte, Privacy-Labels und Data-Safety-Angaben",
      "Store-Auszahlungen steuerlich korrekt verbucht (Reverse Charge, ZM, USt-IdNr.)"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine Rechts- oder Steuerberatung, Store-Richtlinien, Gebühren und Review-Praxis von Apple und Google können sich jederzeit ändern."
  },
  "amex-us-beantragen": {
    "seoTitle": "Amex US aus Deutschland beantragen: Global Transfer",
    "seoDescription": "US-Amex aus Deutschland über Global Card Relationship: Voraussetzungen laut Amex, US-Adresse und Adressnachweis, US-eSIM, US-Bankkonto (Wise vs. Filialbank) und US Amex Gold. Stand 12/2026.",
    "lead": "Wir zeigen dir Schritt für Schritt, was du für eine private US-Amex über Global Card Relationship und später für eine US-Business-Amex brauchst: US-Adresse mit Nachweis, US-Telefonnummer, ein passendes US-Bankkonto und was Amex selbst über den Weg sagt.",
    "urgency": "Bei US-Karten scheitern die meisten an der Reihenfolge oder an falschen Abkürzungen: Briefkasten-Adresse statt echter Wohnadresse, VoIP statt echter eSIM oder ein Fintech-Konto, das bei einer Bankprüfung abgelehnt wird. Hier siehst du vor dem Antrag, welcher Weg sicher steht und wo echte Risiken liegen.",
    "outcomes": [
      "Klare Reihenfolge für US-Adresse, Adressnachweis und US-eSIM",
      "Ehrliche Einschätzung zum US-Bankkonto: Wise-Risiko vs. Filialbank mit Besuch vor Ort",
      "Vorbereitung auf den Antrag über Global Card Relationship und den Verifizierungsanruf",
      "Gold-Card-Konditionen laut Amex und offene Punkte-Fragen sauber getrennt",
      "Klare Abgrenzung zur US-Business-Amex und zu Firmenkarten ohne ITIN"
    ],
    "disclaimer": "Stand Dezember 2026. GründerX ist Software und keine Rechts-, Finanz- oder Steuerberatung. Vergabekriterien, Gebühren und Punkteregeln von American Express und US-Banken können sich jederzeit ändern."
  }
};
