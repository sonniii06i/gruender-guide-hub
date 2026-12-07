import type { LandingCopy } from "./landingCopy";

// Bespoke-Landing-Copy pro Guide-Slug. Generiert; fehlt ein Slug, greift der Fallback.
export const GUIDE_COPY: Record<string, LandingCopy> = {
  "gmbh-gruendung": {
    "seoTitle": "GmbH gründen 2026: Ablauf, Kosten, Notar & Register",
    "seoDescription": "GmbH gründen Schritt für Schritt: Name, Notar oder Video-Gründung, Stammkapital, Handelsregister (300 € Gericht), Steuernummer, Transparenzregister.",
    "lead": "Dieser Guide führt dich von der Namensprüfung bis zur eingetragenen GmbH: Musterprotokoll oder eigener Gesellschaftsvertrag, Notar oder Online-Gründung per Video, Einzahlung, Handelsregister und alle Anmeldungen danach. Mit echten Gebühren aus GNotKG und Handelsregistergebührenverordnung.",
    "urgency": "Bei der GmbH-Gründung hängt viel an den Schritten vor und nach dem Notartermin: ein Name, den das Registergericht beanstandet, ein Konto, das die Einzahlungsbestätigung nicht rechtzeitig liefert, ein vergessener Eintrag im Transparenzregister. Bis zur Eintragung haftest du für Geschäfte im Namen der GmbH persönlich. Der Guide zeigt dir, was du vorbereiten musst, was es kostet und wo du Arbeit abgeben kannst.",
    "outcomes": [
      "Geprüfter Firmenname und vorbereitete Eckdaten für den Notar",
      "Notariell beurkundete Gründung, im Büro oder per Video",
      "Eingezahltes Stammkapital mit Bankbestätigung und eingetragene GmbH",
      "Steuernummer, Gewerbeanmeldung und Eintrag im Transparenzregister",
      "Geklärter Sozialversicherungsstatus als Geschäftsführer"
    ],
    "disclaimer": "Dieser Guide ist eine strukturierte Orientierung, keine Rechts- oder Steuerberatung. Gebühren und Anforderungen von Notar, Registergericht und Behörden können sich ändern, Stand der Gebührenangaben: Dezember 2026."
  },
  "ug-gruendung": {
    "seoTitle": "UG gründen 2026: Kosten, Musterprotokoll & Ablauf",
    "seoDescription": "UG (haftungsbeschränkt) gründen ab 1 € Stammkapital: Musterprotokoll, Notar oder Video-Gründung, 300 € Handelsregister, Rücklagenpflicht und Weg zur GmbH.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du eine UG (haftungsbeschränkt) gründest: mit Musterprotokoll oder eigenem Gesellschaftsvertrag, beim Notar oder per Video, inklusive Konto, Steuernummer, Transparenzregister und Plan für die Rücklage bis zur GmbH.",
    "urgency": "Die UG startet mit wenig Kapital, hat aber eigene Regeln: Das Stammkapital muss vor der Anmeldung voll eingezahlt sein, Sacheinlagen sind ausgeschlossen, und jedes Jahr fließt ein Viertel des Überschusses in eine Rücklage. Wer im Briefkopf \"GmbH\" schreibt, riskiert die persönliche Haftung. Der Guide zeigt dir, worauf du achten musst und was die Gründung wirklich kostet.",
    "outcomes": [
      "Eingetragene UG (haftungsbeschränkt) mit korrektem Namenszusatz",
      "Bewusste Wahl zwischen Musterprotokoll und eigenem Gesellschaftsvertrag",
      "Voll eingezahltes Stammkapital und Geschäftskonto",
      "Steuernummer, Gewerbeanmeldung und Eintrag im Transparenzregister",
      "Plan für die gesetzliche Rücklage und die spätere Kapitalerhöhung auf 25.000 €"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine Rechts- oder Steuerberatung. Gebühren und Vorgaben können sich ändern, Stand: Dezember 2026."
  },
  "einzelunternehmen-gruendung": {
    "seoTitle": "Einzelunternehmen gründen: Anleitung, Kosten, U18",
    "seoDescription": "Einzelunternehmen anmelden: Gewerbe oder freier Beruf, Gewerbeanmeldung, Fragebogen beim Finanzamt, Kleinunternehmer-Check. Mit Familiengericht-Antrag für U18.",
    "lead": "Dieser Guide bringt dich zum angemeldeten Einzelunternehmen: Tätigkeit festlegen, Gewerbe oder freier Beruf klären, Gewerbeanmeldung, Fragebogen zur steuerlichen Erfassung, Konto und Buchhaltung. Mit eigenem Weg für Minderjährige, die eine Genehmigung des Familiengerichts brauchen.",
    "urgency": "Ein Einzelunternehmen ist schnell angemeldet, aber zwei Fristen werden oft übersehen: Das Gewerbe musst du gleichzeitig mit dem Start anmelden, den Fragebogen beim Finanzamt binnen eines Monats abgeben. Als Minderjähriger brauchst du vorher die Genehmigung des Familiengerichts. Der Guide sagt dir, in welcher Reihenfolge du vorgehst und was du mitbringen musst.",
    "outcomes": [
      "Klare Einordnung: Gewerbe oder freier Beruf",
      "Gewerbeanmeldung mit vorbereiteten Daten",
      "Abgegebener Fragebogen zur steuerlichen Erfassung",
      "Entscheidung zur Kleinunternehmerregelung",
      "Bei U18: Antrag ans Familiengericht nach § 112 BGB"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechts- oder Steuerberatung. Gebühren und Abläufe bei Gewerbeamt und Familiengericht unterscheiden sich je nach Gemeinde und Gericht."
  },
  "holding": {
    "seoTitle": "Holding gründen 2026: Struktur, Steuern & Kosten",
    "seoDescription": "Holding-GmbH aufbauen: rund 1,5 % Steuer auf Ausschüttungen ab 10 % bzw. 15 % Beteiligung (§ 8b KStG, § 9 GewStG), Anteilstausch und Sperrfrist.",
    "lead": "Dieser Guide erklärt dir, wie du eine Holding-GmbH über deiner operativen GmbH aufbaust: neu gründen oder bestehende Anteile einbringen, welche Beteiligungsquoten zählen und wie Ausschüttungen und ein späterer Verkauf besteuert werden.",
    "urgency": "Der Steuervorteil einer Holding hängt an Details: Für die Körperschaftsteuer braucht die Holding mindestens 10 %, für die Gewerbesteuer 15 % Beteiligung, jeweils zum Jahresbeginn. Bringst du eine bestehende GmbH ein, läuft danach sieben Jahre eine Sperrfrist für einen Verkauf. Am einfachsten ist es, die Holding vor der operativen GmbH zu gründen. Der Guide zeigt dir beide Wege und was du mit deinem Steuerberater klären solltest.",
    "outcomes": [
      "Entscheidung, ob sich eine Holding für dich rechnet",
      "Gegründete Holding-GmbH als Gesellschafterin der operativen GmbH",
      "Sauber dokumentierter Anteilstausch mit Blick auf die Sperrfrist",
      "Ausschüttungen mit rund 1,5 % Steuerlast in der Holding",
      "Plan für Wiederanlage und späteren Verkauf"
    ],
    "disclaimer": "Dieser Guide gibt strukturierte Orientierung und ersetzt keine Steuer- oder Rechtsberatung. Holding-Gestaltungen sind komplex, klär die Umsetzung mit einem Steuerberater."
  },
  "kleinunternehmer": {
    "seoTitle": "Kleinunternehmerregelung 2026: Grenzen & Rechnung",
    "seoDescription": "Kleinunternehmerregelung nach § 19 UStG: 25.000 € Vorjahr, 100.000 € laufendes Jahr, Rechnungen nach § 34a UStDV, Vorsteuer-Falle und Wechsel.",
    "lead": "Dieser Guide führt dich durch die Kleinunternehmerregelung in der Fassung seit 2025: ob sie für dich passt, wie du sie im Fragebogen wählst, was auf deine Rechnungen gehört und was passiert, wenn du die Grenzen überschreitest.",
    "urgency": "Seit 2025 gelten neue Regeln: Wer im laufenden Jahr 100.000 € oder im Gründungsjahr 25.000 € überschreitet, ist ab genau diesem Umsatz regelbesteuert, nicht erst im Folgejahr. Wer auf die Regelung verzichtet, ist fünf Jahre gebunden. Und wer zu Beginn viel einkauft, verschenkt ohne Regelbesteuerung die Vorsteuer. Der Guide hilft dir, die Entscheidung mit Zahlen zu treffen.",
    "outcomes": [
      "Klare Entscheidung für oder gegen die Kleinunternehmerregelung",
      "Richtige Auswahl im Fragebogen zur steuerlichen Erfassung",
      "Rechnungsvorlage mit den Pflichtangaben nach § 34a UStDV",
      "Überblick über die Grenzen und was beim Überschreiten passiert",
      "Plan für den Wechsel zur Regelbesteuerung"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Steuerberatung. Grenzen und Vorgaben des § 19 UStG können sich ändern, Stand: Dezember 2026."
  },
  "marke-anmelden": {
    "seoTitle": "Marke anmelden 2026: DPMA, EUIPO & Kosten",
    "seoDescription": "Marke anmelden beim DPMA ab 290 € (bis 3 Klassen), als EU-Marke oder international über Madrid. Recherche, Klassen, Widerspruch, Verlängerung.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du deine Marke anmeldest: Recherche nach ähnlichen Marken, Markenform, Waren- und Dienstleistungsklassen, Anmeldung beim DPMA oder EUIPO, Umgang mit Beanstandung und Widerspruch und der Ausbau über das Madrid-System.",
    "urgency": "Das Markenamt prüft bei der Anmeldung nicht, ob es schon ähnliche ältere Marken gibt. Das musst du selbst tun, sonst droht nach der Eintragung ein Widerspruch oder eine Abmahnung. Und eine Marke, die du fünf Jahre lang nicht benutzt, kann jeder für 100 € angreifen. Der Guide zeigt dir, wie du recherchierst, die richtigen Klassen wählst und die Marke danach behältst.",
    "outcomes": [
      "Recherche nach ähnlichen Marken und freien Domains",
      "Passende Markenform und konkret formulierte Klassen",
      "Eingereichte Anmeldung beim DPMA (290 €) oder EUIPO",
      "Plan für Beanstandung, Widerspruch und Auslandsschutz",
      "Überwachung und Benutzungsnachweise für die nächsten zehn Jahre"
    ],
    "disclaimer": "Dieser Guide bietet strukturierte Orientierung und ersetzt keine markenrechtliche Beratung. Ähnlichkeitsfragen und Amtsanforderungen können im Einzelfall abweichen, Gebührenstand Dezember 2026."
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
    "seoDescription": "Pflichttexte für deinen Online-Shop: Impressum, Datenschutz, AGB, Widerruf mit Widerrufsbutton, Cookie-Banner, AV-Verträge und Barrierefreiheit Schritt für Schritt.",
    "lead": "Dieser Guide bringt dich Schritt für Schritt zu allen Pflichttexten für deinen Online-Shop: Impressum, Datenschutzerklärung, AGB, Widerrufsbelehrung mit dem seit Juni 2026 vorgeschriebenen Widerrufsbutton, Cookie-Einwilligung und AV-Verträge. Für Shop-Betreiber, die vor dem ersten Verkauf sauber aufgestellt sein wollen.",
    "urgency": "Fehlende oder veraltete Pflichtangaben sind Wettbewerbsverstöße, die Mitbewerber und Verbände abmahnen können. 2025 und 2026 hat sich einiges geändert: Die EU-OS-Plattform ist abgeschaltet, seit 19.06.2026 brauchen Shops einen Widerrufsbutton, und seit 28.06.2025 gilt für viele Shops das Barrierefreiheitsgesetz. Wer Texte vor Jahren kopiert hat, hat heute oft Lücken. Mit GründerX prüfst du Punkt für Punkt, was dein Shop braucht und wer es dir abnehmen kann.",
    "outcomes": [
      "Vollständiges Impressum nach § 5 DDG ohne veralteten OS-Link",
      "Datenschutzerklärung, die zu deinen tatsächlich eingebundenen Tools passt",
      "AGB und Widerrufsbelehrung nach gesetzlichem Muster, inklusive Widerrufsbutton",
      "Cookie-Banner, das Tracking erst nach Einwilligung lädt",
      "AV-Verträge mit allen Dienstleistern und Klarheit zu Datenschutzbeauftragtem und Barrierefreiheit"
    ],
    "disclaimer": "Dieser Guide ist strukturierte Orientierung, keine Rechtsberatung. Pflichtangaben und Datenschutzanforderungen für Online-Shops ändern sich regelmäßig; Stand der Angaben ist Dezember 2026."
  },
  "gpsr-compliance": {
    "seoTitle": "GPSR-Compliance 2026: Pflichten, Kosten & Anleitung",
    "seoDescription": "GPSR (EU 2023/988) umsetzen: verantwortlicher Wirtschaftsakteur, Risikoanalyse, technische Unterlagen, Rückrufweg und Pflichtangaben in Online-Angeboten.",
    "lead": "Dieser Guide zeigt dir Schritt für Schritt, wie du deinen Verkauf in der EU an die Produktsicherheitsverordnung GPSR anpasst. Für Online-Händler, Eigenmarken und Importeure, die über den eigenen Shop oder Marktplätze an Verbraucher verkaufen.",
    "urgency": "Die GPSR gilt seit dem 13.12.2024. Fehlen Herstellerangaben oder Sicherheitshinweise im Angebot, entfernen Marktplätze das Listing, Mitbewerber können abmahnen, und das Produktsicherheitsgesetz sieht Bußgelder bis 100.000 € vor. Viele ältere Listings sind noch nicht nachgepflegt. Mit GründerX gehst du Rolle, Unterlagen, Meldeweg und Listings der Reihe nach durch.",
    "outcomes": [
      "Klarheit, wer für deine Produkte der verantwortliche Wirtschaftsakteur in der EU ist",
      "Eine dokumentierte Risikoanalyse je Produkt",
      "Technische Unterlagen, die du zehn Jahre aufbewahrst",
      "Ein vorbereiteter Melde- und Rückrufweg über das Safety Business Gateway",
      "Online-Angebote mit allen Pflichtangaben nach Art. 19 GPSR"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Rechtsberatung. Die Anforderungen hängen von Produkt, Rolle und Marktplatz ab und können sich ändern; Stand Dezember 2026."
  },
  "oss-anmeldung": {
    "seoTitle": "OSS-Anmeldung beim BZSt: Anleitung & Fristen 2026",
    "seoDescription": "One-Stop-Shop anmelden: 10.000-€-Grenze, Antrag im BZStOnline-Portal, Quartalsfristen, Kassenzeichen und warum Amazon-Verkäufe deutscher Händler in den OSS gehören.",
    "lead": "Dieser Guide führt dich durch die OSS-Registrierung beim BZSt und die vierteljährliche Erklärung. Für Online-Händler mit Sitz in Deutschland, die an Privatkunden in anderen EU-Ländern verkaufen, im eigenen Shop oder über Marktplätze.",
    "urgency": "Sobald deine Verkäufe an Privatkunden im EU-Ausland 10.000 € im Jahr übersteigen, schuldest du die Umsatzsteuer des Kundenlandes. Ohne OSS müsstest du dich dafür in jedem Land einzeln registrieren. Ein verbreiteter Irrtum kostet Händler viel Geld: Amazon führt die Steuer für Verkäufer mit Sitz in der EU nicht ab. Mit GründerX prüfst du die Grenze, meldest dich rechtzeitig an und gibst die Quartalserklärung richtig ab.",
    "outcomes": [
      "Eine aktive OSS-Registrierung beim Bundeszentralamt für Steuern",
      "Pünktliche Quartalserklärungen und Zahlungen mit Kassenzeichen",
      "Klarheit, welche Umsätze in den OSS gehören, auch die über Amazon, eBay und Co.",
      "Ein Ablauf für Retouren und Korrekturen früherer Quartale",
      "Die Abgrenzung zu B2B-Lieferungen, Auslandslagern und Drittländern"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung. Steuersätze, Schwellen und Verfahren können sich ändern und hängen von deinem Einzelfall ab; Stand Dezember 2026."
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
    "seoDescription": "Klaviyo, MailerLite oder Brevo einrichten: Welcome-, Warenkorb- und Win-Back-Flows mit Einwilligung nach UWG, Gmail- und Outlook-Regeln, Preise Stand 12/2026.",
    "lead": "Dieser Guide zeigt dir den Aufbau eines kompletten Email-Stacks mit allen wichtigen Flows, für D2C-Shops und Online-Händler, die wiederkehrenden Umsatz aus E-Mail holen wollen.",
    "urgency": "Jeder Besucher, den du über Werbung bezahlt hast und der ohne Kauf geht, ist ohne Mail-Strecke weg. Mit Welcome-, Warenkorb- und Nachkauf-Flows erreichst du ihn wieder, aber nur mit einer Einwilligung, die du nachweisen kannst (§ 7 UWG, Art. 7 DSGVO). Dazu kommen die Absender-Regeln von Gmail (seit Februar 2024) und Outlook (seit Mai 2025), ohne die deine Mails im Spam landen. Der Guide führt dich durch Tool-Wahl, Flows und Zustellung.",
    "outcomes": [
      "Ein aktiver Email-Anbieter mit verifizierter Domain und Tracking",
      "Welcome-, Cart-Recovery- und Browse-Abandonment-Flows live",
      "Post-Purchase- und Win-Back-Strecken zur LTV-Steigerung",
      "Eine Anmeldung mit Double-Opt-In, bei der du jede Einwilligung belegen kannst",
      "Ein wiederholbarer Newsletter-Prozess mit Segmentierung"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Rechtsberatung, datenschutzrechtliche Anforderungen können sich ändern und hängen von deinem Einzelfall ab."
  },
  "buchhaltung-setup": {
    "seoTitle": "Buchhaltung-Setup 2026: Lexware Office, sevDesk, DATEV",
    "seoDescription": "Buchhaltungstool wählen und einrichten: Bankabgleich, GoBD-Archiv, E-Rechnung empfangen und senden, Marktplatz-Abrechnungen und Übergabe an die Kanzlei.",
    "lead": "Dieser Guide hilft dir bei der Wahl und Einrichtung deines Buchhaltungstools samt Bankabgleich, E-Rechnung und Übergabe an die Steuerkanzlei. Für Gründer, Solo-Selbstständige und Online-Händler.",
    "urgency": "Seit 2025 musst du E-Rechnungen empfangen können, und für Umsätze ab 2027 müssen Unternehmen mit über 800.000 € Vorjahresumsatz sie auch versenden, ab 2028 alle. Belege im Schuhkarton und Excel-Listen machen jede Voranmeldung mühsam und jede Prüfung riskant, denn was das Finanzamt nicht nachvollziehen kann, darf es schätzen. Mit GründerX richtest du dein System einmal sauber ein.",
    "outcomes": [
      "Ein passendes Buchhaltungstool, abgestimmt mit deiner Kanzlei",
      "Automatischer Abgleich von Bank, PayPal und Stripe mit Belegen",
      "Marktplatz-Auszahlungen sauber nach Umsatz, Gebühren und Ländern aufgeteilt",
      "E-Rechnungen empfangen, aufbewahren und rechtzeitig selbst versenden",
      "GoBD-konformes Archiv mit kurzer Verfahrensdokumentation"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung. Gesetzliche Anforderungen und Tool-Preise können sich ändern; Stand Dezember 2026."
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
    "urgency": "Werbeplattformen optimieren auf die Käufe, die sie gemeldet bekommen. Werbeblocker, Safari und abgelehnte Cookies lassen Lücken, doppelte Events verfälschen die Zahlen, und ohne Einwilligungsmodus nutzt Google Daten aus dem EWR nicht für personalisierte Werbung. Je später du das Tracking ordnest, desto mehr Kampagnen-Historie beruht auf falschen Zahlen. Der Guide baut die Messbasis in der richtigen Reihenfolge.",
    "outcomes": [
      "Eingerichtete Ad-Accounts in Meta, TikTok und Google",
      "Pixel, Conversions API und serverseitiges Tagging mit Einwilligungslogik",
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
    "seoDescription": "Liquiditätsplanung für Gründer: 13-Wochen-Plan mit Steuerterminen, Burn-Rate, Runway, Szenarien, Maßnahmenplan und die Pflichten von GmbH-Geschäftsführern nach StaRUG.",
    "lead": "Dieser Guide zeigt dir, wie du einen 13-Wochen-Liquiditätsplan aufbaust und mit Burn-Rate, Runway und Szenarien führst. Für Gründer, Online-Händler und Geschäftsführer, die wochengenau wissen wollen, ob das Geld reicht.",
    "urgency": "Umsatz auf dem Papier bezahlt keine Rechnungen. Wareneinkauf, Steuervorauszahlungen und Zahlungsziele der Kunden können die Konten leeren, obwohl das Geschäft wächst. Als Geschäftsführer einer GmbH oder UG musst du die Lage laufend überwachen (§ 1 StaRUG), und bei Zahlungsunfähigkeit läuft eine Frist von drei Wochen für den Insolvenzantrag. Wer früh plant, hat noch Optionen. Mit GründerX baust du den Plan Schritt für Schritt auf.",
    "outcomes": [
      "Ein wöchentlich gepflegter 13-Wochen-Liquiditätsplan mit allen Steuerterminen",
      "Burn-Rate und Runway, sauber gerechnet und im Verlauf",
      "Durchgerechnete Szenarien mit vorab festgelegten Maßnahmen",
      "Ein Notfallplan für Kosten und Einnahmen",
      "Kenntnis der gesetzlichen Pflichten und Fristen, bevor es eng wird"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Steuer-, Rechts- oder Finanzberatung. Tools, Preise und gesetzliche Vorgaben können sich ändern; Stand Dezember 2026."
  },
  "insurance-stack": {
    "seoTitle": "Versicherungen für Gründer: Haftpflicht, Cyber, D&O, BU",
    "seoDescription": "Welche Versicherungen Gründer brauchen: Berufsgenossenschaft, Betriebs- und Produkthaftpflicht (Amazon ab 5.000 €/Monat), Cyber, D&O und BU, mit Prüfliste für Angebote.",
    "lead": "Dieser Guide hilft dir, ein passendes Versicherungspaket zusammenzustellen: Betriebs- und Produkthaftpflicht, Berufshaftpflicht, Cyber, D&O, Inhaltsversicherung und private Berufsunfähigkeitsversicherung. Für Gründer, Online-Händler und Selbstständige.",
    "urgency": "Nur wenige Versicherungen sind Pflicht, aber einige werden verlangt: Amazon fordert ab 5.000 € Bruttoerlös in einem Monat binnen 30 Tagen eine Betriebshaftpflicht mit Produkthaftung, Kunden schreiben Berufshaftpflicht-Summen in Verträge, Investoren verlangen D&O. Wer erst nach dem Schaden abschließt, ist für diesen Schaden nicht versichert. Mit GründerX prüfst du Schritt für Schritt, was du brauchst und woran du ein gutes Angebot erkennst.",
    "outcomes": [
      "Klarheit, welche Versicherungen Pflicht sind und welche freiwillig",
      "Haftpflicht mit Produkthaftung, die Amazons Vorgaben erfüllt",
      "Cyber- und D&O-Schutz passend zu Geschäftsmodell und Rechtsform",
      "Eine durchdachte Berufsunfähigkeitsversicherung für dich als Person",
      "Vergleichbare Angebote inklusive Versicherungsteuer"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Versicherungs- oder Rechtsberatung. Tarife, Bedingungen und Plattform-Vorgaben können sich ändern; Stand Dezember 2026."
  },
  "logistik-3pl": {
    "seoTitle": "Logistik skalieren: Self-Ship, 3PL & Auslandsversand",
    "seoDescription": "E-Commerce-Logistik aufbauen: Verpackungsregister LUCID, Versand-Tools, 3PL-Auswahl mit Rechenbeispiel, Versand nach UK (135-£-Regel) und USA, Retouren und Kennzahlen.",
    "lead": "Dieser Guide zeigt dir, wie du deine Logistik vom eigenen Packtisch über einen Fulfillment-Dienstleister bis zum Versand nach Großbritannien und in die USA aufbaust. Für Online-Händler und D2C-Marken, die wachsen, ohne im Versand festzustecken.",
    "urgency": "Wer selbst packt, merkt den Engpass oft erst im Weihnachtsgeschäft. Ein 3PL-Wechsel braucht Wochen für Angebot, Anbindung und Testphase, also plane ihn, bevor die Spitze kommt. Beim Auslandsversand haben sich die Regeln geändert: Großbritannien verlangt für Direktverkäufe bis 135 £ eine Steuerregistrierung ab dem ersten Paket, und die USA verzollen seit August 2025 auch Kleinsendungen. Mit GründerX gehst du Schritt für Schritt durch.",
    "outcomes": [
      "Verpackungsregistrierung und Versand-Setup, das mitwachsen kann",
      "Ein 3PL, ausgewählt mit einem Rechenbeispiel aus deinen echten Zahlen",
      "Klarheit zu Zoll und Steuern beim Versand nach UK und USA",
      "Ein Retourenprozess, der Kosten senkt und Produktfehler sichtbar macht",
      "Kennzahlen für Pünktlichkeit, Fehler und Kosten je Bestellung"
    ],
    "disclaimer": "Dieser Guide bietet praktische Orientierung und ersetzt keine Rechts- oder Steuerberatung. Anbieter, Konditionen und Zollregeln können sich ändern; Stand Dezember 2026."
  },
  "seo-ecommerce": {
    "seoTitle": "SEO für E-Commerce: Technical, Content & Backlinks",
    "seoDescription": "SEO für Onlineshops: Technik, Filterseiten, Product-Markup, Keywords, Inhalte und Links. Mit den Google-Änderungen 2026 zu FAQ-Rich-Results und KI-Übersichten.",
    "lead": "Dieser Guide führt dich durch Technical-SEO, Schema-Markup, Content-Strategie und Backlink-Aufbau für deinen Shop. Für E-Commerce- und D2C-Founder, die organischen Traffic als langfristigen Wachstumshebel nutzen wollen.",
    "urgency": "SEO braucht Monate, bis es trägt, und viele Anleitungen sind veraltet: Google zeigt seit Mai 2026 keine FAQ-Rich-Results mehr, KI-Übersichten beantworten Fragen direkt in der Suche, und Masseninhalte stuft Google als Spam ein. Wer heute startet, sollte gleich auf das setzen, was noch wirkt. Der Guide geht Technik, Markup, Inhalte und Links für Shops in dieser Reihenfolge durch.",
    "outcomes": [
      "Technisch sauberer Shop ohne Crawling-, Index- und Ladezeit-Bremsen",
      "Product-Markup, damit Google Preis, Verfügbarkeit und Sterne anzeigen kann",
      "Content-Plan für Kategorien und Ratgeber, abgestimmt auf echte Suchanfragen",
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
    "seoDescription": "Fragebogen zur steuerlichen Erfassung in ELSTER selbst ausfüllen: Frist ein Monat, Kleinunternehmer 2026, Ist-Versteuerung, Vorauszahlungen und USt-IdNr. Abschnitt für Abschnitt.",
    "lead": "Dieser Guide führt dich Abschnitt für Abschnitt durch den Fragebogen zur steuerlichen Erfassung in ELSTER: von der Registrierung über Tätigkeit, Gewinnschätzung und Umsatzsteuer bis zur Steuernummer. Für Einzelunternehmer und Freiberufler, die ihn selbst ausfüllen wollen.",
    "urgency": "Der Fragebogen muss innerhalb eines Monats nach Beginn deiner Tätigkeit beim Finanzamt sein, und die ELSTER-Registrierung allein dauert bis zu zehn Werktage. Deine Angaben bestimmen, ob du Kleinunternehmer bist, wann du Umsatzsteuer zahlst und wie hoch die Vorauszahlungen ausfallen. Seit 2025 gelten neue Kleinunternehmergrenzen, im Gründungsjahr 25.000 € ohne Hochrechnung. Mit GründerX weißt du bei jedem Feld, was es auslöst.",
    "outcomes": [
      "Fristgerecht eingereichter Fragebogen ohne typische Anfängerfehler",
      "Bewusste Entscheidung zur Kleinunternehmerregelung nach den Grenzen ab 2025",
      "Vorauszahlungen, die zu deiner realistischen Gewinnschätzung passen",
      "Ist-Versteuerung beantragt, wo sie dir Liquidität spart",
      "Steuernummer und bei Bedarf USt-IdNr. über den Fragebogen beantragt"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine individuelle Steuerberatung. Formulare, Felder und steuerliche Grenzen können sich ändern; Stand Dezember 2026."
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
    "seoTitle": "Freiberufler anmelden: ohne Gewerbeschein starten",
    "seoDescription": "Als Freiberufler anmelden: § 18 EStG prüfen, Fragebogen beim Finanzamt, Kleinunternehmer-Check, KSK, Haftpflicht und Rechnung mit allen Pflichtangaben.",
    "lead": "Dieser Guide zeigt dir, wie du dich als Freiberufler beim Finanzamt anmeldest, ohne Gewerbeschein. Für Tätigkeiten aus § 18 EStG: wissenschaftlich, künstlerisch, schriftstellerisch, unterrichtend und Katalogberufe wie Ingenieure, Journalisten oder Übersetzer.",
    "urgency": "Ob du freiberuflich oder gewerblich arbeitest, entscheidet nicht die Berufsbezeichnung, sondern die konkrete Tätigkeit. Stuft das Finanzamt dich später als Gewerbe ein, kommen Gewerbesteuer und IHK-Beitrag rückwirkend. Wer künstlerisch oder publizistisch arbeitet, sollte außerdem die Künstlersozialkasse prüfen. Der Guide geht diese Fragen der Reihe nach mit dir durch.",
    "outcomes": [
      "Geprüft, ob deine Tätigkeit unter § 18 EStG fällt",
      "Abgegebener Fragebogen zur steuerlichen Erfassung",
      "Entscheidung zur Kleinunternehmerregelung",
      "KSK-Pflicht und Haftpflicht geklärt",
      "Rechnung mit allen Pflichtangaben"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuer- oder Rechtsberatung. Ob du freiberuflich tätig bist, entscheidet im Zweifel das Finanzamt anhand deiner Tätigkeit."
  },
  "gbr-gruenden": {
    "seoTitle": "GbR gründen: Vertrag, Steuern & eGbR-Eintrag",
    "seoDescription": "GbR mit Mitgründer gründen: Gesellschaftsvertrag ohne Notar, Gewerbe, Steuernummer, Konto, optional eGbR im Gesellschaftsregister und Weg zur GmbH.",
    "lead": "Dieser Guide bringt dich und deine Mitgründer mit der GbR an den Start: Gesellschaftsvertrag, Gewerbeanmeldung, Steuernummer, Konto und, wo nötig, die Eintragung als eGbR. Dazu der Plan, wie ihr später in eine GmbH wechselt.",
    "urgency": "In der GbR haftet jeder Gesellschafter persönlich für alle Schulden der Gesellschaft, auch für die, die der andere gemacht hat. Ohne schriftlichen Vertrag gelten bei Streit die gesetzlichen Regeln, die selten zu eurer Verteilung von Geld und Arbeit passen. Der Guide zeigt euch, was in den Vertrag gehört und wann sich der Wechsel in eine GmbH lohnt.",
    "outcomes": [
      "Gesellschaftsvertrag mit Regeln zu Beteiligung, Geschäftsführung und Ausstieg",
      "Gewerbeanmeldung und Steuernummer der GbR",
      "Geschäftskonto auf den Namen der GbR",
      "Entscheidung, ob ihr euch als eGbR eintragen lasst",
      "Plan für Einbringung oder Formwechsel in eine GmbH"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Beim Gesellschaftsvertrag und bei der Haftung lohnt sich im Zweifel anwaltliche Prüfung."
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
    "seoTitle": "AG gründen: Ablauf, Kosten & Gründungsprüfung",
    "seoDescription": "Aktiengesellschaft gründen: 50.000 € Grundkapital, Satzung, Aufsichtsrat, Gründungsprüfung, 600 € Handelsregister und Aktienregister Schritt für Schritt.",
    "lead": "Dieser Guide führt dich durch die Gründung einer Aktiengesellschaft: Satzung, Aufsichtsrat und Vorstand, Gründungsbericht und Gründungsprüfung, Einzahlung, Handelsregister und Aktienregister. Für Gründer, die die AG bewusst der GmbH vorziehen.",
    "urgency": "Die AG-Gründung hat mehr Pflichtschritte als die GmbH: mindestens drei Aufsichtsräte, ein Gründungsbericht und fast immer eine externe Gründungsprüfung, weil der Gründer meist selbst im Vorstand sitzt. Wer das nicht einplant, wartet länger auf die Eintragung. Der Guide zeigt dir jeden Schritt mit den gesetzlichen Grundlagen und den Kosten.",
    "outcomes": [
      "Begründete Entscheidung zwischen AG und GmbH",
      "Notariell festgestellte Satzung mit bestelltem Aufsichtsrat",
      "Durchgeführte Gründungsprüfung und eingetragene AG",
      "Eingezahltes Grundkapital mit Bankbestätigung",
      "Aktienregister und Plan für die erste Hauptversammlung"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechts- oder Steuerberatung. Die AG-Gründung sollte von Notar und Fachanwalt begleitet werden."
  },
  "verein-gug": {
    "seoTitle": "Verein (e.V.) oder gUG gründen: Gemeinnützigkeit",
    "seoDescription": "e.V. oder gemeinnützige UG gründen: Satzung nach Mustersatzung, Eintragung (e.V. 75 €), Feststellung nach § 60a AO und Zuwendungsbestätigungen.",
    "lead": "Dieser Guide zeigt dir, wie du einen e.V. oder eine gemeinnützige UG gründest und die Gemeinnützigkeit beim Finanzamt bekommst: Satzung, Gründungsversammlung oder Notar, Registereintragung, Feststellung nach § 60a AO und Zuwendungsbestätigungen.",
    "urgency": "Ob ihr gemeinnützig seid, entscheidet das Finanzamt zuerst an der Satzung. Fehlen die Festlegungen der Mustersatzung aus der Abgabenordnung, gibt es keine Feststellung, und ohne Feststellung dürft ihr keine Zuwendungsbestätigungen ausstellen. Der Guide zeigt euch, was in die Satzung gehört, was die Eintragung kostet und wie ihr Spenden korrekt bestätigt.",
    "outcomes": [
      "Bewusste Wahl zwischen e.V. und gUG",
      "Satzung mit allen Festlegungen der Mustersatzung",
      "Eintragung im Vereins- oder Handelsregister",
      "Feststellung der Satzungsmäßigkeit nach § 60a AO",
      "Zuwendungsbestätigungen nach amtlichem Muster"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechts- oder Steuerberatung. Über die Gemeinnützigkeit entscheidet das Finanzamt anhand eurer Satzung und tatsächlichen Arbeit."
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
    "seoDescription": "Meta Ads einrichten: Business-Portfolio, Pixel, Conversions API, Domain, Zielgruppen und erste Umsatz-Kampagne, mit Cookie-Einwilligung und Reverse Charge.",
    "lead": "Dieser Guide führt dich durch das komplette Meta-Ads-Setup: Business-Portfolio (früher Business Manager), Pixel, Conversions API, Domain-Bestätigung, Zielgruppen und deine erste Umsatz-Kampagne. Für Shop-Betreiber, die sauber messen und das Konto selbst besitzen wollen.",
    "urgency": "Meta optimiert auf die Käufe, die es gemeldet bekommt. Fehlt der Pixel oder zählt er doppelt, lernt der Algorithmus aus falschen Daten. Dazu kommen deutsche Besonderheiten, die englische Anleitungen auslassen: Einwilligung im Cookie-Banner vor dem Pixel, Reverse Charge auf Meta-Rechnungen, heikle Kundenlisten-Uploads. Der Guide geht das in der richtigen Reihenfolge durch.",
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
    "seoDescription": "Klaviyo Schritt für Schritt einrichten: Shop-Anbindung, eigene Absenderdomain mit DKIM und DMARC, Pop-up mit Double-Opt-In und Welcome-Flow. Preise Stand 12/2026.",
    "lead": "Dieser Guide bringt dein Klaviyo von null bis zum aktiven Welcome-Flow, Account, Shopify-/WooCommerce-Sync, DKIM-konforme Sender-Domain, Pop-Up und automatisierte Willkommensstrecke. Für Shop-Betreiber, die mit E-Mail wiederkehrenden Umsatz aufbauen wollen.",
    "urgency": "Gmail und Outlook sortieren Massenmails ohne SPF, DKIM und DMARC aus, und ohne Pop-up und Welcome-Flow verlässt jeder Besucher deinen Shop, ohne dass du ihn wieder erreichst. Beides richtest du einmal ein, danach läuft die Strecke von selbst. Der Guide führt dich in einem Arbeitstag durch Konto, DNS-Einträge, Anmeldung und Welcome-Flow.",
    "outcomes": [
      "Klaviyo-Account mit Shopify- oder WooCommerce-Sync verbunden",
      "DKIM-konforme Sender-Domain eingerichtet für hohe Zustellraten",
      "Pop-Up zur E-Mail-Sammlung auf der Webseite live",
      "Automatisierter Welcome-Flow aktiv geschaltet",
      "Flow-Report, in dem du Umsatz und Abmeldungen je Mail siehst"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Rechtsberatung. Klaviyo-Oberfläche, Preise (Stand 12/2026) und Zustell-Anforderungen können sich ändern."
  },
  "google-ads-merchant-console-setup": {
    "seoTitle": "Google Ads, Merchant Center & Console Setup",
    "seoDescription": "Google Ads, Merchant Center und Search Console einrichten: Feed mit Grundpreis, Consent Mode v2, Markenkampagne und Performance Max. Setup in 1-2 Tagen.",
    "lead": "Dieser Guide verknüpft alle drei Google-Properties, Ads, Merchant Center und Search Console, bis zum Produkt-Feed, verifizierter Property und erster publishbarer Search-Kampagne. Für Shop-Betreiber, die Paid, Shopping und SEO-Tracking sauber aufstellen wollen.",
    "urgency": "Neue Shops scheitern im Merchant Center oft an Kleinigkeiten: Preis im Feed anders als im Shop, fehlender Grundpreis, kein Impressum, keine Rückgabe-Infos. Dann sperrt Google das Konto wegen falscher Darstellung. Dazu kommt der Einwilligungsmodus, ohne den Google Daten aus dem EWR nicht für personalisierte Werbung nutzt. Der Guide geht alle drei Google-Konten in der richtigen Reihenfolge durch.",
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
    "seoTitle": "SEO Schritt für Schritt: Setup, Inhalte, Links 2026",
    "seoDescription": "SEO in acht Phasen: Search Console, Technik, Keywords, Inhalte, Markup, Links und Monitoring. Mit Googles Regeln 2026 zu KI-Übersichten, FAQ-Markup und Spam.",
    "lead": "Dieser Guide baut deine SEO von Grund auf, Search Console, Sitemap, Schema-Markup, fünf Pillar-Content-Stücke und ein Backlink-Outreach-Prozess. Für Gründer und Shop-Betreiber, die organischen Traffic statt dauerhafter Ad-Kosten wollen.",
    "urgency": "SEO wirkt mit Verzögerung, deshalb kostet jeder Monat ohne Grundlage später Zeit. Gleichzeitig sind viele Anleitungen überholt: FAQ-Rich-Results zeigt Google seit Mai 2026 nicht mehr, gekaufte Links und Masseninhalte stuft Google als Spam ein, und für KI-Übersichten gelten laut Google die normalen SEO-Grundlagen. Der Guide führt dich durch die Schritte, die heute noch zählen.",
    "outcomes": [
      "Search Console, Sitemap und Schema-Markup sauber eingerichtet",
      "Technische SEO-Basis ohne Crawling- und Indexierungsfehler",
      "Erste Hauptseiten mit Unterartikeln für deine wichtigsten Suchbegriffe",
      "Backlink-Outreach-Prozess aufgesetzt und am Laufen",
      "Monitoring aktiv, um Rankings und Fortschritt zu verfolgen"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung; SEO-Ergebnisse sind nicht vorhersagbar, hängen von Wettbewerb und Aufwand ab, und Google-Algorithmen ändern sich laufend."
  },
  "tiktok-ads-setup": {
    "seoTitle": "TikTok Ads Setup: Konto, Pixel & erste Kampagne",
    "seoDescription": "TikTok Ads einrichten: Business Center, Pixel, Events API, Werbekonto und erste Spark Ad, mit Mindestbudgets, Prüfregeln und Reverse Charge.",
    "lead": "Dieser Guide bringt dich click-by-click von null bis zur ersten live geschalteten TikTok-Spark-Ad: Business Center, Pixel, Events API und Werbekonto inklusive. Für Gründer, D2C-Shops und Creator, die TikTok als Paid-Kanal erschließen wollen.",
    "urgency": "Ein falsch eingebauter Pixel heißt, dass TikTok auf Käufe optimiert, die es nie sieht. Dazu kommen Regeln, die englische Anleitungen auslassen: Einwilligung im Cookie-Banner vor dem Pixel, Mindestbudget pro Anzeigengruppe, Reverse Charge auf die Rechnung, Nutzungsrechte bei Creator-Videos. Der Guide führt dich vom Business Center bis zur ersten Spark Ad.",
    "outcomes": [
      "Live TikTok-Werbekonto mit verifiziertem Business Center",
      "Pixel plus Events API sauber installiert und Conversions tracken korrekt",
      "Custom-Audiences und Retargeting-Basis eingerichtet",
      "Eine publishbare Conversion-Spark-Ad fertig zum Launch",
      "Test-Budget, das die Mindestbudgets von TikTok einhält"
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
    "seoDescription": "WEEE-Registrierung nach ElektroG: Reg.-Nr. bei der stiftung ear, amtliche Gebühren, Garantie, Monatsmeldung bis zum 15. und was Marktplätze prüfen.",
    "lead": "Dieser Guide führt dich durch die WEEE-Registrierung nach ElektroG bei der stiftung ear: von der Einordnung deines Produkts über Garantie und Gebühren bis zur Monatsmeldung und den Pflichten für andere EU-Länder und Batterien.",
    "urgency": "Wer Elektrogeräte ohne gültige Registrierung anbietet, riskiert Bußgelder bis 100.000 € und Abmahnungen. Marktplätze dürfen solche Geräte nicht anbieten lassen, Fulfilment-Dienstleister dürfen sie nicht versenden. Die stiftung ear rechnet bei vollständigem Antrag mit 2 bis 4 Wochen Bearbeitung, also gehört die Registrierung vor den Launch. Mit GründerX gehst du jeden Schritt der Reihe nach durch.",
    "outcomes": [
      "Gültige WEEE-Reg.-Nr. (DE…) je Marke und Geräteart",
      "Garantie für B2C-Geräte oder Rücknahmekonzept für B2B",
      "Nummer in allen Angeboten und Rechnungen, Geräte richtig gekennzeichnet",
      "Monatsmeldungen bis zum 15. und Jahresmeldung bis 30.04. im Kalender",
      "Ein Plan für Batterien, Verpackung und andere EU-Länder"
    ],
    "disclaimer": "Dieser Guide bietet Orientierung und ersetzt keine Rechtsberatung. ElektroG-Pflichten, Gebühren und ear-Anforderungen können sich ändern; Stand Dezember 2026."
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
    "seoTitle": "DAC7: Plattform-Meldepflicht für Verkäufer erklärt",
    "seoDescription": "DAC7 und PStTG: Was Amazon, eBay und Co. bis 31.01. ans BZSt melden, ab wann du gemeldet wirst, welche Daten du liefern musst und wie du die Meldung abgleichst.",
    "lead": "Dieser Guide erklärt dir die DAC7-Meldepflicht der Plattformen: was Amazon, eBay, Etsy und andere ans Bundeszentralamt für Steuern melden, welche Daten du hinterlegen musst und wie du die jährliche Mitteilung mit deiner Buchhaltung abgleichst.",
    "urgency": "Lieferst du die angeforderten Daten nicht, muss die Plattform dich nach zwei Erinnerungen sperren oder Auszahlungen einbehalten. Und weil die gemeldeten Erlöse beim Finanzamt landen, fallen Abweichungen zu deiner Steuererklärung auf. Mit GründerX hinterlegst du die Daten richtig und weißt, wie du die gemeldeten Zahlen liest.",
    "outcomes": [
      "Korrekt hinterlegte Steuerdaten bei allen Plattformen",
      "Keine Sperre oder einbehaltene Auszahlung wegen fehlender DAC7-Angaben",
      "Klarheit über die 30-Verkäufe- und 2.000-€-Grenze je Plattform",
      "Jahresmitteilungen der Plattformen geprüft und mit der Buchhaltung abgeglichen",
      "Eine Erklärung für Abweichungen, falls das Finanzamt nachfragt"
    ],
    "disclaimer": "Dieser Guide dient der Orientierung und ersetzt keine Steuerberatung. Meldepflichten und Grenzen können sich ändern; Stand Dezember 2026."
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
    "seoDescription": "Erste Webseite bauen und bei Google sichtbar werden: Baukasten oder KI-Tool, Impressum nach § 5 DDG, Cookie-Banner, Search Console, Sitemap, On-Page-SEO.",
    "lead": "Dieser Guide zeigt dir, wie du deine erste Webseite mit Baukasten, Shopsystem oder KI-Werkzeug live bringst, die Pflichtseiten (Impressum, Datenschutz, Cookie-Banner, ggf. Barrierefreiheit) richtig anlegst, sie in der Google Search Console bestätigst und mit On-Page-SEO startklar machst.",
    "urgency": "SEO braucht Vorlauf, deshalb lohnt es sich, Search Console, Sitemap und saubere Seitenstruktur gleich zum Start einzurichten. Dazu kommen Fehler, die Geld kosten: ein Hosting-Tarif, der kommerzielle Nutzung verbietet, ein lückenhaftes Impressum oder Tracking ohne Einwilligung, beides typische Abmahngründe. Der Guide geht vom Baukasten bis zur Indexierung jeden Schritt durch.",
    "outcomes": [
      "Live-Webseite mit sauberer technischer Basis und vollständigen Pflichtseiten",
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
    "urgency": "Mit KI-Tools und Cross-Platform-Frameworks baust du heute vieles allein, wofür du früher eine Agentur gebraucht hättest. Aber die Stores sind ein Minenfeld für Erstgründer: Googles 12-Tester-Pflicht blockiert deinen Launch um Wochen, wenn du sie zu spät entdeckst, Apples Review lehnt Template-Apps gnadenlos ab, und wer die Store-Auszahlungen falsch verbucht, zahlt doppelt Umsatzsteuer. Jeder dieser Fehler kostet Wochen oder Geld, dieser Guide räumt sie in der richtigen Reihenfolge ab, damit deine App beim ersten ernsthaften Anlauf live geht.",
    "outcomes": [
      "Deine App live im Apple App Store und Google Play Store",
      "Developer-Accounts korrekt aufgesetzt (inkl. D-U-N-S, Trader-Status und Googles 12-Tester-Pflicht)",
      "Bestandener App-Review mit Vorab-Check gegen die häufigsten Ablehnungsgründe",
      "Monetarisierung mit Abo oder In-App-Käufen und den aktuellen Store-Gebühren für kleine Entwickler (Stand 12/2026)",
      "DSGVO-konforme Rechtstexte, Privacy-Labels und Data-Safety-Angaben",
      "Store-Auszahlungen steuerlich korrekt verbucht (Reverse Charge, ZM, Sonderfall Kleinunternehmer)"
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
