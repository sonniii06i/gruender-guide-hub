// AUTO-GENERIERT aus playbooks.ts (umsetzungskritische Step-Felder + ab Schritt 4 die description).
// Liegt NUR im Edge-Function-Bundle (Server) — niemals im Client-Bundle.
// Struktur: playbookSlug -> stepSlug -> { checklist?, fields?, externalLinks?, warning?, extendedNotes?, description? }

export const GUIDE_SECURE: Record<string, Record<string, Record<string, unknown>>> = {
  "gmbh-gruendung": {
    "name": {
      "checklist": [
        "Name + Rechtsform-Zusatz \"GmbH\" muss enthalten sein (§4 GmbHG)",
        "Geographische Bezeichnungen (Deutsche / Bayerische / Berliner) nur mit IHK-Vorabprüfung",
        "Keine irreführenden Begriffe (z.B. \"Bank\", \"Versicherung\" → Sonder-Erlaubnis)",
        "Im Handelsregister vor Ort suchen: gleicher Name desselben Amtsgerichtsbezirks blockiert",
        "DPMA-Suche: identische + ähnliche Marke in deinen Klassen",
        "EUIPO eSearch: EU-Marke prüfen",
        "Domain-Verfügbarkeit (.de, .com, ggf. .shop / .io) prüfen",
        "Social-Handles parallel sichern (IG, TikTok, X, LinkedIn)"
      ],
      "fields": [
        {
          "name": "company_name",
          "label": "Firmenname (mit Rechtsform-Zusatz)"
        }
      ],
      "externalLinks": [
        {
          "label": "Handelsregister-Suche",
          "url": "https://www.handelsregister.de/rp_web/welcome.xhtml"
        },
        {
          "label": "DPMA Marken-Register",
          "url": "https://register.dpma.de/DPMAregister/marke/einsteiger"
        },
        {
          "label": "EUIPO eSearch (EU-Marke)",
          "url": "https://euipo.europa.eu/eSearch"
        },
        {
          "label": "Domain-Check denic (.de)",
          "url": "https://www.denic.de/webwhois/"
        },
        {
          "label": "IHK-Vorabprüfung Firmennamen",
          "url": "https://www.ihk.de/themenfelder/recht-steuern/handels-gesellschaftsrecht/firmenrecht-firmenbezeichnung-1147110"
        }
      ],
      "extendedNotes": [
        "IHK-Vorabprüfung ist KOSTENFREI und in 1-3 Werktagen zurück. Mach das BEVOR du den Notartermin buchst.",
        "Marken-Recherche-Tipp: such nach phonetischen Ähnlichkeiten (z.B. \"Krea\" findet auch \"Kreya\", \"Crea\"), nicht nur exakter Match."
      ]
    },
    "satzung": {
      "checklist": [
        "Firmenname final (mit \"GmbH\"-Zusatz)",
        "Sitz der Gesellschaft (Stadt, nicht ganze Adresse)",
        "Geschäftsanschrift (Straße, PLZ, Ort), muss tatsächliche Adresse sein, kein Postfach",
        "Geschäftsgegenstand (möglichst weit gefasst, aber nicht \"beliebige Tätigkeit\")",
        "Stammkapital (mind. 25.000 €, davon 12.500 € sofort einzuzahlen)",
        "Gesellschafter mit voller Namen, Geburtsdatum, Anschrift, Steuer-ID",
        "Gesellschafter-Anteile in EUR (jeder Anteil min. 1 €, müssen sich zu Stammkapital aufaddieren)",
        "Geschäftsführer benennen (Gesellschafter selbst oder externer GF)",
        "Vertretungsregelung (Einzel-Vertretung ja/nein)",
        "Geschäftsjahr (Standard: Kalenderjahr)",
        "Bei Sacheinlage: Sacheinlage-Vereinbarung + Werthaltigkeitsnachweis"
      ],
      "fields": [
        {
          "name": "stammkapital",
          "label": "Stammkapital (€)",
          "type": "number"
        },
        {
          "name": "geschaeftsgegenstand",
          "label": "Geschäftsgegenstand",
          "type": "textarea"
        },
        {
          "name": "sitz",
          "label": "Sitz (Stadt)"
        },
        {
          "name": "geschaeftsanschrift",
          "label": "Geschäftsanschrift"
        }
      ],
      "warning": "Wenn der Geschäftsgegenstand zu eng ist (z.B. \"Vertrieb von Sneakern Marke X\"), brauchst du bei jeder Erweiterung eine Satzungsänderung mit Notar (~600 €). Lieber breit fassen."
    },
    "notar-vorbereitung": {
      "checklist": [
        "Personalausweis (Original, gültig) ODER gültiger Reisepass, jeder Gesellschafter persönlich!",
        "Steuer-ID jeder Person (11-stellig, vom BZSt), für das Transparenzregister",
        "Bei ausländischen Gesellschaftern: Reisepass + ggf. Apostille / Übersetzung",
        "Vollmacht (notariell beglaubigt!) falls einer der Gesellschafter sich vertreten lässt",
        "Bei Sacheinlage: Sacheinlage-Vereinbarung + Werthaltigkeitsbescheinigung",
        "Eheliche Güterstand-Erklärung NUR falls Gesellschafter \"Vermögen im Ganzen\" einbringt (§1365 BGB), bei normaler Beteiligung NICHT nötig",
        "Geschäftsanschrift schriftlich vorbereitet (Straße, PLZ, Ort)",
        "Geld für Notarkosten (i.d.R. Lastschrift / Überweisung im Nachgang, kein Bargeld)"
      ],
      "warning": "Persönliches Erscheinen aller Gesellschafter ist Pflicht, eine Vollmacht funktioniert nur, wenn sie selbst notariell beglaubigt wurde (was ggf. einen Vor-Termin erfordert). Plane das ein, wenn ein Mitgesellschafter im Ausland sitzt.",
      "extendedNotes": [
        "Notarkosten (Bargründung 25k Stammkapital, 1 Gesellschafter, 1 GF): typisch 800-1.200 € inkl. HR-Anmeldung. Mehrere Gesellschafter / Sacheinlage: 1.500-2.500 €.",
        "Falls einer der Gesellschafter eine juristische Person ist: HR-Auszug + aktueller Gesellschaftsvertrag + Vertretungsbescheinigung dieser Gesellschaft mitbringen.",
        "Manche Notare wollen zusätzlich eine Meldebescheinigung, meist reicht aber der Personalausweis. Vorab beim Notar kurz nachfragen."
      ]
    },
    "notar": {
      "fields": [
        {
          "name": "notar_name",
          "label": "Notar-Name & Kanzlei"
        },
        {
          "name": "termin",
          "label": "Termin",
          "type": "date"
        },
        {
          "name": "kosten_brutto",
          "label": "Notar-Kosten brutto (€)",
          "type": "number"
        }
      ],
      "extendedNotes": [
        "Nach Beurkundung gilt deine Gesellschaft als \"GmbH i.G.\" (in Gründung). Du darfst Geschäfte machen, aber jede Vereinbarung haftet bis HR-Eintrag noch persönlich (Handelnden-Haftung §11 GmbHG).",
        "Nimm im Termin sofort die Bank-Eröffnungsunterlagen mit (Notar-Bescheinigung, Beurkundung als PDF), viele Banken brauchen das."
      ],
      "description": "Der Notar liest den Gesellschaftsvertrag vor (Pflicht, ca. 30-60 Min), du unterschreibst. Direkt anschließend reicht der Notar via beA-Postfach die Anmeldung beim Amtsgericht ein."
    },
    "konto": {
      "checklist": [
        "Notar-Beurkundung als PDF",
        "Personalausweise / Pässe aller wirtschaftlich Berechtigten (≥ 25 % Anteil)",
        "Steuer-ID aller wirtschaftlich Berechtigten",
        "Geschäftsadresse + Mietvertrag / Coworking-Bestätigung (manche Banken)",
        "Geschäftsmodell-Beschreibung + geschätzter Umsatz Jahr 1",
        "Liste der wirtschaftlich Berechtigten (für GwG-Pflicht)",
        "Bei mehreren GFs: Kopien aller Pässe + Vertretungsregelung"
      ],
      "externalLinks": [
        {
          "label": "Anbieter-Vergleich Geschäftskonten",
          "url": "/anbieter#banking-de"
        }
      ],
      "extendedNotes": [
        "Hausbanken (Sparkasse, Volksbank, Commerzbank) brauchen 2-4 Wochen für das Konto, bauen aber Kreditbeziehung auf. Neobanken (Finom, Qonto, Holvi) öffnen in 24-72h, sind aber für Bargründung & klassische Hausbankrolle weniger geeignet.",
        "Achte darauf, dass die Bank explizit \"GmbH i.G.\"-Konten eröffnet, nicht alle Neobanken können das (Commerzbank Geschäftskonto, Postbank, Sparkassen ja; manche Neos nicht).",
        "Du brauchst das KEIN reguläres Geschäftskonto, ein dezidiertes \"Treuhandkonto i.G.\" reicht zur Stammkapitaleinzahlung. Viele Banken bieten beides parallel."
      ],
      "description": "Konto eröffnest du auf den Namen \"[Firma] i.G.\" (in Gründung). Sobald HR-Eintrag durch ist, wird das Konto auf den Endnamen umgestellt. Stammkapital wird hier eingezahlt."
    },
    "einzahlung": {
      "checklist": [
        "Mind. 12.500 € auf das GmbH-i.G.-Konto überwiesen (≥ 50 % bei Bargründung)",
        "Bei Sacheinlage: 100 % erbracht + Sachgründungsbericht beim Notar",
        "Bestätigung der Bank über Eingang anfordern (formlos via Online-Banking-Postfach möglich, bei Hausbanken meist physischer Brief)",
        "Bestätigung als PDF an Notar weitergeleitet",
        "Notar reicht beglaubigte HR-Anmeldung beim zuständigen Amtsgericht ein (per beA)"
      ],
      "warning": "Bis HR-Eintrag DARFST du das Stammkapital nicht ausgeben (außer für Gründungskosten gemäß Satzung). Sonst Strafe wegen verdeckter Einlagenrückgewähr (§30 GmbHG).",
      "extendedNotes": [
        "Die restlichen 12.500 € der GmbH (Differenz zwischen Mindesteinzahlung und Stammkapital) müssen lt. Gesetz noch nicht eingezahlt sein, in der Praxis fast immer trotzdem komplett einzahlen, um Rest-Forderung zu vermeiden."
      ],
      "description": "Nach Konto-Eröffnung mind. 12.500 € (50%) auf das GmbH-i.G.-Konto einzahlen. Bank bestätigt, diese Bestätigung braucht der Notar, BEVOR er die HR-Anmeldung abschickt."
    },
    "hr": {
      "externalLinks": [
        {
          "label": "Status prüfen (Handelsregister)",
          "url": "https://www.handelsregister.de/rp_web/welcome.xhtml"
        },
        {
          "label": "Bekanntmachungen suchen (Unternehmensregister)",
          "url": "https://www.unternehmensregister.de"
        }
      ],
      "extendedNotes": [
        "Tipp: Du kannst beim zuständigen Amtsgericht (i.d.R. Handelsregister beim Amtsgericht der Stadt) anrufen und nach dem Stand fragen, hilft bei Verzögerungen.",
        "Sobald HR-Eintrag durch ist, fällt der Zusatz \"i.G.\" weg. Bestelle dann gleich einen kostenpflichtigen HR-Auszug (~5 €) bei handelsregister.de, du brauchst ihn für Bank, Gewerbeamt, Marken-Anmeldung."
      ],
      "description": "Notar reicht via beA ein, Amtsgericht prüft Form (Sitz, Name, Stammkapital, Vertretungsregel). Dauert 1-3 Wochen, bei kompletten Unterlagen typisch 5-10 Werktage. Eintragungsgebühr ~150 € + Bekanntmachungs-Gebühr ~5 € (von Notar weiterberechnet)."
    },
    "gewerbe": {
      "checklist": [
        "Aktueller HR-Auszug (Original oder beglaubigte Kopie, < 4 Wochen alt)",
        "Personalausweis / Reisepass des Geschäftsführers",
        "Geschäftsführer-Bestellungsbeschluss (kommt vom Notar)",
        "Bei nicht-EU-Geschäftsführer: Aufenthaltstitel mit Erlaubnis zur selbstständigen/unselbständigen Erwerbstätigkeit",
        "Bei reglementierten Tätigkeiten (Handwerk, Gastronomie, Finanzdienstleistung): zusätzliche Genehmigungen",
        "20-60 € Gebühr (Bar / EC-Karte vor Ort, online Lastschrift)"
      ],
      "externalLinks": [
        {
          "label": "Gewerbeamt-Suche (BMWK)",
          "url": "https://www.bmwk.de/Redaktion/DE/Artikel/Existenzgruendung/gewerbeanmeldung.html"
        },
        {
          "label": "Online: Berlin",
          "url": "https://service.berlin.de/dienstleistung/305235/"
        },
        {
          "label": "Online: Hamburg",
          "url": "https://www.hamburg.de/gewerbeanmeldung/"
        },
        {
          "label": "Online: München",
          "url": "https://stadt.muenchen.de/service/info/gewerbeamt/10261550/"
        },
        {
          "label": "Online: Köln",
          "url": "https://www.stadt-koeln.de/leben-in-koeln/wirtschaft/online-gewerbeanmeldung"
        },
        {
          "label": "Online: Frankfurt",
          "url": "https://frankfurt.de/service-und-rathaus/online-services/gewerbeamt"
        }
      ],
      "extendedNotes": [
        "Das Gewerbeamt informiert AUTOMATISCH: Finanzamt (für Steuernummer-Anschreiben), IHK, Berufsgenossenschaft. Du musst diese drei NICHT separat anmelden.",
        "Trotzdem: Du musst aktiv den ELSTER-Fragebogen ausfüllen (siehe nächster Schritt) und ggf. proaktiv die USt-ID beim BZSt beantragen."
      ],
      "description": "Nach HR-Eintrag innerhalb 1 Woche beim örtlichen Gewerbeamt der Stadt anmelden. 20-60 € Gebühr. Online-Portale gibt's in den meisten Großstädten."
    },
    "fa": {
      "checklist": [
        "ELSTER-Konto erstellen (Zertifikat dauert 2-4 Wochen per Post, JETZT machen!)",
        "Fragebogen FsE für juristische Personen ausfüllen",
        "Geschätzter Umsatz Jahr 1 + Jahr 2 (realistisch, Finanzamt richtet danach Voranmeldungs-Pflichten ein)",
        "Geschätzter Gewinn Jahr 1 (für KSt-Vorauszahlungen)",
        "Bankverbindung der GmbH",
        "Wahl: Ist-Versteuerung (USt erst bei Geldeingang, max 800k Vorjahresumsatz) vs. Soll-Versteuerung (USt sofort bei Rechnungstellung)",
        "Wahl: Monatliche oder quartalsweise USt-Voranmeldung (ab 7.500 € USt-Schuld monatlich Pflicht)",
        "USt-ID separat beim BZSt beantragen wenn EU-Geschäfte geplant",
        "Kleinunternehmer-Wahl (§19 UStG) erwägen wenn Umsätze < 25k Vorjahr & < 100k laufend (Reform 2025, siehe Kleinunternehmer-Playbook)"
      ],
      "externalLinks": [
        {
          "label": "ELSTER: Fragebogen FsE (jur. Personen)",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewjur"
        },
        {
          "label": "ELSTER-Konto erstellen",
          "url": "https://www.elster.de/eportal/registrierung-auswahl"
        },
        {
          "label": "USt-ID beantragen (BZSt)",
          "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html"
        }
      ],
      "warning": "Frist 1 Monat ab Tätigkeitsaufnahme = ab HR-Eintrag oder erstem Auftrag. Säumniszuschlag möglich.",
      "extendedNotes": [
        "Realistische Umsatzschätzung im FsE: zu hoch = hohe KSt-Vorauszahlungen die du jeden Quartal entrichtest. Zu niedrig = ggf. später Nachzahlung + Verzugszinsen. Sprich kurz mit StB.",
        "Ist-Versteuerung lohnt fast immer (USt erst zahlen, wenn Geld da ist), wähle das bei FsE wenn Vorjahresumsatz < 800k."
      ],
      "description": "Pflicht innerhalb 1 Monat ab Aufnahme der Tätigkeit. Fragebogen zur steuerlichen Erfassung (FsE) → Finanzamt vergibt Steuernummer (für Rechnungen) und ggf. USt-ID (parallel). Ohne Steuernummer keine Rechnungen."
    },
    "transparenzregister": {
      "checklist": [
        "Bundesanzeiger-Konto erstellen (kostenlos)",
        "Wirtschaftlich Berechtigte identifizieren (jeder ≥ 25 % Anteil oder Stimmrecht)",
        "Pro Person: Vorname, Nachname, Geburtsdatum, Wohnort (Stadt), Staatsangehörigkeit, Art und Umfang des wirtschaftlichen Interesses",
        "Eintragung im Transparenzregister",
        "Eintragung jährlich aktualisieren (oder bei Änderung)"
      ],
      "externalLinks": [
        {
          "label": "Transparenzregister",
          "url": "https://www.transparenzregister.de"
        },
        {
          "label": "Hilfe-Center",
          "url": "https://www.transparenzregister.de/treg/de/hilfe"
        }
      ],
      "warning": "Bußgelder ab 1.000 €, in Extremfällen bis 1 Mio. €. Auch bei kleinen Verstößen wird gemahnt.",
      "description": "Pflicht seit 2021 für ALLE GmbHs. Wirtschaftlich Berechtigte (≥ 25 % Anteil oder Kontrolle) eintragen. Bei Versäumnis: Bußgeld i.d.R. bis 100.000 €, in schweren/wiederholten Fällen bis 1 Mio. € (§ 56 GwG)."
    },
    "ihk": {
      "externalLinks": [
        {
          "label": "IHK-Suche (deine zuständige IHK)",
          "url": "https://www.ihk.de/finden"
        },
        {
          "label": "Beitragsrechner (DIHK)",
          "url": "https://www.dihk.de"
        }
      ],
      "extendedNotes": [
        "Solo-Gründer mit Gewinn < 5.200 € im 1. Jahr sind oft beitragsbefreit (variabel je IHK). Frag direkt nach.",
        "Bei IHK-Mitgliedschaft kannst du kostenlose Beratung, Existenzgründungs-Seminare, Außenwirtschafts-Hilfe nutzen."
      ],
      "description": "Automatische Pflichtmitgliedschaft ab Gewerbeanmeldung. Du musst nichts tun, die IHK kommt auf dich zu. Im 1. Jahr meist nur Grundbeitrag (50-300 €), ab Gewinn-Schwelle umlageabhängig."
    },
    "sv-ag": {
      "checklist": [
        "Berufsgenossenschaft eintragen (binnen 1 Woche nach AN-Einstellung)",
        "Betriebsnummer bei Agentur für Arbeit beantragen (für Lohnsteuer-Anmeldung)",
        "Bei Solo-GF mit ≥ 50 % Anteilen: meist sozialversicherungsfrei, aber freiwillige KV/RV erwägen",
        "Bei Solo-GF mit < 50 % Anteilen: Status-Feststellung bei DRV-Clearingstelle (Pflicht)",
        "Bei AG einstellen: Lohnsteuerabführung in ELSTER + KV/RV/AV/PV in DEÜV-Verfahren"
      ],
      "externalLinks": [
        {
          "label": "Berufsgenossenschaft finden (DGUV)",
          "url": "https://www.dguv.de/de/bg-uk-lv/index.jsp"
        },
        {
          "label": "Betriebsnummer beantragen (BA)",
          "url": "https://www.arbeitsagentur.de/unternehmen/betriebsnummern-service"
        },
        {
          "label": "Statusfeststellung Clearingstelle DRV (Form V0027)",
          "url": "https://www.deutsche-rentenversicherung.de/SharedDocs/Formulare/DE/_pdf/V0027.html"
        }
      ],
      "warning": "Status-Feststellung lieber proaktiv durchführen, bevor das Finanzamt oder die Krankenkasse 5 Jahre rückwirkend Sozialversicherungspflicht feststellt = teurer Albtraum.",
      "description": "Berufsgenossenschaft: Pflicht binnen 1 Woche ab Anmeldung des ersten Mitarbeiters (oder bei manchen Branchen sofort). Geschäftsführer-Status beim Sozialversicherungsrecht klären (Status-Feststellung Clearingstelle)."
    }
  },
  "ug-gruendung": {
    "name": {
      "checklist": [
        "Voll ausgeschriebener Zusatz \"UG (haftungsbeschränkt)\" Pflicht",
        "Handelsregister-Suche im Amtsgerichtsbezirk",
        "DPMA + EUIPO Marken-Recherche",
        "Domain-Verfügbarkeit (.de, .com, ggf. weitere TLDs)",
        "IHK-Vorabprüfung (kostenfrei, 1-3 Werktage)"
      ],
      "fields": [
        {
          "name": "company_name",
          "label": "Firmenname (mit 'UG (haftungsbeschränkt)')"
        }
      ],
      "externalLinks": [
        {
          "label": "Handelsregister-Suche",
          "url": "https://www.handelsregister.de/rp_web/welcome.xhtml"
        },
        {
          "label": "DPMA Marken-Register",
          "url": "https://register.dpma.de/DPMAregister/marke/einsteiger"
        },
        {
          "label": "EUIPO eSearch",
          "url": "https://euipo.europa.eu/eSearch"
        },
        {
          "label": "Domain-Check denic",
          "url": "https://www.denic.de/webwhois/"
        }
      ],
      "warning": "\"MeinUnternehmen UG\" ohne Klammer-Zusatz ist abmahnfähig (Wettbewerbsverstoß § 5a UWG). Konsistent immer \"UG (haftungsbeschränkt)\" verwenden."
    },
    "stammkapital": {
      "fields": [
        {
          "name": "kapital",
          "label": "Stammkapital (€)",
          "type": "number"
        }
      ],
      "extendedNotes": [
        "Mit 1 € UG sieht man dich nicht ernst (Banken, Kunden), und Notarkosten / Bürokratie sind gleich. Praktischer Mindestbetrag: 500 €.",
        "Bei 5.000 € Stammkapital: noch deutlich unter den 25.000 € einer GmbH, aber \"echtes Kapital\" für Banken-Onboarding und Lieferanten-Bonität.",
        "Sacheinlage bei UG ist VERBOTEN (§5a Abs 2 GmbHG), nur Bargeld möglich."
      ]
    },
    "musterprotokoll": {
      "externalLinks": [
        {
          "label": "Musterprotokoll-Vorlage (BMJ)",
          "url": "https://www.bmj.de/SharedDocs/Gesetzgebungsverfahren/Dokumente/RegE_Musterprotokoll.pdf"
        }
      ],
      "extendedNotes": [
        "Notarkosten Musterprotokoll-UG (1 GF, 1 Gesellschafter, 500 € Stammkapital): ca. 200-300 € all-in.",
        "Notarkosten Individualsatzung-UG (z.B. Vesting, mehrere Klassen): 600-1.200 €.",
        "Wenn du später Investoren aufnehmen willst (Wandeldarlehen, SAFE), brauchst du fast immer Individualsatzung, Musterprotokoll lässt das nicht zu."
      ]
    },
    "notar-vorbereitung": {
      "checklist": [
        "Personalausweis (Original) ODER Reisepass jedes Gesellschafters, persönliches Erscheinen",
        "Steuer-ID jeder Person (für Transparenzregister)",
        "Geschäftsanschrift schriftlich",
        "Geschäftsgegenstand (möglichst weit fassen)",
        "Stammkapital + Aufteilung pro Gesellschafter",
        "Geschäftsführer benennen",
        "Vollmacht (notariell beglaubigt) bei Vertretung"
      ],
      "warning": "100 % Stammkapital muss bar einzahlbar sein. Sacheinlage NICHT zulässig.",
      "description": "Wie GmbH: Personalausweis, Steuer-ID, vorbereitete Daten. Bei Musterprotokoll: alles vereinfacht."
    },
    "notar": {
      "fields": [
        {
          "name": "notar_name",
          "label": "Notar & Kanzlei"
        },
        {
          "name": "termin",
          "label": "Termin",
          "type": "date"
        },
        {
          "name": "kosten_brutto",
          "label": "Notarkosten brutto (€)",
          "type": "number"
        }
      ],
      "description": "Beurkundung + HR-Anmeldung. Bei Musterprotokoll: deutlich kürzer (15-30 Min)."
    },
    "konto": {
      "checklist": [
        "Notar-Beurkundung als PDF",
        "Personalausweise / Pässe aller wirtschaftlich Berechtigten",
        "Steuer-ID aller wirtschaftlich Berechtigten",
        "100 % Stammkapital eingezahlt",
        "Bank-Bestätigung an Notar weitergeleitet"
      ],
      "externalLinks": [
        {
          "label": "Anbieter-Vergleich Geschäftskonten",
          "url": "/anbieter#banking-de"
        }
      ],
      "warning": "Bis HR-Eintrag DARFST du das Stammkapital nicht ausgeben (außer Gründungskosten gemäß Satzung). Strafe wegen Einlagenrückgewähr.",
      "description": "Konto auf \"[Firma] UG (haftungsbeschränkt) i.G.\". 100 % Stammkapital sofort einzahlen (anders als GmbH!). Bank bestätigt Eingang."
    },
    "hr": {
      "externalLinks": [
        {
          "label": "Status prüfen (Handelsregister)",
          "url": "https://www.handelsregister.de/rp_web/welcome.xhtml"
        }
      ],
      "description": "1-3 Wochen typisch. Bei Musterprotokoll oft schneller (5-7 Werktage)."
    },
    "gewerbe": {
      "externalLinks": [
        {
          "label": "Gewerbeamt-Suche (BMWK)",
          "url": "https://www.bmwk.de/Redaktion/DE/Artikel/Existenzgruendung/gewerbeanmeldung.html"
        },
        {
          "label": "Online: Berlin",
          "url": "https://service.berlin.de/dienstleistung/305235/"
        },
        {
          "label": "Online: Hamburg",
          "url": "https://www.hamburg.de/gewerbeanmeldung/"
        },
        {
          "label": "Online: München",
          "url": "https://stadt.muenchen.de/service/info/gewerbeamt/10261550/"
        }
      ],
      "description": "Wie GmbH. HR-Auszug + PA + 20-60 € beim Gewerbeamt. Online-Portale verfügbar."
    },
    "elster": {
      "externalLinks": [
        {
          "label": "ELSTER: Fragebogen FsE",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewjur"
        },
        {
          "label": "ELSTER-Konto",
          "url": "https://www.elster.de/eportal/registrierung-auswahl"
        },
        {
          "label": "USt-ID (BZSt)",
          "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html"
        }
      ],
      "extendedNotes": [
        "UG kann auch Kleinunternehmer-Regelung nutzen, siehe Kleinunternehmer-Playbook."
      ],
      "description": "Fragebogen FsE für jur. Personen. Steuernummer + USt-ID parallel beantragen. ELSTER-Zertifikat 2-4 Wochen Postlaufzeit, direkt nach HR-Eintrag starten."
    },
    "transparenzregister": {
      "externalLinks": [
        {
          "label": "Transparenzregister",
          "url": "https://www.transparenzregister.de"
        }
      ],
      "warning": "Bußgelder bis 100.000 €, in schweren Fällen bis 1 Mio. € (§ 56 GwG), bei Versäumnis.",
      "description": "Pflicht, wirtschaftlich Berechtigte eintragen. Wie GmbH."
    },
    "ruecklage": {
      "extendedNotes": [
        "Beispiel: 12.000 € Gewinn Jahr 1 → 3.000 € müssen in Rücklage. Dürfen NICHT ausgeschüttet werden, NICHT an Gesellschafter zurückgezahlt werden.",
        "Solange das Stammkapital unter 25.000 € liegt: Ausschüttungen nur aus dem Gewinnteil, der nach Bildung der Rücklage übrig bleibt.",
        "Die Rücklagenpflicht endet erst, wenn du das Stammkapital per notarieller Kapitalerhöhung (z. B. aus der Rücklage, § 57c GmbHG) auf mindestens 25.000 € erhöhst (§ 5a Abs. 5 GmbHG). Danach darfst du als GmbH firmieren. Notarkosten ~600 €."
      ],
      "description": "UG-Spezifikum (§5a Abs 3 GmbHG): jährlich 25 % des Jahresgewinns als gesetzliche Rücklage bilden, so lange, bis das Stammkapital per Kapitalerhöhung auf 25.000 € angehoben ist (§ 5a Abs. 5 GmbHG). Automatisch wird die UG nicht zur GmbH."
    }
  },
  "einzelunternehmen-gruendung": {
    "konzept": {
      "fields": [
        {
          "name": "company_name",
          "label": "Firmenname / Geschäftsbezeichnung (kein Pflichtfeld bei Einzel)"
        },
        {
          "name": "taetigkeit_kurz",
          "label": "Tätigkeit in 1 Satz"
        },
        {
          "name": "taetigkeit_detail",
          "label": "Detaillierte Beschreibung",
          "type": "textarea"
        }
      ],
      "extendedNotes": [
        "Als Einzelunternehmer brauchst du KEINEN Firmennamen, du firmierst unter deinem eigenen Namen (z.B. \"Max Mustermann\"). Optional ist ein Geschäfts-Zusatz erlaubt (\"Max Mustermann · NaturKosmetik\").",
        "Wenn du einen abweichenden Firmennamen führen willst, geht das nur über Eintragung als \"eingetragener Kaufmann\" (e.K.) im Handelsregister, Notar nötig, ~250 €.",
        "Tipp: schreib die Tätigkeit so konkret wie möglich. \"Online-Handel\" reicht nicht, \"Online-Handel mit selbst hergestellten Naturkosmetik-Produkten via Etsy und Shopify\" ist Gewerbeamt-tauglich."
      ]
    },
    "freiberufler-check": {
      "extendedNotes": [
        "Klassische Freiberufe (§18 EStG): Ärzte, Anwälte, Steuerberater, Architekten, Journalisten, Schriftsteller, Künstler, Dolmetscher, IT-Beratung (umstritten, oft Gewerbe).",
        "Klares Gewerbe: Online-Shop, Affiliate-Marketing, Print-on-Demand, Social-Media-Werbung, Coaching mit konkretem Methoden-Verkauf, Influencer-Brand-Deals.",
        "Hybrid: viele Creator + Coaches haben sowohl-als-auch, dann meist beim Finanzamt klären lassen.",
        "Vorteil Freiberuf: keine GewSt, keine IHK-Pflicht, kein Gewerbeamt-Termin."
      ]
    },
    "altersgrenze": {
      "warning": "Ohne familiengerichtliche Genehmigung darf ein Minderjähriger KEIN Gewerbe selbständig betreiben (§112 BGB). Das Gewerbeamt prüft das Geburtsdatum und lehnt sonst ab.",
      "extendedNotes": [
        "Volljährig (≥18): überspringe den nächsten Schritt \"Familiengericht\".",
        "U18 (auch wenn 17 + 11 Monate): du brauchst die Genehmigung. Das ist KEIN Beinbruch, viele Jugendliche bekommen sie problemlos. Aber 4-12 Wochen Bearbeitungszeit einplanen!",
        "Eltern müssen den Antrag stellen (gesetzliche Vertreter), du selbst kannst nicht eigenständig beantragen."
      ]
    },
    "familiengericht": {
      "warning": "Ohne diese Genehmigung verweigert das Gewerbeamt die Anmeldung. Plane 4-12 Wochen Bearbeitungszeit ein.",
      "extendedNotes": [
        "Bearbeitungszeit Familiengericht: 4-12 Wochen je nach Gericht-Auslastung.",
        "Falls Eltern nicht beide unterschreiben können (geschieden, im Ausland): Sorgerechts-Beschluss / Vollmacht beilegen.",
        "Die Genehmigung wirkt teilweise, das Kind ist nur im Geschäftsbereich beschränkt geschäftsfähig (§112 Abs 1 BGB). Außerhalb (z.B. Auto kaufen privat) brauchst du weiterhin Eltern-Zustimmung bis zum 18.",
        "Tipp: Der Antrag wird mit höherer Wahrscheinlichkeit genehmigt, wenn du Risiko-Begrenzungen reinschreibst (z.B. \"kein Wareneinkauf > 500 € ohne Eltern-Freigabe\", \"keine Kreditaufnahme\", \"kein Mietvertrag\")."
      ],
      "description": "Nur durchführen wenn du minderjährig bist. Antrag auf Genehmigung des selbständigen Erwerbsgeschäfts nach §112 BGB. Hier kannst du alle Daten erfassen → fertiger PDF-Antrag zum Ausdrucken + Unterschreiben + Einreichen."
    },
    "gewa1-pdf": {
      "extendedNotes": [
        "Das Vorbereitungs-PDF ist KEIN offizielles Formular, es ist eine sortierte Datensammlung mit Mitbring-Liste, die du beim Online-Portal kopierst oder zum Termin mitbringst.",
        "Wer einen abweichenden Firmen-Zusatz nutzen will (z.B. \"Max Mustermann · KreaShop\"), trägt das im Feld \"Familienname\" mit ein.",
        "Bei mehreren Tätigkeiten: alle in einem Satz mit Komma getrennt eintragen."
      ],
      "description": "Erfasse hier alle GewA1-Felder strukturiert. Tool generiert ein Vorbereitungs-PDF mit deinen Daten + Mitbring-Liste. Daten kannst du dann beim Online-Portal deiner Stadt einfach kopieren."
    },
    "gewerbeamt-termin": {
      "checklist": [
        "Personalausweis / Reisepass (Original)",
        "Bei nicht-EU: Aufenthaltstitel mit Erwerbserlaubnis",
        "Bei U18: familiengerichtliche Genehmigung (Original)",
        "Bei reglementierten Tätigkeiten: zusätzliche Erlaubnis (z.B. §34c GewO)",
        "Bei Handwerk: Handwerksrollen-Eintragung",
        "20-60 € (Bar / EC-Karte / Online-Lastschrift)"
      ],
      "externalLinks": [
        {
          "label": "Gewerbeamt-Suche (BMWK)",
          "url": "https://www.bmwk.de/Redaktion/DE/Artikel/Existenzgruendung/gewerbeanmeldung.html"
        },
        {
          "label": "Online: Berlin",
          "url": "https://service.berlin.de/dienstleistung/305235/"
        },
        {
          "label": "Online: Hamburg",
          "url": "https://www.hamburg.de/gewerbeanmeldung/"
        },
        {
          "label": "Online: München",
          "url": "https://stadt.muenchen.de/service/info/gewerbeamt/10261550/"
        },
        {
          "label": "Online: Köln",
          "url": "https://www.stadt-koeln.de/leben-in-koeln/wirtschaft/online-gewerbeanmeldung"
        },
        {
          "label": "Online: Frankfurt",
          "url": "https://frankfurt.de/service-und-rathaus/online-services/gewerbeamt"
        }
      ],
      "description": "Mit dem Vorbereitungs-PDF zum Gewerbeamt, entweder online (viele Großstädte) oder physisch. 20-60 € Gebühr."
    },
    "elster": {
      "checklist": [
        "ELSTER-Konto erstellen (Zertifikat dauert 2-4 Wochen per Post, JETZT machen!)",
        "Fragebogen FsE für natürliche Personen",
        "Geschätzter Umsatz Jahr 1 + 2 (realistisch)",
        "Geschätzter Gewinn Jahr 1 (für ESt-Vorauszahlungen)",
        "Bankverbindung",
        "Wahl: Ist-Versteuerung (USt erst bei Geldeingang)",
        "Wahl: Kleinunternehmer §19 UStG (siehe nächster Schritt)",
        "USt-ID separat beim BZSt beantragen wenn EU-Geschäfte geplant"
      ],
      "externalLinks": [
        {
          "label": "ELSTER FsE (natürliche Person)",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewnatp"
        },
        {
          "label": "ELSTER-Konto erstellen",
          "url": "https://www.elster.de/eportal/registrierung-auswahl"
        },
        {
          "label": "USt-ID beantragen (BZSt)",
          "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html"
        }
      ],
      "warning": "Frist 1 Monat ab Tätigkeitsaufnahme. Säumniszuschlag möglich.",
      "description": "Pflicht innerhalb 1 Monat ab Tätigkeitsaufnahme. ELSTER-Konto erstellen → Fragebogen FsE (natürliche Person) ausfüllen. Steuernummer kommt 2-6 Wochen später per Post."
    },
    "kleinunternehmer-check": {
      "externalLinks": [
        {
          "label": "→ Kleinunternehmer-Playbook",
          "url": "/playbook/kleinunternehmer"
        }
      ],
      "extendedNotes": [
        "Faustregel: B2C (Privatkunden) + niedriges Investitions-Bedarf → KU lohnt.",
        "B2B (Unternehmen kaufen) + hohe Eingangs-Rechnungen → Regelbesteuerung lohnt (Vorsteuerabzug).",
        "Wahl bindet 5 Jahre, nicht jährlich umschwenken."
      ],
      "description": "Bis 25k €/Jahr Umsatz: keine USt → einfacher. Aber bei B2B-Kunden / großen Investitionen: oft NACHTEILIG. Quick-Check + Verlinkung zum Detail-Playbook."
    },
    "konto": {
      "checklist": [
        "Personalausweis + Steuer-ID",
        "Bei U18: ggf. Eltern-Mit-Onboarding nötig (Bank-Sache)",
        "Anschrift-Nachweis (Stromrechnung / Mietvertrag)",
        "Geschäftsmodell-Kurzbeschreibung"
      ],
      "externalLinks": [
        {
          "label": "→ Anbieter-Vergleich",
          "url": "/anbieter#banking-de"
        }
      ],
      "extendedNotes": [
        "Einige Neobanken (z.B. Kontist) lehnen U18-Konten kategorisch ab. Holvi und Finom sind hier offener.",
        "Hausbank-Konto (Sparkasse, Volksbank): bei U18 zwingend mit Eltern-Mit-Unterschrift."
      ],
      "description": "Auch als Einzelunternehmer wichtig, saubere Trennung privat/business. Holvi/Finom/Qonto/Kontist für schnellen Onboarding."
    },
    "buchhaltung": {
      "checklist": [
        "Buchhaltungs-Tool wählen (Lexoffice, sevDesk, Buchhaltungsbutler, Easybill)",
        "Bank-Konto verknüpfen",
        "Belege digital sammeln (Drive/Dropbox + Tool-Upload)",
        "Rechnungs-Template (mit Pflichtangaben)",
        "EÜR jährlich an Finanzamt via ELSTER",
        "Bei > 25k Umsatz: USt-Voranmeldung quartalsweise / monatlich"
      ],
      "externalLinks": [
        {
          "label": "→ Anbieter-Vergleich Buchhaltung",
          "url": "/anbieter#buchhaltung"
        }
      ],
      "description": "Pflicht: EÜR (Einnahmen-Überschuss-Rechnung) jährlich an Finanzamt. Lexoffice / sevDesk / Buchhaltungsbutler ab 9 €/Mon."
    },
    "ihk": {
      "externalLinks": [
        {
          "label": "IHK finden",
          "url": "https://www.ihk.de/finden"
        }
      ],
      "extendedNotes": [
        "Bei Freiberuflern: keine IHK-Pflicht, ggf. zuständige Berufskammer (Ärztekammer, Anwaltskammer).",
        "Bei reinen Online-Verkäufern (Amazon FBA, Shopify) ohne IHK-Bezug zur Region: trotzdem Pflicht-Mitglied wenn Gewerbe."
      ],
      "description": "Pflichtmitgliedschaft ab Gewerbeanmeldung. Du musst nichts tun. Im 1. Jahr meist 0 € Beitrag bei < 5.200 € Gewinn."
    }
  },
  "holding": {
    "holding-name": {
      "fields": [
        {
          "name": "holding_name",
          "label": "Holding-Name"
        }
      ]
    },
    "anteile-einbringen": {
      "warning": "7-Jahres-Sperrfrist: Verkauf der eingebrachten Anteile innerhalb 7 Jahren = rückwirkende Versteuerung.",
      "description": "Nach §21 UmwStG steuerneutral, aber 7 Jahre Sperrfrist beachten."
    },
    "ausschuettung": {
      "checklist": [
        "Beteiligung ≥ 10 % Pflicht",
        "Schachtelprivileg dokumentieren",
        "Ausschüttungsbeschluss notarieren",
        "Kapitalertragsteuer-Anmeldung"
      ],
      "description": "Operative GmbH schüttet an Holding aus → ~1,5 % effektive Steuer (95 % Steuerbefreiung §8b KStG, 5 % als nicht-abzugsfähige BA)."
    },
    "vermoegensaufbau": {
      "description": "Holding investiert in ETFs, Immobilien, andere Beteiligungen."
    },
    "exit-vorbereitung": {
      "description": "Bei Verkauf operative GmbH durch Holding: nur 5 % steuerpflichtig (§8b KStG)."
    }
  },
  "kleinunternehmer": {
    "disclaimer": {
      "warning": "Lies erst den nächsten Schritt (\"Bin ich überhaupt geeignet?\") bevor du irgendwas in ELSTER ankreuzt."
    },
    "check": {
      "checklist": [
        "Vorjahresumsatz < 25.000 € (bei Neugründung: hochgerechnet aufs Jahr)",
        "Laufendes Jahr voraussichtlich < 100.000 €",
        "Hauptkunden = Privatpersonen (B2C)? → KU sinnvoll, weil sie keine Vorsteuer ziehen können",
        "Hauptkunden = B2B (andere Unternehmen)? → KU eher nachteilig, weil Kunden Vorsteuer wollen",
        "Hohe Investitionen geplant (Lager, Maschinen, Auto, Werbung)? → Regelbesteuerung lohnt, weil Vorsteuerabzug",
        "Hohe Vorlieferanten-Rechnungen mit USt? → Regelbesteuerung lohnt"
      ],
      "warning": "Bei juristischen Personen (UG/GmbH) ist KU-Regelung SELTEN sinnvoll, weil B2B-Geschäft typisch und Vorsteuer-Abzug bei laufenden Kosten wertvoll. Faustregel: KU-Regel passt zu Solo-Selbstständigen mit B2C-Fokus + niedrigen laufenden Kosten."
    },
    "elster": {
      "externalLinks": [
        {
          "label": "ELSTER: Fragebogen FsE",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewjur"
        }
      ],
      "extendedNotes": [
        "Achtung: Wahl bindet 5 Jahre, du kannst nicht zwischen KU + Regelbesteuerung jährlich hin und her schalten.",
        "Falls du dich gegen KU entscheidest, gilt automatisch Regelbesteuerung."
      ]
    },
    "rechnung": {
      "checklist": [
        "Rechnungen OHNE USt-Ausweis ausstellen",
        "Hinweis: \"Gemäß §19 UStG wird keine Umsatzsteuer berechnet.\" (oder ähnlicher klarer Wortlaut)",
        "Steuernummer angeben (USt-ID hat KU normalerweise nicht)",
        "Im B2B: Kunden vorab informieren, dass keine Vorsteuer gezogen werden kann",
        "Eingangsrechnungen mit USt: USt zwar bezahlen, aber NICHT als Vorsteuer geltend machen (Buchung als Aufwand brutto)"
      ],
      "warning": "Wenn du versehentlich USt auf einer Rechnung ausweist, schuldest du diese USt dem Finanzamt, auch als Kleinunternehmer (§14c UStG).",
      "description": "Pflicht-Hinweis auf JEDER Rechnung: \"Gemäß §19 UStG wird keine Umsatzsteuer berechnet.\" Sonst Aberkennung möglich."
    },
    "vorsteuer-falle": {
      "description": "Bei großen Investitionen (Lager-Aufbau, Maschinen, Fahrzeug, Werbe-Push) lohnt der Verzicht auf KU oft. Beispiel: 50k € Werbe-Investment = 8k Vorsteuer verloren."
    },
    "wechsel": {
      "checklist": [
        "USt-ID beim BZSt beantragen",
        "Rechnungs-Templates auf USt-Ausweis umstellen",
        "USt-Voranmeldung beim FA monatlich oder quartalsweise (je nach Umsatz)",
        "Kunden vorinformieren (\"ab nächstem Jahr +19 % auf Rechnungen\")",
        "Buchhaltungs-Tool umstellen (Lexoffice, sevDesk, etc.)",
        "StB konsultieren, Wechsel kann komplex sein"
      ],
      "description": "Bei Überschreiten 25k Vorjahr ODER 100k erwartet im laufenden Jahr: ab Folgejahr USt-pflichtig. Frühzeitig vorbereiten, Buchhaltung muss umgestellt werden."
    }
  },
  "marke-anmelden": {
    "live-check": {
      "externalLinks": [
        {
          "label": "→ Marken-/Domain-Check öffnen (in GründerX)",
          "url": "/cockpit/check"
        },
        {
          "label": "DPMA Marken-Register (manuell)",
          "url": "https://register.dpma.de/DPMAregister/marke/einsteiger"
        },
        {
          "label": "EUIPO eSearch (manuell)",
          "url": "https://euipo.europa.eu/eSearch"
        },
        {
          "label": "TMView (alle EU-Marken)",
          "url": "https://www.tmdn.org/tmview"
        },
        {
          "label": "WIPO Global Brand Database",
          "url": "https://branddb.wipo.int"
        },
        {
          "label": "Domain-Check denic (.de)",
          "url": "https://www.denic.de/webwhois/"
        }
      ],
      "extendedNotes": [
        "TMView ist das umfassendste EU-Tool, sucht parallel in DPMA, EUIPO und allen nationalen Registern. Unbedingt nutzen, nicht nur DPMA.",
        "Suche nach phonetischen Ähnlichkeiten (z.B. \"Krea\" findet \"Kreya\", \"Crea\"), IDENTITÄTS-Recherche reicht nicht, ÄHNLICHKEITS-Recherche ist Pflicht für Risiko-Assessment."
      ]
    },
    "scope": {
      "extendedNotes": [
        "Faustregel: Wenn du nur DACH bedienst → DE-Marke + ggf. AT (110 €) / CH (550 CHF) separat. Wenn EU-weit → EU-Marke (deutlich günstiger pro Land). Wenn US/Asia geplant → Madrid-System (siehe eigener Step).",
        "EU-Marke zählt als \"identische Marke\" in allen 27 EU-Ländern, bei Konflikt mit nur einer nationalen Marke (z.B. eine ältere FR-Marke) kann sie komplett scheitern (\"all-or-nothing\").",
        "Best-Practice für DACH-Brands ohne EU-Ambitionen: DE-Marke (290 €) + AT (110 € via Patentamt.at) + CH (550 CHF via IGE.ch) = ~950 € total, drei separate Marken statt einer EU-Marke mit Konflikt-Risiko.",
        "Bei späterem Ausbau: DE/EU-Marke kann jederzeit als Basis für Madrid-System dienen (5-Jahres-Abhängigkeit, siehe Madrid-Step).",
        "Schweiz ist NICHT in EU-Marke enthalten, Pflicht-Anmeldung beim Eidgenössischen Institut für Geistiges Eigentum (IGE) separat.",
        "UK ist seit Brexit NICHT mehr in EU-Marke, separate UK-Marke (UKIPO) ab £170 oder via Madrid."
      ]
    },
    "marken-typ": {
      "fields": [
        {
          "name": "marken_typ",
          "label": "Gewählter Marken-Typ"
        }
      ],
      "extendedNotes": [
        "Faustregel: Wortmarke IMMER ZUERST. Schützt den Namen unabhängig vom Logo. Logos können sich ändern, Namen typischerweise nicht.",
        "Wenn Budget für nur eine Marke: Wortmarke gewinnt 9/10 mal, sie schützt am breitesten (jede grafische Variation deines Namens).",
        "Wort-Bild-Marke ist GEFÄHRLICH: Schutz nur für die EXAKTE Kombi. Bei späterem Logo-Redesign → Schutz weg. Lieber 2 separate Anmeldungen (Wort + Bild).",
        "Bildmarke (nur Logo) wird gebraucht wenn Logo besonders einzigartig ist (z.B. Apple-Apfel, Nike-Swoosh) und Brand-Erkennung über das Visual läuft.",
        "3D-Marken (Form, Verpackung) sind sehr schwer durchzubekommen, typisch nur ikonische Formen (Toblerone-Dreieck, Coca-Cola-Flasche). Scope: §3 MarkenG.",
        "Hörmarken: musikalische Notation (kein Audio-File!) muss eingereicht werden. Selten genutzt außer bei Audio-Brands.",
        "Position-/Bewegungs-/Multimedia-Marken: möglich seit 2019 (TM-Reform), in der Praxis kaum bei E-Commerce-Brands.",
        "Strategischer Stack für seriöse Brands: 1) Wortmarke (Name), 2) Bildmarke (Logo solo), 3) optional Wort-Bild für hauptsächliche Verwendung."
      ]
    },
    "klassen": {
      "fields": [
        {
          "name": "classes",
          "label": "Gewählte Klassen + Waren/Dienstleistungen (konkret!)",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "TMclass Klassen-Datenbank (harmonisiert)",
          "url": "https://www.tmdn.org/tmclass/"
        },
        {
          "label": "DPMA Klassen-Hilfe + ELS-Liste",
          "url": "https://www.dpma.de/marken/klassifikation/index.html"
        },
        {
          "label": "EUIPO Goods & Services Builder",
          "url": "https://euipo.europa.eu/ohimportal/de/eu-trade-mark-classes-of-goods-and-services"
        },
        {
          "label": "WIPO Nice Classification 13-2026",
          "url": "https://www.wipo.int/classifications/nice/en/"
        }
      ],
      "extendedNotes": [
        "Die wichtigsten Klassen für E-Commerce-Brands (mit typischen Begriffen):",
        "Klasse 3: Kosmetik, Hautpflege, Make-up, Düfte, Seifen, Zahnpflege, Reinigungsmittel, Beauty/Personal Care D2C",
        "Klasse 5: Nahrungsergänzungsmittel, Pharmazeutika, Medizinprodukte, Pflaster, diätetische Erzeugnisse, Supplements/MedTech",
        "Klasse 9: Elektronik, Software, Apps, Wearables, Brillen, Kopfhörer, Smart-Home, Tech/Electronics",
        "Klasse 10: Medizinische Geräte (nicht-pharma), Massage-Geräte, Inkontinenz-Produkte, MedTech ohne Wirkstoff",
        "Klasse 11: Lampen, Heiz-/Kühl-/Kochgeräte, Wasseraufbereitung, Household-Electronics",
        "Klasse 14: Schmuck, Uhren, Edelmetalle, Jewelry-Brands",
        "Klasse 18: Leder, Taschen, Koffer, Geldbörsen, Bags/Accessories",
        "Klasse 20: Möbel, Spiegel, Bilderrahmen, Matratzen, Home-Furnishing",
        "Klasse 21: Haushaltsgeräte, Geschirr, Glasware, Bürsten, Kitchenware",
        "Klasse 24: Textilien, Bettwäsche, Tischtücher, Vorhänge, Home-Textiles",
        "Klasse 25: Bekleidung, Schuhe, Kopfbedeckungen, Fashion",
        "Klasse 28: Spiele, Spielzeug, Sportartikel, Fitness-Equipment, Sports/Toys",
        "Klasse 29: Fleisch, Fisch, Milchprodukte, Eier, Speiseöle, Food (animal-origin)",
        "Klasse 30: Kaffee, Tee, Backwaren, Süßwaren, Gewürze, Food (plant-origin/processed)",
        "Klasse 32: Biere, alkoholfreie Getränke, Mineralwasser, Beverages-non-alcoholic",
        "Klasse 33: Alkoholische Getränke außer Bier, Spirits/Wine",
        "Klasse 35: Werbung, Online-Shop-Betrieb, Geschäftsführung, Marketing, Marketing-/Service-Brand",
        "Klasse 38: Telekommunikation, Streaming-Dienste",
        "Klasse 41: Bildung, Coaching, Online-Kurse, Veröffentlichung, Coaches/Creators/EduTech",
        "Klasse 42: Software-Entwicklung, IT-Beratung, SaaS, Web-Hosting, Tech-Services",
        "Klasse 43: Verpflegung, Beherbergung, Hotels/Restaurants",
        "Klasse 44: Schönheits-/Gesundheitspflege (Salon/Klinik), Tierpflege, Salon/Spa-Brands",
        "Klasse 45: Rechtsberatung, Sicherheitsdienste, Online-Dating, Persönliche Dienste",
        "REGEL: Bei E-Commerce IMMER Klasse 35 dazu (Werbung + Online-Shop), wer das vergisst, hat keinen Schutz für die Online-Verkaufstätigkeit selbst.",
        "REGEL: NICHT mehr Klassen als nötig, benutzungspflichtig nach 5 Jahren! Wenn du in einer Klasse 5 Jahre nicht aktiv bist, kann ein Wettbewerber Löschung beantragen (DPMA 100 € / EUIPO 630 € Antragsgebühr).",
        "REGEL: Konkret formulieren! 'Bekleidung' = unspezifisch, oft Beanstandung. Besser: 'T-Shirts, Hoodies, Caps, Jogginghosen'.",
        "Nutze IMMER harmonisierte Begriffe aus TMclass (HDB-Liste), beschleunigt Anmeldung, vermeidet Beanstandung."
      ],
      "description": "Marken werden für 1-45 Klassen registriert (Nizza-Klassifikation, 13. Edition / NCL 13-2026, in Kraft seit 1.1.2026). DPMA: Grundgebühr deckt 3 Klassen ab. EUIPO: Grundgebühr 1 Klasse, +50 € für 2., +150 € pro weitere."
    },
    "logo-prep": {
      "checklist": [
        "Logo als Vektor (AI/SVG) vorhanden, sonst nachvektorisieren lassen (Fiverr ~30 €)",
        "PNG-Export 1.000 × 1.000 px, 300 dpi, Hintergrund transparent oder weiß",
        "Falls farbig: separate B/W-Version anlegen (für strategische Schutz-Wahl)",
        "Datei-Größe < 2 MB (DPMA) bzw. < 4 MB (EUIPO)",
        "KEIN zusätzlicher Text außerhalb des Markenelements in der Datei (kein 'Logo-Mockup-Layout')",
        "Markenbeschreibung in 1-2 Sätzen vorbereiten (Pflichtfeld bei Wort-Bild-Marken)",
        "Bei Farb-Anmeldung: PANTONE / RGB / HEX-Werte dokumentieren",
        "Logo-Test: gut lesbar in S/W-Druck UND in 16x16 Favicon-Größe (Skalierbarkeits-Check)"
      ],
      "externalLinks": [
        {
          "label": "Fiverr (Logo-Vektorisierung)",
          "url": "https://www.fiverr.com"
        },
        {
          "label": "DPMA Format-Anforderungen",
          "url": "https://www.dpma.de/marken/anmeldung/anmeldung_dpmadirektweb/index.html"
        }
      ],
      "extendedNotes": [
        "S/W vs. Farbe, strategische Wahl: S/W-Anmeldung GALT bis ~2017 als 'schützt alle Farben'. Seit EuGH-Urteil 'Specsavers' (2013) und neuer Praxis: nur eingeschränkt. Heute Best-Practice: in der Hauptverwendungsfarbe anmelden.",
        "Wenn Logo später leicht angepasst wird (Farb-Refresh, Schrift-Tweak): bestehende Marke gilt weiter solange Kerncharakter erhalten. Bei größerem Redesign → neu anmelden.",
        "Häufige Ablehnungsgründe: Logo enthält generische Begriffe ('Premium', 'Bio', 'Eco' isoliert), Logo zu ähnlich zu bestehender Marke (TMView!), beschreibender Charakter.",
        "Pro-Tipp: Vor Einreichung Logo durch DPMA-Praxis-Test: rein grafische Elemente werden eher akzeptiert als reine Schrift-Logos (die in Wortmarke gehören).",
        "Wenn du Logo + Markennamen zusammen schützen willst: lieber 2 separate Anmeldungen (Wortmarke + Bildmarke) statt 1 Wort-Bild-Marke, mehr Flexibilität, kaum Mehrkosten bei DPMA (290 € + 290 €)."
      ],
      "description": "DPMA: PNG/JPG/PDF, max 2 MB, mind. 300 dpi. EUIPO: PNG/JPG, max 4 MB. Dateiformat-Standards einhalten, sonst formelle Beanstandung + 4-8 Wochen Verzögerung."
    },
    "anmeldung": {
      "checklist": [
        "DPMA Schritt 1: 'Markenanmeldung' Formular wählen (W7005 / Online-Variante)",
        "DPMA Schritt 2: Anmeldername + Adresse (Inhaber = Firma ODER natürliche Person, Wechsel später aufwendig)",
        "DPMA Schritt 3: Markendarstellung, Wortmarke (Text-Eingabe) ODER Logo-Datei hochladen",
        "DPMA Schritt 4: Markentyp wählen (Wort/Bild/Wort-Bild aus voriger Entscheidung)",
        "DPMA Schritt 5: Nizza-Klassen + Waren/Dienstleistungs-Liste eintragen (max 3 Klassen für Grundgebühr)",
        "DPMA Schritt 6: Erklärungen (Wahrheits-Checkboxen, Vertretung)",
        "DPMA Schritt 7: Optional: Beschleunigte Prüfung ankreuzen (+200 €, Halbierung Bearbeitungszeit)",
        "DPMA Schritt 8: Zahlungs-Optionen, SEPA-Lastschriftmandat ODER Überweisung (Lastschrift schneller)",
        "DPMA Schritt 9: Empfangsbestätigung + Aktenzeichen sicher speichern (PDF + Ordner-Backup)",
        "EUIPO Schritt 1: Account erstellen (separat von DPMA, gleicher Login funktioniert nicht)",
        "EUIPO Schritt 2: 'File a trade mark' → Fast-Track wählen (Voraussetzung: harmonisierte Klassen-Begriffe + Online-Zahlung)",
        "EUIPO Schritt 3: Standardform Klassen-Wahl ODER Eigene Beschreibung (Eigene = höhere Ablehnungsrate)",
        "EUIPO Schritt 4: Pre-Grant Search Report ansehen (kostenfrei, Liste ähnlicher Marken)",
        "EUIPO Schritt 5: Zahlung via Kreditkarte ODER Konto-Vorab-Aufladung"
      ],
      "externalLinks": [
        {
          "label": "DPMAdirektWeb (Online ohne Login)",
          "url": "https://direkt.dpma.de"
        },
        {
          "label": "DPMAdirektPro (Signaturkarte für Pros)",
          "url": "https://www.dpma.de/service/e_dienstleistungen/dpmadirektpro/index.html"
        },
        {
          "label": "EUIPO User Area + Anmeldung",
          "url": "https://euipo.europa.eu/ohimportal/de/user-area"
        },
        {
          "label": "EUIPO Fee Calculator",
          "url": "https://euipo.europa.eu/ohimportal/en/fees-payable-direct-to-euipo"
        },
        {
          "label": "WIPO Madrid (Antrag)",
          "url": "https://www.wipo.int/madrid/en/"
        }
      ],
      "extendedNotes": [
        "DPMA Bearbeitungszeit Standard: 5-8 Monate. Mit beschleunigter Prüfung (+200 €): 2-4 Monate. Beschleunigt lohnt nur bei Konflikt-Risiko, Investoren-Druck oder Launch-Termin.",
        "EUIPO Fast-Track: 4 Monate wenn Standard-Klassen + harmonisierte Begriffe + Online-Zahlung. Sonst 6-8 Monate.",
        "EUIPO 'Pre-grant Search Report' (kostenfrei): zeigt ähnliche Marken in EU. UNBEDINGT vor Submit ansehen, wenn Konflikt sichtbar, nicht einreichen sondern Strategie überdenken.",
        "Madrid-Anmeldung läuft NUR über deine Heim-Marke (DPMA/EUIPO als Office of Origin), du musst zuerst DE/EU haben (oder zumindest in DE/EU angemeldet, Eintragung nicht zwingend).",
        "Häufiger Anfänger-Fehler 1: Klassen-Beschreibung zu generisch ('Bekleidung'). Besser: konkret ('T-Shirts, Hoodies, Caps'). DPMA fordert sonst nach (Verzögerung 4-6 Wochen).",
        "Häufiger Anfänger-Fehler 2: Marke ist beschreibend ('Bio-Vitamine' für Vitamine = Ablehnung wegen §8 MarkenG / Art. 7 EUTMR). Lösung: Phantasie-Wort + Slogan separat.",
        "Häufiger Anfänger-Fehler 3: Anmelder ist falsch eingetragen (Privat statt GmbH bei B2B-Brand). Übertragung nachträglich = 100 € DPMA / 200 € EUIPO + Aufwand.",
        "Pro-Tipp: vor Submit eine Test-Recherche bei TMView (https://www.tmdn.org/tmview) für DEIN Wunsch-Wort + ALLE Klassen, manchmal versteckter Konflikt in Klasse die du gar nicht prüfen wolltest.",
        "Anwalts-Frage: Lohnt sich? Bei einfacher Wortmarke ohne Konflikt: nein, DIY reicht. Bei Bildmarke / Wort-Bild / mehrdeutigem Namen: 300-800 € Anwalts-Beratung sind günstige Versicherung."
      ],
      "description": "DPMA: DPMAdirektWeb (online ohne Login für 1-Anmeldung möglich). EUIPO: User Area mit Login. WIPO Madrid: nur über DPMA/EUIPO als 'Office of Origin'. Bezahlung muss zuerst eingehen, Bearbeitung startet erst nach Geldeingang."
    },
    "beanstandung": {
      "checklist": [
        "Bescheid lesen, betroffene Punkte identifizieren (Klassen / Name / Bild / Formell)",
        "Bei beschreibendem Charakter: Argumentation 'Phantasie-Bezug' + Beweise (Marketing-Material, Verkehrsumfragen)",
        "Bei unzulässigen Klassen: einschränken oder konkretisieren (z.B. 'Kosmetika' → 'Lippenstifte, Lidschatten, Mascara')",
        "Bei formellen Mängeln (Adress-Tippfehler, Zahlung): einfach nachreichen",
        "Stellungnahme schriftlich per DPMAdirekt / EUIPO-User-Area einreichen (nicht per Email!)",
        "Frist: Standard 2 Monate ab Bescheid-Datum (DPMA), 2 Monate (EUIPO)",
        "Bei komplexen Fällen (älterer Marken-Konflikt mit anderer Anmeldung): Anwalt für gewerblichen Rechtsschutz hinzuziehen",
        "Backup-Plan: Marke umbenennen / Logo anpassen statt argumentieren, oft günstiger als Rechtsstreit"
      ],
      "warning": "Frist NIE verstreichen lassen. Auch wenn du die Marke aufgeben willst, antworte schriftlich mit 'wir nehmen zurück', sonst Verfall + neue Gebühr für Re-Filing.",
      "extendedNotes": [
        "Häufige Beanstandungs-Gründe: 1) Beschreibender Charakter (§8 MarkenG / Art. 7 EUTMR), 2) Fehlende Unterscheidungskraft, 3) Unzulässige Klassen-Begriffe, 4) Formelle Mängel.",
        "Statistik: 30-40 % aller DPMA-Anmeldungen erhalten Beanstandung (meist formell, nicht inhaltlich), kein Drama, einfach lösbar.",
        "Bei materiellen Beanstandungen (z.B. 'beschreibend'): 50/50 Erfolgschance ohne Anwalt. Mit Anwalt 70-80 %.",
        "Frist-Verlängerung: ein-malig 1 Monat zusätzlich auf Antrag möglich (formloses Schreiben)."
      ],
      "description": "DPMA/EUIPO prüfen formell + materiell. Bei Mängeln (z.B. unzulässige Klassen, beschreibender Markenname, formelle Fehler): Beanstandung mit 1-2 Monaten Frist zur Stellungnahme. Wenn Frist verstreicht → Anmeldung gilt als zurückgenommen, Gebühr verfallen."
    },
    "widerspruch": {
      "externalLinks": [
        {
          "label": "DPMA Widerspruchs-Verfahren",
          "url": "https://www.dpma.de/marken/widerspruch/index.html"
        },
        {
          "label": "EUIPO Opposition Procedure",
          "url": "https://euipo.europa.eu/ohimportal/de/opposition-against-eu-trade-mark"
        }
      ],
      "warning": "Bei Widerspruch sofort Anwalt für gewerblichen Rechtsschutz konsultieren. Du hast typisch 2 Monate für Stellungnahme. Strategie hängt von Marken-Ähnlichkeit + Klassen-Überschneidung ab.",
      "extendedNotes": [
        "Widerspruchs-Strategien: 1) Stellungnahme + Argumentation (Marken sind doch verschieden), 2) Klassen-Einschränkung (Konflikt-Klassen rausnehmen), 3) Co-Existence-Vereinbarung (gegenseitige Nicht-Angriffs-Erklärung), 4) Aufgabe der Anmeldung + Re-Filing mit anderem Namen.",
        "Co-Existence-Agreement: häufiger als gedacht. Beispiel: 'A nutzt Marke nur in D2C-Kosmetik, B nutzt Marke nur in B2B-Industrie', oft akzeptiert, niedrigste Kosten (~500-1.500 € Anwalt für Vertrag).",
        "Statistik: nur ~10-15 % der Widersprüche führen zu vollständiger Marken-Aufgabe. Meist Einigung oder Klassen-Einschränkung.",
        "Cooling-Off-Period (EUIPO): 2 Monate ohne Verfahrens-Druck zum Verhandeln, kann verlängert werden auf bis zu 24 Monate. DPMA: keine offizielle Cooling-Off, aber faktisch ähnlich.",
        "Bei eigener Eintragung: Watch aktivieren (siehe nächster Step) um selbst rechtzeitig Widerspruch gegen jüngere kollidierende Marken einlegen zu können.",
        "Frist-Versäumnis (3 Monate): final, danach kannst du zwar noch Löschung beantragen, aber das ist eigenes Verfahren mit höheren Kosten (300 € DPMA / 700 € EUIPO Antragsgebühr)."
      ],
      "description": "Nach (vorläufiger) Eintragung wird Marke veröffentlicht, 3 Monate Widerspruchsfrist (DE und EU). Inhaber älterer ähnlicher Marken können widersprechen. Bei Widerspruch hast du strategische Optionen, nicht jeder Widerspruch ist ein Aus."
    },
    "international": {
      "externalLinks": [
        {
          "label": "WIPO Madrid Fee Calculator (live)",
          "url": "https://madrid.wipo.int/feecalcapp"
        },
        {
          "label": "WIPO Madrid Member States (130 Länder)",
          "url": "https://www.wipo.int/madrid/en/members/"
        },
        {
          "label": "WIPO eMadrid Online-Antrag",
          "url": "https://www3.wipo.int/madrid/portal/en/eMadrid"
        },
        {
          "label": "DPMA Internationale Anmeldung",
          "url": "https://www.dpma.de/marken/internationale_marke/index.html"
        },
        {
          "label": "Madrid Monitor (eigene Marke tracken)",
          "url": "https://www3.wipo.int/branddb/en/"
        }
      ],
      "warning": "Vor jeder Madrid-Designation: lokale Recherche per WIPO Global Brand Database + ggf. lokaler Anwalt. Office Actions in USA/CN/JP sind häufig, plane Budget-Puffer.",
      "extendedNotes": [
        "Madrid-Mitglieder 2026: 130 Länder inkl. EU, USA, UK, China, Japan, Korea, Brasilien, Mexiko, Türkei, Indien, Australien, Neuseeland, Kanada, Russland (umstritten).",
        "NICHT in Madrid: Saudi-Arabien, VAE, Hong Kong, Taiwan, Argentinien, Pakistan, Südafrika (teilweise), direkte nationale Anmeldung mit lokalem Anwalt nötig.",
        "Bearbeitungszeit pro Land: 12-24 Monate. Viele Länder können widersprechen → Office Action → Anwalt vor Ort nötig (1.500-5.000 € pro Land bei Widerspruch).",
        "5-Jahres-Regel ('Central Attack'): in den ersten 5 Jahren ist die Madrid-Marke abhängig von der Heim-Marke. Wenn DE/EU-Stamm gelöscht wird, fallen alle Madrid-Anmeldungen weg. Nach 5 Jahren unabhängig.",
        "Beispiel-Kalkulation USA-Erweiterung: DE-Stamm + USA für 1 Klasse: 653 CHF + 460 CHF (USA Designation) + 180 € (DPMA) = ~1.140 € / 1.110 CHF.",
        "Beispiel-Kalkulation Mehrere Länder: DE-Stamm + USA + UK + CN + JP für 1 Klasse: 653 + 460 + 277 + 249 + 196 + 180 = ~2.015 CHF + Anwalts-Risiko bei Office Actions.",
        "Strategischer Tipp: Erstmal USA + UK als 2-Länder-Setup (häufigste Märkte für DACH-Brands). Weitere Länder bei nachweislichem Marktbedarf zubuchen ('Subsequent Designation', je 300 CHF + Designation Fee).",
        "USA-Spezifikum: braucht 'Statement of Use' für endgültige Eintragung + 'Declaration of Use' nach 5+1 Jahren (sonst Verfall), anders als DE/EU. Plane US-Anwalt ein (~1.500-3.000 € total).",
        "China-Spezifikum: 'First-to-File'-System → wenn Trademark-Squatter dir zuvorkommt, kannst du in China nicht mehr ohne weiteres anmelden. JETZT anmelden wenn China-Pläne bestehen.",
        "WICHTIG bei Madrid-Antrag: Klassen + Waren-Beschreibung muss IDENTISCH zu Heim-Marke sein. Nicht erweitern! Erweiterung = neue separate Madrid-Anmeldung."
      ],
      "description": "Eine Anmeldung, Schutz in bis zu 130 Ländern. Voraussetzung: Heim-Marke (DPMA/EUIPO) als 'Stamm'. Anmeldung läuft über DPMA bzw. EUIPO als 'Office of Origin' (du gibst sie dort ein, leiten an WIPO weiter)."
    },
    "eintragung": {
      "checklist": [
        "Urkunde sicher aufbewahren (Original physisch + digitaler Scan in Cloud-Backup)",
        "Verlängerungs-Erinnerung 6 Monate vor Ablauf in Kalender setzen (10 Jahre nach Anmeldetag)",
        "Markenüberwachung aktivieren, DPMA Watch (eigene Marken kostenlos via Online-Akte) ODER kommerzielle Tools für branchenweites Monitoring",
        "Benutzungs-Aufzeichnungen führen, Rechnungen mit Marke, Werbung, Verpackung-Fotos (Beweis bei Löschungs-Antrag wegen Nichtbenutzung)",
        "Bei Lizenzen: ins Register eintragen lassen (DPMA 100 € / EUIPO 200 €), sonst nicht gegenüber Dritten wirksam",
        "Bei Übertragung der Marke (Verkauf): Übertragungs-Vertrag + DPMA/EUIPO-Eintragung (sonst nicht wirksam)",
        "® Symbol darf JETZT genutzt werden (vor Eintragung nur ™, und das nur als Hinweis, nicht als Schutz)",
        "Bei Internationalisierung-Plänen: Madrid-Antrag (siehe vorigen Step)",
        "Versicherungs-Check: Marken-Rechtsschutz-Versicherung erwägen (Allianz, ARAG ab 200 €/Jahr), deckt Anwalts-Kosten bei Verteidigung"
      ],
      "externalLinks": [
        {
          "label": "DPMA Online-Akte (Watch + Verlängerung)",
          "url": "https://register.dpma.de/DPMAregister/Uebersicht"
        },
        {
          "label": "EUIPO eAlert (kostenlose Watch)",
          "url": "https://euipo.europa.eu/eAlert/"
        },
        {
          "label": "Markify (kommerzielle Watch)",
          "url": "https://markify.com"
        },
        {
          "label": "Compumark (Premium-Watch)",
          "url": "https://clarivate.com/compumark/"
        },
        {
          "label": "TMview (manuelle Recherche)",
          "url": "https://www.tmdn.org/tmview/"
        }
      ],
      "extendedNotes": [
        "Benutzungs-Pflicht (§26 MarkenG / Art. 18 EUTMR): Marke muss innerhalb von 5 Jahren ernsthaft genutzt werden (sonst Löschungs-Antrag möglich).",
        "Was zählt als 'ernsthafte Benutzung': Verkauf von Produkten unter der Marke, Werbung mit Marke, Verpackung mit Marke. NICHT: nur Domain reservieren, nur Visitenkarten drucken.",
        "® Symbol: nur nach EINTRAGUNG nutzen. Vor Eintragung: ™ (US-Style, in DE rechtlich bedeutungslos aber nicht abmahnfähig). Falsche ®-Nutzung = wettbewerbsrechtlich abmahnbar (~1.000 € Risiko).",
        "Verlängerung: kann frühestens 12 Monate vor Ablauf, spätestens 6 Monate nach Ablauf (mit 50 % Strafzuschlag) eingereicht werden.",
        "Watch-Setup ist Pflicht für Verteidigung: ohne aktives Monitoring werden ähnliche jüngere Marken nicht entdeckt → 3-Monats-Widerspruchs-Frist verstreicht ungenutzt → später nur teures Löschungsverfahren möglich.",
        "Pro-Tipp: nach Eintragung deine Marke + alle Schreibvarianten (Plural, mit/ohne Bindestrich) bei Watch-Service registrieren, Squatter nutzen oft minimal abweichende Schreibweisen.",
        "Strategie für aktive Brands: jährlicher Marken-Audit mit Anwalt (300-500 €), Status-Check aller Marken, Verlängerungs-Planung, Erweiterungs-Empfehlungen."
      ],
      "description": "Marke wird im Register eingetragen, Urkunde kommt per Post oder PDF. Schutzdauer: 10 Jahre, danach Verlängerung. Aktive Pflichten: Benutzung dokumentieren, Watch einrichten, ggf. Lizenzen registrieren."
    }
  },
  "shopify-launch": {
    "rechtsform": {
      "externalLinks": [
        {
          "label": "→ Rechtsform-Wizard öffnen",
          "url": "/wizard/rechtsform"
        }
      ]
    },
    "brand-domain": {
      "checklist": [
        ".de Domain (typisch ~8-10 €/Jahr)",
        ".com Domain (typisch ~12-15 €/Jahr)",
        ".shop oder .io optional (oft genutzt für Brand-Identität)",
        "Instagram-Handle gleicher Name",
        "TikTok-Handle gleicher Name",
        "X / Twitter Handle (optional)",
        "LinkedIn Company Page",
        "DPMA + EUIPO Marken-Check"
      ],
      "externalLinks": [
        {
          "label": "→ Marken-/Domain-Check öffnen",
          "url": "/cockpit/check"
        },
        {
          "label": "IONOS Domain-Provider",
          "url": "https://www.ionos.de/domains"
        }
      ]
    },
    "shopify-account": {
      "checklist": [
        "Land: Deutschland (oder Österreich/Schweiz), bei Trial-Start setzen, später unveränderbar",
        "Währung: EUR (für DACH)",
        "Sprache: Deutsch (kann später um EN/FR/IT erweitert werden)",
        "Subdomain: deine-marke.myshopify.com (später Custom-Domain davorpacken)",
        "Email: separate Business-Email (z.B. shopify@deine-marke.de)",
        "Passwort: Password-Manager + 2FA aktivieren",
        "→ Plan-Wechsel ERST wenn alle weiteren Schritte (Settings, Theme, Produkte, AGB) erledigt sind"
      ],
      "externalLinks": [
        {
          "label": "Bei Shopify registrieren",
          "url": "https://shopify.pxf.io/9VELRQ"
        }
      ],
      "extendedNotes": [
        "Free-Trial-Strategie: erst Trial starten, dann KOMPLETTE Einrichtung (Theme, Produkte, Texte, Settings, Domain, Zahlungsanbieter, AGB/Impressum) machen, ERST DANN Plan auswählen.",
        "Während Trial: Shop ist nur für dich sichtbar (Password-Schutz aktiv), du kannst alles testen, ohne Live-Traffic.",
        "Plan-Wechsel-Zeitpunkt: erst wenn der Shop launch-ready ist UND du Domain anschließen oder Verkäufe tatsächlich starten willst.",
        "ACHTUNG: Bei Account-Erstellung Land + Währung korrekt setzen, nachträgliche Änderung KOMPLEX."
      ]
    },
    "plan-wahl": {
      "extendedNotes": [
        "Plan-Wechsel-Timing: erst wenn Theme + Produkte + AGB/Impressum + Zahlungsanbieter + Versand fertig sind. Sonst zahlst du für eine leere Baustelle.",
        "Pro-Tipp: Shopify bietet oft '1. Monat 1 €'-Promo direkt nach Trial. Wenn diese Option erscheint und du sicher launchen wirst, annehmen.",
        "Faustregel: Bei < 50k €/Mon Umsatz → Basic-Plan + Shopify Payments. Spart vs. Plus 70 €/Mon ohne nennenswerten Verlust.",
        "Bei 50-200k €/Mon → Shopify-Plan ($105), die 0,3 % weniger Transaktionsgebühr (2,6 % statt 2,9 %) zahlen sich ab ~25k €/Mon Umsatz aus.",
        "Bei > 200k €/Mon → Advanced ($399), 0,5 % weniger, plus erweiterte Reports.",
        "Shopify Plus startet bei $2.300/Mon, meist erst sinnvoll ab 80M€+ Umsatz oder spezifische Anforderungen (Wholesale, Multi-Store).",
        "Wenn du KEIN Shopify Payments nutzt (z.B. nur Klarna direkt), zahlt Shopify zusätzliche \"Third-Party Transaction Fee\": 2 % (Basic), 1 % (Shopify), 0,5 % (Advanced). Bei 100k Mon-Umsatz: 2.000 € extra mit Basic. Lohnt fast nie."
      ],
      "description": "Wichtig: NICHT direkt am Anfang einen Plan abschließen, die Free-Trial-Phase nutzen, um den Shop komplett aufzusetzen (Settings + Theme + Produkte + Pflicht-Texte). ERST danach Plan wählen. Basic 36$/Mon (2,9 % + 0,30 € Transaktionsgebühr) | Shopify 105$/Mon (2,6 %) | Advanced 399$/Mon (2,4 %). PLUS: Ohne Shopify Payments fallen ZUSÄTZLICH 0,5-2 % Transaction Fee an."
    },
    "settings": {
      "checklist": [
        "Settings → General: Firmenname, Adresse, USt-ID, Telefon, wird im Impressum verwendet",
        "Settings → Taxes and duties → 'Basic Tax' verwenden (NICHT Shopify Tax aktivieren, kostet extra und ist US-only-Feature)",
        "Settings → Taxes and duties → Germany 'Manage': USt 19 % als Default, Product-Types für 7 %-Produkte konfigurieren",
        "Settings → Markets: EU-Länder einzeln aktivieren wenn du dort verkaufst (jedes Land separates USt-Setup)",
        "Settings → Shipping: Versand-Zonen (DACH, EU, Welt) + Versandkostentabelle",
        "Settings → Customer accounts: \"Optional\" (nicht \"Required\"), sonst hohe Bounce-Rate",
        "Settings → Files: Logo, Favicon, Brand-Bilder hochladen",
        "Settings → Languages: Deutsch + ggf. EN/FR/IT für EU",
        "Settings → Notifications: Bestellbestätigung etc. auf Deutsch übersetzen",
        "Settings → Checkout: Express-Checkout (Apple/Google Pay) aktivieren"
      ],
      "externalLinks": [
        {
          "label": "Shopify Basic Tax DE-Guide",
          "url": "https://help.shopify.com/de/manual/taxes/eu"
        },
        {
          "label": "OSS-Anmeldung BZSt",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_EU_node.html"
        }
      ],
      "warning": "NICHT 'Shopify Tax' aktivieren bei DACH-Verkäufen. Das ist ein kostenpflichtiges US-Feature (Sales-Tax-Calc + Filing-Help) und bringt für DE/EU NULL Mehrwert, du zahlst dann 0,35 % aller US-Bestellungen über $100k extra.",
      "extendedNotes": [
        "Basic Tax vs. Shopify Tax: Settings → Taxes and duties → Germany → 'Manage'. Hier siehst du oben einen Schalter 'Activate Shopify Tax', NICHT klicken. Bleib bei Basic Tax (kostenlos, automatisch USt 19 %/7 % je Produkt-Kategorie). Shopify Tax ist eine US-Sales-Tax-Engine mit Rooftop-Accuracy + zusätzlichen Gebühren ab $100k US-Umsatz, für DACH/EU komplett unnötig und teuer.",
        "USt-Sätze: Standard 19 % für Produkte. 7 % nur für Bücher, Lebensmittel, einige Druckerzeugnisse (Product Type pro Produkt-Kategorie setzen, dann zieht Shopify den richtigen Satz automatisch).",
        "Kleinunternehmer (§19 UStG): Falls du KU bist, 'Charge tax on this product' bei jedem Produkt DEAKTIVIEREN, im Impressum + auf jeder Rechnung den §19-Hinweis einfügen.",
        "OSS-Schwelle: ab 10.000 € EU-B2C-Umsatz pro Jahr Pflicht zu OSS-Verfahren beim BZSt anmelden, Shopify lässt sich pro EU-Land separat konfigurieren, du meldest die USt aber zentral via OSS."
      ],
      "description": "Alle DSGVO-Pflichten + Versand + Steuern + Locale. WICHTIG: Bei Steuern auf 'Basic Tax' bleiben, NICHT 'Shopify Tax' aktivieren (kostenpflichtige US-only-Sache, für DE/EU irrelevant)."
    },
    "theme-wahl": {
      "checklist": [
        "Dawn (Default, schlicht, schnell), Standard für 80 % der Brands",
        "Sense (Beauty/Lifestyle), für Skincare/Cosmetics",
        "Studio (Editorial), für Content-getriebene Brands",
        "Refresh (Mode), für Fashion/Apparel",
        "Premium nur bei: Mega-Menu, Lookbook, Quick-View, Custom-Filter",
        "PageFly/Zipify NICHT in ersten 3 Monaten, erst Theme-Funktionen ausreizen"
      ],
      "externalLinks": [
        {
          "label": "Shopify Theme Store",
          "url": "https://themes.shopify.com"
        }
      ],
      "description": "Gratis-Themes (Dawn, Sense, Studio, Refresh) decken 95 % der Use-Cases ab. Premium-Theme nur bei spezifischen Features."
    },
    "theme-install": {
      "checklist": [
        "Shopify-Admin → Online Store → Themes",
        "'Add theme' → Theme installieren",
        "Theme als 'Published' setzen (Live-Theme)",
        "Theme-Customizer öffnen ('Customize'-Button)",
        "Logo hochladen: PNG transparent, mind. 400×100 px",
        "Favicon hochladen: 32×32 px ICO/PNG",
        "Brand-Farben in Theme-Settings setzen (Primary + Secondary + Background)",
        "Schriftart wählen (Header + Body separat)"
      ],
      "description": "Theme im Shop installieren + Brand-Foundation setzen (Logo, Favicon, Farben, Schrift)."
    },
    "theme-hero": {
      "checklist": [
        "Hero-Bild: 1920×1080 px, < 500 KB (Speed-optimiert via TinyIMG)",
        "Hero-Headline: max 8 Wörter, Brand-USP klar",
        "Hero-CTA-Button: 'Jetzt entdecken' / 'Shop now' / produkt-spezifisch",
        "Featured-Collection-Section: Top-3-Bestseller oder New-Arrivals",
        "Trust-Section: Reviews (Sterne + Quote) + Logos (Press / Zertifikate)",
        "USP-Bar: 3-4 Icons (Versand-frei ab, Retoure 30 Tage, Made in DE, etc.)",
        "Newsletter-Sign-Up-Section mit 10 % Discount-Lead-Magnet"
      ],
      "description": "Homepage-Above-the-Fold, entscheidet über 60 % der Bounces. Hero + Featured-Products + Trust-Section."
    },
    "theme-footer-mobile": {
      "checklist": [
        "Footer-Spalte 1: Impressum + AGB + Widerruf + Datenschutz (Pflicht!)",
        "Footer-Spalte 2: Versand + Zahlung + Kontakt",
        "Footer-Spalte 3: Über uns + Story + Blog",
        "Footer-Spalte 4: Social-Media-Icons + Newsletter-Form",
        "Payment-Icons im Footer (Visa, MC, PayPal, Klarna, SEPA)",
        "Mobile-Preview im Customizer: Hero + Sections durchscrollen",
        "Touch-Targets > 48px (Buttons + Links)",
        "Hamburger-Menu testen: alle Kategorien erreichbar?",
        "Mobile-Speed-Test mit PageSpeed Insights"
      ],
      "warning": "Footer-Pflicht-Links können erst nach Rechtstexte-Step (eRecht24/IT-Recht-Kanzlei) final eingebunden werden, Platzhalter setzen.",
      "description": "Footer mit Pflicht-Links + Mobile-Test. 60 % Traffic ist Mobile, wenn Mobile broken = halbe Sales verloren."
    },
    "produkte": {
      "checklist": [
        "Title: Brand + Produkt + Variante (z.B. 'Acme, Recovery Cream, 50ml')",
        "Description: Hero-Sentence + Bullets (3-5 Vorteile) + Story + Inhaltsstoffe + Anwendung",
        "Bilder: Hero-Image (Lifestyle) + 4-6 Close-ups + Größenvergleich + Inhaltsstoff-Detail",
        "Varianten: Farbe, Größe, Menge, Shopify auto-generiert SKU-Matrix",
        "Preise: VK + 'Compare at price' für Streich-Preise",
        "Inventar: Track quantity + 'Continue selling when out of stock' deaktivieren",
        "SKU + Barcode pro Variante (Pflicht für FBA-Hybrid)",
        "Gewicht in kg (für Versandkosten-Calc)",
        "Product type + Category (wichtig für Tax-Engine: 'Books' → 7 %)",
        "SEO: Title-Tag + Meta-Description + URL-Handle (kurz + keyword-haltig)",
        "Tags: für Filter + Collection-Bildung (z.B. 'gesicht', 'serum', 'bestseller')"
      ],
      "extendedNotes": [
        "Collection-Strategie: 'All Products' + 1-2 Theme-Collections (z.B. 'Bestseller', 'Neu') + Kategorie-Collections (z.B. 'Skincare', 'Bodycare')",
        "Bilder-SEO: Dateiname mit Keyword (acme-recovery-cream-50ml.jpg) + Alt-Text pro Bild",
        "Praxis-Tipp für Beschreibungen: nutze ChatGPT/Claude für Bullet-Generierung aus Inhaltsstoffen, dann manuell überarbeiten"
      ],
      "description": "Bei <20 SKUs: manuell anlegen (Title, Description, Bilder, Varianten, Preise, Inventar). Bei 50+: CSV-Import. Pflicht-Felder: Title, Description, mindestens 1 Bild, Preis, SKU, Barcode (bei FBA), Gewicht (für Versand-Calc)."
    },
    "domain": {
      "checklist": [
        "Settings → Domains → 'Connect existing domain'",
        "Domain bei IONOS / Cloudflare / Namecheap eintragen",
        "DNS-Records auf Shopify zeigen lassen (A-Record auf Shopify-IP + CNAME shops.myshopify.com)",
        "Verifikation in Shopify abwarten (DNS-Propagation 1-48h)",
        "Domain als 'Primary domain' setzen (sonst zeigt Shopify auf myshopify.com weiter)",
        "Auto-Redirect aktivieren: alle myshopify.com-Aufrufe auf Custom-Domain umleiten",
        "SSL-Zertifikat: aktiviert sich automatisch (Let's Encrypt) sobald DNS sauber"
      ],
      "extendedNotes": [
        "Bei Domain-Kauf direkt bei Shopify (Settings → Domains → Buy): Convenience, aber teurer als externer Provider und schwerer Migration.",
        "Empfohlen: Domain bei IONOS/Cloudflare halten, nur DNS-Records umbiegen, bleibt portabel falls du Shopify später verlässt.",
        "ACHTUNG: Domain anschließen ERST nach Plan-Abschluss, Custom-Domains funktionieren nicht in Free-Trial."
      ],
      "description": "Statt deine-marke.myshopify.com → deine-marke.de. DNS-Records bei deinem Domain-Provider auf Shopify umstellen. Plan-Wechsel-Voraussetzung: erst Plan abschließen, dann Domain anschließen (Custom-Domain ist nicht in Trial)."
    },
    "zahlung": {
      "checklist": [
        "Shopify Payments aktivieren (USt-ID + Bankverbindung + ggf. Geschäftsführer-PA-Kopie)",
        "Klarna integrieren (Sofortüberweisung, Rechnung, Raten, separater Vertrag mit Klarna)",
        "PayPal Express Checkout (Schalter im PayPal-Geschäftskonto)",
        "Apple Pay + Google Pay (automatisch aktiv mit Shopify Payments)",
        "ggf. SEPA-Lastschrift via Mollie / Stripe (zusätzliche Conversion-Lift bei DACH)"
      ],
      "extendedNotes": [
        "Shopify Payments verlangt: USt-ID, HR-Auszug (bei juristischer Person), GF-Personalausweis, Bankverbindung. Verifikation 1-7 Werktage.",
        "Klarna braucht separaten Vertrag, Conditional bei Ablehnung (\"Newcomer-Quote\") nochmal nachreichen mit Umsatz-Nachweisen.",
        "Zwei Tipps die Geld sparen: Pause \"Manual Capture\", Stripe/Shopify Payments authorisiert immer 7 Tage, auch bei Stornos. Auto-Capture vermeidet stornoabhängige Fees."
      ],
      "description": "Standard für DACH: Shopify Payments (Karten + Apple/Google Pay) + Klarna (Sofort, Rechnung, Raten) + PayPal Express. Ohne PayPal verliert man 15-25 % Conversion in DACH."
    },
    "rechtstexte": {
      "checklist": [
        "Impressum (mit USt-ID, GF, HR-Nummer, Sitz, Kontakt)",
        "AGB (für E-Commerce mit Verbrauchern)",
        "Widerrufsbelehrung (Pflicht bei B2C, Online-Verträge)",
        "Datenschutzerklärung (DSGVO-konform, mit allen genutzten Tracking-Tools)",
        "Versand- und Lieferbedingungen",
        "Zahlungsbedingungen",
        "Cookie-Banner (mit Opt-In + Reject-All-Button)"
      ],
      "externalLinks": [
        {
          "label": "IT-Recht Kanzlei (Texte ab 9,90 €/Mon)",
          "url": "https://www.it-recht-kanzlei.de"
        },
        {
          "label": "eRecht24 (Premium ab 9,90 €/Mon)",
          "url": "https://www.e-recht24.de"
        },
        {
          "label": "Trusted Shops Rechtstexter",
          "url": "https://business.trustedshops.com/rechtstexte"
        }
      ],
      "warning": "Selbstverfasste Texte sind FAST IMMER abmahnfähig. 50 € Tools wie eRecht24 sparen 1.500 € Abmahn-Kosten. Investier hier nicht.",
      "description": "Impressum, AGB, Widerruf, Datenschutz, Versand, Zahlung. Ohne diese 6 Pflichttexte: hohes Abmahnrisiko."
    },
    "lucid": {
      "externalLinks": [
        {
          "label": "LUCID Registrierung",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "Interseroh+ Systembeteiligung",
          "url": "https://www.interseroh.de"
        },
        {
          "label": "Reclay Systembeteiligung",
          "url": "https://www.reclay-group.com"
        }
      ],
      "warning": "Ohne LUCID-Registrierung: Vertriebsverbot + Bußgeld bis 200.000 €. Auch Marketplace-Verkäufer (Amazon FBA, Kaufland) müssen separat registrieren.",
      "description": "Pflicht ab 1. verkaufter Ware. KOSTENLOS bei der Stiftung Zentrale Stelle Verpackungsregister registrieren. Plus: Systembeteiligung bei einem dualen System (Interseroh, Reclay, ...) für Verpackungsmüll."
    },
    "versand": {
      "checklist": [
        "**Phase-1 Self-Ship** (< 100 Orders/Mon): DHL Geschäftskunden + Sendcloud (Multi-Carrier-Sync). Etiketten-Druck + Versand aus Garage/Büro",
        "**Phase-2 3PL** (100-1.000 Orders/Mon): byrd / Hive (DACH), ShipBob (EU/US), Sevensenders (Cross-EU). Cost 6-12 € pro Order, spart Founder-Zeit",
        "**Phase-3 Multi-Warehouse / Skalierung**: Shopify Fulfillment Network (US-only), oder dedizierte Warehouses in DE+UK+US. Cost 5-10 € pro Order bei Skalierung",
        "**Tracking-Mails**: AfterShip / Shopify Native Tracking, Customer-Experience-Boost + senkt 'Where is my Order?' Tickets 30-50 %",
        "**International Shipping**: Sendcloud + DHL Express / UPS / FedEx für USA-Versand. Sevensenders für Cross-EU-Optimization",
        "**Returns-Logistics**: Loop Returns / AfterShip Returns mit 3PL-Integration für Restocking-Workflow",
        "**Versand-Versicherung**: ab 100 € Warenwert sinnvoll (DHL Premium / private Versicherung)"
      ],
      "externalLinks": [
        {
          "label": "DHL Geschäftskunden",
          "url": "https://www.dhl.de/business"
        },
        {
          "label": "Sendcloud (Multi-Carrier-Standard DACH)",
          "url": "https://www.sendcloud.de"
        },
        {
          "label": "Shipcloud (Sendcloud-Alternative)",
          "url": "https://www.shipcloud.io"
        },
        {
          "label": "byrd (DACH-3PL)",
          "url": "https://www.getbyrd.com"
        },
        {
          "label": "Hive (DACH-3PL)",
          "url": "https://hive.app"
        },
        {
          "label": "ShipBob (US/EU 3PL)",
          "url": "https://www.shipbob.com"
        },
        {
          "label": "ShipMonk (US 3PL)",
          "url": "https://www.shipmonk.com"
        },
        {
          "label": "Sevensenders (Cross-EU-Shipping)",
          "url": "https://www.sevensenders.com"
        },
        {
          "label": "Shopify Fulfillment Network",
          "url": "https://www.shopify.com/fulfillment"
        },
        {
          "label": "AfterShip (Tracking-Mails an Kunden)",
          "url": "https://www.aftership.com"
        },
        {
          "label": "→ Logistik-3PL Playbook (Detail)",
          "url": "/playbook/logistik-3pl"
        },
        {
          "label": "Anbieter-Vergleich Versand DACH",
          "url": "/anbieter#versand"
        }
      ],
      "extendedNotes": [
        "**3PL-Schwelle**: ab 100 Orders/Mon lohnt 3PL, Founder-Stunde (50-100 €/h) verlangsamt sonst Marketing/Strategie. byrd/Hive sind DACH-Sweet-Spot (DSGVO-konform, deutsche Kommunikation).",
        "**ShipBob für US-Markt**: bei US-Skalierung ShipBob als 3PL setzt Inventar in 5-10 US-Warehouses → 2-Day-Shipping ohne FBA. Lohnt ab 50k $/Mon US-Sales.",
        "**Sevensenders-Tipp**: Cross-EU-Shipping über deutsche Adresse, vermeidet lokale Carrier-Kontrakte in 7+ Ländern. ROI ab 50+ Cross-EU-Orders/Mon."
      ],
      "description": "Phase-1 Self-Ship via DHL+Sendcloud (< 100 Orders/Mon). Phase-2 3PL outsourcen (100-1.000 Orders/Mon). Phase-3 Multi-Warehouse / Shopify Fulfillment Network (skalieren)."
    },
    "tracking": {
      "checklist": [
        "Cookie-Banner DSGVO-konform (Cookiebot, CCM19, Borlabs)",
        "Meta Pixel + Conversion API (CAPI), wichtig wegen iOS 14+",
        "GA4 mit Consent Mode v2",
        "TikTok Pixel + Events API",
        "Klaviyo / Brevo Tracking für Email-Flows",
        "Hotjar / Microsoft Clarity (optional, aber Heatmap-Gold)"
      ],
      "externalLinks": [
        {
          "label": "Cookiebot",
          "url": "https://www.cookiebot.com"
        },
        {
          "label": "CCM19",
          "url": "https://www.ccm19.de"
        },
        {
          "label": "Borlabs Cookie",
          "url": "https://borlabs.io"
        },
        {
          "label": "Meta Pixel + CAPI Setup",
          "url": "https://www.facebook.com/business/help/952192354843755"
        },
        {
          "label": "Stape (Server-Side-Tracking)",
          "url": "https://stape.io"
        },
        {
          "label": "Customers.AI (Server-Side)",
          "url": "https://customers.ai"
        },
        {
          "label": "Triple Whale (E-Comm-Analytics)",
          "url": "https://www.triplewhale.com"
        },
        {
          "label": "Northbeam (Attribution)",
          "url": "https://www.northbeam.io"
        },
        {
          "label": "Lifetimely (LTV-Analytics)",
          "url": "https://lifetimely.io"
        },
        {
          "label": "Polar Analytics",
          "url": "https://www.polaranalytics.com"
        },
        {
          "label": "Hyros (Attribution-Premium)",
          "url": "https://hyros.com"
        }
      ],
      "extendedNotes": [
        "**Server-Side-Tracking** (iOS-14.5 ATT-Schutz): Stape oder Customers.AI als sGTM-Hosting für Meta CAPI + TikTok Events API. ROI-Boost durch genauere Attribution: Meta-Ads sehen 20-40 % mehr Conversions.",
        "**E-Commerce-Analytics-Stack**: Triple Whale (All-in-One Dashboard, ab 100 $/Mon), Northbeam (Attribution-Spezialist, ab 500 $/Mon), Lifetimely (LTV+Cohorts, ab 50 $/Mon), Polar Analytics (Mid-Market, ab 200 $/Mon).",
        "**Cookie-Banner-Stack DACH**: Cookiebot (Standard, 12 €/Mon), CCM19 (DACH-Tool), Borlabs Cookie (Wordpress + Shopify, ab 99 €/Jahr)."
      ],
      "description": "Meta Pixel + Conversion API + GA4 + TikTok Pixel + Cookie-Banner mit Consent Mode v2."
    },
    "apps-cost": {
      "checklist": [
        "**Email/SMS-Pflicht**: Klaviyo (150-750 €/Mon, Standard) ODER Brevo (günstiger DACH-Alternative ab 25 €/Mon) ODER ActiveCampaign",
        "**Trusted Shops** (DACH-Pflicht): Käufersiegel + Reviews + Käuferschutz. Conversion +15-25 % nachweislich. 49-149 €/Mon je Plan",
        "**Reviews-Stack-Vergleich**: Judge.me (günstig, 10-30 €/Mon), Loox (UGC-Bilder, 10-50 €/Mon), Yotpo (Premium-All-in-One, 50-200 €/Mon), Stamped (Reviews+Loyalty, 25-150 €/Mon)",
        "**CRO-Apps** (Conversion-Boost): ReConvert (Post-Purchase-Upsell, 10-200 €/Mon), AfterCart/Slide Cart (Cart-Upsells), VITALS (All-in-1: Pop-ups, Trust-Badges, Currency, 30 €/Mon ersetzt 5+ Apps)",
        "**Customer-Support-Stack**: Gorgias (E-Commerce-Standard, 50-300 €/Mon), Tidio (Live-Chat + AI-Bot, 30-200 €/Mon), Zendesk (Enterprise), Intercom (Premium)",
        "**Returns-Management**: Loop Returns (Premium, 90-500 €/Mon), AfterShip Returns (Mid-Market), Returnly. Reduziert Customer-Support-Tickets 30-50 %",
        "**Loyalty + Referral**: Smile.io (Standard, 30-200 €/Mon), LoyaltyLion (Mid-Market), ReferralCandy (Referrals, 50-200 €/Mon), Friendbuy (Enterprise)",
        "**PageFly / Zipify / GemPages**: Custom Pages / Funnels, nur wenn Theme-Limits sprengen",
        "**Subscriptions**: Recharge (Standard, ab 99 $/Mon), Bold Subscriptions, Loop Subscriptions",
        "**Quiz-Funnel**: Octane AI (Personalization-Quiz, 50-300 €/Mon), Tolstoy (Video-Quiz)",
        "**Wishlist**: Wishlist Plus, Smart Wishlist (kostenlos bis günstig)",
        "**Fraud-Protection**: Shopify Fraud Analysis (eingebaut), NoFraud, Riskified (für Enterprise)",
        "**Affiliate-Programm**: Refersion, GoAffPro, UpPromote, wenn Influencer-Marketing skaliert",
        "WAS DU NICHT BRAUCHST: Bezahlte Theme-Apps (kostenlose wie Dawn sind für 95 % gut), Bezahlte Currency-Apps (Shopify Markets eingebaut)"
      ],
      "externalLinks": [
        {
          "label": "Trusted Shops (DACH-Pflicht-Trust-Signal)",
          "url": "https://business.trustedshops.com"
        },
        {
          "label": "Klaviyo (Email/SMS-Standard)",
          "url": "https://www.klaviyo.com"
        },
        {
          "label": "Brevo (DACH-Klaviyo-Alternative)",
          "url": "https://www.brevo.com"
        },
        {
          "label": "Judge.me (Reviews günstig)",
          "url": "https://judge.me"
        },
        {
          "label": "Loox (UGC-Reviews mit Bildern)",
          "url": "https://loox.app"
        },
        {
          "label": "Yotpo (Premium-Reviews + UGC)",
          "url": "https://www.yotpo.com"
        },
        {
          "label": "Stamped (Reviews + Loyalty)",
          "url": "https://stamped.io"
        },
        {
          "label": "ReConvert (Post-Purchase-Upsell)",
          "url": "https://reconvert.io"
        },
        {
          "label": "AfterCart / Slide Cart (Cart-Upsells)",
          "url": "https://www.aftercart.com"
        },
        {
          "label": "Gorgias (E-Commerce-Helpdesk)",
          "url": "https://www.gorgias.com"
        },
        {
          "label": "Tidio (Live-Chat + Bot)",
          "url": "https://www.tidio.com"
        },
        {
          "label": "Smile.io (Loyalty-Programm)",
          "url": "https://smile.io"
        },
        {
          "label": "ReferralCandy (Referral-Programm)",
          "url": "https://www.referralcandy.com"
        },
        {
          "label": "Loop Returns (Returns-Management)",
          "url": "https://www.loopreturns.com"
        },
        {
          "label": "AfterShip Returns",
          "url": "https://www.aftership.com/returns"
        },
        {
          "label": "VITALS (All-in-One App-Bundle)",
          "url": "https://vitals.co"
        },
        {
          "label": "Octane AI (Quiz-Funnel)",
          "url": "https://www.octaneai.com"
        }
      ],
      "extendedNotes": [
        "**Cost-Trap**: Apps mit Usage-Pricing skalieren explosionsartig. Klaviyo bei 50k Subs: 750 €/Mon. Cap-Pricing-Apps (VITALS, Brevo) sind oft günstiger ab Skalierung.",
        "**Trusted Shops ROI**: 49-149 €/Mon für Käufersiegel. Bei 30k €/Mon Revenue → +15 % Conversion = +4.500 €, pure Investition.",
        "**Stack-Konsolidierung**: VITALS (30 €/Mon) ersetzt Pop-Up-App + Currency-App + Trust-Badges + Reviews-Lite + Wishlist. Sweet-Spot für Bootstrap-Brands.",
        "**Yotpo vs. Judge.me**: Judge.me (10 €/Mon) reicht für Bootstrap. Yotpo (50+ €/Mon) ab 100k Revenue (UGC-Bilder + Loyalty + SMS-Integration).",
        "**Gorgias-ROI**: 1 Customer-Support-Person Cost spart 5-10 Tickets/h vs. Email-Inbox. Lohnt ab 30+ Tickets/Tag."
      ],
      "description": "Shopify-App-Kosten summieren sich schnell auf 200-800 €/Mon. Filter: Was bringt direkten ROI? DACH-Brands brauchen zusätzlich Trusted Shops als Trust-Signal (Conversion +15-25 %)."
    },
    "cro-international-buchhaltung": {
      "checklist": [
        "**A/B-Testing-Stack**: Shoplift (Shopify-nativ, einfach, ab 79 $/Mon), Intelligems (A/B + Dynamic Pricing, 100-500 $/Mon), Convert.com (klassisch), VWO (Premium UX-Suite). Sweet-Spot Shoplift für DTC-Brands < 1M",
        "**Heatmaps + Session-Replay**: Hotjar (ab 39 €/Mon), Microsoft Clarity (kostenlos!), beide identisch in Funktionalität, Clarity reicht für 95 % der Cases",
        "**Conversion-Optimization-Routine**: monatlich 2-3 Tests laufen lassen (Hauptbild, Bullets, Pricing-Display, Cart-Reminder). Median-Lift pro winning Test: 8-15 %",
        "**Shopify Markets** (eingebaut, kostenlos): Multi-Country-Pricing + Tax-Auto + Currency-Switch + lokale Domains. Ersatz für externe Multi-Currency-Apps",
        "**Translation-Stack**: Shopify Translate & Adapt (kostenlos, AI-basiert, basic), Weglot (Premium, 30-300 €/Mon, 100+ Sprachen), Langify (Shopify-fokussiert, 17-50 €/Mon)",
        "**Buchhaltungs-Sync DACH**: Lexoffice + Shopify-Integration (kostenlos), sevDesk-Sync (kostenlos), Easybill mit DATEV-Export, BillBee als Bridge-Lösung. Spart 10-30 Stunden/Mon manuelle Buchung",
        "**DATEV-Export für Steuerberater**: BillBee oder Easybill exportieren DATEV-konform, Steuerberater-Stunden 50-70 % günstiger",
        "**Speed-Performance**: TinyIMG / Crush Pics für Auto-Image-Compression (Page-Speed +20-40 %), Theme-Performance via PageSpeed Insights audit, JavaScript-Apps reduzieren (jede App-Installation -2-5 % Speed)",
        "**Google Core Web Vitals**: LCP < 2,5s, FID < 100ms, CLS < 0,1. Wer das verfehlt verliert SEO-Ranking + 5-10 % Conversion",
        "**Multi-Currency-Strategie**: Shopify Markets für 90 % der Use-Cases. Bold Multi-Currency nur bei Sonderfällen (Pre-Markets-Era)",
        "**Affiliate-Programm-Tools**: Refersion (Standard, 89-499 $/Mon), GoAffPro (günstig, 0-49 $/Mon), UpPromote (Mid-Market). Affiliate-Programm bringt 5-15 % Revenue ohne CAC-Risiko",
        "**TikTok Shop / Instagram Shop / Google Shopping**: Shopify hat native Channel-Apps für alle drei. Multi-Channel-Listings ohne externes Feed-Tool",
        "**Shop App** (Shopify): Mini-App für Kunden, kostenloser zusätzlicher Channel + Push-Notifications"
      ],
      "externalLinks": [
        {
          "label": "Shoplift (A/B-Testing Shopify-spezifisch)",
          "url": "https://shoplift.ai"
        },
        {
          "label": "Intelligems (A/B-Testing + Pricing)",
          "url": "https://intelligems.io"
        },
        {
          "label": "Convert.com (klassisches A/B)",
          "url": "https://www.convert.com"
        },
        {
          "label": "VWO (Premium A/B + UX)",
          "url": "https://vwo.com"
        },
        {
          "label": "Hotjar (Heatmaps + Session-Replay)",
          "url": "https://www.hotjar.com"
        },
        {
          "label": "Microsoft Clarity (Heatmaps gratis)",
          "url": "https://clarity.microsoft.com"
        },
        {
          "label": "Shopify Markets (eingebaut)",
          "url": "https://www.shopify.com/markets"
        },
        {
          "label": "Weglot (Translation-App)",
          "url": "https://www.weglot.com"
        },
        {
          "label": "Langify (Shopify-Translation)",
          "url": "https://langify-app.com"
        },
        {
          "label": "Shopify Translate & Adapt (eingebaut)",
          "url": "https://apps.shopify.com/translate-and-adapt"
        },
        {
          "label": "DeepL (Auto-Translation)",
          "url": "https://www.deepl.com"
        },
        {
          "label": "Lexoffice Shopify-Integration",
          "url": "https://www.lexoffice.de"
        },
        {
          "label": "sevDesk Shopify-Sync",
          "url": "https://sevdesk.de"
        },
        {
          "label": "Easybill (DATEV-Export)",
          "url": "https://www.easybill.de"
        },
        {
          "label": "BillBee → Lexoffice/sevDesk-Bridge",
          "url": "https://www.billbee.io"
        },
        {
          "label": "TinyIMG (Bild-Komprimierung)",
          "url": "https://www.tinyimg.io"
        },
        {
          "label": "Crush Pics (Bild-Komprimierung)",
          "url": "https://crushapps.com"
        },
        {
          "label": "Google PageSpeed Insights",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "GTmetrix (Speed-Audit)",
          "url": "https://gtmetrix.com"
        }
      ],
      "extendedNotes": [
        "**A/B-Test-ROI**: Conversion-Lift 10 % bei 100k €/Mon = 10k €/Mon. Shoplift-Cost 80 $/Mon = ROI 100-fach. Tests konstant laufen lassen ist Pflicht ab 50k €/Mon Revenue.",
        "**Buchhaltungs-Sync-ROI**: 30 Stunden/Mon manuelle Buchung × 50 €/h = 1.500 €/Mon eingespart. Setup einmalig 4-8 Stunden, danach automatisch.",
        "**Shopify Markets vs. Multi-Store**: Markets ist 80 % der Use-Cases günstiger als Multi-Store. Multi-Store nur bei separaten Brands oder massiv unterschiedlicher Customer-Experience.",
        "**Affiliate-Programm-Setup**: 10-30 % Commission an Influencer/Content-Creator. Refersion automatisiert Tracking + Payouts. Combiniert mit Brand-Ambassador-Programm = recurring Revenue-Channel.",
        "**Shop App Push-Notifications**: kostenlose 'eigene App' für jeden Shopify-Brand. Re-Engagement-Tool für Bestandskunden, oft 5-10 % zusätzlicher Revenue."
      ],
      "description": "Skalierungs-Hebel jenseits Standard-Setup: A/B-Testing für Conversion, Shopify Markets für International, Buchhaltungs-Sync (DATEV/Lexoffice), Speed-Performance-Optimization."
    },
    "test-bestellung": {
      "checklist": [
        "Bogus Gateway: Settings → Payments → Manual payment methods → 'Bogus Gateway' aktivieren",
        "Kompletten Checkout durchspielen mit Bogus-Karte 1: erfolgreiche Bestellung",
        "Bogus-Karte 2: Bestell-Ablehnung-Flow",
        "Bestellbestätigungs-Email kontrolliert ankommen (Inbox + Spam)",
        "Versand-Email + Tracking-Number kontrolliert ankommen",
        "Echte Test-Bestellung mit Shopify Payments (1 € Test-Produkt anlegen), Auszahlung kontrollieren",
        "Echte Test-Bestellung mit Klarna Sofort (falls aktiv)",
        "Echte Test-Bestellung mit PayPal",
        "Stornierung + Rückerstattung testen (1-Klick im Order-Detail)",
        "Mobile-Checkout testen (60 % Traffic ist Mobile)",
        "Bogus Gateway nach Tests WIEDER DEAKTIVIEREN, sonst können echte Kunden ohne Zahlung bestellen"
      ],
      "warning": "Bogus Gateway nach Tests SOFORT deaktivieren. Wer das vergisst, hat einen 'Gratis-Shop' bis es jemand entdeckt.",
      "description": "Bevor du Live-Traffic auf den Shop schickst: kompletten Bestell-Flow durchspielen. Shopify hat einen 'Bogus Gateway', testet ohne echte Bezahlung. Plus: Eine ECHTE Mini-Bestellung (z.B. 1 €) mit Shopify Payments + Klarna + PayPal, sichert dass die Auszahlung läuft."
    },
    "launch": {
      "checklist": [
        "10-20 Soft-Launch-Bestellungen über Familie/Friends, Real-Tests aller Flows",
        "Meta Ads: Engagement-Test 100-200 € → Conversion-Test 500-1.000 € → Skalierung",
        "TikTok Ads (vor allem für jüngere Targets) parallel",
        "Influencer-Seeding: 10-30 Micro-Influencer mit Gratis-Produkt"
      ],
      "description": "Erste Bestellungen über Familie/Friends + Ads-Tests Meta/TikTok mit kleinem Budget."
    }
  },
  "amazon-fba-launch": {
    "product-research": {
      "checklist": [
        "Keepa Chrome-Extension installieren (kostenlos): zeigt Preis-/BSR-/Verkäufer-Verlauf bei jedem ASIN, KRITISCH für Trend-Validierung (Saisonalität, Decline, Peaks, Hijacker-History)",
        "Helium10 'Black Box' / Jungle Scout 'Product Database' nach Kriterien filtern: Reviews < 500, Preis 20-80 €, BSR Top 10.000 in Hauptkategorie",
        "Keepa-Charts gegenchecken: BSR stabil/wachsend (Trend), Preis-Stabilität (kein Race-to-Bottom), Verkäufer-Anzahl (zu viele = gesättigt)",
        "X-Ray pro Top-10-Listing der gewählten Keyword-Suche → Estimated Sales/Mon prüfen",
        "Mindestens 3 verschiedene Konkurrent-Listings pro Idee analysieren (Reviews, Bilder, Bullet Points)",
        "Patent-/Marken-Konflikt-Check: USPTO + EUIPO + DPMA (siehe Marken-Playbook)",
        "Margen-Kalkulation: VK − Amazon-Fee (15 %) − FBA-Fee − Lager-Fee − COGS = Netto-Marge ≥ 25 %",
        "Sample-Anfrage bei 3-5 Alibaba-Lieferanten parallel (siehe sourcing-Step)",
        "Scoring der Top-3-Ideen nach: Demand × Margin × Differentiation"
      ],
      "externalLinks": [
        {
          "label": "Keepa (Pflicht, Preis/BSR-History, Chrome-Extension free)",
          "url": "https://keepa.com"
        },
        {
          "label": "Helium10",
          "url": "https://www.helium10.com"
        },
        {
          "label": "Jungle Scout",
          "url": "https://www.junglescout.com"
        },
        {
          "label": "DataDive (Reverse-ASIN-Premium)",
          "url": "https://datadive.tools"
        },
        {
          "label": "DataHawk",
          "url": "https://datahawk.co"
        },
        {
          "label": "Sellerboard (Profit-Tracker)",
          "url": "https://sellerboard.com"
        },
        {
          "label": "Amazon BSR-Suche (manuell, kostenlos)",
          "url": "https://www.amazon.de/bestsellers"
        }
      ],
      "warning": "Häufiger Anfänger-Killer: emotional verliebt in Produkt-Idee ohne Daten-Validierung. Kosten dann: 8.000-15.000 € verbrannt in Inventory das niemand kauft.",
      "extendedNotes": [
        "Sweet-Spot 2026: 30-60 € VK-Preis, einfache Verpackung, < 500g Versandgewicht (FBA-Fee ~3-5 €), kein Compliance-Albtraum (kein Strom, keine Lebensmittel, keine Kosmetik wenn Anfänger).",
        "Vermeiden: gesättigte Kategorien (Yoga-Matten, Bluetooth-Kopfhörer, Standard-Wasserflaschen), Saison-Produkte (außer du planst Inventory dafür), Patent-belastete Kategorien (manche Kitchen-Gadgets).",
        "Differenzierungs-Trick: 'Bundle' aus Hauptprodukt + Zubehör, höhere Wahrnehmung, weniger direkte Konkurrenz.",
        "Helium10 Cerebro: Reverse-ASIN-Lookup → welche Keywords ranken die Top-Konkurrenten? Daraus Listing-Strategie ableiten.",
        "Critical: 'Product-Market-Fit'-Validierung BEVOR Bestellung. Kein Sample = kein Bauchgefühl-Sale."
      ]
    },
    "brand": {
      "externalLinks": [
        {
          "label": "→ Marken-Playbook",
          "url": "/playbook/marke-anmelden"
        },
        {
          "label": "→ Marken-/Domain-Check",
          "url": "/cockpit/check"
        }
      ],
      "warning": "OHNE eingetragene Marke = kein Brand Registry = kein A+ Content = niedrige Conversion. NICHT ohne Marke launchen."
    },
    "rechtsform": {
      "externalLinks": [
        {
          "label": "→ Rechtsform-Wizard",
          "url": "/wizard/rechtsform"
        },
        {
          "label": "→ Geschäftskonto-Vergleich",
          "url": "/anbieter#banking-de"
        }
      ]
    },
    "sourcing": {
      "checklist": [
        "5-10 Lieferanten kontaktieren, niemals nur einen!",
        "Kriterien: Verified Supplier (gold/diamond), Trade Assurance, ≥ 3 Jahre auf Alibaba, Response-Rate ≥ 80 %, Response-Time < 24h",
        "Ersten Kontakt: kurze Nachricht mit Produkt-Specs (Materialien, Maße, Verpackung, MOQ-Anfrage, FOB Shenzhen/Yiwu Preis)",
        "Sample bestellen: 30-100 $ pro Sample, Lieferzeit 2-4 Wochen DHL/FedEx",
        "Sample-Test: physisch prüfen, Funktion testen, Verpackung bewerten, Maße messen",
        "Bei Mängeln: detailliertes Feedback + Re-Sample (oder Lieferant ablehnen)",
        "Verhandlung: 10-30 % Rabatt auf Erstbestellung typisch verhandelbar",
        "Verträge: PI (Proforma Invoice) + Trade Assurance Order (NIE per Western Union / Bitcoin / persönliche Bank-Konten zahlen!)",
        "Custom-Branding klären: Logo auf Produkt + Verpackung + Polybag (typisch +0,10-0,50 $/Stk)",
        "Karton-Specs definieren: Master-Karton-Größe, Inner-Box-Anzahl, Polybag-Pflicht (Amazon-Anforderung)"
      ],
      "externalLinks": [
        {
          "label": "Alibaba.com",
          "url": "https://www.alibaba.com"
        },
        {
          "label": "1688.com (chinesisch, Inland-Preise)",
          "url": "https://www.1688.com"
        },
        {
          "label": "Made-in-China.com",
          "url": "https://www.made-in-china.com"
        },
        {
          "label": "Global Sources",
          "url": "https://www.globalsources.com"
        },
        {
          "label": "Yiwugo (Yiwu-Großhandelsmarkt)",
          "url": "https://www.yiwugo.com"
        },
        {
          "label": "ImportYeti (Tracking welcher Brand welchen Lieferanten nutzt)",
          "url": "https://www.importyeti.com"
        },
        {
          "label": "Panjiva (Premium-Trade-Data)",
          "url": "https://panjiva.com"
        },
        {
          "label": "52WMB (China-Trade-Daten)",
          "url": "https://www.52wmb.com"
        },
        {
          "label": "Sourcing-Agents (Pingpong, Imex, ChinaImportal)",
          "url": "https://www.chinaimportal.com"
        },
        {
          "label": "Sourcify (Sourcing-Manager-Service)",
          "url": "https://www.sourcify.com"
        },
        {
          "label": "Foursource (B2B-Textil-Sourcing)",
          "url": "https://www.foursource.com"
        }
      ],
      "warning": "NIEMALS außerhalb Trade Assurance zahlen. Kein 'Western Union' / 'Bitcoin' / 'persönliches Konto'. Bei Streit hat die Plattform sonst keine Handhabe.",
      "extendedNotes": [
        "Roter-Flagge-Liste: keine Trade Assurance, fragt nach Western Union, Preis 50% unter Markt, Englisch sehr schlecht (Übersetzungs-Mängel deuten auf Trading Company statt Factory hin), keine Telefonnummer/Adresse.",
        "Trading Company vs. Factory: Factory ist günstiger (10-23 %) aber strenger bei MOQ. Trading Company ist flexibler bei kleinen Mengen + besseres Englisch. Trade-Off.",
        "Zahlungsmodalitäten: 30 % Anzahlung bei Order + 70 % nach Inspection (vor Versand) ist Standard. Wenn Lieferant 100 % vorab will: Red Flag.",
        "Sourcing-Agent: Pingpong, ChinaImportal etc. nehmen 5-8 % Provision aber sind oft Geld wert (Sprache, Verhandlung, vor-Ort-QC). Für Anfänger empfohlen.",
        "1688-Trick: ChineseSourcing.com / DAIGOU-Plattformen erlauben 1688-Käufe mit englischem Interface + Bezahlung in USD/EUR. Preise oft 30-50 % unter Alibaba.",
        "Pro-Tipp: gleiches Produkt bei 3 Lieferanten parallel sampeln, vergleichen, dann Bulk-Order beim besten.",
        "**ImportYeti / Panjiva Tipp**: zeigt welche US/EU-Brands welche China-Lieferanten nutzen (basiert auf öffentlichen Zoll-Daten). Konkurrent-Lieferant finden = oft 30-50 % günstiger als Erst-Sourcing-Versuch.",
        "**Yiwugo + 52WMB**: Yiwu-Markt-Direktverkauf (kleine Mengen, sehr günstig für Accessoires/Home-Goods). 52WMB für tieferes China-Trade-Daten-Mining.",
        "**Sourcing-Agent-Tier**: Junior-Agent 200-500 $/Mon (Übersetzung + Order-Management), Senior-Agent 500-2k $/Mon (Qualitäts-Audit + Verhandlung + Factory-Visits). ROI ab 50k+ Order-Volumen klar positiv."
      ],
      "description": "Alibaba (englisch, B2B-Fokus, Verified Suppliers) für Anfänger. 1688 (chinesisch-only) für 30-50 % günstigere Preise wenn du Mandarin / Sourcing-Agent hast. Made-in-China alternative Plattform. Trade Assurance (Alibaba) ist Pflicht für Geld-zurück-Garantie."
    },
    "moq-bestellung": {
      "checklist": [
        "Erwartete Verkäufe pro Tag schätzen (aus Helium10 X-Ray Top-10-Konkurrenten / 10 = realistischer Anfang)",
        "Bestellmenge = (Erwartete Verkäufe/Tag) × 90 Tage + 20 % Sicherheits-Puffer",
        "Cashflow-Check: Inventory-Kosten + 30-60 Tage bis Verkauf + 14-30 Tage Amazon-Auszahlungs-Delay",
        "Versand-Methode kalkulieren: Sea Freight FCL (40' Container ~3.000-5.000 $, 30-45 Tage), Sea LCL (1-5 m³, ~500-2.000 $, 35-50 Tage), Air Freight (~5-8 $/kg, 7-14 Tage)",
        "Zoll + EUSt: ~12-25 % auf FOB-Preis je nach HS-Code (Zolltarif-Suche bei zoll.de)",
        "Customs Broker / Forwarder beauftragen: Flexport, Forto, Freightos, kühne+Nagel (~50-200 € Service-Gebühr pro Sendung)",
        "Versand-Adresse: Amazon-Lager DIREKT (FBA Inbound) ODER 3PL-Vorlager + Repacking",
        "Insurance: 0,3-0,5 % vom Warenwert, lohnt bei > 5.000 € Wert"
      ],
      "fields": [
        {
          "name": "moq",
          "label": "Verhandeltes MOQ"
        },
        {
          "name": "stueckpreis",
          "label": "Stück-Preis FOB ($)",
          "type": "number"
        },
        {
          "name": "menge",
          "label": "Erstbestellung (Stk)",
          "type": "number"
        },
        {
          "name": "total_eur",
          "label": "Total ($) inkl. Versand",
          "type": "number"
        }
      ],
      "externalLinks": [
        {
          "label": "Flexport (Forwarder)",
          "url": "https://www.flexport.com"
        },
        {
          "label": "Forto (DE Forwarder)",
          "url": "https://forto.com"
        },
        {
          "label": "Freightos (Versand-Vergleich)",
          "url": "https://www.freightos.com"
        },
        {
          "label": "Zoll.de TARIC-Suche",
          "url": "https://www.zoll.de/DE/Fachthemen/Zoelle/EZT-Online-Anwendung/EZT-Online-Anwendung_node.html"
        }
      ],
      "extendedNotes": [
        "Häufiger Anfänger-Fehler: 6.000 Stk bestellen 'für 6 Monate' aber nur 50 % verkaufen → Lager-Fee bei Amazon 9 €/m³/Mon explodiert + Cashflow blockiert.",
        "Faustregel Cashflow: Plane für 3-fache Initial-Investition Liquidität. Bestellung 8.000 € → halt 25.000 € Buffer für Re-Order + Werbung + Lebenshaltung.",
        "Sea LCL ist Sweet-Spot bei 50-200 kg / 0,5-2 m³ Sendungen. Air Freight nur bei < 50 kg ODER Zeit-Druck.",
        "HS-Code (Zolltarif-Nummer) korrekt bestimmen, falsche HS-Code = Zollkontrolle + Strafzahlung. Tool: zolltarifnummern.de oder zoll.de TARIC-Suche.",
        "Re-Order-Timing: bei 30-Tage-Versand-Vorlauf + 90-Tage-Inventory: Re-Order spätestens bei 50 Tage Restbestand."
      ],
      "description": "MOQ (Minimum Order Quantity) typisch 500-2.000 Stk je nach Produkt. Erstbestellung sollte 60-90 Tage Verkauf abdecken, nicht mehr (Cashflow), nicht weniger (Stock-Out-Risiko vor Re-Order-Lieferzeit)."
    },
    "inspection": {
      "checklist": [
        "Inspection beauftragen 5-10 Tage VOR geplantem Versand",
        "AQL-Level wählen: AQL 2.5 = Standard (1-2 % Major Defects acceptable), AQL 1.5 = strikter (Premium-Brands)",
        "Inspection-Reports anfordern: Visual + Functional + Packaging + Labeling Tests",
        "Bei Failed Inspection: Lieferant zur Nachbesserung zwingen (vor Endzahlung, daher 30/70 % Modell)",
        "Foto-Beweise + Mess-Daten dokumentiert ins Brand-Quality-Manual",
        "Bei wiederholten Failed Inspections: Lieferant wechseln (kosten meist mehr als 1 fester Lieferant über Zeit)"
      ],
      "externalLinks": [
        {
          "label": "QIMA (Asia Quality Focus)",
          "url": "https://www.qima.com"
        },
        {
          "label": "SGS Asia",
          "url": "https://www.sgs.com"
        },
        {
          "label": "Asia Inspection",
          "url": "https://www.asiainspection.com"
        },
        {
          "label": "TÜV Süd / TÜV Rheinland",
          "url": "https://www.tuvsud.com"
        }
      ],
      "warning": "Lieferant + QC-Firma müssen UNABHÄNGIG sein. NIE Inspection vom Lieferanten selbst organisieren lassen, Interessenkonflikt.",
      "extendedNotes": [
        "AQL = Acceptance Quality Limit (ISO 2859). Statistik-basierte Stichproben-Prüfung. Z.B. bei 10.000 Stk → 200 Stk geprüft, max. 5 Major-Defects bei AQL 2.5 für 'Pass'.",
        "Pre-Production Inspection: vor Massen-Produktion sample-Run mit ~10 Stk prüfen. Verhindert dass die ganze Charge Mängel hat.",
        "During Production: 30-50 % der Bestellung produziert, Stichprobe, letzte Chance für Korrektur ohne komplette Reproduktion.",
        "Final Random Inspection (FRI): direkt vor Versand, 100 % Charge produziert. Standard-Inspection.",
        "Container Loading Check: Versand-Kontrolle, vermeidet 'short shipment' (weniger Karton als bezahlt).",
        "Trick: erste 1-2 Bestellungen IMMER inspecten, danach bei bekanntem zuverlässigem Lieferant nur noch stichprobenartig."
      ],
      "description": "Bevor Lieferant verschickt: 3rd-Party-QC vor Ort in China. Kostet 200-400 $ pro Inspection, spart 5.000-15.000 € Schaden bei Defekt-Charge. AQL 2.5 = Industrie-Standard."
    },
    "seller-account": {
      "checklist": [
        "Email + Passwort + Telefon",
        "Firmen-Daten (HR-Auszug, Geschäftsadresse, USt-ID)",
        "Personalausweis + Reisepass des wirtschaftlich Berechtigten",
        "Bankverbindung",
        "Kreditkarte (wird belastet bei Erstanmeldung, Plan-Gebühr 39 €/Mon ab Monat 1)",
        "Steuerinformations-Interview (USt-ID, Steuernummer, OSS-Status)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Seller Central DE",
          "url": "https://services.amazon.de/services/sell-on-amazon/start-selling.html"
        },
        {
          "label": "Amazon Seller Central EU",
          "url": "https://sellercentral.amazon.de"
        }
      ],
      "description": "Professional Plan = 39 €/Monat (Pflicht für Brand Registry). Einzelartikelverkauf-Plan kostenlos, aber 0,99 € pro verkauftem Artikel + kein A+ Content."
    },
    "verifikation": {
      "checklist": [
        "Termin via Email einplanen (Amazon schickt Link)",
        "Pass / Personalausweis als PDF + im Video-Call hochheben",
        "HR-Auszug aktuell (< 90 Tage)",
        "Adressnachweis (Stromrechnung / Kontoauszug, < 90 Tage)",
        "Stabile Internet-Verbindung + ruhiger Hintergrund",
        "Englisch oder Deutsch im Call (deine Wahl)"
      ],
      "warning": "Bei Ablehnung 2x: Account 3 Monate gesperrt. Bereite ALLE Dokumente perfekt vor, keine Hochladen-Fehler.",
      "description": "Video-Call mit Amazon-Mitarbeiter + Dokumenten-Upload. Dauert 2-6 Wochen. Bereite Pass + HR-Auszug + Adressnachweis (Stromrechnung etc.) vor."
    },
    "brand-registry": {
      "checklist": [
        "Voraussetzung 1: Marke beim DPMA/EUIPO eingetragen (nicht nur angemeldet, eingetragen)",
        "Voraussetzung 2: Marken-Registrierungsnummer + Schutzländer parat",
        "Voraussetzung 3: Bilder der Marke auf Produkt + Verpackung (Foto-Nachweis)",
        "brandservices.amazon.de → 'Apply for enrollment'",
        "Schritt 1: Brand-Information eingeben (Name, Logo, Kategorien)",
        "Schritt 2: Markenregistrierungs-Daten (Land, Nummer, Anmeldedatum)",
        "Schritt 3: Marken-Verifikations-Code-Prozess: Amazon kontaktiert Marken-Anwalt/Eingetragene-Person",
        "Marken-Anwalt antwortet mit Verifikations-Code → in Brand Registry einfügen",
        "Schritt 4: Produktkategorien wählen (für die Marken-Schutz gelten soll)",
        "Schritt 5: Verteilungsländer wählen (DE, FR, IT, ES, UK, US, etc.)",
        "Schritt 6: User-Rollen anlegen (Admin / Rights Owner / Registered Agent)",
        "Bearbeitungszeit: 2-10 Werktage typisch",
        "Nach Freischaltung: A+ Content + Storefront + Vine sofort verfügbar",
        "Project Zero beantragen (nach 6 Monaten Brand-Registry-Aktivität + sauberer Track-Record)",
        "Transparency Programm beantragen (für Premium-Brands mit hohem Plagiat-Risiko)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Registry Portal",
          "url": "https://brandservices.amazon.de"
        },
        {
          "label": "Brand Registry Anwendung",
          "url": "https://brandservices.amazon.de/brandregistry"
        },
        {
          "label": "→ Marke-Anmelden Playbook (Voraussetzung)",
          "url": "/playbook/marke-anmelden"
        }
      ],
      "warning": "Markenanmeldung ALLEIN reicht NICHT, Marke muss EINGETRAGEN sein. Bearbeitung beim DPMA dauert 6-8 Monate. Plane das ein vor Amazon-Launch.",
      "extendedNotes": [
        "**Brand Registry vs IP Accelerator**: ohne eingetragene Marke kann man via Amazon IP Accelerator (kostenpflichtig, ~1.500 $) verkürztes Verfahren starten, Marke-Anmeldung über Amazon-Partner-Anwälte, parallel Brand Registry. Lohnt bei Zeitdruck.",
        "**Verifikations-Code-Falle**: Amazon kontaktiert die Adresse der eingetragenen Marken-Person (NICHT deine Seller-Adresse). Bei DPMA-Eintragung muss der eingetragene Vertreter den Code an dich weitergeben. Häufige Verzögerungs-Ursache.",
        "**A+ Content nach Freischaltung**: 7 Module Standard (Hero + Features + Comparison + etc.). Premium A+ ab Brand-Registry mit 6+ Monaten Aktivität, bis zu 14 Module + Video. Conversion +5-15 %.",
        "**Storefront-Aufbau**: Mini-Website auf Amazon mit eigener URL (amazon.de/brandX). Multi-Page-Hierarchie. Kostenlos via Brand Registry. Cross-Selling + Brand-Story-Hub."
      ],
      "description": "Pflicht-Step für Brand-Owner: Brand Registry schaltet A+ Content, Storefront, Vine, Project Zero, Transparency frei. Kostenlos, aber Marken-Eintragung Pflicht."
    },
    "compliance-pflicht-basics": {
      "checklist": [
        "EORI-Nummer beim Bundeszollamt beantragen (kostenlos, 1-2 Wochen), Pflicht für China-Import",
        "EAN/GTIN bei GS1 Germany kaufen (~250 €/Jahr für 10 Codes), pro ASIN eigener EAN",
        "LUCID-Account bei Stiftung Zentrale Stelle Verpackungsregister anlegen (kostenlos)",
        "Marken-Registrierung in LUCID + verwendete Verpackungsmaterialien angeben",
        "Systembeteiligung beim dualen System abschließen (Interseroh / Reclay / Landbell, ab 30 €/Jahr)",
        "Jährliche Mengen-Meldung in LUCID + bei System (Verpackungsgewichte)",
        "GPSR-Risk-Assessment pro Produkt erstellen (Risikoanalyse + Hersteller-Adresse + Foto)",
        "GPSR-Responsible-Person mit EU-Adresse benennen (eigene Adresse bei EU-Seller, sonst Service)",
        "Non-EU-Seller (UK/US/CN/HK): EU Responsible Person via Service-Provider (eurp.eu, ars-eu.com, Belysse) buchen, 30-80 €/Mon",
        "Konformitätserklärung (DoC) erstellen + im Listing-Backend hinterlegen",
        "Bedienungsanleitung in Deutsch + weitere Verkaufs-Sprachen (EU-Vorschrift)"
      ],
      "externalLinks": [
        {
          "label": "Bundeszollamt EORI-Antrag",
          "url": "https://www.zoll.de/DE/Fachthemen/Zoelle/EORI-Nummer/eori-nummer_node.html"
        },
        {
          "label": "GS1 Germany (EAN/GTIN)",
          "url": "https://www.gs1-germany.de"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "Interseroh+ (System-Beteiligung)",
          "url": "https://interseroh.de"
        },
        {
          "label": "Reclay (System-Alternative)",
          "url": "https://www.reclay-group.com"
        },
        {
          "label": "GPSR Volltext (EU 2023/988)",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023R0988"
        },
        {
          "label": "EU Responsible Person Service",
          "url": "https://eurp.eu"
        }
      ],
      "warning": "GPSR seit 13.12.2024 SCHARF, Amazon prüft + sperrt Listings ohne Responsible Person. EORI vor Erstbestellung beantragen (1-2 Wochen), sonst Container hängt im Hamburg-Hafen mit Storage-Fees.",
      "extendedNotes": [
        "**LUCID-Falle**: Bagatell-Mengen erlauben theoretisch 0 € System-Beteiligung, aber dann KEIN gültiger Compliance-Nachweis. Fast immer trotzdem Pflicht via Mindest-Lizenzgebühr (~30 €/Jahr).",
        "**EORI-Trick**: VOR der Erstbestellung beantragen. Bei Container-Ankunft ohne EORI: Lagergebühren 30-80 €/Tag im Hamburg-Hafen + Verzögerung 2-4 Wochen.",
        "**GPSR-Realität für Non-EU-Seller**: kein 'einmal Setup', Service-Vertrag läuft 12 Monate, verlängert sich. Bei Service-Wechsel: alle Listings müssen aktualisiert werden (Pflicht-Adresse ändert sich)."
      ],
      "description": "Pflicht-Setup für jeden Amazon-Seller, unabhängig von Produkt-Kategorie. EORI für Import, EAN pro SKU, LUCID für Verpackung, GPSR seit 13.12.2024 für alle Produkte."
    },
    "compliance-kategorie-spezifisch": {
      "checklist": [
        "**Elektronik** (Stecker/Akku): WEEE/EAR-Registrierung bei stiftung-ear.de, Marke-pro-Marke separat",
        "**Elektronik**: CE-Zeichen + EMV/Niederspannungs-Konformität + DoC",
        "**Batterien** (Produkt oder mitgeliefert): BattDG-Registrierung bei der stiftung ear",
        "**Kosmetik**: CPNP-Notifikation (EU-Verordnung 1223/2009)",
        "**Kosmetik**: Sicherheitsbewertung durch zertifizierten Toxikologen (200-800 €/Produkt)",
        "**Kosmetik**: PIF (Product Information File) erstellen + bereithalten",
        "**Kosmetik**: Responsible Person mit EU-Adresse (CPNP-spezifisch, separat von GPSR)",
        "**Spielzeug**: EN71-Tests + CE-Zeichen + akkreditiertes Labor (TÜV Süd / Rheinland)",
        "**Spielzeug**: REACH-Konformität (Chemikalien-Verordnung)",
        "**Lebensmittel / NEM**: Anmeldung beim BVL oder Landeslebensmittel-Überwachung",
        "**Lebensmittel**: Health-Claims-Compliance (nur zugelassene Aussagen)",
        "**Lebensmittel**: LMIV (Lebensmittel-Informations-Verordnung), Nährwert-Tabelle + Allergen-Kennzeichnung",
        "**Textilien**: Textilkennzeichnung (Material + Pflege + Herkunft)"
      ],
      "externalLinks": [
        {
          "label": "WEEE/EAR (stiftung-ear.de)",
          "url": "https://www.stiftung-ear.de"
        },
        {
          "label": "BattDG (Infos UBA)",
          "url": "https://www.umweltbundesamt.de/themen/abfall-ressourcen/produktverantwortung-in-der-abfallwirtschaft/batterien"
        },
        {
          "label": "CPNP-Portal",
          "url": "https://webgate.ec.europa.eu/cpnp/"
        },
        {
          "label": "TÜV Süd (Spielzeug-Tests)",
          "url": "https://www.tuvsud.com"
        },
        {
          "label": "TÜV Rheinland",
          "url": "https://www.tuv.com"
        },
        {
          "label": "BVL (Lebensmittel/NEM)",
          "url": "https://www.bvl.bund.de"
        }
      ],
      "warning": "WEEE / BattDG / CPNP Verstöße = Bußgeld bis 100k € + Listing-Sperre. Bei Non-EU-Seller: lokaler Bevollmächtigter Pflicht zusätzlich.",
      "extendedNotes": [
        "**WEEE-Trick**: bei Wiederverkauf (Rebranding existierender Produkte) kann man als 'Bevollmächtigter' für Hersteller-WEEE auftreten statt eigene Marke-Registrierung.",
        "**CPNP-Realität**: Sicherheitsbewertung dauert 2-4 Wochen pro Produkt. Bei 10 SKUs = 2-3 Monate Vorlauf + 2-8k € Kosten. JETZT starten, nicht erst nach Listing-Sperre.",
        "**Spielzeug-Tests**: TÜV/SGS-Labore 500-3.000 € pro Produkt-Variante. Bei Bundle-Produkten alle Komponenten testen. Vorlauf 4-8 Wochen.",
        "**Lebensmittel-Komplexität**: nicht DIY-fähig. Steuerberater + Lebensmittel-Rechtsanwalt vor Markteintritt konsultieren (1.500-5.000 € einmalig)."
      ],
      "description": "Zusätzliche Compliance je nach Produkt-Kategorie. Nur relevant wenn du eine dieser Kategorien verkaufst, nicht alle gleichzeitig nötig."
    },
    "produkt": {
      "checklist": [
        "Hauptbild: reines Weiß #FFFFFF, Produkt füllt 85 % des Frames, mind. 2.000 × 2.000 px (Zoom-Fähig)",
        "Bild 2: Anwendung in Alltagssituation (Lifestyle, Hand-im-Bild)",
        "Bild 3: Detail-/Material-Closeup mit Beschriftungen",
        "Bild 4: Maße + Vergleichsobjekt (Hand, Münze, Smartphone)",
        "Bild 5: Verpackung + 'What's in the box' Setup-Shot",
        "Bild 6: USPs als Infografik (3-5 Key-Benefits visuell)",
        "Bild 7: Brand-Story / Vergleich zu Konkurrent (rechtlich vorsichtig, keine Marken-Nennung)",
        "Optional Video: 30-60s Lifestyle + Demo, Mobil-First-Format (1:1 oder 9:16)",
        "Titel-Formel: [Marke] [Produktname] - [USP1] [USP2] [Größe/Variante] (180-200 Zeichen, alle wichtigen Keywords vorne)",
        "Bullet 1: HAUPT-USP / Pain-Point-Solution",
        "Bullet 2: Material/Qualität/Premium-Aspekt",
        "Bullet 3: Anwendungs-Vielfalt / Multi-Use",
        "Bullet 4: Sicherheit / Garantie / Support",
        "Bullet 5: Garantie + Brand-Vertrauen + CTA",
        "Backend Keywords: 250 Bytes (Suchbegriffe-Feld), KEINE Wiederholung von Titel-Wörtern, nur ergänzende Keywords",
        "A+ Content Module 1: Hero-Image + Markentitel + Tagline (Branding)",
        "A+ Content Module 2: 4-Image-Grid mit USPs (Visuell + Text)",
        "A+ Content Module 3: Comparison-Table eigene Produktlinie (Cross-Selling!)",
        "A+ Content Module 4: Lifestyle-Bilder + Storytelling-Text",
        "A+ Content Module 5: Specs-Tabelle / How-to-Use",
        "A+ Content Module 6: Trust-Badges (Testlabor, Zertifikate, Garantie)",
        "A+ Content Module 7: FAQ + Brand-Story + Brand-Logo-Footer",
        "Hersteller-Angabe Pflicht: '[Marke] - [Adresse]' (im Listing-Backend + auf Verpackung)",
        "Compliance-Hinweise (Warnungen, CE-Zeichen, GPSR-Responsible-Person) wenn relevant",
        "FBA SKUs erstellen + Barcodes (FNSKU für Stickering oder GTIN für Stickerless)"
      ],
      "externalLinks": [
        {
          "label": "Helium10 Cerebro (Reverse-ASIN)",
          "url": "https://www.helium10.com/tools/cerebro/"
        },
        {
          "label": "Helium10 Listing Builder (AI)",
          "url": "https://www.helium10.com/tools/listing-builder/"
        },
        {
          "label": "CopyMonkey (AI-Listing-Generator)",
          "url": "https://copymonkey.ai"
        },
        {
          "label": "BeatSteller (DACH AI-Listings)",
          "url": "https://www.beatsteller.com"
        },
        {
          "label": "Claid.ai (AI-Bild-Enhancement)",
          "url": "https://claid.ai"
        },
        {
          "label": "Photoroom (AI-Background)",
          "url": "https://www.photoroom.com"
        },
        {
          "label": "Pebblely (AI-Produktfotos)",
          "url": "https://pebblely.com"
        },
        {
          "label": "Pickfu (A/B-Test Bilder)",
          "url": "https://www.pickfu.com"
        },
        {
          "label": "ProductPhotographer.de (DACH-Studio)",
          "url": "https://www.productphotographer.de"
        },
        {
          "label": "LovePics (Lifestyle-Fotos DACH)",
          "url": "https://www.lovepics.de"
        },
        {
          "label": "Fiverr (Listing-Texter)",
          "url": "https://www.fiverr.com"
        },
        {
          "label": "Upwork (Senior-Listing-Texter)",
          "url": "https://www.upwork.com"
        },
        {
          "label": "Canva (DIY-Grafik)",
          "url": "https://www.canva.com"
        },
        {
          "label": "Figma (Profi-A+-Design)",
          "url": "https://www.figma.com"
        }
      ],
      "extendedNotes": [
        "Hauptbild-Test mit Pickfu: 50 $ für 50 Tester-Votes vs. Top-3-Konkurrenten, VOR Launch absolute Pflicht.",
        "A+ Content nutzt 'Premium A+ Content' (gratis seit 2023 für Brand Registry), Module bis zu 14 statt 7, höhere Bildqualität, Video-Module.",
        "Mobile-First: 70-80 % der Amazon-Käufer auf Mobilgerät. JEDES Bild auf 600 × 600 px Vorschau testen (Lesbarkeit).",
        "Backend-Keywords-Tipp: Synonyme + Schreibvarianten + englische Begriffe (für Touristen-Suchen). Konkurrent-Markennamen NICHT nutzen (Verstoß).",
        "Listing-Score in Helium10 / Datadive: 'Health Score' > 80 % anstreben, Hinweise auf fehlende Felder.",
        "Listing nach 30 Tagen: Reviews + Sales-Data analysieren → Bullets optimieren basierend auf Customer-Q&A + häufigen Reviews.",
        "**AI-Listing-Tools 2026**: Helium10 Listing Builder + CopyMonkey + BeatSteller (DACH) generieren Bullets/Title aus Keyword-Liste. Output IMMER manuell editieren, AI-Listings ohne Polish konvertieren 30-50% schlechter.",
        "**AI-Bild-Tools**: Claid.ai (Background-Replace + Upscaling), Photoroom (Hintergrund + Lifestyle-Compositing), Pebblely (Produkt-in-Szene-AI). Sweet-Spot für Bild 2-7, Hauptbild bleibt Profi-Foto.",
        "**Profi-Photography DACH**: ProductPhotographer.de (München, 50-150 €/Bild), LovePics (Berlin, Lifestyle-Spezialist), Studio-DACH-Marketplace via Fotograf.de, Hauptbild + 3 Hero-Bilder beim Profi, Rest mit AI/DIY.",
        "**Listing-Texter-Senior**: Upwork (DACH-Specialists 200-800 €/Listing) > Fiverr (50-200 €) bei Premium-Brands. Native German + Amazon-SEO-Erfahrung sind Pflicht-Filter."
      ],
      "description": "Listing besteht aus: Hauptbild + 6 Sekundär-Bilder + Titel + 5 Bullets + Description + A+ Content (7 Module) + Backend-Keywords. Conversion-Rate >15 % (Mobil) ist Ziel, alles drunter = PPC-Geld verbrennen."
    },
    "fba-shipment": {
      "checklist": [
        "Shipping Plan: Produkte + Mengen auswählen",
        "Lager-Standort wird von Amazon bestimmt (DE: meist Werne, Bad Hersfeld, Brieselang, Pforzheim)",
        "FNSKU-Labels drucken + auf jedes Produkt kleben (oder 2D-Barcode falls Stickerless aktiv)",
        "Karton-Labels drucken (1 Label pro Karton)",
        "Karton-Maße & Gewichte korrekt angeben (Differenzen → Gebühr)",
        "Versand-Plan einreichen (Amazon Partnered Carrier oder selbst per DHL)",
        "Tracking-Nummer in Shipping Plan eintragen"
      ],
      "warning": "Falsch beschriftete Produkte = Stickering-Service durch Amazon (~20 Cent / Einheit) ODER Komplett-Rückversand auf deine Kosten.",
      "description": "Shipping Plan in Seller Central → Labels drucken → Karton packen → Versand zu Amazon-Lager."
    },
    "ppc": {
      "checklist": [
        "PHASE 1 Tag 0-7 (Indexierung): Auto-Kampagne 20 €/Tag (Amazon entdeckt Keywords) + Manual Broad 20 €/Tag (10-20 Top-Keywords aus Helium10)",
        "PHASE 1 Tag 0-7: Niedriges Gebot starten (CPC 0,30-0,50 €), tägliche Bid-Adjustment um +20 % bis Impressions kommen",
        "PHASE 2 Tag 8-30 (Aggressive): Manual Exact für Top-5-Keywords mit hohem Bid (2-3x Auto-CPC), Ranking-Push",
        "PHASE 2 Tag 8-30: Sponsored Brands für Brand-Defense (eigener Markenname-Suche) + Headline-Search (15-25 €/Tag)",
        "PHASE 2 Tag 8-30: ACoS-Ziel 60-100 % (Marge wird verbrannt für Reviews + BSR-Aufstieg), Investition, nicht Profit",
        "PHASE 3 Tag 31-60 (Optimierung): Negative Keywords aus Search-Term-Report ziehen (Spending ohne Sale = Negative)",
        "PHASE 3 Tag 31-60: Keyword-Bidding nach Conversion-Rate optimieren, Top-Performer pushen, schlechte pausieren",
        "PHASE 3 Tag 31-60: Sponsored Display Retargeting starten (View-Remarketing), typisch profitabelster Kampagnen-Typ",
        "PHASE 4 Tag 61-90 (Skalierung): Day-Parting (Werbung nur in Conversion-Stunden), Placement-Multiplier (Top-of-Search +50-100 %)",
        "PHASE 4 Tag 61-90: TACoS < 15 % erreichen (Werbe-Ausgabe / Total Sales, inkl. organischer Sales)",
        "Wöchentlich: Search-Term-Report auswerten, Negative Keywords pflegen, Bids anpassen",
        "Monatlich: ASIN-Targeting prüfen (Sponsored Display auf Konkurrent-Listings)"
      ],
      "externalLinks": [
        {
          "label": "Helium10 Adtomic",
          "url": "https://www.helium10.com/tools/adtomic/"
        },
        {
          "label": "Perpetua (PPC-Tool)",
          "url": "https://www.perpetua.io"
        },
        {
          "label": "Ad Badger (PPC-Optimization)",
          "url": "https://www.adbadger.com"
        },
        {
          "label": "Sponsored Profit (DACH-PPC-Tool)",
          "url": "https://sponsoredprofit.com"
        },
        {
          "label": "M19 (AI-PPC, Enterprise)",
          "url": "https://m19.com"
        },
        {
          "label": "Pacvue (Enterprise-PPC + DSP)",
          "url": "https://www.pacvue.com"
        },
        {
          "label": "Trellis (AI-PPC + Pricing)",
          "url": "https://gotrellis.com"
        },
        {
          "label": "Quartile (AI-PPC)",
          "url": "https://www.quartile.com"
        },
        {
          "label": "Jungle Scout",
          "url": "https://www.junglescout.com"
        },
        {
          "label": "Sellerboard (Profit-Tracking)",
          "url": "https://sellerboard.com"
        }
      ],
      "warning": "PPC ohne CR-Optimierung (siehe Listing-Step) verbrennt Geld. Erst Listing > 12 % CR machen, DANN PPC skalieren, sonst Skalierung von negativem Profit.",
      "extendedNotes": [
        "Launch-Realität: erste 30 Tage SUBVENTIONIEREN den Launch, typisch 50-70 % der Marge wird in PPC + Vine + Promotion gepumpt für BSR-Aufstieg.",
        "BSR-Rank-Math: Top-1.000 BSR braucht 5-15 Sales/Tag (kategorienabhängig). Top-100 BSR: 30-100 Sales/Tag.",
        "ACoS vs. TACoS: ACoS = Werbung / Werbe-Sales. TACoS = Werbung / Total-Sales. TACoS sinkt mit organischem Anteil, KPI für Skalierung.",
        "Bid-Strategie 'Dynamic Bids, Down Only' im Launch (Amazon senkt Gebot wenn Conversion unwahrscheinlich) → 'Dynamic Bids, Up & Down' nach 30 Tagen (mehr Skalierung).",
        "Tools-Vergleich: Helium10 Adtomic ($249/Mon, All-in-One-Plattform-User), Perpetua (Mid-Enterprise), Ad Badger (Mid-Market, regelbasiert), Sponsored Profit (DACH-Tool mit DE-Marketplace-Fokus), M19 (AI-fokussiert, premium), Pacvue (Enterprise + DSP-Integration), Trellis (AI-PPC + Dynamic-Pricing-Combo), Quartile (AI-PPC für Mid-Market). Sellerboard (19 €/Mon) parallel als Profit-Tracker.",
        "Kritischer KPI: 'Profit per Click', nicht ACoS allein. ACoS 80 % bei VK 50 € + 30 € Marge = 26 € Profit/Click. ACoS 20 % bei VK 15 € + 5 € Marge = 4 € Profit/Click. ACoS-Ziel hängt vom AOV ab."
      ],
      "description": "Strategie nach Tagen: 0-7 = Indexierung, 8-30 = Aggressive Ausgabe für BSR + Reviews, 31-60 = ACoS-Optimierung, 61-90 = Skalierung profitabler Keywords. Ziel: TACoS (Total ACoS) < 15 % nach 90 Tagen."
    },
    "launch-strategy": {
      "checklist": [
        "**Pre-Launch (4-8 Wochen vor Listing-Live)**: Email-Liste über Brand-Website / Insert-Cards / Social-Media aufbauen. Ziel: 500-2.000 warme Leads für Day-1-Push",
        "**Pre-Launch-Audience-Build**: ManyChat-Bot auf Insta/Facebook für DM-basiertes Lead-Capture, Beehiiv/ConvertKit für Email-Liste, Brand-Discord/Telegram-Channel",
        "**Day-1-Launch-Push**: Email-Blast an Warm-Leads + Off-Amazon-Traffic via Amazon-Attribution-Links (10 % Brand-Referral-Bonus + BSR-Boost)",
        "**Honeymoon-Period (Tag 0-30)**: Amazon boosted neue Listings organisch, aggressive PPC + Vine + Promotions in dieser Phase = 3-6 Monate Vorsprung",
        "**Coupon-Stack (kontinuierlich)**: 5 % / 7 % / 10 % parallel auf verschiedenen ASINs, Click-Rate-Boost durch grünes Coupon-Badge im Listing (selbst ohne Conversion-Coupon-Use)",
        "**Lightning Deal** (150 $ Gebühr, 4-12h Promotion): qualifiziert sich nach 5+ Reviews + 3,5 Sterne. Sweet-Spot Tag 30-60 für BSR-Push-Phase 2",
        "**7-Day Deal** (500 $ Gebühr, 7 Tage): Premium-Promotion-Slot. Lohnt bei Q4 / Prime Day / Black Friday + bei geplanter Launch-Skalierung",
        "**Prime Exclusive Discount**: Mindest 10 % Rabatt für Prime-Member, Standard-Conversion-Boost ohne Gebühr (nur Marge-Verlust)",
        "**Subscribe & Save aktivieren** (für Verbrauchsgüter): 5-15 % Discount für Auto-Reorder. Repeat-Customer-Rate steigt 30-50 %, LTV explodiert",
        "**Brand-Posts** (kostenlos via Brand Registry): Lifestyle-Posts mit eigenen Produkt-Tags, organische Reach in Amazon-Brand-Feed",
        "**Brand-Story** auf Listing (kostenlos via Brand Registry): persönliche Founder-Story + Werte → Conversion +5-10 % bei mid-AOV-Produkten",
        "**Bundle-Strategie**: Multipack-Variante als zusätzliche ASIN, höherer AOV + besserer Margen-Hebel + weniger PPC-Konkurrenz",
        "**Q4-Launch-Strategy** (Sept-Nov-Launches profitieren von Holiday-Volumen): Inventar 2-3x normal stocken, Coupon-Aggression bei Black Friday/Cyber Monday",
        "**Launch-Konkurrenz-Angriff**: Sponsored Display auf Top-3-Konkurrent-ASINs (Targeting-Strategie), Buy-Box-Konkurrenz direkt in deren Listing"
      ],
      "externalLinks": [
        {
          "label": "Amazon Promotions (Seller Central)",
          "url": "https://sellercentral.amazon.de/promotions"
        },
        {
          "label": "Lightning Deals + 7-Day Deals",
          "url": "https://sellercentral.amazon.de/deals/dealsdashboard"
        },
        {
          "label": "Subscribe & Save Programm",
          "url": "https://sellercentral.amazon.de/help/hub/reference/external/A28C8O25HCBTHK"
        },
        {
          "label": "Brand-Posts (kostenlos für Brand-Registered)",
          "url": "https://posts.amazon.com"
        },
        {
          "label": "Coupons-Dashboard",
          "url": "https://sellercentral.amazon.de/coupons"
        },
        {
          "label": "ManyChat (Pre-Launch-Audience-Build)",
          "url": "https://manychat.com"
        }
      ],
      "warning": "Honeymoon-Period verpasst = 6-12 Monate länger PPC-Geld verbrennen für gleiche BSR-Position. Pre-Launch + Day-1-Push + Promotion-Stack sind nicht 'nice-to-have' sondern Skalierungs-Pflicht.",
      "extendedNotes": [
        "**Honeymoon-Math**: Amazon gibt neuen ASINs typisch 30 Tage extra organisches Ranking-Boost. 50 Sales in den ersten 30 Tagen = BSR Top 5.000 (Mittelklasse-Kategorie), Top 1.000 mit aggressivem Push. Diese Position hält oft 6-12 Monate ohne nochmal so viel PPC zu brauchen.",
        "**Pre-Launch-ROI**: 500 warme Email-Leads × 30 % Day-1-Conversion = 150 Sales am Launch-Day = sofort Top-1.000-BSR. Spart 2.000-5.000 € PPC-Budget.",
        "**Subscribe & Save Sweet-Spot**: Verbrauchsgüter mit 30-90-Tage-Verbrauch (Supplements, Hygiene, Kaffee, Pet-Food). Bei Lifestyle-Produkten wenig sinnvoll.",
        "**Coupon-Strategie-Erkenntnis 2026**: 5 %-Coupon hat fast gleichen Click-Boost wie 15 %, aber bessere Marge. Coupon ist Visual-Cue, nicht primär Discount-Mechanism.",
        "**Brand-Referral-Bonus**: 10 % Bonus auf Sales aus Off-Amazon-Traffic via Amazon Attribution. Beantragen sobald Brand-Registry aktiv. Direkter Cashflow-Hebel bei TikTok/Insta-Ads.",
        "**Vine-Timing**: Tag 0 nach Inventory-Eingang Vine-Anmeldung. 30 Tage später kommen Reviews. Perfekt timing für Honeymoon-Phase 2."
      ],
      "description": "Amazon gibt neuen Listings einen 'Honeymoon-Period'-Boost in den ersten 30 Tagen, wer das richtig nutzt, etabliert BSR-Position für 6-12 Monate. Promotion-Stack (Coupons, Deals, Subscribe & Save) maximiert Velocity in dieser Phase."
    },
    "vine-reviews": {
      "checklist": [
        "Vine-Voraussetzung: Brand Registry + min. 30 Stk Inventory + 0 vorhandene Reviews",
        "Erstmal 10 Vine-Einheiten anbieten, wenn Bewertung > 4,3 Sterne, später 20-30 nachlegen",
        "Vine-Anmeldung: Seller Central → Brand Registry → Vine Voice Program",
        "Amazon Email-Flow aktivieren (Request a Review), manuell pro Bestellung ODER automatisch via Tool",
        "FeedbackWhiz/Aura: automatischer Email nach Lieferung + Erinnerungs-Email nach 7 Tagen",
        "Email-Inhalt: NUR neutral fragen ('Wie ist deine Erfahrung?'), KEINE Anreize ('5-Sterne für Geschenk' = Account-Sperrung)",
        "Bei negativem Review: Customer-Service-Outreach (Lösung anbieten) → oft Update zu 5-Sterne",
        "Review-Velocity: Ziel 5-10 organische Reviews/Mon nach Vine-Phase"
      ],
      "externalLinks": [
        {
          "label": "Amazon Vine (Brand Registry)",
          "url": "https://brandservices.amazon.de"
        },
        {
          "label": "FeedbackWhiz (Email-Flows)",
          "url": "https://www.feedbackwhiz.com"
        },
        {
          "label": "Aura (Email-Automation)",
          "url": "https://www.goaura.com"
        },
        {
          "label": "FeedbackFive (Feedback-Solicitation)",
          "url": "https://www.feedbackfive.com"
        },
        {
          "label": "ManageByStats (All-in-One inkl. Email)",
          "url": "https://managebystats.com"
        },
        {
          "label": "eDesk (Multi-Channel-Customer-Support)",
          "url": "https://www.edesk.com"
        },
        {
          "label": "Replyco (Marketplace-CS-Helpdesk)",
          "url": "https://www.replyco.com"
        },
        {
          "label": "ZonGuru (Email + Reviews-Suite)",
          "url": "https://www.zonguru.com"
        }
      ],
      "warning": "Amazon-Reviewing-Policy ist STRENG. Auch unschuldige 'request feedback' Tools können bei Verstoß Account sperren. Lieber langsamer + sauber wachsen als schnell + risikoreich.",
      "extendedNotes": [
        "Vine-Reviewer dürfen alles bewerten, auch negativ. Ihre Reviews sind 'verified' + sehr glaubwürdig (oft mit Foto/Video).",
        "Statistik: Vine-Reviews durchschnittlich 0,3-0,5 Sterne unter normalen organischen Reviews (kritischere Reviewer). Plane das ein.",
        "Praxis-Alternative: 'Inserts' in Verpackung mit QR-Code zu Brand-Email-List + nach Email-Sammlung zu Review-Anfrage. Rechtlich sauber wenn KEINE Bewertung im Tausch versprochen wird.",
        "Verbotene Praktiken (Suspension-Risiko): Bezahlte Reviews, Family/Friends-Reviews, Buy-Off-Service, Anreize für 5-Sterne, Fake-Reviewers.",
        "Pro-Tipp: bei 30+ Reviews + 4,2+ Sterne kann man PPC-Skalierung starten ohne Geld zu verbrennen. Davor: Vine + organische Reviews aufbauen.",
        "**Vine-Alternativen, TOS-Warnung**: Vipon, Get Reviewed, Tomoson, Snagshout bieten 'Discount-in-Exchange-für-Review'. Amazon-TOS-Risiko: jegliche Verknüpfung Discount↔Review = Suspension. Nur nutzen wenn Discount KEINE Review-Bedingung hat (rein Audience-Building).",
        "**Customer-Service-Stack**: ManageByStats (All-in-One, 30-200 €/Mon), eDesk (Multi-Channel, 60-300 €/Mon), Replyco (Marketplace-fokussiert, 30-200 €/Mon), ZonGuru (Amazon-only Suite). Reduziert Customer-Response-Time → Account-Health-KPI.",
        "**Insert-Cards-Strategie** (TOS-konform): Mini-Karte in Verpackung mit QR-Code → Brand-Email-Liste. KEINE 'Bewerten gegen Geschenk'-Klausel, NUR 'Sign-up für Updates / Garantie-Verlängerung'. Email-Liste später für Reviews fragen (neutral, ohne Anreiz).",
        "**Brand-Insert-Idee**: Setup-Manual + FAQ-Karte + 'Reach out before bad review' Direkt-Kontakt-Email. Reduziert negative Reviews um 30-50 %, da Customers erst Support kontaktieren statt 1-Sterne-Review zu hinterlassen."
      ],
      "description": "Amazon Vine: bis zu 30 Produkte gratis an Vine-Reviewer (echte Käufer mit hoher Review-Qualität). 200 € Gebühr/Produkt. Pflicht für gute Conversion (4+ Sterne, 30+ Reviews vor Launch-PPC-Skalierung)."
    },
    "amazon-power-tooling": {
      "checklist": [
        "Keepa Pro (19 €/Mon): API-Zugriff für Helium10/JS-Integration + Tracking + Drop-Alerts. Foundation-Tool für ernsthafte Skalierung",
        "Reimbursement-Tools (GETIDA / Refully / Helium10 Refund Genie): Amazon schuldet dir typisch Geld für: verlorenen Inventar (Lost), beschädigt im Lager (Damaged), Customer-Returns nicht zurückgegeben (Customer Returns Not Refunded), FBA-Fee-Überberechnung. 1-3 % vom Revenue typisch wiedererhältlich, meist 25 % Provision auf Recovery",
        "Inventory-Forecasting (SoStocked, Restock.Pro, Helium10 IM, InventoryLab): vermeidet Stockouts (= BSR-Crash + organischer Rank-Verlust 2-3 Monate Recovery) + Über-Lagerung (= Long-Term-Storage-Fees ab 365 Tage). Pflicht ab 5+ aktiven SKUs",
        "FBA-Tax-Automation (hellotax / Taxdoo / Avalara): bei Pan-EU-FBA Pflicht, automatisierte USt-Registrierung in 7 EU-Ländern + Quartals-Meldungen + Intrastat. Eigene Verwaltung praktisch unmöglich, Steuerberater wäre 500-2k €/Mon",
        "Brand Analytics nativ (Seller Central, kostenlos für Brand-Registered): Search-Query-Performance, Demographics, Repeat-Buy-Behavior, Top-Search-Terms, wertvollste Daten gratis, oft komplett ignoriert",
        "Search-Query-Performance-Report konkret: zeigt für DEINE Marke welche Suchbegriffe Klicks bringen + Conversion-Rate vs. Wettbewerb, direkter PPC-Bid-Optimierungs-Hebel",
        "Amazon DSP (Display-Werbung): Cross-Marketplace-Targeting, Off-Amazon-Reach (CTV, Audio, Display-Network), Audience-Buying. Skalierungs-Hebel jenseits Sponsored Products. Mindest-Budget meist 5k €/Mon, lohnt ab ~50k €/Mon Revenue",
        "Storefront / Brand-Store (kostenlos via Brand Registry): Mini-Website auf Amazon mit eigener URL, Branded-Traffic-Destination, Cross-Selling, Story-Telling, Multi-Page-Hierarchie",
        "Amazon Attribution: Off-Amazon-Traffic (Meta-Ads, Google-Ads, Influencer) zu Amazon tracken → BSR-Boost durch externen Traffic + Brand-Referral-Bonus 10 %",
        "Pickfu für Bilder-A/B-Test vor Listing-Updates (50 Tester, 50 $), saving 1.000 € PPC bei schlechtem Hauptbild",
        "DataDive als Premium-Helium10-Alternative für Reverse-ASIN-Forschung + Niche-Hunting + Profitabilitäts-Forecasting"
      ],
      "externalLinks": [
        {
          "label": "Keepa Pro (API + Tracking)",
          "url": "https://keepa.com"
        },
        {
          "label": "GETIDA (FBA-Reimbursement, Erfolgs-basiert)",
          "url": "https://getida.com"
        },
        {
          "label": "Refully (FBA-Reimbursement)",
          "url": "https://refully.ai"
        },
        {
          "label": "Helium10 Refund Genie",
          "url": "https://www.helium10.com/refund-genie/"
        },
        {
          "label": "SoStocked (Inventory-Forecasting)",
          "url": "https://sostocked.com"
        },
        {
          "label": "Restock.Pro (FBA-Restock-AI)",
          "url": "https://www.restockpro.com"
        },
        {
          "label": "Forecastly (Inventory-Forecasting Alt)",
          "url": "https://forecast.ly"
        },
        {
          "label": "Inventory Planner (Multi-Channel-Forecasting)",
          "url": "https://www.inventory-planner.com"
        },
        {
          "label": "InventoryLab",
          "url": "https://www.inventorylab.com"
        },
        {
          "label": "Shopkeeper (Profit-Tracker DACH-tauglich)",
          "url": "https://shopkeeper.com"
        },
        {
          "label": "ManageByStats (All-in-One Suite)",
          "url": "https://managebystats.com"
        },
        {
          "label": "hellotax (FBA-USt EU)",
          "url": "https://www.hellotax.com"
        },
        {
          "label": "Taxdoo (FBA-Tax-Automation)",
          "url": "https://taxdoo.com"
        },
        {
          "label": "Avalara",
          "url": "https://www.avalara.com"
        },
        {
          "label": "Brand Analytics (nativ, kostenlos)",
          "url": "https://sellercentral.amazon.de"
        },
        {
          "label": "Amazon DSP",
          "url": "https://advertising.amazon.de/products/amazon-dsp"
        },
        {
          "label": "Amazon Attribution (Off-Amazon-Tracking)",
          "url": "https://advertising.amazon.de/products/amazon-attribution"
        },
        {
          "label": "Pickfu (Bilder-A/B-Test)",
          "url": "https://www.pickfu.com"
        },
        {
          "label": "DataDive (Reverse-ASIN-Premium)",
          "url": "https://datadive.tools"
        }
      ],
      "warning": "Reimbursement-Recovery + Tax-Automation + Inventory-Forecasting werden oft erst nach 12-24 Monaten implementiert, verbrennt 5-stellige Beträge. Setup VOR Skalierung.",
      "extendedNotes": [
        "**ROI-Realität Reimbursement**: Brand mit 500k €/Jahr Amazon-Revenue bekommt typisch 5-15k €/Jahr via GETIDA wieder, Setup einmalig (1-2h), danach automatisiert.",
        "**Stockout-Killer**: 14 Tage out-of-stock → BSR fällt 5-10x, organischer Rank-Verlust = 2-3 Monate Recovery. Inventory-Forecasting verhindert das, Cost 99-499 $/Mon vs. 5-stelliger Sales-Verlust.",
        "**Pan-EU-FBA-Tax-Fallen**: Lokale USt-Registrierung in 7 EU-Ländern + Intrastat-Meldungen. hellotax/Taxdoo automatisieren Steuerberater-Aufgaben gegen 79-279 €/Mon, Steuerberater wäre 500-2k €/Mon plus oft fehlerhaft bei FBA-Spezifika.",
        "**Brand Analytics Search-Query-Performance**: zeigt für Marken-Owner welche Suchbegriffe Klicks bringen + Conversion-Rate vs. Wettbewerb, direkter PPC-Optimierungs-Hebel, kostenlos. 80 % der Brand-Owner ignorieren das.",
        "**Amazon DSP-Schwelle**: lohnt erst ab ~50k €/Mon Revenue. Mindest-Budget 5k €/Mon. Self-Service oder Managed-Service via Agency (Perpetua, Ad Badger, Sponsored Profit).",
        "**Brand-Referral-Bonus**: 10 % Bonus auf Sales die durch Amazon Attribution-Links generiert werden (von Off-Amazon-Traffic). Direkt in Brand-Registry beantragen."
      ],
      "description": "Über die Launch-Tools hinaus: Stack der oft 5-15k €/Jahr Revenue rettet oder schützt. Reimbursement-Recovery (1-3 % vom Revenue zurück), Inventory-Forecasting (Stockout-Schutz), FBA-Tax-Automation, native Brand Analytics, Amazon DSP für Skalierung jenseits Sponsored Products."
    },
    "multi-channel-external": {
      "checklist": [
        "**Multi-Channel-Listing-Stack**: Channable (Mid-Market-Standard, 39-1.000 €/Mon), Lengow (Enterprise, 600+ €/Mon), Sellercloud (US-Standard), Plytix (PIM + Channel-Combo), GoDataFeed (US-fokussiert)",
        "**Multi-Channel-Strategie für Brand-Owner**: gleicher Listing auf eigenem Shop (Shopify) + Amazon + eBay + Kaufland + idealo via Feed-Tool. Spreitet Risiko + maximiert Reichweite",
        "**Pan-EU-FBA-Multi-Marketplace**: gleicher Listing in DE/UK/FR/IT/ES für 5x Reach. Helium10 Magnet pro Marketplace für Keyword-Recherche (jedes Land hat andere Top-Keywords)",
        "**Amazon Attribution Setup**: Tracking-Links für Meta-Ads, Google-Ads, TikTok, Influencer → zeigt welche Off-Amazon-Channels echten Amazon-Sales generieren",
        "**Brand-Referral-Bonus aktivieren**: 10 % Bonus auf Sales die über Attribution-Links generiert werden, direkter Cashflow-Hebel bei externer Werbung. Beantragen via Brand Registry",
        "**TikTok/Insta-zu-Amazon-Strategie**: organisches Content + ManyChat-Bot für DM-basierte Amazon-Link-Verteilung. Linktree/Stan.store als Bio-Link-Hub mit Tracking",
        "**Influencer-Marketing zu Amazon**: SourceKnowledge / Aspire / Tribe für Influencer-Discovery, Amazon Attribution für Tracking. Top-Skalierungs-Hebel ab 100k+ Revenue",
        "**TikTok-Shop parallel**: ab 2024 in DE verfügbar, eigener Channel mit gleichem Listing-Asset. Geringe Inkrementalität von Amazon, aber zusätzlicher Sales-Channel",
        "**Returns-Reduction durch Insert-Cards**: Setup-Manual mit Foto-Anleitung in jeder Verpackung, reduziert Returns 20-40 % bei Tech/Setup-intensive Produkten",
        "**FAQ-Karte 'Häufige Probleme'**: 5-10 häufigste Customer-Fragen mit Lösung in Verpackung. Reduziert sowohl Returns als auch negative Reviews",
        "**'Reach Out Before Bad Review'-Karte**: direkter Founder-Email mit Versprechen 'Wir lösen es in 24h'. Reduziert 1-Sterne-Reviews 30-50 %",
        "**Quality-Cards / Origin-Story**: Zertifikate (Bio, Fair-Trade, Made-in-X) + Brand-Story-Postcard → erhöht Brand-Loyalty + Repeat-Purchase",
        "**Returns-Pattern-Analyse**: monatlich Return-Reasons im Seller Central prüfen → Top-3 Reasons als Listing-Update + Insert-Card-Update"
      ],
      "externalLinks": [
        {
          "label": "Channable (Multi-Channel-Feeds)",
          "url": "https://www.channable.com"
        },
        {
          "label": "Lengow (Enterprise-Multi-Channel)",
          "url": "https://www.lengow.com"
        },
        {
          "label": "Sellercloud",
          "url": "https://www.sellercloud.com"
        },
        {
          "label": "Plytix (PIM + Channel-Sync)",
          "url": "https://www.plytix.com"
        },
        {
          "label": "GoDataFeed",
          "url": "https://www.godatafeed.com"
        },
        {
          "label": "Amazon Attribution (Off-Amazon-Tracking)",
          "url": "https://advertising.amazon.de/products/amazon-attribution"
        },
        {
          "label": "Brand-Referral-Bonus (10 % auf Off-Amazon-Sales)",
          "url": "https://brandservices.amazon.de/brandreferral"
        },
        {
          "label": "ManyChat (Insta/FB DM-zu-Amazon)",
          "url": "https://manychat.com"
        },
        {
          "label": "Linktree (Bio-Link mit Amazon-Tracking)",
          "url": "https://linktr.ee"
        },
        {
          "label": "Stan.store (Creator-Storefront-zu-Amazon)",
          "url": "https://stan.store"
        },
        {
          "label": "Sourcegraph (Influencer-zu-Amazon)",
          "url": "https://www.sourceknowledge.com"
        }
      ],
      "warning": "Brand-Referral-Bonus ist 10 % gratis Geld das 80 % der Brand-Owner ignorieren. Multi-Channel ohne Feed-Tool führt zu Bestandsdiskrepanzen + Listing-Inkonsistenz. Returns-Reduction kein Optional sondern direkter Marge-Hebel.",
      "extendedNotes": [
        "**Multi-Channel-ROI**: gleiches Inventar auf 5 Channels = 30-100 % Revenue-Boost ohne Inventory-Verdopplung. Channable-Cost amortisiert sich ab 30k €/Mon Multi-Channel-Revenue.",
        "**Brand-Referral-Bonus konkret**: bei 50k €/Mon Off-Amazon-Sales (via Meta-Ads) zu Amazon-Listing = 5k € pure Bonus-Auszahlung quartalsweise. Niemand sollte das ignorieren.",
        "**TikTok-Influencer-zu-Amazon**: 2026-Sweet-Spot, Micro-Influencer (10-100k Follower) mit UGC-Content + Amazon-Attribution-Link. CPA oft 30-50 % unter Meta-Ads in DACH.",
        "**Returns-Math**: 1 % Returns-Reduktion bei 500k €/Mon Revenue = 5k € + niedrigere Account-Health-Risiko. Insert-Cards (50 ct/Stk) amortisieren sich nach 1-2 Monaten.",
        "**TikTok-Shop-vs-Amazon**: TikTok-Shop hat geringere Marge (10-23 % Plattform-Fee + Versand-Subvention) aber unique Audience. NICHT Amazon-Ersatz, sondern Inkrementell."
      ],
      "description": "Brand-Skalierung jenseits Amazon: Multi-Channel-Listing-Tools (eigener Shop + eBay + Kaufland parallel), External-Traffic von Social-Media zu Amazon (mit Brand-Referral-Bonus 10 %), Returns-Reduction durch Insert-Cards + Setup-Manuals."
    },
    "account-health": {
      "checklist": [
        "Wöchentlich: Account Health Dashboard prüfen (Notifications + Performance Metrics)",
        "Bei A-to-Z-Claim: SOFORT mit Kunde Kontakt (Refund/Replace), Claim selbst beilegen, bevor Amazon entscheidet",
        "Customer-Messages binnen 24h beantworten (Amazon-KPI: Response Time)",
        "Negative Reviews unter 2 Sterne: höflicher Customer-Outreach + Lösung anbieten + Update-Bitte",
        "Bei Listing-Suspension (Policy-Violation): Plan of Action (POA) schreiben, Ursache + Fix + Prevention, 500-2.000 Wörter, faktenbasiert",
        "Bei Account-Suspension: 17-Tage-Frist beachten, ggf. Anwalt mit Amazon-Erfahrung (Riggio Legal, EcommerceAttorney) konsultieren",
        "POA-Struktur: 'Root Cause Analysis' + 'Immediate Corrective Actions' + 'Long-Term Preventive Measures'",
        "Backup-Plan: Stock auf Amazon EU-Marketplaces verteilen (UK, FR, IT, ES), single-account-suspension stoppt nicht alle",
        "Customer-Service-Excellence-Setup: SLA für Antwort-Zeiten, Eskalations-Plan, Refund-Threshold (z.B. < 5 € automatisch refunden)",
        "Insurance prüfen: Amazon Pro Account ab Q4-2024 verlangt Produkthaftpflicht-Versicherung ab 10.000 $/Mon Sales (z.B. Hiscox, ProSight ab 30 €/Mon)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Account Health Dashboard",
          "url": "https://sellercentral.amazon.de/performance/dashboard"
        },
        {
          "label": "Amazon Performance-Notifications",
          "url": "https://sellercentral.amazon.de/gp/customer-experience/perf-notifications.html"
        },
        {
          "label": "Sellerboard (Health-Monitoring)",
          "url": "https://sellerboard.com"
        },
        {
          "label": "Hiscox (Produkthaftpflicht)",
          "url": "https://www.hiscox.de"
        },
        {
          "label": "ProSight Specialty (Amazon-konform)",
          "url": "https://www.prosightspecialty.com"
        },
        {
          "label": "Insureon (Online-Insurance-Marketplace)",
          "url": "https://www.insureon.com"
        },
        {
          "label": "baseline-insurance (DACH Online-Händler)",
          "url": "https://baseline.insure"
        },
        {
          "label": "Riggio Legal (Amazon Suspension Defense)",
          "url": "https://riggiolegal.com"
        },
        {
          "label": "Ecommerce Attorney",
          "url": "https://ecommerceattorneys.com"
        },
        {
          "label": "Red Points (Brand-Protection)",
          "url": "https://www.redpoints.com"
        },
        {
          "label": "BrandShield (Counterfeit-Detection)",
          "url": "https://www.brandshield.com"
        },
        {
          "label": "TrademarkVault (Markenüberwachung)",
          "url": "https://trademarkvault.com"
        },
        {
          "label": "Tracer (Brand-Protection-AI)",
          "url": "https://www.tracer.ai"
        }
      ],
      "warning": "Account-Suspension = 100 % Sales-Stop + Inventory-Lock-In bei Amazon (Lager-Fees laufen weiter). Average Recovery: 30-90 Tage. Insurance ist gegen Worst-Case essenziell.",
      "extendedNotes": [
        "Häufigste Suspension-Gründe 2026: Inauthentic Complaints (Fake-Produkt-Vorwurf), IP-Complaints (Marken-/Patentstreit), Safety Complaints (Produkt gefährlich), Counterfeit (Marken-Plagiat).",
        "Inauthentic-Suspension: Lieferketten-Doku JETZT vorbereiten (Original-Rechnungen vom Hersteller mit Marken-Autorisierung). Bei Suspension ohne Doku: ~30-Tage-Recovery, mit Doku: ~5-Tage.",
        "POA-Quality: AI-generiert oder Template = automatische Ablehnung. Echte Root-Cause-Analyse + spezifische Maßnahmen = 70 % Erfolgsrate beim ersten Versuch.",
        "Pro-Tipp: ZSR (Brand Registry) Tickets haben höhere Priorität als normale Seller-Tickets. Bei dringenden Issues: über Brand Registry-Support gehen.",
        "Versicherungs-Pflicht ab $10k/Mon: gilt seit 2021, oft übersehen. Hiscox/ProSight/Insureon bieten Amazon-konforme Policen ab 30 €/Mon.",
        "Eskalations-Weg: bei festgefahrenen Cases 'jeff@amazon.com' (Bezos-Email), landet bei Executive Customer Relations, oft schnellere Lösung. Aber sparsam einsetzen.",
        "**Insurance-Stack-Vergleich 2026**: Hiscox (DACH-Standard, 30-100 €/Mon), ProSight Specialty (US-zentriert, Amazon-konform), Insureon (Marketplace mit US-Quotes), baseline-insurance (DACH Online-Händler-Spezialist). Mindest-Deckung 1M $ Produkthaftpflicht (Amazon-Pflicht ab 10k $/Mon Sales).",
        "**Brand-Protection-Stack** (für Brand-Owner mit Plagiats-Risiko): Red Points (Enterprise, 500-3k €/Mon, automatisierte Takedowns), BrandShield (Mid-Market), TrademarkVault (DPMA/EUIPO-Monitoring), Tracer (AI-basierte Counterfeit-Detection). ROI: Brand mit 1M+ Revenue verliert typisch 5-15 % an Plagiate ohne Brand-Protection.",
        "**Anwalts-Pool für Suspension-Defense**: Riggio Legal (US-Top-Tier, 500-2k $ pro POA), Ecommerce Attorneys (DACH-Spezialist), Suspension-Hero, Thompson-Burton. Bei komplexer Suspension lohnt 1-3k € Anwalt vs. 30-90 Tage Sales-Loss.",
        "**Project Zero Programm** (Amazon Brand-Registry): Self-Service-Tool zum sofortigen Listing-Removal von Plagiaten. Nur für brand-registered + Trust-Track-Record. Beantragen sobald Brand-Registry 6+ Monate aktiv.",
        "**Transparency Programm** (Amazon): Code-basierte Authentizitäts-Verifikation pro Einheit. Setup-Aufwand hoch (Code-Sticker auf jeder Einheit), aber Anti-Counterfeit-Goldstandard. Lohnt ab 1M+ Revenue."
      ],
      "description": "Amazon-Account-Performance hat 5 Kern-Metriken: Order Defect Rate (ODR < 1 %), Cancellation Rate (< 2,5 %), Late Shipment Rate (< 4 %), Pre-Fulfillment Cancel Rate (< 2,5 %), Customer Response Time (< 24h). Verstoß = Suspension."
    }
  },
  "kaufland-launch": {
    "voraussetzungen": {
      "checklist": [
        "Eingetragene juristische Person (UG, GmbH, AG, KG, OHG) ODER eingetragener Kaufmann (e.K.)",
        "Aktive USt-ID + Steuernummer",
        "Geschäftskonto (kein Privatkonto)",
        "EU-Sitz (Drittländer wie UK/USA → komplexere Anmeldung)",
        "Mindestens 5 Produkte (Kaufland akzeptiert sehr kleine Sortimente nicht zuverlässig)"
      ],
      "warning": "Wenn du nur Einzelunternehmer bist → erst e.K.-Eintragung im HR (~250 € Notar) ODER Switch zu UG/GmbH."
    },
    "konditionen": {
      "extendedNotes": [
        "Provisions-Tabelle 2026 (Auszug): Mode/Schuhe/Taschen 11-14 % · Beauty/Kosmetik 11 % · Schmuck/Uhren 11 % · Möbel 9-11 % · Kinderbedarf/Spielzeug 9-11 % · Sport 8-10 % · Lebensmittel 7-8 % · Elektronik 6-8 % · Computer/Laptops 6 % · Bücher/Medien 8 %",
        "Auszahlungs-Rhythmus: wöchentlich (Mittwochs) für angekommene Lieferungen + Retoure-Frist abgelaufen (14 Tage). Cashflow-Lag: ~3-4 Wochen vom Verkauf bis Auszahlung.",
        "Bestseller-Boost: Kaufland pusht aktiv Newcomer in den ersten 90 Tagen, gute Chance auf Top-Sichtbarkeit.",
        "Im Vergleich zu Amazon: kleinere Konkurrenz (Kaufland ~60M Listings vs. Amazon DE ~500M), aber auch kleineres Volumen (3-5M MAU vs. 50M+ Amazon DE).",
        "Vorteile vs. Amazon: niedrigere Provision (6-14 % vs. 15 %), kein FBA-Zwang, faires Buy-Box-System (siehe nächster Step), kein 'Inauthentic'-Schreckgespenst.",
        "Nachteile vs. Amazon: kein Prime-Programm, geringere Conversion-Rate (~3-5 % vs. 12-15 % bei Amazon), kleineres Trust-Branding bei Endkunden.",
        "Mehrwert für DACH-Brands: Kaufland Global Marketplace deckt seit 2023 auch CZ/SK/PL ab, eine Anmeldung, mehrere Märkte (siehe expansion-Step)."
      ]
    },
    "registrierung": {
      "checklist": [
        "HR-Auszug (< 3 Monate)",
        "USt-ID + Steuernummer",
        "Personalausweis / Pass des Geschäftsführers",
        "Bankverbindung der Firma (IBAN + BIC)",
        "Geschäftsanschrift",
        "Liste der Produktkategorien",
        "Geschätzter Monatsumsatz",
        "AGB der Firma (für Kaufland-Verkauf)",
        "Widerrufsbelehrung für B2C",
        "Datenschutzerklärung"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Seller Anmeldung",
          "url": "https://verkaeufer.kaufland.de/registrierung.html"
        },
        {
          "label": "Kaufland Seller Center",
          "url": "https://sellerportal.kaufland.de"
        }
      ]
    },
    "produktdaten": {
      "checklist": [
        "EAN/GTIN für jedes Produkt (GS1 Germany, ~250 € für 10 Codes/Jahr)",
        "Produkttitel: 80-150 Zeichen, Marke + Produktname + Hauptmerkmal (z.B. 'Marke X Yogamatte 6mm rutschfest 183cm')",
        "Beschreibung: 200-500 Wörter, max. 5 HTML-Tags (h2, p, ul, li, strong), kein div/script/iframe",
        "Hauptbild: 1500 × 1500 px, weißer Hintergrund #FFFFFF, Produkt füllt 80% des Frames",
        "4 weitere Bilder: Lifestyle, Detail, Verpackung, Größenvergleich",
        "Bilder-URL ODER Direkt-Upload (max. 8 MB pro Bild, JPG/PNG)",
        "Verkaufspreis BRUTTO (inkl. USt)",
        "UVP (für %-Rabatt-Anzeige im Listing)",
        "Lagerbestand pro SKU + Lager-Standort",
        "Versandgruppe (DHL Standard, DHL Sperrgut, Paketdienst-Express, etc.)",
        "Lieferzeit in Werktagen (z.B. '1-3 Werktage')",
        "Hersteller-Angaben: Name + Adresse + Kontakt (Pflicht ab GPSR 12-2024)",
        "Kategorie-Zuordnung (Kaufland-Taxonomie 5-stufig, Tool 'Kategorie-Suche' nutzen)",
        "Variantengruppen: Eltern-Produkt + Kinder pro Größe/Farbe, gleiche EAN bei reinen Mengenvarianten erlaubt",
        "Optional: Eigenschaften (Farbe, Größe, Material) für Filter-Indexierung",
        "Optional: SEO-Tags + Schlagwörter für interne Suche"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Produkt-CSV-Vorlage",
          "url": "https://verkaeufer.kaufland.de/produkte/produktdaten.html"
        },
        {
          "label": "Kaufland Kategorien-Suche",
          "url": "https://verkaeufer.kaufland.de/produkte/kategorien.html"
        },
        {
          "label": "Mirakl Connect API-Doku",
          "url": "https://help.mirakl.net"
        },
        {
          "label": "GS1 Germany (EAN-Codes)",
          "url": "https://www.gs1-germany.de"
        }
      ],
      "extendedNotes": [
        "Kaufland-CSV-Format hat 50+ Spalten, händisch ist Zeitverschwendung. Connector-Tools (siehe nächster Step) sparen 80% Aufwand.",
        "Konsolidiertes Listing-Prinzip: Wenn ein anderer Verkäufer dein Produkt schon listet, ANDOCKEN per EAN-Match, du erscheinst auf bestehender Listing-Seite + bietest deinen Preis (siehe Buy-Box-Step).",
        "Bilder-Trick: Kaufland nutzt erste Bild für Such-Thumbnail. Hauptbild MUSS auf reinweißem Hintergrund + Produkt-Crop sein (sonst geringere Sichtbarkeit).",
        "Variantengruppen-Fehler: zu wenig Varianten = jedes Produkt eigene SKU = unübersichtliche Listings. Idealfall: 1 Eltern-Produkt mit 5-15 Kindern."
      ],
      "description": "Kaufland nutzt Mirakl-Marketplace-Engine. Pflicht-Felder: EAN, Titel, Beschreibung, Bilder, Preis, Bestand, Versandgruppe, Kategorie. Upload via CSV / Mirakl-API / Connector (Plenty/Shopware)."
    },
    "mirakl-integration": {
      "checklist": [
        "Connector-Wahl: Plentymarkets (E-Commerce-zentriert), Shopware (Shop-First), JTL (DACH-Klassiker), Tradebyte (Mode/Premium), Channable (Feed-Management)",
        "Im Kaufland Seller Center: 'API-Schlüssel' generieren (Profil → API-Settings → Token erzeugen)",
        "Connector mit API-Schlüssel verbinden (typisch via Plugin-Settings)",
        "Mapping-Tabelle erstellen: eigene Kategorien → Kaufland-Kategorien (1x Setup)",
        "Mapping: eigene Attribute (Farbe, Größe, Material) → Kaufland-Attribute",
        "Test-Sync: 5-10 Produkte als Pilot, manuell prüfen, dann Bulk-Import",
        "Bestand-Sync-Frequenz: 15 min (Standard) bis 1 min (bei hoher Out-of-Stock-Frequenz)",
        "Bestellungs-Pull: alle 5-15 min (Connector zieht neue Bestellungen aus Kaufland)",
        "Tracking-Push: nach Versand-Eintrag im Connector → automatisch zu Kaufland",
        "Rechnung-Push: Connector schickt PDF an Kaufland → Kunde bekommt Rechnung im Account"
      ],
      "externalLinks": [
        {
          "label": "Mirakl Connect",
          "url": "https://connect.mirakl.com"
        },
        {
          "label": "Plentymarkets Kaufland-Anbindung",
          "url": "https://www.plentymarkets.com/"
        },
        {
          "label": "Shopware Kaufland-Plugin",
          "url": "https://store.shopware.com"
        },
        {
          "label": "JTL eazyAuction (Marketplace)",
          "url": "https://www.jtl-software.de/jtl-eazyauction"
        },
        {
          "label": "Tradebyte (Multichannel)",
          "url": "https://www.tradebyte.com"
        },
        {
          "label": "Channable",
          "url": "https://www.channable.com"
        }
      ],
      "warning": "Manueller CSV-Workflow bei > 100 SKUs ist Selbstmord. Connector ist Pflicht-Investition. Plenty/JTL sparen 5-15h Pflege/Woche.",
      "extendedNotes": [
        "Direkter manueller Upload: möglich aber bei > 50 SKUs unrealistisch. Bei < 50 SKUs + niedriger Update-Frequenz: CSV-Upload reicht (gratis).",
        "Plentymarkets vs. Shopware: Plenty wenn Multi-Marketplace (Amazon + Kaufland + eBay + eigener Shop) zentral. Shopware wenn primärer eigener Shop, Marketplaces als Add-On.",
        "JTL eazyAuction ist DE-Standard für viele kleine Händler, günstig + alle Marktplätze (eBay, Amazon, Kaufland, Otto, Hood, Real, Idealo) inkludiert.",
        "Tradebyte ist Premium-Connector für Fashion/Lifestyle-Brands, PIM + Multichannel + EDI in einem, ab ~79 €/Mon.",
        "Channable ist Feed-Management-Tool: ideal für Listing-Optimierung + Multi-Marketplace-Push, weniger für Bestellungs-Sync.",
        "Bestands-Tipp: gleiche Lager-Quelle für Amazon + Kaufland + Shop → automatisches Multi-Channel-Stock-Management. Vermeidet Out-of-Stock-Strafen bei Kaufland."
      ],
      "description": "Kaufland läuft auf Mirakl. Direkter API-Zugang über Mirakl Connect. Connector-Tools (Plentymarkets, Shopware, JTL, Tradebyte, Channable) automatisieren Produkt-Sync, Bestand, Bestellungen, Tracking-Updates, sonst manueller CSV-Upload."
    },
    "buy-box": {
      "checklist": [
        "Konkurrenz auf bestehenden Kaufland-Listings analysieren, Preise + Lieferzeit + Bewertung",
        "Repricer-Tool einrichten: Min-Preis (= Marge ≥ 15%), Max-Preis (= UVP), Strategie (Match Lowest, Beat Lowest, etc.)",
        "Performance-Score über 95% halten (siehe performance-Step), schlägt Preis bei knappem Buy-Box-Race",
        "Lieferzeit auf 1-2 Werktage halten, kürzere Lieferzeit = Buy-Box-Vorteil",
        "Bestand niemals unter 5 Stk fallen lassen, Out-of-Stock = automatischer Buy-Box-Verlust",
        "Bei dünnen Margen: höherer Preis + bessere Lieferzeit beats Lowest-Preis",
        "Eigene Listings (Solo-Verkäufer) = automatische Buy-Box, keine Konkurrenz"
      ],
      "externalLinks": [
        {
          "label": "Repricer.com",
          "url": "https://www.repricer.com"
        },
        {
          "label": "Bqool (EU)",
          "url": "https://www.bqool.com"
        },
        {
          "label": "RepricerExpress",
          "url": "https://www.repricerexpress.com"
        }
      ],
      "extendedNotes": [
        "Buy-Box-Algorithmus ist NICHT öffentlich, aber Kaufland-eigenes Whitepaper bestätigt: Preis nicht alleiniger Faktor (Hervorhebung von Performance + Lieferzeit).",
        "Solo-Verkäufer-Strategie: eigene SKUs ohne Mitbewerb (Bundle, Brand-USPs), keine Buy-Box-Konkurrenz, eigene Marge schützen.",
        "Konsolidierter-Listing-Strategie: andocken auf bestehenden hochfrequenten Listings → Volumen mit niedrigerer Marge, aber höhere Sichtbarkeit.",
        "Repricing-Modi: 'Match Lowest' (gleicher Preis wie günstigster), 'Beat Lowest' (1 Cent unter günstigstem), 'Velocity' (Preis-Optimierung nach Verkaufs-Geschwindigkeit).",
        "Trick: Repricer lässt sich pausieren wenn alle Konkurrenten Out-of-Stock, dann kannst du Preis hochsetzen ohne Buy-Box zu verlieren."
      ],
      "description": "Kaufland-Buy-Box (= Verkäufer mit 'Jetzt kaufen'-Button) wird vergeben nach: Preis (50%), Lieferzeit (20%), Performance-Score (20%), Bestand (10%). Bei mehreren Anbietern auf gleicher Listing-Seite."
    },
    "compliance": {
      "checklist": [
        "LUCID Verpackungsregister (Pflicht ALLE Verkäufer)",
        "Systembeteiligung beim dualen System",
        "WEEE/EAR-Registrierung (Elektronik)",
        "BattDG-Registrierung (Batterien)",
        "CPNP-Notifikation (Kosmetik EU)",
        "Hersteller-Adresse + Kontakt korrekt im Listing"
      ],
      "externalLinks": [
        {
          "label": "LUCID",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "WEEE/EAR",
          "url": "https://www.stiftung-ear.de"
        }
      ],
      "description": "Wie Amazon: LUCID, WEEE, BattDG, CPNP, Kaufland prüft bei Onboarding und kann Account sperren."
    },
    "versand": {
      "checklist": [
        "Versand-Tarif Kaufland-konform (Standard 4,99 €, Express 7,99 €)",
        "DHL Geschäftskunden / Hermes / DPD anbinden",
        "Sendcloud-Integration (Multi-Carrier + automatische Tracking-Updates)",
        "Tracking-Pflicht: Nummer in Seller Center binnen 2 Tagen eintragen",
        "Optional: Kaufland Fulfillment (KFS), Lager + Versand durch Kaufland"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Fulfillment Service",
          "url": "https://verkaeufer.kaufland.de/produkte/kaufland-fulfillment.html"
        },
        {
          "label": "Sendcloud",
          "url": "https://www.sendcloud.de"
        }
      ],
      "description": "Kaufland erwartet Versand binnen 2 Werktagen ab Bestellung. Tracking-Nummer Pflicht. Eigener Versand (DHL via Sendcloud) oder Kaufland Fulfillment (KFS)."
    },
    "rechnung": {
      "checklist": [
        "Rechnung pro Bestellung (Kaufland sendet Daten via API)",
        "Easybill / Lexoffice / sevDesk integrieren",
        "USt-Behandlung: 19 % Standard / 7 % Lebensmittel/Bücher",
        "OSS-Anmeldung wenn EU-Verkäufe geplant",
        "Rechnungsnummer fortlaufend"
      ],
      "externalLinks": [
        {
          "label": "Easybill (Marketplace-Rechnungen)",
          "url": "https://www.easybill.de"
        },
        {
          "label": "→ Anbieter-Vergleich Buchhaltung",
          "url": "/anbieter#buchhaltung"
        }
      ],
      "description": "Pflicht: Rechnung mit Kunden-Adresse + USt-Ausweis + USt-ID. Idealerweise per Buchhaltungs-Tool wie Lexoffice/sevDesk + Easybill für Marketplace-Rechnungen."
    },
    "ppc": {
      "checklist": [
        "Auto-Kampagne starten: 10-15 €/Tag, Amazon-ähnlich entdeckt Kaufland Keywords automatisch",
        "Search-Term-Report nach 7 Tagen analysieren: gut konvertierende Begriffe in Manual-Kampagne übernehmen",
        "Manual-Kampagne: Top-10-Keywords aus Helium10/Sellerboard mit höherem Bid (CPC 0,30-0,80 €)",
        "Sponsored Brands (Logo + 3-Produkte oben in der Suche): 10-20 €/Tag, Brand-Awareness-Push",
        "Negative Keywords pflegen wöchentlich (Klicks ohne Sale aussortieren)",
        "Listing-SEO: Titel mit Top-Keyword vorne, Bullet Points mit Long-Tail-Keywords, Beschreibung mit semantischen Verwandten",
        "Kategorie-Page-Sichtbarkeit: in 'Top-Verkauft'-Filter erscheinen, Verkäufe + Reviews + Performance-Score treiben Ranking",
        "Conversion-Optimierung: A/B-Test Hauptbild (mit Kaufland-Tool oder manuell)"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Sponsored Products",
          "url": "https://werbung.kaufland.de"
        },
        {
          "label": "Kaufland Marketing Cloud",
          "url": "https://werbung.kaufland.de/de/login"
        },
        {
          "label": "Kaufland Seller-Insights (Reports)",
          "url": "https://sellerportal.kaufland.de"
        }
      ],
      "extendedNotes": [
        "Kaufland-PPC-Vorteil vs. Amazon: deutlich niedrigere CPC (0,15-0,50 € vs. 0,80-2,00 € bei Amazon DE) bei vergleichbarer Conversion-Rate (3-6%).",
        "Sweet-Spot-Tagesbudget Launch: 20-40 € verteilt über Auto + Manual + Sponsored Brands.",
        "Skalierungs-Faustregel: TACoS 10-15% nach 60 Tagen ist erreichbar (vs. 15-20% bei Amazon).",
        "Kaufland Marketing Cloud: zentrales Tool für Sponsored-Products-Verwaltung + Reports + Bid-Management. Login mit Seller-Account.",
        "Algorithmus-Fakt: Kaufland gibt aktiven Sellers (täglich Bestand-Updates, schneller Versand) Sichtbarkeits-Boost."
      ],
      "description": "Eigenes Werbeformat ähnlich Amazon PPC. Auto + Manual Keywords. Klick-basiert, CPC ab 0,15 € (vs. Amazon DE ~0,80 €). Kleines Budget reicht oft für Top-Sichtbarkeit (kleinere Konkurrenz). SEO über Listing-Optimierung."
    },
    "tooling-reviews-cs": {
      "checklist": [
        "**Reviews-Strategie Kaufland**: nach Lieferung manuelle Bewertungs-Anfrage via Seller Center ODER automatisiert via eDesk/Replyco. KEINE Anreize für 5-Sterne (TOS-Verstoß)",
        "**Insert-Card-Strategie** (TOS-konform): in Verpackung Setup-Manual + 'Kontaktiere uns vor Bewertung'-Karte → reduziert negative Reviews 30-50 %",
        "**Customer-Service-Tools**: eDesk (Multi-Marketplace-Helpdesk inkl. Kaufland, 60-300 €/Mon), Replyco (DACH-fokussiert, 30-200 €/Mon), Gorgias (E-Commerce-Standard, 50-300 €/Mon). Pflicht für SLA < 24h",
        "**Multi-Marketplace-Sync** (Amazon + Kaufland + eBay + Idealo + Otto + eigener Shop): Channable (Mid-Market, 39-1.000 €/Mon), Lengow (Enterprise), Tradebyte (Fashion-Spezialist), JTL eazyAuction (DACH-Klassiker)",
        "**Repricer für Multi-Marketplace**: Sellerlogic (DACH-Standard, regelbasiert für Kaufland + Amazon), BqoolEU (KI-basiert), RepricerExpress (günstig)",
        "**Returns-Management**: Loop Returns oder AfterShip Returns mit Multi-Marketplace-Support, automatisiert Refund-Workflow + Restocking",
        "**Performance-Boost**: Kaufland gibt Sellers mit täglichen Bestand-Updates Sichtbarkeits-Boost, automatisierter Sync via Connector ist nicht optional",
        "**Account-Manager-Beziehung**: ab > 5.000 €/Mon Revenue Kaufland-Account-Manager kontaktieren (Email an Onboarding-Team), direkter Support für Issues"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Bewertungs-Anfrage (manuell im Seller Center)",
          "url": "https://sellerportal.kaufland.de"
        },
        {
          "label": "FeedbackFive (Multi-Marketplace-Reviews)",
          "url": "https://www.feedbackfive.com"
        },
        {
          "label": "eDesk (Multi-Channel-Helpdesk DACH)",
          "url": "https://www.edesk.com"
        },
        {
          "label": "Replyco (Marketplace-Helpdesk)",
          "url": "https://www.replyco.com"
        },
        {
          "label": "Gorgias (E-Commerce-Helpdesk)",
          "url": "https://www.gorgias.com"
        },
        {
          "label": "Channable (Multi-Channel-Feeds)",
          "url": "https://www.channable.com"
        },
        {
          "label": "Lengow (Enterprise Multi-Channel)",
          "url": "https://www.lengow.com"
        },
        {
          "label": "Tradebyte (Fashion/Premium)",
          "url": "https://www.tradebyte.com"
        },
        {
          "label": "Sellerlogic Repricer (auch Kaufland)",
          "url": "https://www.sellerlogic.com"
        },
        {
          "label": "Loop Returns / AfterShip Returns",
          "url": "https://www.loopreturns.com"
        },
        {
          "label": "→ Reseller Marketplace-Setup Playbook",
          "url": "/playbook/reseller-marketplace-setup"
        }
      ],
      "extendedNotes": [
        "**Reviews-Math Kaufland**: nach 6 Monaten konstanter Bewertungs-Anfrage typisch 5-15 % Customer geben Review. Pflicht für Buy-Box-Score-Rate (siehe performance-Step).",
        "**eDesk vs. Replyco**: eDesk hat tieferes Kaufland-Integration (Bestellungs-Sync direkt aus Seller Portal), Replyco ist günstiger aber weniger Kaufland-Features.",
        "**Multi-Channel-ROI**: gleiches Inventar auf Amazon + Kaufland + eBay + Idealo via Channable = 100-300 % Revenue-Boost ohne Marketing-Cost. Connector amortisiert sich ab 30k €/Mon.",
        "**Kaufland-Reviews-Boost-Period**: in den ersten 90 Tagen sind Reviews extrem ranking-relevant (Newcomer-Boost-Algorithmus). Aktive Bewertungs-Anfrage in Phase-1 = 6-12 Monate Vorsprung."
      ],
      "description": "Kaufland-Skalierung jenseits Listing: Review-Building (Kaufland-eigenes System), Customer-Service-Tools für SLA < 24h, Multi-Marketplace-Sync mit Amazon/eBay/Idealo via Channel-Tools."
    },
    "expansion": {
      "checklist": [
        "Im Seller Center: 'Global Marketplace' aktivieren, Pflicht-Update zu USt-Daten + Versand-Settings",
        "OSS-Anmeldung beim BZSt (kostenlos, 1-2 Wochen Bearbeitung), Pflicht ab 10.000 € EU-Verkäufen/Jahr",
        "Listing-Übersetzungen: AT (DE-Version reicht), CZ (Tschechisch), SK (Slowakisch), PL (Polnisch)",
        "Kategorien + Attribute pro Marktplatz validieren, leichte Unterschiede in Klassifikation",
        "Versand-Tarife setzen: AT (DHL Standard ~5,99 €), CZ/SK (Zásilkovna/PPL ~6,99 €), PL (InPost/DPD ~7,99 €)",
        "Lieferzeit kommunizieren: AT 2-4 Werktage, CZ/SK 3-5, PL 3-5",
        "Retouren-Adresse je Land klären (oder zentrale Adresse mit Retouren-Service wie ReBOUND/Returnista)",
        "USt-Sätze in Listing-Backend pro Land: AT 20%, CZ 21%, SK 20%, PL 23% (Standard)",
        "OSS-Quartals-Meldung in DE einrichten (alle EU-Verkäufe gesammelt deklarieren)",
        "Kundenservice mehrsprachig (Englisch reicht für CZ/SK/PL, lokale Sprachen optional aber Conversion-treibend)"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Global Marketplace",
          "url": "https://verkaeufer.kaufland.de/global/"
        },
        {
          "label": "OSS-Anmeldung (BZSt)",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/UStOSS/ustoss_node.html"
        },
        {
          "label": "DeepL Pro (Übersetzung)",
          "url": "https://www.deepl.com/pro"
        },
        {
          "label": "Sendcloud International",
          "url": "https://www.sendcloud.de"
        }
      ],
      "warning": "OSS-Pflicht ab 10.000 € EU-grenzüberschreitend Pflicht. Bei Versäumnis: ausländische USt-IDs in jedem EU-Land separat (extrem teuer + komplex). OSS JETZT anmelden, bevor du expandierst.",
      "extendedNotes": [
        "Kaufland Global Marketplace ist DAS Argument für Kaufland: Amazon EU verlangt separate Konten pro Land + EFN/PAN-EU komplex. Kaufland: 1 Account, 5 Märkte.",
        "Tschechische Republik (CZ): 10,5 Mio. Einwohner, ~30 % E-Commerce-Wachstum/Jahr 2024-25. Niedriger Wettbewerb auf Kaufland.cz.",
        "Slowakei (SK): 5,5 Mio. Einwohner, 20 % E-Commerce-Wachstum. Versand günstig via Zásilkovna (~3-5 €).",
        "Polen (PL): 38 Mio. Einwohner, größter CEE-Markt, schnell wachsend. Allegro ist dominanter Marktplatz, Kaufland.pl als Alternative für deutsche Brands.",
        "Österreich (AT): 9 Mio. Einwohner, deutsches Listing reicht, Versand DHL Standard. Quick-Win wenn DE bereits läuft.",
        "OSS-Trick: für Verkäufe < 10.000 € EU-grenzüberschreitend reicht DE-USt (Cleinunternehmer-USt). Über 10k jährlich: OSS-Pflicht (Quartals-Meldung in DE für alle EU).",
        "Realistische Skalierung: nach 6-12 Monaten DE-Erfolg → AT zuschalten (kein Aufwand) → nach 12-18 Monaten CZ + SK testen → PL als großer Markt erst wenn klare Skalierung."
      ],
      "description": "Kaufland Global Marketplace (gestartet 2023) deckt seit 2024 auch CZ + SK + PL ab. Eine Anmeldung, 5 Märkte. Pflicht für Expansion: OSS-Anmeldung in DE + Übersetzungen + lokale Versand-Tarife."
    },
    "performance": {
      "checklist": [
        "Wöchentlich Performance-Dashboard prüfen (Score + Notifications)",
        "Lieferzeit-Einhaltung: Tracking-Nummer binnen 2 Werktagen eintragen + Status 'Versendet' setzen",
        "Stornierungs-Vermeidung: Bestand sauber synchronisieren (Out-of-Stock-Stornos sind Score-Killer)",
        "Reklamationen: Customer-Service binnen 24h antworten, kulant agieren bei Bagatell-Beträgen",
        "A-bis-Z-Garantie-Fälle: präventiv Refund anbieten bevor Kaufland eingreift",
        "Customer-Messages-Dashboard: SLA 24h Antwortzeit (Werktage)",
        "Bei Score-Drop: SOFORT Ursachenanalyse + Plan-of-Action ans Kaufland-Onboarding-Team senden",
        "Versicherung: Produkthaftpflicht (Hiscox, Allianz ab ~30 €/Mon) + Versand-Versicherung (Sendcloud-inklusive)"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Performance-Dashboard",
          "url": "https://sellerportal.kaufland.de"
        },
        {
          "label": "Kaufland Verkäufer-Hilfe",
          "url": "https://verkaeufer.kaufland.de/hilfe.html"
        }
      ],
      "warning": "Performance-Score < 70 % = Suspension-Risiko. Kaufland ist strenger als Amazon bei Lieferzeit-Einhaltung. Versand-Logistik ist Pflicht-Optimierung.",
      "extendedNotes": [
        "Performance-Score-Formel 2026: Lieferzeit 40 % + Stornorate 25 % + Reklamations-/Retoure-Quote 20 % + Antwortzeit 15 %.",
        "Lieferzeit ist KEY-Faktor: Versand-Lag > 2 Werktage drückt Score signifikant. Sendcloud-Tracking-Auto-Sync ist Pflicht.",
        "Stornorate-Tipp: Bestand mit 5 Stk Sicherheits-Puffer fahren, vermeidet Out-of-Stock-Stornos die mehrfach Score belasten.",
        "Reklamations-Quote-Reduktion: Listing-Klarheit (richtige Maße/Material), Verpackung-Schutz (Bruch vermeiden), realistische Bilder (Erwartungs-Management).",
        "Bei Suspension: schneller als bei Amazon (typisch 5-14 Tage Recovery), aber Inventory-Lock-In bei KFS-Lager (siehe versand-Step).",
        "Pro-Tipp: Kaufland-Account-Manager ab > 5.000 €/Mon Umsatz, direkter Kontakt für Issues, deutlich schnellere Suspension-Recovery."
      ],
      "description": "Kaufland-Performance-Score (0-100): Lieferzeit-Einhaltung (40%), Stornierungsrate (25%), Reklamationsquote (20%), Antwortzeit (15%). Unter 80 % → Account-Warnung, unter 70 % → Suspension."
    }
  },
  "creator-setup": {
    "freiberufler-vs-gewerbe": {
      "extendedNotes": [
        "Freiberufler: keine GewSt, keine Pflicht zur EÜR/Bilanz, keine IHK-Mitgliedschaft.",
        "Gewerbe: GewSt ab 24.500 € Gewinn, EÜR / Buchhaltung Pflicht, IHK-Mitgliedschaft.",
        "Bei \"journalistischer Tätigkeit\" (z.B. eigener Blog mit redaktionellen Artikeln) kannst du argumentieren, aber Affiliate-Links / Brand-Deals = Gewerbe.",
        "Reine Sponsored Posts → Gewerbe. Redaktionelle Inhalte ohne Werbung → Freiberuf möglich."
      ]
    },
    "anmeldung": {
      "checklist": [
        "Bei Gewerbe: Personalausweis + 20-60 € Gebühr beim Gewerbeamt",
        "ELSTER-Konto erstellen (Zertifikat 2-4 Wochen)",
        "Fragebogen FsE komplett ausfüllen",
        "Ist-Versteuerung wählen (USt erst bei Geldeingang)",
        "Ggf. Kleinunternehmer-Regel ankreuzen (siehe nächster Schritt)"
      ],
      "externalLinks": [
        {
          "label": "Gewerbeamt-Suche",
          "url": "https://www.bmwk.de/Redaktion/DE/Artikel/Existenzgruendung/gewerbeanmeldung.html"
        },
        {
          "label": "ELSTER FsE (natürliche Person)",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewnatp"
        }
      ]
    },
    "kleinunternehmer": {
      "externalLinks": [
        {
          "label": "→ Kleinunternehmer-Playbook",
          "url": "/playbook/kleinunternehmer"
        }
      ],
      "extendedNotes": [
        "Wenn deine Hauptkunden Brands (B2B) sind: KU oft NACHTEILIG, sie wollen Vorsteuer ziehen, dein Preis wirkt teurer.",
        "Wenn du hauptsächlich von Affiliate / AdSense / TikTok-Creator-Fund lebst: KU okay, weil Plattformen B2B Reverse-Charge eh anders behandeln."
      ]
    },
    "konto": {
      "externalLinks": [
        {
          "label": "→ Anbieter-Vergleich Konten",
          "url": "/anbieter#banking-de"
        }
      ],
      "description": "Auch als Einzelunternehmer wichtig, saubere Trennung privat/business. Holvi / Finom / Qonto / Kontist (außer für GmbH)."
    },
    "plattform-monetization": {
      "checklist": [
        "TikTok Creator Rewards Program: 10.000+ Follower, 18+, 100k Views in 30 Tagen → in TikTok-App: 'Settings > Creator Tools > Creator Rewards'",
        "TikTok-Voraussetzung: Videos ≥ 1 Minute, Original-Content (kein Re-Upload)",
        "TikTok-Auszahlung: typisch 0,02-0,05 € pro 1.000 Views (variiert stark nach Region/Nische)",
        "YouTube Partner Program: 1.000 Subscribers + 4.000 Watch-Hours (lange Videos) ODER 1.000 Subs + 10M Shorts-Views (90 Tage)",
        "YouTube AdSense-Konto verbinden, Steuer-Info (W-8BEN für non-US) + Bankverbindung",
        "YouTube-Auszahlung: typisch 1-5 € per 1.000 Views (RPM nach Nische, Finance hoch, Gaming niedrig)",
        "Meta Performance Bonus (Insta + FB): einladungsbasiert, basierend auf Reels-Performance",
        "Meta-In-Stream-Ads: 600.000+ Minuten Watch-Time in 60 Tagen (für Video-Ads-Monetisierung)",
        "Twitch Affiliate: 50 Follower + 500 Total Minutes Streamed + 8 Stream Days → später Twitch Partner",
        "X (Twitter) Revenue Sharing: 500+ Follower + 5M Impressions in 90 Tagen + Premium-Abo + verifiziert",
        "Plattform-übergreifend: Steuerformular W-8BEN ausfüllen (für US-Plattformen), verhindert 30 % Steuerabzug, du zahlst nur DE-Steuer",
        "Auszahlungs-Setup: PayPal / Wise / SEPA-Konto je Plattform",
        "Quartalsweise Auszahlungs-Übersicht in Buchhaltung übertragen (Lexoffice/sevDesk)"
      ],
      "externalLinks": [
        {
          "label": "TikTok Creator Rewards Program",
          "url": "https://www.tiktok.com/creators/creator-portal/en-us/getting-paid-to-create/creator-fund/"
        },
        {
          "label": "YouTube Partner Program",
          "url": "https://support.google.com/youtube/answer/72851"
        },
        {
          "label": "Meta Creators (Insta/FB)",
          "url": "https://creators.facebook.com"
        },
        {
          "label": "Twitch Affiliate/Partner",
          "url": "https://www.twitch.tv/p/de-de/partners/"
        },
        {
          "label": "Snapchat Spotlight (Creator Rewards)",
          "url": "https://creators.snap.com"
        },
        {
          "label": "X Creator Revenue Sharing",
          "url": "https://help.x.com/en/using-x/creator-revenue-sharing"
        }
      ],
      "extendedNotes": [
        "TikTok Creativity Program (Vorgänger 'Creator Fund') wurde Ende 2024 in vielen Märkten zu 'Creator Rewards Program' (CRP). Update folgend, aktuelle Voraussetzungen direkt in der App prüfen.",
        "TikTok-Realität DACH: 100k Follower bringen typisch 100-500 €/Mon allein durch CRP, kein Hauptverdienst, sondern Bonus zu Brand-Deals.",
        "YouTube ist beste Plattform für PASSIVE Einnahmen (Long-Form-Videos verdienen auch nach 1 Jahr noch).",
        "Meta-Reels-Bonus oft 200-2.000 €/Mon für aktive Reels-Creators (15-50k Follower), einladungsbasiert, antrag in Insta-App.",
        "W-8BEN-Trick: typisch via Plattform-eigenes Steuerformular einzureichen. Nutze deine USt-ID + Steuernummer, deutsche Adresse. DBA-Anrechnung kommt automatisch.",
        "Plattform-Diversifikation ist Pflicht: einzige Einkommensquelle = einzige Plattform-Sperrung killt komplettes Geschäft. Mind. 3 Plattformen aktiv halten."
      ],
      "description": "Jede Plattform hat eigenes Creator-Programm: TikTok Creativity Program (rev-share auf 1min+ Videos), YouTube Partner Program (AdSense + Shorts Bonus), Meta Performance Bonus + In-Stream-Ads + Reels Bonus. Voraussetzungen + Auszahlung sind unterschiedlich."
    },
    "tiktok-shop": {
      "checklist": [
        "Voraussetzungen Affiliate: 1.000+ Follower, 18+, deutsches/EU-Bankkonto, Tätigkeitsanmeldung (Gewerbe)",
        "Affiliate-Setup: in TikTok-App → 'Profil → TikTok Shop' → 'Werde Affiliate' → Identitätsverifikation",
        "Affiliate-Modus: 'Open Plan' (alle Produkte verfügbar) ODER 'Targeted Plan' (nur eingeladene Brands)",
        "Affiliate-Auszahlung: 14 Tage nach Lieferung, monatlich auf Bankkonto",
        "Brand-Seller-Voraussetzung: HR-Eintrag (UG/GmbH) ODER e.K., KEIN Privat-Account akzeptiert",
        "Brand-Seller-Setup: TikTok Shop Seller Center → Konto mit USt-ID + HR-Auszug + Bank registrieren",
        "Brand-Seller: Produkte hochladen mit EAN, Bildern, Beschreibung, ähnlich Amazon/Kaufland",
        "Brand-Seller-Versand: Tracking-Pflicht binnen 2 Werktagen, eigene Logistik ODER 'TikTok Shop Fulfillment'",
        "Live-Shopping einrichten: Live-Streams mit Produkt-Tags → direkter Kauf-Button im Stream",
        "Werbekennzeichnung: TikTok-eigene 'Paid Partnership'-Toggle nutzen + 'Werbung' im Caption"
      ],
      "externalLinks": [
        {
          "label": "TikTok Shop Seller Center DE",
          "url": "https://seller.tiktokshop.com"
        },
        {
          "label": "TikTok Shop Affiliate Center",
          "url": "https://affiliate.tiktok.com"
        },
        {
          "label": "TikTok Shop Academy",
          "url": "https://academy.tiktokshop.com"
        }
      ],
      "extendedNotes": [
        "TikTok Shop ist in Deutschland seit März 2025 live. Laut TikTok (24.03.2026) über 25.000 Verkäufer:innen; im Schnitt kommen 60 % ihres Umsatzes über shoppable Videos und Live-Shopping.",
        "Mindestalter für TikTok Shop: 18 Jahre.",
        "Affiliate-Provisionen legt die jeweilige Brand fest, die Sätze siehst du im Affiliate Center beim Produkt.",
        "Steuerlich: Affiliate-Provisionen sind Betriebseinnahmen; Samples, die du nach der Werbung behältst, zählen mit dem üblichen Endpreis abzüglich üblicher Rabatte (Finanzamt Hessen, Leitfaden Juni 2026).",
        "Wer selbst verkaufen will: ohne Handelsregister Registrierung als gewerbliche:r Verkäufer:in mit Steuernummer; e.K. und GbR brauchen zusätzlich eine USt-IdNr (TikTok Seller University). Ablauf im Guide „TikTok Shop starten“."
      ],
      "description": "TikTok Shop gibt es in Deutschland seit März 2025. Zwei Rollen: Creator-Affiliate (Provision auf verkaufte Produkte aus deinen Videos oder LIVEs) oder Verkäufer:in (eigene Produkte). Die Provision legt die Brand je Produkt fest."
    },
    "affiliate-programs": {
      "checklist": [
        "Amazon PartnerNet: Account + Webseite/Social-Account + 3 qualifizierte Verkäufe in 180 Tagen → Approval",
        "Amazon-Provisionen 2026: 1-12 % je Kategorie (Beauty 7%, Mode 10%, Elektronik 1-3%, Books 5%)",
        "Amazon-Cookie: 24h Standard-Cookie (jeder Klick zählt 24h für ALLE Käufe in der Session)",
        "Awin: Anmeldung mit 5 € Deposit (rückzahlbar), 1.700+ Programme, fast jede DACH-Brand",
        "TradeTracker: ähnlich Awin, andere Brand-Auswahl, kein Deposit",
        "impact.com: Premium-Brands (Sephora, Adidas, Apple-Affiliate-via-Partner)",
        "Belboon: DACH-Fokus, gute Beauty/Health/Finance-Brands",
        "Daisycon: NL-/DACH-Crossover, einige Exklusiv-Brands",
        "Stylink: Mode/Lifestyle, deutsch, einfaches Interface, populär für Insta-Creators",
        "Tracking-Setup: Bitly oder eigene Subdomain (link.deinedomain.de) für Click-Tracking + Privacy",
        "Disclosure: '*' im Caption + 'Affiliate-Link' / 'Werbung' bei JEDEM Affiliate-Post",
        "Tax-Tracking: Provisionen monatlich aus jeder Plattform downloaden + in Lexoffice/sevDesk übertragen"
      ],
      "externalLinks": [
        {
          "label": "Amazon PartnerNet (Affiliate)",
          "url": "https://partnernet.amazon.de"
        },
        {
          "label": "Awin Affiliate Network",
          "url": "https://www.awin.com"
        },
        {
          "label": "TradeTracker",
          "url": "https://tradetracker.com"
        },
        {
          "label": "impact.com",
          "url": "https://impact.com"
        },
        {
          "label": "Belboon",
          "url": "https://www.belboon.com"
        },
        {
          "label": "Daisycon",
          "url": "https://www.daisycon.com"
        },
        {
          "label": "Stylink (für Mode/Lifestyle)",
          "url": "https://stylink.com"
        },
        {
          "label": "Reachbird (DACH-Influencer-Netzwerk)",
          "url": "https://reachbird.io"
        }
      ],
      "extendedNotes": [
        "Amazon PartnerNet ist Standard für Tech-/Home-/Book-Creators. Trotz niedriger Provision: 24h-Cookie + alle Käufe = oft profitabelste Single-Source.",
        "Awin/TradeTracker-Strategie: 'Set-and-Forget', 50 Brands in einem Setup, dann nur Top-10 aktiv pflegen.",
        "Stylink-Tipp für Insta-Mode-Creators: einfachstes Setup, automatische Story-Stickers, ~1-15 % Provision auf Mode-Käufe.",
        "Reachbird/HelloBody/Beauty-Brands haben oft direkte Affiliate-Programme (HelloBody, MyProtein, About You) mit 10-30 % Provision, direkter Kontakt ohne Netzwerk.",
        "Pro-Tipp: Brands mit den meisten Verkäufen über deine Links identifizieren → direkt ansprechen und eine höhere Rate verhandeln.",
        "Steuerlich: Affiliate-Provisionen sind Betriebseinnahmen (Finanzamt Hessen, Leitfaden Juni 2026), ab dem ersten Euro aufzeichnen."
      ],
      "description": "Affiliate-Provisionen sind oft 50-80 % vom Einkommen großer Creators. Mehr Plattformen = mehr Brands = mehr Optionen. Standard-Setup: Amazon PartnerNet + Awin + TradeTracker + impact.com."
    },
    "influencer-platforms": {
      "checklist": [
        "Reachbird: Profil mit Plattform-Stats (Insta/TikTok/YT), Insights-Screenshots, Mediakit",
        "eqolot: ähnlich Reachbird, deutscher Fokus, Brand-Deals + Produkt-Sampling",
        "Storyclash: stark in Influencer-Marketing-Analytics, gut für Mode/Beauty",
        "Brandnew: NL/DACH, hochwertige Mode/Lifestyle-Brands",
        "Hivency: EU-weit, Beauty/Skincare/Wellness Schwerpunkt",
        "TRIBE: Mikro-Influencer-fokussiert (5k-50k Follower), Self-Service-Plattform",
        "Klear: Macro-/Premium-Brands, ab 50k Follower interessant",
        "Profil-Optimierung: hochwertige Cover-Bilder, klare Nische, Mediakit verlinken (siehe Mediakit-Step)",
        "Insights-Update: monatliche Stats-Updates verbessern Match-Rate",
        "Erstes Profil binnen 2-4 Wochen aktiv: erste Kampagnen-Anfragen kommen"
      ],
      "externalLinks": [
        {
          "label": "Reachbird (DACH-führend)",
          "url": "https://reachbird.io"
        },
        {
          "label": "eqolot",
          "url": "https://eqolot.com"
        },
        {
          "label": "Storyclash",
          "url": "https://www.storyclash.com"
        },
        {
          "label": "Brandnew (Mode/Lifestyle)",
          "url": "https://brandnew.io"
        },
        {
          "label": "Hivency (EU)",
          "url": "https://www.hivency.com"
        },
        {
          "label": "TRIBE (Mikro-Influencer)",
          "url": "https://www.tribegroup.co"
        },
        {
          "label": "Klear (Mikro/Macro)",
          "url": "https://klear.com"
        }
      ],
      "extendedNotes": [
        "Reachbird ist DACH-Marktführer, fast jede DACH-Brand hat dort Account. Pflicht-Plattform für DE-Creators.",
        "Plattform-Provision-Modell: 'Brand zahlt X €, Creator bekommt Y €', Differenz ist Plattform-Cut. Bei Reachbird typisch 10-15 %.",
        "Direct-Outreach + Plattform: nicht entweder/oder. Plattform für Volume + Cold-Discovery, Direct für Premium-Deals + Long-Term-Partnerships.",
        "Marken-Diversifikation: nie mehr als 30 % Income aus einer Brand, Single-Brand-Risiko.",
        "Plattform-Fee-Tipp: bei Reachbird/eqolot kann nach 2-3 erfolgreichen Deals oft direkter Brand-Kontakt etabliert werden → nächste Deals direkt ohne Plattform-Fee."
      ],
      "description": "Plattformen wie Reachbird (DACH), eqolot, Influencer.com, Storyclash bringen Creator + Brand zusammen. Statt Cold-Outreach an Brands: Profil pflegen, Kampagnen-Einladungen erhalten, automatische Vertragsabwicklung."
    },
    "mediakit-pricing": {
      "checklist": [
        "Mediakit Seite 1: Foto + Name + Bio + Plattformen + Tagline ('Beauty-Creator für Naturkosmetik')",
        "Mediakit Seite 2: Stats, Follower, ER, Reach, Demografie (Alter/Geschlecht/Region)",
        "Mediakit Seite 3: Best-Performing-Posts mit Screenshots + KPIs",
        "Mediakit Seite 4: Brand-Liste (mit denen du gearbeitet hast) + Testimonials",
        "Mediakit Seite 5: Leistungs-Pakete + Pricing (siehe Tabelle in extendedNotes)",
        "Mediakit Seite 6: Kontakt + Process-Erklärung (Briefing → Content-Produktion → Approval → Publishing)",
        "Format: PDF, 1080 × 1920 px Mobile-First (oft auf Phone gelesen)",
        "Pricing-Strategie: 1-3 Pakete (Story / Reel / Reel + Story-Bundle) statt Einzelposten",
        "Add-Ons separat: Whitelisting (+10-30 %), Exklusivität (+50-100 %), Usage-Rights-Verlängerung (+25-50 %)"
      ],
      "externalLinks": [
        {
          "label": "Canva Mediakit-Templates",
          "url": "https://www.canva.com/de_de/templates/?query=media-kit"
        },
        {
          "label": "HypeAuditor (Stats)",
          "url": "https://hypeauditor.com"
        },
        {
          "label": "Modash (Audience-Insights)",
          "url": "https://www.modash.io"
        }
      ],
      "extendedNotes": [
        "Pricing-Range DACH 2026 (realistisch, je nach Nische):",
        "Nano (1-10k Follower): 1 Story 50-200 € · 1 Reel 100-500 € · Bundle ab 200 €",
        "Mikro (10-50k): 1 Story 100-500 € · 1 Reel 300-1.500 € · Bundle ab 500 €",
        "Mid-Tier (50-200k): 1 Story 300-1.000 € · 1 Reel 1.000-5.000 € · Bundle ab 1.500 €",
        "Macro (200k-1M): 1 Story 800-3.000 € · 1 Reel 3.000-15.000 € · Bundle ab 5.000 €",
        "Mega (1M+): individuell verhandelt, oft 10.000-100.000 € pro Kampagne",
        "Faustregel: ~1 € pro 100 Follower für ein Reel als Untergrenze (Nische-abhängig).",
        "Premium-Nischen mit höheren Rates: Finance/B2B/Tech (+50-100 %), Luxury/Fashion (+30-50 %), Health/Medical (+30 %).",
        "Niedrige Rates: Lifestyle/Travel (oft Übersättigung), Gaming (außer hochkarätig).",
        "Whitelisting-Klausel: separate Pricing! Brand bewirbt deinen organischen Post als Ad → +10-30 % auf Basis-Pricing.",
        "Usage-Rights: Standard 6 Monate. +50 % für 'unbefristet'. +30 % für 'andere Kanäle (TV/OOH/Print)'.",
        "Tipp: nicht zu billig anfangen, Pricing nach oben verhandeln ist viel schwerer als nach unten. Lieber 30 % weniger Deals zu Premium-Rate als 100 % zu Dumping-Rate."
      ],
      "description": "Mediakit ist das Visiten-Karten-PDF für Brand-Outreach: Bio + Stats + Beispiel-Content + Pricing. Pricing nach Follower-Range standardisieren. Realistische DACH-Pricing-Tabelle 2026 unten."
    },
    "vertraege": {
      "checklist": [
        "Leistungs-Specs (Anzahl Posts, Stories, Reels, Videos, pro Plattform)",
        "Nutzungsrechte ZEITLICH begrenzen (z.B. \"6 Monate Nutzung\")",
        "Nutzungsrechte RÄUMLICH begrenzen (DACH only? Weltweit? +50 % Aufschlag)",
        "Whitelisting-Klausel (= Brand kann deinen Content als Ad bewerben, extra Gebühr 10-30 %)",
        "Exklusivitäts-Klausel (Konkurrenz-Verbot, wie lange? Ganze Kategorie oder einzelne Brand?)",
        "Zahlungsziel max. 30 Tage netto (sonst Verzugszinsen)",
        "Ausfall-Klausel (was wenn Krankheit / höhere Gewalt?)",
        "Anti-Boycott-Klausel (Brand darf dich nicht für Zukunft sperren wegen Kritik)"
      ],
      "description": "Leistungen, Nutzungsrechte (Whitelist!), Exklusivität, Vergütung, Ausfall-Klausel."
    },
    "werbekennzeichnung": {
      "checklist": [
        "JEDER Brand-Deal: \"Werbung\" / \"Anzeige\" / \"bezahlte Partnerschaft\"",
        "Position: am Anfang der Caption oder als Story-Sticker",
        "Nicht in den Kommentaren / nicht versteckt nach \"Mehr lesen\"",
        "Auch bei Affiliate-Links: Hinweis pflicht (\"Affiliate-Link\" oder \"Werbung\")",
        "Auch bei PR-Samples: ja, \"Werbung\", Gratisprodukt = Gegenleistung",
        "Bei Live-Streams: regelmäßig (alle 5-10 Min) auch verbal erwähnen",
        "Mehr-Sprachen: jede Sprache muss Hinweis haben (EN-Caption + DE-Hashtag reicht NICHT)"
      ],
      "warning": "BGH-Urteil 2021 (I ZR 90/20): \"Eigenwerbung\" für deinen eigenen Account braucht KEIN \"Werbung\", aber sobald Brand involviert: PFLICHT.",
      "description": "\"Werbung\" / \"Anzeige\" bei JEDER Form von Gegenleistung, egal ob Geld, Gratisprodukt oder Affiliate-Provision. Bei Verstoß: Abmahnungen durch Wettbewerbszentrale (1.000-3.000 € Erstkosten)."
    },
    "ksk": {
      "externalLinks": [
        {
          "label": "KSK Antragsformulare",
          "url": "https://www.kuenstlersozialkasse.de/kuenstler-und-publizisten/antrag-und-mitgliedschaft.html"
        }
      ],
      "extendedNotes": [
        "Anspruch: Künstlerische / publizistische Tätigkeit (Foto, Schreiben, Musik, Design, ggf. Content-Creation)",
        "Mind. 3.900 €/Jahr Gewinn, sonst kein Anspruch (außer Ausnahmen für Berufsanfänger)",
        "KSK-Beitrag: ~5 % auf Gewinn (statt ~14 % freiwillige KV)",
        "Antragsbearbeitung: 3-9 Monate (geduldig sein), rückwirkende Anrechnung möglich"
      ],
      "description": "Künstlersozialkasse: Pflicht-KV/RV/PV mit Arbeitnehmer-Anteil. Du zahlst HALB so viel wie als Selbstständiger, wenn du Anspruch hast."
    },
    "steuer-ruecklage": {
      "checklist": [
        "Separates Steuer-Sparkonto bei Hausbank oder Tagesgeld (z.B. ING-DiBa, Trade Republic)",
        "Bei jeder Brand-Deal-Zahlung: 30 % sofort auf das Steuerkonto",
        "Quartalsmäßig: Soll-Ist-Abgleich mit StB",
        "Belege digital sammeln (Lexoffice / sevDesk / Drive-Ordner)",
        "Bei Wachstum > 50k €/Jahr: monatliche Buchhaltung + StB"
      ],
      "description": "Pauschal 30 % jedes Einkommens auf separates Konto, deckt ESt + GewSt + ggf. USt."
    }
  },
  "us-llc": {
    "state": {
      "fields": [
        {
          "name": "state",
          "label": "Gewählter Bundesstaat"
        },
        {
          "name": "reason",
          "label": "Begründung",
          "type": "textarea"
        }
      ],
      "extendedNotes": [
        "Wyoming: $100 Initial Filing, $60 Annual Report. Beste Privatsphäre (keine Member-Disclosure). Empfohlen für Solo-LLCs.",
        "Delaware: $110 Initial (aktuelle Certificate-of-Formation-Gebühr), $300/Jahr Franchise Tax (Pflicht-Mindestbetrag, auch bei 0 Umsatz). Empfohlen wenn Investoren / VCs geplant.",
        "New Mexico: $50 Initial, KEIN Annual Report, KEINE Privacy-Schwächung. Günstigster Staat lifecycle, aber rare bei US-Banken.",
        "Texas, Nevada, Florida: möglich aber meist teurer / strengere Annual-Pflichten."
      ]
    },
    "name": {
      "fields": [
        {
          "name": "company_name",
          "label": "LLC-Name (mit Endung)"
        }
      ],
      "externalLinks": [
        {
          "label": "Wyoming SOS Business Search",
          "url": "https://wyobiz.wyo.gov/Business/FilingSearch.aspx"
        },
        {
          "label": "Delaware DOC Entity Search",
          "url": "https://icis.corp.delaware.gov/eCorp/EntitySearch/NameSearch.aspx"
        },
        {
          "label": "New Mexico SOS Search",
          "url": "https://portal.sos.state.nm.us/BFS/online/CorporationBusinessSearch"
        }
      ]
    },
    "registered-agent": {
      "fields": [
        {
          "name": "agent",
          "label": "Anbieter"
        },
        {
          "name": "agent_cost",
          "label": "Jahreskosten ($)",
          "type": "number"
        },
        {
          "name": "mailing_address",
          "label": "US-Mailing-Adresse (vom Agent zugewiesen)",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "Wyoming Registered Agent (RA + Mailing-Adresse)",
          "url": "https://www.wyomingregisteredagent.com"
        },
        {
          "label": "Wyoming Registered Agent, Client-Login",
          "url": "https://www.wyomingregisteredagent.com/client-login/"
        },
        {
          "label": "Northwest Registered Agent",
          "url": "https://www.northwestregisteredagent.com"
        },
        {
          "label": "Harbor Compliance",
          "url": "https://www.harborcompliance.com"
        },
        {
          "label": "Cloud Peak Law",
          "url": "https://www.cloudpeaklaw.com"
        }
      ],
      "extendedNotes": [
        "Wyoming Registered Agent (wyomingregisteredagent.com): $25/Jahr Registered Agent in Wyoming + optionaler Business-Mailing-Address-/Mail-Forwarding-Service. Diese zugewiesene US-Adresse kannst du als Geschäfts-/Postanschrift der LLC verwenden, z.B. in den Articles of Organization, auf Form SS-4 (EIN), im BOI-Report und bei der Bank-Eröffnung. Bestehende Kunden verwalten Mail-Scans & Filings im Client-Login (wyomingregisteredagent.com/client-login).",
        "WICHTIG Unterschied: Der Registered Agent ist die gesetzlich vorgeschriebene Zustell-Adresse für Behörden/Klagen im Staat. Die Mailing-/Business-Address ist die optionale Post-Anschrift, die du auf Formularen und gegenüber Geschäftspartnern angibst, beim selben Anbieter oft im Paket, aber zwei getrennte Dinge.",
        "Northwest: $125/Jahr, sehr seriös, kostenlose Mail-Forwarding.",
        "Harbor Compliance: $89/Jahr.",
        "Cloud Peak Law: ab $350/Jahr inkl. Trust-/Privacy-Setup für Wyoming.",
        "WICHTIG: Alle sind seriös, KEIN \"Cheap LegalZoom\" wählen, die schlampen oft mit Annual Reports."
      ],
      "description": "JEDER Staat verlangt einen Registered Agent mit physischer Adresse im Staat. Viele Anbieter (z.B. Wyoming Registered Agent, Northwest) bündeln dazu eine US-Mailing-/Business-Adresse, die du als Post-Anschrift der LLC für SS-4, BOI, Bank & Articles nutzt."
    },
    "articles": {
      "fields": [
        {
          "name": "filing_date",
          "label": "Einreichungsdatum",
          "type": "date"
        },
        {
          "name": "filing_no",
          "label": "Bestätigungsnummer (Stamp/Seal)"
        }
      ],
      "externalLinks": [
        {
          "label": "Wyoming SOS, Online Business Services (Initial Filing)",
          "url": "https://sos.wyo.gov/Business/OnlineBusinessServices.aspx"
        },
        {
          "label": "Wyoming WyoBiz, New Business Entity Wizard (online filen)",
          "url": "https://wyobiz.wyo.gov/Business/RegistrationType.aspx"
        },
        {
          "label": "Wyoming SOS, Articles of Organization (PDF, Papierweg)",
          "url": "https://sos.wyo.gov/forms/business/llc/llc-articlesorganization.pdf"
        },
        {
          "label": "Delaware Filing (PDF)",
          "url": "https://corp.delaware.gov/aboutagency/"
        },
        {
          "label": "New Mexico Filing",
          "url": "https://portal.sos.state.nm.us/BFS/online"
        }
      ],
      "extendedNotes": [
        "WYOMING, Offizielles Initial Filing direkt beim Secretary of State: Online über das WyoBiz-Portal (sos.wyo.gov → Online Business Services → New Business Entity Wizard). Gebühr $100, Zahlung mit Visa/MasterCard, online-Bestätigung typisch in wenigen Werktagen. Das ist der direkte Behördenweg OHNE Service-Anbieter.",
        "Pflichtangaben in den Wyoming Articles: LLC-Name (mit Endung), Principal Office Address, Registered-Agent-Name + Adresse (in Wyoming), Organizer-Name + Unterschrift. Als Principal/Mailing Address kannst du die vom Registered Agent (z.B. Wyoming Registered Agent) zugewiesene US-Adresse eintragen.",
        "Papierweg Wyoming (langsamer): Articles-of-Organization-PDF ausfüllen + per Post mit Scheck/Money-Order an: Wyoming Secretary of State, Herschler Building East, 122 W 25th St, Suite 101, Cheyenne, WY 82002-0020, USA.",
        "Tipp: Northwest, Harbor, Cloud Peak Law oder Wyoming Registered Agent machen das Filing für dich, kostet $39-125 zusätzlich, spart aber mind. 1h Bürokratie. Direkt beim SOS sparst du diese Service-Gebühr.",
        "Du bekommst (online sofort, per Post 2-4 Wochen) ein Stamped PDF / Certificate of Organization, DAS ist dein Beweis-Dokument für Bank, IRS etc."
      ],
      "description": "Gründungsdokument (Initial Filing) direkt beim Secretary of State des gewählten Staats einreichen, Wyoming online via WyoBiz-Portal des Wyoming SOS. Bestätigung 1-10 Werktage online, 2-4 Wochen per Brief."
    },
    "ein": {
      "fields": [
        {
          "name": "ein",
          "label": "EIN (XX-XXXXXXX)"
        },
        {
          "name": "ein_date",
          "label": "Erhalten am",
          "type": "date"
        }
      ],
      "externalLinks": [
        {
          "label": "Form SS-4 PDF (IRS)",
          "url": "https://www.irs.gov/pub/irs-pdf/fss4.pdf"
        },
        {
          "label": "SS-4 Anleitung (DE-Übersicht)",
          "url": "https://www.irs.gov/pub/irs-pdf/iss4.pdf"
        }
      ],
      "warning": "Häufiger Fehler: Zeile 7b mit \"N/A\" oder \"0\" zu füllen → Antrag wird zurückgeschickt. Lass das Feld KOMPLETT leer.",
      "extendedNotes": [
        "Postanschrift (für Brief, dauert 8+ Wochen): Internal Revenue Service, Attn: EIN International Operation, Cincinnati, OH 45999, USA",
        "Fax-Nummer (international, dauert 4-6 Wochen): +1-855-641-6935",
        "Fax-Nummer (US-intern, falls jemand mit US-Telefon): +1-304-707-9471",
        "WICHTIG SS-4 Zeile 7b: Bei non-US Founder ohne SSN/ITIN das Feld FREI lassen UND in Zeile 9a \"LLC\" + Zeile 10 \"Banking purposes\" ankreuzen.",
        "WICHTIG SS-4 Zeile 11 (Closing month): typisch \"December\" für Kalenderjahr.",
        "Falls du einen US-Steuerberater (CPA) hast, kann er als \"Authorized Representative\" via Form SS-4 + Form 8821 dein EIN in 1-2 Werktagen beantragen ($150-300 Service)."
      ],
      "description": "Tax-ID via Form SS-4 (für non-US Founder ohne SSN: Fax oder Brief, KEIN Online-Antrag möglich!). Dauert 4-6 Wochen per Fax, 8+ Wochen per Brief."
    },
    "operating-agreement": {
      "checklist": [
        "Member-Struktur (Single oder Multi)",
        "Gewinnverteilung (bei Single: 100 % an dich)",
        "Management (Member-managed vs. Manager-managed)",
        "Capital Contributions (was hast du eingezahlt, typisch $0-100 für Gründung)",
        "Distribution Policy (wann darf ausgeschüttet werden)",
        "Auflösung / Dissolution-Klausel",
        "Tax Election (default: Disregarded Entity bei Single-Member)"
      ],
      "externalLinks": [
        {
          "label": "Northwest Free OA Template",
          "url": "https://www.northwestregisteredagent.com/llc/operating-agreement-template"
        },
        {
          "label": "Cloud Peak Law OA Templates",
          "url": "https://www.cloudpeaklaw.com/wyoming-llc/operating-agreement/"
        }
      ],
      "description": "Nicht überall Pflicht (Wyoming/NM nicht, Delaware faktisch ja), aber für Banken & CPAs erforderlich. Single-Member-Template reicht."
    },
    "boi": {
      "checklist": [
        "Pass-Kopie + Pass-Foto (Front-Side)",
        "Wohnadresse",
        "Vollständiger Name + Geburtsdatum",
        "Nationalitäts-/Pass-Nummer",
        "LLC-Daten (Name, EIN, Filing-Datum, Adresse)",
        "Filing innerhalb 30 Tagen nach Gründung"
      ],
      "externalLinks": [
        {
          "label": "FinCEN BOI E-Filing",
          "url": "https://boiefiling.fincen.gov"
        },
        {
          "label": "FinCEN BOI FAQ",
          "url": "https://www.fincen.gov/boi-faqs"
        }
      ],
      "warning": "Bußgeld bis $591/Tag bei Versäumnis (CTA 2024 Update). Im schlimmsten Fall: bis 2 Jahre Haft.",
      "extendedNotes": [
        "Postanschrift (NICHT für BOI, BOI ist ONLINE-only!): nicht nötig",
        "Ein Service-Anbieter (z.B. Cloud Peak Law, Harbor) erledigt BOI für $50-150 mit. Empfohlen, weil Pflicht-Wechsel oft."
      ],
      "description": "Beneficial Ownership Information Report, Pflicht für ALLE neu gegründeten LLCs seit 2024. Frist: 30 Tage nach Gründung."
    },
    "bank": {
      "checklist": [
        "EIN (Bestätigungsbrief vom IRS, CP575)",
        "Articles of Organization (Stamped PDF vom SOS)",
        "Operating Agreement",
        "Pass des wirtschaftlich Berechtigten",
        "Wohnadress-Nachweis (Stromrechnung / Kontoauszug, < 90 Tage)",
        "Adresse der LLC (Registered Agent reicht)",
        "Geschäftsmodell-Beschreibung"
      ],
      "fields": [
        {
          "name": "bank",
          "label": "Bank"
        },
        {
          "name": "account_no",
          "label": "Letzte 4 Stellen"
        }
      ],
      "externalLinks": [
        {
          "label": "Mercury",
          "url": "https://mercury.com"
        },
        {
          "label": "Wise Business",
          "url": "https://wise.com/business"
        },
        {
          "label": "Relay",
          "url": "https://relayfi.com"
        }
      ],
      "extendedNotes": [
        "Mercury: 100 % remote, akzeptiert non-US Founder von 200+ Ländern. Ablehnungsgrund: bestimmte Hochrisiko-Geschäftsmodelle (Crypto, Adult, Cannabis).",
        "Wise Business: kein dezidiertes US-Bankkonto, aber USD-IBAN + ACH-Routing, funktioniert für die meisten Use Cases.",
        "Relay: gut wenn du Business-Buchhaltung mit Tools wie QuickBooks integrieren willst.",
        "HSBC, Citibank, Chase: VERLANGEN persönliche Vorstellung in einer US-Filiale, nicht remote möglich."
      ],
      "description": "Mercury (für Tech-/Online-Brands optimiert), Wise Business (Multi-Currency, kein USD-Konto im klassischen Sinn), Relay (gut für Buchhaltung-Integration)."
    },
    "bookkeeping": {
      "checklist": [
        "Tool wählen: QuickBooks (Standard, beste Bank-Integrationen, US-CPA-Kompatibilität) ODER Xero (international, günstiger) ODER Wave (Single-Member, kein Payroll)",
        "Account anlegen mit LLC-EIN + Mercury/Relay/Wise-Bank verknüpfen (Auto-Sync alle Transaktionen)",
        "Chart of Accounts (Kontorahmen) anlegen, Standard-Vorlage 'Single-Member LLC' nutzen",
        "Income-Kategorien: Sales/Services/Affiliate/Royalties + State (für Sales-Tax-Tracking)",
        "Expense-Kategorien: Cost of Goods Sold, Marketing, Software, Travel, Legal/Professional, Office, Bank-Fees",
        "Owner's Draw Konto: für Auszahlungen aus LLC ans Privat-Konto (kein Salary bei Single-Member!)",
        "Receipt-Tracking: Belege via App scannen (QuickBooks-App / Hubdoc bei Xero)",
        "Monatlicher Close: Reconciliation aller Transaktionen mit Bank + Kreditkarte",
        "Quartalsweise Profit-and-Loss + Balance-Sheet erstellen",
        "Year-End: alle Reports (P&L, Balance, GL) für US-CPA + DE-Steuerberater bereitstellen"
      ],
      "externalLinks": [
        {
          "label": "QuickBooks Online",
          "url": "https://quickbooks.intuit.com"
        },
        {
          "label": "Xero",
          "url": "https://www.xero.com"
        },
        {
          "label": "Wave (free)",
          "url": "https://www.waveapps.com"
        },
        {
          "label": "Bench (managed bookkeeping)",
          "url": "https://bench.co"
        },
        {
          "label": "Pilot (managed bookkeeping)",
          "url": "https://pilot.com"
        }
      ],
      "warning": "Buchhaltung NICHT erst zum Year-End anfangen. CPA-Stundensatz für 'Catch-up Bookkeeping': 100-300 $/Stunde. Monatliche Reconciliation = Pflicht.",
      "extendedNotes": [
        "QuickBooks ist US-Standard, fast jeder US-CPA nutzt es. Wenn du US-CPA für 5472 hast: QuickBooks erspart Stunden Reibung.",
        "Xero ist global, wenn dein DE-Steuerberater bereits Xero nutzt, kann er ggf. parallel reinschauen (sparsamer Workflow).",
        "Wave: 100 % kostenlos für Buchhaltung. Payroll-Add-On kostenpflichtig (~20-40 $/Mon, nur falls US-Mitarbeiter).",
        "Managed-Bookkeeping (Bench/Pilot): 200-500 $/Mon, sie machen Reconciliation + Reports für dich. Lohnt ab ~5k $/Mon Umsatz wenn dein Zeit-Wert hoch ist.",
        "Owner's Draw vs. Salary: Single-Member-Disregarded-Entity = kein Salary möglich (du zahlst dich selbst per Owner's Draw, das ist KEINE deductible expense).",
        "5472-Reporting kommt direkt aus Bookkeeping-Daten: 'Reportable Transactions' = alle Owner's Draws / Capital Contributions / Inter-Company-Transfers."
      ],
      "description": "LLC braucht saubere Buchhaltung, getrennt von DE-Buchhaltung, für 5472-Reporting + Bank-Accounting. Standard: QuickBooks Online (US-Standard), Xero (international, etwas günstiger), Wave (kostenlos für Single-Owner ohne Payroll)."
    },
    "sales-tax-nexus": {
      "checklist": [
        "Geschäftsmodell prüfen: B2C-Verkäufe in USA = Sales-Tax-relevant. B2B oft Resale-Cert (ohne Sales-Tax-Ausweis). SaaS uneinheitlich je Bundesstaat.",
        "Nexus-Tracking: Avalara/TaxJar/Anrok integrieren, automatisches Monitoring aller 50 Staaten + Threshold-Alerts",
        "Bei Threshold-Überschreitung (typisch 100k $ ODER 200 Transactions): Sales-Tax-Permit beim Bundesstaat beantragen (online, kostenlos in den meisten States)",
        "Sales-Tax in Stripe/Shopify/Amazon-Settings korrekt konfigurieren (automatische Berechnung pro Lieferadresse)",
        "Monatliche/Quartalsweise Filing pro Bundesstaat (Frequenz hängt vom Sales-Volumen ab)",
        "Marketplace-Facilitator-Regeln: Amazon/Etsy/eBay sammeln + remitten Sales-Tax automatisch in den meisten Staaten, du musst nur Filing einreichen mit '0' für Marketplace-Sales",
        "DIY vs. Service: bis 3-5 Staaten DIY möglich, ab 10+ Staaten Avalara/TaxJar fast unverzichtbar"
      ],
      "externalLinks": [
        {
          "label": "Avalara Sales Tax",
          "url": "https://www.avalara.com"
        },
        {
          "label": "TaxJar (Stripe-Tochter)",
          "url": "https://www.taxjar.com"
        },
        {
          "label": "Anrok (für SaaS)",
          "url": "https://www.anrok.com"
        },
        {
          "label": "Sales Tax Institute (Übersicht)",
          "url": "https://www.salestaxinstitute.com"
        },
        {
          "label": "Streamlined Sales Tax Project",
          "url": "https://www.streamlinedsalestax.org"
        }
      ],
      "warning": "Sales-Tax-Nexus ist NICHT optional. Bei aktiver US-Customer-Base ist Compliance Pflicht. Strafzahlungen + Audits können Existenz bedrohen, JETZT korrekt aufsetzen.",
      "extendedNotes": [
        "Wayfair-Decision (South Dakota v. Wayfair, 2018): Bundesstaaten dürfen Sales-Tax von Out-of-State-Sellers verlangen ohne physical presence, economic nexus reicht.",
        "Threshold-Beispiele 2026: California 500k $, Texas 500k $, New York 500k $/100 Transactions, Florida 100k $, Pennsylvania 100k $. Jedes State eigene Regeln.",
        "Marketplace-Facilitator-Laws: Amazon/Etsy/eBay etc. ziehen Sales-Tax automatisch ein und remitten, DU musst aber trotzdem in jedem Bundesstaat Filing einreichen (auch wenn 0 $ direkt-Sale).",
        "DTC vs. Marketplace: bei reinem Amazon-Selling oft 0-Filing-Pflicht. Bei eigenem Shopify-Shop: jeder Bundesstaat selbst.",
        "Compliance-Risiko: Strafen bis 50 % der nicht abgeführten Steuer + Zinsen. Bei Audit (typisch 3-6 Jahre rückwirkend) schnell 5-stellig.",
        "TaxJar AutoFile: 30-50 $/Bundesstaat/Mon, automatisches Filing. Sweet-Spot für DTC-Brands mit 5-15 aktiven States.",
        "Anrok: speziell für SaaS, kennt die SaaS-Sales-Tax-Regeln (NY, OH, TX besteuern SaaS, CA nicht)."
      ],
      "description": "Seit Wayfair-Decision 2018: jeder US-Bundesstaat verlangt Sales-Tax bei Online-Verkäufen ab Schwellenwert (Economic Nexus). Typisch 100k $ Umsatz ODER 200 Transactions pro Bundesstaat. Pflicht-Registrierung + Filing pro Bundesstaat einzeln."
    },
    "estimated-tax": {
      "checklist": [
        "Klärung mit US-CPA: hast du US-Source-Income? Reine non-US-customer-Sales = typisch KEIN US-Source. US-Customers + US-Lager + US-Marketing = US-Source",
        "Bei US-Source-Income: ITIN beantragen (siehe ITIN-Step) wenn nicht vorhanden",
        "Quarterly Estimated Tax-Berechnung: ~25-37 % auf US-Source-Profit (Federal) + State-Tax wenn applicable",
        "Quarterly Filing-Termine: 15. April, 15. Juni, 15. September, 15. Januar des Folgejahres",
        "Zahlung via IRS Direct Pay (online, Bankkonto) ODER EFTPS (Pflicht-Registrierung, 5-7 Tage)",
        "Year-End: Form 1040-NR (Non-Resident) ODER 1040 (mit ITIN als Resident-Alien) bis 15. April des Folgejahres",
        "Safe-Harbor-Regel: wenn du 100 % der Vorjahres-Steuer als Estimated zahlst, keine Penalties bei Year-End"
      ],
      "externalLinks": [
        {
          "label": "Form 1040-ES (Estimated Tax)",
          "url": "https://www.irs.gov/forms-pubs/about-form-1040-es"
        },
        {
          "label": "Form 1040-NR (Non-Resident)",
          "url": "https://www.irs.gov/forms-pubs/about-form-1040-nr"
        },
        {
          "label": "IRS Direct Pay (online Zahlung)",
          "url": "https://www.irs.gov/payments/direct-pay"
        },
        {
          "label": "EFTPS (Electronic Federal Tax Payment)",
          "url": "https://www.eftps.gov"
        }
      ],
      "warning": "Bei US-Source-Income IGNORIEREN: ITIN-/EIN-Audit-Trigger. IRS hat seit 2020 verschärft. Mit US-CPA jährlich klären, NICHT raten.",
      "extendedNotes": [
        "Häufiger Irrtum: 'LLC zahlt Steuer', NEIN. Single-Member-LLC ist transparent, der Owner zahlt. Multi-Member-LLC: Partnership-Tax (Form 1065).",
        "Effectively Connected Income (ECI) vs. FDAP: ECI = aktive Geschäftstätigkeit in USA → 25-37 % Steuer (graduated). FDAP = passive Einkünfte (Royalties, Interest, Dividends) → 30 % Withholding (oft via DBA reduziert).",
        "DBA Deutschland-USA: deutsche Steuern auf US-Income sind in DE als ausländische Steuer ANRECHENBAR (§34c EStG), keine Doppelbesteuerung wenn korrekt deklariert.",
        "Bei reinem Online-Business OHNE US-Mitarbeiter / US-Lager / US-Marketing: oft KEIN US-Source-Income → kein 1040-ES nötig (nur 5472).",
        "Bei US-Lager (FBA-Inventory): wird zunehmend als 'effectively connected' gewertet, IRS-Auslegung ist im Wandel, mit US-CPA klären.",
        "Penalties bei Versäumnis: 0,5 % pro Monat unbezahlt, bis 25 % der unbezahlten Steuer. Plus Underpayment-Penalty (~5-10 %)."
      ],
      "description": "Single-Member-LLC ist 'Disregarded Entity' → Profite werden auf Owner's Tax Return reportiert. Bei US-Source-Income (z.B. US-Mitarbeiter, US-Inventory) muss Owner Estimated Tax quarterly einreichen via Form 1040-ES (für ITIN-Inhaber) bzw. 1040-NR-ES (für Non-Resident-Aliens)."
    },
    "itin": {
      "externalLinks": [
        {
          "label": "Form W-7 PDF (IRS)",
          "url": "https://www.irs.gov/pub/irs-pdf/fw7.pdf"
        },
        {
          "label": "W-7 Anleitung",
          "url": "https://www.irs.gov/pub/irs-pdf/iw7.pdf"
        },
        {
          "label": "Acceptance Agent finden",
          "url": "https://www.irs.gov/individuals/international-taxpayers/acceptance-agents-germany"
        }
      ],
      "extendedNotes": [
        "Postanschrift Form W-7: Internal Revenue Service, ITIN Operation, P.O. Box 149342, Austin, TX 78714-9342, USA",
        "Pass-Kopie muss von einem \"Certified Acceptance Agent\" (CAA) oder einer US-Botschaft beglaubigt werden, KEINE Notar-Beglaubigung in DE akzeptiert!",
        "Bearbeitungszeit: 7-11 Wochen. Plane das ein.",
        "Bei Single-Member-LLC mit Disregarded-Entity-Status brauchst du KEIN ITIN, nur EIN."
      ],
      "description": "Nur falls du persönlich US-Steuern zahlen musst (z.B. Multi-Member-LLC mit Pass-Through-Steuer in DE-DBA-Sonderfall). Form W-7 mit beglaubigter Pass-Kopie."
    },
    "5472-1120": {
      "externalLinks": [
        {
          "label": "Form 5472 PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/f5472.pdf"
        },
        {
          "label": "Form 1120 PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/f1120.pdf"
        },
        {
          "label": "Anleitung 5472",
          "url": "https://www.irs.gov/pub/irs-pdf/i5472.pdf"
        }
      ],
      "warning": "$25.000 Strafe bei Versäumnis ODER fehlerhafter Filing, kein Spielraum. UNBEDINGT mit US-CPA klären.",
      "extendedNotes": [
        "Postanschrift Form 5472 + Pro-Forma 1120: Internal Revenue Service, 1973 Rulon White Blvd., M/S 6112, Attn: PIN Unit, Ogden, UT 84201, USA",
        "Frist: 15. April des Folgejahres (kann via Form 7004 um 6 Monate verlängert werden)",
        "Pro-Forma 1120 = leere 1120 mit nur Header-Daten + 5472 als Anlage",
        "Reportable Transactions: ALLE Geld-Transfers zwischen dir und der LLC, auch wenn Transfer = $0 (z.B. wenn LLC keine Aktivität hatte)",
        "Empfehlung: US-CPA beauftragen ($300-800 für Year-End Filing), Risiko zu hoch für DIY."
      ],
      "description": "Pflicht für Single-Member-LLC mit ausländischem Owner, JÄHRLICH, auch ohne Umsatz. Strafe $25.000 bei Versäumnis."
    },
    "annual-report": {
      "extendedNotes": [
        "Wyoming Annual Report: fällig zum Anniversary-Date der Gründung. $60 Mindestbetrag, kann höher sein basierend auf Wyoming-Vermögen (in der Praxis fast nie).",
        "Delaware Franchise Tax: fällig 1. Juni. $300 Mindestbetrag.",
        "Bei Versäumnis: $200-500 Late-Fee + Risiko, dass LLC \"nicht in good standing\" ist (Banken-Probleme).",
        "Tipp: Registered Agent macht das automatisch, wenn du den Service aktivierst (+$50-100/Jahr)."
      ],
      "description": "Wyoming: $60 + Filing. Delaware: $300 Franchise Tax. New Mexico: KEIN Annual Report (großer Vorteil)."
    },
    "de-anrechnung": {
      "checklist": [
        "Mit deutschem StB sprechen (LLC-spezialisiert!)",
        "DBA-Anrechnung dokumentieren (jährlich)",
        "Hinzurechnungsbesteuerung (CFC) §7-14 AStG prüfen, bei passiven Einkünften gilt 25 % deutsche Besteuerung auf LLC-Gewinne",
        "Substanzanforderungen erfüllen (echte Geschäftstätigkeit, kein Mailbox-Setup)",
        "Bei Multi-Member-LLC: Cash-Box-Risiko prüfen"
      ],
      "warning": "Mailbox-LLC ohne echte Substanz → BMF kann Sitz nach DE umqualifizieren = volle deutsche Besteuerung + Strafe wegen Steuerhinterziehung.",
      "description": "DBA USA-DE: LLC ist transparent (default Disregarded Entity) → Gewinne in DE als Einkünfte aus Gewerbebetrieb behandelt. Hinzurechnungsbesteuerung (CFC) prüfen."
    },
    "dissolution": {
      "checklist": [
        "Schritt 1: alle offenen Verbindlichkeiten begleichen (Lieferanten, Steuern, Bank-Gebühren)",
        "Schritt 2: alle Vermögenswerte auszahlen (Final Owner's Draw aus Bank-Konto)",
        "Schritt 3: Bank-Konto schließen (Mercury/Relay/Wise, Online-Closure)",
        "Schritt 4: Articles of Dissolution / Cancellation beim Secretary of State einreichen (Wyoming Filing 60 $, Delaware 200 $, NM 25 $)",
        "Schritt 5: Final Annual Report einreichen (typisch 'Final' ankreuzen)",
        "Schritt 6: BOI-Update bei FinCEN (LLC dissolved)",
        "Schritt 7: Final 5472 + Pro-Forma 1120 markiert als 'Final Return' für letztes Geschäftsjahr",
        "Schritt 8: EIN beim IRS schließen, formloser Brief an: Internal Revenue Service, Cincinnati, OH 45999, USA mit 'EIN Cancellation Request' + EIN + Begründung + LLC-Daten",
        "Schritt 9: Registered Agent kündigen (sonst läuft Jahresgebühr weiter)",
        "Schritt 10: DE-Steuerberater informieren, letzter §34c-Anrechnungs-Bezug + ggf. Aufgabegewinn deklarieren",
        "Schritt 11: alle Dokumente 7 Jahre archivieren (IRS-Aufbewahrungsfrist)"
      ],
      "externalLinks": [
        {
          "label": "Wyoming Dissolution-Form",
          "url": "https://wyobiz.wyo.gov"
        },
        {
          "label": "Delaware Cancellation of LLC",
          "url": "https://corp.delaware.gov"
        },
        {
          "label": "New Mexico Dissolution",
          "url": "https://portal.sos.state.nm.us/BFS/online/"
        },
        {
          "label": "IRS EIN-Closure-Brief Anleitung",
          "url": "https://www.irs.gov/businesses/small-businesses-self-employed/canceling-an-ein-closing-your-account"
        }
      ],
      "warning": "Dissolution-Vergessen kostet langfristig mehr als Setup-Kosten. JETZT auflösen wenn LLC nicht mehr gebraucht, nicht 'irgendwann später'.",
      "extendedNotes": [
        "WICHTIG: zuerst ALLE Steuer-Filings final, DANN Dissolution beim State. Reihenfolge umgekehrt = Probleme bei Tax-Filing ohne LLC-Status.",
        "EIN-Closure-Brief MUSS ASCII-Standard-Brief sein, nicht via Online-Form möglich. Postanschrift: Internal Revenue Service, Cincinnati, OH 45999, USA. Inhalt: 'EIN Cancellation Request', EIN, LLC Legal Name, Filing Address, Reason (e.g., 'Business closed').",
        "Falsche Annahme: 'LLC einfach nicht mehr nutzen reicht'. NEIN, bis zur formellen Dissolution laufen Annual-Report-Pflichten + Strafgebühren + 5472-Pflicht weiter.",
        "Bei Inactive-LLC ohne Dissolution: Wyoming/Delaware/NM kassieren weiter Annual-Fees + Late-Fees → nach 2-3 Jahren ist die Schuld 500-1.500 $ + automatic 'forfeiture' (LLC verliert Good-Standing-Status, kann nicht mehr verklagt oder verteidigt werden).",
        "Service-Tipp: Northwest Registered Agent / Harbor Compliance bieten 'Complete Dissolution Service' für 200-500 $, übernehmen Filing + IRS-Closure + Annual-Report-Final.",
        "Final 5472 + 1120 nicht vergessen! Auch bei dissolved LLC für letztes Jahr Pflicht, sonst $25.000 Strafe trotz Auflösung."
      ],
      "description": "Falls LLC nicht mehr gebraucht: NICHT einfach laufen lassen, sonst weiterhin Annual Reports + Steuern + 25k$ 5472-Strafrisiko. Saubere Auflösung in 3 Schritten: Articles of Dissolution + Final-Tax-Return + EIN-Closure."
    }
  },
  "hk-limited": {
    "namecheck": {
      "fields": [
        {
          "name": "name_en",
          "label": "Englischer Name (mit \"Limited\")"
        },
        {
          "name": "name_cn",
          "label": "Chinesischer Name (optional)"
        }
      ],
      "externalLinks": [
        {
          "label": "Cyber Search Centre",
          "url": "https://www.cr.gov.hk/en/services/online/cyber.htm"
        },
        {
          "label": "ICRIS Company Search",
          "url": "https://www.icris.cr.gov.hk"
        }
      ]
    },
    "secretary": {
      "externalLinks": [
        {
          "label": "Statrys (Banking + CS-Paket)",
          "url": "https://statrys.com"
        },
        {
          "label": "Hawksford HK",
          "url": "https://www.hawksford.com/hong-kong"
        },
        {
          "label": "Sleek HK",
          "url": "https://sleek.com/hk"
        },
        {
          "label": "Osome HK",
          "url": "https://osome.com/hk/"
        }
      ],
      "extendedNotes": [
        "Sleek + Osome bieten All-in-1-Pakete (CS + Reg. Address + Compliance + ggf. Buchhaltung) ab ~$500-1.500/Jahr.",
        "Statrys hat ein Banking-Konto + CS-Paket inkludiert, sinnvoll wenn du beides brauchst."
      ]
    },
    "incorporate": {
      "externalLinks": [
        {
          "label": "e-Registry Online-Portal",
          "url": "https://www.eregistry.gov.hk"
        },
        {
          "label": "Form NNC1 PDF",
          "url": "https://www.cr.gov.hk/en/forms/forms-companies.htm"
        },
        {
          "label": "Companies Registry HK Adresse",
          "url": "https://www.cr.gov.hk/en/about/contact-us.htm"
        }
      ],
      "extendedNotes": [
        "Postanschrift Companies Registry HK (für Brief-Filing): 14/F, Queensway Government Offices, 66 Queensway, Hong Kong",
        "Online-Filing: HKD 1.720 (Standard) / HKD 1.420 (mit Form NNC1G für \"guaranteed\" Limited).",
        "Director: mind. 1 natürliche Person (jede Nationalität, kein HK-Resident-Status nötig).",
        "Shareholder: mind. 1, max. 50 (für \"private limited\").",
        "Share Capital: typisch HKD 10.000 (1.000 Shares à HKD 10), kein Mindestbetrag im Gesetz."
      ],
      "description": "Form NNC1 (für Limited mit Share Capital) + Articles of Association bei Companies Registry. Online-Filing über e-Registry-Portal in ~1 Werktag."
    },
    "scr": {
      "checklist": [
        "Significant Controller identifizieren: jede Person, die direkt oder indirekt > 25 % Shares oder Stimmrechte hält ODER significant influence ausübt",
        "Bei Single-Owner: du selbst als 100 %-Controller eintragen",
        "Daten erfassen: Vollständiger Name, Wohnadresse, Geburtsdatum, Pass-/ID-Nummer, Date of becoming Controller, Nature of Control",
        "Designated Representative bestimmen: HK-Resident (Director ODER lizenzierter CS) der Anfragen von Authorities entgegennimmt",
        "Register physisch an Registered Address halten ODER digital + binnen 30 Min ausdruckbar",
        "Bei Änderungen (z.B. Shares-Verkauf): binnen 7 Tagen aktualisieren",
        "Annual Return NAR1: SCR-Status bestätigen jährlich"
      ],
      "externalLinks": [
        {
          "label": "Companies Registry SCR-Guidance",
          "url": "https://www.cr.gov.hk/en/companies_ordinance/significant-controllers-register.htm"
        },
        {
          "label": "SCR-Template (Companies Registry)",
          "url": "https://www.cr.gov.hk/en/publications/forms.htm"
        }
      ],
      "warning": "Bei Anfrage durch Authorities + Nicht-Vorlage in 30 Min: bis HKD 25.000 Strafe + tägliche Strafgebühr bei Versäumnis. Wird selten geprüft, aber wenn, dann hart.",
      "extendedNotes": [
        "SCR-Compliance ist KEIN Public-Register, anders als BOI bei US-LLC. Nur Authorities haben Zugriff bei berechtigtem Interesse (Geldwäsche-Verdacht, Steuer-Audit).",
        "Pflicht-Inhalt: 'Required Particulars' nach Companies Ordinance §653Z, wenn unvollständig: Strafgebühr.",
        "Service-Anbieter Sleek/Osome/Hawksford führen SCR automatisch im Paket (ab ~$300/Jahr).",
        "Bei DIY-CS-Setup: Vorlage via Companies Registry herunterladen, ausfüllen, am Reg.-Address halten."
      ],
      "description": "Pflicht seit 2018 nach Companies Ordinance §653: jede HK-Ltd muss ein 'Significant Controllers Register' am eingetragenen Sitz halten. Bei Inspektionen durch Inland Revenue / Companies Registry Pflicht-Vorlage binnen 30 Min. Wird typisch vom Company Secretary geführt."
    },
    "br": {
      "externalLinks": [
        {
          "label": "IRD Business Registration",
          "url": "https://www.ird.gov.hk/eng/tax/bre.htm"
        }
      ],
      "extendedNotes": [
        "Postanschrift IRD: Inland Revenue Department, GPO Box 132, Hong Kong",
        "BR-Certificate kommt 1-2 Wochen nach Incorporation per Brief, mit 1.-Jahres-Pflichtgebühr (HKD 250)."
      ],
      "description": "Pflicht-Anmeldung beim Inland Revenue Department (IRD). Gilt 1 Jahr (HKD 250) oder 3 Jahre (HKD 3.950)."
    },
    "bank": {
      "checklist": [
        "BR-Certificate",
        "Certificate of Incorporation",
        "Articles of Association",
        "Pass des Directors + Address Proof",
        "Geschäftsmodell-Beschreibung",
        "Vorhandene Verträge / Rechnungen (zur Substanz-Demo)"
      ],
      "externalLinks": [
        {
          "label": "Statrys",
          "url": "https://statrys.com"
        },
        {
          "label": "Airwallex",
          "url": "https://airwallex.com"
        },
        {
          "label": "Currenxie",
          "url": "https://currenxie.com"
        }
      ],
      "description": "Statrys, Airwallex, Currenxie sind 100 % remote möglich. HSBC, DBS, Standard Chartered verlangen persönliche Vorstellung in HK."
    },
    "tax-regime": {
      "checklist": [
        "STANDARD WEG (Two-Tiered): keine Antrag-Pflicht, automatisch, 8,25 % auf erste HKD 2 Mio. Profit, 16,5 % darüber",
        "Two-Tiered-Voraussetzung: keine Connected-Entity hat schon Two-Tiered angemeldet (gilt nur für eine Group-Entity)",
        "OFFSHORE-WEG: alle 4 Kriterien erfüllen, Vertrags-Unterschrift außerhalb HK, Customer/Supplier außerhalb HK, Operativer Decision-Making außerhalb HK, kein HK-Standort/Personal involved",
        "Offshore-Antrag: gleichzeitig mit erster Profits Tax Return einreichen (binnen 18 Monaten nach Gründung)",
        "Substanz-Dokumentation: alle Verträge mit Datum + Ort unterschrieben, Customer-Verträge mit non-HK-Fixierung, Logistik-Belege",
        "FSIE-Regime ab 2023: passive Einkünfte (Dividenden, Royalties, IP-Erträge, Disposal Gains) sind automatic gross, Befreiung nur mit ausreichender Substanz",
        "FSIE-Substanz: mind. 'adequate number' qualifizierte Mitarbeiter + 'adequate operating expenditure' in HK ODER 'outsourced' an HK-Service-Provider",
        "Bei Wahl Offshore: kein Two-Tiered möglich (nicht kombinierbar)"
      ],
      "externalLinks": [
        {
          "label": "IRD Two-Tiered Profits Tax",
          "url": "https://www.ird.gov.hk/eng/tax/bus_pft.htm"
        },
        {
          "label": "IRD Offshore Income Practice Note 39",
          "url": "https://www.ird.gov.hk/eng/tax/dipn.htm"
        },
        {
          "label": "FSIE Regime (Foreign-Sourced Income Exemption)",
          "url": "https://www.ird.gov.hk/eng/tax/fsie.htm"
        }
      ],
      "warning": "FSIE 2023 + Pillar 2 + IRD-Verschärfung → reine Mailbox-HK-Strategien funktionieren NICHT mehr. Echte Substanz (Mitarbeiter + Office + Operations) ist Pflicht.",
      "extendedNotes": [
        "Two-Tiered ist FAST IMMER der praktische Standard. Profite-Tax-Effekt: bei HKD 2M (~230k €) Profit zahlst du 8,25 % = HKD 165k (~19k €). Bei HKD 5M Profit: HKD 165k + (HKD 3M × 16,5 %) = HKD 660k (~76k €).",
        "Offshore-Status-Realität: SEHR schwer durchzubekommen seit IRD-Verschärfung 2018. Bearbeitungszeit 12-24 Monate. Bei Ablehnung: rückwirkend Standard-Steuersatz + ggf. Strafzahlung.",
        "FSIE-Regime ist SCHARF: passive Einkünfte (z.B. EU-/US-Dividenden) sind ohne 'Substantial Activity' (Mitarbeiter + Office in HK) zu 16,5 % besteuert, selbst wenn Source außerhalb HK.",
        "Substantial Activity FSIE: 'adequate' = abhängig von Aktivität-Größe. Trading-Company mit HKD 100M Sales: typisch 5+ Mitarbeiter. Holding-Company: 1-2 Mitarbeiter + Reg-Office reicht oft.",
        "Beispiel-Scenario aktive E-Commerce-Brand: Customers in DE/EU + Lieferung von China direkt → potenziell offshore. Praxis: schwer bei Audit-Skepsis durchzubekommen, lieber Two-Tiered nutzen.",
        "Beispiel-Scenario passive Holding: HK-Ltd hält Anteile an US-LLC → Dividenden via FSIE besteuerbar in HK ohne Substanz. Mit Substanz (1 HK-Mitarbeiter, Office): 0 % möglich.",
        "Pillar 2 (Global Minimum Tax 15 %): ab 2025 für Multinationals mit > 750M EUR Umsatz. Kleine HK-Ltds NICHT betroffen."
      ],
      "description": "HK-Profits-Tax-Regime hat 2 Optionen: Two-Tiered (8,25 % auf erste HKD 2M, 16,5 % darüber) ODER Offshore-Status-Antrag (0 % auf alle Profite mit Auslands-Source). FSIE-Regime seit 2023 für passive Einkünfte verschärft."
    },
    "audit": {
      "extendedNotes": [
        "Audit deckt: Profit & Loss, Balance Sheet, Cashflow, Notes",
        "Audit-Frist: jährlich, vor Profits Tax Filing",
        "Sleek / Osome / Hawksford bieten Audit-Services im Paket, ~HKD 8.000-15.000/Jahr für inaktive / kleine Firma"
      ],
      "description": "Pflicht jährlich für ALLE HK-Limiteds, durch HK-zertifizierten Auditor (CPA, Practising Certificate). Budget: HKD 12.000-25.000 für kleine Firmen, HKD 30.000+ für aktive Trading-Firmen."
    },
    "annual-return": {
      "externalLinks": [
        {
          "label": "Form NAR1",
          "url": "https://www.cr.gov.hk/en/forms/forms-companies.htm"
        }
      ],
      "extendedNotes": [
        "Frist: 42 Tage nach Anniversary-Date (sonst Strafgebühren bis HKD 8.700).",
        "CS macht das automatisch wenn aktiv, selbst-Filing nur wenn kein CS engagiert."
      ],
      "description": "Form NAR1 jährlich beim Companies Registry. Mit Anniversary-Date + Update Director/Shareholder/Address. HKD 105 Filing-Fee."
    },
    "director-salary": {
      "checklist": [
        "Decision: Director-Salary vs. Dividende, Salary erlaubt Pension-Beiträge + Personal Allowances, Dividende ist 0 % Tax",
        "Salary-Setup: Employment Contract zwischen HK-Ltd und Director (ja, Self-Contracts in HK erlaubt)",
        "Salary-Höhe: marktüblich für Director-Position (~HKD 30k-100k/Mon = ~3.500-12.000 €/Mon je nach Substanz)",
        "Form IR56B: Employer's Return jährlich bis 1. April einreichen, Detail aller Mitarbeiter (auch Director) mit Salary-Daten",
        "Form BIR60: Director's Personal Tax Return jährlich (typisch Mai-Juli verschickt vom IRD)",
        "Personal Allowances 2026: Basic Allowance HKD 132k + Married Allowance HKD 264k + Child Allowance HKD 130k/Kind",
        "Salaries-Tax-Berechnung: Salary minus Allowances = Net Chargeable Income → 2-17 % progressiv (oder 15 % Standard Rate, je nachdem was niedriger ist)",
        "Bei DE-Resident-Director: Salaries Tax in HK + ggf. DE-Steuer auf Welteinkommen + DBA-Anrechnung (HK-Steuer wird auf DE angerechnet)"
      ],
      "externalLinks": [
        {
          "label": "IRD Salaries Tax",
          "url": "https://www.ird.gov.hk/eng/tax/ind_pftax.htm"
        },
        {
          "label": "Form IR56B (Employer's Return)",
          "url": "https://www.ird.gov.hk/eng/pdf/ir56b.pdf"
        },
        {
          "label": "BIR60 (Individual Tax Return)",
          "url": "https://www.ird.gov.hk/eng/pdf/bir60.pdf"
        },
        {
          "label": "Salaries Tax Calculator",
          "url": "https://www.ird.gov.hk/eng/ese/st_comp_2425/stcfrm.htm"
        }
      ],
      "extendedNotes": [
        "Director-Salary-Rechnung: HKD 360k Jahres-Salary minus Basic Allowance 132k = 228k chargeable. Berechnung: 50k × 2 % + 50k × 6 % + 50k × 10 % + 78k × 14 % = 1k + 3k + 5k + 10,9k = ~20k HKD = ~9 % effektiv (~2.300 €/Jahr).",
        "Vergleich Dividende: 0 % Tax in HK + voll besteuert in DE als Kapitaleinkünfte (~26,375 % bei Abgeltungssteuer ODER Halbeinkünfte-Verfahren bei Holding).",
        "Salary > Dividende-Strategie: niedrige HK-Steuer (9 % effektiv) + DE-Anrechnung auf Lohn (ESt ~30-45 %) → Netto-Effekt deutlich günstiger als Dividende mit voller DE-KapErtragsteuer.",
        "MPF-Pflicht (Mandatory Provident Fund): bei HK-Resident-Director ab HKD 30k/Mon Pflicht-Beiträge (siehe MPF-Step). Bei non-Resident-Director typisch Befreiung beantragbar.",
        "Form IR56B Frist: 1. April jährlich (für vorangegangenes Jahr 1. April-31. März, HK Tax Year). Bei Versäumnis HKD 10k Strafe."
      ],
      "description": "Falls Director Gehalt aus HK-Ltd zieht: Salaries Tax (max. 17 %, oft niedriger durch Allowances). Director-Salary aus DE-Sicht ist günstiger als Dividende, weil HK-Salaries-Tax niedrig + DE-Anrechnung möglich. Form IR56B (Employer-Filing) jährlich Pflicht."
    },
    "mpf": {
      "checklist": [
        "Voraussetzung prüfen: HK-Resident-Mitarbeiter ≥ 18 Jahre + ≥ 60 Tage angestellt + Salary > HKD 30k/Jahr → MPF-Pflicht",
        "Bei non-HK-Resident-Director: typisch BEFREIT (Form MPF-S(P) für Anmeldung der Befreiung)",
        "MPF-Provider wählen, Manulife (Marktführer), AIA, HSBC, Sun Life. Vergleichen: Service Fee, Fund-Auswahl",
        "Employer registrieren: einmalige Anmeldung beim gewählten Provider",
        "Mitarbeiter-Setup: pro Mitarbeiter Konto eröffnen + Investment-Auswahl (typisch 5-15 Funds zur Wahl)",
        "Monatliche Beiträge: 5 % Employer + 5 % Employee, automatic Lastschrift",
        "Cap: max HKD 1.500/Mon Beitrag pro Seite (auf HKD 30k Salary-Cap)",
        "Bei Mitarbeiter-Austritt: MPF-Account bleibt, wird zu 'preserved account' bei MPFA",
        "Annual Reporting: Provider sendet Statements an Mitarbeiter + Employer"
      ],
      "externalLinks": [
        {
          "label": "MPFA (Authority)",
          "url": "https://www.mpfa.org.hk"
        },
        {
          "label": "Manulife MPF",
          "url": "https://www.manulife.com.hk/en/individual/mpf-orso.html"
        },
        {
          "label": "AIA MPF",
          "url": "https://www.aia.com.hk/en/our-products/mpf-orso"
        },
        {
          "label": "HSBC MPF",
          "url": "https://www.hsbc.com.hk/mpf/"
        }
      ],
      "extendedNotes": [
        "Strategischer Trick für Solo-Director: wenn DE-Resident-Director (kein HK-Resident), MPF-Befreiung beantragen → keine MPF-Beiträge nötig.",
        "Tax-Vorteil: MPF-Employer-Beiträge sind Profits-Tax-deductible (mindert HK-Tax). MPF-Employee-Beiträge sind Salaries-Tax-deductible (mindert Personal Tax).",
        "Bei realer HK-Substanz (z.B. 1-2 HK-Mitarbeiter für FSIE): MPF wird Pflicht → kalkuliere ~10 % Salary als zusätzliche Compliance-Kosten.",
        "Voluntary Contributions: über Pflicht-Beträge hinaus möglich, aber nicht Tax-deductible über bestimmte Schwelle.",
        "MPFA hat strenge Kontrollen, verspätete Beiträge: 5 % Strafzahlung pro Tag bis max. 25 %."
      ],
      "description": "Pflicht-Pension-Beitrag wenn HK-Resident-Mitarbeiter (inkl. Director) > HKD 30k Jahres-Salary haben. Beitrag: 5 % Employer + 5 % Employee, jeweils auf max. HKD 30k/Mon Salary (= max HKD 1.500/Mon Beitrag pro Seite). Provider: Manulife, AIA, HSBC, Sun Life."
    },
    "de-besteuerung": {
      "checklist": [
        "Mit deutschem StB sprechen (HK-/Asien-Erfahrung Pflicht)",
        "Substanz dokumentieren: Mitarbeiter, Büro, Geschäftsentscheidungen vor Ort",
        "Nicht-Mailbox-Status sichern",
        "DBA Deutschland-HK existiert seit 2011, Einkünfte werden meist in HK besteuert + DE-Anrechnung möglich",
        "Bei Holding-Strukturen: kompliziert, unbedingt mit StB",
        "AStG §8 prüfen: aktive Tätigkeit (Handel, Dienstleistung) = grundsätzlich keine Hinzurechnung",
        "AStG §7-14 prüfen: passive Einkünfte (Lizenz-Einnahmen, Zinsen) = Hinzurechnung wenn HK-Steuer < 25 %",
        "Substanz-Dokumentation jährlich für FA: Office-Mietvertrag, Personalliste, Board-Minutes mit HK-Datum"
      ],
      "warning": "Bei reinem Mailbox-HK-Setup ohne Substanz: BMF qualifiziert Sitz als DE → volle deutsche Besteuerung + Strafe wegen Steuerhinterziehung.",
      "description": "Hinzurechnungsbesteuerung §7-14 AStG: passive Einkünfte aus HK-Ltd werden in DE besteuert (~ 25 %). Aktive Tätigkeit + Substanz = Befreiung möglich."
    },
    "dissolution-hk": {
      "checklist": [
        "Voraussetzung: keine offenen Verbindlichkeiten + alle Mitglieder einverstanden + nicht in Auflösung-Verfahren",
        "Schritt 1: alle Vermögenswerte verteilen (Final Director Salary / Dividende)",
        "Schritt 2: Bank-Konto schließen (Statrys/Airwallex/HSBC, typisch 1-2 Wochen)",
        "Schritt 3: Final Audited Accounts vom CPA erstellen (Pflicht für IRD-Approval)",
        "Schritt 4: Final Profits Tax Return einreichen + alle offenen Steuern bezahlen",
        "Schritt 5: 'Notice of No Objection' beim IRD beantragen (HKD 270, 4-6 Wochen Bearbeitung)",
        "Schritt 6: Form NDR1 (Application for Deregistration) bei Companies Registry einreichen, HKD 420",
        "Schritt 7: Companies Registry veröffentlicht im 'HK Government Gazette', 3 Monate Einspruchs-Frist",
        "Schritt 8: nach 3 Monaten ohne Einspruch: Deregistration wird wirksam, Companies Registry sendet Bestätigung",
        "Schritt 9: alle Dokumente 7 Jahre archivieren (HK-Compliance + DE-Aufbewahrungsfrist)",
        "Schritt 10: Company Secretary kündigen, Reg-Address abmelden, MPF schließen falls aktiv"
      ],
      "externalLinks": [
        {
          "label": "Companies Registry Deregistration",
          "url": "https://www.cr.gov.hk/en/services/online/deregistration.htm"
        },
        {
          "label": "Form NDR1 (Deregistration)",
          "url": "https://www.cr.gov.hk/en/forms/forms-companies.htm"
        },
        {
          "label": "IRD Notice of No Objection",
          "url": "https://www.ird.gov.hk/eng/tax/bus_pft.htm"
        }
      ],
      "warning": "HK-Ltd nicht 'einfach liegen lassen'. Bei Inactive-LLC ohne Deregistration laufen Audit-Pflicht (HKD 8-25k/Jahr) + Annual Return (HKD 105+) + BR-Renewal (HKD 250) weiter, und CS-Service wenn aktiv.",
      "extendedNotes": [
        "Total-Timeline Deregistration: ~6-10 Monate (Audit + IRD-Approval + 3-Monats-Gazette-Period).",
        "Deregistration vs. Striking Off: 'Strike Off' ist behördlicher Akt (Companies Registry leitet ein bei Versäumnis). 'Deregistration' ist freiwillig vom Director initiiert. Deregistration ist die saubere Methode.",
        "Members' Voluntary Winding Up: nur bei aktiven Firmen mit komplexen Assets/Verbindlichkeiten, kostet HKD 30k-100k Anwalt + Liquidator. Nicht für 'Closed Shell-Firma'.",
        "Häufiger Fehler: 'Firma einfach nicht mehr nutzen reicht'. Companies Registry strikes off nach 2-3 Jahren Inactivity automatisch, aber Director bleibt für rückwirkende Schulden haftbar.",
        "Nach Deregistration: 20 Jahre kann Companies Registry Firma 'restore' lassen wenn Schulden auftauchen, Director ist nicht 'frei'.",
        "Pro-Tipp: Sleek/Osome/Hawksford bieten Komplett-Deregistration-Service ab HKD 5.000-10.000 (~600-1.200 €) inkl. Audit-Koordination."
      ],
      "description": "Falls HK-Ltd nicht mehr gebraucht: NICHT einfach laufen lassen, Annual-Report-Pflicht + Audit-Pflicht + BR-Renewal laufen sonst weiter. Zwei Wege: 'Deregistration' (schneller, billiger) ODER 'Members' Voluntary Winding Up' (formell, für aktive Firmen)."
    }
  },
  "dsgvo-shop": {
    "scope-check": {
      "checklist": [
        "Impressum: Name, Adresse, Kontakt, USt-ID, HRB, Geschäftsführer, ggf. Berufshaftpflicht",
        "Datenschutzerklärung: Art und Zweck der Datenverarbeitung, Cookies, Tracking-Tools, Empfänger, Speicherdauer, Betroffenen-Rechte",
        "AGB: Vertragsschluss, Lieferung, Zahlung, Eigentumsvorbehalt, Mängelhaftung, Datenschutz-Verweis",
        "Widerrufsbelehrung: 14 Tage Frist, Muster-Widerrufsformular, Wertersatz-Klausel",
        "Cookie-Banner: Opt-In für nicht-essentielle Cookies (Analytics, Ads, Tracking)",
        "AVV (Auftragsverarbeitungs-Verträge) mit ALLEN Drittanbietern (Shopify, Klaviyo, Meta, Google, etc.)",
        "Datenschutz-Folgenabschätzung (DSFA) bei Hochrisiko-Verarbeitung (z.B. Profiling, Tracking)"
      ],
      "warning": "Abmahn-Risiko bei fehlenden/fehlerhaften Pflicht-Texten: 1.500-5.000 € Erstkosten + Unterlassungserklärung. Wettbewerbszentrale + IDO-Verband sind aktiv."
    },
    "impressum": {
      "checklist": [
        "Name + Anschrift (bei GmbH/UG: HR-Adresse, kein Postfach!)",
        "Kontakt: Email + Telefonnummer (nicht nur Formular)",
        "Vertretungsberechtigte (Geschäftsführer)",
        "Handelsregister + HRB-Nummer + Registergericht",
        "USt-ID (sobald vorhanden)",
        "Bei Freiberufler: Berufsbezeichnung + Kammer + Berufshaftpflicht",
        "Inhaltlich Verantwortlicher (V.i.S.d.P.), typisch Geschäftsführer",
        "Online-Streitbeilegung-Link (EU-OS-Plattform): https://ec.europa.eu/consumers/odr/",
        "Hinweis Verbraucherstreitbeilegung: nicht teilnahmebereit ODER teilnahmebereit + Schlichter angeben"
      ],
      "externalLinks": [
        {
          "label": "eRecht24 Impressum-Generator (gratis)",
          "url": "https://www.e-recht24.de/impressum-generator.html"
        },
        {
          "label": "IT-Recht Kanzlei Generator",
          "url": "https://www.it-recht-kanzlei.de"
        },
        {
          "label": "Trusted Shops Impressum-Service",
          "url": "https://www.trustedshops.de"
        }
      ],
      "extendedNotes": [
        "Pflicht-Position: 'gut sichtbar, jederzeit erreichbar, leicht erkennbar', IMMER im Footer + 1-Klick-Link von jeder Seite.",
        "Häufiger Abmahn-Grund: fehlende oder unleserliche USt-ID, fehlende Rechtsform-Angabe ('XYZ' statt 'XYZ GmbH').",
        "Bei mehreren Marken/Shops gleicher Firma: 1 Impressum reicht, aber jeder Shop muss sein eigenes verlinken."
      ]
    },
    "datenschutz": {
      "checklist": [
        "Verantwortlicher (mit Kontakt) + ggf. DSB",
        "Liste aller verarbeiteter Daten + Zwecke + Rechtsgrundlagen (Art. 6 DSGVO)",
        "Speicherdauer pro Datenart",
        "Empfänger/Auftragsverarbeiter (Shopify, Klaviyo, Meta, Google, Stripe, etc.)",
        "Datenübertragung in Drittländer (USA-Cookies → EU-US Data Privacy Framework Hinweis)",
        "Betroffenen-Rechte (Auskunft, Löschung, Widerspruch, Beschwerde)",
        "Cookie-Banner mit 3 Auswahl-Buttons: 'Alle akzeptieren' / 'Nur essentiell' / 'Auswahl' (kein Dark Pattern)",
        "Cookie-Setzung NUR nach Opt-In, Pre-Checked Boxes verboten (EuGH 2019)",
        "Tracking-Tools (Meta-Pixel, GA4, TikTok-Pixel) müssen Consent-gated sein",
        "Newsletter: Double-Opt-In Pflicht + Bestätigungs-Email mit Bestätigungs-Link"
      ],
      "externalLinks": [
        {
          "label": "eRecht24 Datenschutz-Generator",
          "url": "https://www.e-recht24.de/muster-datenschutzerklaerung.html"
        },
        {
          "label": "Borlabs Cookie (DE-Standard)",
          "url": "https://de.borlabs.io/borlabs-cookie/"
        },
        {
          "label": "Cookiebot",
          "url": "https://www.cookiebot.com/de/"
        },
        {
          "label": "Usercentrics CMP",
          "url": "https://usercentrics.com"
        },
        {
          "label": "BfDI Datenschutz-Hinweise",
          "url": "https://www.bfdi.bund.de"
        }
      ],
      "warning": "Cookie-Banner ohne 'Reject All'-Button auf gleicher Ebene wie 'Accept All' = Dark Pattern = Bußgeld bis 4 % Jahresumsatz. EuGH Urteil + DSK-Beschluss 2022."
    },
    "agb": {
      "checklist": [
        "Geltungsbereich + Vertragspartner",
        "Vertragsschluss-Mechanismus (Bestellung = Angebot, Bestätigungsmail = Annahme)",
        "Lieferung + Versandkosten + Lieferzeit",
        "Zahlungsbedingungen + akzeptierte Zahlungsarten",
        "Eigentumsvorbehalt bis vollständiger Zahlung",
        "Mängelhaftung + Gewährleistung 2 Jahre (B2C nicht abdingbar!)",
        "Speicherung des Vertragstextes",
        "Streitbeilegung + Erfüllungsort + Gerichtsstand",
        "Schlussbestimmung (salvatorische Klausel, Schriftform)"
      ],
      "externalLinks": [
        {
          "label": "Trusted Shops AGB-Service",
          "url": "https://www.trustedshops.de/services/legal-products/"
        },
        {
          "label": "IT-Recht Kanzlei AGB-Hosting",
          "url": "https://www.it-recht-kanzlei.de"
        },
        {
          "label": "Händlerbund AGB-Service",
          "url": "https://www.haendlerbund.de"
        }
      ],
      "extendedNotes": [
        "Trusted Shops AGB-Service hat Update-Garantie: bei Gesetzes-Änderung automatische Anpassung. Bei Custom-Anwalts-AGB Pflicht zur jährlichen Review (~300-500 €).",
        "Häufige unwirksame Klauseln: 'Eigentum nach voller Bezahlung' (OK) vs. 'Verfallklausel bei verspäteter Zahlung' (oft unwirksam) vs. 'Garantieausschluss B2C' (UNWIRKSAM)."
      ],
      "description": "Nicht gesetzlich vorgeschrieben aber dringend empfohlen, regelt Vertragsschluss, Lieferung, Zahlung, Mängelhaftung, Datenschutz-Verweis. Bei B2C zusätzlich strenge AGB-Kontrolle (§§307-309 BGB)."
    },
    "widerruf": {
      "checklist": [
        "Korrekte gesetzliche Muster-Widerrufsbelehrung (Anlage 2 EGBGB) verwenden",
        "Frist 14 Tage ab Erhalt der Ware (bei mehreren Teil-Lieferungen: ab letztem Paket)",
        "Belehrung muss in Textform vor/spätestens bei Vertragsabschluss + nochmal nach Bestellung per Email",
        "Muster-Widerrufsformular (Anlage 2B EGBGB), Pflicht-Beilage",
        "Wertersatz-Klausel: Verlust durch Nutzung über Prüfungsumfang hinaus",
        "Ausnahmen ankreuzen: Hygiene-Artikel (entsiegelt), individuell angefertigt, schnell verderblich",
        "Bei Dienstleistungen: Sonder-Klauseln Beginn vor Frist-Ablauf"
      ],
      "externalLinks": [
        {
          "label": "BMJ Muster-Widerrufsbelehrung",
          "url": "https://www.gesetze-im-internet.de/eginbgb/Anlage_2.html"
        },
        {
          "label": "eRecht24 Widerrufs-Generator",
          "url": "https://www.e-recht24.de/widerrufsbelehrung-generator.html"
        }
      ],
      "warning": "Falsche / fehlende Widerrufsbelehrung: Frist verlängert sich auf 12 Monate + 14 Tage. Plus Abmahn-Risiko 1.000-2.500 €.",
      "description": "§312g BGB, 14 Tage Widerrufsrecht für B2C-Fernabsatz. Pflicht: rechtzeitige + korrekte Belehrung VOR Vertragsabschluss + Muster-Widerrufsformular."
    },
    "avv": {
      "checklist": [
        "Liste ALLER Drittanbieter erstellen (Shopify, Klaviyo, Meta-Pixel, GA4, Stripe, PayPal, Sendcloud, Trustpilot, etc.)",
        "Bei jedem Anbieter: AVV im Account / DSGVO-Center finden + akzeptieren",
        "AVV digital signieren / akzeptieren (Shopify: 'Settings → Privacy → DPA' / Klaviyo: 'Settings → Legal' / Meta: Business-Manager)",
        "AVV-Kopien archivieren (PDF + Cloud-Backup)",
        "Auftragsverarbeitungs-Verzeichnis (Art. 30 DSGVO Pflicht ab 250 MA, aber empfohlen für ALLE)",
        "Bei US-Anbietern: TIA (Transfer Impact Assessment) zusätzlich nötig seit Schrems II"
      ],
      "externalLinks": [
        {
          "label": "Shopify DPA",
          "url": "https://www.shopify.com/legal/dpa"
        },
        {
          "label": "Klaviyo DPA",
          "url": "https://www.klaviyo.com/legal/dpa"
        },
        {
          "label": "Meta Business DPA",
          "url": "https://www.facebook.com/legal/terms/dataprocessing"
        },
        {
          "label": "Google Ads DPA",
          "url": "https://privacy.google.com/businesses/processorterms/"
        },
        {
          "label": "Stripe DPA",
          "url": "https://stripe.com/legal/dpa"
        }
      ],
      "description": "Für JEDEN Drittanbieter, der personenbezogene Daten verarbeitet (Hosting, Email, Analytics, Ads, Payment, CRM, etc.), Pflicht-AVV mit dem Anbieter."
    },
    "abmahn-vermeidung": {
      "checklist": [
        "Mitgliedschaft in Schutz-Verband (Trusted Shops / Händlerbund), bekommen automatische Updates + Anwalt im Falle einer Abmahnung",
        "Jährlicher Self-Audit (Checkliste durch alle Pflicht-Texte)",
        "Newsletter-Subscription bei eRecht24 / IT-Recht Kanzlei (Updates zu neuen Pflichten)",
        "Pre-Submission Test mit DSGVO-Scanner (z.B. Trusted-Shops-Check, GDPR-Check.de)",
        "Bei Abmahnung: NICHT direkt unterschreiben, immer Anwalt prüfen lassen (modifizierte Unterlassungserklärung)"
      ],
      "externalLinks": [
        {
          "label": "Trusted Shops Mitgliedschaft",
          "url": "https://www.trustedshops.de/shopbetreiber/"
        },
        {
          "label": "Händlerbund",
          "url": "https://www.haendlerbund.de"
        },
        {
          "label": "Hiscox Abmahn-Versicherung",
          "url": "https://www.hiscox.de"
        }
      ],
      "extendedNotes": [
        "Häufigste Abmahn-Themen 2025/26: 1) Cookie-Banner-Mängel (Reject-All fehlt), 2) Datenschutzerklärung unvollständig (TIA fehlt), 3) Marketing-Einwilligung nicht doppelt opt-in, 4) USt-ID-Falschangaben, 5) Widerrufsbelehrung formal-Fehler, 6) Marketplace-Unterschiede zwischen DE/EU-Versionen.",
        "Pro-Tipp: Trusted Shops 'Käufersiegel' ist nicht nur Trust-Badge, sondern enthält Abmahn-Schutz + jährliches Audit + Anwalt-Hotline. ROI ab 2-3 Abmahnungen pro Jahr ist gegeben."
      ],
      "description": "DE hat aktive Abmahn-Industrie (Wettbewerbszentrale, IDO-Verband, Anwälte). Pro-aktiver Schutz spart 4-stellige Beträge."
    }
  },
  "gpsr-compliance": {
    "scope-check": {
      "checklist": [
        "Verbraucher-Produkt? Ja → GPSR. (B2B-only mit 'professional use' Hinweis = ggf. nicht)",
        "EU-Markt? Verkauf an EU-Verbraucher = ja, auch von außerhalb",
        "Kategorie ausgenommen? Lebensmittel/Pharma/Tiere/Pflanzen → eigene Verordnungen, nicht GPSR",
        "Andere CE-Verordnung relevant? (z.B. CE-Spielzeug 2009/48, EMV 2014/30, RED 2014/53), GPSR gilt PARALLEL als 'Catch-all'",
        "Alle Verkaufs-Kanäle prüfen: eigener Shop + Amazon + Kaufland + eBay + Etsy + soziale Plattformen"
      ],
      "externalLinks": [
        {
          "label": "GPSR Volltext (EU 2023/988)",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023R0988"
        },
        {
          "label": "EU Commission GPSR Q&A",
          "url": "https://commission.europa.eu/business-economy-euro/product-safety-and-requirements_en"
        }
      ],
      "warning": "Verstöße seit 13.12.2024: Bußgelder bis 4 % Jahresumsatz, Verkaufsverbot, Marketplace-Listing-Sperrung. Amazon hat seit 2025 GPSR-Erfüllungs-Check eingebaut."
    },
    "responsible-person": {
      "checklist": [
        "Als EU-Hersteller: du selbst bist Responsible Person, keine externe nötig",
        "Als EU-Importeur: dein EU-Firmensitz reicht",
        "Als Non-EU-Seller (UK/US/HK/CN): Pflicht-Bestellung externe Responsible Person",
        "Service-Auswahl: Vergleich Pricing + Sprachen + Marketplace-Coverage",
        "Vertrag muss enthalten: Konformitäts-Prüfung-Pflicht, Aufbewahrung Tech-Doku 10 Jahre, Korrektur-Maßnahmen",
        "Adresse + Name + Kontakt der Responsible Person auf JEDEM Produkt-Listing + Verpackung anzeigen"
      ],
      "externalLinks": [
        {
          "label": "EU Responsible Person (eurp.eu)",
          "url": "https://eurp.eu"
        },
        {
          "label": "Authorised Representative Service",
          "url": "https://ars-eu.com"
        },
        {
          "label": "Belysse EU-RP",
          "url": "https://www.belysse.eu"
        },
        {
          "label": "Avask GPSR Service",
          "url": "https://www.avaskgroup.com"
        }
      ],
      "extendedNotes": [
        "Service-Pricing 2026: eurp.eu ~30 €/Mon flat, ARS-EU ~50 €/Mon, Belysse 80-120 €/Mon (Premium-Service mit Recall-Hilfe), Avask ~60 €/Mon.",
        "Eine Responsible Person kann mehrere Hersteller/Marken vertreten, kostenoptimierung möglich.",
        "Marketplace-Trick: Amazon/eBay/Kaufland akzeptieren Responsible Person nur wenn sie im EU-Verifizierten-Verzeichnis hinterlegt ist. Vor Auswahl prüfen."
      ]
    },
    "technical-doc": {
      "checklist": [
        "Produkt-Beschreibung + Identifikation (Modell-Nummer, Bilder, Materialien)",
        "Risk Assessment (Risiko-Kategorie + Vermeidungs-Maßnahmen + Restrisiken)",
        "Anwendung relevanter EU-Normen (z.B. EN 71 für Spielzeug, EN 60598 für Leuchten)",
        "Test-Berichte vom Labor (wenn anwendbar, z.B. CE-EMV-Test bei Elektronik)",
        "Konformitätserklärung (DoC) mit Verweis auf alle Normen",
        "Bedienungsanleitung in DE + Sprache des Verkaufs-Markts",
        "Warn-Hinweise + Sicherheits-Symbole",
        "Aufbewahrung: 10 Jahre nach Inverkehrbringen (auch nach Geschäftsaufgabe)"
      ],
      "extendedNotes": [
        "Risk-Assessment-Standard: ISO 31000 oder ISO 12100 (für Maschinen). Bei einfachen Produkten reicht oft eine 1-seitige Risiko-Matrix.",
        "Test-Labore Sweet-Spot: TÜV Süd (Premium, München-Sitz), DEKRA (Mittelfeld, breit aufgestellt), SGS (international). Pre-Test-Quote-Anfrage immer vergleichen.",
        "Pro-Tipp: Tech-Doku als modulare Vorlage anlegen (1 Master pro Produkt-Familie + Anpassung pro Variante) statt jedes Produkt von Null."
      ]
    },
    "risk-assessment": {
      "checklist": [
        "Schritt 1: Bestimmungsgemäße Anwendung definieren (für wen + wie + wo)",
        "Schritt 2: Vorhersehbarer Missbrauch identifizieren (Kinder, Senioren, ungewöhnliche Umstände)",
        "Schritt 3: Gefährdungs-Analyse (mechanisch, elektrisch, chemisch, ergonomisch, brand)",
        "Schritt 4: Risiko-Bewertung (Schwere × Wahrscheinlichkeit) → Risiko-Matrix",
        "Schritt 5: Risiko-Minderung durch Konstruktion / Schutz-Maßnahmen / Warnhinweise (in dieser Reihenfolge!)",
        "Schritt 6: Restrisiko dokumentieren + Warnhinweise im Listing + Verpackung + Anleitung",
        "Schritt 7: Test-Verifikation der Maßnahmen (intern oder Labor)",
        "Schritt 8: Dokumentation in der Tech-Doku ablegen"
      ],
      "externalLinks": [
        {
          "label": "EU Risk Assessment Guide",
          "url": "https://commission.europa.eu/business-economy-euro/product-safety-and-requirements_en"
        },
        {
          "label": "ISO 12100 (Maschinen-Sicherheit)",
          "url": "https://www.iso.org/standard/51528.html"
        }
      ],
      "warning": "Bei Schaden-Eintritt: ohne dokumentiertes Risk Assessment volle Produkthaftung (Strict Liability §1 ProdHaftG). MIT dokumentiertem RA + Warnhinweisen: Mitverschulden-Hebel.",
      "description": "Pflicht-Bewertung: welche Risiken hat das Produkt im normalen + missbräuchlichen Gebrauch? Welche Maßnahmen mindern sie? Was bleibt als Restrisiko (→ Warnhinweis)?"
    },
    "recall-system": {
      "checklist": [
        "Customer-Datenbank für Tracking (wer hat welches Produkt + Charge gekauft), typisch via Email/Order-DB",
        "Charge-/Seriennummern-System einrichten (Pflicht bei vielen Produkten ab 2024)",
        "Recall-Communication-Template (Email + Webseiten-Banner + Marketplace-Buyer-Notification)",
        "Behörden-Meldung-Pfad: BAuA / Safety-Gate-EU-Portal Account vorbereiten",
        "Refund/Replacement-Logistik (Retoure-Adresse, Erstattungs-Prozess)",
        "Recall-Versicherung evaluieren, typisch 200-500 €/Jahr für mittlere D2C-Brands",
        "Erste 24h Krisenplan: Wer informiert wen? Eskalations-Pfad?"
      ],
      "externalLinks": [
        {
          "label": "EU Safety Gate (RAPEX-Nachfolger)",
          "url": "https://ec.europa.eu/safety-gate-alerts/"
        },
        {
          "label": "BAuA Produktsicherheitsportal",
          "url": "https://www.baua.de/DE/Themen/Anwendungssichere-Chemikalien-und-Produkte/Produktsicherheit/"
        }
      ],
      "extendedNotes": [
        "Frist Behörden-Meldung: 2 Werktage nach Kenntnis (Art. 20 GPSR). Bei Verspätung: Bußgeld zusätzlich zur Recall-Pflicht.",
        "Recall-Häufigkeit DACH 2024: ~3.500 Produkt-Recalls/Jahr (BAuA-Statistik), deutlich gestiegen seit GPSR.",
        "Pro-Tipp: jährlicher 'Recall-Drill' (Test-Szenario), wer macht was, wie lange dauert es, fehlen Daten? Zeigt Lücken auf vor dem Ernstfall."
      ],
      "description": "Art. 14 GPSR: bei Sicherheits-Mangel Pflicht zur Korrektur-Maßnahme + Behörden-Meldung binnen 2 Werktagen. Recall-Plan vorbereiten BEVOR ein Vorfall eintritt."
    },
    "marketplace-implications": {
      "checklist": [
        "Amazon: 'Compliance Reference Section' im Listing-Backend ausfüllen, Responsible Person + EU-Adresse",
        "Kaufland: Hersteller-Daten vollständig + Responsible Person via Mirakl-Connector setzen",
        "eBay: 'Produktinformationen' → 'Hersteller'-Feld + EU-Verantwortlichen-Adresse",
        "Etsy: 'Listing-Compliance' Bereich seit 2024, Responsible Person Pflicht für EU-Versand",
        "Bilder + Hauptbild prüfen: Warnhinweise auf Verpackung sichtbar?",
        "Listing-Beschreibung: Sicherheitshinweise + Anwendungs-Beschränkungen integriert?",
        "DoC (Konformitätserklärung) als PDF-Anhang oder Link zu eigener Seite mit DoC"
      ],
      "externalLinks": [
        {
          "label": "Amazon GPSR-Hilfe",
          "url": "https://sellercentral.amazon.de/help"
        },
        {
          "label": "Kaufland GPSR-Anforderungen",
          "url": "https://verkaeufer.kaufland.de"
        },
        {
          "label": "eBay GPSR-Compliance",
          "url": "https://www.ebay.de"
        }
      ],
      "warning": "Amazon GPSR-Sperre: Listing wird ohne Vorwarnung deaktiviert wenn Pflicht-Felder fehlen. Reaktivierung dauert 5-15 Tage = Sales-Verlust.",
      "description": "Marketplace-Plattformen haben ab 13.12.2024 GPSR-Compliance-Check eingebaut. Listings ohne Responsible Person + Konformitätserklärung werden gesperrt."
    }
  },
  "oss-anmeldung": {
    "schwelle-check": {
      "checklist": [
        "EU-grenzüberschreitende B2C-Verkäufe pro Jahr berechnen (kumuliert)",
        "Schwellenwert 10.000 € überschritten? Pflicht zur Anmeldung im Folge-Quartal",
        "Unter 10.000 €: Wahlrecht, DE-USt anwenden ODER OSS freiwillig",
        "Marketplace-Verkäufe (Amazon/Kaufland) separat behandeln (Marketplace-Facilitator-Rule)",
        "B2B-Verkäufe NICHT OSS-relevant (Reverse-Charge anwenden)",
        "Digitale Dienstleistungen (SaaS, eBooks), OSS-Schema separat (One-Stop-Shop-Union OSS)",
        "Drittländer-Verkäufe (CH, UK, US, etc.): NICHT OSS, separate Behandlung"
      ],
      "externalLinks": [
        {
          "label": "BZSt OSS-Portal",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/UStOSS/ustoss_node.html"
        },
        {
          "label": "EU OSS-Q&A",
          "url": "https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-taxation_en"
        }
      ],
      "warning": "Schwellen-Überschreitung im Q3 = OSS-Pflicht ab Q4. Rückwirkende USt-Korrektur in betroffenen EU-Ländern wenn nicht gemeldet (komplex + teuer)."
    },
    "oss-antrag": {
      "checklist": [
        "ELSTER-Account vorhanden (sonst Antrag dauert 2-4 Wochen für Aktivierung)",
        "USt-ID + Steuernummer parat",
        "Bankverbindung der Firma + IBAN für SEPA-Lastschrift",
        "Im BZSt-Portal: 'OSS-EU-Regelung' wählen → Stamm-Daten ausfüllen",
        "Geschäftsfeld + voraussichtlicher EU-Umsatz angeben",
        "Bestätigungsbescheid abwarten (per Brief + im Portal)",
        "OSS-Status aktiv ab dem Quartal nach Antrag (z.B. Antrag 15.10. → aktiv ab 1.1.)",
        "Bei Marketplace-Anbietern (Shopify/Amazon) OSS-Status hinterlegen"
      ],
      "externalLinks": [
        {
          "label": "BZSt Online-Portal",
          "url": "https://www.elsteronline.de/eportal/"
        },
        {
          "label": "BZSt OSS-Antragsformular",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/UStOSS/Antrag/antrag_node.html"
        }
      ],
      "extendedNotes": [
        "Kein nachträglicher Wechsel innerhalb des Jahres möglich, wenn du OSS aktivierst, gilt es für das ganze Quartal in dem es aktiviert wurde + alle Folgequartale.",
        "Bei Falsch-Anmeldung: BZSt schickt Korrektur-Aufforderung. Korrekturfrist 14 Tage, dann automatische Strafgebühr."
      ]
    },
    "ust-saetze": {
      "checklist": [
        "USt-Sätze 2026 pro EU-Land in Shopify/Amazon konfigurieren",
        "Standard-Sätze: AT 20 %, BE 21 %, CZ 21 %, DE 19 %, DK 25 %, ES 21 %, FI 25,5 %, FR 20 %, GR 24 %, IE 23 %, IT 22 %, NL 21 %, PL 23 %, PT 23 %, SE 25 %",
        "Reduzierte Sätze (Lebensmittel, Bücher, Medikamente): pro Land prüfen",
        "Digitale Produkte: gleicher Satz wie physisch im Käufer-Land",
        "Kindersitze, Bücher, einige Lebensmittel: oft reduzierter Satz im Zielland",
        "Ausnahme Marketplace-Facilitator: Amazon/eBay/Etsy ziehen die USt selbst ein → für DICH 0 % USt-Pflicht in OSS"
      ],
      "externalLinks": [
        {
          "label": "EU USt-Sätze-Übersicht (offiziell)",
          "url": "https://taxation-customs.ec.europa.eu/customs-4/calculation-customs-duties/customs-tariff/vat-rates_en"
        },
        {
          "label": "Shopify EU-USt-Setup",
          "url": "https://help.shopify.com"
        }
      ]
    },
    "marketplace-rolle": {
      "checklist": [
        "Amazon: Steuer-Behandlung im Settings → 'Marketplace Tax Collection' aktiv → Amazon zieht USt ein",
        "Kaufland: ebenfalls Marketplace-Facilitator seit 2021, du bekommst NETTO-Auszahlung",
        "eBay: Marketplace-Facilitator nur für USA (seit 2019). EU: Verkäufer behält USt-Verantwortung → muss in OSS deklariert werden",
        "Etsy: Marketplace-Facilitator für EU seit 2021",
        "Buchhaltung: Marketplace-Verkäufe in eigener BWA-Position 'Marketplace-Facilitator-Sales' getrennt",
        "OSS-Meldung: NUR direkte Verkäufe (eigener Shop, Wholesale) eintragen",
        "Bei Misch-Sortiment: pro Quartal Marketplace-Bericht herunterladen + nicht-Marketplace-Verkäufe extrahieren"
      ],
      "warning": "Häufiger Fehler: Marketplace-Verkäufe DOCH in OSS deklarieren → Doppelt-Versteuerung. Marketplace-Plattform hat schon abgeführt.",
      "description": "Bei Verkäufen über Amazon/eBay/Kaufland/Etsy ziehen die Plattformen die USt im Käufer-Land ein. Du gibst in OSS NUR direkte Shopify-/Eigenshop-Verkäufe an, NICHT die Marketplace-Verkäufe."
    },
    "quartals-meldung": {
      "checklist": [
        "Q-Daten extrahieren: pro EU-Land getrennte Summe + USt-Satz + USt-Betrag",
        "Aus Shopify/eigenem Shop: Bericht 'EU-Verkäufe nach Land' herunterladen",
        "Marketplace-Sales NICHT eintragen (siehe vorigen Step)",
        "BZSt-Portal: pro Land eine Zeile = Land + Netto + USt-Satz + USt-Betrag",
        "Korrekturen vorheriger Quartale: separate Korrektur-Sektion",
        "Total-USt zur Zahlung berechnet → SEPA-Lastschrift oder Überweisung",
        "Frist 30. des Folgemonats nach Quartal-Ende (kein Aufschub möglich)",
        "Bei Versäumnis: Säumniszuschlag 1 % pro Monat + automatische Mahnung"
      ],
      "externalLinks": [
        {
          "label": "BZSt OSS-Meldung",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/UStOSS/Erklaerung/erklaerung_node.html"
        }
      ],
      "extendedNotes": [
        "OSS-Filing-Tools: Lexoffice + Easybill haben automatische OSS-Reports. sevDesk seit 2024 ebenfalls. Reduziert manuelle Aufwand auf 15 min pro Quartal.",
        "Auf Anfrage des Auslands-Finanzamts: BZSt leitet die OSS-Daten an die jeweilige nationale Behörde weiter, du musst nicht direkt mit denen kommunizieren."
      ],
      "description": "OSS-Meldung ist quartalsweise: 30.04. (Q1), 31.07. (Q2), 31.10. (Q3), 31.01. (Q4 Folgejahr). Online im BZSt-Portal mit zugleich-Zahlung."
    },
    "retoure-handling": {
      "checklist": [
        "Bei Retoure: dem Kunden Brutto-Betrag (inkl. lokaler USt) erstatten",
        "Refund in Shopify/Amazon-Backend dokumentiert",
        "In nächster OSS-Meldung: 'Korrektur' der vorigen Quartal-Meldung",
        "Korrektur-Format: gleiche Land/Satz-Zeile, mit negativem Betrag (oder Korrektur-Spalte)",
        "Bei Cross-Quartal-Retoure (Q1-Verkauf, Q2-Retoure): Korrektur in Q2-Meldung",
        "Buchhaltung: Erträge + USt-Schuld minder-buchen"
      ],
      "description": "Retoure-Behandlung: Brutto-Refund inkl. USt → Korrektur in der nächsten OSS-Meldung des selben oder Folge-Quartals."
    },
    "common-issues": {
      "warning": "BZSt führt seit 2024 verstärkt Stichproben-Audits durch. Bei Diskrepanz zwischen Shop-Daten + OSS-Meldung: Nachforderung + Strafzuschlag bis 10 %.",
      "extendedNotes": [
        "Problem 1: Marketplace-Sales doppelt deklariert → Doppelte USt-Last. Lösung: Marketplace-Bericht herunterladen + getrennt-tracken.",
        "Problem 2: Falsche USt-Sätze (z.B. Bücher 7 % statt 5 % im Zielland). Lösung: pro Q neu prüfen, lokale Satz-Updates ankündigen sich oft 6 Monate vorher.",
        "Problem 3: B2B-Verkäufe in OSS gemeldet → falsch (sollte Reverse-Charge mit XI-Nummer-Validierung). Lösung: B2B vom OSS ausschließen, Reverse-Charge-Workflow.",
        "Problem 4: Schwellen-Überschreitung verspätet bemerkt. Lösung: monatliches Tracking mit Alert ab 8.000 € (80 %).",
        "Problem 5: Drittländer-Verkäufe (CH/UK) versehentlich in OSS. Lösung: nur EU-27 in OSS, separate USt-Behandlung pro Drittland (CH-MwSt-Pflicht ab 100k CHF, UK-VAT-Reg ab £85k).",
        "Problem 6: Kein OSS-konformes Tool. Lösung: Lexoffice / Easybill / sevDesk OSS-Modul aktivieren, Kosten 0-10 €/Mon zusätzlich."
      ],
      "description": "Pitfalls bei OSS-Setup + häufige BZSt-Korrektur-Aufforderungen."
    }
  },
  "pan-eu-fba": {
    "modus-wahl": {
      "checklist": [
        "Aktuelle EU-Verkäufe pro Land der letzten 6 Monate aus Seller Central exportieren",
        "ROI-Kalkulation: Pan-EU spart 15-25 % FBA-Fees + Prime-Boost vs. USt-Setup-Kosten in 6 Ländern",
        "Prüfen: Hauptkunden-Länder konzentriert oder verteilt? Bei Konzentration auf 2-3 Länder: gezielte Einzel-Reg statt Pan-EU",
        "Modus für die nächsten 12 Monate festlegen (Wechsel ist möglich aber aufwendig)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Pan-EU FBA Hilfe",
          "url": "https://sellercentral.amazon.de/help"
        }
      ],
      "extendedNotes": [
        "EFN (Standard): Lager nur in DE, Verkauf nach EU mit höheren Versandkosten + längerer Lieferzeit. Vorteil: nur 1 USt-Registrierung (DE) + OSS.",
        "Pan-EU: Amazon verteilt Inventory automatisch auf 7 Länder (DE/UK/FR/IT/ES/NL/PL). Vorteil: Prime-Versand in alle Länder + 25 % niedrigere FBA-Fees. Nachteil: USt-Registrierung in 6 zusätzlichen Ländern Pflicht.",
        "CEE (DE+PL+CZ): Mid-Tier-Option. USt-Reg nur DE + PL + CZ. Schnellerer EU-Versand als EFN, weniger komplex als Pan-EU.",
        "Sweet-Spot: bei < 500k € EU-Umsatz/Jahr → EFN + OSS. Bei 500k-2M € → CEE. Ab 2M € → Pan-EU.",
        "Brexit-Auswirkung: UK ist NICHT mehr in Pan-EU enthalten, separate Pflicht-Registrierung + Setup für Amazon UK."
      ]
    },
    "ust-registrierungen": {
      "checklist": [
        "DE USt-ID: typisch schon vorhanden (Standardfall)",
        "UK VAT: post-Brexit Pflicht-Reg ab £85k Umsatz (UK Gov Portal, ~6-8 Wochen)",
        "FR Numéro de TVA: mit Fiscal-Representative (Pflicht für Non-FR), ~6-12 Wochen",
        "IT Partita IVA: mit Fiscal-Representative, ~3-6 Monate (langsamster Prozess)",
        "ES NIF-IVA: mit Fiscal-Representative, ~6-10 Wochen",
        "NL BTW: relativ schnell, ~4-6 Wochen",
        "PL NIP-EU: ~4-6 Wochen",
        "Alle USt-IDs in Amazon Seller Central → 'Tax Settings' eintragen",
        "Bei Pan-EU-Aktivierung: Amazon prüft Vollständigkeit der USt-IDs"
      ],
      "externalLinks": [
        {
          "label": "Avalara EU VAT Service",
          "url": "https://www.avalara.com/eu/"
        },
        {
          "label": "Hellotax",
          "url": "https://hellotax.com/de/"
        },
        {
          "label": "AVASK",
          "url": "https://www.avaskgroup.com"
        },
        {
          "label": "TaxDoo (DE)",
          "url": "https://taxdoo.com/de/"
        }
      ],
      "warning": "Filing-Versäumnis in einem Land = Strafgebühr (typisch 250-2.500 € pro Versäumnis) + Verzugszinsen. Bei wiederholten Verstößen: Listing-Sperre durch Marketplace.",
      "extendedNotes": [
        "Service-Anbieter-Vergleich 2026: Avalara (Premium, US-Konzern), Hellotax (DE-fokussiert, günstig), AVASK (UK-fokussiert), TaxDoo (DE-Mid-Tier).",
        "Pricing-Beispiel Pan-EU 6 Länder: Avalara ~6.000-9.000 €/Jahr · Hellotax ~3.500-5.000 €/Jahr · AVASK ~4.000-6.000 €/Jahr.",
        "DIY-Risiko: pro Land separate Anmeldung + monatliche/quartalsweise Filings + lokale Sprach-Korrespondenz. Sweet-Spot DIY: nur 1-2 zusätzliche Länder."
      ]
    },
    "lager-aktivierung": {
      "checklist": [
        "Im Seller Central: 'Inventory → Pan-European FBA → Aktivieren'",
        "Bestätigung der USt-IDs in allen 6 Pan-EU-Ländern",
        "Inventory-Placement-Service (IPS) optional buchen, Amazon optimiert Lager-Standorte",
        "Erste FBA-Sendung an DE-Lager senden → Amazon verteilt automatisch",
        "Bei spezifischen Produkten: 'NIE in Land X' (z.B. NL bei diätetischen Lebensmitteln) → Block-Setting",
        "Inventory-Verteilung via 'Stranded Inventory Report' überwachen",
        "Bei Prime-Boost: Lieferung in alle 7 Länder = Best-Seller-Rang-Vorteil + höherer Buy-Box-Anteil"
      ],
      "extendedNotes": [
        "FBA-Fees Pan-EU: ~25 % günstiger als EFN-grenzüberschreitend (lokales Lager = lokaler Versand). Beispiel: BTC-Versand DE→FR via EFN ~6 €, via Pan-EU ~3,80 €.",
        "Stranded Inventory: Lager in nicht-aktiviertem Land oder ohne USt-ID → Amazon kann nicht verkaufen, Lager-Fee läuft trotzdem. Wöchentlich prüfen."
      ]
    },
    "uebersetzungen": {
      "checklist": [
        "Master-Listing in DE als Vorlage",
        "DeepL Pro für Erst-Übersetzung (Vor-Lauf)",
        "Native-Editor pro Sprache (Fiverr / Marktplätze für Amazon-Übersetzer)",
        "Keyword-Recherche pro Sprache mit Helium10 Magnet (jedes Land hat andere Top-Keywords!)",
        "Title + 5 Bullet Points + Description + Backend-Keywords pro Sprache anpassen",
        "A+ Content auf Englisch (universal) + lokale Anpassung wenn Brand-spezifische Begriffe",
        "Lokale Maße: cm/inch, Gewicht in kg/lbs, Spannung 230V/120V, pro Land anpassen",
        "Local Pricing: lokale Wettbewerber-Analyse, Kaufkraft-Anpassung"
      ],
      "externalLinks": [
        {
          "label": "DeepL Pro",
          "url": "https://www.deepl.com/pro"
        },
        {
          "label": "Helium10 Magnet (Multi-Language)",
          "url": "https://www.helium10.com/tools/magnet/"
        },
        {
          "label": "Etsy/Amazon Translation Services (Fiverr)",
          "url": "https://www.fiverr.com"
        }
      ],
      "extendedNotes": [
        "Häufiger Fehler: nur DeepL ohne Native-Editor → schlechte Conversion in IT/FR (sehr Sprach-sensitive Kulturen). 1 € extra pro Listing für Native-Edit ROI: oft 20-50 % mehr Sales.",
        "Polnisch ist Top-Untergeschätzte-Markt: 38M Einwohner, Amazon.pl boomt, niedrigerer Wettbewerb."
      ],
      "description": "Pan-EU braucht Listings in EN/FR/IT/ES/NL/PL. DeepL-Übersetzung als Start, dann muttersprachlicher Editor für SEO + lokale Idiome."
    },
    "compliance-pro-land": {
      "checklist": [
        "DE: LUCID + duales System ✓ (schon aktiv)",
        "FR: Citeo (Eco-Emballage), 0,1-1 €/kg Verpackung/Jahr",
        "IT: CONAI (Consorzio Nazionale Imballaggi) ähnlich LUCID",
        "ES: Ecoembes Verpackungs-Reg",
        "UK: Producer Responsibility Obligations (Packaging Waste) seit Brexit",
        "PL: Reglementacja Wypakowań",
        "NL: Afvalfonds Verpakkingen",
        "WEEE-Pflicht pro Land separat (jeder hat eigenes Register)",
        "BattDG-Pflicht pro Land separat",
        "Bedienungsanleitung in JEDER Verkaufs-Sprache pflicht (sonst Verkaufsverbot)",
        "Konformitätserklärung (DoC) verfügbar in EN + lokale Sprache",
        "Local Responsible Person: viele Länder fordern lokalen RP zusätzlich zu EU-RP"
      ],
      "externalLinks": [
        {
          "label": "Citeo France",
          "url": "https://www.citeo.com"
        },
        {
          "label": "CONAI Italia",
          "url": "https://www.conai.org"
        },
        {
          "label": "Ecoembes Spain",
          "url": "https://www.ecoembes.com"
        },
        {
          "label": "UK PRO (Packaging)",
          "url": "https://www.gov.uk/guidance/packaging-producer-responsibilities"
        }
      ],
      "warning": "Marketplace-Sperre seit 2024 verschärft: ohne Verpackungs-Reg im Verkaufs-Land → Listing wird in dem Land deaktiviert.",
      "description": "Pro EU-Land unterschiedliche Pflichten: Verpackungs-Reg (analog LUCID), Hersteller-Adresse, Sprach-Versionen Pflichtfelder, Hygiene/Lebensmittel-Zulassungen."
    },
    "consolidated-vat": {
      "checklist": [
        "Direkte Verkäufe (Shopify + EFN-Sales) → über OSS abrechnen",
        "Pan-EU-Stockpile-Bewegungen (Amazon verschiebt Inventory zwischen Ländern) → lokale USt-Returns pro Land",
        "Service-Provider (Avalara/Hellotax/TaxDoo) übernimmt automatisches Filing",
        "Monatliche/Quartals-Filings in jedem Pan-EU-Land",
        "Intrastat-Meldung Pflicht ab 800k € EU-Versand-Volumen (DE-Schwelle 2024+)",
        "ECSL (EC Sales List) Pflicht für B2B-EU-Verkäufe"
      ],
      "externalLinks": [
        {
          "label": "TaxDoo (Pan-EU-spezialisiert)",
          "url": "https://taxdoo.com/de/"
        }
      ],
      "extendedNotes": [
        "Häufiger Fehler bei Pan-EU: nur OSS gemeldet, lokale Returns vergessen. BZSt + lokale Behörden gleichen Daten ab → Diskrepanz wird auffällig.",
        "TaxDoo-Spezialität: integriert sich direkt mit Amazon-API + zieht Bewegungs-Daten automatisch → Filings ohne manuellen Eingriff."
      ],
      "description": "OSS deckt direkte Verkäufe ab. Aber Pan-EU-FBA hat Stockpile-Bewegungen zwischen Ländern → diese sind NICHT OSS-fähig, brauchen lokale Filings."
    }
  },
  "tiktok-shop-launch": {
    "voraussetzungen": {
      "checklist": [
        "Gewerbe angemeldet, ohne Handelsregister als „gewerbliche:r Verkäufer:in“ (Steuernummer, Geschäftsadresse, Ausweis), als e.K. oder GbR zusätzlich USt-IdNr, als UG/GmbH Handelsregisternummer",
        "Steuernummer aktiv (bei e.K./GbR plus USt-IdNr)",
        "EU-Geschäftskonto (kein Privatkonto)",
        "EU-Lager-Adresse (Versand aus EU bevorzugt)",
        "Eingetragene Marke (DPMA/EUIPO) für Brand Registry, STARK empfohlen",
        "Mind. 5 Produkte für Initial-Listing (TikTok bevorzugt aktive Sortimente)",
        "TikTok-Account mit > 1.000 Followern hilft bei Genehmigung (nicht Pflicht)"
      ],
      "warning": "TikTok Shop ist in Deutschland seit März 2025 verfügbar; Mindestalter 18."
    },
    "anmeldung": {
      "checklist": [
        "Account erstellen mit Business-Email + Telefon",
        "Bei e.K./UG/GmbH: Handelsregisternummer mit aktivem Status; ohne Handelsregister als gewerbliche:r Verkäufer:in keine Registerangaben",
        "Steuernummer eingeben (e.K. und GbR zusätzlich USt-IdNr)",
        "Reisepass, Personalausweis oder unbefristeter Aufenthaltstitel (Führerschein wird nicht akzeptiert)",
        "Bankkonto-IBAN für Auszahlungen",
        "Geschäftsadresse + EU-Lager-Adresse separat",
        "Produktkategorien wählen (mit Marke verifizieren bei sensiblen Kategorien)",
        "Verkäufer-Verifikation per Video-Call (manchmal optional, ab Q2 2024 häufiger Pflicht)",
        "Verifizierung-Bearbeitung: 5-15 Tage typisch"
      ],
      "externalLinks": [
        {
          "label": "TikTok Shop Seller Center DE",
          "url": "https://seller.tiktokshop.com"
        },
        {
          "label": "TikTok Shop Academy",
          "url": "https://academy.tiktokshop.com"
        }
      ],
      "extendedNotes": [
        "Häufiger Ablehnungsgrund: unvollständige HR-Auszüge oder Adresse weicht zwischen HR und Seller-Account ab. Konsistenz prüfen.",
        "Beauty/Health/Supplements: zusätzliche Genehmigung Pflicht, Produkt-Sicherheits-Dokumentation + Test-Berichte einreichen."
      ]
    },
    "produkt-upload": {
      "checklist": [
        "EAN/GTIN für jedes Produkt (GS1 Germany)",
        "Hauptbild: 1080×1080 px, weißer Hintergrund, Produkt füllt 80 %",
        "4-8 weitere Bilder: Lifestyle, Detail, Verpackung, Größenvergleich",
        "Produktvideo 15-30s (KEY-Conversion-Treiber!): Demo + Anwendung + Vorteile",
        "Titel: 50-150 Zeichen, mit Marken-Name + Kern-Benefit",
        "Beschreibung: 200-500 Wörter, Pain-Points + Lösungen",
        "Kategorie-Zuordnung in TikTok-Taxonomie (3-stufig)",
        "Variantengruppen für Größe/Farbe",
        "Versand: TikTok Standard (DHL/Hermes) oder TikTok Shop Fulfillment (TSF)",
        "Lieferzeit 2-4 Werktage Pflicht-Standard",
        "Preise + UVP für Discount-Anzeige"
      ]
    },
    "shop-tab": {
      "checklist": [
        "TikTok-Account mit Brand-Username (nicht Privat-Username)",
        "Profil-Bild = Brand-Logo (1:1, mind. 200×200 px)",
        "Bio: 80 Zeichen, Brand-Mission + USP + Link zur Webseite",
        "Profil-Link: Linktree / Beacons / Webseite",
        "Highlight-Reels mit Top-Produkten + Kunden-Reviews",
        "Shop-Tab im Profil sichtbar nach Genehmigung, Produkte nach Kategorie sortiert",
        "Verifikations-Antrag (blue Checkmark), empfohlen ab 10k Followern"
      ],
      "description": "TikTok-Profil bekommt automatisch 'Shop'-Tab nach Genehmigung. Profil + Shop-Tab müssen Brand-konsistent sein."
    },
    "live-shopping": {
      "checklist": [
        "Equipment: Smartphone (Stativ) + LED-Ringlight + externes Mikrofon",
        "Beleuchtung: weiches Licht von vorn, kein Rückenlicht",
        "Hintergrund: Brand-konsistent (Logo / Produkt-Display), kein zerwühltes Zimmer",
        "Live-Plan: Intro (2 min) → Produkt-Demo (10-15 min) → Q&A (5-10 min) → Promo-CTA (5 min)",
        "Live-Frequenz: 2-3x/Woche, immer gleiche Zeit (Routine für Follower)",
        "Beste Zeiten DE: 19:00-22:00 wochentags, 14:00-22:00 Wochenende",
        "Produkt-Tags im Live: nach links wischen → Karussell mit Produkten zum direkten Kauf",
        "Promo-Codes für Live-Zuschauer (10-23 % Rabatt) für Conversion-Boost",
        "Replay aktivieren, Video bleibt 30 Tage als VOD verfügbar",
        "Analytics: Concurrent-Viewers, Add-to-Cart, Sales während Live"
      ],
      "externalLinks": [
        {
          "label": "TikTok Live Studio (PC-App)",
          "url": "https://www.tiktok.com/live/studio"
        }
      ],
      "extendedNotes": [
        "Realistische Erwartung: erste 5-10 Lives mit < 50 Concurrent-Viewers. Algorithmus pusht ab 100+ regelmäßigen Viewers.",
        "Sweet-Spot Conversion bei 100-500 Concurrent-Viewers: typisch 1-3 % Sales-Conversion (höher als Insta/Shopify)."
      ],
      "description": "Live-Streams mit Produkt-Tags = höchste Conversion-Rate (5-10x über statisches Video). Plane 2-3x/Woche 1-2h Lives."
    },
    "affiliate-network": {
      "checklist": [
        "Affiliate-Programm im Seller Center aktivieren",
        "Provisions-Höhe pro Produkt setzen (typisch 10-25 % bei D2C-Brands)",
        "Plan wählen: 'Open Plan' (alle Creators können bewerben) ODER 'Targeted Plan' (du wählst Creators aus)",
        "Sample-Programm einrichten: Creators bestellen Gratis-Sample → bewerben es",
        "Creator-Discovery via TikTok Creator Marketplace (eingebaut in Seller Center)",
        "Top-Creators direkt anschreiben (Briefing + Produkt-Sample + höhere Custom-Provision)",
        "Affiliate-Performance-Tracking im Seller Center"
      ],
      "externalLinks": [
        {
          "label": "TikTok Affiliate Center",
          "url": "https://affiliate.tiktok.com"
        }
      ],
      "extendedNotes": [
        "Affiliate-Network ist DER Conversion-Treiber für neue Brands, eigene Reichweite erst aufbauen dauert. Mit 10-20 aktiven Creators kommt schnell Traffic.",
        "Provisions-Sweet-Spot: 15-23 % macht Creators motiviert ohne deine Marge zu killen."
      ],
      "description": "TikTok Shop Affiliate-Network, Creators bewerben deine Produkte gegen Provision. Self-Service 'Open Plan' (alle Creator) oder 'Targeted Plan' (eingeladen)."
    },
    "ads-skalierung": {
      "checklist": [
        "TikTok Ads Manager Account erstellen + Pixel auf Webseite installieren",
        "Conversion-Events tracken (View Content, Add to Cart, Purchase)",
        "Spark Ads: bestehende organisch viraler Posts boosten (Whitelist von Creators)",
        "Erste Kampagne: Conversions-Optimization, Lookalike-Audience auf bestehende Käufer",
        "Tagesbudget: 30-100 € im ersten Test-Monat",
        "Creative-Diversität: 5-10 verschiedene Videos pro Kampagne (Algorithmus testet)",
        "ROAS-Ziel: 1,5-3x im ersten Monat (Brand-Building) → 3-5x ab Monat 2-3",
        "Lookalike-Audiences ab 100 Käufern → Skalierung"
      ],
      "externalLinks": [
        {
          "label": "TikTok Ads Manager",
          "url": "https://ads.tiktok.com"
        },
        {
          "label": "TikTok Business Center",
          "url": "https://business.tiktok.com"
        }
      ],
      "description": "Sobald organisch + Affiliate Bewegung haben: TikTok Ads Manager für Skalierung. Spark Ads (Boost organisch viraler Content) ist kosten-effizientester Start."
    },
    "tooling-compliance-cs": {
      "checklist": [
        "**Live-Shopping-Setup-Stack**: OBS Studio (kostenlos, Profi-Setup), Streamlabs (User-friendly mit Multi-Stream), Restream (Multi-Plattform: TikTok + Instagram + YouTube parallel)",
        "**Multi-Streaming-Strategie**: Live-Stream parallel auf TikTok + Instagram Live + YouTube Live = 3x Reach. Restream-Setup einmal, dann reine Operational",
        "**Equipment-Upgrade**: Phone + Ringlight reicht für Start. Skalierungs-Stack: Sony A7C + 24mm + Studio-Beleuchtung (Aputure 120D) + RØDE-Mikrofon (3-5k € Setup, sieht 10x professioneller aus)",
        "**Compliance Pflicht** (auch TikTok Shop, oft vergessen): LUCID Verpackungsregister, GPSR Responsible Person ab 13.12.2024, WEEE für Elektronik, BattDG für Batterien, CPNP für Kosmetik. Identische Anforderungen wie Amazon",
        "**EU Responsible Person für non-EU-Seller**: Service-Provider (eurp.eu, ars-eu.com) ab 30-80 €/Mon, Pflicht ab GPSR",
        "**Creator-Marketplace-Tools jenseits TikTok**: Insense (UGC + Paid Posts, 200-1k €/Mon), Aspire (Influencer-Discovery), Tribe (UGC-Network), Modash (TikTok-Influencer-Search-Engine)",
        "**Customer-Service-Stack**: TikTok Seller Center hat eingebaute Messages, aber bei > 50 Tickets/Tag → eDesk (Multi-Channel inkl. TikTok), Gorgias (E-Commerce-Standard). SLA < 24h Pflicht",
        "**TikTok Shop Analytics-Routine**: Seller Center Dashboards wöchentlich prüfen (Live-Performance, Affiliate-Performance, Search-Traffic, Sales-by-Source)",
        "**Returns-Workflow**: 14-Tage-Widerrufsrecht für DACH-Käufer. Returns-Adresse muss in EU sein (sonst Pflicht-Setup von EU-Adresse)",
        "**Ads-Tracking-Pixel + TikTok Events API**: Server-Side-Tracking via Stape für iOS-14.5-Schutz (gleiches Setup wie Meta CAPI)",
        "**Brand-Sicherheit**: TikTok Brand-Registry-Setup (ähnlich Amazon), schützt vor Hijacking durch Affiliates die deine Marken-Bilder nutzen",
        "**Top-Creator-Strategie**: Top 5-10 Creators in deiner Niche manuell anschreiben (höhere Custom-Provision 25-30 % + Free-Sample + persönliche Beziehung), bringt 70 % der Affiliate-Sales"
      ],
      "externalLinks": [
        {
          "label": "Streamlabs (Multi-Streaming)",
          "url": "https://streamlabs.com"
        },
        {
          "label": "OBS Studio (Live-Streaming, free)",
          "url": "https://obsproject.com"
        },
        {
          "label": "Restream (Multi-Plattform-Streaming)",
          "url": "https://restream.io"
        },
        {
          "label": "Insense (Creator-Marketplace)",
          "url": "https://insense.pro"
        },
        {
          "label": "Aspire (Influencer-Discovery)",
          "url": "https://www.aspire.io"
        },
        {
          "label": "Tribe (Creator-Network)",
          "url": "https://www.tribegroup.co"
        },
        {
          "label": "Modash (TikTok-Influencer-Search)",
          "url": "https://www.modash.io"
        },
        {
          "label": "TikTok Creator Marketplace (eingebaut)",
          "url": "https://creatormarketplace.tiktok.com"
        },
        {
          "label": "TikTok Shop Analytics (Seller Center)",
          "url": "https://seller.tiktokshop.com"
        },
        {
          "label": "→ GPSR-Compliance Playbook",
          "url": "/playbook/gpsr-compliance"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "Stiftung-EAR (WEEE)",
          "url": "https://www.stiftung-ear.de"
        },
        {
          "label": "EU Responsible Person (für non-EU)",
          "url": "https://eurp.eu"
        },
        {
          "label": "eDesk (Multi-Channel-Helpdesk)",
          "url": "https://www.edesk.com"
        },
        {
          "label": "Gorgias (E-Commerce-Helpdesk)",
          "url": "https://www.gorgias.com"
        }
      ],
      "warning": "TikTok Shop hat ALLE EU-Compliance-Pflichten wie Amazon, LUCID + GPSR + WEEE sind nicht optional. Setup vor erstem Verkauf, sonst Listing-Sperre + Bußgeld.",
      "extendedNotes": [
        "**Multi-Streaming-ROI**: 3x Reach ohne 3x Aufwand = direkter Hebel. Restream-Cost 20-40 $/Mon vs. zusätzliche Insta+YouTube-Reach.",
        "**Compliance TikTok Shop**: Für Produkte gelten dieselben Pflichten wie in jedem Online-Shop (LUCID, bei Elektro WEEE, GPSR). Setup VOR dem ersten Listing, Ablauf im Guide „TikTok Shop starten“.",
        "**Creator-Provisions-Math**: durchschnittliche Affiliate-Conversion 2-5 %. Creator mit 50k Followern × 2 % Engagement × 3 % Conversion × 50 € AOV = 1.500 € Sales, davon 20 % = 300 € Provision pro Aktion.",
        "**Ads-vs-Organic-Mix**: TikTok bevorzugt Mix von 70 % organisch + 30 % ad-boosted (Spark Ads). Pure-Ad-Brands haben niedrigere organische Reach (Algorithmus-Penalty)."
      ],
      "description": "Power-Tooling für TikTok Shop-Skalierung: Multi-Streaming-Setup, Compliance-Anforderungen (GPSR, LUCID), Creator-Marketplace-Tools, Customer-Service-Stack, Analytics für TikTok Shop Center."
    }
  },
  "email-marketing-stack": {
    "tool-wahl": {
      "checklist": [
        "Aktuelle Kontakt-Anzahl + erwartetes Wachstum schätzen",
        "Integration mit Shop-System prüfen (Shopify, WooCommerce, Amazon, Kaufland)",
        "Pricing-Curve für deine Skalierung kalkulieren (Sweet-Spot bei deiner Größe)",
        "Free-Trial mit Pilot-Flow testen (1-2 Wochen)",
        "Entscheidung treffen, Migration später teuer"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo (E-Commerce-Standard)",
          "url": "https://www.klaviyo.com"
        },
        {
          "label": "MailerLite (günstig)",
          "url": "https://www.mailerlite.com"
        },
        {
          "label": "Brevo (Sendinblue)",
          "url": "https://www.brevo.com"
        },
        {
          "label": "ActiveCampaign (Automation)",
          "url": "https://www.activecampaign.com"
        }
      ],
      "extendedNotes": [
        "Klaviyo: Best-in-Class für Shopify/Amazon-Integration. Pricing schnell teuer (35 €/Mon bis 1k, 60 €/Mon bis 2,5k, 200 €/Mon bis 10k Kontakte). Lohnt ab 5k+ Käufern.",
        "MailerLite: 1k Kontakte gratis (Free-Plan), ab 9 €/Mon bis 1k. Sweet-Spot für Brands < 5k Käufer.",
        "Brevo: 300 Emails/Tag gratis. SMS-Integration kommt mit. Gut für Multi-Channel.",
        "ActiveCampaign: Premium-Automation (CRM-ähnlich), 15-159 €/Mon je nach Plan. Nur sinnvoll bei komplexen Customer-Journeys.",
        "Migration zwischen Tools schmerzhaft (Templates + Flows neu bauen), Tool-Wahl gut überlegen."
      ]
    },
    "shop-integration": {
      "checklist": [
        "Shopify/WooCommerce-App installieren + Account verbinden",
        "Daten-Sync verifizieren: Bestellungen + Kunden + Produkt-Katalog erscheinen im Tool",
        "Web-Tracking-Pixel auf Webseite einbauen (für Browse-Abandonment-Flow)",
        "Custom-Properties pro Kunde definieren (LTV, Avg Order Value, Lieblings-Kategorie)",
        "Newsletter-Sign-Up-Form Shop-seitig integrieren (Footer + Pop-up)",
        "DSGVO-Consent richtig: Double-Opt-In Pflicht in DACH"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo Shopify-Integration",
          "url": "https://help.klaviyo.com/hc/en-us/articles/115005084787"
        },
        {
          "label": "MailerLite Shopify-App",
          "url": "https://www.mailerlite.com/integrations/shopify"
        }
      ]
    },
    "welcome-flow-setup": {
      "checklist": [
        "Trigger definieren: Newsletter-Sign-Up via Pop-Up + Footer-Form",
        "Double-Opt-In aktiv (DSGVO-Pflicht DACH)",
        "Discount-Code-Generator: 1-time-Use pro Kunde (kein Sharing)",
        "Code-Format: WELCOME-XXXX (Tracking pro Quelle möglich)",
        "Discount-Höhe: 10 % Standard (max 15 % bei Premium-Brands)",
        "Code-Gültigkeit: 14 Tage (Urgency ohne Druck)",
        "Sender-Email: hello@deinedomain.de (NICHT noreply@)",
        "Sender-Name: Brand + Founder-Vorname (z.B. 'Sarah von Brand X')"
      ]
    },
    "welcome-flow-email1": {
      "checklist": [
        "Subject: 'Willkommen, hier ist dein 10 % Code' (Open-Rate-Hebel)",
        "Pre-Header-Text: USP + Urgency (z.B. 'Code gilt nur 14 Tage')",
        "Hero-Bild: Brand-Hauptbild oder Lifestyle-Shot",
        "Headline: 'Willkommen bei [Brand]!'",
        "Discount-Code prominent (Box + Copy-Button)",
        "3 Bestseller mit Bildern + 'Shop now'-Buttons",
        "Brand-Story-Teaser (2-3 Sätze, Link zu Story-Page)",
        "Mobile-Test (60-70 % Öffnungen mobil)",
        "DSGVO-Footer: Abmelde-Link + Impressum + Datenschutz"
      ],
      "description": "Email 1 ist 60-80 % der Welcome-Flow-Sales. Hier am meisten Zeit investieren. Trigger: sofort nach Sign-Up."
    },
    "welcome-flow-email2-4": {
      "checklist": [
        "Email 2 (+1 Tag): Subject 'Diese Produkte lieben unsere Kunden'",
        "Email 2 Content: Top-3-Bestseller + Customer-Reviews (mit Sternen)",
        "Email 3 (+3 Tage): Subject '[Founder]: Wie wir [Brand] gestartet haben'",
        "Email 3 Content: Founder-Story (warum + wie + wohin), Trust-Hebel",
        "Email 4 (+5 Tage): Subject 'Letzte Erinnerung, dein Code läuft bald ab'",
        "Email 4 Content: Discount-Reminder + Top-Produkte + 7 Tage Restzeit",
        "Jede Email: 1 klare CTA (nicht 5 verschiedene)",
        "Jede Email: DSGVO-Footer + Mobile-First"
      ],
      "description": "Email 2-4 trainieren Brand-Vertrauen. Bestseller + Founder-Story + Discount-Reminder."
    },
    "welcome-flow-email5-7": {
      "checklist": [
        "Email 5 (+7 Tage): Subject 'So nutzt du [Produkt] richtig'",
        "Email 5 Content: Anwendungs-Tipps + UGC-Bilder + Video",
        "Email 6 (+14 Tage): Subject 'Spar mit unseren Bundles'",
        "Email 6 Content: Bundle-Empfehlung + Cross-Sell + Letzter Reminder",
        "Email 7 (+21 Tage): Subject 'Bleib dran, das kommt nächste Woche'",
        "Email 7 Content: Newsletter-Übergang (regelmäßiger Content-Plan)",
        "Tagging: Subscribers die nicht gekauft haben → separate Nurture-Liste",
        "Tagging: Käufer → in Post-Purchase-Flow überleiten"
      ],
      "description": "Wenn nach Discount kein Kauf: Education + Lifestyle + Übergang zum Newsletter."
    },
    "welcome-flow-test": {
      "checklist": [
        "Test-Sign-Up via Pop-Up auf eigener Webseite",
        "Email 1 in Inbox prüfen (NICHT Spam), Mail-Tester-Score > 8/10",
        "Discount-Code testen: funktioniert beim Checkout?",
        "Email-Rendering in Gmail + Outlook + Apple Mail prüfen",
        "Mobile-Rendering testen (Gmail-App, Apple Mail)",
        "Alle Links klickbar + richtige Tracking-Parameter (UTM)",
        "Abmelde-Link funktioniert (DSGVO-Pflicht)",
        "Wenn alle Tests grün: Flow aktivieren ('Live'-Status)",
        "Performance-Tracking starten (Open / Click / Purchase pro Email)"
      ],
      "externalLinks": [
        {
          "label": "Mail-Tester (Spam-Score)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "Litmus / Email on Acid (Rendering)",
          "url": "https://www.litmus.com"
        }
      ],
      "warning": "Spam-Score < 8/10 = 30-50 % der Emails landen im Spam. VOR Go-Live optimieren, danach Sender-Reputation schwer zu reparieren.",
      "description": "Vor Aktivierung: kompletter Flow durchspielen + Email-Rendering testen."
    },
    "cart-recovery": {
      "checklist": [
        "Trigger: Cart abandoned (Item im Warenkorb + 1h kein Checkout)",
        "Email 1 (1h nach Abbruch): Reminder ohne Discount + Produkt-Bild",
        "Email 2 (24h): Reminder + 5-10 % Discount-Code",
        "Email 3 (3 Tage): Last-Chance + Discount läuft aus + Social-Proof (Reviews)",
        "Cart-Inhalt dynamisch in jeder Email (Produkt-Bild + Preis + Direkt-Zur-Kasse-Link)",
        "Mobile-optimierte Pre-Filled-Cart-Links",
        "DSGVO-Konform: nur an opted-in Newsletter-Kontakte (oder Käufer mit aktivem Account)",
        "A/B-Test Discount-Höhe: 5 % vs. 10 % vs. 15 % (Marge-Test)"
      ],
      "extendedNotes": [
        "Cart-Recovery-ROI ist immer hoch: typisch 8-15 % der Abbrecher kaufen doch noch. Bei 1.000 Cart-Abbrüchen/Mon × 50 € AOV × 12 % Recovery = 6.000 €/Mon zusätzlich.",
        "Send-Time-Optimization: TUE-DON nachmittags 14-17h beste Open-Rates für DACH."
      ],
      "description": "Warenkorb-Abbruch ist der größte Sales-Hebel. 3-Email-Flow nach Cart-Abandonment recoverte 8-15 % typisch."
    },
    "post-purchase": {
      "checklist": [
        "Email 1 (sofort): Bestellung-Bestätigung + What-Next",
        "Email 2 (Versand): Tracking-Link + Vorfreude erzeugen (Anwendungs-Tipps)",
        "Email 3 (Lieferung): Anwendungs-Anleitung + Best-Practices",
        "Email 4 (+7 Tage): Review-Anfrage (5-Sterne-Bitte) + Trust-Pilot-Link",
        "Email 5 (+14 Tage): Cross-Sell + Empfehlung passender Produkte",
        "Email 6 (+30 Tage): Re-Order-Reminder (bei Verbrauchsprodukten)",
        "Refer-A-Friend-Programm Email mit Trackable-Link (typisch 30-60 Tage nach Kauf)"
      ],
      "description": "Nach Kauf: Bestätigung, Shipping-Update, Anwendung-Tipps, Review-Anfrage, Cross-Sell. Hebt LTV deutlich."
    },
    "winback": {
      "checklist": [
        "Trigger: 60 Tage seit letztem Kauf, kein Re-Engagement",
        "Email 1: 'Wir vermissen dich' + 15 % Discount + Top-Empfehlung",
        "Email 2 (+7 Tage): Neue Produkte seit letztem Besuch + Customer-Reviews",
        "Email 3 (+14 Tage): Last-Chance Discount + Sentiment-Frage (Was war nicht gut?)",
        "Inaktiv-Liste: nach 6 Monaten ohne Engagement → Suppression-List (Senderate schützen)",
        "Re-Permission-Campaign jährlich: explizite Re-Bestätigung Newsletter-Abo (DSGVO-Hygiene)"
      ],
      "description": "Käufer die 60-90 Tage nicht mehr gekauft haben: gezielte Reaktivierung mit Discount + Curated-Empfehlung."
    },
    "deliverability": {
      "checklist": [
        "DKIM (DomainKeys Identified Mail) konfigurieren, Pflicht für Gmail/Outlook seit 2024",
        "SPF (Sender Policy Framework) DNS-Eintrag",
        "DMARC-Policy mit p=none (Monitoring) → später p=reject",
        "Eigene Sender-Domain (newsletter@deinedomain.de statt notifications@klaviyo.com)",
        "AVV mit Email-Provider (Klaviyo DPA / MailerLite DPA)",
        "Double-Opt-In aktiv (DSGVO-Pflicht in DACH)",
        "Abmelde-Link in JEDER Mail",
        "Datenschutz-Erklärung-Update um Email-Marketing-Section",
        "Spam-Wort-Avoidance (KEINE 'GRATIS!!!', 'JETZT KAUFEN', etc.)",
        "Engagement-Hygiene: Inaktive nach 6 Monaten suppressen",
        "Gmail Bulk-Sender-Anforderungen (1-Klick-Unsubscribe + 0,3 % Spam-Komplain-Rate)"
      ],
      "externalLinks": [
        {
          "label": "Mail Tester (Spam-Check)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "MX Toolbox",
          "url": "https://mxtoolbox.com"
        }
      ],
      "warning": "Bei Spam-Komplain-Rate > 0,3 % (Gmail) oder > 0,1 % (Outlook): Sender-Reputation kollabiert → Mails landen automatisch im Spam.",
      "description": "Email-Versand-Reputation, Spam-Vermeidung, DSGVO-konforme Datenverarbeitung. Wenn ignoriert: Mails landen im Spam, Bußgelder, Account-Sperre."
    },
    "sms-list-building": {
      "checklist": [
        "**SMS-Marketing-Stack**: Klaviyo SMS (integriert, 0,02 €/SMS DE), Postscript (US/EU-Spezialist, 25-200 $/Mon), Attentive (Enterprise, 500+ $/Mon), MessageBird (DACH-Provider für direktes API-Integration)",
        "**SMS Use-Cases**: Cart-Recovery (CR 25-35 %, 5-10x höher als Email), Launch-Announcements, VIP-Early-Access, Browse-Abandonment-Backup",
        "**SMS-Compliance DACH**: explizites Opt-In Pflicht (separate Klausel), TCG/UWG-konform, Abmelde-Möglichkeit per 'STOP'-SMS, max 2-4 SMS/Mon (sonst Spam-Wahrnehmung)",
        "**Push-Notifications**: OneSignal (kostenlos bis 10k Subs), eingebaut bei Shopify Shop App. Niedrig-Cost-Reaktivierung",
        "**List-Building Pop-Up-Stack**: Klaviyo Form Builder (eingebaut, kostenlos), Privy (mid-market), Justuno (premium), Sumo (gratis bis basic)",
        "**Pop-Up-Strategie**: Exit-Intent-Pop-Up mit 10 % Discount-Code → Email-Capture-Rate 3-8 %. Welcome-Pop-Up nach 5 sek + Mobile-Pop-Up-Variante (anders als Desktop)",
        "**Lead-Magnet-Ideen**: '10 % Discount auf Erst-Order', 'Quiz: Welches Produkt passt zu dir?', 'Free Style-Guide PDF', 'Early-Access zu Sale'",
        "**Quiz-Funnel-Tools**: Octane AI (Personalization-Quiz mit Klaviyo-Sync, 50-300 $/Mon), Tolstoy (Video-Quiz, 50-200 $/Mon), Typeform (general purpose, 25-90 $/Mon)",
        "**Quiz-ROI**: Skincare/Beauty-Quiz Lead-Conversion 30-50 %, Customer-Avg-Order +15-25 % (mehr Personalisierung). Sweet-Spot für DTC-Brands mit > 5 SKUs",
        "**Customer-Segmentation für Personalization**: VIP-Tier (Top 10 % LTV), Frequent-Buyer (3+ Orders), Lapsed (60+ Tage inaktiv), Browse-Only (kein Order trotz Engagement). Verschiedene Flow-Strategien je Segment",
        "**RFM-Analyse** (Recency / Frequency / Monetary): Klaviyo eingebaut, segmentiert Customers automatisch in 11 Lifecycle-Stages. Pflicht-Setup ab 1.000+ Käufern",
        "**Browse-Abandonment-Flow** (zusätzlich zu Cart-Abandonment): Trigger bei Produkt-Page-Visit ohne Cart-Add → Email-Reminder 1-3h später mit Produkt + Reviews. Recovery 5-12 %",
        "**A/B-Testing-Routine**: monatlich 2-3 Email-Subject-Lines testen, Welcome-Flow-Variant-Testing, Send-Time-Optimization, Discount-Höhe-Tests. Standard A/B-Tools in Klaviyo eingebaut",
        "**Co-Reg / Lead-Generation-Quellen**: Sweepstakes mit Brand-Partner, Influencer-zu-Email-List, Quiz-Funnels, Content-Hub mit Email-Gating. DSGVO-konformes Opt-In Pflicht",
        "**Newsletter-Cadence**: 1-2x/Woche optimal für DTC. Daily ist Spam-Wahrnehmung, Monthly verliert Engagement. Festes Send-Time (z.B. Donnerstag 14h)",
        "**Email-Templates DSGVO-Footer**: Impressum-Link + Abmelde-Link + Datenschutz-Link in JEDER Mail Pflicht. Standard-Templates in allen Tools"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo SMS (integriert in Klaviyo)",
          "url": "https://www.klaviyo.com/sms-marketing"
        },
        {
          "label": "Postscript (US/EU SMS-Spezialist)",
          "url": "https://postscript.io"
        },
        {
          "label": "Attentive (Premium-SMS)",
          "url": "https://www.attentive.com"
        },
        {
          "label": "MessageBird (DACH-SMS-Provider)",
          "url": "https://messagebird.com"
        },
        {
          "label": "OneSignal (Push-Notifications)",
          "url": "https://onesignal.com"
        },
        {
          "label": "Privy (Pop-Up + Email)",
          "url": "https://www.privy.com"
        },
        {
          "label": "Justuno (Pop-Up-Spezialist)",
          "url": "https://www.justuno.com"
        },
        {
          "label": "Sumo (Pop-Up + Lead-Capture)",
          "url": "https://sumo.com"
        },
        {
          "label": "Octane AI (Quiz-Funnel + Personalization)",
          "url": "https://www.octaneai.com"
        },
        {
          "label": "Tolstoy (Video-Quiz)",
          "url": "https://www.gotolstoy.com"
        },
        {
          "label": "Typeform (Quiz/Survey)",
          "url": "https://www.typeform.com"
        },
        {
          "label": "Klaviyo Form Builder (eingebaut)",
          "url": "https://www.klaviyo.com"
        },
        {
          "label": "Mail Tester (Spam-Score)",
          "url": "https://www.mail-tester.com"
        }
      ],
      "warning": "SMS-Compliance DACH ist STRENGER als US: explizites Opt-In + UWG-konform + max 2-4 SMS/Mon. Verstoß = Abmahnung 1-5k € + Provider-Sperre.",
      "extendedNotes": [
        "**SMS-ROI**: SMS-Cart-Recovery konvertiert 25-35 % vs. Email 8-15 %. Bei 100 Cart-Abandonments × 50 € AOV × 30 % Recovery × 0,02 € SMS-Kosten = 1.500 € Sales × 2 € SMS = 1.498 € Profit. Pure-Hebel.",
        "**Pop-Up-Best-Practice**: Welcome-Pop-Up mit 10-15 % Discount führt zu 3-5x höherer Email-Capture-Rate vs. statisches Footer-Form. Exit-Intent zusätzlich +1-2 % capture.",
        "**Quiz-Funnel-Math**: 1.000 Quiz-Starts × 60 % Completion × 40 % Email-Submit × 25 % Conversion = 60 Sales aus 1.000 Quiz-Starts. Lead-Cost typisch 0,50-2 € via Meta-Ads zur Quiz-Page.",
        "**Segmentation-ROI**: VIP-Segment (Top 10 % LTV) hat oft 3-5x höhere Open-Rate + 2-4x Conversion. Pflicht-Setup für E-Commerce > 5k Käufern.",
        "**RFM-Praxis**: 'Lapsed High-Value' Segment (war früher VIP, jetzt 90+ Tage inaktiv) hat höchste Win-Back-Conversion via Personal-Approach + 20 % Discount."
      ],
      "description": "Email-Stack-Erweiterung: SMS für High-Conversion-Touchpoints (Cart-Recovery, Launch, Abandoned-Browse), Lead-Magnet-Strategien, Quiz-Funnels, Pop-Up-Stack, Customer-Segmentation für Personalization, A/B-Testing für Optimization."
    }
  },
  "buchhaltung-setup": {
    "tool-wahl": {
      "checklist": [
        "Aktuelles System inventarisieren (Excel? Papier? Andere Software?)",
        "StB-Vorgabe prüfen, viele DE-StB nutzen NUR DATEV",
        "Anzahl Rechnungen/Mon + Komplexität (Marketplace, Multi-Country) bewerten",
        "Free-Trial mit eigenen Daten testen (1-2 Wochen)",
        "Tool-Wahl treffen + Vertragsabschluss"
      ],
      "externalLinks": [
        {
          "label": "Lexoffice (Lexware)",
          "url": "https://www.lexoffice.de"
        },
        {
          "label": "sevDesk",
          "url": "https://www.sevdesk.de"
        },
        {
          "label": "DATEV Unternehmen Online",
          "url": "https://www.datev.de"
        },
        {
          "label": "Buchhaltungsbutler",
          "url": "https://www.buchhaltungsbutler.de"
        }
      ],
      "extendedNotes": [
        "Lexoffice (Lexware): Marktführer DACH-KMU. Cloud, einfache UX, Multi-Marketplace-Integrationen (Amazon/Shopify/Stripe). Pricing 11-55 €/Mon. Sweet-Spot für Online-Brands.",
        "sevDesk: Lexoffice-Alternative, ähnliche UX, oft etwas günstiger. Pricing 9-55 €/Mon. Stark in Rechnungs-Workflows.",
        "DATEV Unternehmen Online: Standard für jeden StB. Komplex aber mächtig, wenn dein StB DATEV nutzt, ist es Pflicht-Tool. Pricing 25-100 €/Mon.",
        "Buchhaltungsbutler: günstige Alternative für Selbstständige (KU). Weniger Features, ab 9 €/Mon.",
        "Migration zwischen Tools schmerzhaft, Tool-Wahl gut überlegen. Wechsel typisch nur am Jahres-Anfang sinnvoll."
      ]
    },
    "bank-sync": {
      "checklist": [
        "Tool mit Geschäftskonto verbinden (FinAPI / FinTS-PSD2)",
        "Auto-Import-Frequenz: täglich (Standard)",
        "Auto-Kategorisierung: Tool lernt Buchungs-Muster nach 3-6 Monaten",
        "Buchungs-Regeln definieren (z.B. 'Empfänger Stripe → Konto 8400 Erlöse')",
        "Beleg-Anhängen pro Transaktion (Foto via App / Email-Forward)",
        "Reconciliation: monatlich Bank-Stand vs. Buchhaltung abgleichen"
      ]
    },
    "rechnungs-workflow": {
      "checklist": [
        "Rechnungs-Template anlegen mit Pflicht-Feldern §14 UStG",
        "Pflicht-Felder: Aussteller, Empfänger, Datum, Rechnungs-Nr (fortlaufend), Leistungs-Beschreibung, Netto + USt-Satz + USt + Brutto, USt-ID Aussteller, Steuernummer",
        "Kleinunternehmer §19 UStG-Hinweis bei KU-Rechnungen",
        "Reverse-Charge §13b-Hinweis bei B2B-EU-Verkäufen",
        "PDF-Erzeugung + GoBD-konforme Archivierung (Tool macht das automatisch)",
        "e-Rechnung empfangen ab 1.1.2025 Pflicht (B2B): XRechnung (XML) oder ZUGFeRD (PDF+XML)",
        "e-Rechnung versenden Pflicht ab 1.1.2027 (B2B-DE)",
        "Bei Marketplace-Sales: Easybill für automatisch generierte Marketplace-Rechnungen (Amazon, Etsy, eBay)",
        "USt-VA-Export: monatlich/quartalsweise im Tool generieren → ELSTER-Upload"
      ],
      "externalLinks": [
        {
          "label": "BMF e-Rechnung-Schreiben",
          "url": "https://www.bundesfinanzministerium.de"
        },
        {
          "label": "ZUGFeRD-Standard",
          "url": "https://www.ferd-net.de"
        }
      ],
      "warning": "e-Rechnungs-Empfangs-Pflicht ab 1.1.2025: B2B-Lieferanten KÖNNEN ab 2025 e-Rechnungen senden, du MUSST sie verarbeiten können. Pure-PDF-only ist ab 2025 nicht mehr ausreichend."
    },
    "marketplace-integration": {
      "checklist": [
        "Amazon Seller Central → Lexoffice/sevDesk-API verbinden",
        "Shopify → Lexoffice/sevDesk-Plugin",
        "Stripe → automatischer Sync für Webshop-Sales",
        "PayPal → Sync für Marketplace-Refunds + private Zahlungen",
        "Easybill für Auto-Rechnungs-Generierung pro Marketplace-Bestellung",
        "Buchungs-Regeln pro Channel: 'Amazon DE Sales → Konto 8400 + USt 19 %', 'Amazon FR Sales → 8400 + USt 20 % + OSS'",
        "Settlement-Berichte (Amazon Payment Reports) automatisch zugeordnet",
        "FBA-Fees-Tracking: separates Konto 4910 'Marketplace-Fees'"
      ],
      "externalLinks": [
        {
          "label": "Lexoffice Amazon-Integration",
          "url": "https://www.lexoffice.de/integrationen/"
        },
        {
          "label": "Easybill (Marketplace-Rechnungen)",
          "url": "https://www.easybill.de"
        },
        {
          "label": "TaxDoo (Pan-EU + Buchhaltung)",
          "url": "https://taxdoo.com/de/"
        }
      ],
      "description": "Marketplace-Sales sind komplex (Provisionen, FBA-Fees, Refunds, mehrere Länder). Direkte API-Integration ist Pflicht für saubere Buchhaltung."
    },
    "stb-handoff": {
      "checklist": [
        "StB-Auswahl: bevorzugt mit DATEV-Erfahrung (90 % der DE-StB)",
        "Tool → DATEV-Export-Format (CSV oder Stapel-Format)",
        "Monatliches/quartalsweises Hand-off via DATEV-Cloud oder Email",
        "Belegtransfer: Lexoffice/sevDesk → Steuerberater-Zugang",
        "Quartals-Review-Termin mit StB (digital/Telefon, ~1-2h)",
        "Year-End: Jahresabschluss + Steuer-Erklärung durch StB",
        "GoBD-Compliance bestätigt durch StB-Verzeichnis"
      ],
      "externalLinks": [
        {
          "label": "Lexoffice DATEV-Export",
          "url": "https://www.lexoffice.de/integrationen/datev/"
        },
        {
          "label": "→ StB-Hand-off Tool",
          "url": "/cockpit/stb-handoff"
        }
      ],
      "extendedNotes": [
        "StB-Honorar-Senkung durch Tool: typisch 30-50 % gegenüber Excel-Übergabe. Bei 200 €/Mon StB-Honorar = 60-100 €/Mon Ersparnis.",
        "Wenn StB DATEV nutzt: gib NICHT den Lexoffice-Login, sondern nur den DATEV-Export. Sonst macht StB unbeabsichtigt Änderungen in Lexoffice."
      ],
      "description": "DATEV-Export (oder Lexoffice/sevDesk DATEV-Schnittstelle) für StB-Übergabe. Spart StB-Honorar wenn alles digital + sortiert."
    },
    "gobd-compliance": {
      "checklist": [
        "Verfahrensdokumentation erstellen (Word-Doc, ~5-10 Seiten)",
        "Inhalt: Wer macht was wann mit Belegen? Welches System? Welche Sicherungen?",
        "Beleg-Erfassung dokumentieren (Foto-App / Email-Eingang / Scan)",
        "Aufbewahrungs-Speicherort (Cloud-Dienst + Backup)",
        "Aufbewahrungsfristen: 10 Jahre für Bücher + Bilanzen, 6 Jahre für Geschäftsbriefe",
        "Daten-Sicherheit: Passwort-Schutz, 2FA, Backup-Strategie",
        "Bei FA-Audit: Doku zeigt prüfungsfähigen Ablauf"
      ],
      "externalLinks": [
        {
          "label": "BMF GoBD-Schreiben",
          "url": "https://www.bundesfinanzministerium.de"
        },
        {
          "label": "Lexoffice GoBD-Vorlage",
          "url": "https://www.lexoffice.de/wissen/gobd/"
        }
      ],
      "warning": "Bei FA-Audit ohne Verfahrensdoku: Schätzungs-Recht des FA → Steuer-Nachforderung möglich. Doku = günstige Versicherung.",
      "description": "Grundsätze ordnungsmäßiger Buchführung digital. Pflicht für jeden Unternehmer. Verfahrensdokumentation = schriftliche Beschreibung deines Buchungs-Prozesses."
    }
  },
  "wegzugsbesteuerung": {
    "scope-check": {
      "checklist": [
        "Beteiligung an DE-/Auslands-GmbH ≥ 1 % (auch indirekt via Holding)?",
        "Wohnsitz-Status: 7 Jahre in 12 Jahren in DE = §6 AStG greift",
        "Wegzug ins Zielland geplant, EU/EWR oder Drittland?",
        "Anteils-Wert (Verkehrswert minus Anschaffungskosten), Basis für Steuer-Berechnung",
        "Anteile in Privatvermögen (typisch) oder Betriebsvermögen?",
        "Bei Familien-Pool: alle Familienmitglieder mit ≥ 1 % betroffen"
      ],
      "externalLinks": [
        {
          "label": "§6 AStG Volltext",
          "url": "https://www.gesetze-im-internet.de/astg/__6.html"
        },
        {
          "label": "BMF AStG-Schreiben",
          "url": "https://www.bundesfinanzministerium.de"
        }
      ],
      "warning": "§6 AStG ist NICHT optional und NICHT umgehbar durch reines Abmelden. FA prüft Wohnsitz-Mittelpunkt + Lebens-Mittelpunkt. Mailbox-Reisen reichen nicht."
    },
    "steuer-berechnung": {
      "checklist": [
        "Verkehrswert-Bestimmung: Bilanz-Wert + stille Reserven + Brand-Goodwill (StB-Bewertung 1.500-5.000 €)",
        "Anschaffungskosten dokumentieren (Stammkapital + Nachschüsse + Kapitalerhöhungen)",
        "Veräußerungsgewinn = Verkehrswert minus AK",
        "Steuer = 60 % × ESt-Grenzsatz × Veräußerungsgewinn",
        "Beispiel: GmbH-Wert 2 Mio €, AK 25.000 €, ESt-Grenzsatz 45 % → Steuer = 0,6 × 0,45 × 1,975 Mio = 533.250 €",
        "Plus Soli 5,5 % auf ESt-Anteil = +29.330 €",
        "TOTAL ohne Stundung: 562.580 € sofort fällig"
      ],
      "warning": "Bei Wegzug ohne Vorbereitung wird die Steuer SOFORT fällig, kann Wegzug finanziell unmöglich machen."
    },
    "stundung-eu": {
      "checklist": [
        "Wegzugs-Termin festlegen + Vorlauf 6-12 Monate",
        "Antrag auf Ratenzahlung (§6 Abs. 4 AStG) beim Wohnsitz-FA",
        "7 gleiche Jahresraten, zinslos, i.d.R. nur gegen Sicherheitsleistung (Bankbürgschaft/Verpfändung)",
        "Gilt für wesentliche Beteiligungen ≥ 1 % (§17 EStG); betrifft EU/EWR UND Drittland (USA/CH/HK) gleichermaßen",
        "Bei Veräußerung der Anteile: offener Restbetrag sofort fällig + Anrechnung lokaler Steuer",
        "Rückkehrerregelung: bei Rückzug nach DE binnen 7 Jahren (auf Antrag bis 12) entfällt die Steuer rückwirkend (§6 Abs. 3 AStG)"
      ],
      "externalLinks": [
        {
          "label": "ATAD-Reform 2022 (BMF)",
          "url": "https://www.bundesfinanzministerium.de"
        }
      ],
      "extendedNotes": [
        "Top-Wegzug-Länder EU/EWR: Portugal (NHR endet 2024, neue Optionen), Italien (Impatriati), Zypern (Non-Dom), Malta (Non-Dom), Niederlande (30 %-Ruling).",
        "Substanz im Zielland Pflicht: Wohnsitz, Sozialleben, Geschäftsentscheidungen, keine Mailbox-Anmeldung."
      ]
    },
    "stundung-drittland": {
      "checklist": [
        "Antrag auf Ratenzahlung gemäß §6 (4) AStG",
        "Sicherheitsleistung: Bankbürgschaft, Hinterlegung, Grundschuld",
        "7 Jahre × Annuität auf Steuer-Schuld",
        "6 % p.a. Verzinsung auf gestundete Beträge",
        "Bei vorzeitiger Veräußerung: Restbetrag sofort fällig",
        "DBA prüfen: einige Länder (CH-D, UK-D) erlauben Anrechnung der Wegzugsteuer auf spätere lokale Steuer"
      ],
      "warning": "Drittland-Wegzug ist signifikant teurer als EU/EWR. Bei größerer Steuer-Schuld: erst in EU-Land (Zypern/Malta) → später ggf. Drittland.",
      "description": "Bei Wegzug in Drittland: Stundungs-Antrag mit Raten-Zahlung über 7 Jahre + 6 % p.a. Verzinsung + Sicherheitsleistung."
    },
    "holding-restruct": {
      "checklist": [
        "Holding-GmbH gründen (typisch DE, da DE-Holding bei DE-Op günstig)",
        "Op-GmbH-Anteile in Holding einbringen via §21 UmwStG (steuerneutral)",
        "7-Jahres-Sperrfrist beachten (steuerpflichtige Veräußerung wenn früher verkauft)",
        "Holding kann Op-GmbH später § 8b KStG-steuerbegünstigt verkaufen (95 % steuerbegünstigt)",
        "Bei Wegzug: nur Holding-Anteile auf §6 AStG geprüft (oft niedrigerer Verkehrswert wenn frisch gegründet)",
        "Alternative: Holding im Zielland (z.B. Zypern Limited), komplex, Substanz-Pflicht"
      ],
      "extendedNotes": [
        "Variante: Familien-Pool-GmbH (FPG) statt einzelnen Anteilen, teilt Wegzug-Steuer auf mehrere Familienmitglieder.",
        "Bei aktiver Op-GmbH-Tätigkeit + DE-Holding: Op-GmbH bleibt operativ in DE, du wohnst woanders. Gewinn-Verlagerung über Holding-Ausschüttung möglich."
      ],
      "description": "Strategie 1: Holding-GmbH gründen + Op-GmbH-Anteile einbringen (§21 UmwStG, 7-Jahres-Sperrfrist). Bei Wegzug: nur Holding-Anteile betroffen, Op-GmbH bleibt steuerlich unverändert."
    },
    "substanz-zielland": {
      "checklist": [
        "Echter Wohnsitz im Zielland (Mietvertrag oder Immobilien-Kauf)",
        "Mind. 183 Tage/Jahr im Zielland (typisches Steuer-Residenz-Kriterium)",
        "Lokales Bankkonto + Kreditkarte",
        "Lokale Krankenversicherung",
        "Sozialleben dokumentiert (Mitgliedschaften, Vereine, Foto-Beweise)",
        "Familie/Lebenspartner mitziehen (sonst BMF-Lebens-Mittelpunkt-Test schwieriger)",
        "DE-Wohnsitz aufgeben: Mietvertrag kündigen, Möbel verkaufen, Auto ummelden",
        "Ummeldung beim Einwohnermeldeamt + Abmeldung in DE",
        "DE-Steuerberater informieren + letzte Erklärung als unbeschränkt-steuerpflichtig"
      ],
      "warning": "BMF prüft Wohnsitz nach Lebens-Mittelpunkt-Test (Familie, Beruf, soziale Bindungen). Mailbox-Wegzug ohne echte Substanz wird zurückqualifiziert + Steuer-Hinterziehungs-Vorwurf.",
      "description": "Pflicht-Substanz vermeidet BMF-Rückqualifizierung des Wohnsitzes nach DE. Echte Wohnung, lokale Bankkonten, Sozialleben, Geschäftsentscheidungen vor Ort."
    },
    "popular-routes": {
      "extendedNotes": [
        "Portugal (NHR-Reform 2024): klassischer NHR endet 31.12.2023. Neuer 'IFICI'-Status für Tech/Wissenschaft. Wegzug-Steuer EU-stundbar. Beliebt: Lissabon, Algarve.",
        "Zypern (Non-Dom): 17 Jahre keine Steuer auf Dividenden + Zinsen + Royalties bei Non-Dom-Status. KSt 12,5 %, oft IP-Box. EU-Stundung möglich. Beliebt für Online-Brands.",
        "Italien (Impatriati 2024): 50 % ESt-Befreiung 5+5 Jahre wenn Impatriato-Voraussetzungen erfüllt (Hochqualifizierte). Wegzug-Steuer EU-stundbar.",
        "Schweiz (Pauschalbesteuerung): nur für non-CH-Einkommen, 'Pauschal' nach Lebenshaltung 5x. Drittland → Stundung mit 6 % Verzinsung. Verbot in einigen Kantonen (Zürich, BS, BL, AR, SH).",
        "Dubai (UAE): 0 % ESt + 9 % KSt seit 2023. Drittland → 7-Jahres-Raten + 6 % Zinsen für Wegzug-Steuer. Hohe Setup-Kosten + DBA-Vorteile begrenzt.",
        "Estland (E-Residency-Trap!): KEIN Wegzug-Vorteil. E-Residency = Business-Setup, NICHT Steuer-Residenz. Echter Wegzug nach EE: niedrige KSt (0 % auf thesaurierte Gewinne), aber Wohnsitz-Pflicht streng.",
        "Top-Vermeidungs-Strategie: Holding-Restrukturierung 12-18 Monate vorher → niedriger Wegzug-Wert. Plus Wegzug in EU/EWR → zinslose Stundung."
      ],
      "description": "Top-Routes für DE-Auswanderer 2026: Portugal (post-NHR), Zypern Non-Dom, Italien Impatriati, Schweiz Pauschalbesteuerung, Dubai (Drittland-Risiko)."
    }
  },
  "mitarbeiter-beteiligung": {
    "vehikel-wahl": {
      "checklist": [
        "Rechtsform prüfen: GmbH- und UG-Anteile lassen sich nur mit notariellem Vertrag übertragen (§ 15 Abs. 3 GmbHG). Jede Übertragung an Mitarbeitende heißt also Notartermin.",
        "Wie viele Personen sollen in den nächsten 2 Jahren beteiligt werden? Bei vielen kleinen Beteiligungen wird jede Notarrunde teuer, das spricht für ein virtuelles Programm (VSOP) oder eine Pool-Gesellschaft.",
        "Was erwarten eure Kandidaten? Senior-Hires fragen eher nach echten Anteilen; viele Mitarbeitende sind mit einem VSOP zufrieden, wenn sie es verstehen.",
        "Gibt es schon Investoren mit Zustimmungsrechten? Dann vorher klären, welches Modell sie mittragen.",
        "Steuerfolgen grob kennen: VSOP-Zahlungen sind Arbeitslohn im Jahr der Auszahlung. Echte Anteile sind ein geldwerter Vorteil bei Übertragung, die Steuer kann nach § 19a EStG aufgeschoben werden (Schritt 5).",
        "Entscheidung als Gesellschafterbeschluss festhalten, bevor ihr Kandidaten Prozente nennt."
      ],
      "externalLinks": [
        {
          "label": "§ 19a EStG (Vermögensbeteiligungen, Steueraufschub)",
          "url": "https://www.gesetze-im-internet.de/estg/__19a.html"
        },
        {
          "label": "§ 15 GmbHG (Übertragung von Geschäftsanteilen)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        },
        {
          "label": "Startup-Verband (Positionen und Material zu Mitarbeiterbeteiligung)",
          "url": "https://startupverband.de"
        }
      ],
      "extendedNotes": [
        "VSOP (Virtual Stock Option Plan): Die Gesellschaft verspricht eine Zahlung, deren Höhe sich am Wert virtueller Anteile bemisst, meist nur bei einem Exit. Kein Stimmrecht, kein Eintrag in die Gesellschafterliste, kein Notar. Für Mitarbeitende ist die Zahlung Arbeitslohn.",
        "ESOP im engeren Sinn: Optionen auf echte Geschäftsanteile. Bei einer GmbH braucht die spätere Übertragung oder Kapitalerhöhung einen Notar, danach wird die Gesellschafterliste geändert. Mehr Aufwand, dafür echte Beteiligung mit Gesellschafterrechten.",
        "Direkte Anteile, oft gebündelt: Damit nicht jede Mitarbeiterin in der Gesellschafterversammlung sitzt, halten viele Startups die Mitarbeiteranteile in einer Pool-Gesellschaft oder über einen Treuhänder.",
        "§ 19a EStG gilt nur für echte Vermögensbeteiligungen, nicht für VSOP. Er schiebt die Lohnsteuer auf den Vorteil nach hinten, zum Beispiel bis zum Verkauf der Anteile.",
        "Einschätzung: Für die ersten Mitarbeitenden ist ein VSOP meist schneller und günstiger umgesetzt. Echte Anteile lohnen sich eher, wenn wenige Schlüsselpersonen langfristig an Bord bleiben sollen."
      ]
    },
    "esop-pool": {
      "checklist": [
        "Poolgröße festlegen (Richtwert in frühen Runden 10-15 %) und immer auf das voll verwässerte Kapital beziehen (fully diluted: ausgegebene Anteile + zugesagte Optionen/virtuelle Anteile + unverteilter Pool)",
        "Verteilung planen: Wie viel geht an die nächsten 12-24 Monate an Hires, wie viel bleibt Reserve?",
        "Vor der nächsten Finanzierungsrunde klären, ob der Pool vor der Runde (pre-money) oder danach (post-money) aufgestockt wird. Pre-money verwässert nur die bisherigen Gesellschafter.",
        "Bei echten Anteilen: Satzung um genehmigtes Kapital ergänzen (§ 55a GmbHG, höchstens die Hälfte des Stammkapitals, für bis zu 5 Jahre) oder eine Pool-Gesellschaft gründen. Satzungsänderungen müssen notariell beurkundet werden (§ 53 Abs. 3 GmbHG).",
        "Bei VSOP: Pool und Regeln in den Planbedingungen festlegen und per Gesellschafterbeschluss freigeben",
        "Zuständigkeit regeln: Wer darf Zuteilungen bis zu welcher Größe zusagen?",
        "Pool im Cap Table als eigene Zeile führen (Tabelle oder Software wie Ledgy oder Carta)"
      ],
      "fields": [
        {
          "name": "pool_size_percent",
          "label": "Pool-Größe (% des Cap-Table)",
          "type": "number"
        },
        {
          "name": "vehikel",
          "label": "VSOP / ESOP / Mix"
        }
      ],
      "externalLinks": [
        {
          "label": "§ 55a GmbHG (genehmigtes Kapital)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__55a.html"
        },
        {
          "label": "§ 53 GmbHG (Satzungsänderung)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__53.html"
        }
      ],
      "extendedNotes": [
        "Häufiger Fehler: Gründer sagen einzelnen Personen mündlich Prozente zu, bevor es einen Pool gibt. Spätestens in der Due Diligence einer Finanzierungsrunde kommen diese Zusagen auf den Tisch und müssen nachträglich sauber gemacht werden.",
        "Nennt in Zusagen lieber eine Anzahl virtueller Anteile plus den aktuellen Gesamtbestand statt eines Prozentwerts. Prozente ändern sich mit jeder Runde, die Anzahl nicht."
      ]
    },
    "vesting": {
      "checklist": [
        "Marktüblich: 4 Jahre Vesting, davon 1 Jahr Cliff",
        "Vesting-Start festlegen: Arbeitsbeginn oder Zuteilungsdatum",
        "Vor dem Cliff ausgeschieden: 0 % verdient",
        "Nach dem Cliff: 25 % auf einmal, danach 1/48 pro Monat (oder quartalsweise)",
        "Good Leaver (z. B. betriebsbedingte Kündigung, Krankheit, Tod): verdiente Anteile bleiben",
        "Bad Leaver (z. B. fristlose Kündigung aus wichtigem Grund, Wettbewerbsverstoß): verdiente Anteile verfallen ganz oder teilweise",
        "Eigenkündigung ausdrücklich regeln, statt sie stillschweigend als Bad Leaver zu behandeln",
        "Acceleration festlegen: Single Trigger (Exit allein) oder Double Trigger (Exit und danach Kündigung)",
        "Was beim Exit mit noch nicht verdienten Anteilen passiert, schriftlich regeln"
      ],
      "externalLinks": [
        {
          "label": "§ 307 BGB (Inhaltskontrolle vorformulierter Klauseln)",
          "url": "https://www.gesetze-im-internet.de/bgb/__307.html"
        },
        {
          "label": "§ 34 GmbHG (Einziehung von Geschäftsanteilen)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__34.html"
        }
      ],
      "extendedNotes": [
        "VSOP-Bedingungen sind vorformulierte Vertragsbedingungen. Arbeitsgerichte prüfen sie wie AGB: Klauseln, die Mitarbeitende unangemessen benachteiligen, sind unwirksam (§ 307 BGB). Besonders riskant sind Regeln, die bei jeder Eigenkündigung auch schon verdiente Anteile ersatzlos streichen. Lasst die Leaver-Klauseln anwaltlich prüfen.",
        "Bei echten GmbH-Anteilen wird Vesting meist über Rückübertragungs- oder Einziehungsrechte umgesetzt. Die Pflicht, einen Geschäftsanteil abzutreten, braucht die notarielle Form (§ 15 Abs. 4 GmbHG). Eine Einziehung gegen den Willen des Gesellschafters geht nur, wenn sie schon in der Satzung stand, als er den Anteil bekam (§ 34 Abs. 2 GmbHG)."
      ]
    },
    "bewertung": {
      "description": "Beim VSOP legt ihr je virtuellem Anteil einen Basispreis (Strike oder Hurdle) fest; ausgezahlt wird nur der Wert darüber. Bei echten Anteilen bestimmt der gemeine Wert der Anteile, wie hoch der steuerpflichtige Vorteil ist.",
      "checklist": [
        "Bezugswert wählen: Bewertung der letzten Finanzierungsrunde oder ein nachvollziehbar hergeleiteter Wert",
        "VSOP: Basispreis je virtuellem Anteil festlegen; Auszahlung = Erlös je Anteil beim Exit minus Basispreis",
        "Echte Anteile oder Optionen: Ausübungspreis festlegen; die Differenz zum gemeinen Wert bei Übertragung ist steuerpflichtiger Arbeitslohn",
        "Liquidationspräferenzen der Investoren einrechnen: Beim Exit wird zuerst die Präferenz bedient, VSOP-Zahlungen hängen meist am Erlös der Stammanteile",
        "Für jede Person ein Rechenbeispiel mit drei Exit-Szenarien (niedrig, mittel, hoch) vorbereiten",
        "Jede neue Zuteilungswelle neu bewerten; spätere Hires haben in der Regel höhere Basispreise",
        "Bewertungsgrundlage schriftlich ablegen, für Finanzamt und Due Diligence"
      ],
      "externalLinks": [
        {
          "label": "§ 3 Nr. 39 EStG (Freibetrag 2.000 €, Wertansatz gemeiner Wert)",
          "url": "https://www.gesetze-im-internet.de/estg/__3.html"
        }
      ],
      "extendedNotes": [
        "Den Begriff 409A-Bewertung liest man oft in US-Vorlagen; er gilt in Deutschland nicht. Für die Lohnsteuer auf echte Anteile ist der gemeine Wert anzusetzen (§ 3 Nr. 39 EStG). Als Anhaltspunkt dient häufig eine zeitnahe Finanzierungsrunde. Klärt die Methode vorab mit eurer Steuerberatung.",
        "Ein externes Gutachten kostet je nach Umfang mehrere Tausend Euro (Richtwert 2.000-8.000 €). Vor der ersten Runde reicht oft eine dokumentierte eigene Herleitung."
      ]
    },
    "steuer-zukunft": {
      "description": "§ 19a EStG gilt nur für echte Vermögensbeteiligungen: Die Lohnsteuer auf den Vorteil wird erst später fällig, etwa beim Verkauf, nach 15 Jahren oder beim Ende des Arbeitsverhältnisses. VSOP-Zahlungen sind normaler Arbeitslohn im Jahr der Auszahlung.",
      "checklist": [
        "Unternehmen prüfen (§ 19a Abs. 3 EStG): Gründung höchstens 20 Jahre her, weniger als 1.000 Beschäftigte und höchstens 100 Mio. € Jahresumsatz oder 86 Mio. € Bilanzsumme (vierfache bzw. doppelte KMU-Schwellen); reicht auch, wenn die Werte in einem der sechs Vorjahre eingehalten wurden",
        "Beteiligung muss zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt werden, also keine Gehaltsumwandlung",
        "Freibetrag mitnehmen: bis 2.000 € Vorteil im Jahr steuerfrei, wenn das Angebot allen offensteht, die seit mindestens einem Jahr beschäftigt sind (§ 3 Nr. 39 EStG)",
        "Aufschub läuft über die Lohnabrechnung und nur mit Zustimmung des Mitarbeiters; in der Einkommensteuererklärung nachholen geht nicht (§ 19a Abs. 2 EStG)",
        "Steuer wird fällig bei Verkauf oder Übertragung der Anteile, 15 Jahre nach der Übertragung oder beim Ende des Dienstverhältnisses (§ 19a Abs. 4 EStG)",
        "Option für die Firma: Erklärt ihr unwiderruflich, für die Lohnsteuer zu haften, entfallen die Auslöser 15 Jahre und Jobwechsel; dann zählt nur noch der Verkauf (§ 19a Abs. 4a EStG)",
        "Liegen mindestens 3 Jahre zwischen Übertragung und Besteuerung, gilt die Fünftelregelung (§ 19a Abs. 4 EStG i. V. m. § 34 Abs. 1 EStG)",
        "Sind die Anteile bei der späteren Besteuerung weniger wert, wird höchstens der niedrigere Wert (abzüglich Zuzahlungen) besteuert",
        "Anrufungsauskunft beim Betriebsstättenfinanzamt einholen: Es bestätigt den nicht besteuerten Vorteil (§ 19a Abs. 5 EStG)",
        "Im Lohnkonto aufzeichnen; Aufbewahrung endet frühestens 6 Jahre nach der späteren Besteuerung (§ 19a Abs. 6 EStG)",
        "VSOP: kein § 19a. Die Auszahlung ist Arbeitslohn mit Lohnsteuer und Sozialabgaben bis zur Beitragsbemessungsgrenze"
      ],
      "externalLinks": [
        {
          "label": "§ 19a EStG",
          "url": "https://www.gesetze-im-internet.de/estg/__19a.html"
        },
        {
          "label": "§ 3 EStG (Nr. 39: Freibetrag 2.000 €)",
          "url": "https://www.gesetze-im-internet.de/estg/__3.html"
        },
        {
          "label": "§ 34 EStG (Fünftelregelung)",
          "url": "https://www.gesetze-im-internet.de/estg/__34.html"
        }
      ],
      "extendedNotes": [
        "Vor der Reform 2024 war das Problem Dry Income: Mitarbeitende mussten den Vorteil sofort versteuern, obwohl sie die Anteile nicht verkaufen konnten. § 19a löst das für echte Anteile, aber nur, wenn die Lohnabrechnung ihn im Monat der Übertragung anwendet.",
        "Häufiger Irrtum: Mitarbeitende glauben, sie könnten § 19a selbst in der Steuererklärung beantragen. Das Gesetz schließt das aus. Sprecht vor der ersten Übertragung mit eurem Lohnbüro.",
        "Die Haftungserklärung nach Abs. 4a schützt Mitarbeitende beim Jobwechsel vor einer Steuerzahlung ohne Verkaufserlös, verlagert aber das Lohnsteuerrisiko auf die Firma. Rechnet das mit der Steuerberatung durch."
      ]
    },
    "doku": {
      "description": "Pflichtunterlagen: Planbedingungen (VSOP-Plan oder Beteiligungsplan), Pool-Beschluss, Zuteilungsschreiben je Person und ein verständliches Erklärblatt. Ein einmal sauber aufgesetzter Master spart bei jeder weiteren Zuteilung Anwaltskosten.",
      "checklist": [
        "Planbedingungen einmal als Master anwaltlich aufsetzen lassen",
        "Gesellschafterbeschluss zu Pool und Plan",
        "Zuteilungsschreiben je Person: Anzahl, Basispreis, Vesting-Start, Cliff, Leaver-Regeln",
        "Bei echten Anteilen: notarielle Urkunden und neue Gesellschafterliste beim Handelsregister",
        "Erklärblatt in einfacher Sprache mit Rechenbeispiel und Steuerhinweis",
        "Cap Table nach jeder Zuteilung, jedem Ausscheiden und jeder Runde aktualisieren",
        "Jährliches Update an alle Beteiligten: verdiente Anteile, letzter Bewertungsstand",
        "Bei § 19a: Angaben im Lohnkonto aufzeichnen (siehe Schritt 5)"
      ],
      "externalLinks": [
        {
          "label": "Startup-Verband",
          "url": "https://startupverband.de"
        },
        {
          "label": "Carta (Cap-Table-Software)",
          "url": "https://carta.com"
        },
        {
          "label": "Ledgy (Cap-Table- und Beteiligungssoftware)",
          "url": "https://ledgy.com"
        }
      ],
      "extendedNotes": [
        "Bis zur ersten Finanzierungsrunde reicht für den Cap Table meist eine saubere Tabelle. Software wie Ledgy oder Carta lohnt sich, wenn viele Beteiligte, mehrere Runden und Vesting-Pläne zusammenkommen. Preise stehen beim Anbieter.",
        "Mustervorlagen aus dem Netz stammen oft aus den USA (Stock Options, 409A). Für eine deutsche GmbH passen sie nicht ohne Anpassung."
      ]
    },
    "exit-handling": {
      "description": "Bei einem Exit (Verkauf, Börsengang, Übernahme) greifen die Acceleration-Regeln, Ansprüche werden berechnet und ausgezahlt. VSOP-Zahlungen laufen über die Lohnabrechnung, echte Anteile werden mit verkauft.",
      "checklist": [
        "Planbedingungen ziehen: Welcher Trigger gilt (Single oder Double)? Was passiert mit nicht verdienten Anteilen?",
        "Je Person verdiente Anteile und Auszahlungsbetrag berechnen, Liquidationspräferenzen berücksichtigen",
        "VSOP: Auszahlung über die Lohnabrechnung als sonstiger Bezug mit Lohnsteuer und Sozialabgaben; die Fünftelregelung kann greifen, wenn die Zahlung eine Vergütung für eine mehrjährige Tätigkeit ist (§ 34 Abs. 2 Nr. 4 EStG)",
        "Echte Anteile: Verkauf mit notariellem Vertrag (§ 15 GmbHG). Mit § 19a wird der aufgeschobene Vorteil jetzt als Arbeitslohn besteuert; der Wertzuwachs danach ist Veräußerungsgewinn (je nach Beteiligungshöhe § 17 oder § 20 EStG)",
        "Mit dem Käufer klären, ob das Programm beim Closing abgelöst wird und ob Teile als Earn-out fließen",
        "Cap Table und Gesellschafterliste nach dem Closing aktualisieren",
        "Mitarbeitenden rechtzeitig empfehlen, eine eigene Steuerberatung einzuholen"
      ],
      "warning": "VSOP-Zahlungen beim Exit sind Arbeitslohn: Arbeitgeber (oder Käufer) müssen Lohnsteuer und Sozialabgaben einbehalten und abführen. Plant das im Kaufvertrag ein, sonst fehlt am Closing-Tag Liquidität für die Abgaben.",
      "externalLinks": [
        {
          "label": "§ 34 EStG (außerordentliche Einkünfte)",
          "url": "https://www.gesetze-im-internet.de/estg/__34.html"
        }
      ]
    }
  },
  "co-founder-agreement": {
    "equity-split": {
      "checklist": [
        "Beiträge getrennt auflisten: Vollzeit oder Teilzeit, eingebrachtes Geld, Sacheinlagen (Code, Marke, Kundenkontakte), Branchenwissen, Rolle",
        "Leitfrage: Wer trägt in den nächsten 4 Jahren welchen Teil der Arbeit und des Risikos? Die Idee allein ist selten viel wert.",
        "Geld getrennt behandeln: als Darlehen, Wandeldarlehen oder Anteilskauf zum gleichen Wert wie bei allen anderen",
        "Teilzeit-Gründer: niedrigerer Anteil oder Vesting erst ab dem Vollzeit-Start",
        "Mehrheiten prüfen: Satzungsänderungen brauchen drei Viertel der abgegebenen Stimmen (§ 53 Abs. 2 GmbHG). Wer mehr als 25 % hält, kann sie blockieren.",
        "Pool für Mitarbeitende und spätere Mitgründer vorab einplanen (Richtwert 10-15 %)",
        "Ergebnis mit Begründung schriftlich festhalten; bei Uneinigkeit eine neutrale Moderation holen"
      ],
      "externalLinks": [
        {
          "label": "Slicing Pie (dynamisches Modell zur Anteilsverteilung)",
          "url": "https://slicingpie.com"
        },
        {
          "label": "Y Combinator Library (Artikel zu Gründeranteilen)",
          "url": "https://www.ycombinator.com/library"
        },
        {
          "label": "§ 53 GmbHG (Mehrheit für Satzungsänderungen)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__53.html"
        }
      ],
      "warning": "50/50 ohne Regel für Pattsituationen ist das größte Risiko: Bei Stimmengleichheit kommt kein Beschluss zustande. Wenn ihr 50/50 wollt, braucht ihr einen Deadlock-Mechanismus (Schritt 5)."
    },
    "vesting-cliff": {
      "checklist": [
        "Marktüblich: 4 Jahre Vesting, 1 Jahr Cliff",
        "Startpunkt festlegen (Gründung oder Vollzeitstart) und schon geleistete Zeit anrechnen",
        "Umsetzung in der GmbH: Kaufoption (Call Option) der Gesellschaft oder der Mitgründer oder ein Einziehungsrecht in der Satzung (§ 34 GmbHG)",
        "Die Pflicht, Anteile bei Ausscheiden abzutreten, braucht die notarielle Form (§ 15 Abs. 4 GmbHG); eine Vereinbarung nur unter Anwälten reicht nicht",
        "Preis bei Rückübertragung festlegen: Good Leaver meist Verkehrswert (für verdiente Anteile), Bad Leaver oft Nennwert. Zu niedrige Abfindungen können unwirksam sein, deshalb anwaltlich prüfen.",
        "Good Leaver definieren (z. B. Krankheit, Abberufung ohne wichtigen Grund) und Bad Leaver (z. B. Kündigung aus wichtigem Grund, Wettbewerbsverstoß)",
        "Tod und Berufsunfähigkeit regeln",
        "Acceleration bei Exit: Single Trigger oder Double Trigger",
        "Investoren fragen in Finanzierungsrunden regelmäßig nach Founder-Vesting; wer es schon hat, verhandelt aus besserer Position"
      ],
      "externalLinks": [
        {
          "label": "§ 15 GmbHG (Abtretung, notarielle Form)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        },
        {
          "label": "§ 34 GmbHG (Einziehung)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__34.html"
        }
      ],
      "extendedNotes": [
        "Eine Einziehung gegen den Willen des Gesellschafters ist nur möglich, wenn die Voraussetzungen schon in der Satzung standen, als er den Anteil erworben hat (§ 34 Abs. 2 GmbHG). Später nachschieben geht nur mit seiner Zustimmung. Deshalb gehört die Leaver-Regel in die Gründungssatzung oder in die erste Gesellschaftervereinbarung.",
        "Gerichte schauen bei Klauseln genau hin, mit denen ein Gesellschafter aus der GmbH gedrängt werden kann. Knüpft die Rückübertragung an das Ende der Mitarbeit oder der Geschäftsführung und lasst die Formulierung von einer Anwältin mit Gesellschaftsrecht prüfen.",
        "UG und GmbH funktionieren hier gleich, auch bei der UG ist für Abtretungspflichten ein Notar nötig."
      ]
    },
    "rollen-entscheidungen": {
      "checklist": [
        "Wer wird Geschäftsführer, mit Einzel- oder Gesamtvertretung? Das steht im Handelsregister.",
        "Rollen beschreiben: wer verantwortet Produkt/Technik, Vertrieb, Finanzen, Operations",
        "Entscheidungsmatrix: allein (Tagesgeschäft), gemeinsam unter Gründern (z. B. Einstellungen, Ausgaben über einem Betrag), Gesellschafterbeschluss (Anteile, Satzung, Auflösung)",
        "Zustimmungskatalog in Satzung oder Gesellschaftervereinbarung: Geschäfte, die die Geschäftsführung nur mit Gesellschafterbeschluss machen darf",
        "Geschäftsführer-Anstellungsvertrag mit Gehalt, Urlaub, Vertretung bei Krankheit",
        "Sozialversicherung klären: Bei geschäftsführenden Gesellschaftern einer GmbH stellt die Krankenkasse automatisch einen Antrag auf Statusfeststellung bei der DRV (§ 7a Abs. 1 Satz 2 SGB IV); das Ergebnis hängt vor allem an Anteil und Sperrminorität",
        "Gehaltspolitik: gleiches Gehalt für alle Gründer oder nach Rolle?",
        "Quartalsgespräch unter Gründern: was läuft, was ändern wir"
      ],
      "externalLinks": [
        {
          "label": "§ 7a SGB IV (Statusfeststellung)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__7a.html"
        }
      ]
    },
    "exit-szenarien": {
      "description": "Wichtige Klauseln: Drag-Along (eine festgelegte Mehrheit kann die übrigen zum Mitverkauf verpflichten), Tag-Along (Minderheit darf zu gleichen Bedingungen mitverkaufen), Vorkaufsrecht der Mitgründer und Vinkulierung (Anteilsverkauf nur mit Zustimmung).",
      "checklist": [
        "Drag-Along: Schwelle (z. B. 50-75 % der Stimmen) und Mindestpreis festlegen; ohne Mindestpreis kann die Mehrheit zu einem Billigverkauf zwingen",
        "Tag-Along: Verkauft ein Gründer seine Mehrheit, dürfen die anderen zu gleichen Bedingungen mitverkaufen",
        "Vorkaufsrecht (Right of First Refusal): Mitgründer dürfen Anteile zuerst zu den angebotenen Bedingungen kaufen",
        "Vinkulierung in der Satzung: Abtretung nur mit Zustimmung der Gesellschaft (§ 15 Abs. 5 GmbHG)",
        "Lock-up: kein Verkauf ohne Zustimmung in den ersten Jahren",
        "Liquidationspräferenzen kommen mit Investoren dazu: Sie bekommen ihr Geld vor den Gründern zurück (1x non-participating ist verbreitet, alles darüber ist Verhandlung)",
        "Alle Pflichten zur Anteilsübertragung (Drag-Along, Vorkauf mit Abtretungspflicht) notariell beurkunden lassen (§ 15 Abs. 4 GmbHG)"
      ],
      "externalLinks": [
        {
          "label": "§ 15 GmbHG",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        }
      ]
    },
    "konflikt-resolution": {
      "description": "Ein Eskalationspfad für Streit: Gespräch, externe Mediation, Schiedsgericht. Dazu ein Ausweg für Pattsituationen, damit die Firma handlungsfähig bleibt.",
      "checklist": [
        "Stufe 1: Gespräch unter Gründern mit fester Frist (z. B. 14 Tage)",
        "Stufe 2: Mediation mit externer Mediatorin; Kosten nach Stundensatz, meist teilen sich die Gründer",
        "Stufe 3: Schiedsgericht statt staatlichem Gericht, z. B. nach der Schiedsgerichtsordnung der DIS; nicht öffentlich, aber nach Streitwert teuer",
        "Deadlock-Regel für 50/50-Teams: Wer entscheidet bei Patt (Beirat, Stichentscheid, Losverfahren für bestimmte Fragen)?",
        "Ausstiegsmechanismus für unlösbare Konflikte: Russian Roulette (A nennt einen Preis je Anteil, B muss zu diesem Preis kaufen oder verkaufen) oder Texas Shoot-out (beide bieten verdeckt, das höhere Gebot kauft)",
        "Bei Shoot-out-Klauseln Finanzierungsfähigkeit beachten: Wer weniger Geld hat, ist im Nachteil"
      ],
      "externalLinks": [
        {
          "label": "DIS (Deutsche Institution für Schiedsgerichtsbarkeit)",
          "url": "https://www.disarb.org"
        },
        {
          "label": "BAFM (Mediatorinnen und Mediatoren finden)",
          "url": "https://www.bafm-mediation.de"
        }
      ],
      "warning": "Ohne Regel für Pattsituationen kann eine 50/50-GmbH handlungsunfähig werden: Kein Beschluss kommt zustande, solange sich niemand bewegt. Ein Streit vor dem staatlichen Gericht ist öffentlich und dauert."
    },
    "ip-und-confidentiality": {
      "description": "Code, Designs, Marken und Erfindungen müssen ausdrücklich auf die GmbH übergehen. Das passiert nicht automatisch: Gründer sind keine Arbeitnehmer, und das Urheberrecht selbst ist nicht übertragbar, nur Nutzungsrechte.",
      "checklist": [
        "IP-Übertragung schriftlich: alle Rechte an Code, Designs, Texten, Domains, Marken und Erfindungen, die für die Firma entstanden sind oder entstehen",
        "Bei Software und Texten: ausschließliche, zeitlich und räumlich unbeschränkte Nutzungsrechte einräumen lassen (das Urheberrecht selbst ist nicht übertragbar, § 29 UrhG)",
        "Vor der Gründung entstandene Arbeit (Prototyp, Domain, Social-Media-Accounts) ausdrücklich einbringen",
        "Erfindungen: Patentanmeldungen auf die Gesellschaft, nicht auf einzelne Gründer",
        "Vertraulichkeit über das Ausscheiden hinaus (z. B. 5 Jahre)",
        "Wettbewerbsverbot während der Beteiligung in der Satzung oder Gesellschaftervereinbarung",
        "Nachvertragliches Wettbewerbsverbot: für Arbeitnehmer nur mit Karenzentschädigung von mindestens der Hälfte der letzten Bezüge und höchstens 2 Jahre (§§ 74, 74a HGB). Für Gesellschafter-Geschäftsführer gelten andere Maßstäbe; Dauer, Gebiet und Gegenstand eng fassen und anwaltlich prüfen.",
        "Abwerbeverbot für Kunden und Mitarbeitende (Non-Solicitation), zeitlich begrenzt"
      ],
      "externalLinks": [
        {
          "label": "§ 29 UrhG (Urheberrecht nicht übertragbar)",
          "url": "https://www.gesetze-im-internet.de/urhg/__29.html"
        },
        {
          "label": "§ 74a HGB (Grenzen des Wettbewerbsverbots)",
          "url": "https://www.gesetze-im-internet.de/hgb/__74a.html"
        }
      ]
    },
    "anwalt-doku": {
      "description": "In der GmbH steht ein Teil der Regeln in der notariellen Satzung, der Rest in einer Gesellschaftervereinbarung. Sobald diese Vereinbarung Pflichten zur Abtretung von Anteilen enthält (Vesting, Drag-Along, Vorkauf), muss auch sie notariell beurkundet werden.",
      "checklist": [
        "Anwältin oder Anwalt mit Startup- und Gesellschaftsrechtserfahrung beauftragen (Richtwert 2.000-5.000 € für eine Gesellschaftervereinbarung)",
        "Klären, was in die Satzung muss (Einziehung, Vinkulierung, Zustimmungskatalog) und was in die Gesellschaftervereinbarung",
        "Gesellschaftervereinbarung mit Abtretungspflichten notariell beurkunden (§ 15 Abs. 4 GmbHG); Notarkosten richten sich nach dem Geschäftswert (GNotKG)",
        "Mediations- und Schiedsklausel einbauen",
        "Cap Table von Anfang an führen und mit der Gesellschafterliste abgleichen",
        "Jährlicher Review-Termin: passt die Vereinbarung noch zu Rollen und Anteilen?",
        "Bei der ersten Finanzierungsrunde wird die Vereinbarung meist durch eine neue Gesellschaftervereinbarung mit den Investoren ersetzt"
      ],
      "externalLinks": [
        {
          "label": "Startup-Verband",
          "url": "https://startupverband.de"
        },
        {
          "label": "Notarsuche der Bundesnotarkammer",
          "url": "https://www.notar.de"
        },
        {
          "label": "→ Guide GmbH gründen",
          "url": "/guides/gmbh-gruendung"
        }
      ]
    }
  },
  "foerderung-stipendium": {
    "uebersicht": {
      "externalLinks": [
        {
          "label": "Existenzgründungsportal des Bundeswirtschaftsministeriums",
          "url": "https://www.existenzgruendungsportal.de"
        },
        {
          "label": "Förderdatenbank des Bundes",
          "url": "https://www.foerderdatenbank.de"
        },
        {
          "label": "→ Förderung-Datenbank im Cockpit",
          "url": "/cockpit/foerderung"
        },
        {
          "label": "→ Ratgeber Förderung für Gründer 2026",
          "url": "/ratgeber/foerderung-gruender-2026"
        }
      ],
      "extendedNotes": [
        "Aus der Arbeitslosigkeit: Gründungszuschuss der Arbeitsagentur, 6 Monate in Höhe des Arbeitslosengelds plus 300 €, danach bis zu 9 Monate 300 € (§ 94 SGB III). Antrag vor dem Start (eigener Schritt am Ende).",
        "Aus Hochschule und Forschung: EXIST-Gründungsstipendium (12 Monate, 1.000-3.000 € im Monat je Person plus Sach- und Coachingmittel) und Länderstipendien (z. B. NRW 1.200 €, Berlin bis 2.500 € im Monat).",
        "Förderkredite: KfW ERP-Gründerkredit StartGeld (067) bis 200.000 €, ERP-Förderkredit Gründung und Nachfolge (077) bis 500.000 € je Antragsteller. Antrag über die Hausbank, vor Beginn des Vorhabens.",
        "Für Investoren: INVEST zahlt Business Angels 15 % ihrer Einlage zurück und beim Exit 25 % des Gewinns (bis zur Höhe des Erwerbszuschusses).",
        "Beteiligungen: HTGF (Tech-Startups bis 3 Jahre, Erstinvestments typischerweise ab 800.000 €) und EIC Accelerator (EU, Zuschuss bis 2,5 Mio. €).",
        "Beratung: BAFA bezuschusst Unternehmensberatungen für KMU; die Richtlinie läuft bis Ende 2028.",
        "Reihenfolge: Zuerst alles, was vor dem Start beantragt werden muss (Gründungszuschuss, KfW, Beratungsförderung), dann Stipendien, dann Investorenförderung."
      ]
    },
    "exist-stipendium": {
      "checklist": [
        "Wer: Studierende (mindestens 50 % des Studiums geschafft), Absolventen bis 5 Jahre nach Abschluss, wissenschaftliche Mitarbeitende bis 5 Jahre nach Ausscheiden; Team bis 3 Personen, mehrheitlich Absolventen",
        "Eine Person mit Berufsausbildung oder älterem Abschluss kann im Team dabei sein",
        "Gründung darf noch nicht erfolgt sein: EXIST fördert die Vorgründungsphase",
        "Stipendium je Person und Monat: Promovierte 3.000 €, Hochschulabschluss 2.500 €, Berufsausbildung 2.000 €, Studierende 1.000 €, plus 150 € je Kind",
        "Sachpauschale: 10.000 € (Einzelgründung) bzw. 30.000 € (Team); Coachingpauschale 5.000 €",
        "Dauer: 12 Monate",
        "Weg: Gründungsnetzwerk der eigenen Hochschule ansprechen, Ideenpapier schreiben, Mentorin aus der Hochschule finden",
        "Antragstellerin ist die Hochschule oder Forschungseinrichtung; sie stellt auch einen Arbeitsplatz für ein Jahr",
        "Antrag jederzeit möglich, über den Projektträger Jülich",
        "Die Idee muss innovativ sein (neues Produkt oder neue Dienstleistung mit klarem Alleinstellungsmerkmal); reine Handelsmodelle haben es schwer"
      ],
      "externalLinks": [
        {
          "label": "EXIST (Programmseite)",
          "url": "https://exist.de"
        }
      ],
      "extendedNotes": [
        "Weitere EXIST-Linien: EXIST-Women für Akademikerinnen mit einer ersten Gründungsidee und EXIST-Forschungstransfer für entwicklungsintensive Deep-Tech-Vorhaben mit vorhandenem Machbarkeitsnachweis. Konditionen auf exist.de.",
        "Typische Schwächen in Ideenpapieren: unklarer Kundennutzen, kein Wettbewerbsvergleich, Meilensteine ohne Zahlen. Lasst das Papier vor der Einreichung vom Gründungsnetzwerk gegenlesen."
      ]
    },
    "kfw-startgeld": {
      "checklist": [
        "Wer: Gründer, Freiberufler und kleine Unternehmen, die weniger als 5 Jahre am Markt sind (gerechnet ab dem ersten Umsatz)",
        "Kleines Unternehmen: weniger als 50 Mitarbeitende und höchstens 10 Mio. € Umsatz oder Bilanzsumme",
        "Kreditbetrag: bis 200.000 € je Vorhaben, davon höchstens 80.000 € für Betriebsmittel; auch Nebenerwerb ist förderfähig",
        "Antrag über eine Bank oder Sparkasse (Finanzierungspartner) vor Beginn des Vorhabens, nicht direkt bei der KfW",
        "Die KfW stellt die Bank zu 80 % von der Haftung frei; die Bank prüft trotzdem Bonität und Konzept",
        "Laufzeiten: bis 5 Jahre mit höchstens 1 tilgungsfreien Jahr oder bis 10 Jahre mit höchstens 2 tilgungsfreien Jahren; Zins fest für die ganze Laufzeit",
        "Außerplanmäßige Tilgungen nur gegen Vorfälligkeitsentschädigung",
        "Abruf binnen 12 Monaten; ab 6 Monaten nach Zusage kostet nicht abgerufenes Geld 0,15 % Bereitstellungsprovision pro Monat",
        "Unterlagen: Businessplan mit Finanzplan, Lebenslauf, Vermögensübersicht",
        "Nicht mit anderen haftungsfreigestellten KfW-Programmen für dasselbe Vorhaben kombinierbar"
      ],
      "externalLinks": [
        {
          "label": "KfW ERP-Gründerkredit StartGeld (067)",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCnden-Nachfolgen/F%C3%B6rderprodukte/ERP-Gr%C3%BCnderkredit-Startgeld-(067)/"
        },
        {
          "label": "KfW ERP-Förderkredit Gründung und Nachfolge (077)",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCndung-und-Nachfolge/F%C3%B6rderprodukte/ERP-F%C3%B6rderkredit-Gr%C3%BCndung-und-Nachfolge-(077)/"
        },
        {
          "label": "KfW (Anbieterprofil)",
          "url": "/anbieter/kfw-gruenderkredit"
        },
        {
          "label": "Bürgschaftsbanken (Anbieterprofil)",
          "url": "/anbieter/buergschaftsbanken"
        }
      ],
      "extendedNotes": [
        "Größerer Bedarf: Der ERP-Förderkredit Gründung und Nachfolge (077) finanziert bis 500.000 € je Antragsteller, höchstens 35 % der förderfähigen Kosten, mit bis zu 15 Jahren Laufzeit und 5 tilgungsfreien Jahren (Merkblatt Stand 10.12.2025).",
        "KfW-Kredite laufen immer über eine Bank, die den Antrag durchleitet. Reine Online-Konten ohne Kreditgeschäft können das nicht. Fragt eure Hausbank, eine Sparkasse oder Volksbank; lehnt eine Bank ab, ist eine andere Bank ein neuer Versuch.",
        "Fehlen Sicherheiten, kann eine Bürgschaftsbank einen Teil des Kreditrisikos übernehmen."
      ]
    },
    "invest-bafa": {
      "description": "Investiert ein Business Angel, bekommt er 15 % seiner Einlage vom BAFA zurück (Erwerbszuschuss) und beim späteren Verkauf 25 % des Gewinns (Exitzuschuss). Das Startup holt sich vorher eine Förderfähigkeitsbescheinigung und kann damit bei Angels werben.",
      "checklist": [
        "Startup: Kapitalgesellschaft oder eG, jünger als 7 Jahre, weniger als 50 Vollzeitstellen, höchstens 10 Mio. € Umsatz oder Bilanzsumme, Sitz im EWR mit Niederlassung oder Betriebsstätte in Deutschland",
        "Innovativ: Patent bis 15 Jahre alt, öffentliche F&E-Förderung oder Innovationspreis in den letzten 2 Jahren, sonst ein kostenloses Kurzgutachten nach Aufforderung durch das BAFA",
        "Investor: natürliche Person mit Hauptwohnsitz im EWR, nicht mit dem Startup verbunden; alternativ eine Business-Angel-GmbH/UG mit höchstens 10 Gesellschaftern (nur natürliche Personen)",
        "Mindestens 10.000 € Einlage; bei Meilensteinzahlungen jede Zahlung mindestens 10.000 €",
        "Bezuschusst werden pro Unternehmen bis 3 Mio. € Investitionen je Kalenderjahr",
        "Erwerbszuschuss 15 %, ausgezahlt nach Übernahme der Anteile; bei Wandeldarlehen erst nach der Wandlung",
        "Mindesthaltedauer 3 Jahre; Anteile voll an Chancen und Risiken beteiligt",
        "Exitzuschuss 25 % des Veräußerungsgewinns (mindestens 2.000 € Gewinn), höchstens in Höhe des Erwerbszuschusses, nur für natürliche Personen",
        "Nur Erstbeteiligungen; Anschlussinvestments desselben Investors werden nicht gefördert",
        "Klauseln im Beteiligungsvertrag müssen marktüblich sein (aktualisierte BAFA-Kriterien seit 01.05.2025)"
      ],
      "externalLinks": [
        {
          "label": "BAFA: INVEST – Zuschuss für Wagniskapital",
          "url": "https://www.bafa.de/DE/Wirtschaft/Beratung_Finanzierung/Invest/invest_node.html"
        }
      ]
    },
    "regional": {
      "description": "Viele Länder zahlen eigene Gründungsstipendien oder Zuschüsse, meist über Hochschulen, Inkubatoren oder Gründungsnetzwerke. Prüft, ob sich ein Landesprogramm zeitlich mit EXIST überschneidet; zwei Stipendien für denselben Zeitraum schließen sich meist aus.",
      "externalLinks": [
        {
          "label": "Berlin: Berliner Startup Stipendium (Pressemitteilung März 2026)",
          "url": "https://www.berlin.de/sen/web/presse/pressemitteilungen/2026/pressemitteilung.1653813.php"
        },
        {
          "label": "NRW: Gründungsstipendium.NRW",
          "url": "https://www.wirtschaft.nrw/gruendungsstipendiumnrw"
        },
        {
          "label": "Hamburg: IFB Innovationsstarter (InnoFounder, InnoRampUp, InnoFinTech)",
          "url": "https://www.ifbhh.de/programme/gruender-unternehmen/gruenden-und-nachfolgen/innovatives-startup-gruenden"
        },
        {
          "label": "Bayern: Wissens- und Technologietransfer (u. a. FLÜGGE)",
          "url": "https://www.stmwk.bayern.de/ministerium/hochschule-und-forschung/forschung/wissenstransfer.html"
        },
        {
          "label": "Baden-Württemberg: Start-up BW",
          "url": "https://www.startupbw.de"
        }
      ],
      "extendedNotes": [
        "Berlin: Berliner Startup Stipendium, bis zu 12 Monate mit bis zu 2.500 € im Monat, vergeben über Inkubatoren und Hochschulen (2. Fördercall seit 1. März 2026).",
        "NRW: Gründungsstipendium.NRW, 1.200 € im Monat für 1 Jahr plus Coaching; gemischte Teams erhalten über Diversität+ weitere 300 € pro Person und Monat. Bewerbung über zertifizierte Gründungsnetzwerke.",
        "Hamburg: InnoFounder bis 75.000 € (2.500 € pro Monat und Person, bis 1 Jahr nach Gründung), InnoRampUp bis 150.000 € für Deep-Tech bis 2 Jahre nach Gründung, InnoFinTech bis 200.000 € bis 3 Jahre nach Gründung.",
        "Bayern: FLÜGGE unterstützt Gründungswillige an staatlichen Hochschulen; Konditionen beim Gründungszentrum der Hochschule erfragen.",
        "Baden-Württemberg: Junge Innovatoren fördert Ausgründungen aus Hochschulen über eine befristete Stelle an der Hochschule; Ansprechpartner ist das Gründungszentrum. Start-up BW bündelt die Landesangebote.",
        "Andere Länder: In der Förderdatenbank des Bundes nach Bundesland filtern."
      ]
    },
    "htgf-eic": {
      "description": "HTGF (High-Tech Gründerfonds) investiert in Tech-Startups, die höchstens 3 Jahre alt sind; Erstinvestments liegen typischerweise bei 800.000 € und mehr. Der EIC Accelerator der EU kombiniert einen Zuschuss bis 2,5 Mio. € mit Beteiligungen von 1-10 Mio. €.",
      "checklist": [
        "HTGF: Unternehmen höchstens 3 Jahre alt, Sitz in Deutschland oder deutsche Betriebsstätte",
        "HTGF-Branchen: Digital Tech, Industrial Tech, Life Sciences, Chemie und angrenzende Bereiche",
        "HTGF-Erstinvestment in Pre-Seed/Seed typischerweise ab 800.000 €, in Wachstumsrunden bis 30 Mio. € für Portfoliounternehmen",
        "EIC Accelerator: KMU aus EU-Mitgliedstaaten oder assoziierten Ländern; Zuschuss bis 2,5 Mio. € (Technologiereife TRL 6-8), Investitionskomponente 1-10 Mio. €",
        "EIC-Auswahl in 3 Stufen: Kurzantrag, Vollantrag, Interview mit der Jury",
        "EIC-Budget 2027: Accelerator Open 428 Mio. €, Challenges 150 Mio. €",
        "Beide verlangen ein belastbares Team, technologischen Vorsprung und einen klaren Markt"
      ],
      "externalLinks": [
        {
          "label": "HTGF: FAQ für Gründer",
          "url": "https://www.htgf.de/en/venture-capital-investor-2/"
        },
        {
          "label": "EIC Accelerator",
          "url": "https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en"
        }
      ]
    },
    "antrags-strategie": {
      "description": "Gute Anträge sind konkret: klarer Kundennutzen, belegte Marktzahlen, Meilensteine mit Zahlen, ein realistischer Finanzplan. Und sie kommen rechtzeitig, weil viele Programme den Antrag vor dem Start verlangen.",
      "externalLinks": [
        {
          "label": "BAFA: Förderung von Unternehmensberatungen für KMU",
          "url": "https://www.bafa.de/DE/Wirtschaft/Beratung_Finanzierung/Unternehmensberatung/unternehmensberatung_node.html"
        },
        {
          "label": "RKW Kompetenzzentrum",
          "url": "https://www.rkw-kompetenzzentrum.de"
        },
        {
          "label": "→ Tool: BAFA-Beratungsförderung",
          "url": "/tools/bafa-beratung"
        },
        {
          "label": "→ Tool: Förderdatenbank",
          "url": "/tools/foerderung-db"
        }
      ],
      "extendedNotes": [
        "Zeitpunkt zuerst: Gründungszuschuss, KfW-Kredite und viele Zuschüsse müssen beantragt sein, bevor ihr startet oder Verträge unterschreibt. Ein zu früh unterschriebener Mietvertrag kann eine Förderung kosten.",
        "Markt mit Quellen beziffern (Gesamtmarkt, erreichbarer Markt, Ziel in 3 Jahren), nicht aus dem Bauch.",
        "Meilensteine messbar formulieren: '100 zahlende Testkunden bis Monat 6' statt 'wir wollen wachsen'.",
        "Finanzplan mit Annahmen: Jede Umsatzzahl braucht eine Herleitung (Kunden × Preis × Kaufhäufigkeit).",
        "Kombinationen prüfen: Manche Programme schließen sich aus, viele Zuschüsse zählen als De-minimis-Beihilfe. Haltet alle erhaltenen Förderungen in einer Liste fest.",
        "Beratung bezuschussen lassen: Das BAFA-Programm für Unternehmensberatungen läuft bis 31.12.2028; Anträge ab 1. Januar 2027 nur noch über ELSTER-Konto oder BundID.",
        "Bei Ablehnung: Begründung erfragen, Schwächen beheben und neu einreichen oder ein anderes Programm nehmen."
      ]
    },
    "gruendungszuschuss": {
      "description": "Wer aus dem Arbeitslosengeld I gründet, kann bei der Arbeitsagentur einen Gründungszuschuss bekommen: 6 Monate in Höhe des Arbeitslosengelds plus 300 €, danach auf Antrag bis zu 9 Monate weitere 300 € im Monat. Der Antrag muss vor dem Start gestellt sein.",
      "checklist": [
        "Anspruch auf Arbeitslosengeld I mit einem Restanspruch von mindestens 150 Tagen am Tag des Starts (§ 93 Abs. 2 Nr. 1 SGB III)",
        "Hauptberufliche Selbstständigkeit, mit der die Arbeitslosigkeit endet (§ 93 Abs. 1 SGB III)",
        "Antrag vor Aufnahme der Selbstständigkeit stellen (§ 324 SGB III); Gewerbeanmeldung und erste Verträge erst danach",
        "Tragfähigkeitsbescheinigung einer fachkundigen Stelle (z. B. IHK, Handwerkskammer, Fachverband, Kreditinstitut) beilegen",
        "Eigene Kenntnisse und Fähigkeiten darlegen (Lebenslauf, Zeugnisse, Weiterbildungen)",
        "Businessplan mit Finanzplan für mindestens 3 Jahre vorbereiten",
        "Phase 1: 6 Monate Arbeitslosengeld plus 300 € (§ 94 Abs. 1 SGB III)",
        "Phase 2: bis zu 9 Monate 300 € im Monat, wenn ihr die Geschäftstätigkeit mit Unterlagen nachweist (§ 94 Abs. 2 SGB III)",
        "Kein Rechtsanspruch: Die Arbeitsagentur entscheidet nach Ermessen ('kann'). Ein überzeugender Plan und gute Gründe, warum keine Anstellung in Frage kommt, helfen",
        "Wer Bürgergeld bezieht, fragt beim Jobcenter nach Einstiegsgeld"
      ],
      "externalLinks": [
        {
          "label": "§ 93 SGB III (Voraussetzungen)",
          "url": "https://www.gesetze-im-internet.de/sgb_3/__93.html"
        },
        {
          "label": "§ 94 SGB III (Höhe und Dauer)",
          "url": "https://www.gesetze-im-internet.de/sgb_3/__94.html"
        },
        {
          "label": "§ 324 SGB III (Antrag vor Leistung)",
          "url": "https://www.gesetze-im-internet.de/sgb_3/__324.html"
        },
        {
          "label": "→ Tool: Gründungszuschuss-Rechner",
          "url": "/tools/gruendungszuschuss"
        },
        {
          "label": "→ Tool: Einstiegsgeld",
          "url": "/tools/einstiegsgeld"
        }
      ],
      "warning": "Wer zuerst das Gewerbe anmeldet und dann den Antrag stellt, verliert den Anspruch in der Regel. Die Agentur kann eine verspätete Antragstellung nur zur Vermeidung unbilliger Härten zulassen (§ 324 Abs. 1 SGB III)."
    }
  },
  "vc-pitch-deck": {
    "round-strategie": {
      "checklist": [
        "Aktuelle Zahlen sammeln: Umsatz, Wachstum, Kunden, Team, monatlicher Geldverbrauch (Burn)",
        "Rundengröße rückwärts planen: Burn × 18-24 Monate bis zum nächsten belegbaren Meilenstein, plus Puffer",
        "Instrument wählen: Eigenkapitalrunde (Kapitalerhöhung beim Notar) oder Wandeldarlehen (schneller, Bewertung erst in der nächsten Runde). Deutsche Wandeldarlehen sind keine US-SAFEs und brauchen eigene Verträge.",
        "Passende Investoren je Phase: Angels und Förderprogramme in Pre-Seed, Seed-VCs und Angels in Seed, VCs mit belegtem Wachstum ab Series A",
        "Vergleichsdeals in eurer Branche und Region ansehen (Dealroom, Crunchbase), statt pauschale Bewertungstabellen zu übernehmen",
        "INVEST prüfen: Angels bekommen 15 % ihrer Einlage als Zuschuss zurück, das macht eure Runde attraktiver"
      ],
      "externalLinks": [
        {
          "label": "Dealroom",
          "url": "https://dealroom.co"
        },
        {
          "label": "Crunchbase",
          "url": "https://www.crunchbase.com"
        },
        {
          "label": "→ Guide Förderung (INVEST, HTGF, EIC)",
          "url": "/guides/foerderung-stipendium"
        },
        {
          "label": "→ Tool: Runway-Rechner",
          "url": "/tools/runway-rechner"
        }
      ],
      "extendedNotes": [
        "Rundengrößen und Bewertungen schwanken stark mit dem Markt. Belastbarer als Tabellen aus Blogs sind aktuelle Deals vergleichbarer Startups und die Einschätzung von Angels, die gerade investieren.",
        "Wandeldarlehen: Bei der Wandlung braucht es meist eine Kapitalerhöhung mit Notar. Bei INVEST gibt es den Erwerbszuschuss erst nach der Wandlung.",
        "Business Angels findet ihr u. a. über Angel-Netzwerke (z. B. Business Angels Netzwerk Deutschland), Inkubatoren und Gründerwettbewerbe."
      ]
    },
    "pitch-deck": {
      "checklist": [
        "Titel: Logo, ein Satz, was ihr macht, Runde und Datum",
        "Problem: konkret und mit Zahlen oder Kundenzitaten belegt",
        "Lösung: in 30 Sekunden verständlich, möglichst mit Bild oder Screenshot",
        "Markt: Gesamtmarkt, erreichbarer Markt, Zielmarkt mit Quellen",
        "Produkt: Screenshots oder kurzer Demo-Link",
        "Traktion: echte Kennzahlen (Umsatz, Kunden, Wachstum, Pilotkunden)",
        "Geschäftsmodell: Preise, Marge, Kosten pro Kunde",
        "Wettbewerb: ehrliche Einordnung, was ihr anders macht",
        "Team: Gründer und Schlüsselpersonen mit relevanter Vorerfahrung",
        "Finanzen: Plan für 3 Jahre mit den wichtigsten Annahmen",
        "Mittelverwendung: wofür das Geld geht und welcher Meilenstein damit erreicht wird",
        "Ask: Rundengröße, Instrument, geplanter Abschluss",
        "Anhang: Details zu Finanzen, Technik, Schutzrechten",
        "Zwei Fassungen: kurzes Deck zum Verschicken (PDF) und eins zum Präsentieren",
        "Jede Folie mit einer klaren Aussage in der Überschrift"
      ],
      "externalLinks": [
        {
          "label": "Sequoia: Writing a Business Plan (Deck-Struktur)",
          "url": "https://www.sequoiacap.com/article/writing-a-business-plan/"
        },
        {
          "label": "Y Combinator Library",
          "url": "https://www.ycombinator.com/library"
        },
        {
          "label": "Pitch (Präsentationssoftware, Anbieterprofil)",
          "url": "/anbieter/pitch-com"
        },
        {
          "label": "→ Tool: Pitch-Deck",
          "url": "/tools/pitch-deck"
        }
      ],
      "extendedNotes": [
        "Häufige Fehler: zu viel Text, Wachstumskurven ohne Herleitung, kein Wettbewerb ('wir haben keinen'), Team ohne relevanten Bezug zum Problem.",
        "Selbst oder abgeben: Mit Vorlagen (z. B. Pitch, Free-Plan für 1-5 Seats laut Anbieterseite, Stand 12/2026) geht das Deck selbst. Ein Designer lohnt sich erst, wenn Inhalt und Story stehen."
      ]
    },
    "cap-table": {
      "checklist": [
        "Aktuellen Stand erfassen: Gründer, Investoren, Pool, zugesagte Optionen/virtuelle Anteile, Wandeldarlehen",
        "Mit der Gesellschafterliste im Handelsregister abgleichen; Abweichungen vor der Runde klären",
        "Runde simulieren: Pre-Money, Post-Money, neue Anteile, Verwässerung je Gesellschafter",
        "Wandeldarlehen einrechnen (Discount, Bewertungsobergrenze/Cap, Zinsen)",
        "Pool-Aufstockung vor oder nach der Runde durchrechnen",
        "Liquidationspräferenzen modellieren (1x non-participating vs. participating) und Exit-Szenarien rechnen",
        "Verwässerungsschutz verstehen (Weighted Average vs. Full Ratchet)",
        "Export für den Datenraum (PDF und Tabelle)"
      ],
      "externalLinks": [
        {
          "label": "Ledgy",
          "url": "https://ledgy.com"
        },
        {
          "label": "Carta",
          "url": "https://carta.com"
        }
      ],
      "extendedNotes": [
        "Bis zur ersten Runde reicht eine gepflegte Tabelle. Software wie Ledgy oder Carta lohnt sich ab mehreren Runden, vielen Beteiligten und Vesting-Plänen; Preise nennen die Anbieter auf Anfrage bzw. auf ihren Seiten."
      ]
    },
    "datenraum": {
      "checklist": [
        "01 Gesellschaft: Satzung, Handelsregisterauszug, Gesellschafterliste, Cap Table, Gesellschaftervereinbarungen",
        "02 Finanzen: Jahresabschlüsse, BWA, Planung, Kontoauszüge auf Anfrage, Steuerbescheide",
        "03 Team: Lebensläufe, Organigramm, Arbeitsverträge (Muster), Beteiligungsprogramm",
        "04 Produkt und Technik: Roadmap, Architektur, Open-Source-Lizenzen, Schutzrechte",
        "05 Markt und Wettbewerb: Analysen, Kundeninterviews",
        "06 Kunden: Kundenliste anonymisiert, Kohorten, Churn",
        "07 Vertrieb: Pipeline, Conversion-Raten",
        "08 Recht: wesentliche Verträge, Marken und Patente, Datenschutzunterlagen (Verarbeitungsverzeichnis, AVVs)",
        "Zugriff nur lesend, mit Protokoll, wer was angesehen hat",
        "Während der Runde laufend aktualisieren"
      ],
      "externalLinks": [
        {
          "label": "DocSend",
          "url": "https://www.docsend.com"
        },
        {
          "label": "Drooms",
          "url": "https://www.drooms.com"
        }
      ],
      "description": "Investoren prüfen in der Due Diligence Gesellschaft, Finanzen, Team, Produkt und Verträge. Ein geordneter Datenraum spart Wochen. Für frühe Runden reicht ein Ordner in Google Drive oder Notion mit Leserechten; DocSend oder Drooms bieten Auswertung und Wasserzeichen."
    },
    "investoren-liste": {
      "checklist": [
        "Filter: Phase (Pre-Seed/Seed/A), Branche, Region, typische Ticketgröße",
        "50-150 passende Investoren über Dealroom, Crunchbase, Angel-Netzwerke und Portfolio-Seiten sammeln",
        "Priorisieren: Wunschinvestoren, gute Alternativen, Rest",
        "Konflikte prüfen: Hat der Investor ein direktes Konkurrenzunternehmen im Portfolio?",
        "Warme Einführungen suchen: über bestehende Investoren, Gründer aus deren Portfolio, Inkubatoren, LinkedIn",
        "Reihenfolge: erst Gespräche mit weniger wichtigen Investoren zum Üben, dann die Wunschliste",
        "Kurze Erstmail: was ihr macht, eine starke Kennzahl, warum gerade dieser Investor, Bitte um ein Gespräch",
        "Nachfassen nach etwa einer Woche, dann noch einmal; danach ist keine Antwort auch eine Antwort",
        "Alles in einer Tabelle oder im CRM festhalten (Kontakt, Stand, nächster Schritt)"
      ],
      "externalLinks": [
        {
          "label": "Dealroom",
          "url": "https://dealroom.co"
        },
        {
          "label": "Crunchbase",
          "url": "https://www.crunchbase.com"
        },
        {
          "label": "Business Angels Netzwerk Deutschland",
          "url": "https://www.business-angels.de"
        }
      ],
      "description": "Eine priorisierte Liste passender Investoren und ein geordneter Ablauf für die Ansprache. Warme Einführungen über gemeinsame Kontakte öffnen meist mehr Türen als kalte Mails."
    },
    "term-sheet": {
      "externalLinks": [
        {
          "label": "NVCA Model Legal Documents (US-Vorlagen)",
          "url": "https://nvca.org/model-legal-documents/"
        },
        {
          "label": "Y Combinator SAFE (US-Instrument)",
          "url": "https://www.ycombinator.com/documents"
        },
        {
          "label": "Startup-Verband",
          "url": "https://startupverband.de"
        }
      ],
      "extendedNotes": [
        "Bewertung ist nicht alles: Eine niedrigere Bewertung mit Standardbedingungen kann besser sein als eine hohe mit 2x participating Liquidationspräferenz.",
        "Liquidationspräferenz: 1x non-participating ist verbreitet. Participating heißt: Der Investor bekommt sein Geld zurück und danach noch seinen Anteil am Rest, das trifft Gründer bei kleinen Exits hart.",
        "Verwässerungsschutz: Weighted Average ist verbreitet; Full Ratchet schützt den Investor bei einer Down-Round vollständig zulasten aller anderen.",
        "Pool-Aufstockung pre-money verwässert nur die bisherigen Gesellschafter; post-money tragen die neuen Investoren mit.",
        "Board/Beirat: Wer sitzt drin, wer entscheidet bei Patt?",
        "Founder-Vesting: Investoren verlangen oft ein neues Vesting; verhandelt, dass bereits geleistete Zeit angerechnet wird.",
        "Drag-Along: Schwelle und Mindestpreis verhandeln, damit ihr nicht zu einem Verkauf gegen euren Willen gezwungen werdet.",
        "Zustimmungsvorbehalte: Welche Entscheidungen brauchen die Zustimmung der Investoren (Budget, neue Runden, Geschäftsführung)?",
        "Informationsrechte: monatliche oder quartalsweise Berichte sind üblich.",
        "US-Vorlagen (NVCA, SAFE) zeigen die Logik, passen aber nicht ohne Anpassung auf eine deutsche GmbH."
      ],
      "description": "Das Term Sheet hält die wichtigsten Bedingungen fest und ist meist unverbindlich, Exklusivität und Vertraulichkeit aber oft schon verbindlich. Wichtige Punkte: Bewertung, Liquidationspräferenz, Pool, Verwässerungsschutz, Board und Zustimmungsrechte."
    },
    "closing": {
      "checklist": [
        "Term Sheet unterschreiben; Exklusivitätsfrist im Blick behalten",
        "Due Diligence: Investor prüft Datenraum, Verträge, Schutzrechte, Team",
        "Beteiligungsvertrag und neue Gesellschaftervereinbarung verhandeln (meist mehrere Wochen)",
        "Kapitalerhöhung: Beschluss notariell beurkunden (§ 53 Abs. 3 GmbHG), Übernahmeerklärung notariell beglaubigen, auch per Video möglich (§ 55 Abs. 1 GmbHG)",
        "Enthält die Gesellschaftervereinbarung Abtretungspflichten (Drag-Along, Vesting), auch diese notariell beurkunden (§ 15 Abs. 4 GmbHG)",
        "Einlage einzahlen, Kapitalerhöhung zum Handelsregister anmelden, neue Gesellschafterliste einreichen",
        "INVEST: Der Erwerbszuschuss wird erst nach Übernahme der Anteile ausgezahlt; Ablauf und Fristen stehen im BAFA-Merkblatt für Investierende",
        "Cap Table aktualisieren",
        "Reporting-Rhythmus, Kennzahlen und Termine für Beirat oder Board festlegen"
      ],
      "externalLinks": [
        {
          "label": "§ 55 GmbHG (Übernahmeerklärung)",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__55.html"
        },
        {
          "label": "Notarsuche der Bundesnotarkammer",
          "url": "https://www.notar.de"
        }
      ],
      "warning": "Typische Gründe, warum ein Closing platzt oder sich verzögert: Die Due Diligence findet fehlende IP-Übertragungen von Gründern oder Freelancern, mündliche Anteilszusagen oder Abweichungen zwischen Cap Table und Gesellschafterliste. Räumt das vor der Runde auf.",
      "description": "Vom Term Sheet über Due Diligence und Verträge zum Notar, dann Einzahlung, Handelsregister und neue Gesellschafterliste. Rechnet mit mehreren Wochen bis Monaten."
    }
  },
  "performance-marketing-stack": {
    "ad-accounts": {
      "checklist": [
        "Meta Business Manager Account erstellen mit Firmen-Email",
        "Pixel + Conversions API Endpoints konfigurieren (siehe nächster Step)",
        "Werbekonto unter Business Manager + Zahlungsmethode",
        "Domain-Verifizierung (Meta-Pixel benötigt)",
        "Custom Audiences + Lookalike-Audiences vorbereiten",
        "TikTok Business Center analog Setup",
        "Google Ads + GA4-Property + Search Console verlinken",
        "Pflicht: Zugriff via Business-Manager statt persönliches Profil, sonst Account-Sperre bei Personal-Profil-Issues",
        "Backup-Admin: 2 Founders mit Business-Manager-Admin-Rechten",
        "2FA aktivieren (Pflicht ab 2024 für Business-Accounts)"
      ],
      "externalLinks": [
        {
          "label": "Meta Business Manager",
          "url": "https://business.facebook.com"
        },
        {
          "label": "TikTok Business Center",
          "url": "https://business.tiktok.com"
        },
        {
          "label": "Google Ads Manager",
          "url": "https://ads.google.com"
        }
      ],
      "warning": "Häufiger Killer: Ad-Account ist mit Privat-Profil verbunden. Bei Privat-Profil-Sperre (z.B. wegen Algorithmus-Falschalarm) ist auch Werbekonto gesperrt. Business Manager ist Pflicht-Layer."
    },
    "pixel-phase1-erstellen": {
      "checklist": [
        "Meta Business Manager öffnen → 'Events Manager'",
        "'Datenquellen verbinden' → 'Web' → 'Pixel'",
        "Pixel-Name: Brand-Name (z.B. 'BrandX-Pixel')",
        "Pixel-ID notieren (16-stellige Zahl)",
        "Business Manager → 'Brand Safety' → 'Domains'",
        "Eigene Domain hinzufügen (z.B. brandx.de)",
        "Verifizierung-Methode wählen: DNS-TXT-Record (Standard) oder Meta-Tag",
        "DNS-Record im Domain-Provider (IONOS/Cloudflare) eintragen",
        "Auf 'Verifizieren' klicken (DNS-Propagation 1-48h)"
      ],
      "externalLinks": [
        {
          "label": "Meta Business Manager",
          "url": "https://business.facebook.com"
        },
        {
          "label": "Events Manager",
          "url": "https://business.facebook.com/events_manager2"
        }
      ]
    },
    "pixel-phase2-install": {
      "checklist": [
        "Shopify: 'Facebook & Instagram'-App installieren → mit Meta Business verbinden",
        "App fragt nach Pixel-ID → einfügen",
        "Pixel + CAPI werden automatisch konfiguriert (Shopify-Vorteil!)",
        "WordPress/Custom: GTM-Container installieren ODER Pixel-Code in <head>",
        "Pixel via 'Meta Pixel Helper' (Chrome-Extension) verifizieren",
        "PageView-Event sollte auf jeder Seite feuern"
      ],
      "externalLinks": [
        {
          "label": "Shopify Meta-App (einfachster Weg)",
          "url": "https://apps.shopify.com/facebook"
        },
        {
          "label": "Google Tag Manager",
          "url": "https://tagmanager.google.com"
        }
      ]
    },
    "pixel-phase3-events": {
      "checklist": [
        "Standard-Events aktivieren: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase",
        "Standard-Events bei Shopify: alle automatisch über Meta-App",
        "Custom-Events definieren: NewsletterSignUp, Subscribe, ApplicationSubmitted",
        "Aggregated Event Measurement: in Events Manager max 8 Events pro Domain priorisieren",
        "Priorität-Reihenfolge: Purchase (1) → AddToCart (2) → ViewContent (3) → ...",
        "Value + Currency-Parameter bei Purchase setzen (EUR)",
        "Content-IDs (Produkt-SKUs) bei AddToCart + Purchase mitsenden"
      ],
      "warning": "Aggregated Event Measurement: max 8 Events pro Domain. Wenn mehr definiert → niedrig-priorisierte werden ignoriert.",
      "description": "Standard-Events (PageView, AddToCart, Purchase) + Custom-Events für Funnel-Schritte. Aggregated Event Measurement Setup."
    },
    "pixel-phase4-capi": {
      "checklist": [
        "Shopify-Brands: CAPI ist über Meta-App automatisch aktiv, fertig!",
        "Non-Shopify: Stape.io Account anlegen + sGTM-Container hosten",
        "GTM Web-Container + Server-Container parallel aufsetzen",
        "Conversions API Gateway in Stape konfigurieren",
        "Meta Access-Token in Events Manager generieren",
        "Token in sGTM einfügen",
        "Server-Side-Tag in GTM publishen",
        "Browser-Pixel + CAPI parallel laufen lassen (Deduplication automatisch)"
      ],
      "externalLinks": [
        {
          "label": "Stape (sGTM-Hosting)",
          "url": "https://stape.io"
        },
        {
          "label": "Meta CAPI Setup-Doku",
          "url": "https://www.facebook.com/business/help/2041148702652965"
        }
      ],
      "description": "Server-Side-Tracking via CAPI. Umgeht iOS-14.5-ATT (30-60 % Conversion-Recovery). Shopify hat es nativ, sonst sGTM-Setup."
    },
    "pixel-phase5-emq": {
      "checklist": [
        "Hashed Email an CAPI senden (SHA-256, immer lowercase)",
        "Hashed Phone (international format, kein '+' oder Leerzeichen)",
        "Client-IP-Adresse + User-Agent automatisch von Server",
        "Click-ID (fbc / fbp Cookie) bei jedem Event mitsenden",
        "External-ID (Customer-ID) wenn vorhanden",
        "Events Manager → Pixel → 'Diagnose' → EMQ-Score prüfen",
        "Ziel: EMQ-Score > 6.0 (gut), > 8.0 (exzellent)",
        "Bei niedrigem Score: prüfen welche Parameter fehlen"
      ],
      "extendedNotes": [
        "**EMQ-ROI**: Score 4 → 7 verbessert Targeting + Attribution um 20-40 %. Direkter Impact auf ROAS.",
        "**Häufiger Fehler**: Email NICHT gehasht, NICHT lowercase → Match-Rate fällt drastisch."
      ],
      "description": "EMQ-Score > 6.0 anstreben, höherer Match = bessere Attribution + günstigeres Targeting. Email/Phone/IP/UA hashen."
    },
    "pixel-phase6-test": {
      "checklist": [
        "Meta Pixel Helper (Chrome-Extension) installieren",
        "Eigene Webseite besuchen → Pixel feuert?",
        "AddToCart-Event triggern → erscheint im Helper?",
        "Events Manager → 'Test Events' → Test-Code in URL einfügen",
        "Komplette Customer-Journey: PageView → ViewContent → AddToCart → Purchase",
        "Deduplication-Check: Browser-Event + CAPI-Event mit gleicher event_id",
        "Events Manager → 'Diagnose' → keine Fehler-Warnings",
        "EMQ-Score > 6.0 verifiziert",
        "Wenn alles grün: Test-Events deaktivieren + Live-Ads starten"
      ],
      "externalLinks": [
        {
          "label": "Meta Pixel Helper (Chrome)",
          "url": "https://chrome.google.com/webstore/detail/meta-pixel-helper"
        },
        {
          "label": "Test Events Tool",
          "url": "https://business.facebook.com/events_manager2"
        }
      ],
      "warning": "Häufigster Fehler: Browser-Pixel UND CAPI feuern OHNE gleiche event_id → Events werden doppelt gezählt → falsche Attribution. Deduplication-Check Pflicht.",
      "description": "Vor Live-Schaltung: Test-Events + Deduplication + EMQ-Check. Pixel-Setup-Fehler kosten Tausende Euro Ad-Budget."
    },
    "tiktok-pixel": {
      "checklist": [
        "Pixel in TikTok Business Center erstellen",
        "Pixel-Code auf alle Seiten installieren (analog Meta)",
        "Standard-Events: ViewContent, AddToCart, CompletePayment",
        "Events API für Server-Side-Tracking",
        "Event Match Quality optimieren (Email + Phone hashed)",
        "Custom-Events für Funnel + Conversion-Optimization",
        "Test-Events-Tool: TikTok Events Manager"
      ],
      "externalLinks": [
        {
          "label": "TikTok Pixel Setup",
          "url": "https://ads.tiktok.com/help/article/get-started-pixel"
        },
        {
          "label": "TikTok Events API",
          "url": "https://ads.tiktok.com/help/article/events-api"
        }
      ],
      "description": "Analog Meta: TikTok Pixel (browser) + Events API (server). TikTok hat ATT-Trauma weniger, aber Events API trotzdem für Match-Quality + Custom-Audiences."
    },
    "ga4-phase1-property": {
      "checklist": [
        "analytics.google.com → Admin → 'Property erstellen'",
        "Property-Name: Brand-Name",
        "Berichtszeitzone: Berlin (UTC+1)",
        "Währung: EUR",
        "Industrie + Geschäftsgröße ausfüllen",
        "Data Stream → 'Web' → eigene Domain einfügen",
        "Stream-Name: Brand-Domain",
        "Measurement-ID notieren (G-XXXXXXXXXX)",
        "Enhanced Measurement aktivieren (alle 7 Auto-Events)"
      ],
      "externalLinks": [
        {
          "label": "Google Analytics 4",
          "url": "https://analytics.google.com"
        }
      ],
      "description": "Foundation: GA4-Property + Data Stream. UA ist seit 1.7.2023 deaktiviert, GA4 ist Standard."
    },
    "ga4-phase2-gtm": {
      "checklist": [
        "tagmanager.google.com → 'Konto erstellen'",
        "Container-Typ: Web",
        "GTM-Container-Code (GTM-XXXXXXX) in <head> deiner Seite einfügen",
        "Shopify: GTM-App installieren ODER theme.liquid manuell",
        "GTM-Workspace öffnen → 'Tags' → 'GA4 Configuration'-Tag anlegen",
        "Measurement-ID (G-XXXXXX) in GA4-Tag einfügen",
        "Trigger: 'All Pages'",
        "GTM-Preview-Mode öffnen → Live-Test auf eigener Seite",
        "Wenn Tag feuert: 'Submit' → Live-Version publishen"
      ],
      "externalLinks": [
        {
          "label": "Google Tag Manager",
          "url": "https://tagmanager.google.com"
        }
      ],
      "description": "GTM-Container als zentraler Hub für alle Tags (GA4 + Meta + TikTok + Ads). Bessere Verwaltbarkeit als direkter Code."
    },
    "ga4-phase3-ecommerce": {
      "checklist": [
        "Shopify: 'Google & YouTube'-App installieren → GA4 verbinden",
        "App pusht automatisch alle Ecommerce-Events",
        "Custom-Shops: dataLayer-Events bei jedem Funnel-Schritt definieren",
        "view_item (Produkt-Page-Ansicht)",
        "add_to_cart (Warenkorb-hinzufügen)",
        "begin_checkout (Checkout-Start)",
        "add_payment_info (Zahlungs-Methode gewählt)",
        "purchase (Bestellung abgeschlossen), KEY-Event",
        "Pflicht-Parameter bei purchase: transaction_id, value, currency, items[]",
        "GA4 → 'DebugView' → Events live verifizieren"
      ],
      "description": "E-Commerce-spezifische Events: view_item, add_to_cart, begin_checkout, purchase. Shopify hat sie nativ über GA4-Channel."
    },
    "ga4-phase4-sgtm": {
      "checklist": [
        "Stape.io Account anlegen",
        "Neuen sGTM-Container hosten lassen (3-5 min)",
        "Custom-Subdomain einrichten (z.B. data.brandx.de)",
        "DNS-CNAME-Record im Domain-Provider setzen",
        "In GTM: Server-Container anlegen + mit Stape-URL verbinden",
        "Web-Container: GA4-Tag auf Server-Container umstellen",
        "Server-Container: GA4-Client + GA4-Tag konfigurieren",
        "First-Party-Cookies aktivieren (statt Third-Party)",
        "Test: Events feuern jetzt über deine Subdomain (Network-Tab)",
        "Live-Modus aktivieren"
      ],
      "externalLinks": [
        {
          "label": "Stape (sGTM-Hosting)",
          "url": "https://stape.io"
        },
        {
          "label": "Server-Side GTM Doku",
          "url": "https://developers.google.com/tag-platform/tag-manager/server-side"
        }
      ],
      "description": "sGTM für First-Party-Tracking. Reduziert Ad-Blocker-Verluste 20-40 %. Lohnt ab ~50k €/Mon Revenue."
    },
    "ga4-phase5-audiences-conversions": {
      "checklist": [
        "Admin → 'Conversions' → purchase als Conversion markieren",
        "Custom-Conversions: NewsletterSignUp, ApplicationSubmitted",
        "Admin → 'Audiences' → '+ New Audience'",
        "Audience 1: 'Cart Abandoners 24h' (add_to_cart aber kein purchase < 24h)",
        "Audience 2: 'High-Value-Visitors' (3+ Sessions, > 5 min)",
        "Audience 3: 'Past Purchasers' (für Lookalike + Suppress)",
        "Cross-Domain-Tracking: bei Shopify-Checkout-Subdomain konfigurieren",
        "Admin → 'Datenstreams' → 'Konfigurieren' → 'List unwanted referrals'",
        "Shopify-Checkout-Domain als 'cross-domain' eintragen",
        "Admin → 'Data Settings' → 'Data Retention' auf 14 Monate setzen (Default 2 Monate)"
      ],
      "description": "Audiences für Remarketing + Conversions für Google Ads. Cross-Domain-Tracking wenn Shopify-Checkout separate Domain."
    },
    "ga4-phase6-consent-test": {
      "checklist": [
        "Cookiebot/CCM19/Borlabs Cookie-Banner aktiv",
        "Banner muss 'Reject All'-Button haben (Pflicht)",
        "Consent-Mode v2-Integration in GTM aktivieren",
        "Tags warten auf Consent-Signal vor Feuern",
        "GA4-Tag: 'Wait for Consent'-Setting aktiv",
        "DebugView in GA4 → Real-time-Events verifizieren",
        "Mit Ablehnung der Cookies: Events feuern als 'cookieless ping'",
        "Mit Annahme: volle Events mit User-ID + Demographics",
        "Looker Studio Dashboard anlegen (kostenlos, Templates verfügbar)",
        "Wenn alle Tests grün: Live-Modus + täglich Real-time prüfen Woche 1"
      ],
      "externalLinks": [
        {
          "label": "Cookiebot (Consent-Tool)",
          "url": "https://www.cookiebot.com"
        },
        {
          "label": "Consent Mode v2 Doku",
          "url": "https://developers.google.com/tag-platform/security/concepts/consent-mode"
        }
      ],
      "warning": "Consent Mode v2 ist seit März 2024 Pflicht für Google Ads + Analytics in EU. Ohne Setup: Google deaktiviert Audience-Sharing → Performance-Ads verlieren Targeting.",
      "description": "DSGVO-Pflicht: Consent Mode v2. Sonst Bußgeld-Risiko + Ads-Konten-Sperre bei Google."
    },
    "attribution-tool": {
      "checklist": [
        "Tool-Auswahl basierend auf MRR + Channel-Mix",
        "Shopify + Ad-Accounts + Email-Tool (Klaviyo) verbinden",
        "Post-Purchase-Survey (PPS) aktivieren, Kunde sagt selbst 'wo bin ich auf euch gestoßen'",
        "Daily-Dashboard: Channel-ROAS, MER (Marketing Efficiency Ratio = Revenue / Ad-Spend), nCAC (Net New CAC)",
        "Wöchentliche Channel-Allocation-Review basierend auf MTA-Daten"
      ],
      "externalLinks": [
        {
          "label": "Triple Whale (Shopify-Standard)",
          "url": "https://www.triplewhale.com"
        },
        {
          "label": "Northbeam (Premium)",
          "url": "https://www.northbeam.io"
        },
        {
          "label": "Polar Analytics",
          "url": "https://www.polaranalytics.com"
        }
      ],
      "extendedNotes": [
        "Triple Whale: Shopify-fokussiert, gute Mid-Tier-Attribution. Sweet-Spot 50k-500k MRR. ROI fragwürdig unter 30k MRR.",
        "Northbeam: Enterprise-Attribution (Shopify + DTC + B2B). Pricing ab 1.500 $/Mon, lohnt ab 1M+ MRR.",
        "Polar Analytics: EU-fokussiert, GDPR-friendlier. Mid-Tier-Pricing 250-1.500 €/Mon.",
        "Built-in Shopify-Reports + GA4 + Triple-Whale = Sweet-Spot bis ~500k MRR.",
        "Pixel-only-Attribution überschätzt Channels: Meta sagt ROAS 4x, GA4 sagt 2x, Triple-Whale sagt 2,5x, Wahrheit liegt meist näher bei Triple-Whale."
      ],
      "description": "Multi-Touch-Attribution über alle Channels (Meta/TikTok/Google/Email/Organic). Standard-Pixel-Attribution überzählt jeden Channel um 50-200 %."
    },
    "reporting-cadence": {
      "checklist": [
        "Daily-KPIs: Spend per Channel, ROAS per Channel, MER total, neue Customers",
        "Weekly-KPIs: nCAC, CAC-Payback-Period, LTV/CAC-Ratio, Email-Revenue-Anteil",
        "Monthly-KPIs: MoM-Wachstum, Cohort-Retention, Channel-Mix-Optimization",
        "Looker Studio Dashboard mit Live-Daten aus GA4 + Shopify",
        "Wöchentliches Marketing-Stand-up: 30 min, KPI-Review + Action-Items",
        "Monatliches Strategie-Meeting: was funktioniert, wo skalieren, was killen",
        "Quarterly-Review: Budget-Allocation für nächstes Quartal"
      ],
      "description": "Daily/Weekly/Monthly Reporting-Rhythmus mit klaren KPIs. Vermeidet 'Daten-Overwhelm' und ermöglicht datenbasierte Entscheidungen."
    },
    "creative-stack": {
      "checklist": [
        "Creator-Pool aufbauen (5-10 UGC-Creators rotieren)",
        "Production-Kalender: 1 Hauptprodukt/Woche + 5-10 Variations",
        "AI-Tools für schnelle Variations + A/B-Tests",
        "Performance-Tracking pro Creative: 30-Tage-Lifetime-ROAS",
        "Creative-Refresh wenn ROAS unter Threshold fällt (typisch nach 2-4 Wochen)"
      ],
      "externalLinks": [
        {
          "label": "Influee (UGC-Marketplace)",
          "url": "https://influee.co"
        },
        {
          "label": "Trend.io (UGC)",
          "url": "https://trend.io"
        },
        {
          "label": "Insense (UGC + Whitelist)",
          "url": "https://insense.pro"
        },
        {
          "label": "Pencil (AI-Creative)",
          "url": "https://www.trypencil.com"
        }
      ],
      "extendedNotes": [
        "Creative-Frequenz: Meta 3-5 neue Creatives/Woche, TikTok 5-10/Woche (höhere Burn-Rate), Google 1-3 neue Creatives/Woche.",
        "UGC ist Top-Performer: Authentizität schlägt Studio-Production bei Cold-Audience. 60-80 % der Top-Performer sind UGC.",
        "AI-Tools (Pencil, Adcreative.ai) für schnelle Iterationen + A/B-Tests.",
        "Whitelist-Ads (Spark Ads bei TikTok, Branded Content bei Meta): Creator-Posting wird als Ad genutzt, höhere Authentizität + CR."
      ],
      "description": "Performance-Marketing braucht 5-15 neue Creatives pro Woche. Ohne Pipeline (UGC + Studio + AI) = Ad-Fatigue + ROAS-Verlust."
    },
    "google-ads-search-shopping": {
      "checklist": [
        "**Brand-Defense-Kampagne** (Pflicht): eigener Brand-Name + Misspellings als Exact-Match",
        "Brand-Defense-CPC 0,05-0,30 €, ROAS 10-50x, verhindert Konkurrent-Bidding",
        "**Non-Brand-Search-Kampagne**: Top-Conversion-Keywords transaktional ('produkt kaufen', 'produkt-test')",
        "Match-Types: Exact + Phrase + Broad-Match-Modifier",
        "Negative-Keyword-Liste anlegen (Junk-Begriffe ausschließen)",
        "**Merchant Center** anlegen + Produkt-Feed via Shopify-App oder XML",
        "Pflicht-Feed-Felder: GTIN + Brand + Price + Availability + Image",
        "Feed-Disapprovals fixen (Merchant Center zeigt Errors)",
        "**Standard Shopping deprecated**, direkt zu PMax (siehe nächster Step)",
        "Bidding für Search: 'Maximize Conversion Value' nach 30+ Conversions",
        "Microsoft (Bing) Ads parallel: 30-50 % günstigere CPCs in DACH"
      ],
      "externalLinks": [
        {
          "label": "Google Ads",
          "url": "https://ads.google.com"
        },
        {
          "label": "Google Merchant Center (Shopping-Feed)",
          "url": "https://merchants.google.com"
        },
        {
          "label": "Keyword Planner (Search-Volume)",
          "url": "https://ads.google.com/home/tools/keyword-planner"
        },
        {
          "label": "Google Trends (Demand-Validation)",
          "url": "https://trends.google.de"
        }
      ],
      "description": "Search (Brand-Defense + Non-Brand-Bottom-Funnel) + Shopping (Product-Listing-Ads via Merchant Center). Foundation vor PMax."
    },
    "google-ads-pmax-grundgeruest": {
      "checklist": [
        "Google Ads → 'Neue Kampagne' → 'Performance Max' wählen",
        "Conversion-Goal: 'Käufe' priorisieren (für E-Commerce)",
        "Budget setzen: Tages-Budget × 30 = Monats-Budget (Start 30-100 €/Tag)",
        "Bidding: 'Maximize Conversion Value' (Start) → 'Target ROAS' nach 30+ Conversions",
        "**Asset Group 1**: Top-Bestseller-Produkte (eigener Audience-Signal + eigene Creatives)",
        "**Asset Group 2**: Neue Kategorie / Saison-Produkte (separate Signals)",
        "**Asset Group 3**: Premium-/High-AOV-Produkte (separate Targeting)",
        "Asset-Pflicht pro Group: 5+ Headlines, 5+ Descriptions, 5+ Bilder, 1+ Logo, 1+ Video",
        "**Audience Signals** (als Hint für AI, NICHT hard-Targeting): Customer-List + Lookalike-Audience",
        "Audience Signals: Interest-Targets (Custom-Segments mit Brand-Konkurrenten + Themen-Keywords)",
        "Standorte: Deutschland (oder Brand-spezifische Märkte)",
        "Sprachen: Deutsch + Englisch (für Touristen-Suchen)",
        "Final-URL-Expansion deaktivieren wenn du strikte Landing-Pages willst"
      ],
      "externalLinks": [
        {
          "label": "Performance Max Insights",
          "url": "https://support.google.com/google-ads/answer/10724817"
        },
        {
          "label": "PMax Best Practices Guide",
          "url": "https://services.google.com/fh/files/misc/performance_max_playbook.pdf"
        }
      ],
      "warning": "Asset Groups NICHT mit Produkten mixen (z.B. nicht Yogamatten + Supplements in 1 Group). AI optimiert sonst gemittelt = niedrigere Performance.",
      "description": "PMax als Haupt-Channel, AI allokiert über alle Google-Inventories. Grundgerüst: Kampagne anlegen, Asset Groups strukturieren, Audience Signals geben."
    },
    "google-ads-pmax-optimierung": {
      "checklist": [
        "**Brand-Exclusions setzen** (KRITISCH): eigene Brand-Keywords im Account-Setting ausschließen",
        "Ohne Brand-Exclusion: PMax bidet auf deine Brand-Searches + zählt Sales als 'New' → falsche Attribution",
        "Brand-Exclusion-Liste in Account-Settings → Negative-Keywords → 'Account-Level' anlegen",
        "**Search Themes** definieren (PMax-Keyword-Steuerung): 5-10 Themes pro Asset Group",
        "Search Themes: konkrete Suchbegriffe die AI bevorzugen soll (z.B. 'yogamatte rutschfest', 'yogamatte naturkautschuk')",
        "**Bidding-Optimierung**: nach 30+ Conversions Daten → 'Target ROAS' aktivieren",
        "ROAS-Ziel realistisch: Start 200 %, nach 30 Tagen Anpassung an Account-Average",
        "Wöchentlicher Search-Term-Insight-Report: welche Begriffe konvertieren?",
        "Auto-zugewiesene Junk-Keywords als Account-Level-Negatives hinzufügen",
        "**Asset-Performance** prüfen: 'Low / Good / Best' Rating pro Asset, Low ersetzen",
        "Conversion-Tracking: Google Tag (gtag.js) + Enhanced Conversions (Email-Hash) für iOS-14.5",
        "**Demand Gen Kampagne** parallel: Image+Carousel auf YouTube/Discover/Gmail (Mid-Funnel)",
        "**YouTube-Ads** für Awareness: Skippable + Bumper-Ads, CPV 0,02-0,15 €"
      ],
      "externalLinks": [
        {
          "label": "Optmyzr (PMax-Optimization)",
          "url": "https://www.optmyzr.com"
        },
        {
          "label": "Adalysis (Audit + Insights)",
          "url": "https://adalysis.com"
        },
        {
          "label": "Google Ads Editor (Bulk)",
          "url": "https://ads.google.com/home/tools/ads-editor"
        }
      ],
      "extendedNotes": [
        "**Brand-Kannibalisierung-Realität**: PMax ohne Brand-Exclusion claimed bis zu 30 % aller Brand-Search-Sales als 'PMax-Conversions' → ROAS sieht künstlich hoch aus, echte Incrementality niedriger. Pflicht-Setting.",
        "**Search-Themes vs. Audience-Signals**: Themes steuern WAS für Suchen, Signals steuern WER. Beides nötig, Signals allein zu vage.",
        "**Asset-Quality-Hebel**: Best-rated Assets bekommen 5-10x mehr Impressions. 'Low' rating ersetzen statt am Budget drehen.",
        "**Tools Sweet-Spots**: Optmyzr (Premium-Optimization, 50-500 $/Mon) ab 30k €/Mon Ad-Spend, Adalysis (Audit) ad-hoc, Google Ads Editor (Bulk-Editing) für > 50 Kampagnen."
      ],
      "description": "Nach 14-30 Tagen Daten: Brand-Kannibalisierung vermeiden, Search Themes für Keyword-Steuerung, Bidding-Strategie schärfen. Hier liegt der ROI-Hebel."
    },
    "alt-channels": {
      "checklist": [
        "**Pinterest** für Beauty/Fashion/Home/DIY: 100M+ EU-Nutzer, niedriger CPC (0,30-1 €), Female-Heavy (70 %). Idea Pins + Shopping-Pins für Brand-Discovery. Sweet-Spot für aesthetic-Brands",
        "**Reddit** für Tech/Gaming/Niche-Communities: r/SkincareAddiction (3M Members), r/MaleGrooming, r/coolguides, präzise Subreddit-Targeting + niedrige CPC. Authentic-Content > Hard-Sell",
        "**LinkedIn** für B2B/Premium-Brands: Job-Title + Industry-Targeting, hohe CPC (5-15 €) aber höchste Quality. Sweet-Spot für Software/Coaching/Consulting",
        "**Snapchat** für Gen-Z (US-zentriert, weniger DACH): AR-Lenses für Beauty + Apparel. Lohnt nur bei Gen-Z-fokussierten DTC-Brands",
        "**X (Twitter) Ads** seit Elon-Übernahme volatil, niedrige Quality, aber Trends-Newsjacking-Möglichkeiten. Nicht primärer Channel, eher Brand-Awareness",
        "**Native-Ads (Outbrain / Taboola)**: erscheinen 'als Content' auf Premium-News-Sites. Goldmine für Storytelling-Ads + Long-Form-Content. CPC 0,30-1 €",
        "**CTV (Connected TV / Streaming)**: Roku, Samsung Ads, Disney+ Ads, Netflix Ads. CPM 25-50 € hoch, aber Premium-Audience + Brand-Awareness-Hebel. Sweet-Spot ab 1M+ Revenue",
        "**Spotify Audio Ads**: Audio-Spots im Free-Tier. Niche-Targeting, niedriger CPM (5-15 €). Lohnt für Brand-Awareness im Hintergrund",
        "**Manychat Click-to-Messenger-Ads**: Meta-Ad → Messenger-Bot statt Landing-Page. Conversion-Rate +30-50 % bei Quiz-/Personalization-Funnels",
        "**Channel-Mix-Strategie**: 60-70 % Hauptchannel (Meta/TikTok), 20-30 % Google, 10-23 % Alternative-Mix (Diversifikation gegen Algorithmus-Risiko)",
        "**iOS-14.5-Resilienz**: alle alt-Channels haben weniger ATT-Impact als Meta, Performance robuster bei iOS-Audience-Heavy-Brands"
      ],
      "externalLinks": [
        {
          "label": "Pinterest Business",
          "url": "https://business.pinterest.com"
        },
        {
          "label": "Reddit Ads",
          "url": "https://www.reddit.com/advertising"
        },
        {
          "label": "LinkedIn Ads",
          "url": "https://www.linkedin.com/ads"
        },
        {
          "label": "Snapchat Ads",
          "url": "https://forbusiness.snapchat.com"
        },
        {
          "label": "X (Twitter) Ads",
          "url": "https://ads.twitter.com"
        },
        {
          "label": "Outbrain (Native)",
          "url": "https://www.outbrain.com"
        },
        {
          "label": "Taboola (Native)",
          "url": "https://www.taboola.com"
        },
        {
          "label": "Roku Advertising (CTV)",
          "url": "https://advertising.roku.com"
        },
        {
          "label": "Samsung Ads (Smart-TV)",
          "url": "https://samsungads.com"
        },
        {
          "label": "Spotify Ad Studio (Audio)",
          "url": "https://ads.spotify.com"
        }
      ],
      "extendedNotes": [
        "**Pinterest-ROI**: für Beauty-Brands oft 3-8x ROAS (vs. 1,5-3x bei Meta-DTC), niedrigere Konkurrenz, höhere Intent-Quality. Massiv unterschätzter Channel.",
        "**Reddit-Strategie**: keine direkten Sales-Ads, sondern AMA (Ask Me Anything) + Native-Posts mit Brand-Storyline. Reddit-User detect-en Sales-Ads sofort und downvoten.",
        "**LinkedIn-CPC-Math**: 10 € CPC × 2 % Conversion = 500 € CAC. Lohnt nur bei AOV > 1.500 € (B2B/Premium-Coaching/Consulting/SaaS).",
        "**Native-Ads-Killer**: erscheint 'organic' aber ist klar als 'Sponsored' markiert. Funktioniert nur bei langem Storytelling-Content (Long-Form-Article-Ad), nicht bei klassischen Display-Banner-Ads.",
        "**Channel-Diversifikation-ROI**: 90 % Meta-Spend = Account-Sperre = 0 Sales. 60 % Meta + 20 % Google + 20 % Alternative = Resilienz vs. Plattform-Risiko."
      ],
      "description": "Channel-Diversifikation jenseits Meta/TikTok/Google. Pinterest (Beauty/Lifestyle Goldmine), Reddit (Niche/Tech), LinkedIn (B2B/Premium), Native-Ads (Outbrain/Taboola), CTV (Roku/Samsung)."
    }
  },
  "hiring-erste-10": {
    "rolle-definieren": {
      "checklist": [
        "Ergebnis definieren: Was muss nach 90 Tagen erreicht sein? (nicht nur Aufgabenliste)",
        "Höchstens 3 Hauptverantwortungen, sonst wird die Rolle unscharf",
        "Muss- und Kann-Anforderungen trennen; jede Muss-Anforderung begründen können",
        "Erfahrungsstufe (Junior/Mid/Senior) und Gehaltsband festlegen (Vergleich: kununu, Glassdoor, levels.fyi für Tech)",
        "Arbeitsort klären: remote, hybrid oder vor Ort, und ab welchem Land (Auslandsanstellung ist ein eigener Aufwand)",
        "Anzeige: klarer Jobtitel mit (m/w/d), Aufgaben, Ergebnis nach 90 Tagen, Gehaltsband, Bewerbungsweg",
        "AGG-neutral formulieren: keine Altersangaben wie 'junges Team', keine 'Muttersprache Deutsch' ohne sachlichen Grund, keine Fotos verlangen",
        "Ab dem ersten Mitarbeiter mitdenken: Betriebsnummer, Unfallversicherung, Lohnabrechnung (Schritt Onboarding)"
      ],
      "externalLinks": [
        {
          "label": "kununu Gehaltsdaten",
          "url": "https://www.kununu.com/de/gehalt"
        },
        {
          "label": "Glassdoor",
          "url": "https://www.glassdoor.de"
        },
        {
          "label": "levels.fyi (Tech-Gehälter)",
          "url": "https://www.levels.fyi"
        }
      ],
      "extendedNotes": [
        "Gehaltsband in die Anzeige: Die EU-Entgelttransparenzrichtlinie (2023/970) verlangt Angaben zum Einstiegsgehalt vor dem Vorstellungsgespräch und hätte bis 7. Juni 2026 umgesetzt sein müssen. Ein deutsches Umsetzungsgesetz lag nach Angaben der Bundesregierung im Juli 2026 noch nicht vor. Wer jetzt schon ein Band nennt, ist vorbereitet und spart Gespräche mit falschen Erwartungen."
      ]
    },
    "channels": {
      "externalLinks": [
        {
          "label": "Jobsuche der Bundesagentur für Arbeit (Stellenangebot melden)",
          "url": "https://www.arbeitsagentur.de/unternehmen/arbeitskraefte/stellenangebot-melden"
        },
        {
          "label": "LinkedIn Talent Solutions",
          "url": "https://business.linkedin.com/hire"
        },
        {
          "label": "StepStone",
          "url": "https://www.stepstone.de"
        },
        {
          "label": "Indeed",
          "url": "https://de.indeed.com"
        },
        {
          "label": "Wellfound (Startup-Jobs)",
          "url": "https://wellfound.com"
        },
        {
          "label": "JOIN (Multiposting, Anbieterprofil)",
          "url": "/anbieter/join-com"
        },
        {
          "label": "Workwise (Vermittlung, Anbieterprofil)",
          "url": "/anbieter/workwise"
        }
      ],
      "extendedNotes": [
        "Netzwerk und Empfehlungen zuerst: Fragt euer Team, Investoren und frühere Kollegen. Eine Empfehlungsprämie (z. B. nach bestandener Probezeit) ist üblich.",
        "Jobbörsen: StepStone und Indeed für Breite, LinkedIn für Fach- und Senior-Rollen, Wellfound für Startup-Interessierte. Die Jobsuche der Bundesagentur für Arbeit ist ein zusätzlicher Kanal mit großer Reichweite.",
        "Multiposting: Tools wie JOIN veröffentlichen eine Anzeige auf mehreren Börsen gleichzeitig (Standard 17 €/Job/Monat bei Jahreszahlung, Stand 12/2026).",
        "Personalvermittlung: Workwise rechnet z. B. 14 % des Bruttojahreszielgehalts nur bei Einstellung ab (Stand 12/2026). Klassische Headhunter liegen oft deutlich höher; vereinbart vorab Garantie und Nachbesetzung.",
        "Aktive Ansprache (Active Sourcing) für Senior- und Spezialrollen: persönliche, kurze Nachricht mit konkretem Grund, warum genau diese Person."
      ]
    },
    "ats": {
      "checklist": [
        "Für 1-2 offene Stellen reicht eine Tabelle plus Mailvorlagen; ab mehreren parallelen Stellen spart ein Bewerbermanagement-System (ATS) Zeit",
        "Pipeline-Stufen: Eingang → Screening → Interview → Angebot → Zusage/Absage",
        "Mailvorlagen für Eingangsbestätigung, Einladung und Absage",
        "Bewertungsbögen (Scorecards) je Rolle mit gleichen Kriterien für alle Interviewer",
        "Löschfristen einstellen: Bewerberdaten nach Absage löschen; üblich sind rund 6 Monate, weil AGG-Ansprüche binnen 2 Monaten geltend gemacht (§ 15 Abs. 4 AGG) und binnen weiterer 3 Monate eingeklagt werden müssen (§ 61b ArbGG)",
        "Talentpool nur mit ausdrücklicher Einwilligung der Bewerber",
        "Zugriffsrechte: nur wer am Prozess beteiligt ist, sieht Bewerbungen"
      ],
      "externalLinks": [
        {
          "label": "JOIN (Anbieterprofil)",
          "url": "/anbieter/join-com"
        },
        {
          "label": "Personio (Anbieterprofil)",
          "url": "/anbieter/personio"
        },
        {
          "label": "Factorial (Anbieterprofil)",
          "url": "/anbieter/factorial-hr"
        },
        {
          "label": "Recruitee",
          "url": "https://recruitee.com"
        },
        {
          "label": "Workable",
          "url": "https://www.workable.com"
        },
        {
          "label": "§ 15 AGG (Frist 2 Monate)",
          "url": "https://www.gesetze-im-internet.de/agg/__15.html"
        }
      ],
      "extendedNotes": [
        "Preise (Stand 12/2026, laut Anbieterseiten): JOIN Standard 17 €/Job/Monat bei Jahreszahlung, Factorial ab 8 € je Mitarbeiter/Monat, Personio nur auf Anfrage. Recruitee, Workable und Ashby nennen ihre Preise auf den eigenen Seiten; vergleicht die Pakete für eure Stellenzahl."
      ]
    },
    "interview-prozess": {
      "description": "Ein fester Ablauf für jede Stelle: kurzes Screening, fachliche Aufgabe, Gespräch mit dem Team, Abschlussgespräch mit Gründern. Alle bewerten nach denselben Kriterien.",
      "checklist": [
        "Stufe 1 (Screening, 20-30 min): Motivation, Gehaltsvorstellung, Verfügbarkeit",
        "Stufe 2 (Fachaufgabe): realistisch und begrenzt; für Juniors kein Probewochenende",
        "Stufe 3 (Fachgespräch mit der künftigen Führungskraft)",
        "Stufe 4 (Team): künftige Kolleginnen und Kollegen",
        "Stufe 5 (Gründer, 30-45 min): Erwartungen beidseitig, offene Fragen",
        "Bewertungsbogen je Interviewer, danach gemeinsame Entscheidung: Einstellen / Absagen / Nachgespräch",
        "AGG: keine Fragen zu Schwangerschaft, Familienplanung, Religion, Herkunft, Gesundheit (außer tätigkeitsrelevant)",
        "Bezahlter Probearbeitstag: als kurzes Arbeitsverhältnis behandeln (Mindestlohn, Unfallversicherung)",
        "Gesamtdauer kurz halten (Ziel: 2-3 Wochen); gute Leute haben oft mehrere Angebote"
      ],
      "warning": "Lange unbezahlte Probeaufgaben schrecken gute Bewerber ab. Begrenzt Aufgaben auf wenige Stunden oder bezahlt sie."
    },
    "vertrag": {
      "description": "Der Arbeitsvertrag selbst ist formfrei, aber die wesentlichen Bedingungen müsst ihr nach dem Nachweisgesetz schriftlich oder in Textform nachweisen. Befristungen, Kündigungen und Aufhebungsverträge brauchen die Schriftform mit Unterschrift.",
      "checklist": [
        "Nachweisgesetz: wesentliche Bedingungen (u. a. Parteien, Beginn, Arbeitsentgelt, Arbeitszeit) spätestens am ersten Arbeitstag aushändigen, weitere Angaben nach 7 Tagen bzw. 1 Monat (§ 2 Abs. 1 NachwG)",
        "Seit 2025 auch in Textform per E-Mail möglich, wenn der Mitarbeiter den Empfang bestätigt (§ 2 Abs. 1 Satz 2 NachwG); Verstöße kosten bis 2.000 € Bußgeld (§ 4 NachwG)",
        "Befristung nur schriftlich (§ 14 Abs. 4 TzBfG): ohne Sachgrund bis 2 Jahre mit höchstens 3 Verlängerungen; in den ersten 4 Jahren nach Gründung bis 4 Jahre (§ 14 Abs. 2a TzBfG)",
        "Probezeit höchstens 6 Monate, Kündigungsfrist darin 2 Wochen (§ 622 Abs. 3 BGB)",
        "Kündigungsfrist danach mindestens 4 Wochen zum 15. oder Monatsende, für den Arbeitgeber mit der Betriebszugehörigkeit steigend (§ 622 BGB)",
        "Vergütung: mindestens Mindestlohn (13,90 €/Std. 2026, 14,60 €/Std. ab 1. Januar 2027)",
        "Urlaub: gesetzlich 24 Werktage bei 6-Tage-Woche, also 20 Arbeitstage bei 5-Tage-Woche (§ 3 BUrlG); 25-30 Tage sind verbreitet",
        "Entgeltfortzahlung bei Krankheit 6 Wochen (§ 3 EntgFG)",
        "Nachvertragliches Wettbewerbsverbot nur mit Karenzentschädigung von mindestens 50 % der letzten Bezüge und höchstens 2 Jahre (§§ 74, 74a HGB)",
        "Software von Angestellten: Rechte liegen beim Arbeitgeber (§ 69b UrhG); für andere Werke Nutzungsrechte im Vertrag regeln",
        "Verweis auf Beteiligungsprogramm (VSOP/ESOP), falls vorhanden",
        "Kündigung und Aufhebungsvertrag nur mit eigenhändiger Unterschrift, nicht per E-Mail (§ 623 BGB)"
      ],
      "externalLinks": [
        {
          "label": "§ 2 NachwG (Nachweispflicht)",
          "url": "https://www.gesetze-im-internet.de/nachwg/__2.html"
        },
        {
          "label": "§ 14 TzBfG (Befristung)",
          "url": "https://www.gesetze-im-internet.de/tzbfg/__14.html"
        },
        {
          "label": "§ 622 BGB (Kündigungsfristen)",
          "url": "https://www.gesetze-im-internet.de/bgb/__622.html"
        },
        {
          "label": "BMAS (Arbeitsrecht)",
          "url": "https://www.bmas.de"
        },
        {
          "label": "Personio (Anbieterprofil, HR-Software mit Vorlagen)",
          "url": "/anbieter/personio"
        }
      ],
      "warning": "Ein Wettbewerbsverbot ohne Karenzentschädigung ist für den Arbeitgeber unverbindlich, ein Verbot über 2 Jahre hinaus ebenfalls. Lasst die Vorlage einmal anwaltlich prüfen, statt Muster aus dem Netz zu kopieren."
    },
    "probezeit": {
      "description": "Probezeit (höchstens 6 Monate, 2 Wochen Kündigungsfrist) und Kündigungsschutz sind zwei verschiedene Dinge: Das Kündigungsschutzgesetz greift nach 6 Monaten Beschäftigung, aber nur in Betrieben mit mehr als 10 Arbeitnehmern.",
      "checklist": [
        "Probezeit vereinbaren: höchstens 6 Monate, Kündigungsfrist 2 Wochen (§ 622 Abs. 3 BGB)",
        "Kündigungsschutz nach § 1 KSchG: Arbeitsverhältnis länger als 6 Monate und Betrieb mit in der Regel mehr als 10 Arbeitnehmern",
        "Mitarbeiterzahl richtig zählen (§ 23 KSchG): Teilzeit bis 20 Std./Woche zählt 0,5, bis 30 Std. 0,75; Auszubildende zählen nicht",
        "Mit Kündigungsschutz braucht eine Kündigung einen personen-, verhaltens- oder betriebsbedingten Grund",
        "Kündigungsschutzklage muss binnen 3 Wochen nach Zugang erhoben werden (§ 4 KSchG)",
        "Sonderkündigungsschutz beachten (Schwangerschaft, Elternzeit, Schwerbehinderung): hier braucht ihr vorher eine behördliche Zustimmung",
        "Einen gesetzlichen Abfindungsanspruch gibt es nur in Sonderfällen (z. B. § 1a KSchG: 0,5 Monatsverdienste je Beschäftigungsjahr bei betriebsbedingter Kündigung mit entsprechendem Hinweis)",
        "In der Probezeit Feedback-Gespräche im Monat 1, 3 und 5 führen und dokumentieren"
      ],
      "externalLinks": [
        {
          "label": "§ 1 KSchG",
          "url": "https://www.gesetze-im-internet.de/kschg/__1.html"
        },
        {
          "label": "§ 23 KSchG (Betriebsgröße)",
          "url": "https://www.gesetze-im-internet.de/kschg/__23.html"
        },
        {
          "label": "§ 622 BGB",
          "url": "https://www.gesetze-im-internet.de/bgb/__622.html"
        }
      ],
      "warning": "Die Entscheidung über die Probezeit fällt spätestens im 5. Monat: Die Kündigung muss vor Ablauf der 6 Monate zugehen, nicht nur geschrieben sein."
    },
    "onboarding": {
      "description": "Ein geplanter Start mit Verwaltung vor Tag 1, Einarbeitung in den ersten Wochen und Gesprächen nach 30, 60 und 90 Tagen. Ein Ablaufplan, den ihr für jeden Hire wiederverwendet.",
      "checklist": [
        "Erster Mitarbeiter überhaupt: Betriebsnummer beim Betriebsnummern-Service der BA beantragen, bei der Berufsgenossenschaft anmelden (binnen einer Woche, § 192 SGB VII), Lohnabrechnung einrichten",
        "Vor Tag 1 einsammeln: Steuer-ID, Sozialversicherungsnummer, Krankenkasse, Bankverbindung, ggf. Aufenthaltstitel",
        "Anmeldung zur Sozialversicherung mit der ersten Lohnabrechnung, spätestens 6 Wochen nach Beginn (§ 6 DEÜV); in Branchen wie Bau, Gastronomie, Logistik Sofortmeldung vor Arbeitsbeginn (§ 28a Abs. 4 SGB IV)",
        "Vor Tag 1: Willkommensmail, Hardware, Zugänge, Buddy",
        "Tag 1: Begrüßung, Team, Werkzeuge, erste kleine Aufgabe",
        "Woche 1-2: Produkt, Kunden, Markt, wer entscheidet was",
        "Tag 30/60/90: Gespräch mit Führungskraft, Ziele nachjustieren, Probezeit-Entscheidung vorbereiten",
        "Onboarding-Dokument (z. B. in Notion) nach jedem Hire verbessern"
      ],
      "externalLinks": [
        {
          "label": "Betriebsnummern-Service der Bundesagentur für Arbeit",
          "url": "https://www.arbeitsagentur.de/unternehmen/betriebsnummern-service"
        },
        {
          "label": "Zuständige Berufsgenossenschaft finden (DGUV)",
          "url": "https://www.dguv.de/de/bg-uk-lv/index.jsp"
        },
        {
          "label": "§ 6 DEÜV (Frist Anmeldung)",
          "url": "https://www.gesetze-im-internet.de/de_v/__6.html"
        },
        {
          "label": "→ Guide Festanstellung (Details zu Meldungen und Lohnkosten)",
          "url": "/guides/hiring-festanstellung"
        }
      ]
    }
  },
  "cashflow-forecasting": {
    "13-week-plan": {
      "checklist": [
        "Spreadsheet aufsetzen: 13 Spalten (1 pro Woche), Zeilen für Inflows + Outflows",
        "Inflows: Sales Receipts (verschiedene Channels), Investitionen, Förderungen, Kredite, Sonstige",
        "Outflows: Salaries (inkl. SV), Rent, Software-Tools, Marketing-Spend, Inventory, Steuer-Vorauszahlungen, Tilgungen",
        "Bank-Stand-Anfang: aktueller Stand auf allen Geschäftskonten",
        "Bank-Stand-Ende-Woche: laufende Berechnung (Anfang + Inflows - Outflows)",
        "Wöchentlich Updaten (Friday 30-min-Ritual)",
        "Konservativ-Forecast: Inflows -23 %, Outflows +10 % als Sicherheits-Puffer",
        "Trigger-Werte: bei Cash-Stand < 3 Mon Burn → Alarm + Sofort-Maßnahmen"
      ],
      "externalLinks": [
        {
          "label": "Pry (Cashflow-Tool)",
          "url": "https://www.pry.co"
        },
        {
          "label": "Causal",
          "url": "https://www.causal.app"
        },
        {
          "label": "Float",
          "url": "https://floatapp.com"
        }
      ],
      "extendedNotes": [
        "Spreadsheet-Vorlage: Zeilen-Struktur 1) Sales Receipts pro Channel, 2) Other Inflows, 3) TOTAL INFLOWS, 4) Salaries + SV, 5) Marketing Spend, 6) Inventory, 7) Software/Tools, 8) Rent + Office, 9) Steuer-VZ, 10) Tilgungen, 11) Other Outflows, 12) TOTAL OUTFLOWS, 13) NET CASHFLOW, 14) BANK ENDING.",
        "Tools wie Pry/Causal automatisieren Daten-Sync mit Bank + Buchhaltung, spart 60-90 % der manuellen Pflege."
      ]
    },
    "burn-rate": {
      "checklist": [
        "Gross Burn = Summe aller monatlichen Outflows (alle Kategorien)",
        "Revenue = Summe aller monatlichen Inflows aus Geschäft (Sales, NICHT Investitionen)",
        "Net Burn = Gross Burn - Revenue",
        "Beispiel: Gross 80k €, Revenue 30k € → Net Burn 50k €/Mon",
        "Pro Quartals: 3-Monats-Durchschnitt nehmen (smoothed)",
        "Trend-Analyse: steigt/sinkt Net Burn über letzte 6 Monate?",
        "Bei Wachstum: Net Burn steigt OK wenn LTV/CAC steigt parallel",
        "Bei Stagnation: Net Burn senken durch Cost-Cuts oder Revenue-Push"
      ],
      "extendedNotes": [
        "Industry-Benchmarks 2026: Pre-Seed 30-80k Net Burn/Mon, Seed 80-200k, Series A 200-800k. Drüber = riskant ohne klares Wachstum."
      ]
    },
    "runway": {
      "checklist": [
        "Aktueller Bank-Stand (alle Konten)",
        "Net Burn aus letzten 3 Monaten (Durchschnitt)",
        "Runway = Bank / Net Burn",
        "Beispiel: 600k Bank / 50k Burn = 12 Monate Runway",
        "Trigger-Werte definieren:",
        "  > 18 Mon: gesund, normales Investment-Tempo",
        "  12-18 Mon: gut, neue Round in nächsten 6 Mon planen",
        "  6-12 Mon: kritisch, Round-Outreach JETZT starten",
        "  3-6 Mon: notfall, Cost-Cuts + Bridge-Funding suchen",
        "  < 3 Mon: rote Phase, Insolvenz-Risiko, Beratung Krisen-Anwalt",
        "Wöchentliche Runway-Tracking im Cashflow-Sheet",
        "Investor-Update inkl. aktueller Runway (transparente Kommunikation)"
      ],
      "warning": "Runway < 6 Monate ohne aktive Round = ROTE FLAGGE. Sofort Maßnahmen + Investoren informieren. Versuch nicht zu verstecken, Investor-Vertrauen bricht bei Überraschungen."
    },
    "scenarios": {
      "checklist": [
        "Best Case: 20-30 % höher Revenue als Base, gleiche Costs",
        "Base Case: realistische Erwartung basierend auf bisherigem Wachstum",
        "Worst Case: -30 % Revenue, +15 % Costs (z.B. Inflation, Marketing-CPM-Anstieg)",
        "Pro Szenario: Bank-Stand-Entwicklung 12 Monate vorausrechnen",
        "Bei welchem Szenario reicht Cash bis zum geplanten Round-Closing?",
        "Trigger-Plan: bei welchem Szenario welche Maßnahmen (Cost-Cut / Bridge / Round-Beschleunigung)",
        "Quartals-Update der Szenarien basierend auf realer Performance"
      ],
      "description": "Drei Szenarien pro Forecast: Best Case (alles läuft), Base Case (realistisch), Worst Case (-30 % Revenue, +15 % Costs). Plant für Worst."
    },
    "cost-levers": {
      "checklist": [
        "Tier 1 (Soforthilfe, ohne Geschäftsschäden): Software-Lizenzen kündigen, Reise-Budgets stoppen, Discretionary Spend stop, Effekt 5-10 % Burn-Reduktion",
        "Tier 2 (mittlere Eingriffe): Marketing-Budget halbieren, Hiring-Freeze, Tool-Konsolidierung, Effekt 15-30 %",
        "Tier 3 (schmerzhaft): Salary-Cuts (Founder zuerst, dann Senior-MA), Layoffs (last in/first out OR performance-based), Office-Down-Sizing, Effekt 30-50 %",
        "Tier 4 (existenziell): Asset-Verkauf, Crowdfunding, Bridge-Loan, Insolvenz-Anwalt",
        "Pro Tier: Auswirkungen quantifizieren (€/Mon Ersparnis, Zeit-Aufwand, Geschäfts-Impact)",
        "Decision-Tree: bei welchem Runway welcher Tier auslösen",
        "Founder-Buy-In: alle Mitgründer kennen Plan + sind bei Trigger aligned"
      ],
      "extendedNotes": [
        "Pro-Tipp: 'Half-the-Burn-Plan' fertig haben. Bei plötzlicher Krise: in 48h umsetzbar = 50 % weniger Burn = 2x Runway.",
        "Layoffs-Reality: schmerzhaft aber notwendig. Lieber 25 % Layoffs früh als 100 % Insolvenz später. Severance fair (1-2 Mon-Gehalt)."
      ],
      "description": "Bei Cash-Crunch: Liste aller Cost-Levers vorbereitet, schnelle Entscheidungen wenn Krise eintritt. NICHT erst bei Krise nachdenken."
    },
    "investor-reporting": {
      "checklist": [
        "Monatlich: 1-Pager an alle Investoren (max 5-Sentence-Summary + KPI-Highlights + Cash-Stand + Asks)",
        "Pro Quartal: detaillierter Report mit P&L + Cashflow + Roadmap-Update",
        "Format: Email mit PDF-Anhang ODER Notion/Pitch-Page",
        "Investoren NICHT überraschen: bei schlechten News VOR Quarterly-Report informieren",
        "KPI-Dashboard für Investoren (read-only Zugang zu Notion/Looker)",
        "Annual In-Person-Review (oft Pflicht für Series A+ Investoren)",
        "Cap-Table-Update bei Anteils-Veränderungen (typisch quartalsweise via Carta/Ledgy)"
      ],
      "warning": "Cardinal Sin: Investor-Update auslassen oder Probleme verstecken. Transparenz schafft Vertrauen + öffnet Türen für Bridge-Loans wenn nötig.",
      "description": "Monatliches Investor-Update mit Cashflow, Runway, KPIs. Schafft Vertrauen + ermöglicht Bridge-Funding bei Bedarf."
    }
  },
  "insurance-stack": {
    "risiko-analyse": {
      "checklist": [
        "Geschäftsmodell: Physisches Produkt → Produkthaftpflicht Pflicht",
        "Software/SaaS → IT-Berufshaftpflicht + Cyber",
        "B2B-Kunden → D&O ab Series A (Investoren erwarten)",
        "Mitarbeiter → Berufshaftpflicht + Unfallversicherung",
        "Online-Shop → Cyber-Versicherung (Datenleck-Risiko)",
        "Lager-/Office → Inhaltsversicherung",
        "Founder-Persönlich: Berufsunfähigkeit (BU) Pflicht-Empfehlung",
        "Internationaler Verkauf → erweiterte Geltung in EU/USA"
      ]
    },
    "produkthaft": {
      "checklist": [
        "Deckungssumme 1-5 Mio € je nach Produkt-Risiko",
        "Geltungs-Bereich: DACH minimum, EU empfohlen, USA bei Amazon-US-Verkäufen Pflicht",
        "Versicherte Risiken: Personenschäden + Sachschäden + Vermögensfolgeschäden",
        "Recall-Cost-Versicherung als Add-On (200-500 €/Jahr), deckt Rückruf-Aktionen",
        "Erweiterungen: GPSR-Compliance-Schäden, Kosmetik-/Lebensmittel-Pflichten",
        "Selbstbehalt: typisch 250-1.000 € pro Schadensfall",
        "Amazon-Anforderung: Pro-Account ab 10k$/Mon Sales, Versicherungs-Nachweis hochladen",
        "Bei Lieferanten-Schäden: Regress-Klausel an Lieferanten weiterleiten"
      ],
      "externalLinks": [
        {
          "label": "Hiscox Geschäftsversicherungen",
          "url": "https://www.hiscox.de"
        },
        {
          "label": "ProSight Specialty (Amazon-konform)",
          "url": "https://www.prosightspecialty.com"
        },
        {
          "label": "GettsureKMU/Allianz",
          "url": "https://www.allianz.de"
        }
      ],
      "warning": "Amazon Pro-Account ohne Produkthaftpflicht ab 10k$/Mon: Account-Sperre + Listing-Sperre. Unbedingt vor Schwellen-Überschreitung versichern."
    },
    "cyber": {
      "checklist": [
        "Deckungssumme: 500k € (Mid-Tier) bis 5 Mio € (Series A+)",
        "Versicherte Risiken: Datenleck-Kosten, Ransomware-Lösegeld, IT-Forensik, Krisen-Kommunikation, Anwalts-Kosten",
        "DSGVO-Bußgeld-Deckung Pflicht-Add-On (typisch im Premium-Tarif)",
        "Selbstbehalt: 1.000-10.000 € (höher = günstigere Prämie)",
        "Voraussetzung: dokumentierte IT-Sicherheit (Firewall + Backup + 2FA)",
        "Notfall-Hotline im Schadenfall, bei Cyberangriffen schnelle Reaktion",
        "Reputations-Schaden-Deckung als Add-On"
      ],
      "externalLinks": [
        {
          "label": "Hiscox Cyber-Versicherung",
          "url": "https://www.hiscox.de/geschaeftsversicherung/cyber-versicherung"
        },
        {
          "label": "AXA Cyber",
          "url": "https://www.axa.de"
        },
        {
          "label": "Allianz Cyber-Schutz",
          "url": "https://www.allianz.de"
        }
      ],
      "extendedNotes": [
        "Realistische Schaden-Häufigkeit: 1 von 10 KMU pro Jahr erleidet Cyber-Vorfall (Ransomware, Phishing, Datenleck). Average Schaden 30-150k €.",
        "DSGVO-Bußgeld bei Datenleck: bis 4 % Jahresumsatz oder 20 Mio € (höher gilt). Cyber-Versicherung deckt typisch 80-100 % davon."
      ]
    },
    "do-versicherung": {
      "checklist": [
        "Deckungssumme: 1-10 Mio € je Größe (Series A typisch 2-5 Mio)",
        "Versicherte Personen: alle Geschäftsführer + Beirats-Mitglieder + leitende Angestellte",
        "Versicherte Risiken: persönliche Schadensersatz-Klagen wegen Fehlverhalten, Pflichtverletzung",
        "Klassische Trigger: Insolvenz-Verschleppung, Steuerverstöße, Vertragsverstöße, IP-Verletzungen",
        "Continuity-Klausel: deckt auch Ex-GF nach Austritt für Vorgänge in Amtszeit",
        "Side-A-Coverage: persönliche Asset-Protection wenn Firma nicht zahlen kann",
        "Insolvenz-Trigger: D&O ist Pflicht in Insolvenz-Phase",
        "Anwaltskosten-Deckung: typisch 100 % der Verteidigungs-Kosten"
      ],
      "externalLinks": [
        {
          "label": "Howden D&O",
          "url": "https://www.howdengroup.com/de/"
        },
        {
          "label": "Marsh D&O",
          "url": "https://www.marsh.com/de"
        },
        {
          "label": "Hiscox D&O",
          "url": "https://www.hiscox.de"
        }
      ],
      "extendedNotes": [
        "VC-Anforderung: Series A-Investoren verlangen typisch D&O als Closing-Bedingung. Deckungssumme proportional zur Round-Größe.",
        "GF-Privat-Haftung in DE: Ja, mit eigenem Vermögen. D&O ist letzter Schutz-Schild bei Fehlverhalten-Vorwürfen.",
        "Häufigste Trigger 2024-26: Insolvenz-Verschleppung (Schadensersatz an Gläubiger), Steuer-Pflichtverletzung (Geschäftsführer-Haftung §69 AO), DSGVO-Bußgeld-Regress."
      ],
      "description": "Schützt Founder + GF persönlich vor Schadensersatz-Klagen aus operativer Tätigkeit. VC-Pflicht ab Series A."
    },
    "bu-private": {
      "checklist": [
        "Antrag früh stellen (jünger = günstiger + leichter Abschluss-Test)",
        "Gesundheits-Prüfung: Wahrheits-Pflicht ist STRENG, falsche Angaben = Vertrag-Anfechtung",
        "Rente-Höhe: ~70-80 % vom aktuellen Brutto (typisch 2.000-3.500 €/Mon)",
        "Laufzeit: bis Renten-Eintritt 67 (max). Längere Laufzeit = höhere Prämie.",
        "Rückwirkende Leistung: bei nachträglicher BU-Diagnose 6-Monats-Rückwirkungs-Zeit",
        "Verzicht-Klausel: Versicherer darf NICHT auf konkurrierende-Berufe verweisen",
        "Inflations-Anpassung: Dynamik-Klausel (Beitrag + Leistung steigt automatisch)",
        "Steuer-Aspekt: Beiträge eingeschränkt absetzbar (Sonderausgaben mit Höchstbetrag)"
      ],
      "externalLinks": [
        {
          "label": "Check24 BU-Vergleich",
          "url": "https://www.check24.de/berufsunfaehigkeitsversicherung/"
        },
        {
          "label": "MLP/AXA/Continentale BU-Anbieter",
          "url": "https://www.bu-versicherung.de"
        }
      ],
      "warning": "BU früh abschließen: ab 35+ Jahren werden Tests strenger + Krankheits-Ausschlüsse größer. Ideal-Zeitpunkt: 25-32 Jahre.",
      "description": "Privat-Versicherung für Founder. Bei Berufsunfähigkeit (Burnout, Unfall, Krankheit): Rente bis Renteneintritt. Pflicht-Empfehlung für jeden Founder."
    },
    "berufshaftpflicht": {
      "checklist": [
        "Deckungssumme: 500k € (Beratung) bis 3 Mio € (IT-Dienstleister mit Großkunden)",
        "Versicherte Risiken: Falsch-Beratung, Verschwiegenheits-Verletzung, IT-Fehler bei Programmierung",
        "Erweiterungen: Cyber-Komponente (Datenleck bei Kunden), Internationale Geltung",
        "Bei B2B-SaaS: Kunden-Verträge prüfen, oft mind. 1 Mio € Versicherung Pflicht",
        "Selbstbehalt: 250-1.000 €"
      ],
      "externalLinks": [
        {
          "label": "Hiscox Berufshaftpflicht",
          "url": "https://www.hiscox.de/geschaeftsversicherung/berufshaftpflichtversicherung"
        }
      ],
      "description": "Versichert Schäden durch fachliche Beratung. Pflicht für Berater + Coaches + IT-Dienstleister. Bei B2B-SaaS oft Vertrags-Pflicht durch Kunden."
    },
    "sach-inhalt": {
      "checklist": [
        "Inventory-Wert berechnen (Büro-Möbel + Tech + Waren-Lager)",
        "Versicherungs-Summe: 100-500k € typisch für Mid-Tier-Brand",
        "Versicherte Risiken: Brand, Wasser, Einbruch, Diebstahl, Vandalismus",
        "Optional: Elementar-Schäden (Hochwasser, Sturm), bei Risikolage Pflicht",
        "Lager-Coverage: separate Polize wenn großes Inventory (>50k Wert)",
        "Bei 3PL: Ware oft durch 3PL-Versicherung gedeckt, vor Doppel-Versicherung prüfen"
      ],
      "description": "Versichert Büro-Equipment, Inventory, Lager-Bestände gegen Brand, Wasserschaden, Einbruch, Diebstahl. Pflicht bei eigenem Lager + Office."
    },
    "broker-vergleich": {
      "checklist": [
        "Broker-Vergleichs-Anfrage mit Liste aller benötigter Versicherungen",
        "3-5 Angebote pro Versicherungs-Typ einholen",
        "Vertragsverhandlung über Broker (höhere Verhandlungsmacht)",
        "Konsolidierungs-Rabatt wenn alle Versicherungen bei einem Anbieter",
        "Jährliche Review (Anbieter-Wechsel kann 20-40 % Ersparnis bringen)",
        "Schadensfall: Broker übernimmt Kommunikation mit Versicherer"
      ],
      "externalLinks": [
        {
          "label": "Hiscox (DACH-Standard)",
          "url": "https://www.hiscox.de"
        },
        {
          "label": "Howden Broker",
          "url": "https://www.howdengroup.com/de/"
        },
        {
          "label": "Marsh Specialty",
          "url": "https://www.marsh.com/de"
        },
        {
          "label": "GettSure (Online-Broker)",
          "url": "https://gettsure.de"
        }
      ],
      "extendedNotes": [
        "Broker-Provision: typisch 5-15 % der Prämie. Wird vom Versicherer bezahlt, du zahlst nichts extra.",
        "Direkt-Versicherer (Allianz, AXA) sind oft 10-23 % teurer als Broker-Tarife, Broker hat Verhandlungs-Macht."
      ],
      "description": "Broker (Hiscox, Howden, Marsh, GettSure) vergleichen Anbieter + verhandeln. Provision durch Versicherer bezahlt, kostet dich nichts. Oft 20-40 % günstigere Polizen."
    }
  },
  "logistik-3pl": {
    "phase-self-ship": {
      "checklist": [
        "Sendcloud-Account erstellen + Shopify/Amazon-Connector",
        "Carrier-Verträge: DHL Geschäftskonto, Hermes ProfiPaket, DPD Online",
        "Verpackungs-Material: Kartons (3-4 Standard-Größen), Polster, Klebeband, Etiketten-Drucker",
        "Versand-Tarife verhandeln: DHL Standard 4,99 €, Hermes 3,99 €, DPD 4,49 € (DACH B2C)",
        "Prozess: Bestellung → Sendcloud-Auto-Pull → Pick & Pack → Label drucken → Übergabe Carrier",
        "Tracking-Auto-Email an Kunden via Sendcloud",
        "Retoure-Label vorab gedruckt + beilegen (Conversion-Boost +5-10%)",
        "Versand-Zeit-Garantie: Bestellung vor 14 Uhr → Versand am gleichen Tag",
        "DHL Express für Premium-Versand (Add-On 9,99-15 €)"
      ],
      "externalLinks": [
        {
          "label": "Sendcloud (Multi-Carrier)",
          "url": "https://www.sendcloud.de"
        },
        {
          "label": "DHL Geschäftskunden",
          "url": "https://www.dhl.de/de/geschaeftskunden.html"
        },
        {
          "label": "Hermes ProfiPaket",
          "url": "https://www.myhermes.de/profi"
        },
        {
          "label": "DPD Online",
          "url": "https://www.dpd.com/de"
        }
      ],
      "extendedNotes": [
        "Self-Ship-Realität: 30-60 min pro 10 Bestellungen. Bei 100 Bestellungen/Tag = 5-10h Pack-Zeit täglich → Bottleneck.",
        "Übergangs-Schwelle: 300-500 Bestellungen/Mon = Self-Ship platzt. Vorbereitung 3PL-Wechsel ab 200/Mon."
      ]
    },
    "3pl-wahl": {
      "checklist": [
        "Standort-Strategie: 1 Lager DE für DACH, +UK ab 200k £/Jahr, +US ab 500k $/Jahr",
        "Pricing-Modell: pro Pick + Pack + Versand + Lager-m³ + Onboarding (typisch ~6-12 € pro Bestellung total)",
        "Mindest-Volumen: viele 3PLs verlangen 100-500 Bestellungen/Mon Minimum",
        "Integrationen: Shopify-Connector, Amazon-FBA-Bridge, Multi-Carrier-Optionen",
        "Retour-Service: Quality-Check, Refurbishment, Wieder-Einlagerung",
        "Branchen-Spezialisierung: Beauty (Hygiene-Lager), Lebensmittel (Kühlkette), Mode (Anprobe-Quote)",
        "Onboarding: 4-12 Wochen, Inventory-Übergabe + System-Integration",
        "Testlauf: 100-500 Bestellungen über 2-4 Wochen vor Voll-Migration",
        "SLA-Vertrag: Pick-Zeit < 24h, Versand-Quote > 99 %, Retoure-Bearbeitung < 5 Tage"
      ],
      "externalLinks": [
        {
          "label": "byrd (DE 3PL)",
          "url": "https://getbyrd.com"
        },
        {
          "label": "Salesupply (EU 3PL)",
          "url": "https://www.salesupply.com"
        },
        {
          "label": "Sendinz (DACH 3PL)",
          "url": "https://www.sendinz.de"
        },
        {
          "label": "Bergler & Müller (D2C-spezialisiert)",
          "url": "https://www.berglermueller.de"
        },
        {
          "label": "Mosaic (UK/EU)",
          "url": "https://mosaicfulfilment.com"
        }
      ],
      "extendedNotes": [
        "byrd: DACH-Standard für E-Commerce, Sweet-Spot 200-2k Bestellungen/Mon. Pricing transparent online.",
        "Salesupply: EU-weit aufgestellt, gut für Multi-Country-Brands. Premium-Pricing.",
        "Bergler & Müller: spezialisiert auf D2C-Beauty/Health, Hygiene-Standards.",
        "FBA als Alternative: Amazon FBA als 3PL für eigenen Shop nutzen (MCF, Multi-Channel Fulfillment). Pricing 3-8 €/Versand, gut für DE+EU+UK."
      ]
    },
    "internationaler-versand": {
      "checklist": [
        "EORI-Nummer beantragen (Zoll-Pflicht für EU-Importe + Drittland-Versand)",
        "IOSS (Import One-Stop-Shop) für Bestellungen < 150 € in EU (USt-Vereinfachung)",
        "UK seit Brexit: HMRC VAT-Reg ab £85k Umsatz + UK-EORI",
        "Versand UK: DDP (Delivered Duty Paid) für Customer-Convenience, du zahlst Zoll/USt",
        "USA-Strategie: kleine Mengen via DHL Express (3-5 Tage, 25-50 $/Paket) ODER 3PL in USA (lokale Lieferung)",
        "USA-3PL: ShipBob, Flowspace, ShipMonk, Sweet-Spot ab 500-1k Bestellungen/Mon US",
        "Zoll-Tarif HS-Codes pro Produkt korrekt setzen (Tools: TARIC EU + USITC für US)"
      ],
      "externalLinks": [
        {
          "label": "Bundeszollamt EORI",
          "url": "https://www.zoll.de/DE/Fachthemen/Zoelle/EORI-Nummer/eori-nummer_node.html"
        },
        {
          "label": "EU IOSS-Portal",
          "url": "https://taxation-customs.ec.europa.eu/online-services/online-services-and-databases-taxation_en"
        },
        {
          "label": "ShipBob (US 3PL)",
          "url": "https://www.shipbob.com"
        }
      ],
      "warning": "UK-Brexit-Realität: ohne UK-EORI + UK-VAT bei £85k+ → Pakete bleiben am Zoll hängen. Pflicht-Setup vor UK-Skalierung."
    },
    "retoure-system": {
      "checklist": [
        "Retoure-Portal für Kunden (Selfservice, ohne Kontakt zu Customer-Service)",
        "Vorgedruckte Retoure-Labels in Original-Sendung",
        "Quality-Check beim 3PL: Original-Verpackung? Wiederverkaufs-fähig? Defekt?",
        "Refund-Workflow: Retoure-Eingang → 24h Quality-Check → Refund-Trigger automatisch",
        "Retoure-Quote-Tracking pro SKU: Top-Retoure-Produkte für Quality-Improvement identifizieren",
        "Refurbishment-Strategie: leicht beschädigte Ware als 'B-Ware' verkaufen (10-30 % Discount)",
        "EU-Widerrufs-Recht: 14 Tage gesetzlich, ohne Begründung, kein Umgehen möglich",
        "Retoure-Insights für Produkt-Verbesserung (Größen-Tabelle, Bilder, Bedienungsanleitung)"
      ],
      "externalLinks": [
        {
          "label": "ReBOUND Returns",
          "url": "https://www.reboundreturns.com"
        },
        {
          "label": "Returnly (Affirm)",
          "url": "https://www.returnly.com"
        },
        {
          "label": "Loop Returns",
          "url": "https://www.loopreturns.com"
        }
      ],
      "description": "Retoure-Quote 5-30 % je Branche (Mode am höchsten). Professionelles Retoure-System reduziert Kosten + erhöht Customer-Lifetime-Value."
    },
    "wms-erp": {
      "checklist": [
        "Plentymarkets: All-in-One für E-Commerce (Shop + WMS + Marketplace + Buchhaltung)",
        "Xentral: Modern, API-First, beliebt bei DTC-Brands. Sweet-Spot 500-50k Bestellungen/Mon.",
        "JTL: Open-Source-Lite-WMS, kostenlos, weniger Features",
        "ERP-Integration: Kombiniert Buchhaltung + Lager + Verkauf in einem System",
        "Pick-Path-Optimierung im WMS reduziert Pick-Zeit um 30-50 %",
        "Multi-Channel-Inventory-Sync: Shopify + Amazon + Kaufland + 3PL synced",
        "Forecasting: WMS sagt Stock-Outs voraus + auto-trigger Re-Order"
      ],
      "externalLinks": [
        {
          "label": "Plentymarkets",
          "url": "https://www.plentymarkets.com"
        },
        {
          "label": "Xentral",
          "url": "https://www.xentral.com"
        },
        {
          "label": "JTL Software",
          "url": "https://www.jtl-software.de"
        }
      ],
      "description": "Ab 1.000+ Bestellungen/Tag: dediziertes Warehouse-Management-System (WMS) oder ERP wie Plentymarkets / Xentral / JTL."
    },
    "kpis-monitoring": {
      "checklist": [
        "On-Time-Delivery-Rate: Ziel > 95 % (Standard-Versand 1-3 Tage DACH)",
        "Order-Accuracy: Ziel > 99,5 % (richtige Produkte in richtiger Bestellung)",
        "Damage-Rate: Ziel < 0,5 % (Verpackung-Qualität)",
        "Cost-per-Order: Ziel 8-15 € total (Pick + Pack + Versand)",
        "Retoure-Quote pro Channel + SKU-Tracking",
        "Carrier-Performance-Vergleich (DHL vs. Hermes vs. DPD on-time-rate)",
        "Customer-Service-Tickets pro 100 Bestellungen (Logistik-Probleme)",
        "Wöchentliches Review mit 3PL-Account-Manager bei Ausreißern"
      ],
      "description": "Logistik ohne KPIs = blind. Pflicht-KPIs: On-Time-Delivery, Order-Accuracy, Damage-Rate, Cost-per-Order."
    }
  },
  "seo-ecommerce": {
    "technical-seo": {
      "checklist": [
        "Page-Speed: Core-Web-Vitals grün (LCP < 2,5s, INP < 200ms, CLS < 0,1)",
        "Mobile-First: Responsive Design, Touch-Targets > 48px",
        "HTTPS überall (auch interne Links)",
        "URL-Struktur: kurz, lesbar, Keyword-haltig (z.B. /yogamatten-anti-rutsch statt /product-1234)",
        "XML-Sitemap (auto-generiert in Shopify) bei Search Console submitten",
        "robots.txt korrekt (admin-Pfade blocken, public-Pages erlauben)",
        "Canonical-Tags bei Duplicate-Content (z.B. Filter-Pages)",
        "404-Pages haben echte 404-Status (nicht Soft-404)",
        "Internal Linking: 3-5 interne Links pro Page zu themen-relevanten Pages",
        "Image-SEO: alt-Tags, descriptive Filenames, WebP-Format, Lazy-Loading",
        "Breadcrumbs (Schema-Markup + visuell)",
        "JavaScript-Rendering: SSR oder SSG bevorzugt (CSR ist SEO-feindlich)"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "PageSpeed Insights",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "Sitebulb",
          "url": "https://sitebulb.com"
        },
        {
          "label": "Screaming Frog",
          "url": "https://www.screamingfrog.co.uk/seo-spider/"
        }
      ],
      "warning": "Häufige Killer: Shopify-Standard-Themes mit JS-heavy Dynamic-Content, ungeoptimierten Bildern, fehlende Schema-Markup. Pre-Launch-Audit Pflicht."
    },
    "keyword-research": {
      "checklist": [
        "Seed-Keywords definieren (5-10 core terms)",
        "Keyword-Recherche mit Ahrefs/SEMrush, Volume + Difficulty + Intent",
        "Buyer-Intent-Keywords priorisieren (Money-Keywords): 'kaufen', 'beste', 'vergleich', 'günstig'",
        "Informational-Keywords für Content-Marketing: 'wie', 'was ist', 'warum'",
        "Long-Tail-Strategie: 4-6-Wort-Keywords ranken schneller (geringere Konkurrenz)",
        "Konkurrenz-Analyse: was rankt Top-3 für deine Money-Keywords? Welche Lücken?",
        "Content-Plan 3-6 Monate: 2-4 Artikel/Mon zu priorisierten Keywords",
        "Cluster-Strategie: Pillar-Content (lange Master-Artikel) + Cluster (Detail-Artikel)",
        "Topical Authority aufbauen: 30-50 Artikel zu einem Thema"
      ],
      "externalLinks": [
        {
          "label": "Ahrefs",
          "url": "https://ahrefs.com"
        },
        {
          "label": "SEMrush",
          "url": "https://www.semrush.com"
        },
        {
          "label": "Mangools (günstig)",
          "url": "https://mangools.com"
        }
      ],
      "extendedNotes": [
        "Sweet-Spot-Schwelle: Keywords mit Volume 100-1.000/Mon + Difficulty < 30 = realistisch in 6-12 Mon rankbar.",
        "Beispiel D2C-Beauty: 'rosenwasser kaufen' (KD 25, Volume 600/Mon) > 'rosenwasser wirkung' (KD 18, Volume 1.500/Mon, aber pure Informational)."
      ]
    },
    "schema-markup": {
      "checklist": [
        "Product-Schema auf jeder Produktseite (Name, Preis, Verfügbarkeit, Sterne, Reviews)",
        "Organization-Schema im Footer (Logo, Adresse, Kontakt, SameAs für Social)",
        "Breadcrumb-Schema (auch wenn nicht visuell sichtbar)",
        "FAQ-Schema bei FAQ-Sections (kann FAQ direkt in Suchergebnis anzeigen)",
        "Review-Schema bei Customer-Reviews (Sterne in Suchergebnis)",
        "Article-Schema bei Blog-Posts",
        "VideoObject-Schema bei eingebetteten Videos",
        "LocalBusiness-Schema wenn lokales Geschäft",
        "Validierung: Rich Results Test bei Google + Schema Markup Validator",
        "Häufige Fehler: invalid Price-Format, fehlende required Properties, gestapelte JSON-LD-Blocks"
      ],
      "externalLinks": [
        {
          "label": "Schema.org",
          "url": "https://schema.org"
        },
        {
          "label": "Google Rich Results Test",
          "url": "https://search.google.com/test/rich-results"
        },
        {
          "label": "Schema-Markup Generator",
          "url": "https://technicalseo.com/tools/schema-markup-generator/"
        }
      ],
      "extendedNotes": [
        "Shopify-Standard hat begrenzte Schema-Markup. Apps wie 'Schema Plus' oder 'JSON-LD for SEO' füllen Lücken.",
        "Realistische CTR-Wirkung: Position 1 ohne Rich Results ~30 % CTR, mit Rich Results 35-45 % CTR. Hebel-Effekt!"
      ]
    },
    "content-creation": {
      "checklist": [
        "Pillar-Article: 3.000-5.000 Wörter, ALLES zu einem Topic (z.B. 'Yogamatte kaufen, der ultimative Guide')",
        "Cluster-Articles: 1.000-2.000 Wörter, je ein Detail (z.B. 'Yogamatte für Anfänger', 'Yogamatte aus Naturkautschuk')",
        "Internal Linking: jeder Cluster → Pillar, Pillar → alle Cluster",
        "Frequenz: 2-4 Artikel/Mon im ersten Jahr, 4-8/Mon nach SEO-Reife",
        "AI-Hybrid-Workflow: AI schreibt Erst-Draft → Human-Editor verfeinert + faktencheckt",
        "User-Intent-Mapping: jeder Artikel hat klares 'Warum sucht User das?'",
        "Visuals: jede 300-500 Wörter Screenshot/Infografik (Engagement-Boost)",
        "CTAs: jeder Artikel hat Conversion-CTA (Newsletter / Produkt-Empfehlung)",
        "Update-Strategie: Top-Performing Articles alle 6-12 Monate aktualisieren"
      ],
      "externalLinks": [
        {
          "label": "Surfer SEO (Content-Optimization)",
          "url": "https://surferseo.com"
        },
        {
          "label": "Frase (AI-Content)",
          "url": "https://www.frase.io"
        },
        {
          "label": "Jasper (AI-Writer)",
          "url": "https://www.jasper.ai"
        }
      ],
      "description": "Content-Marketing für E-Commerce: Pillar-Content (3.000+ Wörter, Master-Topic) + Cluster-Posts (1.000-2.000 Wörter, Detail-Topics). Internal Linking aufbauen."
    },
    "backlinks": {
      "checklist": [
        "Konkurrenz-Backlink-Analyse: wo bekommen Top-Wettbewerber Links?",
        "Digital-PR: spannende Studien/Reports erstellen → Journalisten zitieren",
        "Broken-Link-Building: defekte Links bei Wettbewerbern finden → eigenen Content als Replacement vorschlagen",
        "Guest-Posts in branchen-relevanten Blogs (DA > 30, traffic > 5k/Mon)",
        "HARO (Help A Reporter Out), Journalisten suchen Quotes",
        "Resource-Page-Links: 'best of'-Listen anstreben",
        "Brand-Mentions ohne Link in Backlinks umwandeln (Outreach an Autor)",
        "Skyscraper-Strategie: viralen Content erstellen + outreachen",
        "Vermeiden: Link-Farmen, gekaufte Links, automatische Outreach-Spam",
        "Monitoring: Ahrefs Backlink-Profile wöchentlich checken"
      ],
      "externalLinks": [
        {
          "label": "Pitchbox (Outreach)",
          "url": "https://pitchbox.com"
        },
        {
          "label": "Hunter.io (Email-Finder)",
          "url": "https://hunter.io"
        },
        {
          "label": "Ahrefs Backlink Checker",
          "url": "https://ahrefs.com/backlink-checker"
        }
      ],
      "warning": "Google-Penalty-Risiko bei Link-Spam: manuelle Penalties können Traffic auf 0 stürzen. Lieber langsam Quality aufbauen als schnell Quantity.",
      "description": "Backlinks bleiben Top-Ranking-Faktor. Quality > Quantity. Digital-PR + Guest-Posts + Broken-Link-Building > gekaufte Links."
    },
    "local-international": {
      "checklist": [
        "Google Business Profile (lokal): vollständig, Öffnungszeiten, Fotos, regelmäßige Posts",
        "Local-Citations: Yelp, Yellow Pages, branchenspezifische Verzeichnisse",
        "International-Strategie: 1) Subdirs (deinedomain.de/en/), easier für SEO, 2) Subdomains (en.deinedomain.de), 3) ccTLDs (deinedomain.com + deinedomain.fr), höchste Local-Relevance aber teuer",
        "hreflang-Tags für Multi-Sprach-/Country-Versionen",
        "Lokale Keywords pro Land (DeepL für Erst-Übersetzung, Native-Editor für SEO-Anpassung)",
        "Country-spezifische Backlinks aufbauen (.fr-Links für FR-Version)",
        "Currency + Pricing pro Country (impacted Conversion-Rates)"
      ],
      "description": "Local SEO bei lokalem Geschäft (Google Business Profile). International SEO bei Multi-Country: hreflang, Subdirs vs. Subdomains vs. ccTLDs."
    },
    "ai-seo-geo-eeat": {
      "checklist": [
        "**E-E-A-T-Optimierung** (Experience, Expertise, Authoritativeness, Trustworthiness): Author-Bios mit Credentials, Founder-Story-Page, Trust-Signals (Zertifikate, Awards, Pressespiegel), Reviews-Aggregation (Trusted Shops + Trustpilot)",
        "**Author-Schema + Personal-Branding**: jeder Blog-Artikel hat Author-Markup mit verifizierter LinkedIn/Twitter/Google-Profile-Verlinkung. Steigert E-E-A-T-Score deutlich seit 2024",
        "**GEO (Generative Engine Optimization)**, neuer SEO-Tier: Optimierung für Google AI Overviews + ChatGPT-Search + Perplexity. LLM-friendly Content (klare Struktur, FAQ-Format, Statistik-Citations)",
        "**LLM-Visibility-Tracking**: Profound (250 $/Mon, trackt Brand-Erwähnungen in ChatGPT/Perplexity/Gemini), Otterly (Mid-Market). Pflicht für Brands die AI-Search-relevant sein wollen",
        "**Content-Format für AI-Search**: Klare Frage-Antwort-Struktur, Definition-Boxen, Comparison-Tables, Stat-Citations mit Quellen. AI bevorzugt strukturierten Content für Snippet-Erwähnung",
        "**FAQ-Schema überall**: nicht nur auf FAQ-Seite, auf Produkt-Pages + Kategorie-Pages + Blog-Posts. Direktes Snippet-in-Suche-Display + AI-Search-Bevorzugung",
        "**Programmatic SEO**: Template-basierte Page-Generierung für Long-Tail-Keywords (z.B. 'Yogamatte für [Anwendung]' × 50 Anwendungen = 50 SEO-Pages). Tools: Webflow CMS + Whalesync, oder Custom-Setup",
        "**Programmatic-Sweet-Spot**: 100-1.000+ ähnliche Keyword-Variationen mit ähnlicher Search-Intent. Standorte, Anwendungen, Größen, Eigenschaften als Variations",
        "**Site-Search-Optimization** (interne Suche): Algolia (Premium), Klevu (E-Commerce-spezialisiert), Searchanise (Shopify). Schlechte interne Suche = 30-50 % verlorene Sales",
        "**YouTube-SEO**: eigener Brand-Channel mit Search-optimierten Videos. Tools: TubeBuddy, VidIQ. Title + Description + Tags + Thumbnail + Chapters für SEO + Watch-Time",
        "**Pinterest-SEO**: Pinterest ist Search-Engine (nicht Social-Media). Pinterest Trends + Keyword-optimierte Pin-Beschreibungen + Idea-Pins für Discovery",
        "**Voice-Search-Optimization**: Long-Tail-Keywords in natürlicher Sprache ('wie wasche ich seide' statt 'seide waschen'). Featured-Snippets sind Voice-Search-Antworten",
        "**Content-Optimization-Tools**: Surfer SEO (NLP-basierter Content-Score, 60-200 $/Mon), Clearscope (Premium-Editorial, 170+ $/Mon), Frase (AI-Briefs, 45 $/Mon)",
        "**Helpful-Content-Update**: Google's 'Helpful Content System' priorisiert echten User-Value über AI-Mass-Content. Faktoren: Author-Expertise, Original-Forschung, Erfahrungs-basierte Insights",
        "**SEO-Traffic-CRO**: SEO-Visitor sind 'kalt' (Awareness/Research-Phase). Andere CRO-Strategie als Paid: Trust-Signals, Vergleiche, Educational-Content vor Sales-CTA"
      ],
      "externalLinks": [
        {
          "label": "Google Search Central E-E-A-T",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        },
        {
          "label": "Profound (GEO + AI-Search-Tracking)",
          "url": "https://www.tryprofound.com"
        },
        {
          "label": "Otterly (LLM-Visibility-Tracking)",
          "url": "https://otterly.ai"
        },
        {
          "label": "Whalesync (CMS-zu-Webflow für Programmatic)",
          "url": "https://whalesync.com"
        },
        {
          "label": "Webflow CMS (Programmatic-Friendly)",
          "url": "https://webflow.com"
        },
        {
          "label": "Surfer SEO (NLP-Content-Optimization)",
          "url": "https://surferseo.com"
        },
        {
          "label": "Clearscope (Content-Score)",
          "url": "https://www.clearscope.io"
        },
        {
          "label": "Algolia (Site-Search-Optimization)",
          "url": "https://www.algolia.com"
        },
        {
          "label": "Klevu (E-Commerce-Search)",
          "url": "https://www.klevu.com"
        },
        {
          "label": "Searchanise (Shopify-Search)",
          "url": "https://searchanise.com"
        },
        {
          "label": "Pinterest Trends (Pinterest-SEO)",
          "url": "https://trends.pinterest.com"
        },
        {
          "label": "TubeBuddy (YouTube-SEO)",
          "url": "https://www.tubebuddy.com"
        }
      ],
      "warning": "AI-Search disrupiert klassisches SEO 2025-26. Brand-Owner die nur auf klassische Google-Search optimieren verlieren in 12-24 Monaten 30-50 % Organic-Traffic. GEO + E-E-A-T + Brand-Building sind neue Foundation.",
      "extendedNotes": [
        "**AI-Search-Disruption-Realität 2026**: Google AI Overviews zeigen direkt Antworten ohne Click. Chatgpt-Search + Perplexity steigen rapide. Klassische SERP-CTR fällt 30-50 % bei Informational-Keywords. Lösung: Brand-Building + GEO + Money-Keyword-Fokus.",
        "**E-E-A-T-Hebel**: Google's Quality Rater Guidelines explizit erwähnen Author-Expertise + First-Hand-Experience. Brands ohne Author-Profiles verlieren Ranking gegen Brands die das richtig machen.",
        "**Programmatic-SEO-ROI**: 1.000 Long-Tail-Pages × 10 Visits/Mon × 1 % Conversion × 50 € AOV = 5.000 €/Mon zusätzlich. Setup einmalig 4-8 Wochen, danach skaliert ohne weitere Content-Kosten.",
        "**Site-Search-ROI**: Klevu/Algolia-Implementation steigert E-Commerce-Conversion 10-30 % bei 5 % der User die internal Search nutzen. Pflicht ab 100+ SKUs.",
        "**Content-Frequency vs. Quality 2026**: 1 hochwertiger 3.000-Wort-Pillar-Artikel mit Original-Research > 10 generic AI-Mass-Articles. Helpful-Content-Update bestraft Mass-AI-Content.",
        "**Featured-Snippets-Praxis**: gezielte Question-Format-Sub-Headings (H2/H3) + 40-50-Wort-Antwort direkt darunter = höhere Snippet-Wahrscheinlichkeit. AI-Search bevorzugt diese Format."
      ],
      "description": "SEO-Landschaft 2026: Google AI Overviews, ChatGPT-Search, Perplexity zerschneiden 30-50 % der klassischen Click-Through-Rates. GEO (Generative Engine Optimization) + E-E-A-T + Programmatic SEO sind neue Pflicht-Disziplinen."
    }
  },
  "b2b-saas-spezifika": {
    "pricing-strategie": {
      "checklist": [
        "Preismetrik wählen, die mit dem Nutzen wächst: pro Nutzer (Seats), nach Nutzung (Usage), pro Workspace/Standort oder gemischt",
        "Stufen definieren: Einstieg (Self-Service), Team/Pro, Enterprise (oft ohne Listenpreis, 'Kontakt aufnehmen')",
        "Jede Stufe mit einem klaren Grund zum Upgrade (Funktionen, Limits, Support, Sicherheit wie SSO)",
        "Jahresverträge mit Rabatt anbieten (verbreitet sind etwa 15-20 %); verbessert Cashflow und senkt Churn",
        "Testphase oder Freemium: Test (14-30 Tage) passt zu Vertrieb an Teams, Freemium zu breiter Nutzung von unten",
        "Preise für Geschäftskunden netto ausweisen und 'zzgl. USt' dazuschreiben",
        "Preisanpassungen für Bestandskunden nur mit Grundlage im Vertrag (Preisanpassungsklausel, Ankündigungsfrist)",
        "Preise regelmäßig prüfen: Abschlussquote, Rabatthäufigkeit im Vertrieb, Feedback aus Verlustgründen"
      ],
      "externalLinks": [
        {
          "label": "Stripe Atlas: SaaS-Preisgestaltung",
          "url": "https://stripe.com/de/guides/atlas/saas-pricing"
        },
        {
          "label": "ProfitWell Metrics (Paddle, kostenlose Abo-Kennzahlen)",
          "url": "https://www.paddle.com/profitwell-metrics"
        }
      ],
      "extendedNotes": [
        "Zu niedrige Startpreise sind schwer zu korrigieren, weil Bestandskunden sich daran gewöhnen. Lieber mit einem höheren Listenpreis und gezielten Rabatten starten.",
        "Enterprise ohne Listenpreis gibt euch Raum für Vertragsgröße, Laufzeit und Zusatzleistungen (Onboarding, SLA, AVV-Anpassungen).",
        "Bestandskunden bei Preiserhöhungen eine Zeit lang zum alten Preis weiterlaufen zu lassen (Grandfathering), senkt das Kündigungsrisiko."
      ]
    },
    "stripe-grundgeruest": {
      "checklist": [
        "Stripe-Konto anlegen und Unternehmen verifizieren (Handelsregisterauszug, Ausweis, Bankverbindung, USt-IdNr.)",
        "Je Stufe ein Produkt mit Monats- und Jahrespreis anlegen",
        "Testphase konfigurieren (mit oder ohne Zahlungsmittel bei Anmeldung)",
        "Webhook-Endpunkt mit Signaturprüfung einrichten",
        "Abo-Events verarbeiten: customer.subscription.created, customer.subscription.updated, customer.subscription.deleted",
        "Rechnungs-Events verarbeiten: invoice.paid, invoice.payment_failed",
        "Kundenportal aktivieren: Planwechsel, Zahlungsmittel ändern, Kündigung",
        "Checkout: Stripe Checkout (gehostet) oder eigene Seite mit Stripe Elements",
        "SEPA-Lastschrift für Geschäftskunden anbieten; viele B2B-Kunden zahlen nicht gern per Kreditkarte",
        "Im Testmodus komplette Zyklen durchspielen (Anmeldung, Verlängerung, Zahlungsausfall, Kündigung) mit Testkarten wie 4242 4242 4242 4242",
        "Erst live schalten, wenn alle Webhooks zuverlässig verarbeitet werden"
      ],
      "externalLinks": [
        {
          "label": "Stripe Billing Preise",
          "url": "https://stripe.com/de/billing/pricing"
        },
        {
          "label": "Stripe-Doku: Webhooks für Abos",
          "url": "https://docs.stripe.com/billing/subscriptions/webhooks"
        },
        {
          "label": "Stripe-Doku: Kundenportal",
          "url": "https://docs.stripe.com/customer-management"
        },
        {
          "label": "Stripe (Anbieterprofil)",
          "url": "/anbieter/stripe"
        },
        {
          "label": "Paddle (Anbieterprofil, Merchant of Record)",
          "url": "/anbieter/paddle"
        },
        {
          "label": "GoCardless (Lastschrift, Anbieterprofil)",
          "url": "/anbieter/gocardless"
        },
        {
          "label": "Chargebee",
          "url": "https://www.chargebee.com"
        }
      ],
      "extendedNotes": [
        "**Kosten Stripe (Stand 12/2026)**: Billing 0,7 % des Billing-Volumens im Pay-as-you-go, dazu die normalen Zahlungsgebühren (EWR-Standardkarten 1,5 % + 0,25 € laut Anbieterprofil).",
        "**Stripe oder Merchant of Record**: Bei Stripe seid ihr selbst Verkäufer und verantwortet Umsatzsteuer und Rechnungen. Paddle tritt als Merchant of Record auf, verkauft also im eigenen Namen und kümmert sich um Steuern weltweit, für 5 % + 0,50 $ je Transaktion (Stand 12/2026). Bei hohem Auslandsanteil an Privatkunden kann das einfacher sein; bei reinen B2B-Kunden in der EU reicht meist Stripe.",
        "**Chargebee** ergänzt Stripe um komplexere Angebote, Rabatte und Abrechnungslogik. Für den Start reicht Stripe Billing in der Regel."
      ]
    },
    "stripe-rechnungserstellung": {
      "checklist": [
        "Rechnungsvorlage mit allen Pflichtangaben nach § 14 Abs. 4 UStG (Name/Anschrift, Steuernummer oder USt-IdNr., fortlaufende Nummer, Datum, Leistung und Zeitraum, Netto, Steuersatz, Steuerbetrag)",
        "EU-Geschäftskunden: USt-IdNr. des Kunden abfragen und prüfen; Rechnung ohne deutsche USt mit Hinweis auf die Steuerschuldnerschaft des Leistungsempfängers (Reverse Charge)",
        "Zusammenfassende Meldung für EU-B2B-Umsätze nicht vergessen",
        "Privatkunden in anderen EU-Ländern: Ab 10.000 € solcher Umsätze im Jahr gilt die Umsatzsteuer des Kundenlandes; abgerechnet wird über das OSS-Verfahren (§ 3a Abs. 5 UStG). Für reine B2B-SaaS spielt OSS kaum eine Rolle",
        "Stripe Tax aktivieren, wenn ihr an Privatkunden oder in Länder außerhalb der EU verkauft; es zeigt, wo eine Registrierung nötig wird",
        "E-Rechnung: Rechnungen an deutsche Unternehmen müssen ab 2027 grundsätzlich als E-Rechnung (XRechnung oder ZUGFeRD) raus; bei höchstens 800.000 € Vorjahresumsatz ist Papier oder PDF bis Ende 2027 erlaubt (§ 27 Abs. 38 UStG). Ein normales PDF ist keine E-Rechnung.",
        "Prüfen, ob euer Rechnungsweg strukturierte E-Rechnungen erzeugt; sonst Rechnungen über ein Buchhaltungs- oder Rechnungstool ausstellen",
        "Mahnlauf (Dunning) einstellen: Erinnerungen bei fehlgeschlagener Zahlung, automatische Wiederholungsversuche (Smart Retries), Kündigung oder manuelle Prüfung nach einer festen Frist",
        "Rechnungen 8 Jahre aufbewahren (§ 14b UStG)",
        "Stripe-Daten an die Buchhaltung anbinden (Lexware Office, sevDesk, DATEV über Schnittstellen oder Steuerkanzlei)"
      ],
      "externalLinks": [
        {
          "label": "Stripe Tax Preise",
          "url": "https://stripe.com/de/tax/pricing"
        },
        {
          "label": "Stripe-Doku: Rechnungen",
          "url": "https://docs.stripe.com/invoicing"
        },
        {
          "label": "Stripe-Doku: Smart Retries",
          "url": "https://docs.stripe.com/billing/revenue-recovery/smart-retries"
        },
        {
          "label": "§ 14 UStG",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__14.html"
        },
        {
          "label": "→ Ratgeber E-Rechnung B2B",
          "url": "/ratgeber/e-rechnung-pflicht-b2b-2026"
        },
        {
          "label": "→ Guide OSS-Anmeldung",
          "url": "/guides/oss-anmeldung"
        },
        {
          "label": "easybill (Anbieterprofil)",
          "url": "/anbieter/easybill"
        }
      ],
      "warning": "Die OSS-Schwelle von 10.000 € betrifft nur Privatkunden in anderen EU-Ländern. Die häufigeren Fehler bei B2B-SaaS sind fehlende oder ungeprüfte USt-IdNr. bei Reverse-Charge-Rechnungen und ab 2027 PDF-Rechnungen an deutsche Firmen, die eine E-Rechnung erwarten.",
      "extendedNotes": [
        "**Stripe Tax (Stand 12/2026)**: 0,5 % je Transaktion bei Nutzung mit Billing, Checkout oder Invoicing; über die API 0,45 € je Transaktion. Lohnt sich vor allem, wenn ihr an Privatkunden in mehreren Ländern verkauft.",
        "**Mahnlauf**: Viele Zahlungsausfälle sind abgelaufene Karten. Erinnerungsmails mit Link zum Kundenportal und automatische Wiederholungsversuche holen einen Teil davon zurück.",
        "**Buchhaltung**: Gebühren, Auszahlungen und Rechnungen getrennt buchen. Fragt eure Steuerkanzlei, welcher Export ihr am meisten Arbeit spart."
      ]
    },
    "mrr-metrics": {
      "checklist": [
        "MRR aufteilen: Neu, Expansion (Upgrades, Zusatzmodule), Churn (Kündigungen), Contraction (Downgrades)",
        "Net Revenue Retention (NRR) = (Start-MRR + Expansion − Churn − Contraction) ÷ Start-MRR",
        "Gross Revenue Retention (GRR): wie NRR, aber ohne Expansion",
        "CAC (Kosten pro Neukunde) = Vertriebs- und Marketingkosten ÷ Neukunden",
        "CAC-Payback = CAC ÷ (monatlicher Umsatz pro Kunde × Bruttomarge)",
        "LTV = monatlicher Umsatz pro Kunde × Bruttomarge ÷ monatliche Churn-Rate",
        "LTV/CAC als Verhältnis verfolgen (oft genannte Orientierung: über 3)",
        "Kohorten: Kunden nach Startmonat gruppieren und Bindung über 12 Monate verfolgen",
        "Logo-Churn (Anzahl Kunden) und Umsatz-Churn getrennt betrachten"
      ],
      "externalLinks": [
        {
          "label": "ChartMogul (Preise)",
          "url": "https://chartmogul.com/pricing/"
        },
        {
          "label": "Baremetrics",
          "url": "https://baremetrics.com"
        },
        {
          "label": "ProfitWell Metrics (Paddle)",
          "url": "https://www.paddle.com/profitwell-metrics"
        }
      ],
      "extendedNotes": [
        "Werkzeuge (Stand 12/2026): ChartMogul kostenlos bis 120.000 $ ARR, danach ab 69 $/Monat; ProfitWell Metrics von Paddle kostenlos; eigene Auswertung aus Stripe-Daten in einer Tabelle oder einem BI-Tool kostet nur Zeit.",
        "ARR allein sagt wenig. NRR und Kohorten zeigen, ob Kunden bleiben und mehr kaufen."
      ],
      "description": "SaaS steuert man über wiederkehrenden Umsatz und Kundenbindung. Pflichtkennzahlen: MRR nach Komponenten, Net Revenue Retention, CAC-Payback und LTV/CAC, dazu Kohorten."
    },
    "customer-success": {
      "checklist": [
        "Onboarding-Plan pro Kunde mit klaren Zielen für 30/60/90 Tage",
        "Aktivierung definieren: Was muss ein Kunde getan haben, damit er den Wert erlebt?",
        "Time-to-Value messen: Tage bis zur Aktivierung",
        "Health Score aus Nutzung (Logins, Kernfunktionen), Stimmung (Support, Umfragen) und Vertrag (Verlängerungsdatum)",
        "Reaktion je Health Score: rot persönlicher Kontakt, gelb automatische Hilfe, grün Gespräch über Ausbau",
        "Quartalsgespräche (QBR) mit größeren Kunden: erreichter Nutzen, Roadmap, nächste Ziele",
        "Verlängerungen 90 Tage vorher vorbereiten",
        "Kündigungsgründe erfassen und auswerten",
        "Zufriedenheit regelmäßig abfragen (z. B. NPS), Promotoren als Referenzkunden gewinnen"
      ],
      "externalLinks": [
        {
          "label": "Vitally",
          "url": "https://www.vitally.io"
        },
        {
          "label": "Gainsight",
          "url": "https://www.gainsight.com"
        },
        {
          "label": "ChurnZero",
          "url": "https://churnzero.com"
        },
        {
          "label": "Intercom (Anbieterprofil)",
          "url": "/anbieter/intercom"
        }
      ],
      "extendedNotes": [
        "Am Anfang reicht eine Tabelle oder Notion-Datenbank mit Stripe- und Nutzungsdaten. Customer-Success-Software (Vitally, Gainsight, ChurnZero) lohnt sich, wenn ein Team viele Konten betreut; Preise beim Anbieter.",
        "Rechenbeispiel (Annahmen): Bei 1 Mio. € ARR und einer Senkung der jährlichen Churn-Rate von 8 % auf 5 % bleiben 30.000 € ARR im Jahr zusätzlich. Stellt das den Kosten einer Customer-Success-Stelle gegenüber."
      ],
      "description": "Customer Success ist nicht Support: Es geht darum, dass Kunden den Nutzen erreichen und bleiben. Onboarding, Health Score und regelmäßige Gespräche sind die Grundausstattung."
    },
    "enterprise-sales": {
      "checklist": [
        "MEDDIC je Deal: Metrics (messbarer Nutzen), Economic Buyer (wer gibt Budget frei), Decision Criteria, Decision Process, Identify Pain, Champion (interne Fürsprecherin)",
        "Pipeline-Stufen definieren: Lead → qualifiziert → Discovery → Demo → Angebot → Verhandlung → gewonnen/verloren",
        "Discovery-Gespräch ohne Demo: Problem, Abläufe, Beteiligte verstehen",
        "Demo auf den Anwendungsfall des Kunden zuschneiden",
        "Pilot oder Proof of Concept mit vorher vereinbarten Erfolgskriterien und Ende",
        "Angebot: Zusammenfassung, Anwendungsfälle, Nutzenrechnung, Preis, Einführungsplan",
        "Einkauf und IT einplanen: Sicherheitsfragebogen, Rechtsprüfung, Lieferantenanlage",
        "Vertragswerk: Rahmenvertrag (MSA) plus Bestellschein je Laufzeit oder Erweiterung",
        "Datenschutz: Vertrag zur Auftragsverarbeitung (AVV, Art. 28 DSGVO), Liste der Unterauftragsverarbeiter, technische und organisatorische Maßnahmen (TOM), Angaben zu Datenübermittlungen außerhalb der EU",
        "Sicherheitsnachweise: z. B. ISO 27001 oder SOC 2; ohne Zertifikat zumindest Sicherheitskonzept und Penetrationstest",
        "Rabatte nur gegen Gegenleistung (längere Laufzeit, Vorauszahlung, Referenzrecht)"
      ],
      "externalLinks": [
        {
          "label": "Art. 28 DSGVO (Auftragsverarbeitung)",
          "url": "https://dsgvo-gesetz.de/art-28-dsgvo/"
        },
        {
          "label": "HubSpot CRM (Anbieterprofil)",
          "url": "/anbieter/hubspot-crm"
        },
        {
          "label": "Pipedrive (Anbieterprofil)",
          "url": "/anbieter/pipedrive"
        },
        {
          "label": "Attio (Anbieterprofil)",
          "url": "/anbieter/attio"
        },
        {
          "label": "Salesforce Starter (Anbieterprofil)",
          "url": "/anbieter/salesforce-starter"
        },
        {
          "label": "Apollo.io (Anbieterprofil)",
          "url": "/anbieter/apollo-io"
        },
        {
          "label": "Vanta (Compliance-Automatisierung, Anbieterprofil)",
          "url": "/anbieter/vanta"
        },
        {
          "label": "Outreach",
          "url": "https://www.outreach.ai"
        }
      ],
      "extendedNotes": [
        "CRM-Preise (Stand 12/2026, laut Anbieterseiten): HubSpot Starter ab 7 $/Lizenz/Monat, Pipedrive Lite 14 €/Nutzer/Monat, Salesforce Starter Suite 25 €/Nutzer/Monat, Attio kostenlos bis 3 Plätze. Apollo.io für Kontaktdaten und Sequenzen ab 49 $/Monat.",
        "Enterprise-Abschlüsse dauern oft Monate, weil Einkauf, IT-Sicherheit und Datenschutz eigene Prüfungen haben. Startet diese Prüfungen parallel zur fachlichen Evaluation, nicht danach.",
        "Bereitet ein Paket vor, das ihr jedem großen Kunden schickt: AVV, TOM, Unterauftragsverarbeiter, Sicherheitskonzept, Muster-Rahmenvertrag. Das spart in jedem Deal Wochen."
      ],
      "description": "Große Deals brauchen eine Vertriebsmethode und vorbereitete Unterlagen. MEDDIC zeigt, ob ein Deal echt ist; AVV, Sicherheitsnachweise und ein Rahmenvertrag bringen ihn durch Einkauf und Rechtsabteilung."
    },
    "expansion-revenue": {
      "checklist": [
        "Upgrade-Anlässe erkennen: Limits erreicht (Nutzer, API-Aufrufe, Speicher), Anfragen nach Funktionen, Wachstum beim Kunden",
        "Zusatzmodule anbieten (z. B. erweiterte Auswertungen, KI-Funktionen, Integrationen)",
        "Preisanpassungen bei Verlängerung nur nach Vertrag und mit rechtzeitiger Ankündigung",
        "Mehrjahresverträge mit Rabatt gegen Planbarkeit und Vorauszahlung",
        "Referenzrecht (Logo, Fallstudie) gegen kleinen Rabatt",
        "Mengenstaffeln ab bestimmten Nutzer- oder Volumenschwellen",
        "Je Konto Entwicklung von MRR, Nutzung und Health Score beobachten"
      ],
      "description": "Wachstum aus Bestandskunden ist meist günstiger als Neukundengewinnung. Upgrades, Zusatzmodule und Mehrjahresverträge gehören in den Customer-Success-Ablauf."
    },
    "retention-churn": {
      "checklist": [
        "Kündigungsgründe einheitlich erfassen: Preis, fehlender Nutzen, Wechsel zum Wettbewerb, Projekt beendet, falscher Kunde",
        "Bei rotem Health Score persönlich anrufen statt nur zu mailen",
        "Pausieren statt Kündigen als Option prüfen",
        "Rückgewinnung: nach einigen Monaten mit konkreten Verbesserungen melden",
        "90 Tage vor Verlängerung Nutzung und Stimmung prüfen",
        "Gründer-Kontakt für die wichtigsten Konten",
        "Kohorten auswerten: Welche Kundengruppen kündigen am häufigsten, und woran lag es im Onboarding?"
      ],
      "description": "Churn entsteht meist schleichend. Health Score, Rettungsmaßnahmen und ein fester Verlängerungsprozess machen ihn früh sichtbar."
    }
  },
  "patente-schutzrechte": {
    "schutzrecht-wahl": {
      "checklist": [
        "Was soll geschützt werden? Name/Logo → Marke, technische Lösung → Patent oder Gebrauchsmuster, Aussehen → Design",
        "Budget grob: Patent DE mit Anwalt meist mehrere Tausend Euro, Gebrauchsmuster und Design beim DPMA ab 30 € bzw. 60 € Amtsgebühr",
        "Zeit: Ein Patent wird geprüft und dauert Jahre; Gebrauchsmuster und Design werden ohne inhaltliche Prüfung eingetragen",
        "Nichts öffentlich zeigen, bevor angemeldet ist (Messe, Crowdfunding, Social Media, Pitch ohne Geheimhaltung)",
        "Erfindungen von Angestellten: Diensterfindungen müssen gemeldet werden; der Arbeitgeber kann sie in Anspruch nehmen (Arbeitnehmererfindungsgesetz)",
        "Kombination: Marke plus Design plus ggf. Gebrauchsmuster oder Patent ist für Produktfirmen üblich"
      ],
      "externalLinks": [
        {
          "label": "DPMA: Schutzrechte kurz erklärt",
          "url": "https://www.dpma.de"
        },
        {
          "label": "§ 6 ArbnErfG (Inanspruchnahme von Diensterfindungen)",
          "url": "https://www.gesetze-im-internet.de/arbnerfg/__6.html"
        },
        {
          "label": "→ Guide Marke anmelden",
          "url": "/guides/marke-anmelden"
        }
      ],
      "extendedNotes": [
        "**Patent**: technische Erfindung (Vorrichtung, Verfahren, Stoff). Voraussetzungen: neu, erfinderische Tätigkeit, gewerblich anwendbar. Schutz bis 20 Jahre, nur mit Jahresgebühren.",
        "**Gebrauchsmuster**: technische Erfindung ohne Verfahren, bis 10 Jahre. Wird ohne Prüfung auf Neuheit eingetragen, deshalb schnell und günstig, aber erst im Streit zeigt sich, ob es hält.",
        "**Design**: Aussehen eines Produkts (Form, Farben, Oberfläche), bis 25 Jahre in 5-Jahres-Schritten.",
        "**Software**: In Deutschland und beim EPA nur patentierbar, wenn sie ein technisches Problem technisch löst; Software als solche und reine Geschäftsmethoden nicht. Code ist ohnehin urheberrechtlich geschützt.",
        "**Arbeitnehmererfindungen**: Gibt der Arbeitgeber eine gemeldete Diensterfindung nicht binnen 4 Monaten in Textform frei, gilt sie als in Anspruch genommen (§ 6 Abs. 2 ArbnErfG). Dann schuldet er eine angemessene Vergütung. Regelt das im Arbeitsvertrag und haltet Meldungen fest."
      ]
    },
    "patent-recherche": {
      "checklist": [
        "Suchbegriffe sammeln: Funktion, Aufbau, Zweck, Synonyme, englische Begriffe",
        "DEPATISnet (DPMA) für deutsche und internationale Dokumente",
        "Espacenet (EPA) für weltweite Patentfamilien",
        "Google Patents und WIPO Patentscope zur Ergänzung",
        "Mit Klassen der Internationalen Patentklassifikation (IPC) eingrenzen",
        "Auch Fachartikel, Produktseiten und Crowdfunding-Kampagnen prüfen; alles Veröffentlichte zählt zum Stand der Technik",
        "Bei Treffern: Lösung abgrenzen, anpassen oder auf die Anmeldung verzichten",
        "Amtliche Recherche: DPMA recherchiert auf Antrag für 300 € (Patent, § 43 PatG) bzw. 250 € (Gebrauchsmuster, § 7 GebrMG)",
        "Kostenlose Erfindererstberatung durch Patentanwälte beim DPMA in München und Berlin nutzen, ähnlich bei Patentinformationszentren und IHKs"
      ],
      "externalLinks": [
        {
          "label": "DEPATISnet (DPMA, kostenlos)",
          "url": "https://depatisnet.dpma.de"
        },
        {
          "label": "Espacenet (EPA, kostenlos)",
          "url": "https://worldwide.espacenet.com"
        },
        {
          "label": "Google Patents",
          "url": "https://patents.google.com"
        },
        {
          "label": "WIPO Patentscope",
          "url": "https://patentscope.wipo.int"
        },
        {
          "label": "DPMA: Erfindererstberatung",
          "url": "https://www.dpma.de/service/kundenservice/erfindererstberatung"
        }
      ],
      "warning": "Ohne Recherche zahlt ihr womöglich Anwalt und Gebühren für eine Anmeldung, die am Stand der Technik scheitert. Und wer die Erfindung vor der Anmeldung veröffentlicht, zerstört die Neuheit: Beim Patent gibt es keine allgemeine Schonfrist, beim Gebrauchsmuster nur 6 Monate für eigene Veröffentlichungen (§ 3 Abs. 1 GebrMG)."
    },
    "patent-anmeldung": {
      "checklist": [
        "Beschreibung, Patentansprüche, Zeichnungen und Zusammenfassung erstellen (Ansprüche bestimmen den Schutzumfang)",
        "DPMA-Anmeldegebühr elektronisch 40 € bis 10 Ansprüche, je weiterer Anspruch 20 €; in Papierform das 1,5-Fache (60 €)",
        "Anmeldegebühr binnen 3 Monaten zahlen, sonst gilt die Anmeldung als zurückgenommen",
        "Rechercheantrag 300 € (optional, § 43 PatG); Prüfungsantrag 150 € nach Recherche, sonst 350 €",
        "Prüfungsantrag spätestens 7 Jahre nach Anmeldung stellen (§ 44 PatG)",
        "Nach 18 Monaten wird die Anmeldung offengelegt",
        "Priorität nutzen: Binnen 12 Monaten nach der deutschen Anmeldung beim EPA oder über PCT (WIPO) nachmelden",
        "Europa: Europäisches Patent beim EPA, danach Validierung je Land oder Einheitspatent für derzeit 18 teilnehmende EU-Staaten",
        "PCT: eine internationale Anmeldung, Eintritt in nationale Phasen meist nach 30 Monaten ab Priorität",
        "Jahresgebühren ab dem 3. Jahr: 70 € (3. und 4. Jahr), 100 € (5.), steigend bis 2.030 € im 20. Jahr; Jahre 3-5 zusammen gezahlt 210 €; bei Verspätung 50 € Zuschlag"
      ],
      "externalLinks": [
        {
          "label": "DPMA: Patentanmeldung",
          "url": "https://www.dpma.de/schuetzen/patente/patentanmeldung"
        },
        {
          "label": "DPMA: Gebühren für Patente",
          "url": "https://www.dpma.de/service/gebuehren/patente/index.html"
        },
        {
          "label": "DPMA-Kostenmerkblatt (PDF, Stand Juli 2026)",
          "url": "https://www.dpma.de/fileadmin/user_upload/Dokumente/Formulare/Deutsch/allgemein/a9510.pdf"
        },
        {
          "label": "EPA: Einheitspatent",
          "url": "https://www.epo.org/de/applying/european/unitary/unitary-patent"
        },
        {
          "label": "WIPO PCT",
          "url": "https://www.wipo.int/en/web/pct-system"
        }
      ],
      "extendedNotes": [
        "Strategie Priorität: Erst beim DPMA anmelden (günstig), dann binnen 12 Monaten entscheiden, ob EP oder PCT folgen. So gewinnt ihr ein Jahr, um den Markt zu testen, ohne die Priorität zu verlieren.",
        "Software in DE/EU: nur mit technischem Beitrag patentierbar (z. B. Datenkompression, Bildverarbeitung, Steuerung von Maschinen).",
        "USA: eigenes Verfahren beim USPTO mit eigenen Kosten und Regeln; mit einer US-Kanzlei planen.",
        "Die EP- und PCT-Gebühren stehen in den Gebührenverzeichnissen von EPA und WIPO; dazu kommen Anwalts- und Übersetzungskosten je Land."
      ]
    },
    "gebrauchsmuster": {
      "checklist": [
        "Voraussetzung: technische Erfindung, neu, erfinderischer Schritt, gewerblich anwendbar",
        "Keine Verfahren (z. B. Herstellungsverfahren) und keine biotechnologischen Erfindungen; dafür nur das Patent",
        "Anmeldung beim DPMA mit Beschreibung, Schutzansprüchen, Zeichnungen: 30 € elektronisch, 40 € in Papierform",
        "Eingetragen wird ohne Prüfung auf Neuheit und erfinderischen Schritt; Recherche auf Antrag 250 € (§ 7 GebrMG)",
        "Schonfrist: eigene Veröffentlichungen bis 6 Monate vor der Anmeldung schaden nicht (§ 3 Abs. 1 GebrMG)",
        "Schutz bis 10 Jahre; Aufrechterhaltung 210 € (Jahre 4-6), 350 € (7-8), 530 € (9-10)",
        "Abzweigung: Aus einer laufenden Patentanmeldung kann ein Gebrauchsmuster mit deren Anmeldetag abgezweigt werden, bis 2 Monate nach Erledigung der Patentanmeldung, höchstens bis zum 10. Jahr (§ 5 GebrMG)",
        "Ein Gebrauchsmuster gilt nur in Deutschland; einige andere Länder haben eigene Gebrauchsmuster, ein EU-weites gibt es nicht",
        "Dritte können die Löschung beantragen (Löschungsverfahren 300 €)"
      ],
      "externalLinks": [
        {
          "label": "DPMA: Gebrauchsmuster",
          "url": "https://www.dpma.de/schuetzen/gebrauchsmuster"
        },
        {
          "label": "§ 5 GebrMG (Abzweigung)",
          "url": "https://www.gesetze-im-internet.de/gebrmg/__5.html"
        }
      ],
      "extendedNotes": [
        "Strategie: Patent anmelden und bei Bedarf ein Gebrauchsmuster abzweigen. Das Gebrauchsmuster ist schnell eingetragen und durchsetzbar, während das Patent noch geprüft wird.",
        "Weil das DPMA nicht prüft, ob die Erfindung neu ist, kann ein Gebrauchsmuster im Streit gelöscht werden. Vor einer Abmahnung deshalb unbedingt recherchieren."
      ],
      "description": "Das Gebrauchsmuster ist das schnelle, günstige Schutzrecht für technische Erfindungen (ohne Verfahren), bis 10 Jahre, eingetragen ohne inhaltliche Prüfung."
    },
    "design-anmeldung": {
      "checklist": [
        "Wiedergaben vorbereiten: mehrere Ansichten je Design (vorne, seitlich, oben, perspektivisch), neutraler Hintergrund, nur das Erzeugnis",
        "Erzeugnis angeben (z. B. 'Trinkflasche') und Warenklasse nach Locarno-Klassifikation",
        "DPMA-Gebühr: 60 € elektronisch (70 € Papier) für ein Design; Sammelanmeldung 60 € für 2-10 Designs, je weiteres 6 €",
        "Neuheitsschonfrist: eigene Veröffentlichungen bis 12 Monate vor der Anmeldung schaden nicht (§ 6 DesignG)",
        "Aufschiebung der Bekanntmachung um 30 Monate möglich (§ 21 DesignG), Gebühr 30 €; danach Erstreckung auf die volle Schutzdauer (40 €)",
        "Schutzdauer bis 25 Jahre; Aufrechterhaltung je 5 Jahre: 90 € (Jahre 6-10), 120 € (11-15), 150 € (16-20), 180 € (21-25)",
        "EU-weit: eingetragenes EU-Design beim EUIPO; Gebühren in der aktuellen Gebührenübersicht des EUIPO",
        "International: Haager System der WIPO, eine Anmeldung für mehrere Länder"
      ],
      "externalLinks": [
        {
          "label": "DPMA: Designs",
          "url": "https://www.dpma.de/schuetzen/designs"
        },
        {
          "label": "§ 21 DesignG (Aufschiebung)",
          "url": "https://www.gesetze-im-internet.de/geschmmg_2004/__21.html"
        },
        {
          "label": "EUIPO: Designs",
          "url": "https://euipo.europa.eu/ohimportal/de/designs"
        },
        {
          "label": "WIPO: Haager System",
          "url": "https://www.wipo.int/en/web/hague-system/"
        }
      ],
      "extendedNotes": [
        "Für Produktmarken mit eigener Form (Flaschen, Verpackungen, Gadgets) ist das Design oft das wichtigste Schutzrecht gegen Nachahmer.",
        "Das DPMA prüft beim Design nur formal, nicht ob es neu ist. Im Streit muss sich das Design behaupten; eine kurze Recherche in DPMAregister und bei EUIPO vorher lohnt sich."
      ],
      "description": "Das eingetragene Design schützt das Aussehen eines Produkts: Form, Konturen, Farben, Oberflächen. Anmeldung beim DPMA ab 60 €, Schutz bis 25 Jahre."
    },
    "anwalt-vs-diy": {
      "checklist": [
        "Erst prüfen: WIPANO-Förderung des Bundes für KMU (50 % Zuschuss, Modul 1 bis 10.000 €, Modul 2 bis 6.000 €), nur wenn in den letzten 3 Jahren kein Patent oder Gebrauchsmuster angemeldet wurde; Anträge bis 31.10.2027",
        "Kostenlose Erfindererstberatung beim DPMA nutzen, bevor ihr eine Kanzlei beauftragt",
        "2-3 Patentanwaltskanzleien mit Erfahrung in eurem Technikfeld vergleichen (Software, Mechanik, Chemie)",
        "Angebot mit Festpreis für Anmeldung inklusive Ansprüche und Zeichnungen erfragen",
        "Klären, wer Fristen überwacht (Prüfungsantrag, Priorität, Jahresgebühren)"
      ],
      "externalLinks": [
        {
          "label": "Patentanwaltskammer (Patentanwaltssuche)",
          "url": "https://www.patentanwalt.de"
        },
        {
          "label": "WIPANO beim Projektträger Jülich",
          "url": "https://www.ptj.de/projektfoerderung/wipano-wissens-und-technologietransfer-durch-patente-und-normen"
        },
        {
          "label": "DPMA: Erfindererstberatung",
          "url": "https://www.dpma.de/service/kundenservice/erfindererstberatung"
        }
      ],
      "extendedNotes": [
        "Selbst machbar: Design (vor allem Bilder und Erzeugnisangabe), einfache Gebrauchsmuster, eigene Vorrecherche.",
        "Besser mit Patentanwalt: Patentansprüche, EP- und PCT-Anmeldungen, Streit um Verletzungen, internationale Strategie. Formulierungsfehler in den Ansprüchen lassen sich nach der Anmeldung kaum reparieren.",
        "Kosten: Eine deutsche Patentanmeldung mit Anwalt kostet je nach Komplexität meist mehrere Tausend Euro (Richtwert 3.000-10.000 €); europäische Anmeldungen ein Vielfaches.",
        "WIPANO: Förderfähig sind Leistungen externer Dienstleister, z. B. Recherche, Patentanwalt und Verwertungskonzept. Stellt den Antrag, bevor ihr Aufträge vergebt."
      ],
      "description": "Design und einfache Gebrauchsmuster lassen sich selbst anmelden. Bei Patenten entscheiden die Ansprüche über den Wert des Schutzes, dafür lohnt sich eine Patentanwältin; WIPANO übernimmt für KMU die Hälfte bestimmter Kosten."
    },
    "verteidigung-durchsetzung": {
      "checklist": [
        "Markt beobachten: Wettbewerbsprodukte, Marktplätze, neue Anmeldungen in DEPATISnet oder DPMAregister",
        "Verletzung prüfen lassen, bevor ihr reagiert; ein Gebrauchsmuster vorher recherchieren, weil die Gegenseite die Löschung beantragen kann",
        "Erster Schritt bei Patenten oft eine Berechtigungsanfrage (höflicher Hinweis auf euer Schutzrecht), bei klarer Verletzung eine Abmahnung durch die Anwältin",
        "Lizenz statt Streit: Gegenseite zahlt für die Nutzung",
        "Gerichtsverfahren als letztes Mittel; Kosten nach Streitwert, Patentverfahren sind teuer und dauern",
        "Zoll einschalten: Grenzbeschlagnahmeantrag für Patent, Gebrauchsmuster und Design, gebührenfrei, gilt zunächst 1 Jahr und lässt sich verlängern",
        "Auf Amazon und anderen Marktplätzen die Meldewege für Schutzrechtsverletzungen nutzen"
      ],
      "externalLinks": [
        {
          "label": "Zoll: Antrag auf Grenzbeschlagnahme (EU-Recht)",
          "url": "https://www.zoll.de/DE/Fachthemen/Verbote-Beschraenkungen/Gewerblicher-Rechtsschutz/Marken-und-Produktpiraterie/Antrag/Antrag-nach-Gemeinschaftsrecht/antrag-nach-gemeinschaftsrecht_node.html"
        },
        {
          "label": "DPMA-Register",
          "url": "https://register.dpma.de"
        }
      ],
      "warning": "Eine unberechtigte Abmahnung aus einem Schutzrecht, das einer Prüfung nicht standhält, kann euch selbst Schadensersatz kosten. Prüft vor jeder Abmahnung, ob euer Schutzrecht hält, besonders bei ungeprüften Gebrauchsmustern.",
      "description": "Ein Schutzrecht hilft nur, wenn ihr es durchsetzt. Beobachtet den Markt, reagiert gestuft (Hinweis, Abmahnung, Lizenz, Klage) und nutzt den Zoll gegen importierte Nachahmungen."
    }
  },
  "ma-sell-side": {
    "exit-readiness": {
      "checklist": [
        "Finanzen: testierte Jahresabschlüsse letzte 3 Jahre, saubere KPIs, klare Cohort-Daten",
        "Cap-Table sauber + dokumentiert (Carta/Ledgy mit allen Vesting-States)",
        "Cap-Table-Disputes? (alte Mitarbeiter-Anteile, ungenehmigte Verteilungen) → JETZT klären",
        "Verträge: alle Customer-Verträge schriftlich + Change-of-Control-Klauseln prüfen",
        "Mitarbeiter: alle Verträge sauber, Wettbewerbsverbot aktiv, ESOP klar dokumentiert",
        "IP: alle Founder-IP an Firma übertragen, keine offenen Patent-/Marken-Streitigkeiten",
        "Compliance: DSGVO-Konform, Steuer-Audits ohne Befund, GoBD-konforme Buchhaltung",
        "Tech-Debt: Code-Quality-Score, Security-Audits, dokumentierte Architektur",
        "Customer-Konzentration: Top-10-Customers < 30 % Revenue (höher = Risiko-Discount beim Verkauf)",
        "Founder-Dependency: Operations laufen ohne Founder? (sonst Earn-Out zwingend)",
        "Verbleibende Risiken dokumentieren + Mitigation-Plan vorbereiten"
      ],
      "warning": "Exit-Readiness-Audit dauert 3-9 Monate Vorbereitung. Käufer bemerken Schwächen via DD und nutzen sie für Preis-Reduktion 20-40 %."
    },
    "valuation": {
      "checklist": [
        "ARR + EBITDA + Wachstums-Rate der letzten 24 Monate sauber dokumentiert",
        "Multiple-Bandbreite ermitteln aus 5-10 Comparables",
        "DCF-Modell parallel (zumindest grob) für Plausibilität",
        "Realistische Pricing-Range definieren: Floor (no-deal), Ziel, Asking-Price",
        "Storyline für Bewertung: warum verdient Unternehmen Premium? (Wachstum, Marktposition, Tech-Moat, Team)"
      ],
      "externalLinks": [
        {
          "label": "PitchBook M&A Multiples",
          "url": "https://pitchbook.com"
        },
        {
          "label": "Crunchbase Acquisitions",
          "url": "https://www.crunchbase.com"
        }
      ],
      "extendedNotes": [
        "SaaS-Multiples 2026 (Revenue-Multiples): Pre-PMF 2-4x ARR · Mid-Market 4-7x ARR · Top-Tier mit NRR>120%, Wachstum>50%: 8-12x ARR · Enterprise-SaaS 10-20x ARR möglich",
        "E-Commerce/D2C Multiples: 1-3x Revenue ODER 4-8x EBITDA (deutlich niedriger als SaaS wegen geringerer Marge + Skalierbarkeit)",
        "Tech/Marketplace Multiples: 3-8x Revenue ODER 15-30x EBITDA",
        "DCF-Methode: für reife Firmen mit stabilem Cashflow. Pre-Profit-Startups eher Multiple-basiert.",
        "Comparables: 5-10 ähnliche Transaktionen letzte 24 Monate finden, best Predictor für Markt-Range.",
        "Asking-Price-Strategie: 20-30 % über Ziel-Preis ansetzen, Verhandlungsspielraum."
      ]
    },
    "berater-team": {
      "checklist": [
        "M&A-Berater: 3-5 Boutiquen oder Banken in ersten Gesprächen (Unverbindlich)",
        "Berater-Auswahl: Branchen-Erfahrung > Größe der Firma",
        "Engagement Letter: Mandatszeit 6-12 Monate, Success-Fee 3-7 % (Sliding-Scale bei höherer Bewertung)",
        "Anwalt: M&A-Spezialist (NICHT General-Anwalt). Erfahrung mit ähnlichen Deal-Größen",
        "Wirtschaftsprüfer für Vendor-DD: testiert + bekannt im Käufer-Pool (Big-4 erkannter, aber teuer)",
        "Tax-Berater: M&A-Spezialist für Transaction-Tax-Strukturierung (Asset-Deal vs. Share-Deal)",
        "Internal Team: CEO + CFO als Hauptansprechpartner, ggf. zusätzliche Consultants für Datenraum-Pflege"
      ],
      "externalLinks": [
        {
          "label": "BVK Bundesverband Kapitalbeteiligungsgesellschaften",
          "url": "https://www.bvkap.de"
        },
        {
          "label": "M&A-Berater Auswahl-Kriterien (PWC)",
          "url": "https://www.pwc.de"
        }
      ],
      "extendedNotes": [
        "Berater-Honorar-Modelle: Retainer (5-20k €/Mon) + Success-Fee, oder pure Success-Fee (höher 5-7 %).",
        "Lehman-Formula (alte Bewertung): 5-4-3-2-1 % über Tranchen, heute meist abgelöst durch flat 3-5 %.",
        "Top-Boutiquen-Schwellen: < 20M Deal → Mid-Market-Boutique, 20-100M → Major-Boutique, > 100M → Investment Bank."
      ]
    },
    "buyer-list": {
      "checklist": [
        "Strategic Buyers: Branchen-Player, Wettbewerber, Up-/Downstream-Partner",
        "Financial Buyers: Private-Equity-Firmen mit Branchen-Fokus + ähnlichen Portfolio-Companies",
        "Dual-Track: parallel beide Käufer-Typen ansprechen für besseren Wettbewerb",
        "Long-List (100-300): breit aus Datenbanken + Berater-Netzwerk",
        "Short-List (20-50): nach Strategic-Fit + Finanzkraft + Acquisition-Aktivität gefiltert",
        "Top-Targets (5-10): höchste Wahrscheinlichkeit + beste Pricing-Erwartung",
        "Outreach-Sequenz: Teaser (1-Pager, anonymisiert) → NDA → Information Memorandum (IM)",
        "NDA-Template strikt: 24 Monate Schutz, Nicht-Solicit, Recall-Klausel bei Deal-Abbruch",
        "IM (Information Memorandum, 30-50 Seiten): Company-Overview, Markt, Financials, Strategy, Investment-Highlights",
        "Erstes Round: 3-6 Wochen Zeitfenster für Initial-Indications-of-Interest (IOI)"
      ],
      "externalLinks": [
        {
          "label": "PitchBook",
          "url": "https://pitchbook.com"
        },
        {
          "label": "Mergermarket",
          "url": "https://www.mergermarket.com"
        },
        {
          "label": "Dealroom",
          "url": "https://dealroom.co"
        }
      ],
      "description": "100-300 potentielle Käufer identifizieren, in 3 Tiers priorisieren, Confidential-Teaser → NDA → Information Memorandum (IM)."
    },
    "due-diligence": {
      "checklist": [
        "Datenraum-Struktur (10 Hauptordner): Corporate, Financial, Tax, HR, IP, Customer-Contracts, Vendor-Contracts, Legal, Tech, Real-Estate",
        "Vendor-DD (eigene DD vor Käufer-DD): Wirtschaftsprüfer prüft Datenraum, fixt Schwächen vorab",
        "Q&A-Tracker: Käufer stellen Fragen, Antworten dokumentiert + zentral",
        "Site-Visits: Käufer besucht Office, Q&A mit Senior-Mitarbeitern",
        "Management-Präsentationen: Founder + CFO präsentieren Strategy + Financials",
        "Customer-Calls: Käufer spricht mit 5-10 Top-Customers (mit deiner Erlaubnis)",
        "Tech-DD: Code-Review, Architecture-Walkthrough, Security-Audit",
        "DD-Dauer: 4-8 Wochen typisch, kann auf 12+ Wochen ausgedehnt werden",
        "DD-Findings adressieren: bei größeren Issues evtl. Pricing-Reduktion erwartet"
      ],
      "externalLinks": [
        {
          "label": "Drooms (M&A-Standard)",
          "url": "https://www.drooms.com"
        },
        {
          "label": "Datasite",
          "url": "https://www.datasite.com"
        },
        {
          "label": "Intralinks (SS&C)",
          "url": "https://www.intralinks.com"
        }
      ],
      "warning": "Häufige Killer in DD: ungeklärte Cap-Table-Issues, fehlende IP-Übertragungen, Customer-Konzentration > 40 %, ungenehmigte Open-Source-Lizenzen, Steuer-Risiken.",
      "description": "Käufer prüft Finanzen, Legal, Tech, HR, Commercial. Datenraum vorbereitet von Tag 1 = schnellerer Prozess + besseres Pricing."
    },
    "term-sheet-loi": {
      "checklist": [
        "Pricing: Cash-at-Closing + Earn-Out + Stock (bei Strategic-Buyer Aktien)",
        "Earn-Out-Strukturen: Performance-basiert (ARR, EBITDA, Customer-Retention) über 1-3 Jahre",
        "Asset-Deal vs. Share-Deal: Steuerlich + rechtlich unterschiedlich (Founder-Sicht meist Share-Deal besser)",
        "Working-Capital-Adjustment: Pricing wird angepasst basierend auf Net-Working-Capital zum Closing",
        "Reps & Warranties: Founder-Garantien für Korrektheit aller Aussagen + Datenraum-Inhalte",
        "Indemnities + Caps: Haftungs-Begrenzung (typisch 10-23 % vom Kaufpreis, 12-24 Monate)",
        "W&I Insurance: Versicherung deckt Reps&Warranties-Risiken (Käufer trägt typisch Kosten 1-2 % vom Deal)",
        "Lock-Up: Founder bleiben 1-3 Jahre nach Closing (oft via Earn-Out gekoppelt)",
        "Non-Compete: 2-4 Jahre Wettbewerbsverbot (mit Karenzentschädigung bei DE)",
        "Exclusivity: 30-90 Tage No-Shop-Period während Final-Verhandlung"
      ],
      "extendedNotes": [
        "Earn-Out-Ratio: 60-80 % Cash + 20-40 % Earn-Out ist Standard. Founder-Risiko liegt im Earn-Out, KPI-Definition genau aushandeln.",
        "Roll-Over-Equity: bei Private-Equity oft 20-40 % Anteile am NewCo bleiben (Re-Investment), Upside bei zweitem Exit."
      ],
      "description": "Nach DD: Käufer macht Binding-Offer via LOI/Term-Sheet. Definiert Pricing, Struktur (Asset/Share), Closing-Bedingungen, Earn-Out, Reps & Warranties."
    },
    "spa-closing": {
      "checklist": [
        "SPA-Drafting (Käufer-Anwalt) + Mark-Up (Verkäufer-Anwalt) iterativ",
        "Conditions Precedent (CP): Cartel-Clearance, Customer-Consents bei Change-of-Control, Audit-Confirmation",
        "Cartel-Clearance: bei Deal > 50M € EU-Schwelle → EU-Kommission, sonst nationale Behörden (BKartA in DE)",
        "Customer-Change-of-Control-Klauseln: Top-Customers müssen evtl. zustimmen vor Closing",
        "Mitarbeiter-Information: Betriebsrat anhören Pflicht (DE), 1-3 Wochen vor Closing",
        "Notar-Termin: Anteils-Übertragung + Kaufpreis-Zahlung gleichzeitig (Zug-um-Zug)",
        "Escrow-Account: 10-23 % Kaufpreis für Indemnification-Claims (12-24 Monate)",
        "Closing-Memorandum: alle CP-Erfüllungen dokumentiert",
        "Day-1-Communication: Mitarbeiter, Customers, Suppliers informiert",
        "Founder-Onboarding ins Käufer-Unternehmen (typisch 90-Tage-Integrations-Plan)"
      ],
      "warning": "Closing-Risiken: Conditions Precedent nicht erfüllt (Customer verweigert Consent), Cartel-Block, Käufer-Financing fällt durch, Marktveränderung führt zu MAC-Klausel-Auslösung.",
      "description": "Sale-and-Purchase-Agreement (SPA) ist final-Vertrag. 100+ Seiten Detail-Verhandlung über 4-12 Wochen. Closing nach Bedingungen erfüllt + Cartel-Clearance."
    },
    "post-closing": {
      "checklist": [
        "Earn-Out-Tracking: monatliche KPI-Reviews mit Käufer (objektiv messbar)",
        "Integration-Plan: 100-Tage-Plan mit Käufer-Operations-Team",
        "Customer-Retention sicherstellen: Founder bleibt Ansprechpartner für Top-Konten",
        "Mitarbeiter-Retention: Bonus-Programme + Founder-Sponsorship für Key-Hires",
        "Tax-Optimierung: Kaufpreis ggf. via Holding-GmbH (95 % steuerbegünstigt §8b KStG)",
        "Vermögensplanung: bei großem Exit-Erlös Family-Office / Asset-Manager engagieren",
        "Lock-Up-Phase: typisch 1-3 Jahre, danach Optionen für nächstes Vorhaben",
        "Reputation-Pflege: positive Public-Communication mit Käufer abgestimmt"
      ],
      "extendedNotes": [
        "Earn-Out-Erfüllungs-Quote 2024-26: nur 50-60 % der Earn-Out-Targets werden voll erreicht. KPI-Definition hat zentrale Bedeutung.",
        "Steuer-Optimierung Exit-Erlös DE: Verkauf via Holding-GmbH spart ~25 %-Punkt vs. direkter Privat-Verkauf (Halbeinkünfteverfahren / Schachtelprivileg)."
      ],
      "description": "Nach Closing folgen Integration + Earn-Out-Periode + ggf. Founder-Transition. Cardinal Sin: nach Closing 'abzuschalten', Earn-Out hängt davon ab."
    }
  },
  "crowdfunding-token": {
    "modell-wahl": {
      "checklist": [
        "Funding-Bedarf definieren (Round-Size)",
        "Story-Stärke bewerten: Hat dein Produkt Crowd-Appeal?",
        "Käufer-/Investoren-Profile: Privat-Investoren (Equity-CF) vs. Early-Adopters (Kickstarter) vs. Crypto-Native",
        "Plattform-Fees vergleichen (5-12 % je Modell)",
        "Compliance-Aufwand prüfen (Token = höchster Aufwand)"
      ],
      "externalLinks": [
        {
          "label": "Companisto",
          "url": "https://www.companisto.com"
        },
        {
          "label": "Seedmatch",
          "url": "https://www.seedmatch.de"
        },
        {
          "label": "Kickstarter",
          "url": "https://www.kickstarter.com"
        },
        {
          "label": "Indiegogo",
          "url": "https://www.indiegogo.com"
        },
        {
          "label": "BaFin MiCAR-Info",
          "url": "https://www.bafin.de"
        }
      ],
      "extendedNotes": [
        "**Equity-Crowdfunding** (Companisto, Seedmatch): Investoren bekommen Anteile (typisch via Genussrechte oder partiarisches Darlehen). Sweet-Spot 250k-3M Round-Size. Zielgruppe: D2C-Brands, Tech-Startups mit Story.",
        "**Reward-Crowdfunding** (Kickstarter, Indiegogo): Backer 'kaufen' Produkt vor Launch. KEIN Anteils-Transfer. Sweet-Spot Hardware/Innovation-Products. Pre-Order = validierte Marktforschung + Working-Capital.",
        "**Token-Launch / Security Token Offering (STO)**: Crypto-Tokens als Anteils-Form. Seit MiCAR (1.1.2024) lizenz-Pflicht in EU. Komplex + teuer, aber globale Reichweite.",
        "**Initial Coin Offering (ICO)** ohne MiCAR-Compliance: in EU rechtlich riskant ab 2024, meiden außer mit Vollzeit-Compliance-Setup.",
        "**Best-Fit Decision**: Brand mit Story → Equity-CF · Hardware mit Pre-Order-Potential → Kickstarter · Crypto/Web3-Native → Token (mit Vollzeit-Compliance)."
      ]
    },
    "equity-cf-setup": {
      "checklist": [
        "Plattform-Auswahl: Companisto (B2C-Brand-Fokus), Seedmatch (Tech-Startup-Fokus)",
        "Plattform-Pitch: 30-min-Call mit Plattform-Team, Bewertungs-Range klären",
        "Voraussetzung: GmbH/UG (kein Einzelunternehmen), saubere Buchhaltung, Cap-Table",
        "Vermögensanlagen-Informationsblatt (VIB) für Investoren, Pflicht-Doku",
        "Vermögensanlagen-Verkaufsprospekt ab > 8M € Volumen oder > 200k pro Investor",
        "Marketing-Material: Pitch-Video, Bilder, Investoren-Pitch-Deck",
        "Mindest-Funding-Schwelle (typisch 100-500k €): wenn nicht erreicht → Geld zurück",
        "Maximum-Funding-Schwelle definieren (typisch 2-3M €)",
        "Investor-Limits: max 1.000 € pro Privat-Investor (ab 1k € Selbstauskunft, > 10k € Reichen-Status)",
        "Kampagnen-Dauer 30-90 Tage typisch",
        "Post-Funding-Reporting: jährliche Investor-Updates Pflicht"
      ],
      "externalLinks": [
        {
          "label": "Companisto Founder-Info",
          "url": "https://www.companisto.com/founder"
        },
        {
          "label": "Seedmatch Gründer-Info",
          "url": "https://www.seedmatch.de/startup"
        },
        {
          "label": "BaFin Crowdinvesting-Hinweise",
          "url": "https://www.bafin.de"
        }
      ],
      "extendedNotes": [
        "Companisto Pricing 2026: 10 % Funding-Fee + 4 % auf Folge-Runden (Carry). Ähnlich bei Seedmatch.",
        "Equity-CF-Realität DACH: Top-Kampagnen sammeln 1-3M €. Average ist 300-700k €. Erfolgsquote ~70 % (von angenommenen Kampagnen).",
        "VC-Compatibility: Equity-CF macht spätere VC-Runde schwerer (zu viele Kleininvestoren im Cap-Table). Strategie: Pooling-Vehicle (zweckgebundene GmbH bündelt Crowd-Investoren)."
      ]
    },
    "reward-cf-kickstarter": {
      "checklist": [
        "Plattform-Wahl: Kickstarter (höchste Reach, USA-zentriert), Indiegogo (flexibler, weniger Reichweite), Startnext (DACH-spezifisch)",
        "Pre-Launch-Phase 4-12 Wochen: Email-Liste aufbauen (Ziel 5.000-50.000 Subscribers via Pre-Launch-Page)",
        "Pre-Launch-Tools: Backerkit Launch, ProjectsForce, KickoffLabs",
        "Marketing-Pre-Launch: Meta + TikTok + Google Ads für Pre-Launch-Email-Sign-Ups (CPL 1-5 €)",
        "Hauptkampagne 30-60 Tage: Funding-Goal + Reward-Tiers + Stretch-Goals",
        "Reward-Tiers: 5-10 Stufen, Early-Bird-Discount für erste 24-48h",
        "Pitch-Video 2-3 min (Conversion-Treiber, 80 % der Backer schauen)",
        "Update-Cadence während Kampagne: 2-3 Updates/Woche, transparente Kommunikation",
        "Post-Campaign Backerkit für Survey + Add-On-Verkäufe (oft +20-40 % Revenue)",
        "Fulfillment-Plan: Lieferung 6-18 Monate nach Kampagne realistisch (kommunizieren!)"
      ],
      "externalLinks": [
        {
          "label": "Kickstarter (Hardware/Tech-Standard)",
          "url": "https://www.kickstarter.com"
        },
        {
          "label": "Indiegogo (flexibler)",
          "url": "https://www.indiegogo.com"
        },
        {
          "label": "Startnext (DACH-Plattform)",
          "url": "https://www.startnext.com"
        },
        {
          "label": "Backerkit (Pre-Launch + Post-Campaign)",
          "url": "https://www.backerkit.com"
        }
      ],
      "extendedNotes": [
        "Kickstarter-Realität: Top 1 % der Kampagnen sammelt > 100k. Average erfolgreiche Kampagne 50-150k. 60 % aller Kampagnen erreichen NICHT ihr Goal.",
        "Marketing-Faustregel: 30-50 % vom Funding-Goal als Pre-Launch + Campaign-Marketing-Budget. Ohne Marketing-Push KEINE Skalierung.",
        "Steuer-Behandlung: Pre-Order = Anzahlung auf Lieferung → USt-pflichtig bei Vereinnahmung (Soll-Versteuerung). Bei Kleinunternehmer-Status irrelevant."
      ]
    },
    "token-launch": {
      "checklist": [
        "Token-Klassifikation: Asset-Referenced Token (ART), E-Money Token (EMT), Crypto-Asset (Utility), unterschiedliche MiCAR-Anforderungen",
        "Utility-Token (Plattform-Zugang): einfachste Klasse, weniger Compliance",
        "ART/EMT (Stablecoins, Tokenized Assets): Vollständige Banking-Lizenz nötig, sehr komplex",
        "MiCAR White-Paper: 30-100 Seiten, Pflicht-Inhalt definiert (Risk-Disclosure, Tech, Use-of-Funds, etc.)",
        "BaFin-Notification: White-Paper 20 Werktage vor Launch einreichen",
        "Smart-Contract-Audit: ConsenSys, Trail of Bits, OpenZeppelin (50-150k €)",
        "Legal-Opinion: Anwalts-Bestätigung dass Token rechtskonform ist",
        "KYC/AML-Verfahren: Pflicht für Käufer-Onboarding (Sumsub, Onfido als Tools)",
        "Custody-Lösung: Wallet-Provider mit BaFin-Lizenz (nur 5-10 in EU)",
        "Marketing in EU: nur an verifizierte Investoren, transparente Risiko-Offenlegung",
        "Post-Launch-Reporting: jährliche Compliance-Reports an BaFin"
      ],
      "externalLinks": [
        {
          "label": "MiCAR Volltext (EU 2023/1114)",
          "url": "https://eur-lex.europa.eu"
        },
        {
          "label": "BaFin Krypto-Aufsicht",
          "url": "https://www.bafin.de"
        },
        {
          "label": "ConsenSys Diligence (Smart-Contract-Audit)",
          "url": "https://consensys.io/diligence"
        },
        {
          "label": "Trail of Bits (Audit)",
          "url": "https://www.trailofbits.com"
        }
      ],
      "warning": "MiCAR-Verstoß: Bußgelder bis 5 Mio € oder 5 % Jahresumsatz. Token wird in EU verbannt. NICHT ohne Vollzeit-Compliance-Setup launchen.",
      "extendedNotes": [
        "Realistische MiCAR-Setup-Kosten: 200-500k € total für Compliance + Audit + Anwalt + Plattform-Setup. Sweet-Spot nur ab Funding > 5M €.",
        "Alternative: Launch in nicht-EU-Jurisdiktion (Schweiz, Singapur, Cayman Islands) und Sales-Restriction in EU. Legal aber begrenzt Reichweite.",
        "Sub-Modelle: Security Token Offering (STO, Anteile-Token) vs. Utility Token (Plattform-Zugriff), Compliance-Tiefe variiert deutlich."
      ],
      "description": "Markets in Crypto-Assets Regulation (MiCAR) seit 1.1.2024 in EU verbindlich. Token-Launch ohne MiCAR-Lizenz = illegal in EU. Komplex aber globale Reichweite."
    },
    "compliance-fundraising": {
      "checklist": [
        "VermAnlG-Schwelle: > 8M € Funding-Volumen ODER > 200k pro Investor → Vollprospekt-Pflicht (sehr teuer)",
        "Schwarmfinanzierungs-Befreiung: bis 6M € EU-weit pro Jahr ohne Prospekt-Pflicht (ECSP-Lizenz vorausgesetzt)",
        "WIB (Wertpapier-Informationsblatt) bzw. VIB (Vermögensanlagen-Informationsblatt): Pflicht-Doku < 8M €",
        "Crowdinvesting-Plattform-Auswahl: Companisto/Seedmatch haben ECSP-Lizenz → Befreiung von Prospekt",
        "Reward-Crowdfunding: KEINE Anlage-Regulierung, einfacher",
        "Token-Launch unter MiCAR: separate Lizenz-Stack",
        "Marketing-Compliance: keine versteckten Werbe-Behauptungen, Risiko-Offenlegung Pflicht",
        "Investor-Limits einhalten (nicht-akkreditierte Investoren typisch max 1k-10k € pro Investor)"
      ],
      "externalLinks": [
        {
          "label": "VermAnlG Volltext",
          "url": "https://www.gesetze-im-internet.de/vermanlg/"
        },
        {
          "label": "BaFin Compliance-Hinweise",
          "url": "https://www.bafin.de"
        }
      ],
      "description": "DE/EU haben strenge Anlage-Regulierungen. Bei jeder Form des Fundraising von Privat-Investoren > Schwellen: Lizenz oder Befreiung Pflicht."
    },
    "post-funding-mgmt": {
      "checklist": [
        "Quartals-Updates an alle Investoren (Email + Plattform-Update)",
        "Jahres-Geschäftsbericht Pflicht (für Equity-CF)",
        "Community-Channel: Discord/Telegram für Direkt-Kommunikation",
        "AMA-Sessions (Ask-Me-Anything): monatlich oder quartalsweise",
        "Transparente Kommunikation bei Problemen, Community vergibt Verzögerungen, ABER nicht Schweigen",
        "Reward-CF: regelmäßige Fulfillment-Updates (Production, Shipping, etc.)",
        "Token-Launch: ongoing Tokenomics-Reporting + DEX-Liquiditäts-Management",
        "Bei Folge-Runde: bestehende Investoren bevorzugt informieren (Pre-Emption-Right oft kontraktuell)"
      ],
      "warning": "Cardinal Sin: nach Funding 'abtauchen'. Führt zu Reputations-Schaden + öffentlichen Vorwürfen. Auch bei schlechten News transparent kommunizieren.",
      "description": "Crowdfunding bringt 100-1.000+ Stakeholder. Investor-Reporting + Community-Management ist Pflicht-Disziplin sonst Reputationsschaden."
    }
  },
  "elster-fse-fillout": {
    "elster-konto": {
      "checklist": [
        "elster.de → 'Benutzerkonto erstellen'",
        "Persönliche Daten + Email + Telefonnummer",
        "Steuer-ID parat (11-stellig, vom FA per Brief erhalten)",
        "Aktivierungs-Code per Brief abwarten (Registrierung laut ELSTER bis zu 10 Werktage)",
        "Login + Software-Zertifikat herunterladen + speichern (Pflicht für jede Anmeldung!)",
        "Zertifikat-Backup (Cloud + USB-Stick), Verlust = neuer Antrags-Prozess",
        "2-Faktor-Authentifizierung optional aktivieren"
      ],
      "externalLinks": [
        {
          "label": "ELSTER Login + Registrierung",
          "url": "https://www.elster.de"
        },
        {
          "label": "ELSTER FsE direkt",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewnatp"
        }
      ],
      "warning": "Zertifikat-Verlust = 4-8 Wochen ohne ELSTER-Zugriff bis neues Zertifikat kommt. Backup ist Pflicht."
    },
    "stamm-anschrift": {
      "checklist": [
        "Tätigkeitsbeginn: REALES Datum (auch zurückliegend, dann ggf. Steuer-Effekte rückwirkend)",
        "Anschrift: Wohnsitz = Unternehmensanschrift bei Solo-Selbstständigen",
        "Geschäftsadresse separat: nur wenn echtes Office (Mietvertrag), Postfach-Adresse vermeiden",
        "Steuernummer: LEER LASSEN (wird nach Bearbeitung vergeben)",
        "Steuer-ID (11-stellig): aus FA-Brief eintragen",
        "Familienstand + Kinder: relevant für Splitting + Freibeträge",
        "Religion: für Kirchensteuer (8-9 % auf ESt + KapErtragsteuer)"
      ]
    },
    "taetigkeit": {
      "checklist": [
        "Tätigkeit konkret beschreiben (NICHT 'IT-Tätigkeit', sondern 'Softwareentwicklung im Bereich SaaS')",
        "Mehrere Tätigkeiten? Hauptaktivität zuerst, andere mit %-Anteil schätzen",
        "Bei unsicherer Freiberuf/Gewerbe-Klassifikation: vorher schriftliche Anfrage beim zuständigen FA",
        "Wirtschaftszweig-Code (WZ 2008): in ELSTER auswählbar, passenden Code finden"
      ],
      "externalLinks": [
        {
          "label": "§18 EStG Freiberufler-Katalog",
          "url": "https://www.gesetze-im-internet.de/estg/__18.html"
        }
      ],
      "extendedNotes": [
        "**Freiberufler-Tätigkeiten** (§18 EStG, kein Gewerbe): Softwareentwicklung, Beratung, Coaching, Journalistische Tätigkeit, Künstlerische Tätigkeit, Heilpraktiker, Architekten, Anwälte, Ärzte, Steuerberater.",
        "**Gewerbliche Tätigkeiten**: Online-Shop, Vermittlung, Agentur, Handel, Produktion, Marketing-Services, Reinigung, etc.",
        "**Mischtätigkeit**: Abfärbetheorie, wenn > 3 % der Einkünfte gewerblich → GESAMTE Tätigkeit wird gewerblich (auch wenn 97 % freiberuflich).",
        "**Pro-Tipp**: bei unsicherer Klassifikation 'Verbindliche Auskunft' beim FA (100-200 €), gibt rechtliche Sicherheit.",
        "**Beispiele richtig formuliert**: 'Softwareentwicklung mit Schwerpunkt SaaS-Anwendungen' (Freiberuf) vs. 'Online-Vermittlung von Software-Lizenzen' (Gewerbe)."
      ]
    },
    "gewinn": {
      "checklist": [
        "Gewinnermittlung: 'Einnahmenüberschussrechnung (§4 Abs. 3 EStG)' wählen",
        "Pflicht-Bilanzierung erst ab Umsatz > 800.000 € ODER Gewinn > 80.000 € (Schwellen 2024+)",
        "Wirtschaftsjahr: Kalenderjahr (Standard, alles andere komplex)",
        "Voraussichtlicher Umsatz: realistische Schätzung (relevant für Kleinunternehmer-Schwelle 25k/100k €)",
        "Voraussichtlicher Gewinn: KONSERVATIV schätzen (-30-50 % unter realistisch)",
        "Erstes Jahr Verlust plausibel: Setup-Kosten + Marketing + kein voller Umsatz → Verlust angeben",
        "Anpassungs-Antrag möglich wenn Schätzung danach falsch (formloses Schreiben ans FA)"
      ],
      "fields": [
        {
          "name": "gewinn_jahr1",
          "label": "Voraussichtlicher Gewinn Jahr 1 (€)",
          "type": "number"
        },
        {
          "name": "umsatz_jahr1",
          "label": "Voraussichtlicher Umsatz Jahr 1 (€)",
          "type": "number"
        }
      ],
      "extendedNotes": [
        "Vorauszahlungs-Effekt: bei 60k geschätztem Gewinn → ESt-VZ ~17k €/Jahr = 4.250 €/Quartal. Bei 30k geschätzt → VZ ~5k €/Jahr = 1.250 €/Quartal. Cashflow-Unterschied massiv.",
        "Risiko Über-Schätzung: Cashflow-Belastung + Steuer-Vorauszahlung kann höher sein als tatsächliche Steuer.",
        "Risiko Unter-Schätzung: Nachzahlung am Jahresende + Säumniszuschläge möglich (1 % pro angefangenem Monat ab > 10 % Abweichung)."
      ],
      "description": "EÜR vs. Bilanz wählen + voraussichtlichen Gewinn schätzen. Schätzung beeinflusst Quartals-Vorauszahlungen direkt."
    },
    "umsatzsteuer": {
      "checklist": [
        "**Kleinunternehmer-Regel (§19 UStG)** ankreuzen wenn:",
        "  - Vorjahres-Umsatz ≤ 25.000 € (Reform 2025, vorher 22.000 €)",
        "  - Aktueller Jahres-Umsatz ≤ 100.000 € (Reform 2025, vorher 50.000 €)",
        "**KU NICHT wählen wenn**:",
        "  - B2B-Hauptkunden (sie ziehen Vorsteuer; deine 19 % USt = ihr Vorsteuerabzug)",
        "  - Hohe Vorsteuer-Eingänge geplant (Inventory, Equipment) → ohne USt-Pflicht keine Rückerstattung",
        "  - EU-grenzüberschreitend geplant (Reverse-Charge / OSS funktioniert nicht für KU)",
        "**Ist-Versteuerung** ankreuzen ('Berechnung der USt nach vereinnahmten Entgelten'):",
        "  - USt entsteht bei GELDEINGANG (nicht bei Rechnung)",
        "  - Liquiditäts-Vorteil ~30-60 Tage",
        "  - Erlaubt wenn Vorjahres-Umsatz < 800k €",
        "**Soll-Versteuerung** = Default wenn nicht angekreuzt, VERMEIDEN!",
        "**USt-VA-Rhythmus**: erstes Jahr immer monatlich, ab Jahr 2 abhängig von Vorjahres-USt-Last",
        "**Dauerfristverlängerung** beantragen (1 Monat länger Zeit für USt-VA, kostet 1/11 der Vorjahres-Last als Sondervorauszahlung), lohnt fast immer"
      ],
      "warning": "KU-Status NACH 5 Jahren Bindungsfrist freiwilliger Wechsel zur Regelbesteuerung. KU-Pflicht-Wechsel bei Schwellen-Überschreitung im Folgejahr.",
      "description": "Kleinunternehmer-Regelung §19 UStG vs. Regelbesteuerung. Ist-Versteuerung vs. Soll-Versteuerung. Diese Wahl beeinflusst Pricing + Cashflow erheblich."
    },
    "bank-mandat": {
      "checklist": [
        "Geschäftskonto angeben (auch wenn nur 'verbessertes Privatkonto' wie Kontist/Holvi/Finom)",
        "IBAN + BIC eintragen",
        "SEPA-Lastschriftmandat AKTIVIEREN: FA zieht VZ + Steuer-Erstattungen automatisch",
        "Mandat-Vorteil: keine Säumniszuschläge bei vergessener Überweisung",
        "Bank-Wechsel später: einfach via ELSTER-Update möglich",
        "→ Anbieter-Vergleich Konten: /anbieter#banking-de"
      ],
      "description": "Geschäftskonto angeben + SEPA-Lastschriftmandat aktivieren. Spart Säumniszuschläge bei vergessenen VZ."
    },
    "lohnsteuer-beratung": {
      "checklist": [
        "Lohnsteuer: 'keine Mitarbeiter' wenn Solo-Selbstständig",
        "Bei geplanten Mini-Jobs / Voll-Mitarbeiter: 'monatlich' Anmeldungs-Zeitraum",
        "Steuerberater leer wenn DIY",
        "Mit StB: dessen Steuernummer + Vollmacht-Code eintragen",
        "Vollmacht-Code: 'StB-Vollmacht' bei deinem StB anfordern (kostenfrei)"
      ],
      "description": "Lohnsteuer nur wenn Mitarbeiter eingestellt werden. Steuerberater-Eintragung wenn StB beauftragt."
    },
    "beteiligungen": {
      "checklist": [
        "Beteiligungen an anderen Firmen (auch ausländische) eintragen",
        "% der Beteiligung + Firma + Adresse",
        "Bei Auslands-Beteiligungen: Hinzurechnungsbesteuerung §AStG mögliche Folge",
        "Anlagen-Verweis: 'Anlage EÜR' ankündigen (wird mit jährlicher ESt eingereicht)"
      ],
      "description": "Andere Beteiligungen an Personen-/Kapitalgesellschaften eintragen. Relevant für spätere Hinzurechnung + Cap-Table-Tracking."
    },
    "submit": {
      "checklist": [
        "Alle Daten nochmal Korrektur-prüfen vor Submit",
        "Verbindliche Versicherung ankreuzen (§150 AO Wahrheitsbekenntnis)",
        "Elektronisch signieren mit Software-Zertifikat",
        "Submit-Bestätigung speichern (PDF + Email-Archiv)",
        "Bearbeitung 4-12 Wochen warten (saisonal, Q1 langsamer)"
      ],
      "description": "Verbindliche Versicherung + elektronische Signatur via Software-Zertifikat. Ohne Submit keine Bearbeitung."
    },
    "post-submit": {
      "checklist": [
        "Steuernummer-Bescheid per Brief abwarten + dokumentieren",
        "USt-ID separat beim BZSt online beantragen (sofort nach Steuernummer-Erhalt)",
        "Bei Kleinunternehmer: KEINE USt-ID nötig (außer für EU-Reverse-Charge)",
        "Erste USt-VA-Pflicht startet: monatlich für Erst-Jahr (auch wenn 0 Umsatz)",
        "ESt-Vorauszahlungs-Bescheid kommt 4-8 Wochen nach Steuernummer",
        "Anpassungs-Antrag stellen wenn VZ zu hoch geschätzt",
        "Geschäfts-Stempel + Briefbogen mit Steuernummer + USt-ID erstellen",
        "Lexoffice / sevDesk / Excel-Setup für Buchhaltung (siehe buchhaltung-setup-Playbook)"
      ],
      "externalLinks": [
        {
          "label": "BZSt USt-ID online beantragen",
          "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html"
        }
      ],
      "description": "Steuernummer-Bescheid kommt per Brief. USt-ID separat beim BZSt beantragen für EU-Reverse-Charge. Erste USt-VA-Pflicht startet."
    },
    "common-mistakes": {
      "warning": "Häufige Fehler kosten: Verzögerung 4-8 Wochen + ggf. falsche Vorauszahlungen + Reklassifizierungs-Aufwand.",
      "extendedNotes": [
        "**Fehler 1**: 'Online-Shop für Mode' als Tätigkeit → FA klassifiziert als Gewerbe (auch wenn Software dahinter ist) → GewSt-Pflicht. Lösung: 'Softwareentwicklung mit Verkaufsplattform' als Freiberuf.",
        "**Fehler 2**: Voraussichtlichen Umsatz statt Gewinn angegeben → VZ explodieren (FA berechnet Steuer auf Umsatz statt auf Gewinn).",
        "**Fehler 3**: KU-Regel angekreuzt trotz B2B-Hauptkunden → Mehrwertsteuer fehlt im Pricing, später schwer nachzuholen.",
        "**Fehler 4**: Soll-Versteuerung durch Vergessen → USt schon bei Rechnung pflichtig, schmerzhaft bei Zahlungs-Verzug.",
        "**Fehler 5**: Kein SEPA-Mandat → Säumniszuschläge wenn VZ vergessen werden.",
        "**Fehler 6**: Anlage EÜR nicht angekündigt → FA mahnt sie nach, bringt 4-8 Wochen Verzögerung.",
        "**Fehler 7**: Tätigkeitsbeginn nachträglich auf Anmelde-Datum gesetzt → Setup-Kosten der Vor-Phase nicht absetzbar.",
        "**Fehler 8**: Mehrere Tätigkeiten ohne Aufteilung → Abfärbetheorie macht alles gewerblich."
      ],
      "description": "Häufigste FsE-Fehler im Überblick. Vor Submit checken erspart 4-8 Wochen Korrektur-Schleifen."
    }
  },
  "brand-owner-d2c-setup": {
    "fit-check": {
      "checklist": [
        "Kapital-Check: 20-100k € initial verfügbar (Inventar + Marketing + Compliance)?",
        "Produkt-Vision: konkrete USP, nicht 'mich auch'?",
        "Marken-Herangehensweise: 3-5 Jahre Aufbau-Geduld vs. Quick-Wins?",
        "Marge-Realität: 60-80 % Brutto-Marge nötig für nachhaltige D2C-Ökonomie",
        "Skalierungs-Vision: 1-10M Revenue-Ziel oder Lifestyle-Business?"
      ],
      "externalLinks": [
        {
          "label": "→ Reseller-Setup als Alternative",
          "url": "/playbook/reseller-marketplace-setup"
        },
        {
          "label": "→ Agency-Setup als Alternative",
          "url": "/playbook/agency-services-setup"
        }
      ]
    },
    "rechtsform-holding": {
      "checklist": [
        "GmbH (25k Stammkapital) wenn Investor-Compatibility geplant",
        "UG (ab 1 €, realistisch 2-5k €) für Bootstrap-Brands",
        "Einzelunternehmen NUR im Test-Modus (keine Haftungs-Trennung!)",
        "Holding-Setup VOR Brand-Skalierung (rückwirkend = Wegzugs-/Veräußerungs-Steuer-Falle)"
      ],
      "externalLinks": [
        {
          "label": "→ GmbH-Gründung Playbook",
          "url": "/playbook/gmbh-gruendung"
        },
        {
          "label": "→ UG-Gründung Playbook",
          "url": "/playbook/ug-gruendung"
        },
        {
          "label": "→ Holding-Strukturen Playbook",
          "url": "/playbook/holding"
        }
      ]
    },
    "ip-schutz": {
      "checklist": [
        "Marken-Recherche zuerst (DPMA + EUIPO + Google) vor jedem Branding-Investment",
        "DE-Marke ODER EU-Marke (UM), UM lohnt ab DACH-Markt-Reichweite",
        "Design-Anmeldung für Verpackung + Produkt-Form bei differenzierter Optik",
        "Marken-Überwachung aktivieren (DPMA-Service oder Anwalt) für Plagiats-Schutz",
        "Patent/Gebrauchsmuster nur wenn echte technische Innovation"
      ],
      "externalLinks": [
        {
          "label": "→ Marke-Anmelden Playbook",
          "url": "/playbook/marke-anmelden"
        },
        {
          "label": "→ Patente/Design-Schutz Playbook",
          "url": "/playbook/patente-schutzrechte"
        }
      ]
    },
    "produkt-compliance": {
      "checklist": [
        "GPSR-Pflicht-Doku (Hersteller-Adresse + Verantwortliche Person + Risikoanalyse)",
        "Kosmetik: CPNP-Notifizierung + Sicherheitsbericht (CPSR) Pflicht",
        "Lebensmittel/Supplements: LFGB + ggf. Health-Claims-Compliance",
        "Elektronik: CE-Kennzeichnung + EMV/Niederspannung + WEEE-Registrierung",
        "Spielzeug: EN 71 + REACH",
        "Verpackungs-Lizenz (LUCID-Registrierung) PFLICHT für jede Brand"
      ],
      "externalLinks": [
        {
          "label": "→ GPSR-Compliance Playbook",
          "url": "/playbook/gpsr-compliance"
        }
      ],
      "warning": "Compliance-Verstoß = Verkaufs-Stopp + bis zu 50.000 € Bußgeld. Vor erstem Verkauf abhaken.",
      "description": "GPSR ab 2024 Pflicht für ALLE Konsumprodukte EU-weit. Kosmetik = CPNP-Notification + Sicherheitsbericht. Lebensmittel = LFGB. Elektronik = CE/RoHS/WEEE."
    },
    "shop-stack": {
      "checklist": [
        "Shopify Standard für 80 % der Brands (Speed-to-Market)",
        "WooCommerce wenn massive Customizations + 100k+ Orders/Jahr",
        "DSGVO-Setup: Cookie-Banner + Datenschutz + AVV mit allen Tools",
        "Payment-Stack: Shopify Payments / Stripe + PayPal + Klarna + SEPA",
        "Versand-Stack: DHL/DPD/Hermes-Integration via Sendcloud/Shipcloud",
        "Mehrsprachigkeit ab Tag 1 wenn EU-Markt geplant"
      ],
      "externalLinks": [
        {
          "label": "→ Shopify-Launch Playbook",
          "url": "/playbook/shopify-launch"
        },
        {
          "label": "→ DSGVO-Shop Playbook",
          "url": "/playbook/dsgvo-shop"
        }
      ],
      "description": "Shopify = schneller Launch + alles inkludiert. WooCommerce = günstiger lange Sicht + volle Kontrolle, mehr Setup-Aufwand."
    },
    "amazon-marketplace-channel": {
      "checklist": [
        "Channel-Strategie: Amazon als 30-50 % Revenue-Anteil parallel zum eigenen Shop (Risiko-Diversifikation)",
        "FBA für Bestseller (Amazon-Logistik + Prime), FBM für niedrig-rotierende SKUs",
        "PL-Research-Stack: Helium10 (Black Box, Cerebro, Magnet, X-Ray) ODER Jungle Scout (Product Database, Keyword-Scout, Supplier-Database)",
        "Keepa als Pflicht-Add-On: Preis- + BSR-Verlauf bei jedem ASIN, kostenlose Chrome-Extension reicht für Spot-Checks (Pro 19 €/Mon für API + Tracking)",
        "DataDive als Premium-Alternative für Reverse-ASIN-Forschung + Niche-Hunting",
        "PL-Recherche-Kriterien: Demand > 3.000 Suchen/Mon, Reviews < 500 bei Top-Konkurrenten, Marge > 30 %, BSR Top 10.000 in Hauptkategorie",
        "Brand-Registry zwingend VOR Amazon-Launch: braucht eingetragene Marke (DPMA/EUIPO), schützt vor Listing-Hijacking + IP-Verletzung",
        "A+ Content + Brand-Store ab Brand-Registry verfügbar (Conversion +10-23 %)",
        "Brand Analytics (Seller Central, kostenlos für Brand-Registered): Search-Query-Performance + Demographics + Repeat-Buy-Behavior",
        "PPC-Budget: 15-25 % vom Revenue im ersten Jahr (Aggressive-Launch-Phase), später 8-15 % stabil",
        "Sellerboard / Helium10 Profits für echte Marge-Tracking inkl. FBA-Fees + Returns + PPC"
      ],
      "externalLinks": [
        {
          "label": "→ Amazon FBA-Launch Playbook (Detail)",
          "url": "/playbook/amazon-fba-launch"
        },
        {
          "label": "→ Pan-EU-FBA Playbook",
          "url": "/playbook/pan-eu-fba"
        },
        {
          "label": "Helium10 (PL-Research-Standard)",
          "url": "https://www.helium10.com"
        },
        {
          "label": "Jungle Scout",
          "url": "https://www.junglescout.com"
        },
        {
          "label": "Keepa (Preis/BSR-History, Cross-Funktion OA + PL)",
          "url": "https://keepa.com"
        },
        {
          "label": "DataDive (Reverse-ASIN + Research)",
          "url": "https://datadive.tools"
        },
        {
          "label": "AMZScout",
          "url": "https://amzscout.net"
        },
        {
          "label": "Brand Analytics (Seller Central, kostenlos für Brand-Registered)",
          "url": "https://sellercentral.amazon.de"
        }
      ],
      "warning": "Amazon-PL ohne Brand-Registry = Hijacking-Risiko binnen Wochen. Marken-Anmeldung VOR Amazon-Listing, sonst kein Brand-Registry-Zugang.",
      "description": "Brand-Owner profitiert von Amazon als Volumen-Channel zusätzlich zum eigenen Shop. PL (Private Label) auf Amazon = höchste Margen aber harte Konkurrenz. Research-Tools entscheiden über Erfolgs-Quote, Brand-Registry schützt vor Hijacking."
    },
    "buchhaltung-steuer": {
      "checklist": [
        "ELSTER-FsE einreichen (Steuernummer + USt-ID)",
        "Lexoffice oder sevDesk für laufende Buchhaltung",
        "Steuerberater ab Tag 1 (Brand-Owner ist KEIN DIY-Bereich wegen Inventar/USt-Komplexität)",
        "Inventar-Tracking via Shopify oder Warenwirtschaft (z.B. Xentral, plentymarkets)",
        "OSS-Anmeldung wenn EU-grenzüberschreitend (>10k €/Jahr)"
      ],
      "externalLinks": [
        {
          "label": "→ Buchhaltung-Setup Playbook",
          "url": "/playbook/buchhaltung-setup"
        },
        {
          "label": "→ ELSTER FsE Playbook",
          "url": "/playbook/elster-fse-fillout"
        }
      ],
      "description": "Brand-Owner Buchhaltung = Inventar-bewertet (FIFO), Vorsteuer-Abzug + USt-VA + ESt + KSt + GewSt. Lexoffice/sevDesk + Steuerberater Standard."
    },
    "marketing-stack": {
      "checklist": [
        "Meta-Ads als primärer Acquisition-Channel für DACH-D2C (TikTok für Gen-Z-Brands)",
        "Klaviyo oder Brevo für Email-Automation (30-40 % Revenue-Anteil bei reifen Brands)",
        "SEO-Foundation: technisches Setup + Content-Hub + Backlinks ab Monat 3",
        "Influencer-Partnerships ab Monat 6 (UGC + Promoted Posts)",
        "Server-Side-Tracking via Stape (iOS-14.5 ATT-Schutz)"
      ],
      "externalLinks": [
        {
          "label": "→ Performance-Marketing-Stack Playbook",
          "url": "/playbook/performance-marketing-stack"
        },
        {
          "label": "→ Email-Marketing-Stack Playbook",
          "url": "/playbook/email-marketing-stack"
        },
        {
          "label": "→ SEO-Ecommerce Playbook",
          "url": "/playbook/seo-ecommerce"
        }
      ],
      "description": "Brand-Owner braucht 3-Säulen-Marketing: Paid (Meta/TikTok für Top-of-Funnel), Email (LTV-Treiber), SEO (langfristig günstiger Traffic)."
    },
    "logistik": {
      "checklist": [
        "Phase-1 Self-Ship < 100 Orders/Mon (Sendcloud + DHL)",
        "Phase-2 3PL bei 100-1.000 Orders/Mon (Hive, ByteRover, Sevensenders)",
        "Phase-3 Multi-Warehouse oder Pan-EU-FBA bei Cross-EU-Sales",
        "Returns-Handling separater Workflow (Shopify Returns oder Loop)"
      ],
      "externalLinks": [
        {
          "label": "→ Logistik-3PL Playbook",
          "url": "/playbook/logistik-3pl"
        },
        {
          "label": "→ Pan-EU-FBA Playbook",
          "url": "/playbook/pan-eu-fba"
        }
      ],
      "description": "Phase-1 Self-Ship aus Garage/Büro. Phase-2 ab 100-500 Orders/Mon → 3PL. Phase-3 ab Multi-EU-Markt → Multi-Warehouse oder Pan-EU-FBA."
    },
    "skalierung": {
      "checklist": [
        "OSS-Anmeldung bei 10k €/Jahr EU-grenzüberschreitend",
        "US-LLC für US-Markt (Wyoming/Delaware) ab US-Sales-Volumen",
        "Hiring-Sequenz: Performance-Marketing-Lead → Customer-Support → Operations",
        "Insurance: D&O + Produkthaftpflicht + Cyber + Inhalt",
        "Cashflow-Forecasting Pflicht ab 6-stelligem Monatsumsatz (Inventar-Cash-Trap vermeiden)"
      ],
      "externalLinks": [
        {
          "label": "→ OSS-Anmeldung Playbook",
          "url": "/playbook/oss-anmeldung"
        },
        {
          "label": "→ US-LLC Playbook",
          "url": "/playbook/us-llc"
        },
        {
          "label": "→ Hiring erste 10 Playbook",
          "url": "/playbook/hiring-erste-10"
        },
        {
          "label": "→ Insurance-Stack Playbook",
          "url": "/playbook/insurance-stack"
        },
        {
          "label": "→ Cashflow-Forecasting Playbook",
          "url": "/playbook/cashflow-forecasting"
        }
      ],
      "description": "Ab 100k €/Mon Revenue: International (EU-OSS, dann US-LLC für US-Markt), erste Hires, Insurance-Stack."
    },
    "customer-data-stack": {
      "checklist": [
        "**Klaviyo als zentrales CDP** (Customer Data Platform): Email + SMS + Profile-Tracking + Predictive-Analytics + Segmentation. Setup vor 5.000 Customers, sonst Daten-Schatz verloren",
        "**HubSpot CRM Free** für B2B-Wholesale-Kunden / Partner-Relationships: Pipeline-Management + Deal-Tracking parallel zu Klaviyo (B2C)",
        "**Customer-Service-Stack**: Gorgias (E-Commerce-Standard, Shopify-Integration tief, 50-300 €/Mon), Zendesk (Enterprise), Tidio (Live-Chat + AI-Bot, 30-200 €/Mon), Re:amaze (Multi-Channel)",
        "**SLA-Setup**: < 24h erste Antwort, < 48h Lösung. Auto-Email-Bestätigung sofort. Refund-Threshold (z.B. < 5 € auto-refunded, > 50 € manuelle Prüfung)",
        "**Loyalty-Programm**: Smile.io (Standard, 30-200 €/Mon, Points + Tier-System), LoyaltyLion (Mid-Market), Yotpo Loyalty (kombiniert mit Reviews). LTV-Boost 30-50 % bei Repeat-Customers",
        "**Subscriptions-Stack** (für Verbrauchsgüter): Recharge (Industry-Standard, 99-300 $/Mon), Bold Subscriptions, Loop Subscriptions. Subscribe & Save 10-15 % Discount → 30-50 % Repeat-Rate-Boost",
        "**Referral-Programm**: ReferralCandy (50-200 €/Mon), Friendbuy (Enterprise), Smile.io integriert. Typisch 5-15 % zusätzlicher Revenue ohne CAC-Risiko",
        "**Reviews-Stack**: Yotpo (Premium-All-in-One), Stamped (Mid-Market), Loox (UGC-Bilder), Judge.me (günstig). UGC-Content für Ads + Site",
        "**Personalisierte Site-Search**: Klevu (E-Commerce-spezialisiert, 50-500 €/Mon), Algolia (Premium), Searchanise (Shopify günstig). Site-Search-User konvertieren 5-10x höher",
        "**Quiz-Funnel für Personalisierung**: Octane AI (50-300 $/Mon), Tolstoy (Video-Quiz). +15-25 % AOV durch Personalisierung",
        "**Customer-Segmentation (RFM)**: Klaviyo Built-In Lifecycle-Stages, VIP / Frequent / At-Risk / Lapsed. Unterschiedliche Email/SMS-Flows pro Segment",
        "**Predictive-Analytics**: Klaviyo CLV-Predictions + Next-Order-Predictions. Pflicht für Skalierung-Phase, schaltet automatisch passende Flows ab/an"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo (CDP + Email + SMS)",
          "url": "https://www.klaviyo.com"
        },
        {
          "label": "HubSpot CRM (B2B-Wholesale-Pflege)",
          "url": "https://www.hubspot.com"
        },
        {
          "label": "Customer.io (Email-Automation + CDP)",
          "url": "https://customer.io"
        },
        {
          "label": "Gorgias (E-Commerce-Helpdesk)",
          "url": "https://www.gorgias.com"
        },
        {
          "label": "Zendesk (Enterprise)",
          "url": "https://www.zendesk.com"
        },
        {
          "label": "Tidio (Live-Chat + AI-Bot)",
          "url": "https://www.tidio.com"
        },
        {
          "label": "Re:amaze (Multi-Channel-Helpdesk)",
          "url": "https://www.reamaze.com"
        },
        {
          "label": "Smile.io (Loyalty-Standard)",
          "url": "https://smile.io"
        },
        {
          "label": "LoyaltyLion (Mid-Market)",
          "url": "https://loyaltylion.com"
        },
        {
          "label": "Yotpo Loyalty + Reviews",
          "url": "https://www.yotpo.com"
        },
        {
          "label": "Recharge (Subscriptions-Standard)",
          "url": "https://rechargepayments.com"
        },
        {
          "label": "Bold Subscriptions",
          "url": "https://www.boldcommerce.com"
        },
        {
          "label": "Loop Subscriptions",
          "url": "https://loopwork.co"
        },
        {
          "label": "ReferralCandy (Referral-Programm)",
          "url": "https://www.referralcandy.com"
        },
        {
          "label": "Yotpo Reviews + UGC",
          "url": "https://www.yotpo.com"
        },
        {
          "label": "Klevu (Personalisierte Site-Search)",
          "url": "https://www.klevu.com"
        },
        {
          "label": "Octane AI (Quiz + Personalization)",
          "url": "https://www.octaneai.com"
        }
      ],
      "extendedNotes": [
        "**Customer-Stack-ROI**: D2C-Brand mit 500k €/Jahr Revenue + Stack-Setup → typisch +30-50 % LTV via Retention. Bei 200 € durchschnittlichem LTV: +60-100 € pro Customer × 5.000 Customers = 300-500k zusätzlich/Jahr.",
        "**Gorgias-Hebel**: gut konfigurierte Auto-Responses + Macros lösen 30-50 % der Tickets ohne Mitarbeiter-Eingriff. Erst CS-Hire ab 50+ Tickets/Tag.",
        "**Subscriptions-Sweet-Spot**: Verbrauchsgüter mit 30-90-Tage-Verbrauch (Supplements, Hygiene, Kaffee, Pet-Food). Lifestyle-Produkte funktionieren weniger gut.",
        "**Loyalty-Programm-Realität**: 80 % der Sales kommen typisch von 20 % der Customers. Loyalty-Stack maximiert genau diese 20 % via Tier-System + exklusive Drops + Birthday-Discount.",
        "**Klevu / Algolia Site-Search-ROI**: 10-30 % der Visitors nutzen interne Suche, sie konvertieren 5-10x höher. Schlechte Standard-Shopify-Suche = direkter Conversion-Killer."
      ],
      "description": "D2C-Brand-Skalierung lebt von Customer-Retention. Customer-Data-Platform (CDP) + Service-Stack + Loyalty-Programm + Subscriptions sind Pflicht ab 100k €/Mon. LTV-Boost 30-50 % vs. ohne Retention-Stack."
    },
    "pitfalls": {
      "warning": "70 % der D2C-Brands schaffen die ersten 24 Monate nicht. Top-Killer unten, vermeiden.",
      "extendedNotes": [
        "**Pitfall 1**: Brand starten OHNE Marken-Schutz → Plagiate auf Amazon binnen 6-12 Monaten, Re-Branding teuer",
        "**Pitfall 2**: Verpackungs-Lizenz vergessen → 1-10k € Bußgeld bei Aufdeckung + Vertriebs-Stopp",
        "**Pitfall 3**: Kosmetik-CPNP nicht gemacht → Verkaufs-Stop + Bußgeld, Inventar wertlos",
        "**Pitfall 4**: Pricing zu niedrig → kein Marketing-Budget möglich, Death-Spiral",
        "**Pitfall 5**: Inventar-Übersättigung im Launch → Cash-Flow-Trap, oft Founder-Existenz",
        "**Pitfall 6**: Tracking-Setup vernachlässigt (iOS-14.5 ATT) → Performance-Ads ineffizient",
        "**Pitfall 7**: Founder hält an Self-Ship zu lange fest → Operations-Bottleneck verhindert Skalierung",
        "**Pitfall 8**: Holding NACH Skalierung gegründet → Wegzugs-/Veräußerungs-Steuer-Falle bei Exit"
      ],
      "description": "Häufigste Brand-Owner-Crashes 2024-26."
    }
  },
  "reseller-marketplace-setup": {
    "fit-check": {
      "checklist": [
        "Cash-Herangehensweise: schneller Inventar-Turn (4-12x/Jahr) statt Brand-Build?",
        "Margen-Realität: Reseller-Margen 15-35 % brutto, vs. Brand 60-80 %",
        "Konkurrenz-Toleranz: Race-to-Bottom auf Marketplaces akzeptieren?",
        "Lieferanten-Netzwerk vorhanden oder bereit aufzubauen?",
        "Long-term: Reseller-Pivot zu Private-Label / Brand-Owner möglich (typischer Weg)"
      ],
      "externalLinks": [
        {
          "label": "→ Brand-Owner-Setup als Alternative",
          "url": "/playbook/brand-owner-d2c-setup"
        }
      ]
    },
    "rechtsform": {
      "checklist": [
        "Einzelunternehmen für Test-Phase < 50k Umsatz/Jahr",
        "UG ab 50-100k Umsatz/Jahr (Haftung + Steuer-Vorteile)",
        "GmbH ab 200k+ (Holding-Compatibility, Investor-Ready)",
        "Reseller IST Gewerbe → IHK-Pflicht + GewSt ab 24.500 € Gewinn"
      ],
      "externalLinks": [
        {
          "label": "→ Einzelunternehmen-Gründung Playbook",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ UG-Gründung Playbook",
          "url": "/playbook/ug-gruendung"
        },
        {
          "label": "→ GmbH-Gründung Playbook",
          "url": "/playbook/gmbh-gruendung"
        }
      ]
    },
    "kleinunternehmer-trap": {
      "externalLinks": [
        {
          "label": "→ Kleinunternehmer Playbook (Detail)",
          "url": "/playbook/kleinunternehmer"
        }
      ],
      "warning": "Kleinunternehmer-Status macht Reseller meist UN-profitabel: 19 % Vorsteuer auf Einkauf nicht abziehbar = 19 % zusätzliche Kosten.",
      "extendedNotes": [
        "**Beispiel**: Wareneinkauf 100 € netto (119 € brutto). Mit Regelbesteuerung: du zahlst 100 € (Vorsteuer-Abzug). Mit KU: du zahlst 119 €. Bei 1.000 Einkäufen pro Jahr = 19.000 € Differenz!",
        "**Wann KU für Reseller doch passt**: Pure Service-Reseller (z.B. Dropshipping mit niedrigem Wareneinsatz) oder reine Provision-Modelle.",
        "**Pro-Tipp**: Im FsE bei Reseller IMMER Regelbesteuerung wählen, auch wenn Schwellen überschritten werden könnten."
      ]
    },
    "marketplaces": {
      "checklist": [
        "Amazon Seller-Central: Pro-Account (39 €/Mon, ab 40 Verkäufen/Mon rentabel)",
        "FBA vs. FBM: FBA für Bestseller, FBM für niedrig-rotierende SKUs",
        "eBay Verkäufer-Account + ggf. Auctiva/SixBit für Bulk-Listing",
        "Kaufland.de Marketplace (DACH-Wachstumskanal, weniger Konkurrenz als Amazon)",
        "idealo + Google Shopping für Long-Tail",
        "Multi-Channel-Tool: plentymarkets / Channable / Lengow für zentrale Bestand-Sync"
      ],
      "externalLinks": [
        {
          "label": "→ Amazon-FBA-Launch Playbook",
          "url": "/playbook/amazon-fba-launch"
        },
        {
          "label": "→ Kaufland-Launch Playbook",
          "url": "/playbook/kaufland-launch"
        },
        {
          "label": "→ TikTok-Shop-Launch Playbook",
          "url": "/playbook/tiktok-shop-launch"
        }
      ],
      "description": "Multi-Channel-Strategie spreitet Risiko + maximiert Reichweite. Amazon = Volumen + harte Konkurrenz. eBay = Flexibilität. Kaufland = wachsender DACH-Marketplace."
    },
    "oss-eu": {
      "checklist": [
        "Unter 10.000 € EU-Cross-Border-Umsatz/Jahr: keine OSS-Pflicht, USt bleibt im Heimatland (DE)",
        "Ab 10.000 € EU-Cross-Border B2C: OSS-Anmeldung beim BZSt ODER lokale USt-Registrierung in jedem Lieferland",
        "OSS-Anmeldung wirkt erst zum Quartal-Beginn nach Antrag, NICHT rückwirkend, also rechtzeitig vor Schwellen-Überschreitung planen",
        "Pan-EU-FBA: zusätzlich lokale USt-Registrierung in den FBA-Ländern Pflicht (auch mit OSS, weil Lager im Land = lokale Lieferung)",
        "Verzicht auf 10k-Schwelle (Verzichtserklärung an FA): bei geplantem Cross-Border-Start sinnvoll für sauberes Setup ab Tag 1",
        "Quartalsweise OSS-Meldung beim BZSt (Fristen: 30.04. / 31.07. / 31.10. / 31.01.)"
      ],
      "externalLinks": [
        {
          "label": "→ OSS-Anmeldung Playbook",
          "url": "/playbook/oss-anmeldung"
        },
        {
          "label": "→ Pan-EU-FBA Playbook",
          "url": "/playbook/pan-eu-fba"
        }
      ],
      "description": "Ab 10.000 €/Jahr EU-Cross-Border-B2C-Umsatz: USt-Pflicht im Lieferland. OSS ist Vereinfachung (zentrale Meldung) gegenüber lokaler USt-Registrierung in jedem Lieferland."
    },
    "warenwirtschaft-wahl": {
      "checklist": [
        "Bis 1.000 Orders/Mon: Billbee (ab 9 €/Mon)",
        "1.000-10.000 Orders/Mon: plentymarkets oder Xentral",
        "Eigenes Lager + komplexe Bundle-Logik: JTL-Wawi",
        "Wenn unsicher: Billbee starten, Migration später möglich"
      ],
      "externalLinks": [
        {
          "label": "Billbee",
          "url": "https://www.billbee.io"
        },
        {
          "label": "plentymarkets",
          "url": "https://www.plentymarkets.com"
        },
        {
          "label": "Xentral ERP",
          "url": "https://xentral.com"
        },
        {
          "label": "JTL-Wawi",
          "url": "https://www.jtl-software.de"
        }
      ],
      "description": "Erst Tool entscheiden, dann setup. Billbee für 95 % der Reseller-Starts. Plenty/Xentral/JTL erst ab Mid-Market."
    },
    "billbee-phase1-account": {
      "checklist": [
        "billbee.io aufrufen + 30-Tage-Trial starten",
        "Account mit Business-Email anlegen",
        "2FA aktivieren (Pflicht)",
        "Firmendaten: HR-Nummer + USt-ID + Geschäftsadresse",
        "Logo hochladen (für Rechnungen + Lieferscheine)",
        "Brand-Farben in Rechnungs-Template setzen"
      ],
      "externalLinks": [
        {
          "label": "Billbee Anmeldung",
          "url": "https://www.billbee.io"
        }
      ],
      "description": "Account anlegen, Firmendaten einpflegen, Logo hochladen. Foundation für alle weiteren Schritte."
    },
    "billbee-phase2-amazon": {
      "checklist": [
        "In Billbee: Einstellungen → Verkaufskanäle → 'Amazon' hinzufügen",
        "Im Seller Central: Apps & Services → 'Billbee' autorisieren",
        "SP-API-Token in Billbee einfügen",
        "Marketplace auswählen (DE Pflicht, ggf. FR/IT/ES/NL)",
        "Seller-ID + MWS-Auth-Token verifizieren",
        "Erst-Import starten (letzte 30 Tage Orders)",
        "1 Test-Bestellung in Billbee sehen + mit Seller Central abgleichen"
      ],
      "externalLinks": [
        {
          "label": "Amazon Seller Central",
          "url": "https://sellercentral.amazon.de"
        },
        {
          "label": "Billbee-Amazon-Anleitung",
          "url": "https://help.billbee.io/de/article/amazon-anbinden"
        }
      ],
      "warning": "Häufige Falle: Marketplace-IDs falsch gesetzt → Bestellungen werden nicht gezogen. Im Test 1 Order durchspielen vor Voll-Aktivierung.",
      "description": "Amazon Seller Central ist meist erste Marketplace-Connection. MWS/SP-API-Token sind der häufigste Stolperer."
    },
    "billbee-phase3-weitere-marketplaces": {
      "checklist": [
        "eBay verbinden: OAuth-Login direkt aus Billbee",
        "Kaufland: API-Token im Seller Portal generieren",
        "Kaufland-Token in Billbee einfügen + Marketplace aktivieren",
        "Eigener Shop (Shopify/WooCommerce/Shopware): Plugin installieren",
        "Pro Marketplace: 1 Test-Bestellung durchspielen",
        "Bestand-Sync zwischen allen Marketplaces aktivieren"
      ],
      "description": "Weitere Marketplaces analog zu Amazon. eBay via OAuth (einfachste), Kaufland mit API-Token aus Seller Portal."
    },
    "billbee-phase4-produkte": {
      "checklist": [
        "Produkte aus Amazon + eBay + Kaufland in Billbee importieren",
        "Duplikate via EAN-Matching zusammenführen",
        "EAN/GTIN pro Produkt pflegen (GS1-konform)",
        "SKU-System einheitlich definieren",
        "Kategorien strukturieren (für Filter + Reports)",
        "Tags für Bestseller / Slow-Mover / Bundles",
        "Lager-Bestand initial einpflegen (manuelle Inventur)",
        "Mindest-Bestand-Schwellen je SKU (für Out-of-Stock-Alerts)"
      ],
      "description": "Gleiche EAN auf verschiedenen Marketplaces zusammenführen. Lager-Bestand initial einpflegen."
    },
    "billbee-phase5-versand": {
      "checklist": [
        "DHL Geschäftskunden-Konto in Billbee verbinden",
        "Sendcloud-Account anlegen + mit Billbee verbinden",
        "Versand-Profil 'Päckchen national' anlegen",
        "Versand-Profil 'Paket national' anlegen",
        "Versand-Profil 'EU-Versand' anlegen",
        "Versand-Regeln: Gewicht × Land → automatisch richtiger Carrier",
        "Auto-Label-Druck: Bestellung-Eingang → Label sofort generieren",
        "Test-Bestellung: Label drucken + auf Paket kleben + abgleichen"
      ],
      "externalLinks": [
        {
          "label": "DHL Geschäftskunden",
          "url": "https://www.dhl.de/business"
        },
        {
          "label": "Sendcloud",
          "url": "https://www.sendcloud.de"
        }
      ],
      "description": "DHL + Sendcloud verbinden. Versand-Profile + Auto-Label-Regeln definieren."
    },
    "billbee-phase6-buchhaltung": {
      "checklist": [
        "Lexoffice ODER sevDesk Account anlegen",
        "Aus Billbee: Einstellungen → Buchhaltung → Tool wählen + verbinden",
        "Rechnungs-Template prüfen (Pflicht-Felder §14 UStG)",
        "USt-Behandlung pro Produkt: 19 % Standard, 7 % Bücher/Lebensmittel",
        "Wenn EU-Cross-Border: OSS aktivieren + Country-USt-Sätze",
        "Reverse-Charge-Klausel für B2B-EU-Verkäufe",
        "Test: 1 Bestellung → automatische Rechnung in Lexoffice prüfen"
      ],
      "externalLinks": [
        {
          "label": "Lexoffice",
          "url": "https://www.lexoffice.de"
        },
        {
          "label": "sevDesk",
          "url": "https://sevdesk.de"
        },
        {
          "label": "→ Buchhaltung-Setup Playbook",
          "url": "/playbook/buchhaltung-setup"
        }
      ],
      "description": "Lexoffice oder sevDesk verbinden. Rechnungen + USt automatisch synchronisieren."
    },
    "billbee-phase7-automatisierung": {
      "checklist": [
        "Email-Template 'Versand-Bestätigung' anpassen (Brand-Tone)",
        "Email-Template 'Lieferung erfolgt' anpassen",
        "Tracking-Updates auto-Push an Marketplaces (Amazon, eBay, Kaufland)",
        "Customer-Service-Inbox aktivieren (zentrale Multi-Marketplace-Inbox)",
        "Auto-Responses für häufige Fragen (Wo ist mein Paket, Retoure)",
        "Retoure-Workflow konfigurieren: Return-Label + Refund-Trigger",
        "SLA: < 24h erste Antwort auf Customer-Messages"
      ],
      "description": "Email-Templates + Tracking-Updates + Customer-Service-Inbox. Spart 5-10h/Woche manuelle Arbeit."
    },
    "billbee-phase8-test-golive": {
      "checklist": [
        "Amazon Test-Order: → Sync nach Billbee → Versand-Label → Rechnung → Buchhaltung",
        "eBay Test-Order: gleicher Workflow durchspielen",
        "Kaufland Test-Order: gleicher Workflow",
        "Eigener Shop Test-Order: gleicher Workflow",
        "Marketplace-Tracking-Update verifizieren (Sendung-Status in Amazon)",
        "Rechnung in Lexoffice/sevDesk: korrekt mit USt + Pflicht-Feldern",
        "Wenn alle 4 Tests grün: Live-Modus aktivieren",
        "Woche 1 nach Go-Live: täglich Order-Sync prüfen"
      ],
      "warning": "NICHT 'live schalten und sehen was passiert'. Test-Bestellungen sparen Tausende Euro Schaden bei fehlerhaftem Setup.",
      "description": "Vor Live-Modus: kompletten Workflow pro Marketplace durchspielen. Sonst stille Bugs in Live-Betrieb."
    },
    "billbee-routine": {
      "checklist": [
        "Wöchentlich: Bestand-Sync zwischen Lager + Marketplaces prüfen",
        "Wöchentlich: Out-of-Stock-Alerts checken + nachbestellen",
        "Wöchentlich: Customer-Service-Inbox abarbeiten (SLA < 24h)",
        "Monatlich: DATEV-Export für Steuerberater",
        "Monatlich: USt-VA-Daten exportieren",
        "Monatlich: Top-Slow-Mover identifizieren + Aktion (Reduzieren / Liquidieren)",
        "Quartalsweise: Pricing-Strategie pro SKU prüfen"
      ],
      "description": "Regelmäßige Pflege-Tasks. Ohne diese wird das System schleichend ungenau."
    },
    "repricer-amazon": {
      "checklist": [
        "Sellerlogic 50-150 €/Mon, regelbasiert, DACH-Standard",
        "BQool 80-300 €/Mon, KI-basiert, Top-Tier für >500 SKUs",
        "RepricerExpress ab 55 €/Mon, günstigster Einstieg",
        "Min-/Max-Preis je SKU setzen (niemals unter 5 % Marge)",
        "Buy-Box-Strategie wählen: aggressiv (Marktanteil) vs. profitabel (Marge)"
      ],
      "externalLinks": [
        {
          "label": "Sellerlogic (DACH-Standard)",
          "url": "https://www.sellerlogic.com"
        },
        {
          "label": "BQool (KI, global Top-Tier)",
          "url": "https://www.bqool.com"
        },
        {
          "label": "RepricerExpress (Einstieg)",
          "url": "https://repricerexpress.com"
        }
      ],
      "description": "Auf Amazon entscheidet die Buy-Box über 80 % der Verkäufe. Ohne Repricer verlierst du sie an Konkurrenten, die alle paar Minuten den Preis anpassen."
    },
    "versand-integration": {
      "checklist": [
        "Sendcloud 25-100 €/Mon, Standard, alle Carrier auf einer Plattform",
        "Shipcloud, DACH-Alternative, einfacheres Pricing",
        "DHL-Portal direkt, kostenlos, aber nur ein Carrier",
        "Versand-Label automatisch aus Billbee triggern (Webhook)",
        "Retouren-Labels separat einrichten (Pflicht für 14-Tage-Widerruf)"
      ],
      "externalLinks": [
        {
          "label": "Sendcloud (Standard, 30+ Carrier)",
          "url": "https://www.sendcloud.de"
        },
        {
          "label": "Shipcloud (Alternative)",
          "url": "https://www.shipcloud.io"
        },
        {
          "label": "DHL Geschäftskunden-Portal",
          "url": "https://www.deutschepost.de/de/g/geschaeftskundenportal.html"
        }
      ],
      "description": "Versand-Tool zentralisiert Carrier (DHL, Hermes, DPD, UPS) und automatisiert Label-Erstellung aus deiner Wawi."
    },
    "prep-center-returns": {
      "checklist": [
        "Self-Prep günstiger, aber Founder-Bottleneck, ab 500 Units/Mon outsourcen",
        "Prep-Center 1-3 € pro Unit (FBA-Label, Bundling, Polybag, Amazon-Anlieferung)",
        "ZenFulfillment + Prep-Center Germany, DACH-Top-Tier",
        "Returns-Workflow definieren: Marketplace-Return → Inspection → Restocking / Refurbishment",
        "Prep-Center übernehmen oft auch Retouren-Inspection (separat anfragen)"
      ],
      "externalLinks": [
        {
          "label": "ZenFulfillment (DACH-Top-Tier)",
          "url": "https://www.zenfulfillment.com"
        },
        {
          "label": "Prep-Center Germany",
          "url": "https://prep-center-germany.com"
        },
        {
          "label": "FBA-Prep-Service.com",
          "url": "https://www.fba-prep-service.com"
        }
      ],
      "description": "Prep-Center (3PL) übernimmt FBA-Vorbereitung, Wareneingang aus China, FBA-Label, Bundling, Anlieferung ans Amazon-Lager. Pflicht bei Import-Reseller-Modell oder Pan-EU-FBA."
    },
    "source-diversifikation": {
      "checklist": [
        "Großhandel DACH: Metro, Selgros, Globus C+C (für FMCG)",
        "B2B-Großhandel: Faire (Lifestyle), Ankorstore (Premium), Boutsy (DACH)",
        "Liquidation: Liquidation.com, BStock, Direct-Liquidation (Retoure-Paletten)",
        "Importe China: Alibaba (1688 für Inland-Preise), Made-in-China.com",
        "Importe Türkei: Trendyol-Wholesale, Direct-Sourcing in Istanbul",
        "Brand-Distributoren: direkt bei Marken-Großhändlern (höhere Margen, Approval nötig)",
        "Auctions: Aucto, GoIndustry-DoveBid für Industrie-Liquidation",
        "Min 3 parallele Quellen aufbauen, Single-Source = Existenz-Risiko"
      ],
      "description": "Reseller-Skalierung hängt an Source-Pipeline. Single-Source-Risiko vermeiden. 3-5 parallele Sourcing-Kanäle = Resilienz."
    },
    "amazon-arbitrage-tooling": {
      "checklist": [
        "Keepa als Foundation: Preis-History + BSR-History + Verkäufer-History bei jedem ASIN. Pflicht für jeden Amazon-Reseller (Chrome-Extension free, Pro 19 €/Mon)",
        "SellerAmp SAS: scannt ASIN → ROI / Marge / BSR-Trend / Eligibility-Check / Hazmat-Warnung in 1 Click. Sweet-Spot OA-Sourcing",
        "BuyBotPro (BBP): erweiterte Decision-Faktoren (Returns-Risk, IP-Komplexität, Brand-Restrictions, Sales-Estimate). Höhere Genauigkeit als SAS bei höherem Preis",
        "ProfitGo: DACH-Tool mit DE-Marketplace-Fokus, integriert Keepa + Buy-Box-Analyse + Marge-Rechner für DE-USt",
        "Tactical Arbitrage für Bulk-Sourcing: scannt ganze Online-Shops (Walmart, Target, OBI, MyToys) gegen Amazon, findet Arbitrage-Möglichkeiten automatisch",
        "Workflow OA: Source-Site → ASIN-Match via Keepa → SAS/BBP-Check → Kauf-Entscheidung in <30 sek pro Item",
        "Sellerboard für Profit-Tracking (zeigt echte Marge inkl. Returns + FBA-Fees + PPC + Storage)",
        "Eligibility-Check Pflicht vor Kauf: Brand-restricted? Hazmat? IP-Beschwerde-Historie? (BBP/SAS automatisieren das)"
      ],
      "externalLinks": [
        {
          "label": "Keepa (Preis/BSR-History, Pflicht)",
          "url": "https://keepa.com"
        },
        {
          "label": "SellerAmp SAS (OA/RA-Decision-Tool)",
          "url": "https://www.selleramp.com"
        },
        {
          "label": "BuyBotPro (BBP), OA-Sourcing",
          "url": "https://buybotpro.com"
        },
        {
          "label": "ProfitGo (DACH-Arbitrage-Tool)",
          "url": "https://profitgo.de"
        },
        {
          "label": "Tactical Arbitrage",
          "url": "https://tacticalarbitrage.com"
        },
        {
          "label": "Sellerboard (Profit-Tracking)",
          "url": "https://sellerboard.com"
        },
        {
          "label": "OAGenius (Bulk-OA)",
          "url": "https://oagenius.com"
        }
      ],
      "warning": "Ohne Keepa = Blindflug. Ohne Decision-Tool (SAS/BBP/ProfitGo) = 50-70 % schlechte Sourcing-Entscheidungen. Tool-Stack 60-90 €/Mon pflichtig für ernsthaftes Reseller-Business.",
      "description": "Online-Arbitrage (OA) + Retail-Arbitrage (RA)-Reseller scannen ASINs aus Großhandel/Liquidation und müssen schnell entscheiden: profitabel? Risiko? Sales-Velocity? Pflicht-Stack: Keepa + ein Decision-Tool (SAS / BBP / ProfitGo)."
    },
    "cashflow-inventar": {
      "checklist": [
        "Inventory-Turn: 4-12x/Jahr Ziel (höher = besser bei Reseller)",
        "Days-Inventory-Outstanding (DIO): < 60 Tage gesund, > 120 Tage Warnsignal",
        "ABC-Analyse: 80 % Cash in 20 % der SKUs (A-Items aggressiv stocken, C-Items abverkaufen)",
        "Slow-Mover-Strategy: Auto-Reduktion nach 90 Tagen + Liquidation nach 180 Tagen",
        "Trade-Credit: Lieferanten-Zahlungsziele 30-60 Tage verhandeln (Cash-Cycle-Hebel)",
        "Working-Capital-Linie bei Hausbank ab 100k Inventar-Wert"
      ],
      "externalLinks": [
        {
          "label": "→ Cashflow-Forecasting Playbook",
          "url": "/playbook/cashflow-forecasting"
        },
        {
          "label": "→ Buchhaltung-Setup Playbook",
          "url": "/playbook/buchhaltung-setup"
        }
      ],
      "description": "Reseller leben vom Cash-Cycle. Inventory-Turn (4-12x/Jahr) + Days-Inventory-Outstanding (DIO) sind Pflicht-KPIs."
    },
    "customer-stack-multichannel": {
      "checklist": [
        "**Multi-Marketplace-Helpdesk**: eDesk (Amazon + eBay + Kaufland + Shopify + Etsy, 60-300 €/Mon), Replyco (DACH-Fokus, 30-200 €/Mon), ChannelReply (US-fokussiert). Zentrale Inbox = Pflicht ab 30 Tickets/Tag",
        "**Auto-Response-Templates**: 80 % der Reseller-Tickets sind 'Where is my Order?', 'Returns Process', 'Defekt'. Vorgefertigte Macro-Responses lösen 50-70 % der Tickets in < 1 Min",
        "**SLA-Setup pro Marketplace**: Amazon < 24h (sonst Account-Health-Crash), eBay < 24h, Kaufland < 24h, eigener Shop < 48h",
        "**Reviews-Automation Amazon**: FeedbackFive / FeedbackWhiz für 'Request a Review'-Button automatisiert. Pflicht für Buy-Box + BSR-Boost",
        "**Reviews-Strategie Kaufland/eBay**: manuelle oder via eDesk automatisierte Bewertungsanfrage nach Lieferung",
        "**AMZAlert für Amazon-Hijacking-Schutz**: monitort Listing-Hijacker (andere Verkäufer auf deinen ASINs) + Suspicious-Activity-Alerts",
        "**Returns-Workflow-Tool**: Loop Returns (Premium, 90-500 €/Mon), AfterShip Returns (Mid-Market, 50-300 €/Mon), automatisiert Refund + Restocking + Customer-Communication",
        "**Returns-Reduction-Strategie**: Insert-Cards mit Setup-Manual + 'Kontaktiere uns vor Bewertung'-Karte. Reduziert sowohl Returns als auch negative Reviews 30-50 %",
        "**Suppliers-CRM (HubSpot Free)**: Lieferanten-Beziehungen tracken, Pricing-Historie, Order-Cycle, Quality-Issues, Verhandlungs-Notizen. Verhandlungs-Hebel bei nächster Order",
        "**Account-Health-Monitoring**: tägliches Dashboard pro Marketplace (Amazon Performance + eBay Seller Standards + Kaufland Performance-Score). Bei < 95 % SOFORT Action",
        "**Suspension-Recovery-Anwälte**: Riggio Legal (US-Top-Tier), Ecommerce Attorneys (DACH). Bei Account-Suspension 500-2k € Investment vs. 30-90 Tage Sales-Verlust"
      ],
      "externalLinks": [
        {
          "label": "eDesk (Multi-Marketplace-Helpdesk)",
          "url": "https://www.edesk.com"
        },
        {
          "label": "Replyco (Marketplace-Customer-Service)",
          "url": "https://www.replyco.com"
        },
        {
          "label": "ChannelReply (Multi-Channel-Support)",
          "url": "https://www.channelreply.com"
        },
        {
          "label": "FeedbackFive (Amazon-Reviews-Automation)",
          "url": "https://www.feedbackfive.com"
        },
        {
          "label": "FeedbackWhiz (Amazon-Reviews)",
          "url": "https://www.feedbackwhiz.com"
        },
        {
          "label": "AMZAlert (Hijacking-Schutz Amazon)",
          "url": "https://amzalert.com"
        },
        {
          "label": "Loop Returns (Returns-Management)",
          "url": "https://www.loopreturns.com"
        },
        {
          "label": "AfterShip Returns",
          "url": "https://www.aftership.com/returns"
        },
        {
          "label": "Gorgias (E-Commerce-Helpdesk)",
          "url": "https://www.gorgias.com"
        },
        {
          "label": "HubSpot CRM Free (Supplier-Relationship)",
          "url": "https://www.hubspot.com"
        }
      ],
      "extendedNotes": [
        "**Multi-Marketplace-Helpdesk-ROI**: zentrale Inbox spart 30-50 % CS-Zeit + verhindert verpasste SLAs auf einzelnen Marketplaces. Bei 100 Tickets/Tag × 5 Min/Ticket × 50 €/h = 41 €/Tag eingespart = 1.250 €/Mon.",
        "**Reviews-Automation Amazon-ROI**: Standard-Customer-Review-Rate 1-2 %, mit FeedbackFive 5-10 %. Bei 1.000 Orders/Mon × +50 Reviews = direkte BSR-Verbesserung + Buy-Box-Boost.",
        "**Loop Returns vs. Manual**: Self-Service-Returns-Portal reduziert Support-Tickets 40-60 % + erhöht Customer-Satisfaction trotz Return.",
        "**Account-Suspension-Realität**: Reseller ohne Multi-Marketplace-Diversifikation = Existenz-Risiko bei Amazon-Suspension. Bei 80 %+ Revenue von 1 Marketplace = sofort Diversifikation starten."
      ],
      "description": "Reseller skaliert mit Multi-Marketplace-Customer-Support-Tools (eDesk, Replyco), automatisierten Reviews-Anfragen, sauberem Returns-Workflow. Account-Health-Score pro Marketplace hängt direkt davon ab."
    },
    "pitfalls": {
      "warning": "Reseller-Margen sind dünn, ein Fehler kann ganze Jahres-Marge fressen.",
      "extendedNotes": [
        "**Pitfall 1**: Kleinunternehmer-Status gewählt → 19 % Vorsteuer-Verlust = oft unprofitabel",
        "**Pitfall 2**: Single-Marketplace-Risiko (nur Amazon) → Account-Suspend = Existenz weg",
        "**Pitfall 3**: Über-Inventarisierung im Launch → Cash-Flow-Trap, Liquidations-Verluste 30-50 %",
        "**Pitfall 4**: OSS vergessen / falsch → BZSt-Strafverfahren bei Aufdeckung",
        "**Pitfall 5**: Verpackungs-Lizenz (LUCID) vergessen → Bußgeld + Marketplace-Block",
        "**Pitfall 6**: Marken-Verletzung (Plagiate, falsche Marken-Listings) → Markenrechts-Klage + Account-Suspend",
        "**Pitfall 7**: Konzentration auf 1-2 Lieferanten → Source-Disruption killt Pipeline",
        "**Pitfall 8**: Buchhaltung-Vernachlässigung → Steuer-Nachforderung am Jahresende"
      ],
      "description": "Häufigste Reseller-Crashes. Vermeidung erspart Cash-Crunches + Account-Bans."
    }
  },
  "agency-services-setup": {
    "fit-check": {
      "checklist": [
        "Solo-Freelance: max Stunden-Verkauf, Cap bei 200-300k €/Jahr (1 Person × Hour-Rate)",
        "Agency: Team-skalierbar, aber Operations-komplex (Hiring, PM, QC)",
        "Productized-Service: standardisierte Pakete + Subscription, SaaS-ähnliche Skalierung",
        "Lifestyle-Business vs. Skalieren-zu-Exit klar entscheiden",
        "Service-Mix: 70 % Service + 30 % Productized als typischer Hybrid-Weg"
      ],
      "externalLinks": [
        {
          "label": "→ Brand-Owner-Setup als Alternative",
          "url": "/playbook/brand-owner-d2c-setup"
        },
        {
          "label": "→ B2B-SaaS-Spezifika (für SaaS-Pivot)",
          "url": "/playbook/b2b-saas-spezifika"
        }
      ]
    },
    "rechtsform": {
      "checklist": [
        "Einzelunternehmen + Freiberufler-Status für Solo-Beratung/Coaching/Software (§18 EStG)",
        "UG für Bootstrap-Agency mit Haftungs-Schutz (ab 1 € Stammkapital, realistisch 5-10k)",
        "GmbH ab 200k+ Umsatz oder Enterprise-Kunden (Trust-Signal)",
        "Mischtätigkeit beachten: Software-Entwicklung (Freiberuf) + Online-Marketing (Gewerbe) → Abfärbetheorie"
      ],
      "externalLinks": [
        {
          "label": "→ Einzelunternehmen-Gründung Playbook",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ UG-Gründung Playbook",
          "url": "/playbook/ug-gruendung"
        },
        {
          "label": "→ GmbH-Gründung Playbook",
          "url": "/playbook/gmbh-gruendung"
        }
      ]
    },
    "service-vertraege": {
      "checklist": [
        "Werkvertrag (§631 BGB): klar definierter Erfolg, z.B. Logo, Website, App",
        "Dienstvertrag (§611 BGB): Zeit-/Beratungs-Leistung ohne fixiertes Ergebnis",
        "AGB für Service-Business (mind. 6-10 Seiten): Leistungsumfang, Vergütung, Mitwirkungspflichten, Haftung, Kündigung",
        "NDA-Template für Pre-Sales-Phase (gegenseitig)",
        "Auftragsbestätigung mit klarem Scope, Pricing, Timeline, Out-of-Scope-Liste",
        "Change-Request-Prozess vertraglich definieren (Zusatzkosten bei Scope-Erweiterung)",
        "Nutzungsrechte/IP-Klauseln: Wer hält IP nach Projekt-Abschluss?",
        "Zahlungsziele: 50/50, Milestones, oder Net-14/30 (Cashflow-Hebel)"
      ],
      "warning": "Falscher Vertragstyp = Erfolg-/Honorar-Streit. Werkvertrag bei nicht-erreichtem Erfolg = kein Honorar."
    },
    "pricing-modelle": {
      "checklist": [
        "Hour-Rate-Berechnung: Ziel-Brutto-Jahres-Einkommen × 1,4 / 1.200 Billable-Hours = Hour-Rate",
        "Project-Pricing: 50 % Margin-Buffer auf Estimate (Scope-Creep-Schutz)",
        "Retainer-Pricing: 3 Pakete (Starter/Growth/Enterprise) mit klarem Wert-Differential",
        "Annual-Discount für Retainer (10-23 % bei Jahres-Vertrag), Cashflow-Boost"
      ],
      "extendedNotes": [
        "**Hour-Rate** (Stunden-Verkauf): einfach + transparent, aber Skalierungs-Cap. Sweet-Spot 80-200 €/h DACH, 150-400 € Senior, 500+ € Top-Specialist.",
        "**Project-Fixed-Price**: Risiko liegt bei dir (Scope-Creep), aber Margen-Hebel wenn effizient. Sweet-Spot 5-100k pro Projekt.",
        "**Retainer**: monatliche Pauschale für definierte Leistung. Beste Skalierungs-Form: Cashflow planbar, höherer Lifetime-Value. Sweet-Spot 1-15k €/Mon.",
        "**Performance-Based**: % von Revenue/Result (z.B. 10 % vom generierten Ad-ROAS). High-Upside aber Cashflow-volatil + schwierig zu auditen.",
        "**Hybrid-Modelle**: Setup-Fee + Retainer (häufigster Agency-Standard) oder Retainer + Performance-Bonus."
      ],
      "description": "Pricing-Modell entscheidet über Skalierbarkeit. Hour-Rate = einfach aber Cap. Project = mittel. Retainer = recurring + planbar. Performance = high-upside aber Risiko."
    },
    "pm-stack": {
      "checklist": [
        "PM-Tool: Notion (flexibel, Wiki + Docs), Linear (Tech-Stack), Asana (Standard-Agency), ClickUp (All-in-One)",
        "Time-Tracking: Toggl Track, Harvest, Clockify (Free). Pflicht für Hour-Based + Project-Audit",
        "Client-Portal: Notion / Plutio / Bonsai für Client-Visibility (Updates, Files, Invoices)",
        "Communication: Slack mit Client-Channels (oder Teams je Kunde)",
        "Sales-CRM: Pipedrive / HubSpot ab 5+ aktive Leads",
        "Invoicing: sevDesk / Lexoffice / Bonsai für Recurring-Invoicing"
      ],
      "externalLinks": [
        {
          "label": "Notion (PM + Wiki + Docs)",
          "url": "https://www.notion.so"
        },
        {
          "label": "Linear (Tech-Agencies)",
          "url": "https://linear.app"
        },
        {
          "label": "Asana",
          "url": "https://asana.com"
        },
        {
          "label": "ClickUp",
          "url": "https://clickup.com"
        },
        {
          "label": "Toggl Track (Time-Tracking)",
          "url": "https://toggl.com/track"
        },
        {
          "label": "Harvest",
          "url": "https://www.getharvest.com"
        },
        {
          "label": "Slack",
          "url": "https://slack.com"
        }
      ],
      "description": "Service-Business = Projekte + Stunden + Communication. Tool-Stack entscheidet über Skalierbarkeit ab 5+ parallelen Projekten."
    },
    "subunternehmer": {
      "checklist": [
        "Werkvertrag schriftlich (klare Werkdefinition + Eigenverantwortlichkeit)",
        "Subunternehmer-Pool aufbauen (3-5 pro Skill-Set)",
        "Maximale Abhängigkeit: nie > 5/6 deiner Aufträge an 1 Subunternehmer",
        "Eigenes Equipment + Office-Address des Subunternehmers verifizieren",
        "Statusfeststellungs-Verfahren bei DRV bei Zweifelsfällen"
      ],
      "warning": "Scheinselbstständigkeit-Aufdeckung = Nachzahlung 4-Jahre-Sozialversicherungs-Beiträge + Strafverfahren. Existenzbedrohend.",
      "extendedNotes": [
        "**Scheinselbstständigkeit-Indikatoren**: > 5/6 Umsatz von 1 Auftraggeber, fester Arbeitsort beim Auftraggeber, Weisungsgebundenheit, eingegliedert in Auftraggeber-Organisation",
        "**Werkvertrag richtig**: konkretes Werk (Logo, Website, Modul) statt Stunden-basiert, Selbstbestimmung der Arbeitszeit, eigenes Equipment, mehrere Auftraggeber",
        "**Statusfeststellungs-Verfahren bei DRV**: vor Engagement schriftlich klären (kostenfrei), gibt rechtliche Sicherheit",
        "**Best-Practice**: Freelancer haben mehrere Kunden + GbR/Einzelunternehmen-Status + eigene Office-Infrastruktur"
      ],
      "description": "Skalierungs-Hebel = Freelancer einsetzen. ABER Scheinselbstständigkeit-Risiko (DRV) bei langfristiger 1-Klienten-Beziehung. Werkvertrag richtig strukturieren."
    },
    "acquisition": {
      "checklist": [
        "Outbound: Apollo.io / Lemlist / Instantly für Cold-Email-Sequenzen",
        "LinkedIn-Outreach (Sales Navigator + Personalisierung)",
        "Referrals: explicit-asking-prozess + Referral-Bonus (5-15 % vom ersten Auftrag)",
        "Inbound: Content-Marketing (Blog, YouTube, LinkedIn-Posts), langfristig günstigster Channel",
        "Case-Studies + Social-Proof (Logos + Quotes + Numbers)",
        "Niche-Positioning: 'Marketing für DACH-D2C-Brands' > 'Marketing-Agency'",
        "Outbound-Volume: 50-100 personalisierte Mails/Tag = realistische Skalierung für 1-Person-Sales",
        "Conversion-Funnel: Email → Discovery-Call → Proposal → Signed-Contract (typisch 2-5 % vom Cold-Lead)"
      ],
      "description": "Service-Business-Acquisition braucht 3-Channel-Mix: Outbound (kontrolliert + skalierbar), Referrals (höchste Conversion), Inbound (langfristig günstiger)."
    },
    "skalierung-hiring": {
      "checklist": [
        "Phase-1 Productize: 3-5 Standard-Pakete mit fixem Pricing + Scope",
        "Phase-2 Hiring: erst Account-Manager (Customer-Success), dann Specialists",
        "Hiring-Sequenz: Senior > Junior (Senior bringen sofort Output, Junior brauchen Mentoring)",
        "Phase-3 Spin-Off: Productized-Service (z.B. 'PPC-Done-For-You' Subscription) oder SaaS",
        "Org-Struktur ab 5+ Mitarbeitern: Pods (Account-Lead + Specialists) statt Funktion"
      ],
      "externalLinks": [
        {
          "label": "→ Hiring erste 10 Playbook",
          "url": "/playbook/hiring-erste-10"
        },
        {
          "label": "→ B2B-SaaS-Spezifika (SaaS-Pivot)",
          "url": "/playbook/b2b-saas-spezifika"
        }
      ],
      "description": "Agency-Skalierung in 3 Phasen: 1) Productize (standardisierte Pakete), 2) Hiring (Team aufbauen), 3) Sub-Brands oder Spin-Off in Productized-Service / SaaS."
    },
    "crm-sales-stack": {
      "checklist": [
        "**CRM-Wahl für Agency**: HubSpot CRM Free (Standard für Start, free bis ~1k Contacts), Pipedrive (Pipeline-fokussiert, 14-99 €/Mon), Close (Inside-Sales-fokussiert, 49-149 $/Mon), Folk/Attio (modern, für Tech-Agencies)",
        "**Pipeline-Setup**: Stages Lead → MQL → SQL → Discovery → Demo → Proposal → Negotiation → Closed-Won/Lost. Probabilities pro Stage definieren für Forecasting",
        "**Outbound-Stack**: Apollo.io (Data + Outbound, 49-119 $/Mon, 250M Leads-DB), Lemlist (Cold-Email + Personalisierung), Instantly (mit Inbox-Warmup gegen Spam), Smartlead (Premium-Skalierung), Clay (Data-Enrichment + Workflows)",
        "**Cold-Email-Setup**: 3-5 Inbox-Domains (verschiedene Domains für Skalierung), Inbox-Warmup 2-4 Wochen vor Senden, Personalisierung mit Clay/Lemlist, max 50-100 Mails/Inbox/Tag",
        "**LinkedIn Sales Navigator** (für B2B): Premium-Plan 100 €/Mon, Filter nach Industry/Role/Company-Size + InMails. Sweet-Spot für B2B-Mid-Market-Outbound",
        "**Proposal-Tools**: PandaDoc (Standard, 19-49 $/Mon, E-Sign + Templates + Tracking), DocSend (Tracking-fokussiert), Proposify, Better Proposals. Closing-Rate +20-40 % mit professionellem Proposal vs. PDF",
        "**Discovery-Call-Booking**: Calendly (Standard, 12-20 €/Mon), Cal.com (Open-Source, kostenlos), SavvyCal (Premium-UX). Reduce-Friction für Sales-Calls",
        "**Invoice-Stack DACH**: sevDesk (DACH-Standard, 9-55 €/Mon, GoBD-konform), Lexoffice, Easybill, Bonsai (Freelance-fokussiert international)",
        "**Recurring-Invoicing für Retainer**: Stripe Billing (Standard, 0,5 % zusätzlich), HoneyBook (Service-Business-spezifisch), Bonsai. Auto-Charge für Retainer-Clients = Cashflow-Stabilität",
        "**Proposal-zu-Contract-Workflow**: Proposal in PandaDoc → E-Signature → automatisch Pipeline-Stage in CRM updates → automatisch erste Invoice via Stripe Billing",
        "**Sales-Reporting**: monatliches Dashboard, Pipeline-Value, Conversion-Rate pro Stage, Average-Deal-Size, Sales-Cycle-Length, Win-Rate. Forecast 3-Monate basierend auf Pipeline × Probability",
        "**Time-to-Cash-Hebel**: Net-14 statt Net-30 verhandeln, 50/50 Anzahlung-vs-Final, Auto-Charge für Retainer. Schneller Cashflow = Skalierungs-Hebel"
      ],
      "externalLinks": [
        {
          "label": "HubSpot CRM (Free + Paid)",
          "url": "https://www.hubspot.com"
        },
        {
          "label": "Pipedrive (Sales-Pipeline)",
          "url": "https://www.pipedrive.com"
        },
        {
          "label": "Close (Inside-Sales-CRM)",
          "url": "https://close.com"
        },
        {
          "label": "Salesforce (Enterprise)",
          "url": "https://www.salesforce.com"
        },
        {
          "label": "Folk (Modern-CRM)",
          "url": "https://folk.app"
        },
        {
          "label": "Attio (CRM für Tech-Agencies)",
          "url": "https://attio.com"
        },
        {
          "label": "Apollo.io (Outbound + Data)",
          "url": "https://www.apollo.io"
        },
        {
          "label": "Lemlist (Cold-Email)",
          "url": "https://www.lemlist.com"
        },
        {
          "label": "Instantly (Cold-Email + Inbox-Warmup)",
          "url": "https://instantly.ai"
        },
        {
          "label": "Smartlead (Cold-Email-Premium)",
          "url": "https://www.smartlead.ai"
        },
        {
          "label": "Clay (Data-Enrichment + Outbound)",
          "url": "https://www.clay.com"
        },
        {
          "label": "PandaDoc (Proposal + E-Sign)",
          "url": "https://www.pandadoc.com"
        },
        {
          "label": "DocSend (Tracking + Proposals)",
          "url": "https://www.docsend.com"
        },
        {
          "label": "Proposify",
          "url": "https://www.proposify.com"
        },
        {
          "label": "Better Proposals",
          "url": "https://betterproposals.io"
        },
        {
          "label": "Bonsai (Freelance-All-in-One)",
          "url": "https://www.hellobonsai.com"
        },
        {
          "label": "Stripe Billing (Recurring-Invoicing)",
          "url": "https://stripe.com/billing"
        },
        {
          "label": "HoneyBook (Service-Business-CRM)",
          "url": "https://www.honeybook.com"
        },
        {
          "label": "sevDesk (DACH Invoice + Buchhaltung)",
          "url": "https://sevdesk.de"
        },
        {
          "label": "Calendly (Booking)",
          "url": "https://calendly.com"
        },
        {
          "label": "Cal.com (Open-Source-Booking)",
          "url": "https://cal.com"
        }
      ],
      "warning": "Agency ohne CRM + Sales-Process verlässt sich auf Referrals = unprognostizierbare Skalierung. Mit Pipeline-Setup + Outbound-Channel = 3-5x Revenue-Hebel ohne mehr Founder-Stunden.",
      "extendedNotes": [
        "**CRM-ROI**: ohne CRM verliert Agency typisch 30-50 % Leads durch verpasste Follow-Ups. HubSpot Free + saubere Pipeline = +20 % Win-Rate = +20 % Revenue ohne mehr Sales-Aufwand.",
        "**Cold-Email-Realität DACH 2026**: 0,5-2 % Reply-Rate von Cold-Email, 10-23 % zu Discovery-Call, 30-50 % zu Proposal, 30-50 % Close = 0,03-0,2 % Conversion vom Cold-Lead zu Customer. Volumen-Game.",
        "**Apollo + Lemlist + Smartlead Stack**: Apollo für Data-Sourcing, Lemlist für Personalisierung, Smartlead für Skalierung (Multi-Inbox-Rotation). Sweet-Spot für Mid-Market-Outbound.",
        "**Proposal-Closing-Rate**: 'PDF-per-Email'-Proposal hat 20-30 % Close-Rate. PandaDoc/Proposify mit Tracking + Templates + E-Sign hat 50-70 % Close-Rate. Direkter Hebel.",
        "**Stripe Billing für Retainer**: Auto-Charge eliminiert 'Forgot-to-Pay'-Cashflow-Verzögerung. Spart 5-10 Tage Days-Sales-Outstanding pro Retainer.",
        "**HoneyBook vs. Bonsai**: HoneyBook (US-Standard, Wedding/Creative-Heavy), Bonsai (Freelance-All-in-One inkl. Verträge + Invoicing + CRM). Für DACH-Agency oft Bonsai + sevDesk Kombination."
      ],
      "description": "Agency-Skalierung hängt an Sales-Predictability. CRM (HubSpot, Pipedrive, Close) tracked Pipeline, Outbound-Tools (Apollo, Lemlist, Instantly) skalieren Lead-Gen, Proposal-Tools (PandaDoc) schließen Deals, Invoice-Stack automatisiert Cashflow."
    },
    "pitfalls": {
      "warning": "Agencies sterben meist an Cashflow + Founder-Burnout, nicht an Markt-Mangel.",
      "extendedNotes": [
        "**Pitfall 1**: Hour-basiertes Pricing zu lange behalten → Skalierungs-Cap bei Founder-Auslastung",
        "**Pitfall 2**: Scope-Creep ohne Change-Request-Prozess → Margen verschwinden",
        "**Pitfall 3**: 1-Klienten-Konzentration > 30 % Revenue → Existenz-Risiko bei Kündigung",
        "**Pitfall 4**: Scheinselbstständigkeit bei Freelancern → DRV-Nachzahlung 4 Jahre",
        "**Pitfall 5**: Hiring Junior statt Senior → Mentoring-Aufwand killt Founder-Bandwidth",
        "**Pitfall 6**: Kein Time-Tracking → keine echte Profitabilitäts-Analyse pro Projekt",
        "**Pitfall 7**: Net-30/60-Zahlungsziele bei großen Kunden → Cashflow-Druck (Factoring erwägen)",
        "**Pitfall 8**: Founder bleibt im Day-to-Day-Delivery → keine Skalierung über 500k €/Jahr möglich"
      ],
      "description": "Häufigste Agency-Crashes 2024-26."
    }
  },
  "creator-influencer-setup": {
    "fit-check": {
      "checklist": [
        "Hobby-Schwelle: < 410 €/Jahr Einnahmen UND < 256 €/Jahr Gewinn = steuerbegünstigt",
        "Über Hobby-Schwelle: Anmeldung Pflicht (Gewerbe oder Freiberuf)",
        "Künstlerisch-publizistische Tätigkeit (§18 EStG): Journalismus, Schriftsteller, Künstler → Freiberuf möglich",
        "Reine Werbe-Influence ohne künstlerische Komponente → Gewerbe (Abfärbetheorie!)",
        "Mischtätigkeit (z.B. Fashion-Blog + Sponsoring): meist Gewerbe wegen Abfärbung"
      ],
      "extendedNotes": [
        "**Künstlersozialkasse (KSK)**: bei publizistischer/künstlerischer Tätigkeit (Schreiben, Foto, Video) = günstigere SV-Beiträge möglich (50 % Zuschuss).",
        "**Abfärbetheorie-Falle**: 1 € Werbeeinnahme bei sonst freiberuflicher Tätigkeit → ALLES wird gewerblich. Lösung: separate GbR / 2 Tätigkeiten."
      ]
    },
    "rechtsform-steuer": {
      "externalLinks": [
        {
          "label": "→ Einzelunternehmen-Gründung Playbook (später)",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ ELSTER FsE Playbook (später)",
          "url": "/playbook/elster-fse-fillout"
        }
      ],
      "warning": "Gewerbe zu früh anmelden = Quartals-USt-VA-Pflicht + ESt-Erklärung + IHK-Beiträge (50-300 €/Jahr) + Buchhaltungs-Aufwand, auch bei 0 € Umsatz. Erst anmelden wenn konstante Einnahmen >300 €/Mon stabil sind.",
      "extendedNotes": [
        "**Phase 0, Test-Phase (0-12 Monate)**: Content posten + Reichweite aufbauen. KEINE Anmeldung. Keine Sponsoring-Verträge unterschreiben. Keine Affiliate-Links setzen die echte Provision generieren > 100 €/Jahr.",
        "**Hobby-Schwelle §22 EStG**: bis 410 €/Jahr Einnahmen + 256 €/Jahr Gewinn = steuerbegünstigt + keine Anmeldung nötig (Nebeneinkünfte-Freigrenze).",
        "**Erste reale Einnahmen (> 100 €/Mon konstant)**: jetzt Excel/Sheets-Tracking starten, alle Einnahmen + Ausgaben dokumentieren (Equipment, Software, Reise, Anteilig Internet/Strom). NICHT noch anmelden.",
        "**Anmelde-Trigger**: 6+ Monate konstante Einnahmen > 300-500 €/Mon ODER 1. großer Sponsoring-Deal mit Vertrag ODER ersten YouTube-Auszahlung > 100 €. Dann ELSTER-FsE einreichen.",
        "**Rechtsform-Wahl im FsE**: Einzelunternehmen Standard (kostet 0-50 € Gewerbeanmeldung). GmbH erst ab 100k € Gewinn/Jahr oder Haftungs-Risiko. NICHT voreilig GmbH gründen.",
        "**Kleinunternehmer-Regel §19 UStG**: bis 25k €/Jahr ankreuzen, keine USt-VA-Pflicht. ABER: für Creator OFT besser Regelbesteuerung (Equipment-Vorsteuer-Abzug = Kamera/Software/Studio-Setup). Strategie individuell prüfen.",
        "**Rückwirkende Anmeldung**: FA erlaubt rückwirkende Anmeldung bis 12 Monate. Falls du JETZT erst merkst dass schon seit Monaten Einnahmen flossen → Beleg-Sammlung + dann Anmeldung mit korrektem Tätigkeits-Beginn.",
        "**Was NIE riskieren**: keine Werbe-Einnahmen ohne #Werbung-Kennzeichnung (Abmahn-Risiko 1-5k €). Sponsoring-Anfragen vor Anmeldung höflich ablehnen ODER ausschließlich PR-Sample-Basis (kein Geld)."
      ]
    },
    "werbekennzeichnung": {
      "checklist": [
        "Standard-Workflow: jede Kooperation = #Werbung TOP der Caption (vor 'Mehr anzeigen')",
        "Plattform-Tools nutzen (Bezahlte Partnerschaft / Branded Content Toggle)",
        "PR-Samples ohne Verpflichtung: trotzdem #Werbung kennzeichnen (Vorsorge)",
        "Affiliate-Links: #Werbung + Hinweis 'Affiliate-Link' (Provision)",
        "Eigene Produkte: #Werbung nicht nötig wenn klar erkennbar (eigener Shop verlinkt)",
        "Wettbewerbszentrale-Watch: kontrolliert aktiv DACH-Influencer"
      ],
      "warning": "Werbekennzeichnung-Verstoß = Abmahnung durch Wettbewerbszentrale (1-5k €) ODER Mit-Konkurrenten (5-20k €). Häufiger Fall.",
      "extendedNotes": [
        "**Pflicht-Hashtags** (Top der Caption, NICHT versteckt): #Werbung, #Anzeige, #Ad, oder Plattform-Tools (Instagram 'Bezahlte Partnerschaft')",
        "**Auch bei**: Affiliate-Links, Gratis-Produkte (PR-Sample), Reise-Einladungen, Event-Tickets, Code-Discounts",
        "**Ausnahme**: rein redaktionelle Erwähnung ohne Gegenleistung (selten, meist liegt Gegenleistung vor)",
        "**Plattform-Spezifika**: Instagram 'Bezahlte Partnerschaft' Tag NICHT Ersatz für #Werbung in Caption, beides nötig",
        "**TikTok**: 'Branded Content' Toggle aktivieren + #Werbung in Caption",
        "**YouTube**: 'Bezahlte Werbung' im Video-Manager + Werbung-Hinweis in ersten 5 Sekunden"
      ]
    },
    "kleinunternehmer-equipment": {
      "externalLinks": [
        {
          "label": "→ Kleinunternehmer Playbook",
          "url": "/playbook/kleinunternehmer"
        }
      ],
      "extendedNotes": [
        "**Beispiel**: Sony A7IV Kamera 2.500 € brutto. Mit Regelbesteuerung: 2.100 € netto-Kosten (+ Vorsteuer-Erstattung). Mit KU: 2.500 € Kosten. Differenz 400 € = 4-5 Monate KU-Vorteil weg.",
        "**Wann KU dennoch sinnvoll**: pure B2C-Creator ohne Equipment-Investments (z.B. iPhone-Only-Content) UND geringe Einnahmen < 25k.",
        "**Strategie**: erste 1-2 Jahre Regelbesteuerung (Equipment-Vorsteuer + Reisen + Software). Wechsel zu KU später NICHT möglich (5-Jahre-Bindung an Regelbesteuerung)."
      ],
      "description": "Kleinunternehmer = kein Vorsteuer-Abzug. Bei 5-15k € Equipment-Setup = 950-2.850 € verlorene Vorsteuer. Regelbesteuerung oft sinnvoller."
    },
    "sponsoring-vertraege": {
      "checklist": [
        "Leistungsumfang klar (3 Posts + 2 Stories + 1 Reel, Kampagnen-Zeitraum, Hashtags)",
        "Vergütung + Zahlungsziel (Net-14 statt Net-30/60 verhandeln)",
        "Usage-Rights klar begrenzen (z.B. 6 Monate organisch, dann End-of-Use)",
        "Buy-Out für Paid-Ads-Nutzung separat (Brand zahlt extra wenn Content in Ads verwendet)",
        "Exklusivitäts-Klausel: keine Konkurrenz-Sponsorings für X Monate (gegen Aufpreis)",
        "Approval-Prozess: max 2 Revision-Runden, dann Aufpreis pro Zusatz-Revision",
        "Posting-Termine fix definiert (Brand kann nicht beliebig verschieben)",
        "Cancellation-Klausel: Anzahlung-50% non-refundable bei Kündigung",
        "IP-Bilder/Videos: bleiben beim Creator (Brand bekommt Lizenz, nicht Eigentum)"
      ],
      "warning": "Häufiger Fehler: Brand verwendet Content nach Kampagnen-Ende WEITER. Ohne explizite Usage-Right-Begrenzung = unbegrenzte Nutzung möglich.",
      "description": "Brand-Deals = Vertragspflicht. Templates für IP-Klauseln, Buy-Out, Exklusivität, Usage-Rights, Dispute-Resolution."
    },
    "plattform-stack": {
      "checklist": [
        "Primary-Plattform (Volumen-Treiber): TikTok für Gen-Z/Mass, Instagram für DACH-Mid-Age, YouTube für Long-Form",
        "Secondary-Plattform (Diversification): mind. 1 weitere für Account-Ban-Schutz",
        "Email-Liste (Owned-Audience!): Beehiiv / ConvertKit / Substack, Plattform-unabhängig",
        "Cross-Posting: Repurpose.io, Metricool, Buffer für Multi-Plattform-Distribution",
        "Analytics: native Plattform-Analytics + Metricool für Cross-Plattform-Übersicht",
        "Owned-Channel ab Tag 1 (Newsletter, Discord, Telegram), Plattform-Risiko-Hedge"
      ],
      "description": "Multi-Plattform-Strategie spreitet Risiko (Algorithmus-Changes, Account-Bans). Sweet-Spot 2-3 Plattformen vertikal + 1-2 horizontal."
    },
    "affiliate-setup": {
      "checklist": [
        "Awin: DACH-Network mit 1.000+ Brands (Conversion 1-15 %, Commission 3-30 %)",
        "Amazon PartnerNet: niedrigste Commission (1-10 %) aber höchste Conversion",
        "Direct-Affiliate mit Brands: oft 15-50 % Commission (höher als Networks)",
        "Tracking: UTM-Parameter + Landingpages mit Affiliate-Disclaimer",
        "Werbekennzeichnung: 'Affiliate-Link' + #Werbung Pflicht",
        "Geo-Compliance: deutsche Brands für DACH-Audience (Steuer-Tracking + Trust)"
      ],
      "externalLinks": [
        {
          "label": "Awin (DACH-Network)",
          "url": "https://www.awin.com"
        },
        {
          "label": "Tradedoubler",
          "url": "https://www.tradedoubler.com"
        },
        {
          "label": "Amazon PartnerNet",
          "url": "https://partnernet.amazon.de"
        },
        {
          "label": "ShareASale (US)",
          "url": "https://www.shareasale.com"
        },
        {
          "label": "Impact (Premium)",
          "url": "https://impact.com"
        }
      ],
      "description": "Affiliate = recurring Revenue ohne Brand-Vertrag. Top-Networks für DACH: Awin, Tradedoubler, Amazon-PartnerNet. Direct-Affiliate mit Brands oft höhere Commissions."
    },
    "steuer-pitfalls-creator": {
      "warning": "FA betrachtet Geschenke + PR-Samples als geldwerte Leistung = steuerpflichtig. Häufige Nachzahlung bei Betriebsprüfungen.",
      "extendedNotes": [
        "**Geschenke / PR-Samples > 60 € Wert**: müssen als Einnahme verbucht werden (geldwerter Vorteil)",
        "**PR-Reisen + Events**: kompletter Wert (Flug + Hotel + Verpflegung) = Einnahme bei Brand-Event-Einladung",
        "**Equipment-Geschenke**: > 800 € → AfA-Pflicht (Abschreibung über Nutzungsdauer)",
        "**Affiliate-Provisionen aus dem Ausland**: USt-Reverse-Charge (B2B EU) oder USt-Pflicht (DE)",
        "**Plattform-Auszahlungen aus Ausland**: TikTok/YouTube USA-Quellensteuer (5-30 % je nach DBA-Status), DBA-Antrag stellen",
        "**Non-Cash-Provisionen** (Free-Products als Affiliate-Reward): zum Marktwert als Einnahme buchen"
      ],
      "description": "Creator-spezifische Steuer-Fallen: Geschenke = Einnahmen, PR-Reisen = Einnahmen, Equipment-Geschenke = AfA-Pflicht."
    },
    "skalierung-creator": {
      "checklist": [
        "Eigene Brand launchen (Top-Skalierung): Hautpflege, Apparel, Supplements je Audience",
        "Online-Kurse / Membership (Knowledge-Business): höhere Margen als Sponsoring",
        "Paid-Media-Buying mit eigenem UGC-Content: Skaliert über organisches Reach hinaus",
        "Media-Company-Aufbau: mehrere Kanäle + Mitarbeiter-Creator (Vorbild: Joe Rogan, MrBeast)"
      ],
      "externalLinks": [
        {
          "label": "→ Brand-Owner-Setup (eigene Brand)",
          "url": "/playbook/brand-owner-d2c-setup"
        },
        {
          "label": "→ Coach-Experte-Setup (Online-Kurse)",
          "url": "/playbook/coach-experte-setup"
        },
        {
          "label": "→ Performance-Marketing-Stack",
          "url": "/playbook/performance-marketing-stack"
        }
      ],
      "description": "Creator-Skalierung jenseits Sponsorings: eigenes Produkt (Brand, Course, Membership) + Paid-Media-Buying mit eigenem Content."
    },
    "creator-business-stack": {
      "checklist": [
        "**Brand-CRM für Sponsoring-Pipeline**: Notion (kostenlos, anpassbar), Airtable (DB-fähig), HubSpot CRM Free (klassisch), Influence.co (Creator-spezialisiert). Tracking: Brand-Name, Contact, Deal-Stage, Pricing, Past-Collabs, Next-Touchpoint",
        "**Pipeline-Stages Creator**: Inbound-Inquiry → Discovery-Call → Pricing-Proposal → Contract-Signed → Content-in-Production → Posted → Invoice-Sent → Paid",
        "**Content-Production-Stack**: CapCut Pro (Mobile-Editing Standard, 8 €/Mon), Adobe Premiere Pro (Profi, 24 €/Mon), DaVinci Resolve (Free, sehr mächtig), Descript (AI-Editing + Transcription für Podcasts/Videos)",
        "**AI-Content-Tools**: Eleven Labs (Voice-Cloning), RunwayML (Video-AI), Midjourney (Image-AI), Suno (Music-AI). Sweet-Spot für Variations + Background-Music",
        "**Stock-Music + Stock-Footage**: Epidemic Sound (15 $/Mon, beste Quality), Artlist (199 $/Jahr), Storyblocks (15-30 $/Mon). Pflicht für Copyright-safe Content",
        "**Email-Liste als Owned-Audience (Pflicht!)**: Beehiiv (Newsletter + Built-in Monetization via Ads + Paid-Subs), Substack (Paid-Subs-fokussiert), ConvertKit/Kit (Creator-Email-Standard), Brevo (DACH-günstig)",
        "**Newsletter-Monetization-Modelle**: Beehiiv Ad-Network (Auto-Ads in Newsletter, 5-15 $/CPM), Paid-Subscriptions (Substack/Beehiiv), Sponsorships in Newsletter (direkt verkauft 100-2.000 € pro Issue)",
        "**Analytics-Stack**: Metricool (Multi-Plattform Standard, 18-89 €/Mon), Iconosquare (Insta + TikTok-Fokus), Later (Insta-Schwerpunkt), Buffer (Cross-Posting + Analytics)",
        "**Cross-Posting-Workflow**: Repurpose.io (TikTok-zu-Insta-Reels-zu-YouTube-Shorts), Metricool (Schedule + Auto-Post), Buffer. Spart 5-10 Stunden/Woche",
        "**Community-Platform-Wahl**: Discord (Free, Tech-/Gaming-Audience), Telegram (Free, Krypto-/News-Audience), Geneva (Modern Mobile-First), Circle (Premium 49-419 $/Mon), Skool (Community + Course Combo, 99 $/Mon), Mighty Networks (Course + Community + App, 41-119 $/Mon)",
        "**Community-ROI-Hebel**: Owned-Community ist Plattform-Ban-Schutz + direkter Channel zu Top-Followers. 1.000 Discord-Member > 100k Insta-Follower (in Engagement + Monetization)",
        "**Brand-Partnership-Discovery**: Aspire (Brand → Creator Marketplace), Modash (Creator-Search), Tribe (UGC + Whitelist). Pflicht ab 10k+ Followern für Inbound-Brand-Deals",
        "**Tax-Documentation-Tracking**: separate Notion-Page oder Spreadsheet für PR-Samples + Brand-Geschenke + Reise-Einladungen (steuerpflichtig, siehe Steuer-Pitfalls-Step)",
        "**Multi-Format-Content-Pipeline**: 1 Long-Form-Content (Podcast/YouTube) → 5-10 Short-Form-Variations (TikTok/Reels/Shorts) → 3-5 Carousel-Posts (Insta/LinkedIn) → 1 Newsletter-Issue. Pflicht-Workflow für Skalierung"
      ],
      "externalLinks": [
        {
          "label": "Notion (Free Creator-CRM)",
          "url": "https://www.notion.so"
        },
        {
          "label": "Airtable (CRM-Templates)",
          "url": "https://airtable.com"
        },
        {
          "label": "HubSpot CRM Free (Brand-Pipeline)",
          "url": "https://www.hubspot.com"
        },
        {
          "label": "Influence.co (Creator-Brand-Pipeline)",
          "url": "https://influence.co"
        },
        {
          "label": "CapCut Pro (Mobile-Editing)",
          "url": "https://www.capcut.com"
        },
        {
          "label": "Adobe Premiere Pro (Profi-Editing)",
          "url": "https://www.adobe.com/products/premiere.html"
        },
        {
          "label": "DaVinci Resolve (Free-Editing)",
          "url": "https://www.blackmagicdesign.com/products/davinciresolve"
        },
        {
          "label": "Descript (AI-Editing + Transcription)",
          "url": "https://www.descript.com"
        },
        {
          "label": "Frame.io (Collaboration)",
          "url": "https://frame.io"
        },
        {
          "label": "Beehiiv (Newsletter + Monetization)",
          "url": "https://www.beehiiv.com"
        },
        {
          "label": "Substack (Newsletter + Paid-Subs)",
          "url": "https://substack.com"
        },
        {
          "label": "ConvertKit / Kit (Creator-Email)",
          "url": "https://convertkit.com"
        },
        {
          "label": "Metricool (Multi-Plattform-Analytics)",
          "url": "https://metricool.com"
        },
        {
          "label": "Iconosquare (Insta + TikTok Analytics)",
          "url": "https://www.iconosquare.com"
        },
        {
          "label": "Later (Insta-Planung + Analytics)",
          "url": "https://later.com"
        },
        {
          "label": "Buffer (Multi-Plattform-Scheduling)",
          "url": "https://buffer.com"
        },
        {
          "label": "Discord (Free Community)",
          "url": "https://discord.com"
        },
        {
          "label": "Telegram (Free Community)",
          "url": "https://telegram.org"
        },
        {
          "label": "Geneva (Modern Community)",
          "url": "https://www.geneva.com"
        },
        {
          "label": "Circle (Premium Community)",
          "url": "https://circle.so"
        },
        {
          "label": "Skool (Community + Course-Combo)",
          "url": "https://www.skool.com"
        },
        {
          "label": "Mighty Networks (Community + Course)",
          "url": "https://www.mightynetworks.com"
        },
        {
          "label": "Aspire (Brand-Discovery für Creators)",
          "url": "https://www.aspire.io"
        },
        {
          "label": "Modash (Influencer-Marketplace)",
          "url": "https://www.modash.io"
        }
      ],
      "extendedNotes": [
        "**Email-Liste-ROI für Creator**: 10k Email-Subscribers monetisieren typisch 3-10 €/Subscriber/Jahr via Ads + Sponsorships + eigene Produkte = 30-100k €/Jahr pure Email-Revenue. Plattform-Algorithmus-unabhängig.",
        "**Beehiiv-Newsletter-Sweet-Spot**: 10-50k Subscribers in Niche = 5-25k $/Mon möglich via Built-in-Ads + Paid-Tier + Sponsored-Issues. Vergleichbar mit 200-500k Insta-Followern Monetization.",
        "**Community-Math**: 1.000 Discord-Members × 5 % zu paid-Tier (10 €/Mon) = 500 €/Mon Recurring. Plus direkte Sales-Channel für eigene Produkte.",
        "**Content-Repurposing-ROI**: 1 Long-Form → 10 Short-Form-Pieces = 10x Reach ohne 10x Aufwand. CapCut Pro + Descript-AI-Editing automatisiert 70 % des Workflows.",
        "**Brand-CRM-Realität**: Creator ohne CRM verlieren 30-50 % Sponsoring-Opportunities durch verpasste Follow-Ups + verlorene Brand-Contact-History. Notion-Template + 30 min Setup einmalig.",
        "**Skool-Trend 2024-26**: Skool kombiniert Community + Course + Gamification. Sweet-Spot für Education-Creator mit Niche-Audience. 99 $/Mon flat + Stripe-Cut = transparente Pricing."
      ],
      "description": "Creator-Skalierung jenseits einzelner Posts: Brand-CRM für Sponsoring-Pipeline, Content-Production-Stack (Editing, AI, Stock), Email-Liste als Owned-Audience (Plattform-unabhängig), Analytics-Tools, Community-Aufbau."
    },
    "pitfalls": {
      "warning": "Creator-Burn-Out + Plattform-Bans sind Top-Existenz-Risiken. Diversification-Strategy von Tag 1.",
      "extendedNotes": [
        "**Pitfall 1**: Single-Plattform-Konzentration → Account-Ban = Existenz weg (Bsp. Insta-Ban-Welle 2023)",
        "**Pitfall 2**: Werbekennzeichnung vergessen → 1-5k € Abmahnung pro Post",
        "**Pitfall 3**: Geschenke nicht versteuert → 4-Jahre-Nachzahlung bei Prüfung",
        "**Pitfall 4**: KU-Status gewählt → Equipment-Vorsteuer 950-2.850 € verschenkt",
        "**Pitfall 5**: Brand-Verträge ohne Buy-Out → Brand nutzt Content unbegrenzt in Paid-Ads",
        "**Pitfall 6**: Keine Owned-Audience aufgebaut → Plattform-Algorithm-Change = 80 % Reach-Verlust",
        "**Pitfall 7**: Creator-Burn-Out durch Daily-Posting-Pflicht → 6-12 Monate Pause oft Karriere-Ende",
        "**Pitfall 8**: Holding NACH Skalierung gegründet → Steuer-Optimierung verspätet"
      ],
      "description": "Häufigste Creator-Crashes 2024-26."
    }
  },
  "coach-experte-setup": {
    "fit-check": {
      "checklist": [
        "1:1-Coaching: Hour-Cap, max 20-40h/Woche × Hour-Rate. Sweet-Spot 100-500 €/h",
        "Group-Coaching: 5-15 Klienten gleichzeitig, 5-20x Skalierung vs. 1:1",
        "Online-Kurs (Self-Paced): asynchron, max Skalierung, aber höhere Marketing-Kosten",
        "Hybrid (Course + Group-Coaching): 'Cohort-Based Course', höhere Preise, höhere Completion",
        "Mastermind / Membership: recurring Revenue + Community + Premium-Pricing"
      ]
    },
    "rechtsform-freiberuf": {
      "checklist": [
        "Beratende Tätigkeit (1:1, Strategy-Coaching, Consulting) → Freiberuf möglich",
        "Online-Kurse-Verkauf (massenhaft, standardisiert) → meist Gewerbe (Verkauf von 'Werken')",
        "Mischtätigkeit (Coaching + Online-Kurse): meist Gewerbe wegen Abfärbung",
        "Bei Zweifel: verbindliche Auskunft beim FA (100-200 €), gibt rechtliche Sicherheit",
        "GmbH ab 100k+ Gewinn (Steuer-Optimierung) oder bei Haftungs-Risiko (z.B. Rechts-/Medizin-Coaching)"
      ],
      "externalLinks": [
        {
          "label": "→ Einzelunternehmen-Gründung Playbook",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ ELSTER FsE Playbook",
          "url": "/playbook/elster-fse-fillout"
        }
      ]
    },
    "fernusg-falle": {
      "checklist": [
        "Vor Kurs-Launch: Anwalt-Check ob FernUSG greift",
        "Bei FernUSG-Tatbestand: ZFU-Zulassung VOR Verkauf beantragen",
        "B2B-Positionierung als Vermeidungs-Strategie (Unternehmer-Klausel)",
        "Pure Live-Coachings ohne Curriculum sind FernUSG-frei",
        "AGB-Klausel: Kunde bestätigt Unternehmer-Status (B2B-Schutz)"
      ],
      "externalLinks": [
        {
          "label": "ZFU (Staatliche Zentralstelle für Fernunterricht)",
          "url": "https://www.zfu.de"
        },
        {
          "label": "FernUSG Volltext (Bundesamt für Justiz)",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        }
      ],
      "warning": "FernUSG-Verstoß = Vertrag mit Kunden NICHTIG → Rückzahlungs-Pflicht ALLER Einnahmen + Wettbewerbszentrale-Abmahnung. EXISTENZBEDROHEND. 2023-2024 viele Influencer-Coaches betroffen.",
      "extendedNotes": [
        "**FernUSG-Tatbestand**: 1) Lehrgang gegen Entgelt + 2) Wissens-/Fertigkeits-Vermittlung + 3) räumliche Trennung Lehrer-Schüler + 4) Lehrer überwacht Lernerfolg",
        "**Klassische FernUSG-Fälle**: Online-Kurse mit Modulen + Lehrer-Feedback (Hausaufgaben, Q&A-Calls) + Zertifikat",
        "**KEIN FernUSG**: pure Reine-Coaching-Sessions (1:1 ohne Curriculum), reine Bücher/eBooks, reine Aufzeichnungen ohne Feedback",
        "**ZFU-Zulassung**: 6-12 Wochen Bearbeitung, 250-1.500 €/Kurs, jährliche Verlängerung",
        "**Vermeidung-Strategie 1**: Kurs als 'Information' positionieren ohne Lehr-Charakter (schwer sauber aufgesetzt)",
        "**Vermeidung-Strategie 2**: rein synchrone Live-Coachings ohne Aufzeichnung (kein Fernunterricht)",
        "**Vermeidung-Strategie 3**: B2B-Verkauf (Unternehmer-Klausel, FernUSG gilt nur B2C)",
        "**Pro-Tipp**: vor jedem Kurs-Launch ZFU-Antrag prüfen + Anwalt konsultieren, Kosten 500-2.000 € günstiger als Existenz-Risiko"
      ]
    },
    "kurs-plattform": {
      "checklist": [
        "Elopage: DACH-Steuer-Compliance + Reseller-Modell (sie sind Verkäufer = du sparst USt-Setup)",
        "Kajabi: All-in-One (Course + Email + Funnel + Community), Premium-Pricing, internationaler Standard",
        "ablefy / Coachy: günstigere DACH-Alternativen mit Course-Fokus",
        "Teachable: günstig + flexible, eigenes Branding",
        "Reseller-Modell vs. Self-Sale: Elopage als Reseller = einfacher (kein USt-Setup), aber 5-10 % Plattform-Fee"
      ],
      "externalLinks": [
        {
          "label": "Elopage (DACH-Standard)",
          "url": "https://elopage.com"
        },
        {
          "label": "ablefy",
          "url": "https://www.ablefy.io"
        },
        {
          "label": "Kajabi (All-in-One)",
          "url": "https://kajabi.com"
        },
        {
          "label": "Teachable",
          "url": "https://teachable.com"
        },
        {
          "label": "Coachy (DACH-spezifisch)",
          "url": "https://www.coachy.net"
        },
        {
          "label": "Thinkific",
          "url": "https://www.thinkific.com"
        }
      ],
      "description": "DACH-Standards: Elopage (Steuer-konform DE), ablefy (Mid-Market). Internationale: Kajabi (Premium All-in-One), Teachable (günstig), Thinkific."
    },
    "agb-widerruf": {
      "checklist": [
        "B2C-Online-Kurs: 14-Tage-Widerrufsrecht ab Kauf (außer Sofort-Zugang + Verzicht-Klausel)",
        "Verzichts-Klausel auf Widerruf bei sofortigem Zugang (rechtlich korrekt formuliert!)",
        "B2B-Klausel: Käufer bestätigt Unternehmer-Status → kein Widerruf",
        "Datenschutz-Erklärung Pflicht (Verarbeitung von Kunden-Daten)",
        "Impressum + Anbieter-Kennzeichnung",
        "AGB für Recurring-Subscriptions (Membership) separat",
        "IT-Recht-Kanzlei oder Trusted Shops für ständig aktualisierte Templates"
      ],
      "warning": "Falsche Widerrufs-Belehrung = Widerrufsrecht verlängert sich auf 12 Monate + Plattform-Sperre durch Verbraucherschützer.",
      "description": "B2C-Kurse haben 14-Tage-Widerrufsrecht. B2B-Klausel + Unternehmer-Bestätigung umgeht Widerrufsrecht. AGB für Online-Kurse spezifisch."
    },
    "pricing-modelle": {
      "extendedNotes": [
        "**1:1-Coaching**: 100-1.000 €/h DACH (je nach Niche + Senior-Status). Sweet-Spot 250-500 €/h",
        "**Group-Coaching (5-15 Pers.)**: 1.500-15.000 € pro Klient/Programm (3-12 Monate Laufzeit)",
        "**Online-Kurs (Self-Paced)**: 47-997 € als Sweet-Spot. Über 1.000 € meist mit Coaching-Anteil (Cohort-Course)",
        "**Cohort-Based Course**: 1.000-5.000 € (höhere Completion, Live-Komponente)",
        "**Mastermind / High-Ticket**: 5.000-50.000 €/Jahr (CEO-Mastermind, Niche-Communities)",
        "**Membership / Subscription**: 19-297 €/Mon (Niche), 47-97 € Sweet-Spot",
        "**High-Ticket-Sales-Funnel**: für > 2.000 € Pakete meist Sales-Call nötig (Application-Funnel)"
      ],
      "description": "Pricing-Strategie entscheidet über Skalierbarkeit + Profitabilität. Sweet-Spots je Modell-Typ kennen."
    },
    "launch-funnel": {
      "checklist": [
        "Funnel-1 Webinar-Funnel: Lead-Magnet → Webinar-Registrierung → Live/Evergreen-Webinar → Kauf-Pitch (Conversion 3-10 %)",
        "Funnel-2 Email-Sequenz: Lead-Magnet → 5-7 Email-Sequenz → Sales-Page (Conversion 1-5 %)",
        "Funnel-3 Live-Launch (PLF): 4 Pre-Launch-Videos → Cart-Open 5-7 Tage → Cart-Close (Conversion 5-15 %)",
        "Funnel-4 High-Ticket-Application: Free-Call-Anwendung → Sales-Call → Close (Conversion 30-50 % von Calls)",
        "Tools: Webinar (WebinarJam, Demio, EverWebinar), Email (ConvertKit, ActiveCampaign, Brevo), Funnels (ClickFunnels, Funnel-Cockpit, Systeme.io)",
        "Ads-Budget pro Launch: 5-30k € (Meta Lead-Ads zu Webinar-Registrierung)",
        "Email-Liste-Größe für 100k €-Launch: 5.000-15.000 Subscribers (1-3 % Conversion bei 50-200 € Average-Order)"
      ],
      "description": "Knowledge-Business-Launches folgen Standard-Frameworks: Jeff-Walker-PLF (Product Launch Formula), Webinar-Funnel, Live-Bootcamp-Launch."
    },
    "customer-success-refund": {
      "checklist": [
        "Refund-Policy klar: 14-Tage-Money-Back (B2C standard) oder 30-Tage-Action-Based (Bedingung: Module abgeschlossen)",
        "Refund-Tracking: Refund-Quote < 5 % gesund, > 15 % Warnsignal (Pricing falsch oder Promise-Reality-Gap)",
        "Customer-Success-Onboarding: Welcome-Email + Onboarding-Call (group) + Erstes-Modul-Trigger",
        "Community-Komponente (Discord / Circle / Skool / Facebook-Gruppe): erhöht Completion + senkt Refund",
        "Office-Hours / Q&A-Calls: 1-2x pro Woche, asynchroner Support via Plattform",
        "Completion-Rate-Tracking: > 30 % gut für Self-Paced, > 60 % für Cohort-Course",
        "Win-Back-Campaign: 6 Monate nach Refund mit Upgrade oder anderem Produkt"
      ],
      "description": "Coach-Business hat hohe Refund-Quoten (5-15 % B2C). Refund-Policy + Customer-Success aktiv managen sonst Cashflow-Volatilität."
    },
    "skalierung-coach": {
      "checklist": [
        "Group-Programs: 5-20x Skalierung vs. 1:1 (gleicher Zeit-Investment)",
        "Affiliate-Programm: 30-50 % Commission (höhere Akzeptanz für High-Ticket)",
        "Lizenz-/Train-the-Trainer-Programme: 5-50k € Lizenz-Fee + Royalty",
        "Hiring: Customer-Success-Manager → Sales-Person → Operations",
        "SaaS-/Software-Spin-Off: Standard-Tools für deine Niche (z.B. CRM für Coaches)"
      ],
      "externalLinks": [
        {
          "label": "→ B2B-SaaS-Spezifika (SaaS-Pivot)",
          "url": "/playbook/b2b-saas-spezifika"
        },
        {
          "label": "→ Hiring erste 10 Playbook",
          "url": "/playbook/hiring-erste-10"
        }
      ],
      "description": "Solo-Coach-Cap bei 200-500k €/Jahr. Skalierung über: Group-Programs, Affiliate-Network, Lizenz-Programme (Train-the-Trainer), Software/SaaS-Spin-Off."
    },
    "crm-community-webinar-stack": {
      "checklist": [
        "**CRM-Wahl für Coach**: HubSpot CRM Free (Standard für < 100 Leads/Mon), Pipedrive (Pipeline-fokussiert, 14-99 €/Mon), Close (Sales-Call-fokussiert für High-Ticket), GoHighLevel (All-in-One CRM + Funnel + Webinar, 97-297 $/Mon, kontroverses Tool aber mächtig)",
        "**High-Ticket-Sales-Pipeline**: Lead → Application-Submitted → Discovery-Call-Booked → Discovery-Call-Done → Proposal-Sent → Decision → Closed-Won/Lost",
        "**Application-Funnel** (für High-Ticket > 2.000 €): Typeform / Tally Application-Form mit qualifying-Questions (Budget, Goals, Commitment) → nur qualifizierte Leads bekommen Call-Link",
        "**Webinar-Stack-Vergleich**: WebinarJam (Standard, Live + Replay, 99-499 $/Mon), EverWebinar (Auto-Webinars jederzeit für Lead-Generation, 99-499 $/Mon), Demio (modern, 49-234 $/Mon), Zoom Webinar (kostenlos bis 100 Teilnehmer, weniger Features)",
        "**Live-Webinar-vs-Auto-Webinar-Strategie**: Live für Launch-Phase (urgency + Conversion 5-10 %), Auto-Webinar für Evergreen-Lead-Generation (Conversion 2-5 %)",
        "**Studio-Quality-Recording**: Riverside (24-48 $/Mon, separate Audio/Video-Tracks, 4K) für Webinar-Records + Podcast. Hebt Professionalitäts-Wahrnehmung",
        "**Community-Platform-Wahl**: Skool (99 $/Mon, Course + Community + Gamification, Sweet-Spot für High-Ticket), Circle (49-419 $/Mon, Premium-UX), Mighty Networks (41-119 $/Mon, eigene App möglich), Discord (Free, Tech-Audience)",
        "**Discord für Beginner-Coaches**: kostenlos, mächtig, aber weniger Course-Integration. Sweet-Spot < 500 Members + community-fokussiert",
        "**Booking-Tools**: Calendly (Standard, 12-50 €/Mon), Cal.com (Open-Source, kostenlos + paid Plans), SavvyCal (Premium-UX, 12-20 $/Mon). Round-Robin + Buffer-Time + Pre-Call-Forms",
        "**Loom für Async-Onboarding**: 5-10 min Welcome-Video pro neuem Klienten → spart 30-60 min Live-Call. Loom-Library mit Standard-Onboardings",
        "**Email-Automation für Funnel**: ActiveCampaign (Premium-Automation, 39-259 $/Mon), Kajabi (eingebaut für Kurs-Käufer), ConvertKit/Kit (Standard für Creator-Coaches)",
        "**ManyChat für DM-Funnel**: Insta/FB DMs → automatisierter Bot-Funnel zu Application → spart Manual-Outreach. Sweet-Spot bei Social-Media-getriebener Lead-Gen",
        "**Onboarding-Workflow**: Welcome-Email + Loom-Welcome-Video + Calendar-Block für ersten Call + Kursplattform-Login + Community-Invite + 30-60-90-Tage-Plan-Doc",
        "**Refund-Tracking + Churn-Prevention**: Refund-Reasons in CRM dokumentieren + monatliches Pattern-Review (Pricing falsch? Promise-Reality-Gap? Onboarding-Schwach?)",
        "**Retainer + Multi-Pay-Plans**: Stripe Billing für Recurring + Multi-Pay (z.B. 3x 997 € statt 1x 2.997 € → bessere Affordability + höhere Conversion 20-30 %)"
      ],
      "externalLinks": [
        {
          "label": "HubSpot CRM (Free + Sales-Hub)",
          "url": "https://www.hubspot.com"
        },
        {
          "label": "Pipedrive (High-Ticket-Sales-Pipeline)",
          "url": "https://www.pipedrive.com"
        },
        {
          "label": "Close (Inside-Sales-CRM)",
          "url": "https://close.com"
        },
        {
          "label": "GoHighLevel (All-in-One Coach-Tool)",
          "url": "https://www.gohighlevel.com"
        },
        {
          "label": "WebinarJam (Webinar-Standard)",
          "url": "https://www.webinarjam.com"
        },
        {
          "label": "EverWebinar (Auto-Webinars)",
          "url": "https://www.everwebinar.com"
        },
        {
          "label": "Demio (Modern-Webinar)",
          "url": "https://demio.com"
        },
        {
          "label": "Zoom Webinar",
          "url": "https://zoom.us/webinar"
        },
        {
          "label": "Riverside (Studio-Quality-Recording)",
          "url": "https://riverside.fm"
        },
        {
          "label": "Skool (Community + Course-Combo)",
          "url": "https://www.skool.com"
        },
        {
          "label": "Circle (Premium-Community)",
          "url": "https://circle.so"
        },
        {
          "label": "Mighty Networks (Community + Course + App)",
          "url": "https://www.mightynetworks.com"
        },
        {
          "label": "Discord (Free Community)",
          "url": "https://discord.com"
        },
        {
          "label": "Calendly (Booking-Standard)",
          "url": "https://calendly.com"
        },
        {
          "label": "Cal.com (Open-Source-Booking)",
          "url": "https://cal.com"
        },
        {
          "label": "SavvyCal (Premium-Scheduling)",
          "url": "https://savvycal.com"
        },
        {
          "label": "Loom (Async-Video-Onboarding)",
          "url": "https://www.loom.com"
        },
        {
          "label": "ActiveCampaign (Email-Automation)",
          "url": "https://www.activecampaign.com"
        },
        {
          "label": "Kajabi (All-in-One Course + CRM)",
          "url": "https://kajabi.com"
        },
        {
          "label": "ManyChat (DM-Funnel + WhatsApp)",
          "url": "https://manychat.com"
        },
        {
          "label": "Typeform (Application-Forms)",
          "url": "https://www.typeform.com"
        },
        {
          "label": "Tally (Free-Forms)",
          "url": "https://tally.so"
        }
      ],
      "warning": "Coach ohne CRM + strukturiertem Funnel hat unprognostizierbare Skalierung. 80 % der Mid-Tier-Coaches stagnieren bei 5-15k €/Mon weil ohne CRM nicht skalierbar.",
      "extendedNotes": [
        "**CRM-Realität Coach**: ohne CRM verliert High-Ticket-Coach 40-60 % Discovery-Calls durch verpasste Follow-Ups + verlorene Lead-Context. HubSpot Free + Pipedrive ist + 20 min Setup einmalig.",
        "**Webinar-Funnel-Math**: 1.000 Webinar-Registrations × 30 % Show-Up × 5-10 % Conversion bei 2.000 € Paket = 30-60k € pro Live-Launch. EverWebinar-Auto-Funnels skalieren das auf monatlichen Wiederkehr.",
        "**Application-Filter-ROI**: Pre-Call-Form filtert 60-80 % unqualifizierte Leads raus → Founder-Zeit fokussiert auf 20-40 % qualifizierte Calls → Close-Rate steigt von 10-23 % auf 30-50 %.",
        "**Skool-Trend**: 99 $/Mon flat (kein Sub-pro-Member) + Gamification (Levels, Points, Leaderboard) = höhere Engagement-Retention. Sweet-Spot für Group-Programs mit 50-500 Members.",
        "**Loom-Onboarding-Hebel**: 30 Loom-Videos für FAQ + Setup + How-To = 90 % der Onboarding-Calls werden überflüssig. Founder-Zeit-Hebel 5-10x.",
        "**GoHighLevel-Kontroverse**: All-in-One (CRM + Funnel + Email + Webinar + Booking + Community) ist mächtig aber 'jack of all, master of none'. Lohnt bei Solo-Coach mit < 1k Leads, nicht bei Mid-Market-Stack."
      ],
      "description": "High-Ticket-Coaching (> 2.000 € Pakete) lebt von strukturiertem Sales-Process. CRM-Pipeline, Webinar-Tools für Lead-Magnets, Community-Platform für Group-Programs, Booking-Tools für 1:1, Onboarding-Workflows."
    },
    "pitfalls": {
      "warning": "Coach-Branche hat höchste Abmahn-Quote (FernUSG, Werbekennzeichnung, Heilversprechen). Compliance > Marketing-Speed.",
      "extendedNotes": [
        "**Pitfall 1**: FernUSG-Falle ignoriert → Verträge nichtig + Rückzahlungs-Pflicht ALLER Einnahmen",
        "**Pitfall 2**: Heilversprechen bei Health-Coaching → HWG-Verstoß, Abmahnung 2-10k €",
        "**Pitfall 3**: Widerrufs-Belehrung falsch → 12-Monate-Widerrufsrecht statt 14 Tage",
        "**Pitfall 4**: Werbe-Übertreibungen ('100 % Erfolgs-Garantie') → UWG-Verstoß",
        "**Pitfall 5**: Vorher-Nachher-Bilder ohne Disclaimer → Wettbewerbs-Abmahnung",
        "**Pitfall 6**: Hour-basiertes 1:1 zu lange → Skalierungs-Cap, Founder-Burnout",
        "**Pitfall 7**: Refund-Quote > 15 % ignoriert → Cashflow-Volatilität + Plattform-Sperre",
        "**Pitfall 8**: Kein eigener Channel (nur Insta/TikTok) → Plattform-Ban = Existenz weg"
      ],
      "description": "Häufigste Coach-Crashes 2024-26."
    }
  },
  "freiberufler-anmelden": {
    "katalog-check": {
      "checklist": [
        "Katalogberufe: Arzt, Anwalt, StB, Architekt, Ingenieur, Journalist, Künstler, Designer, Übersetzer, Lehrer, Heilpraktiker",
        "Katalogähnlich: Software-Entwickler (wenn schöpferisch & wissenschaftlich), Berater (wenn akademische Vorbildung), UX-Designer",
        "GRENZE: Programmierung von Standard-Templates, reines Coaching ohne Wissenschaftsbezug, Online-Marketing, Verkaufsförderung → meist Gewerbe",
        "Bei Unsicherheit: schriftliche Anfrage beim Finanzamt VOR Tätigkeitsaufnahme"
      ],
      "externalLinks": [
        {
          "label": "§ 18 EStG (Katalogberufe)",
          "url": "https://www.gesetze-im-internet.de/estg/__18.html"
        },
        {
          "label": "BFH-Urteile zu Freiberuflichkeit",
          "url": "https://www.bundesfinanzhof.de"
        }
      ],
      "warning": "Wenn du Mitarbeiter beschäftigst, die nicht selbst freiberuflich-qualifiziert sind (Abfärbe-Theorie), wirst du komplett gewerblich. Vorsicht bei Agenturen-Modellen."
    },
    "elster": {
      "checklist": [
        "ELSTER-Konto erstellen (Zertifikat dauert 2-4 Wochen per Post)",
        "Fragebogen zur steuerlichen Erfassung, Variante 'Freie Berufe' wählen",
        "Tätigkeit präzise beschreiben (z.B. 'Software-Entwicklung im Bereich Datenanalyse')",
        "Voraussichtlicher Gewinn Jahr 1 + Jahr 2 (bestimmt Vorauszahlungen)",
        "Voraussichtlicher Umsatz (entscheidet über Kleinunternehmer-Option)",
        "Bankverbindung angeben (für Erstattungen / Lastschrift Vorauszahlungen)",
        "Kleinunternehmer-Wahl (§ 19 UStG) entscheiden, siehe nächster Schritt"
      ],
      "externalLinks": [
        {
          "label": "ELSTER-Registrierung",
          "url": "https://www.elster.de/eportal/registrierung-auswahl"
        },
        {
          "label": "Fragebogen FsE Freiberufler",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsefre"
        }
      ]
    },
    "kleinunternehmer": {
      "checklist": [
        "PRO Kleinunternehmer: keine USt-Voranmeldungen, einfachere Rechnungen, B2C-Preisvorteil",
        "CONTRA: kein Vorsteuer-Abzug auf Investitionen (Laptop, Software), B2B-Kunden bevorzugen oft Regelbesteuerung",
        "Faustregel: hohe Anschaffungen Jahr 1 / B2B-Klientel → Regelbesteuerung. Reine Solo-Dienstleistung B2C → Kleinunternehmer."
      ],
      "externalLinks": [
        {
          "label": "Kleinunternehmer-Playbook (Detail)",
          "url": "/playbooks/kleinunternehmer"
        }
      ]
    },
    "ksk": {
      "checklist": [
        "Prüfen: Bist du 'künstlerisch/publizistisch' tätig (Design, Text, Foto, Film, Musik, Illustration)?",
        "Mindesteinkommen 3.900 €/Jahr aus selbst. künstler. Tätigkeit (Berufsanfänger 3 Jahre Ausnahme)",
        "Antrag online stellen (Bearbeitung 3-6 Monate)",
        "Während Bearbeitung: privat krankenversichern oder freiwillig GKV",
        "Nach Bewilligung: KSK rechnet direkt mit deiner KV/RV ab"
      ],
      "externalLinks": [
        {
          "label": "KSK-Antrag stellen",
          "url": "https://www.kuenstlersozialkasse.de/kuenstler-und-publizisten/antrag-auf-feststellung-der-versicherungspflicht.html"
        },
        {
          "label": "KSK-Berufsliste",
          "url": "https://www.kuenstlersozialkasse.de/kuenstler-und-publizisten/wer-ist-versichert.html"
        }
      ],
      "description": "Pflicht für selbständige Künstler & Publizisten (Designer, Texter, Fotografen, Musiker, Journalisten). KSK übernimmt 50 % der KV/RV-Beiträge, riesiger Vorteil."
    },
    "haftpflicht": {
      "checklist": [
        "Berufsspezifische Haftpflicht (nicht private!) wählen",
        "Deckungssumme mind. 250.000 € (IT/Beratung), 1 Mio. € (Architektur), 5 Mio. € (Heilberufe)",
        "Vermögensschäden mitversichern (wichtig bei Beratung & Software)",
        "USA/Kanada-Klausel falls internationale Kunden"
      ],
      "externalLinks": [
        {
          "label": "Vergleich Berufshaftpflicht",
          "url": "https://www.exali.de"
        },
        {
          "label": "Hiscox Freelancer-Versicherung",
          "url": "https://www.hiscox.de"
        }
      ],
      "description": "Für viele Berufe Pflicht (Anwälte, StB, Architekten, Heilberufe), für IT-Freelancer, Berater & Coaches dringend empfohlen. 200-800 €/Jahr."
    },
    "rechnung": {
      "checklist": [
        "Vollständiger Name + Adresse (Leistungserbringer & Empfänger)",
        "Steuernummer ODER USt-ID",
        "Eindeutige, fortlaufende Rechnungsnummer (kein Springen!)",
        "Rechnungsdatum + Leistungsdatum (ggf. = Rechnungsdatum)",
        "Menge & Art der Leistung präzise beschrieben",
        "Netto-Betrag, USt-Satz (7/19 %), USt-Betrag, Brutto",
        "Bei Kleinunternehmer: Hinweis '§ 19 UStG, keine Umsatzsteuer ausgewiesen'",
        "Bei Reverse-Charge (B2B EU/Drittland): 'Steuerschuldnerschaft des Leistungsempfängers' + USt-ID Kunde"
      ],
      "externalLinks": [
        {
          "label": "§ 14 UStG Pflichtangaben",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__14.html"
        },
        {
          "label": "sevDesk",
          "url": "https://sevdesk.de"
        },
        {
          "label": "Lexoffice",
          "url": "https://www.lexoffice.de"
        }
      ],
      "warning": "Ab 2025 E-Rechnungspflicht im B2B (Empfangs-Pflicht), du musst E-Rechnungen (XRechnung/ZUGFeRD) annehmen können. Versand-Pflicht gestaffelt 2027-2028.",
      "description": "Fehlerhafte Rechnungen = Kunde bekommt keinen Vorsteuer-Abzug = Reklamation. Diese Pflichtangaben müssen drauf."
    },
    "buchhaltung": {
      "extendedNotes": [
        "EÜR ist deutlich einfacher als doppelte Buchführung, nur Cash-Flow zählt.",
        "Pflicht: ELSTER-Übermittlung der Anlage EÜR mit Steuererklärung (jährlich).",
        "Belege 10 Jahre aufbewahren (digital reicht, GoBD-konform).",
        "USt-Voranmeldungen: monatlich (1. Jahr Pflicht) oder quartalsweise."
      ],
      "description": "Freiberufler nutzen Einnahmen-Überschuss-Rechnung (EÜR), keine Bilanz nötig. Tool wählen, Belege sammeln, jährlich an Finanzamt."
    }
  },
  "gbr-gruenden": {
    "haftung-warnung": {
      "warning": "GbR = gesamtschuldnerische Haftung. Wenn dein Mitgesellschafter einen 200k-Vertrag platzen lässt, kann der Kunde dich allein voll in Anspruch nehmen.",
      "extendedNotes": [
        "Sinnvoll für: kleine Beratungs-/Service-Projekte mit niedrigem Risiko, Immobilien-Mit-Eigentümer-Gemeinschaften, Anlauf-Phase vor UG/GmbH.",
        "NICHT sinnvoll für: Online-Shop mit Lager, Restaurant, Handwerk mit Bauschäden-Risiko, alles mit Mitarbeitern."
      ]
    },
    "vertrag": {
      "checklist": [
        "Vollständige Namen + Adressen aller Gesellschafter",
        "Zweck & Tätigkeitsbereich der GbR",
        "Beiträge jedes Gesellschafters (Geld, Arbeit, Sachwerte)",
        "Gewinn-/Verlustverteilung (Standard: nach Köpfen, meist nicht gewollt!)",
        "Geschäftsführungs-Befugnis (Einzeln vs. gemeinsam)",
        "Vertretungsmacht nach außen",
        "Kündigungs- & Ausstiegsregelung (Abfindung, Sperrfrist)",
        "Wettbewerbsverbot während & nach Mitgliedschaft",
        "Tod eines Gesellschafters (Auflösung vs. Fortführung)",
        "Streitbeilegung (Mediation/Schiedsgericht statt Klage)"
      ],
      "externalLinks": [
        {
          "label": "IHK-Mustervertrag GbR",
          "url": "https://www.ihk.de/themenfelder/recht-und-steuern/gesellschaftsrecht"
        },
        {
          "label": "Co-Founder Agreement Playbook",
          "url": "/playbooks/co-founder-agreement"
        }
      ],
      "warning": "MoPeG seit 2024: Eingetragene GbR (eGbR) im Gesellschaftsregister möglich, Pflicht wenn ihr Grundbuchänderungen oder GmbH-Anteile haltet."
    },
    "gewerbe": {
      "checklist": [
        "Termin beim Gewerbeamt (jeder Gesellschafter persönlich)",
        "GbR-Name + alle Gesellschafternamen angeben",
        "Tätigkeit beschreiben",
        "Personalausweis + Gewerbe-Gebühr 20-60 €"
      ]
    },
    "fa": {
      "checklist": [
        "ELSTER: Fragebogen FsE Personengesellschaft",
        "Gewinnverteilungs-Schlüssel angeben",
        "USt-Voranmeldung quartalsweise (Default)",
        "Jahres-Erklärung: Anlage FE (gesonderte Feststellung) + Anlage GbR"
      ],
      "externalLinks": [
        {
          "label": "ELSTER FsE Personengesellschaft",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsegewpgs"
        }
      ],
      "description": "GbR braucht eigene Steuernummer für USt + 'gesonderte und einheitliche Gewinnfeststellung' (Anlage FE). Gewinn wird auf Gesellschafter aufgeteilt = jeder versteuert seinen Anteil persönlich."
    },
    "konto": {
      "checklist": [
        "GbR-Vertrag (Bank will Kopie)",
        "Personalausweise aller Gesellschafter",
        "Gewerbeanmeldungen aller Gesellschafter",
        "Vertretungsregelung (Einzel vs. gemeinsam)"
      ],
      "externalLinks": [
        {
          "label": "Anbieter-Vergleich Geschäftskonten",
          "url": "/anbieter#banking-de"
        }
      ],
      "description": "GbR-Konto auf Namen aller Gesellschafter (Oder-Konto). Nicht jede Bank macht das, Neobanken oft nur mit Aufpreis oder gar nicht."
    },
    "umwandlung": {
      "extendedNotes": [
        "Methode 1 (klein): Neue UG/GmbH gründen, GbR-Vermögen einbringen, GbR auflösen.",
        "Methode 2 (steuerneutral): Einbringung nach § 24 UmwStG zu Buchwerten, Steuerneutralität wenn alle Gesellschafter Anteile in gleichem Verhältnis erhalten.",
        "Frühzeitig StB einbeziehen, sonst 30 % EkSt auf stille Reserven fällig."
      ],
      "description": "Wenn Geschäft wächst, riskanter wird oder Investoren kommen: GbR → UG/GmbH umwandeln. Kein 'Umwandeln' im Rechtssinn, sondern Einbringung."
    }
  },
  "restaurant-eroeffnen": {
    "konzept": {
      "checklist": [
        "Konzept-Doku: Cuisine, Zielgruppe, Preisniveau, USP",
        "Standortanalyse: Frequenzzählung 3 Tage à 4h zu Stoßzeiten",
        "Konkurrenzanalyse: 5-10 Restaurants im Umkreis 1km",
        "Pacht-Verhandlung: Mietverhältnis ≥ 10 Jahre, Konkurrenzschutz, Außenfläche?",
        "Businessplan mit Break-Even-Berechnung",
        "Finanzierung: Eigenkapital ≥ 20 %, Restbetrag KfW + Hausbank"
      ],
      "externalLinks": [
        {
          "label": "DEHOGA Existenzgründung",
          "url": "https://www.dehoga-bundesverband.de"
        },
        {
          "label": "KfW Gründerkredit",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCnden-Erweitern/"
        }
      ]
    },
    "rechtsform": {
      "externalLinks": [
        {
          "label": "GmbH gründen",
          "url": "/playbooks/gmbh-gruendung"
        },
        {
          "label": "UG gründen",
          "url": "/playbooks/ug-gruendung"
        }
      ]
    },
    "konzession": {
      "checklist": [
        "Antrag bei Ordnungsamt der Gemeinde",
        "Polizeiliches Führungszeugnis (max. 3 Monate alt)",
        "Auszug aus Gewerbezentralregister",
        "Auskunft Schuldnerverzeichnis (Insolvenzgericht)",
        "Steuerliche Unbedenklichkeitsbescheinigung",
        "IHK-Bescheinigung 'Unterrichtung im Lebensmittelrecht & Hygiene' (4h Lehrgang)",
        "Räumlichkeiten: Bauamt-Genehmigung Nutzung als Gaststätte",
        "Lageplan + Grundriss + Personalräume + WC-Anlage"
      ],
      "externalLinks": [
        {
          "label": "Gaststättengesetz § 2",
          "url": "https://www.gesetze-im-internet.de/gastg/__2.html"
        },
        {
          "label": "IHK Gaststätten-Unterrichtung",
          "url": "https://www.ihk.de"
        }
      ],
      "warning": "Stehausschank / reine Speisegaststätte ohne Alkohol → keine Konzession nötig, aber trotzdem Gewerbeanmeldung + Hygiene-Schulung."
    },
    "hygiene": {
      "checklist": [
        "Termin Gesundheitsamt für Erstbelehrung (online vielerorts möglich)",
        "Bescheinigung NICHT älter als 3 Monate bei Tätigkeitsaufnahme",
        "Jährliche Folgebelehrung durch Betrieb selbst dokumentieren",
        "HACCP-Konzept erstellen (Kritische Kontrollpunkte), Pflicht ab Verkauf von Lebensmitteln",
        "Reinigungs- & Temperaturpläne aushängen"
      ],
      "externalLinks": [
        {
          "label": "IfSG § 43",
          "url": "https://www.gesetze-im-internet.de/ifsg/__43.html"
        }
      ],
      "description": "JEDER Mitarbeiter mit Lebensmittel-Kontakt braucht Erstbelehrung beim Gesundheitsamt, vor Tätigkeitsaufnahme. Wiederholung jährlich durch Arbeitgeber."
    },
    "tse-kasse": {
      "checklist": [
        "TSE-zertifizierte Kasse wählen (BSI-Liste)",
        "Anmeldung beim Finanzamt: Mitteilung über Anschaffung (§ 146a AO)",
        "Bonpflicht: jeder Geschäftsvorfall = Beleg (auch wenn Kunde nicht will)",
        "DSFinV-K-Export einrichten (für Kassen-Nachschau)",
        "TSE-Zertifikat alle 5 Jahre erneuern"
      ],
      "externalLinks": [
        {
          "label": "BSI TSE-Liste",
          "url": "https://www.bsi.bund.de"
        },
        {
          "label": "Lightspeed Gastro",
          "url": "https://www.lightspeedhq.de/pos/restaurant/"
        },
        {
          "label": "Orderbird",
          "url": "https://www.orderbird.com"
        }
      ],
      "warning": "Kassen-Nachschau ohne Vorankündigung möglich. Bei Verstößen Schätzung + Bußgeld bis 25.000 €.",
      "description": "Seit 2020 Pflicht: zertifizierte technische Sicherheitseinrichtung (TSE). Alle Bons elektronisch signiert. Belegausgabe-Pflicht."
    },
    "gema": {
      "externalLinks": [
        {
          "label": "GEMA Anmeldung",
          "url": "https://www.gema.de/musiknutzer"
        },
        {
          "label": "Künstlersozialkasse Abgabe",
          "url": "https://www.kuenstlersozialkasse.de/unternehmen-und-verwerter.html"
        }
      ],
      "description": "Hintergrundmusik, Radio, Live-Acts → GEMA-Pflicht. Bei Live-Künstlern zusätzlich KSA (4,2 % auf Honorare 2025)."
    },
    "personal": {
      "checklist": [
        "Betriebsnummer bei Agentur für Arbeit",
        "Sofortmeldung bei Minijob-Zentrale (vor Arbeitsbeginn!)",
        "Berufsgenossenschaft Nahrungsmittel & Gastgewerbe (BGN)",
        "Arbeitszeit-Aufzeichnung digital (BAG-Urteil 2022)",
        "Allergen-Kennzeichnung in Speisekarte (LMIV 14 Allergene)",
        "Nichtraucherschutz-Kennzeichnung"
      ],
      "externalLinks": [
        {
          "label": "BGN Berufsgenossenschaft",
          "url": "https://www.bgn.de"
        },
        {
          "label": "LMIV Allergen-Liste",
          "url": "https://www.bzfe.de"
        }
      ],
      "description": "Mitarbeiter-Anmeldungen, Allergen-Verordnung (LMIV), Mindestlohn 13,90 € (2026), Arbeitszeit-Aufzeichnung."
    }
  },
  "handwerk-gruenden": {
    "anlage-check": {
      "checklist": [
        "Anlage A (Meisterpflicht): Maurer, Elektro, Sanitär/Heizung, Dachdecker, Friseur, Bäcker, Konditor, Kfz-Techniker, Tischler...",
        "Anlage B1 (zulassungsfrei, eintragungspflichtig): Fotograf, Uhrmacher, Schuhmacher, Gebäudereiniger, Fliesenleger (seit 2020 wieder A!)",
        "Anlage B2 (handwerksähnlich): Bestatter, Eisverkäufer, Maskenbildner, Schnellreiniger",
        "Bei Anlage A ohne Meister: Ausnahmebewilligung (§ 8 HwO) oder Altgesellenregelung (§ 7b HwO) prüfen"
      ],
      "externalLinks": [
        {
          "label": "Handwerksordnung Anlagen A/B",
          "url": "https://www.gesetze-im-internet.de/hwo/"
        },
        {
          "label": "HWK-Suche (deine Handwerkskammer)",
          "url": "https://www.zdh.de/ueber-uns/handwerksorganisationen/handwerkskammern/"
        }
      ]
    },
    "meister-alternativen": {
      "checklist": [
        "Altgesellenregelung § 7b HwO: 6 Jahre Berufserfahrung + 4 Jahre in leitender Position",
        "Ausnahmebewilligung § 8 HwO: bei nachgewiesener Befähigung (Meister-äquivalente Kenntnisse)",
        "EU-Anerkennung: ausländische Qualifikation aus EU-Land oft anerkannt",
        "Angestellter Meister: 'Meister im Betrieb' deckt Pflicht ab, aber 50-80k €/Jahr Kosten",
        "Reisegewerbe-Karte (§ 55 GewO) als Notlösung, eingeschränkt"
      ]
    },
    "handwerksrolle": {
      "checklist": [
        "Antrag bei zuständiger HWK (Gebiet)",
        "Meisterbrief / Ausnahmegenehmigung / Gesellenbrief + Berufserfahrungs-Nachweis",
        "Personalausweis",
        "Polizeiliches Führungszeugnis (manche HWKs)",
        "Bei Kapitalgesellschaft: HR-Auszug",
        "Handwerkskarte erhältst du nach Eintragung"
      ]
    },
    "gewerbe": {
      "description": "Mit Handwerkskarte zum Gewerbeamt. Ohne HWK-Eintrag wird Gewerbeanmeldung abgelehnt."
    },
    "bg-bau": {
      "externalLinks": [
        {
          "label": "BG BAU (Bauhandwerk)",
          "url": "https://www.bgbau.de"
        },
        {
          "label": "BG Holz und Metall",
          "url": "https://www.bghm.de"
        },
        {
          "label": "BG ETEM (Elektro)",
          "url": "https://www.bgetem.de"
        }
      ],
      "description": "Pflicht binnen 1 Woche ab Tätigkeitsaufnahme. Auch ohne Mitarbeiter, Unternehmer-Pflichtversicherung in vielen Gewerken."
    },
    "versicherungen": {
      "checklist": [
        "Betriebshaftpflicht mit Bearbeitungs-/Tätigkeitsschäden",
        "Werkzeug-/Maschinenversicherung (Diebstahl/Bruch)",
        "Bauleistungsversicherung bei größeren Projekten",
        "Cyber-Versicherung wenn Kundendaten digital"
      ],
      "description": "Bauschäden bei Kunden = existenzbedrohend. Mind. 5 Mio. € Deckung Personen-/Sachschäden + 1 Mio. € Vermögensschäden."
    },
    "einkauf": {
      "extendedNotes": [
        "Ab Tag 1 Kundennummer bei 3-5 Großhändlern beantragen, Konditionen werden mit Umsatz besser.",
        "Skonto nutzen: 2 % bei 10 Tagen = 36 % effektiver Jahreszins, immer mitnehmen.",
        "Innungs-Mitgliedschaft (zusätzlich zur HWK) bringt oft weitere Rabatte + Tarifverträge."
      ],
      "description": "HWK-Mitgliedschaft bringt Zugang zu Großhändlern (Würth, Stark, BAUKING) mit Handwerker-Konditionen 15-40 % unter UVP."
    }
  },
  "immobilien-gmbh": {
    "strategie": {
      "warning": "Drei-Objekt-Grenze BFH: > 3 verkaufte Objekte innerhalb 5 Jahren → gewerblicher Grundstückshandel → kein § 9 GewStG → ~30 % Steuer statt 15,825 %.",
      "extendedNotes": [
        "Bestandshalter-Modell: Kaufen, vermieten, halten ≥ 10 Jahre. Verkäufe steuerbegünstigt nach Spekulationsfrist (privat) bzw. KSt-pflichtig (GmbH).",
        "Trader-Modell: Lieber als Einzel-GmbH ohne Erweiterte Kürzung, dafür Verlustverrechnung & Vorsteuer-Abzug (bei Optionsmodell)."
      ]
    },
    "satzung": {
      "checklist": [
        "Zweck: 'Erwerb, Halten, Vermieten und Verwalten eigenen Grundbesitzes'",
        "KEIN Bauträger-Wording, KEIN Maklerei, KEIN Immobilienhandel",
        "Holding-Konstruktion erwägen: Holding-GmbH hält 100 % der vv-GmbH (Verkäufe später 95 % steuerbegünstigt)",
        "Kein Mit-Vermieten von 'Betriebsvorrichtungen' (PV-Anlage gegen Aufpreis kann schädlich sein)"
      ]
    },
    "gmbh-gruendung": {
      "externalLinks": [
        {
          "label": "GmbH-Gründung Playbook",
          "url": "/playbooks/gmbh-gruendung"
        },
        {
          "label": "Holding-Struktur Playbook",
          "url": "/playbooks/holding"
        }
      ]
    },
    "finanzierung": {
      "checklist": [
        "Eigenkapital ≥ 30 % des Kaufpreises (vs. 10-20 % privat)",
        "Selbstauskunft Geschäftsführer + persönliche Bürgschaft fast immer Pflicht",
        "Mietvertrag(s)-Vorlage zur Cashflow-Bestätigung",
        "Banken mit GmbH-Affinität: Sparkassen Hypo, GRENKE, regionale Volksbanken, Aareal, DG Hyp",
        "Zinssatz typisch 0,3-0,8 % höher als Privat-Finanzierung"
      ],
      "description": "vv-GmbH bekommt SCHWERER Kredit als Privatperson, Banken wollen oft persönliche Bürgschaft + 30 % EK + Mietvertrags-Sicherheiten."
    },
    "ankauf-prozess": {
      "checklist": [
        "Due Diligence: Grundbuch, Baulasten, Altlasten, Mieterstruktur",
        "Notarvertrag im Namen der GmbH (HR-Auszug + Vertretungsbescheinigung mitbringen)",
        "Eigentumsübergang: Auflassung + Vormerkung + Eintragung",
        "Versicherungs-Übertragung (Gebäude/Haftpflicht)",
        "GoBD-konforme Erfassung in Buchhaltung"
      ],
      "description": "Käufer = die GmbH (vertreten durch GF). Grunderwerbsteuer 3,5-6,5 %, Notar ~1,5 %, Makler bis 3,57 % (abhängig vom Bundesland)."
    },
    "buchhaltung-afa": {
      "extendedNotes": [
        "Anlagespiegel: Gebäudewert / Grundstück trennen, meist 70/30 oder 80/20.",
        "Erhaltungsaufwand (Reparatur) = sofort abziehbar. Herstellungsaufwand (Wert-erhöhend) = aktivieren + AfA.",
        "Anschaffungsnaher Aufwand: > 15 % der AK in den ersten 3 Jahren = Herstellungskosten (auch wenn 'nur' Reparatur)."
      ],
      "description": "Jahresabschluss inkl. Bilanz Pflicht. Lineare AfA 2-3 % auf Gebäude (50/33 Jahre), Grund-Anteil nicht abschreibbar. Erhaltungsaufwand vs. Herstellungskosten unterscheiden!"
    },
    "ek-pruefung": {
      "checklist": [
        "GewSt-Erklärung: Antrag auf erweiterte Kürzung",
        "Nachweis: nur eigener Grundbesitz, keine schädlichen Nebentätigkeiten",
        "PV-Strom-Verkauf an Mieter? Nur über separate Schwester-GmbH zulässig (sonst killt EK)",
        "Co-Working/Möblierung mit Service? Schädlich → separate Service-GmbH"
      ],
      "description": "Jedes Jahr im Jahresabschluss aktiv den § 9 Nr. 1 Satz 2 GewStG-Antrag stellen + Tätigkeit nachweisen. Bei Verstoß: rückwirkend bis 4 Jahre korrigierbar."
    }
  },
  "ag-gruenden": {
    "ist-sinnvoll": {
      "warning": "AG = ~10x höhere laufende Kosten als GmbH (WP-Pflicht, Aufsichtsrat, HV-Pflichten). Nur lohnenswert wenn Strukturvorteil real genutzt wird.",
      "extendedNotes": [
        "PRO AG: Aktien einfach übertragbar (kein Notar pro Trade), gut für ESOP/Mitarbeiterprogramme, Investor-freundlicher als GmbH-Anteile, IPO-fähig.",
        "CONTRA AG: 50k Mindestkapital, Aufsichtsrat 3 Personen Pflicht, Hauptversammlung mit formalen Anforderungen, Pflicht-WP ab Größenklasse.",
        "Alternative: Kleine AG (vereinfachte Form, max 100 Aktionäre), etwas weniger Bürokratie."
      ]
    },
    "vorbereitung": {
      "checklist": [
        "Satzung der AG (Sitz, Zweck, Grundkapital, Aktiengattung)",
        "Aktien-Stückelung: Stückaktien (Standard) oder Nennbetragsaktien (mind. 1 €)",
        "Aktiengattung: Stammaktien vs. Vorzugsaktien (Dividenden-Vorzug ohne Stimmrecht)",
        "Festsetzungsbericht (besondere Vorteile, Sondervorteile)",
        "Gründungsbericht (Hergang, Beteiligungen)",
        "Bestellung erster Aufsichtsrat (3 Personen, in Satzung benannt)",
        "Bestellung erster Vorstand (durch Aufsichtsrat)"
      ]
    },
    "kapital": {
      "checklist": [
        "Mindest-Grundkapital 50.000 €",
        "Bargründung: 12.500 € sofort eingezahlt",
        "Sacheinlage: Gründungsprüfung durch externen Prüfer Pflicht (1.500-4.000 €)",
        "Konto auf 'AG i.G.' eröffnen"
      ]
    },
    "notar": {
      "description": "Alle Gründer + Aufsichtsräte erscheinen beim Notar. Festsetzungs- + Gründungsbericht werden geprüft, Satzung beurkundet."
    },
    "gruendungspruefung": {
      "description": "Gerichtlich bestellter Gründungsprüfer (oft WP) prüft Werthaltigkeit von Sacheinlagen + Sondervorteilen. Bei Bargründung ohne Sondervorteile entfällt das."
    },
    "hr-eintragung": {
      "description": "Nach Notar reicht dieser ein. Amtsgericht prüft 2-6 Wochen. Ab HR-Eintrag ist die AG rechtlich existent."
    },
    "aktienregister": {
      "checklist": [
        "Aktienregister-Software (z.B. CapTable Tools, Excel-Vorlage anfangs ok)",
        "Konstituierende HV: Protokoll + Beschluss-Sammlung",
        "Wirtschaftsprüfer wählen (Pflicht ab mittlerer Größenklasse)",
        "Veröffentlichung Jahresabschluss im Bundesanzeiger"
      ],
      "description": "Bei Namensaktien Pflicht-Aktienregister führen. Konstituierende HV: erste Beschlüsse (Geschäftsjahr, WP-Wahl, Satzungsdetails)."
    }
  },
  "verein-gug": {
    "ev-vs-gug": {
      "extendedNotes": [
        "e.V. wählen wenn: Mitglieder-getragen, ehrenamtlich, klassische NGO-Struktur, kein wirtschaftlicher Geschäftsbetrieb im Vordergrund.",
        "gUG wählen wenn: Social Business mit Umsätzen, Geschäftsführung professionell, schnelle Entscheidungen ohne MV nötig, langfristige Skalierung.",
        "Steuer: BEIDE können gemeinnützig sein → KSt/GewSt-frei für ideelle Tätigkeit, ermäßigte 7 % USt im Zweckbetrieb."
      ]
    },
    "satzung": {
      "checklist": [
        "Mustersatzung Anlage 1 zur AO 1:1 übernehmen (kreatives Umformulieren = Risiko)",
        "Mind. 1 gemeinnütziger Zweck aus § 52 Abs. 2 AO (Bildung, Sport, Umwelt, Kultur, Wissenschaft, Religion, Soziales...)",
        "Klausel 'Selbstlosigkeit' (§ 55 AO): keine Gewinnausschüttung",
        "Klausel 'Vermögensbindung' (§ 61 AO): bei Auflösung Vermögen → andere gemeinnützige Org",
        "Klausel 'zeitnahe Mittelverwendung' (§ 55): Mittel binnen 2 Jahren einsetzen"
      ],
      "externalLinks": [
        {
          "label": "Mustersatzung Anlage 1 AO",
          "url": "https://www.gesetze-im-internet.de/ao_1977/anlage_1.html"
        },
        {
          "label": "§ 52 AO Gemeinnützige Zwecke",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__52.html"
        }
      ],
      "warning": "Lass die Satzung VOR Eintragung vom Finanzamt prüfen ('vorläufige Bescheinigung'). Spart Korrekturen nach Eintragung."
    },
    "gruendungs-vers": {
      "checklist": [
        "e.V.: ≥ 7 Mitglieder bei Gründung (kann später unter 7 fallen, aber min. 3)",
        "e.V.: Gründungsprotokoll mit Satzungsbeschluss + Vorstandswahl",
        "gUG: Notartermin + Stammkapital ab 1 € (realistisch 500-5.000 €)",
        "Vorstand / Geschäftsführer benennen (Identifikationsnachweis)"
      ]
    },
    "register": {
      "checklist": [
        "Notariell beglaubigte Anmeldung (e.V.: nur Vorstandsunterschriften beglaubigt, Satzung nicht)",
        "Bei e.V.: Original-Satzung + Gründungsprotokoll",
        "Bei gUG: vollständige Notar-Anmeldung"
      ],
      "description": "e.V. → Vereinsregister beim Amtsgericht (~50 € Gebühr). gUG → Handelsregister (~150 €). Dauert 2-6 Wochen."
    },
    "fa-gemeinnuetzigkeit": {
      "checklist": [
        "FsE für gemeinnützige Körperschaften",
        "Satzung beifügen",
        "Tätigkeitsbeschreibung der ersten 12 Monate",
        "Bescheid abwarten (4-12 Wochen)",
        "Alle 3 Jahre Freistellungsbescheid via Steuererklärung erneuern (KSt-1 + Anlage Gem)"
      ],
      "externalLinks": [
        {
          "label": "ELSTER FsE Vereine",
          "url": "https://www.elster.de/eportal/formulare-leistungen/alleformulare/fsekoerp"
        }
      ],
      "description": "ELSTER: Fragebogen zur steuerlichen Erfassung + Antrag auf Gemeinnützigkeit. FA stellt 'Bescheid über die Erfüllung der satzungsmäßigen Voraussetzungen' aus."
    },
    "spendenquittungen": {
      "externalLinks": [
        {
          "label": "Amtliches Muster Zuwendungsbestätigung",
          "url": "https://www.bundesfinanzministerium.de/Content/DE/Standardartikel/Themen/Steuern/Steuerarten/Einkommensteuer/2017-09-13-Verwendung-der-amtlichen-Muster-fuer-Zuwendungsbestaetigungen.html"
        }
      ],
      "extendedNotes": [
        "Bis 300 € pro Spende: vereinfachter Nachweis (Kontoauszug + Beleg) reicht, keine formelle Quittung nötig.",
        "Über 300 €: Pflicht zur formellen Zuwendungsbestätigung nach amtlichem Muster.",
        "10 Jahre Aufbewahrung der Doppel-Quittungen!"
      ],
      "description": "Sobald Freistellungsbescheid da: berechtigt, Zuwendungsbestätigungen auszustellen. Pflicht: amtliches Muster verwenden, fortlaufende Nummerierung."
    }
  },
  "unternehmenskauf": {
    "suche": {
      "checklist": [
        "Branchen-Fokus + Größenrahmen (Umsatz, EBITDA, Mitarbeiter) festlegen",
        "Region eingrenzen",
        "Plattformen prüfen: Nexxt-change.org, DUB.de, BIZ-trade",
        "IHK-Nachfolge-Lotsen kontaktieren",
        "M&A-Berater nur ab Deal-Volumen > 1 Mio. € sinnvoll"
      ],
      "externalLinks": [
        {
          "label": "nexxt-change (offizielle KfW/IHK-Börse)",
          "url": "https://www.nexxt-change.org"
        },
        {
          "label": "DUB Unternehmensbörse",
          "url": "https://www.dub.de"
        },
        {
          "label": "BIZ-trade",
          "url": "https://www.biz-trade.de"
        }
      ]
    },
    "loi": {
      "checklist": [
        "NDA beidseitig unterzeichnet",
        "Indikatives Preisangebot (Range, z.B. 4-6x EBITDA)",
        "Exklusivitätszeitraum 60-90 Tage",
        "Bedingungen: Due-Diligence-Vorbehalt, Finanzierungs-Vorbehalt, Wettbewerbsschutz Verkäufer",
        "Datenraum-Zugang sichergestellt"
      ]
    },
    "due-diligence": {
      "checklist": [
        "Financial DD: 3-Jahres-BWA, Bilanzen, Forderungen, Verbindlichkeiten, EBITDA-Bereinigung",
        "Tax DD: laufende Betriebsprüfung? Latente Steuern? Verlustvorträge?",
        "Legal DD: laufende Verträge, Mietverträge, Arbeitsverträge, IP, Rechtsstreitigkeiten",
        "Commercial DD: Kundenkonzentration (Top-3 < 30 % Umsatz?), Wettbewerb, Marktanteil",
        "HR-DD: Schlüssel-Mitarbeiter, Pensionsverpflichtungen, Tarifverträge",
        "IT-DD: Lizenzen, Cybersecurity-Audit, technische Schulden",
        "Environmental DD bei Industrie: Altlasten-Risiko"
      ]
    },
    "deal-struktur": {
      "extendedNotes": [
        "**Asset Deal**: Käufer bekommt Step-up (AfA neu auf Kaufpreis), Risiken bleiben beim Verkäufer. Aber: Mietverträge, Arbeitsverträge (§ 613a BGB!), Lizenzen müssen einzeln übertragen werden.",
        "**Share Deal**: Einfach (Notar, Anteilsübertragung), alles bleibt drin. Käufer übernimmt ABER alle Altlasten. Verkäufer profitiert von 95 %-Befreiung (bei Holding) oder Teileinkünfteverfahren (40 % steuerbegünstigt privat).",
        "Faustregel: Käufer will Asset Deal, Verkäufer will Share Deal, Preis bildet die Steuerdifferenz ab.",
        "§ 613a BGB beachten: Bei Asset Deal gehen Arbeitsverhältnisse trotzdem mit über. Mitarbeiter haben Widerspruchsrecht (1 Monat)."
      ],
      "description": "Asset = einzelne Vermögensgegenstände kaufen (du wählst aus). Share = Anteile an der GmbH/AG kaufen (alles drin, auch Risiken). Steuerliche Konsequenzen massiv unterschiedlich."
    },
    "finanzierung": {
      "checklist": [
        "Eigenkapital 20-40 % (Banken erwarten Skin in the Game)",
        "KfW ERP-Kapital für Gründung (bis 500k unbesichert) oder ERP-Förderkredit",
        "Hausbank-Finanzierung mit Bürgschaftsbank-Absicherung wenn Sicherheiten fehlen",
        "Verkäufer-Darlehen: 10-30 % des KP, 3-7 Jahre Laufzeit, oft günstige Zinsen",
        "Earn-Out: variable Kaufpreis-Komponente abhängig von Folgejahren-EBITDA",
        "Mezzanine / Family Office bei größeren Deals"
      ],
      "externalLinks": [
        {
          "label": "KfW Nachfolge-Finanzierung",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCnden-Erweitern/Finanzierungsangebote/Unternehmen-erben-und-%C3%BCbernehmen/"
        },
        {
          "label": "Bürgschaftsbanken",
          "url": "https://www.vdb-info.de"
        }
      ],
      "description": "Selten 100 % Eigenkapital. Typischer Mix: 20-30 % EK + Bank-Finanzierung + Verkäufer-Darlehen + ggf. Earn-Out."
    },
    "spa": {
      "checklist": [
        "Garantie-Katalog: Bilanzgarantien, Steuergarantien, Eigentumsgarantien, Compliance, IP",
        "Haftungs-Cap (typisch 10-30 % KP) + De-Minimis-Schwelle",
        "Verjährung Garantien (typ. 18-24 Monate, Steuern bis Verjährung)",
        "MAC-Klausel (Material Adverse Change) bis Closing",
        "W&I-Versicherung (Warranty & Indemnity) bei Deals > 5 Mio. erwägen",
        "Conditions Precedent: Kartellfreigabe, Bank-Zusage, Schlüssel-Mitarbeiter-Bleibegarantie"
      ],
      "description": "Share Deal: Notar Pflicht (~1,5 % vom KP). Asset Deal: schriftlich reicht meist (außer Grundstücke). Garantie-Katalog ist DAS zentrale Verhandlungsfeld."
    },
    "closing-100tage": {
      "checklist": [
        "Closing-Memo: alle CPs erfüllt, Übergabe-Bilanz, Stichtags-Inventur",
        "Bank-Konten umstellen, Vollmachten neu, HR-Eintrag GF-Wechsel",
        "Kommunikation: Mitarbeiter (Tag 1!), Kunden (Top-20 persönlich), Lieferanten",
        "Verkäufer-Übergabezeit fixieren (3-12 Monate, oft als Berater)",
        "100-Tage-Plan: 5 Quick Wins identifizieren, keine Großumbauten in Phase 1",
        "Monats-Reporting ab Tag 1, Cashflow eng monitoren"
      ],
      "description": "Closing = Kaufpreis fließt, Anteile/Assets übergehen. Danach: erste 100 Tage entscheiden, ob die Übernahme funktioniert."
    }
  },
  "meta-ads-setup": {
    "phase1-business-manager": {
      "checklist": [
        "business.facebook.com öffnen + 'Konto erstellen'",
        "Unternehmens-Name (= Firmenname) + dein Name + Business-Email",
        "Unternehmens-Adresse + USt-ID",
        "Zeitzone + Währung (EUR) setzen",
        "2-Faktor-Authentifizierung aktivieren (Pflicht seit 2024)",
        "Backup-Admin hinzufügen (2. Founder mit Admin-Rechten)",
        "Email-Bestätigung in deinem Posteingang klicken"
      ],
      "externalLinks": [
        {
          "label": "Meta Business Manager",
          "url": "https://business.facebook.com"
        }
      ],
      "warning": "NIEMALS Ad-Account direkt aus Privat-Profil heraus erstellen. Bei Profil-Sperre = Werbung sofort weg. Business Manager ist Pflicht-Layer."
    },
    "phase2-asset-setup": {
      "checklist": [
        "Falls noch keine Facebook-Page: facebook.com/pages/create → Brand-Page anlegen",
        "Business Manager → 'Konten' → 'Seiten' → 'Hinzufügen' → eigene Page wählen",
        "Falls Instagram: zuerst auf Business-Account upgraden (Insta-App → Settings → Account → 'Zu Business wechseln')",
        "Business Manager → 'Konten' → 'Instagram-Konten' → 'Hinzufügen'",
        "Instagram mit Facebook-Page verlinken (Pflicht für 'View Instagram Insights')"
      ]
    },
    "phase3-pixel-capi": {
      "checklist": [
        "Business Manager → 'Datenquellen' → 'Pixel' → 'Erstellen'",
        "Pixel-Name: Brand-Name + '-Pixel'",
        "Webseite-URL eingeben",
        "Shopify-Brands: 'Facebook & Instagram'-App installieren → Pixel + CAPI automatisch",
        "Non-Shopify: Pixel-Code in <head>-Tag der Webseite oder via GTM",
        "Standard-Events einrichten: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase",
        "CAPI aktivieren (Shopify automatisch, sonst sGTM via Stape)",
        "Meta Pixel Helper (Chrome-Extension) installieren + Pixel auf eigener Seite testen"
      ],
      "externalLinks": [
        {
          "label": "Events Manager",
          "url": "https://business.facebook.com/events_manager2"
        },
        {
          "label": "Shopify Meta-App (Shop-Setup)",
          "url": "https://apps.shopify.com/facebook"
        },
        {
          "label": "→ Pixel+CAPI Detail-Playbook",
          "url": "/playbook/performance-marketing-stack"
        }
      ]
    },
    "phase4-domain-aem": {
      "checklist": [
        "Business Manager → 'Brand Safety' → 'Domains' → 'Domain hinzufügen'",
        "Eigene Domain (z.B. brandx.de) eingeben",
        "Verifizierungs-Methode: DNS-TXT-Record (Standard) oder Meta-Tag",
        "Bei DNS: TXT-Record in IONOS/Cloudflare/Namecheap einfügen",
        "Auf 'Verifizieren' klicken (DNS-Propagation 1-48h)",
        "Events Manager → Pixel → 'Aggregated Event Measurement'",
        "Top-8-Events priorisieren: 1) Purchase, 2) AddToCart, 3) InitiateCheckout, 4) ViewContent, ...",
        "Value-Optimization aktivieren für Purchase (Bidding auf Revenue statt nur Conversions)"
      ],
      "warning": "Ohne Domain-Verifizierung: kein iOS-Tracking, Lookalike-Audiences nicht möglich, Performance -30-60 %.",
      "description": "Pflicht seit iOS 14.5: Domain verifizieren + max 8 Conversion-Events priorisieren. Ohne das kein Tracking auf iOS-User."
    },
    "phase5-werbekonto": {
      "checklist": [
        "Business Manager → 'Konten' → 'Werbekonten' → 'Hinzufügen' → 'Neu erstellen'",
        "Werbekonto-Name: Brand-Name + Markt (z.B. 'BrandX-DE')",
        "Zeitzone: Europe/Berlin",
        "Währung: EUR",
        "Zahlungsmethode hinzufügen: Kreditkarte (Standard) oder SEPA-Lastschrift",
        "Rechnungsadresse + USt-ID einfügen (Pflicht für Reverse-Charge)",
        "Spending-Limit setzen (z.B. 5.000 €/Mon Cap als Schutz)"
      ],
      "description": "Werbekonto unter Business Manager. Zahlung per Kreditkarte / SEPA / PayPal. Mehrere Werbekonten möglich (z.B. 1 pro Marktplatz)."
    },
    "phase6-audiences": {
      "checklist": [
        "Business Manager → 'Zielgruppen' → 'Custom Audience erstellen'",
        "Custom Audience 1: 'Website-Besucher 30 Tage' (Pixel-basiert)",
        "Custom Audience 2: 'AddToCart-Visitors 30 Tage' (Cart-Abandoner-Pool)",
        "Custom Audience 3: 'Käufer 180 Tage' (Repeat-Buyer-Source)",
        "Custom Audience 4: 'Email-Liste hochladen' (CSV-Upload, gehashte Emails)",
        "Custom Audience 5: 'Insta-Page-Engager 90 Tage' (Organic-Reach-Reaktivierung)",
        "Lookalike erstellen: Source = 'Käufer 180 Tage', Country = DE, Size = 1 % (kleinste = ähnlichste)",
        "Weitere Lookalikes: 2 %, 3 %, 5 % (für Skalierung später)"
      ],
      "description": "Custom Audiences (eigene Käufer/Visitors) + Lookalike-Audiences (ähnliche User) sind die Foundation für gute Targeting-Performance."
    },
    "phase7-erste-kampagne": {
      "checklist": [
        "Ads Manager → '+ Erstellen' → Ziel: 'Verkäufe' (Conversion)",
        "Performance-Goal: 'Maximize number of conversions' (Start) oder 'Maximize value' (mit Pixel-Value-Tracking)",
        "Conversion-Location: Website (nicht Catalog/Shopping App)",
        "Pixel auswählen + Pixel-Event: 'Purchase'",
        "Ad-Set 1: Tagesbudget 30 €, Targeting Lookalike 1% Käufer, Optimierung Conversions",
        "Ad-Set 2: Tagesbudget 30 €, Targeting Custom Audience 'AddToCart-Abandoner', Retargeting",
        "Ad-Set 3 (optional): Tagesbudget 30 €, Targeting Broad (Open-Targeting für Algorithmus)",
        "Pro Ad-Set: 2 Creatives (1 UGC-Video + 1 Carousel oder Static Image)",
        "Headline + Primary Text + CTA pro Creative (max 5 Headlines, max 5 Texte für Dynamic Creative)",
        "Placement: Advantage+ Placements (Algorithmus optimiert über Reels/Feed/Stories)",
        "Sprache: Deutsch + Englisch (für Touristen-Reach)"
      ],
      "description": "Conversion-Kampagne (= Sales-Optimization). Struktur: Campaign → Ad Set (Targeting) → Ad (Creative). 3-2-2-Setup empfohlen für Start."
    },
    "phase8-publish-review": {
      "checklist": [
        "Pre-Publish-Check: Pixel feuert? Domain verifiziert? Targeting korrekt? Budget plausibel?",
        "Compliance-Checks: kein 'Vorher-Nachher', keine 'Du'-Anrede in Text, keine ungeprüften Health-Claims",
        "Publish-Button klicken",
        "Status checken: 'In Review' → 'Active' (1-24h)",
        "Bei 'Rejected': Klick auf Ad → Review-Begründung lesen + Fix",
        "Erste 24-48h NICHT optimieren, Algorithmus braucht Learning-Phase",
        "Day-3 erste Performance-Review: ROAS, CPM, CTR, CPC",
        "Day-7 entscheiden: Skalieren (Tagesbudget +20-50%) oder Killen (ROAS < 1)"
      ],
      "warning": "Meta-Ad-Review dauert 1-24h. Falls abgelehnt: Creative anpassen + neu submitten. Bei wiederholten Ablehnungen: Account-Quality-Score sinkt.",
      "description": "Vor Publish: Compliance-Review von Meta (1-24h). Häufigste Ablehnungs-Gründe: Vorher-Nachher, Übertreibungen, Personalisierung in Body-Text."
    }
  },
  "klaviyo-setup": {
    "phase1-account": {
      "checklist": [
        "klaviyo.com/sign-up öffnen",
        "Business-Email + Passwort + Firmen-Name",
        "Industry wählen (Beauty, Apparel, Electronics, etc., beeinflusst Templates)",
        "Anzahl monatlicher Sends erwartet (relevant für Plan-Empfehlung)",
        "Account-Sprache: Deutsch (für Templates), aber Klaviyo-UI primär englisch",
        "2FA aktivieren (Pflicht seit 2024)"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo Anmeldung",
          "url": "https://www.klaviyo.com/signup"
        }
      ]
    },
    "phase2-shop-integration": {
      "checklist": [
        "Klaviyo → 'Integrations' → Shop-System suchen (Shopify, WooCommerce, etc.)",
        "Shopify-Brands: Klaviyo-App im Shopify-Store installieren → API-Key wird auto-übergeben",
        "Andere Shops: API-Key generieren + in Klaviyo eintragen",
        "Daten-Sync abwarten (5-30 min für Erst-Import)",
        "Verifizieren: Klaviyo-Profile-Seite zeigt jetzt deine Shop-Kunden",
        "Browse-Tracking-Pixel auf Webseite einbauen (Shopify auto, sonst manuell in <head>)",
        "Test: eigene Email öffnen → Klaviyo-Profil sollte 'last_email_open' tracken"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo Shopify-Doku",
          "url": "https://help.klaviyo.com/hc/en-us/articles/115005084787"
        }
      ]
    },
    "phase3-sender-domain": {
      "checklist": [
        "Klaviyo → 'Settings' → 'Domains and hosting'",
        "'Add a domain' → eigene Domain (z.B. brandx.de)",
        "Sender-Email-Address: hello@brandx.de oder newsletter@brandx.de (NICHT noreply@)",
        "DKIM-Records: 3 CNAME-Records in Domain-Provider (IONOS/Cloudflare) einfügen",
        "SPF-Record: TXT-Record für 'v=spf1 include:_spf.klaviyo.com ~all'",
        "DMARC-Record: TXT-Record 'v=DMARC1; p=none; rua=mailto:dmarc@brandx.de'",
        "Klaviyo → 'Verify Domain' (DNS-Propagation 1-48h)",
        "Mail-Tester-Test: Send Test-Mail an Mail-Tester-Address → Score > 8/10 anstreben"
      ],
      "externalLinks": [
        {
          "label": "Mail-Tester (Spam-Score)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "MX Toolbox (DNS-Check)",
          "url": "https://mxtoolbox.com"
        }
      ],
      "warning": "DKIM/SPF/DMARC Pflicht seit Februar 2024 (Gmail/Yahoo Bulk-Sender-Anforderungen). Ohne korrekt = Mails im Spam."
    },
    "phase4-liste-opt-in": {
      "checklist": [
        "Klaviyo → 'Lists & Segments' → '+ Create List'",
        "Liste-Name: 'Newsletter' (Brand-Email-List)",
        "Opt-In-Process: Double-Opt-In aktivieren (DSGVO-Pflicht DACH)",
        "Welcome-Email-After-Confirm-Template anpassen (Brand-Voice + Discount-Code)",
        "Klaviyo → 'Sign-up Forms' → '+ Create Sign-up Form'",
        "Form-Typ: 'Pop-up' (Exit-Intent oder Time-based 5 sek)",
        "Form-Design: 1 Frage (Email) + 'Get 10% off'-Hook",
        "Trigger: 'on exit intent' (für Cart-Abandonment-ähnliche Capture)",
        "Form publishen + auf eigener Webseite testen",
        "DSGVO-Footer in Form: Datenschutz-Link + Klaviyo als AVV-Partner"
      ],
      "description": "Newsletter-Liste anlegen + DSGVO-konformes Double-Opt-In + Pop-Up auf Webseite zum Subscribe-Capture."
    },
    "phase5-welcome-flow": {
      "checklist": [
        "Klaviyo → 'Flows' → '+ Create Flow' → 'Browse our list of flows' → 'Welcome Series'",
        "Trigger: 'List Subscription' → eigene Liste wählen",
        "Email 1 (sofort): Welcome + 10 % Discount + 3 Bestseller",
        "Email 2 (+1 Tag): Reviews + Trust-Signals",
        "Email 3 (+3 Tage): Founder-Story",
        "Email 4 (+5 Tage): Discount-Reminder (läuft in 7 Tagen ab)",
        "Email 5 (+14 Tage): Cross-Sell / Bundle",
        "Pre-Header-Text bei jeder Mail (Open-Rate-Hebel)",
        "Discount-Code-Generator: 1-time-Use pro Kunde, 14 Tage Gültigkeit",
        "Mobile-Render-Check: jede Email in Klaviyo-Preview prüfen"
      ],
      "externalLinks": [
        {
          "label": "→ Welcome-Flow Detail-Playbook (5 Phasen)",
          "url": "/playbook/email-marketing-stack"
        }
      ],
      "description": "5-7-Email-Sequenz nach Sign-Up. Email 1 macht 60-80 % der Sales, investier am meisten Zeit hier."
    },
    "phase6-test-golive": {
      "checklist": [
        "Test-Sign-Up via Pop-Up auf eigener Webseite",
        "Confirmation-Email landet in Inbox (nicht Spam)",
        "Welcome-Flow Email 1 landet in Inbox + Discount-Code funktioniert beim Checkout",
        "Mail-Tester-Score > 8/10",
        "GlockApps (optional) für Provider-Specific-Deliverability (Gmail, Outlook, Yahoo)",
        "Flow auf 'Live' setzen (von 'Draft')",
        "Erste 7 Tage täglich Klaviyo-Dashboard checken: Opens, Clicks, Conversions"
      ],
      "externalLinks": [
        {
          "label": "Mail-Tester",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "GlockApps (Deliverability-Test)",
          "url": "https://glockapps.com"
        }
      ],
      "warning": "Spam-Score < 8/10 fixen vor Go-Live. Sender-Reputation einmal kaputt = 4-12 Wochen Recovery.",
      "description": "Vor Live: kompletter Flow-Test + Spam-Score-Check + Deliverability."
    }
  },
  "google-ads-merchant-console-setup": {
    "phase1-google-ads-account": {
      "checklist": [
        "ads.google.com → 'Jetzt starten' → Google-Account einloggen",
        "WICHTIG: 'Skip to Expert Mode' (NICHT Smart-Mode wählen)",
        "Konto-Name: Brand-Name",
        "Zeitzone: Europe/Berlin",
        "Währung: EUR",
        "Rechnungs-Profil: Firmen-Daten + USt-ID + SEPA/Kreditkarte",
        "2FA + 2 Admins (Backup gegen Lockout)"
      ],
      "externalLinks": [
        {
          "label": "Google Ads Anmeldung",
          "url": "https://ads.google.com"
        }
      ]
    },
    "phase2-conversion-tracking": {
      "checklist": [
        "Google Ads → 'Tools & Settings' → 'Conversions' → '+ Neue Conversion-Aktion'",
        "Source: 'Website'",
        "Conversion-Goal: 'Käufe'",
        "Conversion-Wert: 'Use different values per conversion' (für Revenue-Tracking)",
        "Tag-Setup: Shopify hat native Integration (Google-Channel-App)",
        "Non-Shopify: Google Tag (gtag.js) via GTM einbauen",
        "Enhanced Conversions aktivieren (Email-Hash → besseres iOS-Match)",
        "Conversion-Test über Tag Assistant Chrome-Extension"
      ]
    },
    "phase3-merchant-center": {
      "checklist": [
        "merchants.google.com → 'Get Started'",
        "Firmen-Daten + Webseite verifizieren (selbe Domain wie Search Console, siehe nächster Step)",
        "'Products' → 'Feeds' → '+ Feed hinzufügen'",
        "Country: Deutschland · Language: Deutsch",
        "Feed-Methode: 'Shopify Integration' (Shopify Google-Channel-App nutzt diese)",
        "Manuell-Upload: CSV mit Pflicht-Spalten (id, title, description, link, image_link, availability, price, brand, gtin, condition)",
        "Disapprovals fixen: Klick auf jedes 'Disapproved' Produkt → Reason lesen + fix (oft fehlt GTIN oder image_link)",
        "Schipping-Settings: Country-Pricing in 'Tools' → 'Shipping and returns'",
        "Returns-Policy in Merchant Center hinterlegen (sonst niedrigere Ad-Position)"
      ],
      "externalLinks": [
        {
          "label": "Google Merchant Center",
          "url": "https://merchants.google.com"
        }
      ],
      "warning": "Feed-Disapprovals = Produkte erscheinen nicht in Shopping-Ads. Disapprovals MUSST du innerhalb 28 Tagen fixen."
    },
    "phase4-search-console": {
      "checklist": [
        "search.google.com/search-console öffnen",
        "Property-Typ: 'Domain' (umfasst www, http/https, subdomains), empfohlen",
        "Domain eingeben + DNS-TXT-Record im Domain-Provider verifizieren",
        "Alternative: URL-Prefix-Property + HTML-Tag/Meta-Verifizierung",
        "Sitemap einreichen: '/sitemap.xml' (Shopify auto bei domain.de/sitemap.xml)",
        "Coverage-Report prüfen: 'Indexed' vs 'Excluded' Pages",
        "Mobile-Usability-Report (häufige Fehler: Touch-Targets too small, Content wider than screen)",
        "Core Web Vitals-Report: LCP, INP, CLS, Grün anstreben"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        }
      ],
      "description": "Search Console = Free-SEO-Tool von Google. Zeigt: Search-Queries, Ranking-Positionen, Click-Through-Rate, Indexing-Issues."
    },
    "phase5-ads-merchant-link": {
      "checklist": [
        "Google Ads → 'Tools & Settings' → 'Linked Accounts'",
        "Merchant Center suchen + 'Link' klicken",
        "Im Merchant Center die Anfrage bestätigen",
        "Search Console + Google Ads ebenfalls verknüpfen (Search-Queries-Insights)",
        "GA4-Property mit Google Ads verlinken (für Audience-Sharing)"
      ],
      "description": "Damit Ads auf den Produkt-Feed zugreifen kann."
    },
    "phase6-brand-defense-kampagne": {
      "checklist": [
        "Google Ads → '+ Neue Kampagne' → Ziel 'Verkäufe' → Typ 'Suchnetzwerk'",
        "Kampagnen-Name: 'Brand-Defense'",
        "Standort: Deutschland · Sprachen: Deutsch + Englisch",
        "Budget: 10-30 €/Tag (erst Test)",
        "Bidding: 'Maximize Conversion Value' (Start)",
        "Anzeigengruppe: 'Brand-Keywords'",
        "Keywords (Exact-Match): [deine-marke], [DeineMarke], [marke kaufen], [marke + Top-Produkt]",
        "Negative Keywords: Konkurrenz-Brand-Namen ausschließen",
        "Anzeigen: 3 verschiedene Headlines + 2 Descriptions + Final-URL deine Homepage",
        "Sitelinks (Erweiterungen): Top-Kategorien deines Shops"
      ],
      "externalLinks": [
        {
          "label": "→ Detail Google Ads Search/Shopping/PMax",
          "url": "/playbook/performance-marketing-stack"
        }
      ],
      "description": "Brand-Defense ist Pflicht-Kampagne, verhindert dass Konkurrenten auf deine Marke bieten. CPC 0,05-0,30 €, ROAS 10-50x."
    },
    "phase7-pmax-publish": {
      "checklist": [
        "Google Ads → '+ Neue Kampagne' → 'Performance Max'",
        "Conversion-Goal: 'Käufe'",
        "Budget: 30-100 €/Tag",
        "Asset-Group 1: Top-Bestseller-Produkte",
        "Pflicht-Assets: 5 Headlines, 5 Descriptions, 1 Long-Headline, 5+ Bilder, 1+ Logo, 1+ Video (Square + Landscape)",
        "Audience Signals: Customer-Lists + Lookalike + Interest-Targeting",
        "Standorte: Deutschland",
        "Final-URL-Expansion: deaktivieren (für strikte Landing-Page-Kontrolle)",
        "Brand-Exclusions in Account-Setting: eigene Brand-Keywords ausschließen (gegen Kannibalisierung)",
        "Kampagne 'Aktivieren' → Review 24h",
        "Erste 14-30 Tage: NICHT optimieren (Learning-Phase). Erst dann iterativ verbessern"
      ],
      "externalLinks": [
        {
          "label": "→ Detail PMax-Setup-Playbook",
          "url": "/playbook/performance-marketing-stack"
        }
      ],
      "description": "PMax als Haupt-Kampagne für Shopping + Search + Display + YouTube. Asset-Groups + Audience-Signals."
    }
  },
  "seo-step-by-step": {
    "phase1-foundation": {
      "checklist": [
        "Google Search Console: Property anlegen + Sitemap einreichen",
        "GA4 aktiv (siehe Google-Ads-Setup-Playbook)",
        "robots.txt prüfen: nur admin-Bereich gesperrt, /sitemap.xml erlaubt",
        "Sitemap.xml verifizieren (Shopify auto unter /sitemap.xml)",
        "Indexierungs-Check: site:deinedomain.de in Google → Pages indexiert?",
        "Wenn < 50% indexiert: 'Coverage Report' in GSC analysieren + fixen"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "→ GA4-Setup Playbook",
          "url": "/playbook/google-ads-merchant-console-setup"
        }
      ]
    },
    "phase2-tech-seo": {
      "checklist": [
        "PageSpeed Insights: Homepage + Top-3-Kategorie + Top-3-Produkt-Pages testen",
        "Core Web Vitals: LCP < 2,5s, INP < 200ms, CLS < 0,1 → grün anstreben",
        "Image-Optimization: TinyIMG/Crush Pics für Shopify, WebP-Format, Lazy-Loading",
        "Mobile-First: jede Seite auf Smartphone testen (60-80% Traffic)",
        "URL-Struktur: kurz + keyword-haltig (z.B. /yogamatte-anti-rutsch statt /product-1234)",
        "Internal Linking: jede Page 3-5 interne Links zu themenverwandten Pages",
        "Breadcrumbs aktiv (visuell + Schema-Markup)",
        "Screaming Frog Audit (free bis 500 URLs): 404s, Redirects, Duplicate Title-Tags fixen"
      ],
      "externalLinks": [
        {
          "label": "PageSpeed Insights",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "Screaming Frog (Free bis 500 URLs)",
          "url": "https://www.screamingfrog.co.uk/seo-spider/"
        },
        {
          "label": "Sitebulb",
          "url": "https://sitebulb.com"
        }
      ]
    },
    "phase3-keyword-research": {
      "checklist": [
        "Seed-Keywords definieren (5-10 core terms zu deinem Business)",
        "Ahrefs/SEMrush: Volume + Difficulty + Intent pro Keyword",
        "Money-Keywords priorisieren: 'kaufen', 'beste', 'vergleich', 'test'",
        "Long-Tail-Keywords: 4-6-Wort-Keywords mit Difficulty < 30",
        "Konkurrenz-Analyse: Ahrefs 'Top Pages' der Top-3-Konkurrenten kopieren",
        "100-200 Keywords sammeln in Spreadsheet (Volume + KD + Intent + Priority)",
        "Top-20 als 'Tier-1' für 1. Quartal Content-Plan"
      ],
      "externalLinks": [
        {
          "label": "Ahrefs",
          "url": "https://ahrefs.com"
        },
        {
          "label": "SEMrush",
          "url": "https://www.semrush.com"
        },
        {
          "label": "Google Keyword Planner (in Google Ads, kostenlos)",
          "url": "https://ads.google.com/home/tools/keyword-planner"
        }
      ]
    },
    "phase4-content-plan": {
      "checklist": [
        "Pillar-Themen identifizieren (3-5 Master-Topics in deinem Nischen-Bereich)",
        "Pro Pillar: 5-10 Cluster-Topics (Detail-Artikel die zum Pillar verlinken)",
        "Content-Brief pro Artikel: Target-Keyword + Search-Intent + Wettbewerb-Top-3 + Outline",
        "AI-Hybrid: ChatGPT/Claude für Erst-Draft, Human-Editor für Polish + Facts",
        "Pillar-Content schreiben (3.000-5.000 Wörter, alles zu einem Topic)",
        "Cluster-Articles (1.000-2.000 Wörter, je ein Sub-Topic)",
        "Internal Linking: Cluster → Pillar, Pillar → alle Cluster",
        "Visuals: 1 Bild/Grafik pro 300-500 Wörter (Engagement-Boost)"
      ],
      "description": "Pillar-Content (3.000+ Wörter) + Cluster-Posts (1.000-2.000 Wörter). Topic-Authority aufbauen."
    },
    "phase5-on-page": {
      "checklist": [
        "Title-Tag: Target-Keyword vorne, max 60 Zeichen, CTR-optimiert",
        "Meta-Description: 150-160 Zeichen, Call-to-Action, Target-Keyword",
        "H1: Target-Keyword + Modifier (z.B. 'beste', '2026')",
        "H2/H3: Sub-Topics mit Long-Tail-Variations",
        "URL-Slug: kurz + keyword-haltig (z.B. /yogamatte-anti-rutsch)",
        "Image-Alt-Tags: descriptiv + keyword (NICHT keyword-stuffing)",
        "Image-Dateinamen: yogamatte-anti-rutsch-blau.jpg statt IMG_4567.jpg",
        "Internal Links: 3-5 zu thematisch verwandten Pages",
        "External Links: 1-2 zu Authority-Quellen (Studien, .gov, .edu)"
      ],
      "description": "Title, Meta, H1, H2, URL-Slug, Schema, Image-Alt-Tags. Pro Artikel ~2-3h sauber."
    },
    "phase6-schema-markup": {
      "checklist": [
        "Product-Schema auf jeder Produktseite (Name, Preis, Verfügbarkeit, Sterne, Reviews)",
        "Organization-Schema im Footer (Logo, Adresse, Social-Links)",
        "Breadcrumb-Schema (auch wenn nicht visuell)",
        "FAQ-Schema auf FAQ-Sektionen + Produktseiten",
        "Article-Schema bei Blog-Posts",
        "Review-Schema bei Customer-Reviews",
        "Rich Results Test bei Google: jedes Schema validieren",
        "Häufige Fehler: invalid Price-Format, fehlende required Properties"
      ],
      "externalLinks": [
        {
          "label": "Schema.org",
          "url": "https://schema.org"
        },
        {
          "label": "Google Rich Results Test",
          "url": "https://search.google.com/test/rich-results"
        },
        {
          "label": "Schema Markup Generator",
          "url": "https://technicalseo.com/tools/schema-markup-generator/"
        }
      ],
      "description": "Strukturierte Daten via Schema.org → Rich Snippets in SERP (Sterne, Preis, Verfügbarkeit). +20-40 % CTR."
    },
    "phase7-backlinks": {
      "checklist": [
        "Konkurrenz-Backlinks analysieren (Ahrefs/SEMrush)",
        "Top-50 Authority-Quellen extrahieren die zu Konkurrenten verlinken",
        "Outreach-Liste mit Hunter.io (Editor-Emails) anlegen",
        "Outreach-Email-Templates: Personalisiert + Wert-Angebot (Resource, Studie, Quote)",
        "Wöchentlich 20-50 Outreach-Mails versenden",
        "Broken-Link-Building: kaputte Links bei Authority-Sites finden + eigenen Content als Replacement vorschlagen",
        "HARO (Help A Reporter Out): Journalisten suchen Experten-Quotes",
        "Guest-Posts bei Branchen-Blogs (DA > 30, traffic > 5k/Mon)"
      ],
      "externalLinks": [
        {
          "label": "Pitchbox (Outreach-Standard)",
          "url": "https://pitchbox.com"
        },
        {
          "label": "Hunter.io (Email-Finder)",
          "url": "https://hunter.io"
        },
        {
          "label": "Ahrefs Backlink Checker",
          "url": "https://ahrefs.com/backlink-checker"
        }
      ],
      "warning": "Gekaufte Links + Link-Farmen = Google-Penalty-Risiko (Traffic kann auf 0 fallen). Slow + clean wachsen.",
      "description": "Backlinks sind weiterhin Top-3-Ranking-Faktor. Digital-PR + Broken-Link-Building > gekaufte Links."
    },
    "phase8-monitoring": {
      "checklist": [
        "Wöchentliches Search Console Review: Top-Queries + Klicks + CTR + Average Position",
        "Ahrefs/SEMrush Position-Tracker für Top-20 Target-Keywords",
        "GA4: SEO-Traffic + SEO-Conversions tracken",
        "Top-Performer-Posts identifizieren: update + erweitern",
        "Bottom-Performer (< 10 Klicks/Mon, > 6 Monate alt): redirect oder delete",
        "Google Algorithm-Updates verfolgen (Search Central Twitter/Blog)",
        "Backlink-Profile-Health: keine neuen toxischen Links?",
        "Monatlich: 1 neuer Pillar + 3-5 neue Cluster + 5 Backlinks Outreach"
      ],
      "description": "Rankings + Traffic + Conversion monitoren. Top-Performer skalieren, Bottom-Performer killen oder aktualisieren."
    }
  },
  "tiktok-ads-setup": {
    "phase1-business-center": {
      "checklist": [
        "business.tiktok.com öffnen + 'Get Started'",
        "Business-Email + Passwort + Firmen-Daten",
        "Zeitzone: Europe/Berlin",
        "Industrie wählen (relevant für Audience-Defaults)",
        "2FA aktivieren (Pflicht)",
        "Backup-Admin hinzufügen"
      ],
      "externalLinks": [
        {
          "label": "TikTok Business Center",
          "url": "https://business.tiktok.com"
        }
      ]
    },
    "phase2-tiktok-pixel": {
      "checklist": [
        "Business Center → 'Assets' → 'Web Events' → '+ Create'",
        "Pixel-Name: Brand-Name + '-Pixel'",
        "Installation: 'Shopify' (auto) oder 'Manual' (Code in <head>)",
        "Shopify-Brands: TikTok-Channel-App installieren → Pixel auto eingebunden",
        "Standard-Events: PageView, ViewContent, AddToCart, InitiateCheckout, CompletePayment",
        "Events API aktivieren (Server-Side) für höheres Match-Quality",
        "TikTok Pixel Helper (Chrome-Extension) auf eigener Seite testen",
        "Event Match Quality optimieren: Email + Phone gehashed mitsenden"
      ],
      "externalLinks": [
        {
          "label": "TikTok Pixel Setup-Doku",
          "url": "https://ads.tiktok.com/help/article/get-started-pixel"
        },
        {
          "label": "TikTok Events API",
          "url": "https://ads.tiktok.com/help/article/events-api"
        }
      ]
    },
    "phase3-werbekonto": {
      "checklist": [
        "Business Center → 'Accounts' → 'Ad Accounts' → '+ Create'",
        "Account-Name: Brand + Markt (z.B. 'BrandX-DE')",
        "Country: Germany · Currency: EUR · Timezone: Europe/Berlin",
        "Zahlungsmethode: Kreditkarte oder PayPal",
        "Rechnungs-Daten + USt-ID (Reverse-Charge)",
        "Spending-Limit setzen (z.B. 2.000 €/Mon Cap als Schutz)"
      ]
    },
    "phase4-audiences": {
      "checklist": [
        "Ads Manager → 'Audiences' → 'Create Audience'",
        "Custom Audience 1: 'Website-Visitors 30 Tage' (Pixel-basiert)",
        "Custom Audience 2: 'AddToCart-Visitors 30 Tage' (Cart-Abandoner)",
        "Custom Audience 3: 'Käufer 180 Tage'",
        "Custom Audience 4: 'Email-Liste hochladen' (CSV gehashed)",
        "Custom Audience 5: 'TikTok-Account-Engager 90 Tage' (Organic-Follower-Pool)",
        "Lookalike: Source 'Käufer 180 Tage', Country DE, Size 1% (kleinste = ähnlichste)",
        "Weitere Lookalikes 2%, 3%, 5% für Skalierung"
      ],
      "description": "Custom Audiences = eigene Daten (Pixel-Visitors, Käufer, Email-Liste). Lookalikes auf Käufer = beste Targeting-Quality."
    },
    "phase5-creative-vorbereiten": {
      "checklist": [
        "Creative-Format: 9:16 vertikal, 15-30 Sekunden",
        "Hook in den ersten 3 Sekunden (Frage, Problem, Behauptung)",
        "Demo + Vorteile + USPs (10-15 Sek Mittelteil)",
        "Call-to-Action am Ende ('Link in Bio', 'Jetzt kaufen')",
        "Captions / Subtitles eingebrannt (85 % schauen ohne Ton)",
        "UGC-Style: Phone-Aufnahme, real Person, kein Studio-Look",
        "5-10 Variations erstellen (TikTok Algorithmus testet automatisch)",
        "Bei Influencer-Content: 'Spark Ad'-Permission anfragen (Original-Post als Ad nutzen)"
      ],
      "externalLinks": [
        {
          "label": "Influee (UGC-Marketplace DACH)",
          "url": "https://influee.co"
        },
        {
          "label": "Insense (UGC + Whitelist)",
          "url": "https://insense.pro"
        }
      ],
      "description": "TikTok-Ads performen BESTE wenn sie wie organischer Content aussehen. UGC > Studio-Production. 9:16 vertikal Pflicht."
    },
    "phase6-erste-kampagne": {
      "checklist": [
        "Ads Manager → '+ Create Campaign' → Ziel: 'Website Conversions'",
        "Optimization-Event: 'Complete Payment'",
        "Pixel auswählen + Event-Verification",
        "Ad-Group 1: Tagesbudget 30 €, Targeting Lookalike 1% Käufer",
        "Ad-Group 2: Tagesbudget 30 €, Targeting Custom Audience 'AddToCart-Abandoner'",
        "Ad-Group 3: Tagesbudget 30 €, Targeting Broad (Algorithm-Optimization)",
        "Placement: Automatic Placements (TikTok empfiehlt)",
        "Pro Ad-Group: 2-3 Creative-Variations (Spark Ads aus organischen Posts ideal)",
        "Bidding-Strategie: 'Lowest Cost' (Start) → später 'Bid Cap' für Profit-Kontrolle"
      ],
      "description": "Conversion-Goal 'Complete Payment'. Spark-Ad-Format (organischer Look). 3-2-2-Setup."
    },
    "phase7-publish-review": {
      "checklist": [
        "Pre-Publish-Check: Pixel feuert? Targeting korrekt? Budget plausibel?",
        "Creative-Compliance: keine Personalisierung, keine Übertreibungen, keine Wettbewerber-Nennung",
        "Submit-Button + 'In Review'-Status",
        "Review-Zeit: 1-4h (oft schneller als Meta)",
        "Bei 'Rejected': Klick auf Ad → Reason lesen + Fix",
        "Erste 48h NICHT optimieren (Learning-Phase)",
        "Day-3 erste Review: ROAS, CPM, CTR, CPC, View-Through-Rate",
        "Day-7 entscheiden: Skalieren (Budget +30%) oder Killen (ROAS < 1)"
      ],
      "warning": "TikTok-Ads-Compliance ist strenger als Meta. Keine 'Vorher-Nachher'-Aussagen, keine Health-Claims ohne Belege, keine 'Du'-Ansprache in Werbe-Kontext.",
      "description": "TikTok-Review dauert 1-4h. Häufige Ablehnungs-Gründe: Vorher-Nachher, Übertreibungen, Wettbewerbs-Bashing."
    }
  },
  "creator-tiktok-instagram": {
    "fit-niche": {
      "checklist": [
        "1 Niche wählen: spezifisch + monetisierbar (z.B. 'Skincare für 40+' statt 'Beauty', 'Vegan Meal-Prep für Vielarbeitende' statt 'Kochen')",
        "1 Format wählen: Talking-Head, Voiceover-B-Roll, Tutorial, Story-Format, KONSISTENT halten",
        "Top 10 Konkurrenz-Accounts in deiner Niche identifizieren, was funktioniert?",
        "Niche-Test: 30 Tage 1 Post/Tag → wenn keine Views > 1.000 nach 4 Wochen: Niche/Format anpassen",
        "Monetarisierungs-Pfade pro Niche prüfen: Beauty/Health = Brand-Deals + Affiliate · Tech = Sponsored Posts · Finance = Eigene Kurse/Coaching · Lifestyle = UGC-Deals"
      ]
    },
    "account-setup": {
      "checklist": [
        "Username identisch auf TikTok + Instagram (Brand-Konsistenz)",
        "Profil-Bild gleich auf beiden Plattformen",
        "Bio: 1 Zeile WAS du machst + 1 CTA (z.B. 'Skincare für 40+ · Newsletter Link unten')",
        "Link-in-Bio: Linktree/Stan.store/Beacons (Newsletter + Brand-Deals-Form)",
        "Instagram-Business-Account umstellen (für Insights + Promoted Posts)",
        "TikTok-Pro-Account aktivieren (kostenlos, Insights)",
        "Höhlight-Reels (Instagram): Top-3-Topics als Story-Highlights",
        "Verified-Tick: erst beantragen ab 10k+ konsistenter Posts"
      ]
    },
    "content-routine": {
      "checklist": [
        "TikTok: 1 Post/Tag (besser 2x/Tag bei Skalierung)",
        "Instagram Reels: 4-5/Woche (Algo bevorzugt Reels über Feed)",
        "Stories: täglich 3-5 (für Engagement-Signal)",
        "Cross-Post-Strategie: TikTok-Video ohne Watermark → Reels (gleicher Content, 24h Versatz)",
        "Watermark-Remover: SnapTik / TikDown / SaveTok für sauberen Cross-Post",
        "Editing-Workflow: CapCut Pro mit eingebrannten Captions (85 % schauen ohne Ton)",
        "Hook in den ersten 1-3 Sekunden (Algo-Watch-Time-Faktor)",
        "Posting-Zeiten: TikTok DE 18-22h optimal · Instagram 11-13h + 19-21h"
      ],
      "externalLinks": [
        {
          "label": "CapCut Pro (Mobile-Editing)",
          "url": "https://www.capcut.com"
        },
        {
          "label": "Metricool (Scheduling + Analytics)",
          "url": "https://metricool.com"
        },
        {
          "label": "Buffer (Cross-Posting)",
          "url": "https://buffer.com"
        }
      ]
    },
    "algo-hacks": {
      "extendedNotes": [
        "**Top-3-TikTok-Algo-Faktoren 2026**: 1) Watch-Time (Video bis Ende = 100 %), 2) Re-Watch-Rate, 3) Save-Rate. Comments + Shares sind sekundär.",
        "**Watch-Time-Tipp**: Video unter 8 Sekunden = höhere Completion-Rate = höhere Reach. Sweet-Spot 6-12 Sekunden für Engagement-Bait.",
        "**Save-Bait**: Listen, Tutorials, Information-dense Posts werden mehr gespeichert. 'Speicher dir das für später' im CTA.",
        "**Instagram Reels-Algo**: ähnlich TikTok ABER zusätzlich profitiert von Cross-Posting in Stories + Original-Audio (eigene Sounds bevorzugt).",
        "**Shadow-Ban-Mythos**: meistens kein Shadow-Ban, sondern Algo-Phase. 7-14 Tage konstantes Posting → Algo bewertet neu.",
        "**Hashtag-Strategie 2026**: TikTok 3-5 spezifische Hashtags (10k-1M Reach), keine #fyp/#foryou-Spam. Instagram 3-8 Hashtags mit Mix aus großen + Niche.",
        "**Engagement-Pods**: NICHT mehr, Plattformen erkennen + bestrafen. Echte Community statt Pod-Engagement."
      ],
      "description": "Algorithmus-Faktoren ändern sich. Stand 2026: Watch-Time + Save-Rate + Re-Watch sind Top-Signale."
    },
    "monetisierung": {
      "checklist": [
        "**Pfad 1 (0-10k Follower)**: KEINE Monetarisierung. Audience aufbauen. Excel-Sheet für Einnahmen-Tracking starten falls trotzdem etwas reinkommt.",
        "**Pfad 2 (5k-25k Follower)**: Affiliate-Links über Linktree/Stan.store. Amazon PartnerNet (1-10 % Commission) oder direkte Brand-Affiliate (15-50 %). Erste echte Einnahmen.",
        "**Pfad 3 (10k-50k Follower)**: TikTok Creator Fund (USA aktiviert, EU teilweise, meist niedrig 0,02-0,04 € pro 1.000 Views). Instagram Reels-Bonus (ab und zu aktiv).",
        "**Pfad 4 (10k-100k Follower)**: Brand-Deals. Sweet-Spot 100-500 € pro Sponsored-Post bei < 50k Followern, 500-3.000 € bei 50-100k. Sponsoring-Vertrag PFLICHT (Buy-Out + Usage-Rights).",
        "**Pfad 5 (50k+ Follower)**: eigene Produkte (Coaching, Kurse, Brand). Höchste Marge. Linktree → eigener Shop/Beratungs-Buchung.",
        "**TikTok Live-Gifts** (ab 1.000 Follower): Live-Stream-Geschenke konvertierbar in Cash (~50 % Plattform-Cut). Niedrige Marge aber niedrige Eintritts-Schwelle.",
        "**Plattform-Tool für Brand-Discovery**: TikTok Creator Marketplace + Instagram Creator-Pages (eingebaut, kostenlos). Insense/Aspire/Modash für aktives Pitching."
      ],
      "description": "Pfade nach Reichweite gestaffelt. KEINE Brand-Deals bevor du authentische Reichweite hast."
    },
    "skalierung-pivot": {
      "checklist": [
        "Eigene Brand launchen (Top-Skalierung): typisches Pfad → Skincare/Apparel/Supplements je Audience",
        "Online-Kurse / Membership: höhere Margen als Sponsoring, plus FernUSG-Falle beachten",
        "Long-Form-Pivot: TikTok-Audience → YouTube für höhere CPMs + tiefere Bindung",
        "Newsletter-Aufbau parallel ab Tag 1 (Owned-Audience, Plattform-Ban-Schutz)",
        "Email-Liste mit 1.000 Subscribern monetarisiert 3-10 €/Sub/Jahr, oft mehr als 50k Insta-Follower"
      ],
      "externalLinks": [
        {
          "label": "→ Brand-Owner-Setup (eigene Brand)",
          "url": "/playbook/brand-owner-d2c-setup"
        },
        {
          "label": "→ Coach-Experte-Setup (Online-Kurse)",
          "url": "/playbook/coach-experte-setup"
        },
        {
          "label": "→ Creator-YouTube-Longform Track",
          "url": "/playbook/creator-youtube-longform"
        },
        {
          "label": "→ Creator-Business-Stack (CRM + Tools)",
          "url": "/playbook/creator-influencer-setup"
        }
      ],
      "description": "Ab 50k Followern wird Reichweite langsam, Skalierungs-Hebel umstellen."
    }
  },
  "creator-youtube-longform": {
    "niche-strategy": {
      "checklist": [
        "1 Niche wählen mit hohem CPM: Finance (15-30 € CPM DACH), Tech-Reviews (10-20 €), Business (10-15 €), Beauty/Lifestyle (5-10 €)",
        "Series-Format: Recurring-Format das Wiedererkennung schafft (z.B. 'Q&A-Donnerstag', 'Top-5-Liste-Montag', '10k-Challenge-Update')",
        "Konkurrenz-Analyse: Top-10-Channels in deiner Niche → VidIQ/TubeBuddy für Stats (Views, Views/Sub-Ratio)",
        "Search-Volume vs Suggested-Traffic: Title-Optimization für Search (z.B. 'Wie zahle ich meine Steuer auf Crypto-Gewinne') ODER für Suggested ('5 Crypto-Steuer-Fallen in 2026')",
        "Series-Plan: 12-24 Episoden geplant ab Channel-Start (gibt Algo eine 'erwartbare' Frequenz)"
      ]
    },
    "equipment-quality": {
      "checklist": [
        "Audio: RØDE Wireless GO II + Lavalier Mic (300-500 €), wichtiger als Kamera!",
        "Kamera: Sony A7C, Canon R8, oder iPhone 15 Pro mit Filmic Pro (1.000-3.000 €)",
        "Lighting: 1 Key-Light + 1 Fill-Light. Aputure 120D oder Godox SL-60W (300-800 €)",
        "Hintergrund: 2-3-Meter-Backdrop oder durchdachter Office-Setup",
        "Editing-Setup: Adobe Premiere Pro / DaVinci Resolve (Free!) / Final Cut Pro",
        "Thumbnails-Tool: Photoshop ODER Canva (DIY) oder Designer 50-200 €/Thumbnail",
        "Bei Skalierung: Video-Editor outsourcen (50-500 €/Video, je Komplexität)"
      ],
      "externalLinks": [
        {
          "label": "Sony A7C (Camera DSLR)",
          "url": "https://www.sony.de"
        },
        {
          "label": "RØDE Wireless GO II (Audio)",
          "url": "https://rode.com"
        },
        {
          "label": "Aputure 120D (Lighting)",
          "url": "https://www.aputure.com"
        }
      ]
    },
    "youtube-seo": {
      "checklist": [
        "Title-Formula: Curiosity-Hook + Specific-Number + Pain-Point (z.B. '5 Steuer-Fallen die jeden Solo-Selbstständigen 2026 schmerzen')",
        "Thumbnail-Formula: 1 Face mit Emotion + 1 Object + 2-3 Wörter Big-Text + Brand-Color",
        "CTR-Ziel: > 6 % als Anfänger, > 10 % als Experten",
        "A/B-Test-Tool: TubeBuddy A/B-Testing (Pro-Plan) für Thumbnail-Variations",
        "Tags + Description: Top-3-Keywords vorne, dann 100-200 Wörter Beschreibung mit Long-Tail-Keywords",
        "Chapters/Timestamps: Pflicht für > 8 Min-Videos (Watch-Time-Hebel + SEO)",
        "End-Screens + Cards: Top-2-Empfehlungen für nächstes Video (Audience-Retention)"
      ],
      "externalLinks": [
        {
          "label": "TubeBuddy",
          "url": "https://www.tubebuddy.com"
        },
        {
          "label": "VidIQ",
          "url": "https://vidiq.com"
        }
      ]
    },
    "adsense-monetisierung": {
      "checklist": [
        "Threshold-Tracking: Subs + Watch-Hours in YouTube Studio → Dashboard",
        "AdSense-Antrag nach Erreichen + 24-Stunden-Review",
        "Mid-Roll-Ads: ab 8-Min-Videos verfügbar, 2-3 Mid-Rolls pro 10 Min Video maximieren Revenue",
        "Skip-Ads vs Non-Skip: längere Videos mit Non-Skippable bringen 2-3x mehr CPM",
        "DACH-CPMs 2026: Finance 15-30 €, Tech 10-20 €, Business 10-15 €, Beauty 5-10 €, Gaming 2-5 €",
        "Revenue-Modell: 1.000 Views × 5-15 € CPM × 70 % AdSense-Cut = 3,50-10,50 € pro 1.000 Views netto",
        "Tracking-Tools: vidooly / TubeBuddy Revenue-Analytics"
      ],
      "description": "YouTube Partner Program: 1.000 Subs + 4.000 Watch-Hours in 12 Monaten ODER 10M Shorts-Views in 90 Tagen."
    },
    "sponsoring-youtube": {
      "checklist": [
        "Sponsoring-Schwelle: ab 5-10k Subs + konstante Views > 5k/Video lohnt sich aktives Pitchen",
        "Deal-Strukturen: Pre-Roll (Intro 30-60 Sek) + Mid-Roll (in der Mitte 60-90 Sek), Mid-Roll 2-3x höhere CPM",
        "Pricing-Formula: 20-40 € × 1.000 Average-Views = Deal-Price (also 10k Views = 200-400 € pro Mention)",
        "Brand-Discovery: Aspire, Modash, Famous Birthdays, direkte Outreach an Brands in deiner Niche",
        "Sponsoring-Email-Template: Stats + Audience-Demographics + Deliverables + Pricing + Past Brand-Examples",
        "Sponsoring-Verträge: Buy-Out für Wiederverwendung in Paid-Ads, Exclusivity-Clause für Konkurrenten",
        "Steuer: Sponsoring-Einnahmen sind STEUERPFLICHTIG. Sobald > 100 €/Mon → Rechtsform-Schritt erneut prüfen (siehe Creator-Influencer-Setup)"
      ],
      "description": "YouTube hat höchste Sponsoring-CPMs aller Plattformen. Standard: 20-40 € pro 1.000 Views Brand-Deal."
    },
    "shorts-strategy": {
      "extendedNotes": [
        "**Shorts vs Long-Form**: Shorts CPM 0,03-0,10 € (extrem niedrig). Long-Form Video 5-15 € CPM. Faktor 100-150x.",
        "**Shorts-Strategy**: Shorts als Top-of-Funnel um Subscriber zu gewinnen, Long-Form als Monetarisierungs-Layer.",
        "**Cross-Post**: TikTok-Video ohne Watermark → YouTube Shorts (gleiches Asset, mehr Reach).",
        "**Shorts-zu-Long-Form-Hook**: Shorts-Description: 'Vollständiges Video auf meinem Channel, Link in Bio'.",
        "**Hybrid-Channel-Setup**: 3-5 Shorts/Woche + 1-2 Long-Form/Woche ist Sweet-Spot.",
        "**Audience-Overlap**: 10-30 % der Shorts-Viewer wandern zu Long-Form, bei guter Hook-Strategy 50 %+."
      ],
      "description": "Shorts bringen wenig Revenue direkt (niedrige CPMs) aber FUNNEL zu Long-Form-Subs + langfristig Watch-Hours."
    }
  },
  "creator-twitter-reddit": {
    "x-strategy": {
      "checklist": [
        "Niche wählen: B2B/Tech/Finance/Building-in-Public funktionieren am besten auf X 2026",
        "Bio-Optimierung: 1 Zeile WAS + Newsletter-Link + Pinned-Thread",
        "Posting-Routine: 2-5 Tweets/Tag + 1-2 Threads/Woche (5-15 Tweets pro Thread)",
        "Thread-Formula: Hook-Tweet + Numbered-List + Examples + Soft-CTA am Ende (Newsletter)",
        "Engagement vs Posting: 70 % der Zeit aktiv replyen + Quote-Tweets > 30 % eigene Posts",
        "X Premium (8 €/Mon): aktiviert Edit + Long-Form + Algo-Boost (3-5x Reach). Lohnt ab 1k Followern",
        "Posting-Zeit DACH: 7-9 + 18-21 (Build-in-Public-Audience aktiv)"
      ]
    },
    "reddit-strategy": {
      "checklist": [
        "Niche-Subreddits identifizieren: 3-5 Subreddits mit 50k-500k Members in deiner Niche",
        "Karma-Phase (1-3 Monate): 90 % wertvolle Comments/Antworten, 0 % Self-Promo. Min 1k Comment-Karma aufbauen",
        "Subreddit-Regeln LESEN, jeder hat eigene (Self-Promo-Verbote, Link-Restrictions, Post-Flair-Pflichten)",
        "AMA-Strategie (Ask Me Anything): nach Karma-Aufbau in passendem Subreddit AMA hosten, Top-Funnel zu Newsletter",
        "Cross-Post-Strategie: NICHT, Cross-Posting wird oft als Spam markiert",
        "Native Posts: Subreddit-spezifischer Content (z.B. Reddit-Format mit Long-Description, nicht Twitter-Style)",
        "Werbung-Hinweis: Reddit hat strenge Werberichtlinien, keine Affiliate-Links in Posts ohne Mod-Erlaubnis"
      ]
    },
    "newsletter-funnel": {
      "checklist": [
        "Newsletter-Tool wählen: Beehiiv (Ad-Network), Substack (Paid-Subs), Kit (Creator-Commerce)",
        "Lead-Magnet: 'Mein 10-Punkte-Framework für X' als Download, Konvertierungs-Hook",
        "X-Bio + Pinned-Tweet: prominenter Newsletter-Link",
        "Reddit: 'For more, here's my newsletter' nur subtle in passenden Comments (mod-Regeln beachten)",
        "Send-Cadence: 1-2 Mails/Woche (Substack/Beehiiv-Standard für Creator-Newsletter)",
        "Monetarisierung pro 1k Subs: 30-100 €/Mon via Beehiiv-Ad-Network ODER 5-10 % Paid-Sub-Rate × 5 €/Mon"
      ],
      "externalLinks": [
        {
          "label": "→ Klaviyo Setup-Playbook",
          "url": "/playbook/klaviyo-setup"
        },
        {
          "label": "Beehiiv (Newsletter + Ads)",
          "url": "https://www.beehiiv.com"
        },
        {
          "label": "Substack (Paid-Subs)",
          "url": "https://substack.com"
        },
        {
          "label": "ConvertKit/Kit (Creator-Email)",
          "url": "https://convertkit.com"
        }
      ]
    },
    "x-monetisierung": {
      "extendedNotes": [
        "**X Creator Subscriptions** (Subscribe-Button): ab 500+ aktive Follower aktivierbar. Exclusive Posts für Paid-Subscribers (3-10 €/Mon). 70 % Cut für Creator.",
        "**X Creator Revenue-Sharing**: ab 500+ Premium-Subs in 3 Monaten + 5M Impressions in 3 Monaten. Pro Premium-User-Engagement-Anteil.",
        "**Tip-Jar**: aktivierbar ohne Threshold. PayPal/Crypto-Tips von Followers.",
        "**Verified-Tick + Premium-Boost**: 3-5x mehr Reach für Premium-Subscriber. Cost-Benefit klar positiv ab 1k+ Followers.",
        "**X Ads für Creator**: Sponsored Posts via Brand-Deals (außerhalb X Native). Standard-Sponsoring-Pricing ähnlich anderen Plattformen."
      ],
      "description": "X hat 2024-2026 mehrere Monetarisierungs-Programme eingeführt. Reichweite-Schwellen relativ niedrig."
    },
    "build-in-public": {
      "extendedNotes": [
        "**Build-in-Public-Format**: monatliche Revenue-Reports, Failures, Lessons-Learned. Authentisch + spezifisch.",
        "**Top-Examples 2026**: ZenStocks (MRR-Tweets), Pieter Levels (Nomad List), Indie Praxis-Tippers Community.",
        "**Privacy vs Transparency Balance**: nicht ALLES öffentlich (z.B. genaue Mitarbeiter-Zahlen), aber MRR/Growth/Setbacks ja.",
        "**Conversion zu Sales**: Build-in-Public-Audience konvertiert oft 2-3x höher zu eigenen Produkten als kalte Audience.",
        "**Risiko**: Vergleichs-Pressure + Burnout durch öffentliche Erwartungen. Plane Pause-Phasen ein."
      ],
      "description": "X-Audience belohnt Transparenz. Updates über eigenes Business (MRR, Growth, Failures) ziehen Follower + Trust."
    }
  },
  "creator-pinterest": {
    "pinterest-fit": {
      "extendedNotes": [
        "**Top-Niches auf Pinterest 2026**: Home-Decor, Beauty/Skincare, Mode/Outfits, Rezepte, DIY, Hochzeit/Events, Reise-Planung, Fitness, Garten, Kinderzimmer.",
        "**Schwache Niches**: B2B-SaaS, Tech-Reviews, Politik, Gaming, Crypto. Skippen.",
        "**Conversion-Math**: 1.000 Pin-Impressions ergeben typisch 50-100 Klicks (5-10 % CTR, sehr hoch vs Social-Media). Bei 5 % Sales-Conversion = 2,5-5 Sales pro 1.000 Impressions.",
        "**Lifetime-Value pro Pin**: gut performende Pins bringen 6-12 Monate konstant Traffic, vs TikTok 24-72h. Long-Tail-Marketing-Channel.",
        "**Pinterest = Search-Engine**: Behave wie SEO, nicht wie Social-Media. Keyword-Optimierung + Long-Form-Description."
      ]
    },
    "business-account-setup": {
      "checklist": [
        "Personal-Account zu Business-Account konvertieren (kostenlos)",
        "Profile-Optimierung: Profilbild (Brand-Logo), Bio (Niche + USP), Header-Image",
        "Domain-Verifizierung: Meta-Tag oder DNS-TXT-Record → schaltet Analytics + Rich-Pins frei",
        "Rich-Pins aktivieren: Product-Pins (Live-Preis + Availability) + Recipe-Pins + Article-Pins",
        "Pinterest-Tag installieren (Webseite): Conversion-Tracking für Pinterest-Traffic",
        "Boards-Strategie: 20-50 themed Boards (z.B. 'Skincare Routines Morning' / 'Skincare Reviews'), KONSISTENT in Topic + Cover-Bild"
      ],
      "externalLinks": [
        {
          "label": "Pinterest Business",
          "url": "https://business.pinterest.com"
        }
      ]
    },
    "pin-strategy": {
      "checklist": [
        "Pin-Format-Mix: 60 % Standard-Pin (1000x1500 px, statisch), 30 % Idea-Pin (Multi-Page Stories), 10 % Video-Pin",
        "Aspect-Ratio: 2:3 (1000x1500 px) ist Standard. KEINE Square-Pins (Algo-Penalty)",
        "Design-Formula: Big-Text-Overlay + Beispiel-Bild + Branded-Color + URL-Watermark",
        "Title-Formula: Keyword + Benefit (z.B. '5 Skincare-Routines für sensible Haut über 40')",
        "Description: 200-500 Zeichen mit Keywords + Hashtags (5-10) + CTA",
        "Posting-Frequenz: 5-15 Pins/Tag in den ersten 90 Tagen, danach 3-5/Tag stabil",
        "Tailwind (Scheduling-Tool): 13-25 $/Mon für Auto-Schedule + Best-Time-Optimization"
      ],
      "externalLinks": [
        {
          "label": "Canva (Pin-Design)",
          "url": "https://www.canva.com"
        }
      ]
    },
    "pinterest-seo": {
      "checklist": [
        "Keyword-Recherche: Pinterest-Suche-Autocomplete für jeden Suchbegriff testen",
        "Top-Keywords pro Niche: kombinieren in Pin-Title, Description, Board-Names, Profil-Bio",
        "Saisonale Pins: Pinterest Predicts (Stand 2026) zeigt Trends 6-12 Monate vorab, Pins früh erstellen",
        "Board-Names: Keyword-haltig (z.B. 'Easy Vegan Dinner Recipes' statt 'My Recipes')",
        "Pin-Description: erste 60 Zeichen sind Title-Tag-Äquivalent, Keyword vorne",
        "Hashtags: 5-10 spezifische (kein #fyp), Mix aus Long-Tail + Generic",
        "Pin-zu-Pin-Linking: ähnliche Pins als 'Verwandte Pins' im Board gruppieren"
      ],
      "externalLinks": [
        {
          "label": "Pinterest Trends",
          "url": "https://trends.pinterest.com"
        },
        {
          "label": "Pinterest Predicts (Saison-Trends)",
          "url": "https://business.pinterest.com/pinterest-predicts/"
        }
      ],
      "description": "Pinterest ist Search-Engine. SEO-Strategie ähnlich Google: Keyword-Research + On-Pin-Optimization."
    },
    "pinterest-monetisierung": {
      "checklist": [
        "**Pfad 1: Affiliate-Links direkt im Pin** (erlaubt seit 2023): Amazon PartnerNet, Awin, direct-Brands. Conversion 3-8 % typisch",
        "**Pfad 2: Eigener Shop** (Top-Skalierung): Brand-Owner + Pinterest = Goldmine. Shopify-Native-Pinterest-Integration",
        "**Pfad 3: Newsletter-Funnel**: Pin → Lead-Magnet-Landing → Newsletter. Bei 1.000 Pin-Klicks/Tag × 5 % Newsletter-Conversion = 50 Subs/Tag",
        "**Pfad 4: Sponsored-Pins (selten)**: Brand-Deals für Pin-Erstellung. Standard-Pricing 200-1.000 € pro Sponsored-Pin bei mid-tier Pinterest-Creators",
        "**Pfad 5: Pinterest-Ads (für Brand-Owner)**: 0,10-0,50 € CPC, eine der besten ROAS-Channels für E-Commerce/D2C ab 2026",
        "Werbekennzeichnung: Affiliate-Links + Sponsored-Pins müssen mit '#Werbung' in Description gekennzeichnet sein",
        "Tracking: Pinterest-Tag + UTM-Parameter pro Pin für Conversion-Attribution"
      ],
      "description": "Pinterest hat 2024-2026 keine eingebaute Creator-Monetarisierung (kein Creator-Fund). Monetarisierung via External-Traffic."
    }
  },
  "coach-1-on-1": {
    "fit-pricing": {
      "checklist": [
        "Hour-Rate definieren: 100-250 € (Junior), 250-500 € (Senior), 500-1.500 € (Top-Tier-Specialist)",
        "Wochen-Auslastung: max 20-25 Klienten-Sessions/Woche realistisch (Burnout-Risiko ab 30+)",
        "Klienten-Profil: 1 spezifische Persona (z.B. 'CEOs in DACH-Tech-Scale-Ups') statt 'allgemeines Business-Coaching'",
        "Session-Format: 60 Min Standard, 90 Min Deep-Dive, 30 Min Check-in. Konsistenz wichtig",
        "Paket-Modell: Single-Sessions ODER 3/6/12-Monate-Pakete (höherer Commitment + bessere Resultate)"
      ]
    },
    "booking-vertrag": {
      "checklist": [
        "Calendly/Cal.com: 60-Min-Discovery + 60-Min-Session als 2 Slot-Types",
        "Buffer-Time 15 Min zwischen Sessions (Note-Taking + Reset)",
        "Pre-Session-Form: Klienten-Kontext + Topic + Wunsch-Outcome (in Calendly eingebaut)",
        "Coaching-Vertrag: Leistungsumfang, Vergütung, Cancellation-Policy (24h notice), Vertraulichkeit, Haftungs-Ausschluss",
        "Anwalt-Template: bei 1.500 €+ Paketen sauberer Vertrag Pflicht (PandaDoc-E-Sign)",
        "Zahlungs-Flow: Vorab via Stripe-Link oder Rechnung (Pakete) / Direkt-Charge nach Session (Single-Sessions)"
      ],
      "externalLinks": [
        {
          "label": "Calendly (Standard)",
          "url": "https://calendly.com"
        },
        {
          "label": "Cal.com (Open-Source)",
          "url": "https://cal.com"
        },
        {
          "label": "PandaDoc (E-Sign Verträge)",
          "url": "https://www.pandadoc.com"
        }
      ]
    },
    "fernusg-safe": {
      "externalLinks": [
        {
          "label": "→ Coach-Experte-Setup (FernUSG-Detail)",
          "url": "/playbook/coach-experte-setup"
        }
      ],
      "extendedNotes": [
        "**FernUSG-Tatbestand**: Lehrgang gegen Entgelt + standardisierte Wissens-Vermittlung + räumliche Trennung + Lehrer überwacht Lernerfolg.",
        "**1:1-Coaching ist meistens KEIN FernUSG**: keine standardisierte Lehrgangs-Struktur, individuell + ergebnisoffen.",
        "**ABER**: wenn du strukturiertes 1:1-Programm anbietest (z.B. '12-Wochen-Mentoring mit Modulen') → kann FernUSG greifen. Vor Launch Anwalt-Check.",
        "**Safe-Side**: Coaching-Vertrag explicit als 'Beratung' framen, kein Curriculum-Versprechen, kein Hausaufgaben-Feedback-System.",
        "**B2B-Klausel**: Coaching für Unternehmer/Selbstständige → kein FernUSG (gilt nur B2C)."
      ]
    },
    "rechtsform-1on1": {
      "checklist": [
        "Freiberufler-Status (§18 EStG): bei beratender 1:1-Tätigkeit möglich → spart GewSt + IHK-Beiträge",
        "ABER: bei standardisierten Programmen/Kursen → Gewerbe (Verkauf von 'Werken')",
        "Bei Unsicherheit: verbindliche Auskunft FA (100-200 € einmalig), gibt rechtliche Sicherheit",
        "Kleinunternehmer-Regel (§19 UStG) prüfen: bis 25k €/Jahr → meist sinnvoll bei 1:1 (wenig Vorsteuer-Bedarf)",
        "ELSTER-FsE: 'Coaching/Beratung' als Tätigkeit eintragen (Freiberuf-Indikator)",
        "GmbH ab 100k+ Gewinn ODER bei Haftungs-Risiko (z.B. Rechts-/Medizin-Coaching)"
      ],
      "externalLinks": [
        {
          "label": "→ Einzelunternehmen-Gründung Playbook",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ ELSTER FsE Playbook",
          "url": "/playbook/elster-fse-fillout"
        }
      ],
      "description": "1:1-Coaching = beratende Tätigkeit (§18 EStG), kann als Freiberufler ohne Gewerbeanmeldung laufen. Spart IHK-Beiträge + GewSt."
    },
    "skalierung-1on1": {
      "externalLinks": [
        {
          "label": "→ Coach-Group-Mastermind Track",
          "url": "/playbook/coach-group-mastermind"
        },
        {
          "label": "→ Coach-Online-Course Track",
          "url": "/playbook/coach-online-course"
        },
        {
          "label": "→ Coach-Membership Track",
          "url": "/playbook/coach-membership"
        }
      ],
      "extendedNotes": [
        "**Hour-Cap-Realität**: 25 Sessions/Woche × 50 Wochen/Jahr × 300 €/h = 375k €/Jahr Brutto. Sweet-Spot für Solo-Coach.",
        "**Skalierungs-Frust**: ab 200k+ €/Jahr wird 1:1 ermüdend, gleiche Anzahl Klienten = gleiche Zeit, kein Hebel.",
        "**Hebel-Optionen**: 1) Group-Coaching (5-10x Skalierung), 2) Online-Course (asynchron, FernUSG beachten), 3) Membership (recurring).",
        "**Hybrid-Modell**: 1:1 für Premium-Klienten (Top-20%) + Group für Mid-Tier (Mass-Market). Bekanntes Modell von Tony Robbins-Style-Coaches."
      ],
      "description": "1:1-Cap bei 200-500k €/Jahr je Hour-Rate. Skalierungs-Pfade: Group-Coaching, Online-Course, Lizenzierung."
    }
  },
  "coach-group-mastermind": {
    "format-pricing": {
      "checklist": [
        "Format: 12-Wochen-Programm Standard. Variations: 6-Wochen-Bootcamp, 6-Monate-Mastermind, 12-Monate-VIP",
        "Cohort-Size: 8-15 Klienten (Sweet-Spot für Engagement + Mod-Aufwand)",
        "Pricing-Ranges DACH 2026: Bootcamp 1.000-3.000 €, Standard-Programm 3.000-8.000 €, Premium-Mastermind 10.000-50.000 €/Jahr",
        "Weekly-Cadence: 1-2 Group-Calls + Hausaufgaben + Community-Engagement",
        "Pricing-Model: Single-Payment (höhere Marge) ODER 3-12-Pay-Plans (bessere Conversion bei High-Ticket)"
      ]
    },
    "fernusg-group": {
      "externalLinks": [
        {
          "label": "ZFU (Staatliche Zentralstelle)",
          "url": "https://www.zfu.de"
        },
        {
          "label": "→ Coach-Experte-Setup (Detail-FernUSG)",
          "url": "/playbook/coach-experte-setup"
        }
      ],
      "warning": "Group-Coaching mit standardisiertem Curriculum + asynchronem Lehrer-Feedback (Hausaufgaben-Korrektur etc.) = sehr wahrscheinlich FernUSG-Pflicht. ZFU-Zulassung beantragen ODER Programm-Format anpassen (pure Live-Calls ohne Aufzeichnungen).",
      "extendedNotes": [
        "**FernUSG-Tatbestand**: standardisierter Lehrgang + räumliche Trennung + Lehrer überwacht Lernerfolg. Group-Coaching erfüllt das oft.",
        "**Vermeidungs-Strategie 1**: rein synchrone Live-Calls ohne Aufzeichnung → kein Fernunterricht",
        "**Vermeidungs-Strategie 2**: B2B-Positionierung (Unternehmer-Klausel) → FernUSG gilt nur B2C",
        "**Vermeidungs-Strategie 3**: ZFU-Zulassung beantragen (250-1.500 €/Programm + 6-12 Wochen Bearbeitung) → sauber aufgesetzt",
        "**Konsequenz bei Verstoß**: ALLE Verträge nichtig → Rückzahlungs-Pflicht aller Einnahmen + Wettbewerbszentrale-Abmahnung. 2023-2024 viele Influencer-Coaches betroffen"
      ]
    },
    "community-platform": {
      "checklist": [
        "Skool: 99 $/Mon flat, beste für Coaching mit Gamification (Levels, Points)",
        "Circle: 49-419 $/Mon, Premium-UX + Branding, Course + Community kombiniert",
        "Mighty Networks: 41-119 $/Mon, eigene Mobile-App möglich (Business-Plan)",
        "Discord: kostenlos, aber wenig Course-Integration, Sweet-Spot für Tech/Crypto-Audience",
        "Setup: 1 Channel pro Topic + 1 Welcome-Channel + 1 Wins-Channel + 1 Help-Channel",
        "Onboarding-Sequenz: Welcome-Video + Module 1 + Q&A-Channel-Intro"
      ],
      "externalLinks": [
        {
          "label": "Skool",
          "url": "https://www.skool.com"
        },
        {
          "label": "Circle",
          "url": "https://circle.so"
        },
        {
          "label": "Mighty Networks",
          "url": "https://www.mightynetworks.com"
        },
        {
          "label": "Discord (Free)",
          "url": "https://discord.com"
        }
      ]
    },
    "launch-sales": {
      "checklist": [
        "Cohort-Cadence: 2-4 Launches/Jahr (Quartalsweise typisch)",
        "Funnel 1, Webinar: Lead-Magnet → 60-Min-Webinar → Pitch am Ende → Cart-Open 7 Tage",
        "Funnel 2, Discovery-Call: Application-Form → Sales-Call → Close (50 % Conversion bei qualifizierten Leads)",
        "Pricing-Strategie: Early-Bird 10-23 % Discount in ersten 48h → reguläres Pricing → Last-Chance-Discount-Free-Bonus",
        "Ads-Budget pro Launch: 5-30k € (Meta-Ads zu Webinar-Registration)",
        "Email-Liste-Größe für 100k €-Launch: 3.000-10.000 Subscribers (3-10 % Conversion bei 3-8k € Pricing)"
      ],
      "externalLinks": [
        {
          "label": "WebinarJam",
          "url": "https://www.webinarjam.com"
        },
        {
          "label": "EverWebinar",
          "url": "https://www.everwebinar.com"
        },
        {
          "label": "Demio",
          "url": "https://demio.com"
        },
        {
          "label": "→ Klaviyo-Setup Playbook",
          "url": "/playbook/klaviyo-setup"
        }
      ],
      "description": "Group-Programme launchen typisch 2-4x/Jahr in Cohorts. Sales via Webinar-Funnel oder Discovery-Call-Funnel."
    },
    "delivery-cadence": {
      "checklist": [
        "Weekly Live-Group-Call (60-90 Min): Topic-Teaching + Hot-Seats + Q&A",
        "Office-Hours zwischen Calls (asynchron Community-Posts beantworten)",
        "Module-Releases: pro Woche 1 neues Module + Worksheet → strukturierter Progress",
        "Accountability-Pods: 2-3-Klienten-Gruppen für Peer-Support außerhalb Group-Call",
        "Halftime-Review (Woche 6 von 12): individuelles 30-Min-Check-in mit jedem Klienten",
        "Final-Showcase: Klienten präsentieren Ergebnisse am Programm-Ende → Testimonials + Case-Studies",
        "Win-Wall: Community-Channel für Klienten-Erfolge → motiviert + bindet"
      ],
      "description": "Programm-Erfolg = Klienten-Erfolg = Wiederbuchungs-Rate + Testimonials. Strukturierte Delivery ist entscheidend."
    }
  },
  "coach-online-course": {
    "fernusg-pflicht": {
      "externalLinks": [
        {
          "label": "ZFU Staatliche Zentralstelle",
          "url": "https://www.zfu.de"
        },
        {
          "label": "FernUSG Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        }
      ],
      "warning": "Online-Kurs ohne ZFU-Zulassung verkaufen = Verträge NICHTIG + Rückzahlungs-Pflicht ALLER Einnahmen. 2023-2025 viele Mass-Suspensionen + Anwalts-Klagen. SETUP-FRAGE VOR ALLEM ANDEREN.",
      "extendedNotes": [
        "**FernUSG-Anwendung Online-Kurs**: Standardisiert + asynchron + räumliche Trennung + Lerner-Erfolgs-Überwachung = JA, fast immer.",
        "**Vermeidungs-Strategie 1, B2B-Only**: Kurs nur an Unternehmer/Selbstständige verkaufen (Unternehmer-Klausel in AGB) → FernUSG gilt nur B2C",
        "**Vermeidungs-Strategie 2, Pure Information (kein Lehrgang)**: Kurs als 'Information' framen ohne Lehr-Anspruch, rechtlich heikel, Anwalt-Check zwingend",
        "**Pflicht-Pfad, ZFU-Zulassung**: Antrag bei zfu.de, 6-12 Wochen Bearbeitung, 250-1.500 € Gebühr. Sauber aufgesetzt.",
        "**Kosten-Realität**: ZFU-Zulassung 1x pro Kurs. Bei mehreren Kursen pro Kurs separater Antrag."
      ]
    },
    "plattform-wahl": {
      "checklist": [
        "**Elopage** (DACH-Sweet-Spot): Plattform ist Verkäufer (Reseller-Modell) → spart komplette USt-Setup, 5-10 % Plattform-Fee",
        "**Kajabi** (Premium-International): Course + Email + Funnel + Community in einem, höhere Pricing 149-399 $/Mon",
        "**Coachy** (DACH-Günstig): kompakte Lösung, 30-150 €/Mon",
        "**Teachable + Thinkific**: günstig + flexibel, eigenes Branding, weniger DACH-Steuer-Features",
        "**Reseller-Modell vs Self-Sale**: Elopage als Reseller = einfacher, aber 5-10 % Plattform-Fee. Kajabi = Self-Sale, du verantwortest USt selbst",
        "Wahl-Empfehlung: Solo-Start in DACH → Elopage. Skalierung + International → Kajabi"
      ],
      "externalLinks": [
        {
          "label": "Elopage (DACH-Standard)",
          "url": "https://elopage.com"
        },
        {
          "label": "Kajabi (All-in-One)",
          "url": "https://kajabi.com"
        },
        {
          "label": "Coachy (DACH-Course-Fokus)",
          "url": "https://www.coachy.net"
        },
        {
          "label": "Teachable",
          "url": "https://teachable.com"
        },
        {
          "label": "Thinkific",
          "url": "https://www.thinkific.com"
        }
      ]
    },
    "kurs-aufbau": {
      "checklist": [
        "Module-Struktur: 6-12 Module, je 30-90 Min Video-Content + Workbook",
        "Pro Module: 1 klares Outcome + 3-5 Lektionen (10-20 Min) + 1 Action-Item",
        "Video-Format: Talking-Head + Screen-Share-Demos. Loom für Quick-Setup, Riverside für Premium",
        "Workbooks: PDF mit Action-Items + Templates + Worksheets",
        "Bonus-Material: Templates, Swipe-Files, Cheat-Sheets, perceived value boost",
        "Q&A-Sektion (asynchron): Klienten posten Fragen, du beantwortest 1x/Woche im Group-Video",
        "Completion-Tracking: Plattform-eingebaute Module-Completed-Indikatoren"
      ],
      "externalLinks": [
        {
          "label": "Loom (Video-Aufnahme)",
          "url": "https://www.loom.com"
        },
        {
          "label": "Descript (AI-Editing)",
          "url": "https://www.descript.com"
        },
        {
          "label": "Riverside (Studio-Quality)",
          "url": "https://riverside.fm"
        }
      ]
    },
    "agb-widerruf": {
      "checklist": [
        "AGB für Online-Kurs (spezifisch): Leistungsumfang, Vergütung, Lieferform (sofortiger Zugang), Cancellation",
        "Widerrufs-Belehrung: 14-Tage-Widerrufsrecht für B2C (außer Verzicht-Klausel bei sofortigem Zugang)",
        "Verzichts-Klausel: 'Kunde stimmt zu, dass Widerrufsrecht erlischt bei sofortigem Zugang', rechtlich KORREKT formuliert (sonst nichtig)",
        "B2B-Klausel: 'Käufer bestätigt Unternehmer-Status' → kein Widerruf (B2B)",
        "Datenschutz-Erklärung: GDPR-konform mit Plattform als Daten-Verarbeiter (AVV mit Elopage/Kajabi)",
        "Impressum + Anbieter-Kennzeichnung"
      ],
      "externalLinks": [
        {
          "label": "IT-Recht Kanzlei",
          "url": "https://www.it-recht-kanzlei.de"
        },
        {
          "label": "eRecht24",
          "url": "https://www.e-recht24.de"
        }
      ],
      "description": "B2C-Kurse: 14-Tage-Widerruf außer Verzicht-Klausel (rechtlich richtig formuliert)."
    },
    "launch-funnel-course": {
      "checklist": [
        "**Live-Launch (Jeff Walker PLF)**: 4 Pre-Launch-Videos + Cart-Open 5-7 Tage + Cart-Close. Conversion 5-15 %",
        "**Webinar-Funnel**: Lead-Magnet → Webinar → Pitch. Conversion 3-10 %",
        "**Evergreen-Funnel**: Auto-Webinar (EverWebinar) jederzeit + Email-Sequenz → kontinuierliche Sales",
        "Pricing-Strategie Launch: Early-Bird 24-48h (20 % Discount) + reguläres Pricing + Last-Chance-Bonus",
        "Refund-Quote-Erwartung: 5-15 % typisch bei B2C-Kursen → Cashflow-Buffer einplanen",
        "Win-Back-Campaign 6 Monate nach Refund mit anderen Produkten"
      ],
      "externalLinks": [
        {
          "label": "→ Klaviyo-Setup Playbook",
          "url": "/playbook/klaviyo-setup"
        },
        {
          "label": "WebinarJam",
          "url": "https://www.webinarjam.com"
        },
        {
          "label": "EverWebinar",
          "url": "https://www.everwebinar.com"
        }
      ],
      "description": "3 Launch-Modelle. Sweet-Spot: 1-2 Live-Launches/Jahr + Evergreen-Funnel dazwischen."
    }
  },
  "coach-membership": {
    "membership-modell": {
      "checklist": [
        "**Content-Heavy** (Beispiel: BetterEveryDay): Library von Kursen/Workshops + monatliche neue Releases. Hoher Content-Aufwand laufend",
        "**Community-Heavy** (Beispiel: Founders): Hauptwert ist Peer-Network, Content ist sekundär. Niedrigerer Content-Aufwand",
        "**Hybrid** (Beispiel: Skool-Communities): Course + Community + Weekly-Calls. Sweet-Spot für Coach-Communities",
        "Pricing-Anchor: Content-Heavy 27-67 €/Mon, Community-Heavy 47-147 €/Mon, Hybrid 47-97 €/Mon",
        "Annual-Discount: 15-23 % bei Jahres-Zahlung → reduziert Churn massiv (Jahres-Member vs Monats-Member Churn 3-5x niedriger)",
        "VIP-Tier: Premium-Layer mit 1:1-Touch (Office-Hours mit Founder) bei 197-497 €/Mon"
      ]
    },
    "platform-skool": {
      "checklist": [
        "**Skool** (Default 2026): 99 $/Mon flat (kein per-Member-Fee), Gamification eingebaut, Course + Community + Calendar in einem",
        "**Circle** (Premium): 49-419 $/Mon, beste UX + Branding-Kontrolle, Course + Community kombiniert",
        "**Mighty Networks** (App-First): 41-119 $/Mon, eigene branded Mobile-App möglich",
        "Setup: 1 Welcome-Channel + 5-10 Topic-Channels + Calendar (Group-Calls) + Module-Library",
        "Onboarding-Flow: Welcome-Video + Profile-Setup-Prompt + erste Action (z.B. Intro-Post)",
        "Gamification: Levels + Points + Leaderboard (Skool eingebaut, Circle via Tribute-App)"
      ],
      "externalLinks": [
        {
          "label": "Skool",
          "url": "https://www.skool.com"
        },
        {
          "label": "Circle",
          "url": "https://circle.so"
        },
        {
          "label": "Mighty Networks",
          "url": "https://www.mightynetworks.com"
        }
      ]
    },
    "fernusg-membership": {
      "externalLinks": [
        {
          "label": "→ Coach-Online-Course (FernUSG-Detail)",
          "url": "/playbook/coach-online-course"
        }
      ],
      "extendedNotes": [
        "**Membership-Modell ohne Curriculum**: pure Community-Zugang + Live-Calls = meistens KEIN FernUSG",
        "**Membership mit Curriculum**: wenn du strukturierten Kurs IM Membership anbietest → FernUSG-Risiko",
        "**Safe-Modell**: Membership-Verkauf als 'Community + Live-Events' framen (kein Lehrgang)",
        "**Risiko-Modell**: Module-Library + Hausaufgaben + Lehrer-Feedback → wahrscheinlich FernUSG → ZFU-Antrag",
        "**B2B-Klausel** als Vermeidung: bei Business-Coaching-Membership Unternehmer-Bestätigung in AGB"
      ]
    },
    "content-cadence": {
      "checklist": [
        "**Weekly Group-Call** (Live): 60-90 Min, Topic-Teaching + Hot-Seats + Q&A. Pflicht-Routine",
        "**Daily Community-Engagement** (asynchron): Founder posted täglich 1-2 Comments/Threads",
        "**Monthly New Content**: 1 neuer Workshop/Modul/Resource pro Monat → konstanter Value",
        "**Quarterly Member-Spotlight**: Member-Wins-Showcase → Social-Proof + Engagement-Boost",
        "**Onboarding-Sequenz**: Tag 1, 7, 14, 30, automatisierte Touchpoints (Email + Community-Posts)",
        "**Engagement-KPIs**: Active-Member-Rate (Login letzte 7 Tage) > 50 % = gesund"
      ],
      "description": "Konsistente Content-Cadence ist Retention-Hebel. Members kündigen wenn 'nichts passiert'."
    },
    "churn-retention": {
      "checklist": [
        "Monthly-Churn-Ziel: < 5 % gesund, < 3 % exzellent",
        "Churn-Reasons-Tracking: Exit-Survey bei Cancellation (Drop-Down + Free-Text)",
        "Top-Churn-Reasons: 1) Zu wenig Zeit, 2) Erwartungen erfüllt, 3) Pricing-Issues, 4) Lack-of-Engagement",
        "Pause-Option als Save: statt Cancel anbieten 'Pause 30/60/90 Tage', 50 % der Pause-User kommen zurück",
        "Win-Back-Campaign: 3 + 6 Monate nach Cancel mit Free-Month + Programm-Update",
        "Annual-Pay-Conversion: monatliche Member mit 6+ Monaten Aktivität gezielt auf Jahres-Plan umwerben (Discount + Bonus)",
        "Onboarding-Critical-Period: Tag 1-30 ist Make-or-Break, 70 % der Churn passiert in Monat 1-2"
      ],
      "description": "Membership-Math: niedrige Churn = exponentielles Wachstum. Bei 5 % Monthly-Churn = 50 % Jahres-Churn = Wachstum-Bremse."
    }
  },
  "crowdfunding-equity": {
    "plattform-wahl-equity": {
      "checklist": [
        "**Companisto** (B2C-Brand-Fokus): Beauty/Food/Lifestyle-Brands dominant. 8-12 % Funding-Fee + 4 % auf Folge-Runden",
        "**Seedmatch** (Tech-Startup-Fokus): SaaS/Tech-Startups dominant. Ähnliche Pricing wie Companisto",
        "**Beide haben ECSP-Lizenz**: EU-weit Prospekt-Befreiung bis 6M €/Jahr",
        "**Erfolgs-Math Companisto/Seedmatch**: 70 % der angenommenen Kampagnen erreichen Funding-Goal. Average Round-Size 300-700k €",
        "**Wahl-Faktor**: passt deine Brand zu Plattform-Audience? Companisto hat eher Lifestyle-Investoren, Seedmatch eher Tech-Insider"
      ],
      "externalLinks": [
        {
          "label": "Companisto",
          "url": "https://www.companisto.com"
        },
        {
          "label": "Seedmatch",
          "url": "https://www.seedmatch.de"
        },
        {
          "label": "ECSP-EU-Lizenz-Info",
          "url": "https://www.bafin.de"
        }
      ]
    },
    "vib-wib-doku": {
      "checklist": [
        "VIB (3-Seiten-Dokument) Pflicht für jede Anlage > 1.000 € pro Investor",
        "Inhalte: Anbieter, Anlageform, Risiken, Renditen, Gebühren, strikte BaFin-Format-Vorgaben",
        "VIB-Veröffentlichung 1 Tag vor Kampagnen-Start (BaFin-Anzeige)",
        "Bei Anlage > 8M € Volumen ODER > 200k pro Investor: Vollprospekt-Pflicht (deutlich teurer + komplexer)",
        "WIB bei Wertpapier-Format (Aktien, Genussscheine als Wertpapiere): leicht andere Anforderungen",
        "Anwalt-Begleitung: Specialist für VermAnlG-Recht (z.B. Heuking, GSK Stockmann), 3-8k € einmalig"
      ],
      "externalLinks": [
        {
          "label": "BaFin VIB-Info",
          "url": "https://www.bafin.de"
        }
      ]
    },
    "kampagne-marketing": {
      "checklist": [
        "**Pre-Launch-Phase (4-12 Wochen vor Kampagne)**: Email-Liste auf 5-50k Subs aufbauen",
        "**Pre-Launch-Marketing**: Meta + TikTok für Pre-Launch-Email-Sign-Ups",
        "**Influencer + PR**: 5-10 Brand-Story-Posts in passenden Channels (DTC-Press, Founder-Podcasts)",
        "**Day-1-Push**: Email-Blast an Pre-Launch-Liste mit Kampagnen-Link → erste 24h sind kritisch (Hype + Social-Proof)",
        "**Pricing-Tiers**: 3-5 Investment-Tiers (z.B. 250 €, 500 €, 1k €, 2.5k €, 5k+ €) mit gestaffelten Bonus-Goodies",
        "**Mid-Campaign-Push**: Stretch-Goals + Milestone-Updates für Re-Engagement",
        "**Final-Week-Urgency**: Last-Chance-Marketing-Push 7 Tage vor Cart-Close"
      ],
      "externalLinks": [
        {
          "label": "→ Klaviyo Setup-Playbook",
          "url": "/playbook/klaviyo-setup"
        },
        {
          "label": "→ Meta Ads Setup-Playbook",
          "url": "/playbook/meta-ads-setup"
        }
      ]
    },
    "pooling-vehicle": {
      "externalLinks": [
        {
          "label": "→ Holding-Strukturen Playbook",
          "url": "/playbook/holding"
        }
      ],
      "warning": "Equity-Crowdfunding ohne Pooling-Vehicle = VC-Killer. Mit 500+ Klein-Investoren im Cap-Table macht spätere Series-A unmöglich. Pooling-Vehicle (zweckgebundene GmbH) bündelt Crowd-Investoren in 1 Cap-Table-Entry.",
      "extendedNotes": [
        "**Pooling-Vehicle**: separate GmbH (z.B. 'Crowd-Pool GmbH') hält Anteile + repräsentiert ALLE Crowd-Investoren als 1 Cap-Table-Entry",
        "**Vorteile**: VC-friendly Cap-Table, einfachere Abstimmungen, einfachere Folge-Runden",
        "**Setup-Aufwand**: 2-5k € Anwalt einmalig, kompletter Vertrag mit allen Crowd-Investoren",
        "**Companisto/Seedmatch**: oft schon eingebaut als Standard-Setup. Im Engagement-Letter abklären",
        "**Direkt-Investoren-Setup**: NICHT machen ohne Pooling, kostet später 10x mehr in Aufräumarbeit"
      ],
      "description": "Bei direkter Investoren-Aufnahme: 100-1.000+ Investoren im Cap-Table → spätere VC-Runde schwierig."
    },
    "post-funding": {
      "checklist": [
        "Quartals-Updates: Revenue + Spending + Milestones + Roadmap. 1-2-Seiten-PDF reicht",
        "Jahres-Geschäftsbericht: testierte BWA + Bilanz (bei GmbH gesetzlich Pflicht)",
        "Investor-Plattform: Carta, Ledgy oder Notion/Email als günstigste Variante",
        "Folge-Runden: bestehende Crowd-Investoren bevorzugt informieren (Pre-Emption-Right oft vertraglich)",
        "Bei schlechten News: TRANSPARENT kommunizieren, Investoren vergeben Verzögerungen, aber NICHT Schweigen",
        "Steuer: Anteils-Auszahlungen (bei Profit) = Kapitalertragsteuer 25 % + SolZ + ggf. KiSt"
      ],
      "description": "Quartals-/Jahres-Reports an Investoren Pflicht. Bei Reporting-Versäumnis Reputationsschaden + rechtliche Risiken."
    }
  },
  "crowdfunding-reward": {
    "plattform-reward": {
      "checklist": [
        "**Kickstarter** (Global-Standard): höchste Reichweite + Community, All-or-Nothing-Model, 5 % Funding-Fee + 3 % Payment",
        "**Indiegogo**: Flex-Funding (kein Goal-Zwang), InDemand-Phase nach Kampagne, 5 % + 3-5 % Payment",
        "**Startnext** (DACH-Markt): DACH-Sprache + Community, 4 % + Payment, kleinerer Volumen-Range",
        "**Erfolg-Math**: 60 % aller Kampagnen erreichen NICHT ihr Goal. Top 1 % > 100k. Average erfolgreiche 30-150k €",
        "**Wahl-Faktor**: International + Hardware-Tech → Kickstarter. DACH-fokussiert + Lifestyle → Startnext. Flexible Funding → Indiegogo"
      ],
      "externalLinks": [
        {
          "label": "Kickstarter",
          "url": "https://www.kickstarter.com"
        },
        {
          "label": "Indiegogo",
          "url": "https://www.indiegogo.com"
        },
        {
          "label": "Startnext (DACH)",
          "url": "https://www.startnext.com"
        }
      ]
    },
    "pre-launch-audience": {
      "checklist": [
        "**Pre-Launch-Phase 4-12 Wochen**: Landing-Page mit Email-Sign-Up + Product-Renderings/Prototype-Video",
        "**Pre-Launch-Tool**: Backerkit Launch oder Kickoff-Labs für Lead-Capture + Viral-Referral-System",
        "**Pre-Launch-Marketing**: Meta + TikTok-Ads zur Email-Liste-Bildung (CPL 1-5 €)",
        "**Influencer-Seeding**: 5-15 Product-Samples an passende Influencer für Reichweite + UGC",
        "**PR-Outreach**: Tech-Press + Niche-Blogs für Pre-Launch-Stories (Endgadget, Praxis-Tipper News, Engadget, etc.)",
        "**Day-1-Math**: 10.000 Pre-Launch-Subs × 5 % Day-1-Backer-Conversion × 75 € Average Pledge = 37.500 € am Launch-Day"
      ],
      "externalLinks": [
        {
          "label": "Backerkit Launch (Pre-Launch-Tool)",
          "url": "https://launch.backerkit.com"
        },
        {
          "label": "→ Klaviyo Setup-Playbook",
          "url": "/playbook/klaviyo-setup"
        }
      ]
    },
    "reward-tiers": {
      "checklist": [
        "**Tier 1, Early-Bird** (erste 24-48h, limitierte Stückzahl): 25-30 % Discount vom Final-Retail-Preis",
        "**Tier 2, Standard**: 15-23 % Discount, Hauptverkaufs-Tier",
        "**Tier 3, Bundle**: 2-3 Produkte zusammen, bessere Per-Stück-Marge",
        "**Tier 4, Premium**: Limited-Edition oder Founder-Edition, höchste Marge",
        "**Tier 5, VIP/Group**: Wholesale-Pack für Reseller, B2B-Tier",
        "**Stretch-Goals**: bei 200 % / 300 % / 500 % vom Goal → neue Features/Farben/Bundles unlocken (Re-Engagement-Hebel)",
        "**Add-Ons**: zusätzliche Produkte/Customizations die Backer post-Pledge buchen können → erhöht Average-Pledge 30-50 %"
      ]
    },
    "post-campaign": {
      "checklist": [
        "**Backerkit-Setup nach Kampagnen-Ende**: Survey an alle Backer (Adress, Variant-Choice, Add-Ons)",
        "**Add-On-Sales**: nach Kampagne weitere Produkte verkaufen → +20-40 % Revenue typisch",
        "**Fulfillment-Plan**: Self-Ship < 1.000 Units, 3PL > 1.000 Units. Pre-Production Inspection PFLICHT (siehe Amazon-FBA-Playbook)",
        "**Realistic Timeline**: 6-18 Monate bis Lieferung. KOMMUNIZIEREN! Backer vergeben Verzögerungen wenn transparent",
        "**Tracking-Updates**: monatliche Updates während Production. Schweigen = Negativ-Reviews + Refund-Requests",
        "**Steuer**: Pre-Order = Anzahlung auf Lieferung → USt-pflichtig bei Vereinnahmung (Soll-Versteuerung)"
      ],
      "externalLinks": [
        {
          "label": "Backerkit (Post-Campaign-Standard)",
          "url": "https://www.backerkit.com"
        }
      ],
      "description": "Post-Kampagne ist 70 % der Arbeit. Backerkit für Survey + Add-On-Sales + Fulfillment-Management."
    },
    "post-launch-shop": {
      "externalLinks": [
        {
          "label": "→ Shopify-Launch Playbook",
          "url": "/playbook/shopify-launch"
        },
        {
          "label": "→ Brand-Owner-D2C-Setup",
          "url": "/playbook/brand-owner-d2c-setup"
        }
      ],
      "extendedNotes": [
        "**Kickstarter-Limit**: Kampagne läuft 30-60 Tage. Danach = kein Sales-Channel auf Kickstarter mehr (außer Indiegogo InDemand)",
        "**Post-Launch-Strategie**: eigener Shopify-Shop + Amazon-Launch + Backerkit-Pre-Order-Section",
        "**Audience-Transfer**: Backer-Email-Liste in Klaviyo importieren → Newsletter + Cross-Sell-Pipeline",
        "**Real-Brand-Aufbau**: Kickstarter ist Marketing-Hebel, Brand-Aufbau passiert post-Launch (siehe Brand-Owner-Setup)"
      ],
      "description": "Kickstarter ist Launch-Marketing, nicht End-Channel. Post-Launch eigenen Shop launchen für ongoing Sales."
    }
  },
  "crowdfunding-token-launch": {
    "micar-applicability": {
      "externalLinks": [
        {
          "label": "MiCAR Volltext (EU 2023/1114)",
          "url": "https://eur-lex.europa.eu"
        },
        {
          "label": "BaFin Krypto-Aufsicht",
          "url": "https://www.bafin.de"
        }
      ],
      "warning": "MiCAR-Verstoß: Bußgeld bis 5 Mio € oder 5 % Jahresumsatz + EU-weite Token-Sperre. KEIN Token-Launch ohne MiCAR-Setup ab 1.1.2024.",
      "extendedNotes": [
        "**Utility-Token** (einfachste Klasse): Token = Zugang zu Plattform/Service. Weniger Compliance, kein Banking-Lizenz",
        "**Asset-Referenced Token (ART)**: Token mit Wert-Referenz zu Asset-Pool (z.B. Stablecoin mit Korb von Währungen). Banking-Lizenz Pflicht",
        "**E-Money Token (EMT)**: Stablecoin gegen 1 Fiat-Währung (z.B. EUR-Stablecoin). Banking-Lizenz Pflicht",
        "**Wahl-Empfehlung Founder-Tokens**: Utility-Token Standard. Stablecoins nicht realistisch für Solo-Founders (Banking-Lizenz-Anforderungen)"
      ]
    },
    "white-paper-bafin": {
      "checklist": [
        "Anwalt-Spezialist für MiCAR (Heuking, Linklaters, Gleiss Lutz): 30-80k € einmalig",
        "White-Paper-Inhalte: Token-Ökonomik, Risk-Disclosure, Tech-Spec, Use-of-Funds, Team-Backgrounds, Legal-Opinion",
        "Smart-Contract-Audit: ConsenSys Diligence, Trail of Bits, OpenZeppelin (30-150k €)",
        "Legal-Opinion: Anwalts-Bestätigung dass Token MiCAR-konform ist",
        "BaFin-Notification: 20 Werktage VOR Launch einreichen (kein Genehmigungs-Verfahren, nur Anzeige)",
        "Veröffentlichung White-Paper auf eigener Website + Token-Sale-Plattform"
      ],
      "externalLinks": [
        {
          "label": "BaFin Krypto-Aufsicht",
          "url": "https://www.bafin.de"
        }
      ]
    },
    "kyc-aml-custody": {
      "checklist": [
        "KYC/AML-Tool: Sumsub, Onfido, Veriff, 1-5 € pro verifiziertem User",
        "AML-Schwellen: Onboarding ab 1.000 € Token-Kauf typisch. Enhanced-DD ab 15.000 €",
        "Custody-Provider mit BaFin-Lizenz: nur 5-10 in EU verfügbar (z.B. Tangany, Bitpanda Custody, Finoa)",
        "Custody-Fee 0,5-2 % auf gehaltetes Volumen",
        "Sanctions-Screening: PEP + OFAC + EU-Sanktionslisten täglich abgleichen",
        "Travel-Rule-Compliance: bei Transactions > 1.000 € User-Daten an Receive-VASP übermitteln"
      ],
      "externalLinks": [
        {
          "label": "Sumsub (KYC/AML)",
          "url": "https://sumsub.com"
        },
        {
          "label": "Onfido (KYC)",
          "url": "https://onfido.com"
        }
      ]
    },
    "marketing-token": {
      "extendedNotes": [
        "**Werbung-Pflicht-Hinweise**: 'Krypto-Investment ist hochriskant. Totalverlust möglich.' Bei jeder Marketing-Mitteilung",
        "**Targeting**: nur an EU-Erwachsene + verifizierte Investoren. Kein Mass-Marketing für Crypto-naive Audience",
        "**Influencer-Marketing-Verbot**: ESMA-Guidelines verbieten Crypto-Influencer-Marketing in EU (Stand 2026)",
        "**Marketing-Channels OK**: Crypto-fokussierte Outlets (CoinDesk, The Block), Branded-Content auf Crypto-YouTube",
        "**Marketing-Channels VERBOTEN**: TikTok-Mass-Marketing für Crypto, Instagram-Stories für Token-Sale"
      ],
      "description": "MiCAR + EU-AdRegulations beschränken Token-Marketing. Pflicht: nur an verifizierte Investoren, Risiko-Hinweise."
    },
    "non-eu-alternative": {
      "extendedNotes": [
        "**Schweizer Stiftung**: traditionell Token-Issuer-Jurisdiktion (Ethereum Foundation Modell). Setup-Kosten 50-100k CHF, regulatorisch entspannter",
        "**Singapur (MAS-Lizenz)**: alternative Asien-Jurisdiktion, etwas strenger als Schweiz",
        "**Cayman Islands / BVI**: tax-light aber zunehmend politisch unter Druck",
        "**EU-Sales-Restriction**: bei non-EU-Launch musst du EU-User aktiv ausschließen (Geoblocking, KYC-Country-Check)",
        "**Realistic-Pfad für DACH-Founder**: Schweizer Stiftung + EU-Sales-Restriction + langfristige MiCAR-Compliance bei EU-Expansion"
      ],
      "description": "MiCAR-Vermeidung durch Launch in non-EU-Jurisdiktion. EU-Sales aber begrenzt."
    }
  },
  "hiring-festanstellung": {
    "recruiting-stellenausschreibung": {
      "checklist": [
        "Jobprofil: 3 Muss- und 3 Kann-Anforderungen plus Gehaltsband",
        "Anzeige: Jobtitel (m/w/d), was die Person bewirken soll, Werkzeuge, Rahmenbedingungen, Gehaltsband",
        "AGG-konform formulieren: keine Alters-, Herkunfts- oder Geschlechtsvorgaben",
        "Kanäle: Empfehlungen, Jobsuche der Bundesagentur für Arbeit, StepStone/Indeed (Breite), LinkedIn (Fach- und Senior-Rollen), Multiposting über JOIN",
        "Interviewablauf: Screening (30 min), Fachgespräch (60-90 min), Aufgabe oder bezahlter Probetag, Abschlussgespräch",
        "Zwei Interviewer und ein Bewertungsbogen pro Kandidat",
        "Zeitplan: Ziel 4-6 Wochen von Anzeige bis Unterschrift"
      ],
      "externalLinks": [
        {
          "label": "Jobsuche der Bundesagentur für Arbeit (Stellenangebot melden)",
          "url": "https://www.arbeitsagentur.de/unternehmen/arbeitskraefte/stellenangebot-melden"
        },
        {
          "label": "StepStone",
          "url": "https://www.stepstone.de"
        },
        {
          "label": "LinkedIn",
          "url": "https://www.linkedin.com"
        },
        {
          "label": "Indeed",
          "url": "https://www.indeed.de"
        },
        {
          "label": "JOIN (Anbieterprofil)",
          "url": "/anbieter/join-com"
        },
        {
          "label": "Workwise (Anbieterprofil)",
          "url": "/anbieter/workwise"
        }
      ],
      "extendedNotes": [
        "**Selbst oder abgeben**: Selbst rekrutieren kostet vor allem Zeit (Anzeige, Sichtung, Gespräche). Vermittler wie Workwise berechnen z. B. 14 % des Bruttojahreszielgehalts nur bei Einstellung (Stand 12/2026); klassische Headhunter meist mehr. Achtet auf eine Nachbesetzungsgarantie, falls die Person in der Probezeit geht.",
        "**Probetag bezahlen**: Ein Probetag mit echter Arbeit ist ein kurzes Arbeitsverhältnis, also Mindestlohn und Unfallversicherung.",
        "**Warnsignale im Gespräch**: Lästern über frühere Arbeitgeber, keine eigenen Fehler benennen können, widersprüchliche Angaben."
      ]
    },
    "arbeitsvertrag": {
      "checklist": [
        "Inhalt: Tätigkeit, Beginn, Arbeitsort, Arbeitszeit, Gehalt und Fälligkeit, Urlaub, Probezeit, Kündigungsfristen, Hinweis auf Tarifverträge falls anwendbar",
        "Nachweisgesetz einhalten: wesentliche Bedingungen spätestens am ersten Arbeitstag, Rest nach 7 Tagen bzw. 1 Monat; Textform mit Empfangsbestätigung ist seit 2025 zulässig (§ 2 NachwG)",
        "Befristung nur schriftlich (§ 14 Abs. 4 TzBfG): ohne Sachgrund bis 2 Jahre, max. 3 Verlängerungen; in den ersten 4 Jahren nach Unternehmensgründung bis 4 Jahre (§ 14 Abs. 2a TzBfG). Wer schon einmal bei euch angestellt war, kann nicht sachgrundlos befristet werden.",
        "Probezeit 6 Monate mit 2 Wochen Kündigungsfrist (§ 622 Abs. 3 BGB)",
        "Urlaub: gesetzlich mindestens 20 Arbeitstage bei 5-Tage-Woche (§ 3 BUrlG)",
        "Wettbewerbsverbot nach Ende: nur mit Karenzentschädigung (mind. 50 % der letzten Bezüge, max. 2 Jahre, §§ 74, 74a HGB); bei Junior-Rollen meist unnötig",
        "Geheimhaltung und Rechte an Arbeitsergebnissen (Software: § 69b UrhG; Erfindungen: Arbeitnehmererfindungsgesetz)",
        "Gehalt: mindestens Mindestlohn 13,90 €/Std. (2026), 14,60 €/Std. ab 2027"
      ],
      "externalLinks": [
        {
          "label": "§ 2 NachwG",
          "url": "https://www.gesetze-im-internet.de/nachwg/__2.html"
        },
        {
          "label": "§ 14 TzBfG",
          "url": "https://www.gesetze-im-internet.de/tzbfg/__14.html"
        },
        {
          "label": "Anwaltssuche (anwalt.de)",
          "url": "https://www.anwalt.de"
        }
      ],
      "extendedNotes": [
        "**Selbst oder abgeben**: Eine Vorlage aus HR-Software ist ein Startpunkt. Eine Anwältin prüft und passt einmal eine Mastervorlage an (Richtwert 800-2.500 €); danach füllt ihr sie je Hire selbst aus.",
        "**Gute Vorlage erkennt ihr daran**, dass sie das Nachweisgesetz vollständig abdeckt, keine pauschale Abgeltung aller Überstunden enthält und Ausschlussfristen so formuliert, dass Mindestlohnansprüche ausgenommen sind."
      ]
    },
    "sozialvers-anmeldung": {
      "checklist": [
        "Betriebsnummer beim Betriebsnummern-Service der Bundesagentur für Arbeit beantragen (Voraussetzung für jede Meldung)",
        "Unfallversicherung: Anmeldung bei der zuständigen Berufsgenossenschaft binnen einer Woche nach Beginn des Unternehmens (§ 192 SGB VII); die BG findet ihr über die DGUV",
        "Krankenkasse des Mitarbeiters ist die Einzugsstelle; sie leitet Renten-, Arbeitslosen- und Pflegeversicherung weiter",
        "Anmeldung mit der ersten Lohnabrechnung, spätestens 6 Wochen nach Beschäftigungsbeginn (§ 6 DEÜV); in Sofortmelde-Branchen vor Arbeitsbeginn (§ 28a Abs. 4 SGB IV)",
        "Lohnsteuer: elektronische Lohnsteuerabzugsmerkmale (ELStAM) abrufen, Lohnsteuer-Anmeldung über ELSTER",
        "Arbeitgeberanteil 2026 rund 21 % des Bruttos: KV 7,3 % plus halber Zusatzbeitrag der Kasse, RV 9,3 %, ALV 1,3 %, PV 1,8 %",
        "Dazu Umlagen: U1 (Lohnfortzahlung, Betriebe bis 30 Beschäftigte), U2 (Mutterschaft), Insolvenzgeldumlage 0,15 %, plus BG-Beitrag",
        "Lohnabrechnung selbst mit Software oder über die Steuerkanzlei"
      ],
      "externalLinks": [
        {
          "label": "Betriebsnummern-Service (BA)",
          "url": "https://www.arbeitsagentur.de/unternehmen/betriebsnummern-service"
        },
        {
          "label": "Berufsgenossenschaft finden (DGUV)",
          "url": "https://www.dguv.de/de/bg-uk-lv/index.jsp"
        },
        {
          "label": "ELSTER",
          "url": "https://www.elster.de"
        },
        {
          "label": "Lexware Lohn & Gehalt (Anbieterprofil)",
          "url": "/anbieter/lexware-lohn-gehalt"
        },
        {
          "label": "DATEV LODAS (Anbieterprofil)",
          "url": "/anbieter/datev-lodas"
        },
        {
          "label": "HeavenHR (Anbieterprofil)",
          "url": "/anbieter/heavenhr"
        }
      ],
      "extendedNotes": [
        "**Selbst oder abgeben** (Preise Stand 12/2026 laut Anbieterseiten): Lexware Lohn & Gehalt ab 12,90 €/Monat zzgl. MwSt., HeavenHR Lohnabrechnung 12,50 € je Mitarbeiter/Monat, DATEV LODAS über die Steuerkanzlei zu deren Preis. Selbst abrechnen spart Geld, kostet aber Einarbeitung; Fehler bei Meldungen fallen erst bei der Betriebsprüfung auf.",
        "**Beiträge sind fällig** am drittletzten Bankarbeitstag des laufenden Monats. Den Beitragsnachweis schickt ihr vorher an die Krankenkasse."
      ]
    },
    "probezeit-management": {
      "warning": "Kündigungsschutz gilt nach 6 Monaten Beschäftigung, aber nur in Betrieben mit in der Regel mehr als 10 Arbeitnehmern (§§ 1, 23 KSchG). Die Kündigung muss vor Ablauf der 6 Monate zugehen.",
      "extendedNotes": [
        "**Probezeit**: höchstens 6 Monate, Kündigungsfrist 2 Wochen (§ 622 Abs. 3 BGB)",
        "**Reviews**: Monat 1, 3 und 5 mit klaren, schriftlich festgehaltenen Zielen",
        "**Kündigungsschutz**: nur mit personen-, verhaltens- oder betriebsbedingtem Grund; bei betriebsbedingter Kündigung zusätzlich Sozialauswahl",
        "**Mitarbeiter zählen** (§ 23 KSchG): Teilzeit bis 20 Std. = 0,5, bis 30 Std. = 0,75, Azubis zählen nicht",
        "**Befristung als Alternative**: In den ersten 4 Jahren nach Gründung sind sachgrundlose Befristungen bis 4 Jahre möglich (§ 14 Abs. 2a TzBfG)",
        "**Abfindung**: kein allgemeiner gesetzlicher Anspruch. Wird sie gezahlt, ist 0,5 Monatsgehälter pro Jahr eine verbreitete Orientierung (§ 1a KSchG nennt genau diesen Wert für seinen Sonderfall)."
      ],
      "description": "Nutzt die Probezeit für eine bewusste Entscheidung. Danach greift in Betrieben mit mehr als 10 Arbeitnehmern das Kündigungsschutzgesetz."
    },
    "onboarding": {
      "checklist": [
        "Vor Tag 1: Steuer-ID, Sozialversicherungsnummer, Krankenkasse, Bankverbindung, ggf. Aufenthaltstitel einsammeln",
        "Tag 1: Laptop, Zugänge, Begrüßung durch Gründer",
        "Woche 1: Werkzeuge, Abläufe, 5 wichtige Ansprechpartner",
        "Woche 2-4: Buddy aus dem Team, erste eigene Aufgabe",
        "Monat 1: Gespräch mit Gründer, Erwartungen klären",
        "Monat 3: erste Ziele prüfen",
        "Monat 5: Probezeit-Entscheidung (die Kündigung müsste vor Ablauf des 6. Monats zugehen)",
        "Onboarding-Dokument pflegen, damit Hire 2 bis 10 schneller geht"
      ],
      "description": "Geplante Einarbeitung mit festen Gesprächsterminen. Der Monat-5-Termin ist der wichtigste, weil dann die Probezeit-Entscheidung fällt."
    },
    "trennung-kuendigung": {
      "checklist": [
        "Gründe und Gespräche dokumentieren (Leistung, Verhalten, Verbesserungsversuche)",
        "Kündigung nur schriftlich mit eigenhändiger Unterschrift, nicht per E-Mail oder WhatsApp (§ 623 BGB); Zugang nachweisbar machen (Bote)",
        "Probezeit: 2 Wochen Frist; ohne Kündigungsschutz ist kein Grund nötig",
        "Verhaltensbedingte Kündigung: in der Regel vorher abmahnen",
        "Aufhebungsvertrag: ebenfalls schriftlich (§ 623 BGB). Für den Mitarbeiter kann er eine Sperrzeit beim Arbeitslosengeld von bis zu 12 Wochen auslösen (§ 159 SGB III), deshalb wird oft eine Abfindung verhandelt",
        "Freistellung: Resturlaub ausdrücklich anrechnen, sonst muss er abgegolten werden",
        "Abmeldung bei der Krankenkasse mit der nächsten Lohnabrechnung, spätestens 6 Wochen nach Ende (§ 8 DEÜV)",
        "Lohnsteuerbescheinigung elektronisch übermitteln",
        "Arbeitszeugnis: einfaches Zeugnis ist Pflicht, ein qualifiziertes (mit Leistung und Verhalten) auf Verlangen (§ 109 GewO); keine versteckten Codes"
      ],
      "externalLinks": [
        {
          "label": "§ 623 BGB (Schriftform)",
          "url": "https://www.gesetze-im-internet.de/bgb/__623.html"
        },
        {
          "label": "§ 159 SGB III (Sperrzeit)",
          "url": "https://www.gesetze-im-internet.de/sgb_3/__159.html"
        },
        {
          "label": "§ 109 GewO (Zeugnis)",
          "url": "https://www.gesetze-im-internet.de/gewo/__109.html"
        }
      ],
      "warning": "Mit Kündigungsschutz (mehr als 6 Monate beschäftigt, Betrieb mit mehr als 10 Arbeitnehmern) braucht jede Kündigung einen sozial gerechtfertigten Grund. Der Mitarbeiter hat 3 Wochen Zeit für eine Kündigungsschutzklage (§ 4 KSchG).",
      "extendedNotes": [
        "**Kündigungsschutz greift bei** mehr als 6 Monaten Beschäftigung und in der Regel mehr als 10 Arbeitnehmern (§§ 1, 23 KSchG).",
        "**Sperrzeit**: 12 Wochen bei Arbeitsaufgabe ohne wichtigen Grund (§ 159 Abs. 3 SGB III). Ob ein wichtiger Grund vorliegt, prüft die Arbeitsagentur im Einzelfall.",
        "**Massenentlassung**: In Betrieben mit mehr als 20 und weniger als 60 Arbeitnehmern ist eine Anzeige bei der Agentur für Arbeit Pflicht, bevor mehr als 5 Arbeitnehmer innerhalb von 30 Tagen entlassen werden (§ 17 KSchG)."
      ],
      "description": "Trennung sauber vorbereiten: Gründe dokumentieren, Kündigung schriftlich und fristgerecht zustellen oder einen Aufhebungsvertrag verhandeln, danach Abmeldung und Zeugnis."
    }
  },
  "hiring-freelancer": {
    "werkvertrag-rechtssicher": {
      "checklist": [
        "Werk konkret beschreiben: Ergebnis, Abnahmekriterien, Termin (z. B. 'iOS-App nach Spezifikation X, Version 1.0')",
        "Abnahme regeln: Werk gilt nach Abnahme als geliefert; Fristen für Mängelrügen",
        "Dienstvertrag (§ 611 BGB) als Alternative für Beratung oder laufende Leistung nach Zeit",
        "Vergütung: Festpreis oder Meilensteine beim Werkvertrag, Stundensatz beim Dienstvertrag",
        "Nutzungsrechte ausdrücklich einräumen: ausschließlich, zeitlich und räumlich unbeschränkt, inklusive Bearbeitung. Das Urheberrecht selbst ist nicht übertragbar (§ 29 UrhG), und die automatische Rechteregel für Software gilt nur für Angestellte (§ 69b UrhG)",
        "Herausgabe von Quellcode, Rohdateien und Zugängen regeln",
        "Freelancer bestimmt Ort, Zeit und Arbeitsweise selbst; keine festen Präsenzzeiten, kein Platz im Dienstplan",
        "Verarbeitet der Freelancer personenbezogene Daten für euch: Vertrag zur Auftragsverarbeitung (AVV, Art. 28 DSGVO)",
        "Haftung begrenzen und Nachweis einer Berufshaftpflicht verlangen",
        "Vertraulichkeit und Kündigung/Laufzeit"
      ],
      "externalLinks": [
        {
          "label": "§ 631 BGB (Werkvertrag)",
          "url": "https://www.gesetze-im-internet.de/bgb/__631.html"
        },
        {
          "label": "§ 29 UrhG (Nutzungsrechte statt Übertragung)",
          "url": "https://www.gesetze-im-internet.de/urhg/__29.html"
        },
        {
          "label": "DRV: Statusfeststellungsverfahren",
          "url": "https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Arbeitnehmer-und-Selbststaendige/03_Selbststaendige/statusfeststellungsverfahren"
        },
        {
          "label": "→ Tool: Scheinselbstständigkeit prüfen",
          "url": "/tools/scheinselbststaendigkeit"
        }
      ],
      "extendedNotes": [
        "Ob jemand selbstständig ist, entscheidet die gelebte Praxis, nicht die Überschrift des Vertrags. Ein perfekter Werkvertrag hilft nicht, wenn der Freelancer faktisch wie ein Teammitglied geführt wird.",
        "Berufshaftpflicht für Freelancer bieten z. B. exali und Hiscox an (siehe Anbieterprofile). Fragt nach einer aktuellen Police, wenn der Auftrag Schaden anrichten kann (Code, Daten, Kampagnen)."
      ]
    },
    "scheinselbst-vermeidung": {
      "checklist": [
        "Weisungen: Bestimmt ihr Zeit, Ort oder Art der Arbeit im Detail?",
        "Eingliederung: feste Arbeitszeiten, Firmen-Mailadresse, Pflicht zu Team-Meetings, Vertretung von Angestellten?",
        "Unternehmerisches Risiko: eigene Arbeitsmittel, eigene Kunden, Festpreis statt Stundenlohn, eigener Marktauftritt?",
        "Macht die Person dasselbe wie Angestellte im Team? Dann besonders genau prüfen",
        "Dauer und Umfang: Vollzeit über Monate für nur einen Auftraggeber erhöht das Risiko",
        "Im Zweifel Statusfeststellung bei der DRV Bund beantragen (§ 7a SGB IV), schriftlich oder elektronisch, auch schon vor Beginn (§ 7a Abs. 4a)",
        "Antrag binnen eines Monats nach Beginn: Stellt die DRV eine Beschäftigung fest, beginnt die Versicherungspflicht erst mit der Entscheidung, wenn der Freelancer zustimmt und selbst für Krankheit und Alter vorgesorgt hat (§ 7a Abs. 5)",
        "Widerspruch und Klage gegen die Entscheidung haben aufschiebende Wirkung (§ 7a Abs. 6)",
        "Bei vielen gleichartigen Aufträgen: Die DRV äußert sich auf Antrag gutachterlich zu gleichen Auftragsverhältnissen (§ 7a Abs. 4b)"
      ],
      "externalLinks": [
        {
          "label": "§ 7 SGB IV (Beschäftigung)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__7.html"
        },
        {
          "label": "§ 7a SGB IV (Statusfeststellung)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__7a.html"
        },
        {
          "label": "DRV: Statusfeststellungsverfahren",
          "url": "https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Arbeitnehmer-und-Selbststaendige/03_Selbststaendige/statusfeststellungsverfahren"
        },
        {
          "label": "→ Tool: Scheinselbstständigkeit prüfen",
          "url": "/tools/scheinselbststaendigkeit"
        }
      ],
      "warning": "Stellt die DRV bei einer Betriebsprüfung eine Beschäftigung fest, fordert sie Beiträge für bis zu 4 Jahre nach, bei Vorsatz bis zu 30 Jahre (§ 25 SGB IV), dazu Säumniszuschläge von 1 % je angefangenem Monat (§ 24 SGB IV). Den Arbeitnehmeranteil könnt ihr nur über die nächsten drei Gehaltszahlungen zurückholen (§ 28g SGB IV), meist tragt ihr ihn also selbst. Bei Vorsatz droht ein Strafverfahren (§ 266a StGB).",
      "extendedNotes": [
        "**Was das Gesetz sagt**: Anhaltspunkte für eine Beschäftigung sind eine Tätigkeit nach Weisungen und die Eingliederung in die Arbeitsorganisation (§ 7 Abs. 1 SGB IV). Die DRV wägt alle Umstände des Einzelfalls ab.",
        "**Die 5/6-Regel** betrifft eigentlich etwas anderes: Selbstständige ohne eigene versicherungspflichtige Angestellte, die auf Dauer und im Wesentlichen nur für einen Auftraggeber arbeiten, sind selbst rentenversicherungspflichtig (§ 2 Satz 1 Nr. 9 SGB VI). Als Faustwert für 'im Wesentlichen' kursieren 5/6 der Einnahmen. Für euch ist das ein Warnsignal, aber kein automatischer Beweis für Scheinselbstständigkeit.",
        "**Kosten**: Für das Verfahren bei der DRV fallen keine Gebühren an (§ 64 SGB X).",
        "**Rechenbeispiel (vereinfacht)**: 5.000 € Honorar im Monat über 2 Jahre, Gesamtsozialversicherungsbeitrag grob 40 %, ergibt rund 48.000 € Nachzahlung, dazu Säumniszuschläge und gegebenenfalls Lohnsteuer.",
        "**Gute Praxis**: mehrere Auftraggeber beim Freelancer, eigenes Equipment, Projektpreise, keine Einbindung in Dienstpläne, Statusfeststellung bei langen Vollzeit-Einsätzen."
      ]
    },
    "rechnungsstellung": {
      "checklist": [
        "Pflichtangaben prüfen (§ 14 Abs. 4 UStG): Name und Anschrift beider Seiten, Steuernummer oder USt-IdNr., Datum, fortlaufende Nummer, Leistung und Zeitraum, Entgelt, Steuersatz und Steuerbetrag",
        "Kleinunternehmer (Vorjahr bis 25.000 €, laufendes Jahr bis 100.000 € Umsatz, § 19 UStG) stellen ohne Umsatzsteuer in Rechnung, mit Hinweis auf die Steuerbefreiung",
        "Freelancer aus dem EU-Ausland oder Drittland (B2B-Dienstleistung): keine deutsche Umsatzsteuer auf der Rechnung; ihr schuldet sie per Reverse Charge (§ 13b UStG) und zieht sie bei vollem Vorsteuerabzug gleich wieder ab. Eure USt-IdNr. muss auf der Rechnung stehen",
        "E-Rechnung: Rechnungen inländischer Freelancer kommen ab 2027 grundsätzlich als E-Rechnung; wer im Vorjahr höchstens 800.000 € Umsatz hatte, darf bis Ende 2027 noch Papier oder PDF schicken (§ 27 Abs. 38 UStG)",
        "Rechnungen 8 Jahre aufbewahren (§ 14b UStG)",
        "Künstlersozialabgabe prüfen: Beauftragt ihr selbstständige Designer, Texter, Fotografen o. ä. für Werbung oder eigene Zwecke und übersteigen die Entgelte im Jahr 1.000 €, seid ihr abgabepflichtig (§ 24 Abs. 2 KSVG); Satz 2026: 4,9 %",
        "KSK-Meldung der Entgelte des Vorjahres bis 31. März (§ 27 KSVG); die Abgabe fällt auch an, wenn der Freelancer selbst nicht in der KSK versichert ist (§ 25 KSVG)",
        "Zahlungsziel vereinbaren (z. B. 14 oder 30 Tage)"
      ],
      "externalLinks": [
        {
          "label": "§ 14 UStG (Rechnungspflichtangaben)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__14.html"
        },
        {
          "label": "§ 13b UStG (Reverse Charge)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13b.html"
        },
        {
          "label": "Künstlersozialkasse: Infos für Unternehmen",
          "url": "https://www.kuenstlersozialkasse.de/unternehmen-und-verwerter"
        },
        {
          "label": "§ 24 KSVG (Abgabepflicht)",
          "url": "https://www.gesetze-im-internet.de/ksvg/__24.html"
        },
        {
          "label": "→ Ratgeber E-Rechnung B2B",
          "url": "/ratgeber/e-rechnung-pflicht-b2b-2026"
        }
      ],
      "extendedNotes": [
        "Die Künstlersozialabgabe ist der häufigste übersehene Posten bei Freelancern: Logo, Website-Design, Texte für Werbung, Fotos. Bei einer Betriebsprüfung durch die DRV wird sie nachgefordert. Die Abgabe ist 2026 auf 4,9 % gesunken (KSA-Verordnung 2026)."
      ]
    },
    "freelancer-pool": {
      "checklist": [
        "Pro Kompetenz 3-5 Freelancer kennen (z. B. Entwicklung, Design, Text), damit ein Ausfall nicht das Projekt stoppt",
        "Quellen: Empfehlungen, freelancermap, freelance.de, Malt, Upwork, Toptal, Fiverr, LinkedIn",
        "Plattformgebühren vor dem ersten Auftrag in den Bedingungen nachlesen; sie unterscheiden sich stark",
        "Testprojekt mit klarem Umfang (z. B. 200-500 €), bevor ihr größere Aufträge vergebt",
        "Jeden Auftrag einzeln beauftragen statt Dauerverfügbarkeit zu verlangen; feste Wochenkontingente sehen nach Anstellung aus",
        "Ergebnisse und Rechte (Quellcode, Dateien) nach jedem Projekt einsammeln",
        "Ausländische Freelancer: Bezahlung und Verträge über Plattformen wie Deel oder Remote möglich"
      ],
      "externalLinks": [
        {
          "label": "freelancermap",
          "url": "https://www.freelancermap.de"
        },
        {
          "label": "freelance.de",
          "url": "https://www.freelance.de"
        },
        {
          "label": "Malt",
          "url": "https://www.malt.de"
        },
        {
          "label": "Upwork",
          "url": "https://www.upwork.com"
        },
        {
          "label": "Toptal",
          "url": "https://www.toptal.com"
        },
        {
          "label": "Fiverr",
          "url": "https://www.fiverr.com"
        },
        {
          "label": "Deel (Anbieterprofil)",
          "url": "/anbieter/deel"
        }
      ],
      "description": "Ein einzelner Freelancer ist ein Risiko für Termine. Mit 3-5 bekannten Leuten je Kompetenz könnt ihr Ausfälle abfangen und Spitzen verteilen."
    }
  },
  "hiring-minijob-werkstudent": {
    "minijob-538": {
      "checklist": [
        "Verdienstgrenze: 603 € im Monat (2026), 7.236 € im Jahr; ab 1. Januar 2027: 633 € im Monat (7.596 € im Jahr)",
        "Die Grenze hängt am Mindestlohn (Mindestlohn × 130 ÷ 3): 13,90 €/Std. in 2026, 14,60 €/Std. ab 2027, also rund 43 Stunden im Monat bei Mindestlohn",
        "Unvorhersehbares Überschreiten (z. B. Krankheitsvertretung) ist in bis zu 2 Monaten innerhalb von 12 Monaten erlaubt, je höchstens bis zum Doppelten (2026: 1.206 €)",
        "Abgaben (gewerblich, 2026): Krankenversicherung 13 % (nur wenn gesetzlich versichert), Rentenversicherung 15 %, Pauschsteuer 2 %, Umlage U1 0,8 %, U2 0,22 %, Insolvenzgeldumlage 0,15 %, zusammen bis 31,17 %, plus Beitrag zur Unfallversicherung",
        "Rentenversicherung: Minijobber zahlen 3,6 % selbst, können sich aber auf Antrag befreien lassen",
        "Anmeldung über die Lohnabrechnung an die Minijob-Zentrale; Betriebsnummer ist Voraussetzung",
        "Arbeitszeit aufzeichnen (Beginn, Ende, Dauer) spätestens 7 Tage nach dem Arbeitstag, 2 Jahre aufbewahren (§ 17 MiLoG)",
        "Arbeitsrecht wie bei allen Beschäftigten: Nachweisgesetz, Urlaub, Entgeltfortzahlung, Kündigungsfristen",
        "Kurzfristige Beschäftigung als Alternative: höchstens 3 Monate oder 70 Arbeitstage im Kalenderjahr, dann ohne Verdienstgrenze (§ 8 Abs. 1 Nr. 2 SGB IV), aber nicht berufsmäßig"
      ],
      "externalLinks": [
        {
          "label": "Minijob-Zentrale: Abgaben für Gewerbetreibende",
          "url": "https://www.minijob-zentrale.de/DE/fuer-gewerbetreibende/abgaben-und-steuern"
        },
        {
          "label": "Minijob-Zentrale: Verdienstgrenze 2027",
          "url": "https://magazin.minijob-zentrale.de/minijob-grenze-2027/"
        },
        {
          "label": "§ 17 MiLoG (Arbeitszeit aufzeichnen)",
          "url": "https://www.gesetze-im-internet.de/milog/__17.html"
        }
      ],
      "extendedNotes": [
        "Prüft zum Jahreswechsel die vereinbarten Stunden: Mit dem höheren Mindestlohn 2027 steigt zwar die Grenze, aber wer über Mindestlohn bezahlt wird, kann trotzdem drüberrutschen."
      ]
    },
    "werkstudent-status": {
      "checklist": [
        "Immatrikulationsbescheinigung jedes Semester einsammeln und zu den Lohnunterlagen nehmen",
        "In der Vorlesungszeit höchstens 20 Stunden pro Woche; mehrere Jobs werden zusammengerechnet",
        "Mehr als 20 Stunden nur abends, nachts, am Wochenende oder in den Semesterferien, im Voraus festgelegt und höchstens 26 Wochen (182 Kalendertage) im Zeitjahr",
        "26-Wochen-Prüfung: vom Ende des geplanten Einsatzes ein Jahr zurückrechnen, alle Zeiten mit mehr als 20 Stunden (auch bei anderen Arbeitgebern) zusammenzählen",
        "Beiträge: nur Rentenversicherung 18,6 %, je 9,3 % Arbeitgeber und Werkstudent; keine Kranken-, Pflege- und Arbeitslosenversicherung",
        "Umlagen (U1, U2, Insolvenzgeld) und Unfallversicherung fallen trotzdem an",
        "Lohnsteuer normal nach Steuerklasse; zu viel gezahlte Steuer holen Studierende über die Steuererklärung zurück",
        "Mindestlohn gilt (13,90 €/Std. 2026, 14,60 €/Std. ab 2027)",
        "Befristete Verträge nur schriftlich (§ 14 Abs. 4 TzBfG)"
      ],
      "externalLinks": [
        {
          "label": "TK: Werkstudenten über 20 Stunden (26-Wochen-Regel)",
          "url": "https://www.tk.de/firmenkunden/versicherung/versicherung-richtig-einstufen/haeufige-fragen-zu-studenten-und-praktikanten/wie-oft-duerfen-werkstudenten-ueber-20-std-arbeiten-2036712"
        },
        {
          "label": "Workwise (Werkstudenten-Vermittlung, Anbieterprofil)",
          "url": "/anbieter/workwise"
        }
      ],
      "extendedNotes": [
        "Wird die 26-Wochen-Grenze überschritten, ist der Job in allen Zweigen versicherungspflichtig. Plant Ferien-Vollzeit deshalb vorher mit Datum und prüft frühere Jobs des Studierenden.",
        "Vermittlung: Workwise berechnet für Werkstudenten einen Festpreis von 800 € (Stand 12/2026, laut Anbieterseite)."
      ]
    },
    "midi-job-zone": {
      "extendedNotes": [
        "**Übergangsbereich (Midijob)**: 603,01 € bis 2.000 € im Monat (2026); ab 2027 beginnt er bei 633,01 €",
        "**Arbeitgeber** zahlt mindestens den vollen Arbeitgeberanteil (rund 21 % plus Umlagen und Unfallversicherung); die Entlastung liegt beim Arbeitnehmer",
        "**Arbeitnehmer** zahlt einen reduzierten Anteil, der mit dem Verdienst bis zum vollen Beitrag ansteigt; Rentenansprüche zählen trotzdem auf Basis des vollen Verdienstes",
        "**Einzugsstelle** ist die Krankenkasse des Mitarbeiters, nicht die Minijob-Zentrale",
        "**Steuer**: normal nach Steuerklasse, keine Pauschsteuer",
        "**Beiträge genau berechnen** mit dem Midijob-Rechner der Krankenkassen"
      ],
      "externalLinks": [
        {
          "label": "TK: Midijobs im Übergangsbereich",
          "url": "https://www.tk.de/firmenkunden/versicherung/versicherung-uebergangsbereich/midijobs-uebergangsbereich-2067052"
        }
      ]
    },
    "use-cases": {
      "externalLinks": [
        {
          "label": "→ Guide Festanstellung",
          "url": "/guides/hiring-festanstellung"
        },
        {
          "label": "→ Guide Freelancer",
          "url": "/guides/hiring-freelancer"
        },
        {
          "label": "§ 8 SGB IV (geringfügige und kurzfristige Beschäftigung)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__8.html"
        }
      ],
      "extendedNotes": [
        "**Minijob (bis 603 €, ab 2027 633 €)**: wenige Stunden pro Woche, etwa Versand, Kundenservice-Spitzen, Social-Media-Pflege",
        "**Kurzfristige Beschäftigung**: Saison- oder Projektspitzen bis 3 Monate oder 70 Arbeitstage im Jahr",
        "**Werkstudent (bis 20 Std./Woche im Semester)**: fachliche Aufgaben (Entwicklung, Design, Marketing) und ein Weg zur späteren Festanstellung",
        "**Midijob (603,01-2.000 €)**: Teilzeit mit mehr Verantwortung, voll versichert",
        "**Festanstellung**: dauerhafte Kernrollen; höchste Bindung und Kosten",
        "**Freelancer**: abgegrenzte Projekte mit klarem Ergebnis; nicht für Daueraufgaben im Team (Scheinselbstständigkeit)"
      ],
      "description": "Welche Beschäftigungsform passt, hängt an Stundenumfang, Dauer und Aufgabe. Eine Festanstellung ist nicht immer der erste Schritt."
    }
  },
  "amazon-brand-registry": {
    "voraussetzungen": {
      "checklist": [
        "Eingetragene Wort- oder Bildmarke (DPMA für DE, EUIPO für EU, USPTO für US), Registernummer parat",
        "Markenname = exakt der Name, der auf deinen Produkten/Verpackung steht",
        "Aktives Amazon-Verkäufer- ODER Vendor-Konto",
        "Marke muss in dem Land/Region eingetragen sein, in dem du verkaufst (EU-Marke deckt alle EU-Marktplätze)",
        "Alternativ: über IP Accelerator auch mit nur ANGEMELDETER Marke möglich (schneller, aber Anwaltskosten)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Registry",
          "url": "https://brandservices.amazon.com"
        },
        {
          "label": "DPMA Markenanmeldung (DE)",
          "url": "https://www.dpma.de/marken/anmeldung/"
        },
        {
          "label": "EUIPO Markenanmeldung (EU)",
          "url": "https://euipo.europa.eu"
        }
      ],
      "warning": "Wenn dein Markenname nicht exakt mit dem Aufdruck auf deinem Produkt übereinstimmt, lehnt Amazon die Verifizierung ab. Erst Marke = Produktaufdruck angleichen."
    },
    "produkt-vorbereiten": {
      "checklist": [
        "Foto: Markenname dauerhaft auf dem PRODUKT angebracht (eingraviert/gedruckt/genäht)",
        "Foto: Markenname auf der VERPACKUNG",
        "Liste der Produktkategorien, in denen die Marke verkauft wird",
        "Liste der Länder/Marktplätze, in denen vertrieben wird",
        "Offizielle Markenurkunde (PDF) als Nachweis bereithalten"
      ],
      "warning": "Reine Etiketten/Sticker werden oft abgelehnt. Der Markenname sollte fest zum Produkt gehören (z.B. Logo aufgedruckt)."
    },
    "einreichen": {
      "checklist": [
        "Bei brandservices.amazon.com mit Seller/Vendor-Konto einloggen",
        "Marke anlegen: Name, Markenamt + Registernummer, Kategorien, Länder",
        "Produkt-/Verpackungsbilder hochladen",
        "Verifizierungsmethode wählen, Amazon sendet Code an den im Marken-Register hinterlegten Korrespondenten",
        "Code im Brand Registry eingeben → Prüfung läuft (i.d.R. wenige Tage)"
      ],
      "externalLinks": [
        {
          "label": "Brand Registry, Marke anmelden",
          "url": "https://brandservices.amazon.com/brandapplication"
        }
      ],
      "extendedNotes": [
        "Der Verifizierungscode geht an den \"Correspondent\"/Vertreter, der im DPMA/EUIPO-Register zur Marke steht, nicht an dich direkt. Falls du die Marke selbst angemeldet hast, bist das du; bei Anwalts-Anmeldung der Anwalt.",
        "Bearbeitungszeit der Freischaltung: meist 2-10 Werktage nach Code-Eingabe."
      ]
    },
    "tools-aktivieren": {
      "checklist": [
        "A+ Content (erweiterte Produktbeschreibungen mit Bildern) anlegen",
        "Brand Store (eigene Markenseite) aufbauen",
        "Sponsored Brands / Sponsored Display freischalten",
        "Brand Analytics (Such- & Wettbewerbsdaten) nutzen",
        "\"Report a Violation\"-Tool gegen Hijacker/Counterfeits aktivieren",
        "Transparency-Programm erwägen (siehe eigener Guide), nur mit Brand Registry möglich"
      ],
      "description": "Sobald die Marke aktiv ist, schalten sich die wertvollen Brand-Features frei."
    }
  },
  "amazon-transparency": {
    "voraussetzungen": {
      "checklist": [
        "Marke im Amazon Brand Registry freigeschaltet (siehe Guide \"Amazon Marke freischalten\")",
        "Eigene GS1-GTINs/EANs für die Produkte",
        "Produkte mit Verpackung, auf die ein Code gedruckt/geklebt werden kann",
        "Drucker/Dienstleister für die Code-Etiketten"
      ],
      "externalLinks": [
        {
          "label": "Amazon Transparency",
          "url": "https://transparency.amazon.com"
        }
      ],
      "warning": "Transparency-Codes vergibt ausschließlich Amazon. Sie lassen sich NICHT selbst \"generieren\" oder ableiten, gefälschte Codes sind Betrug und führen zu Account-Sperrung."
    },
    "anmelden": {
      "checklist": [
        "Bei transparency.amazon.com mit dem Brand-Registry-Konto einloggen",
        "Marke auswählen / verknüpfen",
        "GTINs der zu schützenden Produkte eintragen",
        "Pro Produkt festlegen, ob Codes vom Hersteller oder dir aufgebracht werden"
      ],
      "externalLinks": [
        {
          "label": "Transparency, Anmeldung",
          "url": "https://transparency.amazon.com"
        }
      ]
    },
    "codes-bestellen-anbringen": {
      "checklist": [
        "Code-Menge je Charge bestellen (entsprechend deiner Produktionsmenge)",
        "Codes als Etiketten drucken (lassen), scharf, ausreichend groß, scanbar",
        "Auf jede Einzeleinheit/Verpackung anbringen, gut sichtbar, nicht über Falz/Kante",
        "Stichprobe: Codes mit der Transparency-App testweise scannen"
      ],
      "extendedNotes": [
        "Bei FBA scannt Amazon die Codes beim Wareneingang/Versand und authentifiziert jede Einheit. Fehlende/unlesbare Codes können zu Wareneingangs-Problemen führen.",
        "Plane die Codes IN den Produktions-/Verpackungsprozess ein, nachträgliches Bekleben tausender Einheiten ist teuer."
      ]
    }
  },
  "weee-registrierung": {
    "einordnung": {
      "checklist": [
        "Hat das Produkt Stromversorgung (Netz, Akku, Batterie, Solar) oder elektronische Komponenten? → meist WEEE-pflichtig",
        "Eine der 6 Gerätekategorien bestimmen (z.B. Kleingeräte, IT, Leuchten)",
        "B2C oder B2B? (B2C erfordert zusätzlich eine insolvenzsichere Garantie)",
        "Bist du \"Hersteller\" im Sinne des ElektroG? (auch Importeur/Eigenmarke = Hersteller)"
      ],
      "externalLinks": [
        {
          "label": "stiftung ear",
          "url": "https://www.stiftung-ear.de"
        }
      ],
      "warning": "\"Ich verkaufe doch nur weiter\" schützt nicht: Wer aus dem Ausland importiert oder unter Eigenmarke verkauft, gilt als Hersteller und ist registrierungspflichtig."
    },
    "registrieren": {
      "checklist": [
        "Konto im ear-Portal anlegen",
        "Marke(n) und jeweilige Geräteart(en) registrieren",
        "Für B2C-Geräte: insolvenzsichere Garantie nachweisen (Bürgschaft/Versicherung, jährlich)",
        "Auf Erteilung der WEEE-Reg.-Nr. (Format DE + Ziffern) warten"
      ],
      "externalLinks": [
        {
          "label": "ear-Portal (Registrierung)",
          "url": "https://www.stiftung-ear.de"
        }
      ],
      "extendedNotes": [
        "Die Garantie für B2C-Geräte ist der größte Kostenblock und muss jährlich erneuert/angepasst werden, Höhe richtet sich nach gemeldeten Mengen.",
        "Bearbeitung der Registrierung dauert oft mehrere Wochen, früh starten, BEVOR du Geräte listest."
      ]
    },
    "marktplatz-pflichten": {
      "checklist": [
        "WEEE-Reg.-Nr. im Amazon Seller Central (Compliance) und in anderen Marktplätzen hinterlegen",
        "Symbol \"durchgestrichene Mülltonne\" auf Geräten/Verpackung anbringen",
        "Mengen regelmäßig an die ear melden (in Verkehr gebrachte Mengen)",
        "Rücknahme-/Entsorgungspflichten beachten",
        "Für ANDERE EU-Länder: separate WEEE-Registrierung + Bevollmächtigter pro Land (DE-Nr. gilt NICHT für FR/IT/ES/…)"
      ],
      "warning": "Eine deutsche WEEE-Nr. deckt nur Deutschland ab. Wer Pan-EU/in andere EU-Länder verkauft, braucht je Land eine eigene WEEE-Registrierung über einen Bevollmächtigten, sonst drohen dort Sperren/Bußgelder."
    }
  },
  "amazon-produkt-anlegen": {
    "gtin": {
      "checklist": [
        "Eigene Marke? → GS1-GTINs von GS1 Germany kaufen (offiziell, von Amazon akzeptiert)",
        "KEINE wiederverkauften/Billig-EANs aus Drittquellen, Amazon prüft den GS1-Eigentümer und sperrt sonst",
        "Alternativ: GTIN-Befreiung im Seller Central beantragen (für markenlose/handgemachte Produkte)",
        "GTINs den jeweiligen Produktvarianten zuordnen"
      ],
      "externalLinks": [
        {
          "label": "GS1 Germany (GTIN/EAN)",
          "url": "https://www.gs1-germany.de"
        },
        {
          "label": "Amazon GTIN-Befreiung beantragen",
          "url": "https://sellercentral.amazon.de/help/hub/reference/external/G201844590"
        }
      ],
      "warning": "Günstige \"EAN-Codes\" von eBay/Drittanbietern führen regelmäßig zu Listing-Sperren, weil der GS1-Eigentümer nicht zu deiner Marke passt. Nur offizielle GS1-GTINs oder GTIN-Befreiung nutzen."
    },
    "match-oder-neu": {
      "checklist": [
        "Im Katalog nach GTIN/Produkt suchen, existiert die ASIN bereits?",
        "Identisches Produkt vorhanden → als Angebot an bestehende ASIN andocken (kein neues Listing)",
        "Wirklich neues Produkt/eigene Marke → neues Listing anlegen",
        "Bei eigener Marke: vorher Brand Registry (sonst kein A+/Schutz), siehe Guide"
      ]
    },
    "keyword-recherche": {
      "checklist": [
        "Hauptkeyword + 5-15 relevante Nebenkeywords sammeln (so wie Käufer suchen, nicht wie Hersteller benennen)",
        "Amazon-Autovervollständigung + 'Verwandte Suchbegriffe' am Listing-Ende auswerten",
        "Top-3-Wettbewerber-Listings analysieren: welche Keywords in Titel/Bullets, welche Bilder, welcher Preis",
        "Suchvolumen/Relevanz grob priorisieren (1 starkes Hauptkeyword > 20 schwache)",
        "Long-Tail-Keywords mitnehmen (geringeres Volumen, höhere Conversion)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Analytics (mit Brand Registry)",
          "url": "https://sellercentral.amazon.de"
        }
      ],
      "extendedNotes": [
        "Kostenlos starten: Amazon-Suchschlitz-Autocomplete + Wettbewerber-Listings reichen für den Anfang. Tools wie Helium 10 / Sellics liefern Suchvolumen, sind aber kein Muss.",
        "Mit Brand Registry: Brand Analytics zeigt dir echte Such-Frequenz-Ränge, Gold wert für Keyword-Priorisierung."
      ]
    },
    "listing-erstellen": {
      "checklist": [
        "Titel: Marke + Produkt + wichtigste Merkmale, keine Werbephrasen/Großbuchstaben-Spam",
        "Hauptbild: Produkt freigestellt auf REINEM WEISS, mind. 1000×1000 px (Zoom-fähig)",
        "Weitere Bilder: Anwendung, Größe/Maße, Lieferumfang, Detailaufnahmen",
        "5 Bullet Points: Nutzen statt nur Features, scanbar",
        "Beschreibung bzw. A+ Content (nur mit Brand Registry)",
        "Backend-Suchbegriffe / Keywords sinnvoll füllen (keine Wiederholungen)",
        "Korrekte Kategorie + Produktattribute (Material, Maße, Zielgruppe)"
      ],
      "warning": "Falsche Kategorie oder fehlende Pflichtattribute = Listing wird unterdrückt (\"suppressed\") und ist nicht auffindbar.",
      "description": "Titel, Bilder und Bullets entscheiden über Sichtbarkeit und Conversion. Amazon hat klare Bild-/Text-Vorgaben."
    },
    "angebot-compliance": {
      "checklist": [
        "Preis + Zustand (neu) festlegen",
        "Fulfillment wählen: FBA (Amazon versendet) oder FBM (du versendest)",
        "GPSR: Verantwortliche Person + Sicherheits-/Warnhinweise hinterlegen (EU-Pflicht)",
        "Bei Elektrogeräten: WEEE-Reg.-Nr. hinterlegen (siehe WEEE-Guide)",
        "Verpackungsrecht (VerpackDG): LUCID-Registriernr. hinterlegen",
        "Veröffentlichen → nach Freischaltung Listing live prüfen (Bilder, Variationen, Buy-Box)"
      ],
      "extendedNotes": [
        "Compliance-Felder (GPSR, WEEE, LUCID) sind seit 2024/2025 zunehmend Pflicht, fehlen sie, blockiert Amazon das Listing oder den Verkauf in der EU."
      ],
      "description": "Preis, Versandart und, wichtig, die regulatorischen Nachweise, bevor du veröffentlichst."
    },
    "launch-conversion": {
      "checklist": [
        "Erste echte Bewertungen über das Amazon \"Vine\"-Programm (mit Brand Registry) generieren",
        "Sponsored Products (PPC) auf das Hauptkeyword schalten, auch zum Ranking-Aufbau, nicht nur für Klicks",
        "Einführungspreis/Coupon für die ersten Verkäufe (Conversion + Verkaufsgeschwindigkeit pushen)",
        "Listing-Qualität prüfen: Hauptbild knackig, A+ vorhanden, Bullets nutzen-orientiert, mobile Ansicht checken",
        "Conversion-Rate & Sessions im Bericht beobachten, schlechte CR meist = Bild/Preis/Bewertungen, nicht Traffic",
        "Nach 2-4 Wochen: Keywords nachschärfen, schlechte PPC-Suchbegriffe als negativ ausschließen"
      ],
      "extendedNotes": [
        "Reihenfolge der Hebel: (1) gute Bilder + Bewertungen → (2) PPC auf Hauptkeyword → (3) Preis-/Coupon-Push. Ohne Bewertungen verpufft PPC.",
        "Vine (Brand Registry) ist der sauberste Weg zu ersten Bewertungen, Anreiz-Reviews/Fake-Reviews sind Account-gefährdend."
      ],
      "description": "Ein neues Listing ohne Bewertungen und Sichtbarkeit verkauft sich kaum. Diese ersten Wochen entscheiden über das Ranking."
    }
  },
  "reseller-freischaltung": {
    "gating-pruefen": {
      "checklist": [
        "Produkt/ASIN anlegen versuchen → Marktplatz zeigt \"Freischaltung beantragen\" / \"Genehmigung erforderlich\"",
        "Pro Marktplatz separat prüfen: Amazon, Kaufland, eBay, OTTO, jeder hat eigene Gates",
        "Notieren, was konkret verlangt wird (Rechnung? Mindestmenge? Autorisierung? Seriennummern?)",
        "Manche Kategorien (z.B. bestimmte Elektronik, Marken-Restriktionen) brauchen zusätzlich Hersteller-Erlaubnis"
      ],
      "warning": "Nicht auf gut Glück listen, ein abgelehnter/auffälliger Antrag erschwert spätere Freischaltungen. Erst Anforderungen sauber sammeln."
    },
    "rechnung": {
      "checklist": [
        "Mindestmenge: meist ≥ 10 Einheiten (manche Marktplätze/Marken verlangen 50 oder 100)",
        "Rechnungsdatum innerhalb der letzten 180 Tage (manche Marktplätze: 90 Tage)",
        "DEINE exakten Firmendaten auf der Rechnung = identisch zum Verkäuferkonto (Name, Adresse, ggf. USt-IdNr.)",
        "Vollständige Lieferantendaten: echter Distributor/Großhändler/Hersteller mit Name, Adresse, Kontakt",
        "Produktnamen auf der Rechnung passen zur Marke/zum Listing",
        "Original-PDF, KEINE Screenshots, keine nachträglich bearbeiteten Felder",
        "Einzelhandels-Rechnungen (MediaMarkt/Saturn) und sogar Amazon-eigene Rechnungen werden grundsätzlich auch akzeptiert, am stärksten sind aber echte Distributor-/Großhandelsrechnungen",
        "Wichtig ist nicht die Quelle, sondern: korrekte Menge, Datum im Zeitfenster und EXAKT passende Firmendaten"
      ],
      "fields": [
        {
          "name": "brand",
          "label": "Marke, die freigeschaltet werden soll"
        },
        {
          "name": "units",
          "label": "Gekaufte Einheiten (Rechnung)",
          "type": "number"
        }
      ],
      "warning": "Wird eine Rechnung als editiert/unstimmig erkannt, führt das in der Regel NICHT zur dauerhaften Konto-Sperre, der Antrag bleibt einfach gesperrt/abgelehnt, bis du eine korrekte, unveränderte Rechnung hochlädst. Lad also einfach das saubere Original hoch.",
      "extendedNotes": [
        "Wenn deine Firmendaten nicht 1:1 zur Rechnung passen (z.B. anderer Name, alte Adresse), erst Verkäuferkonto/Rechnung angleichen.",
        "Tipp: Beim Distributor direkt um eine \"Amazon-/Marktplatz-taugliche\" Rechnung bitten (vollständige Adressen, Marke klar benannt)."
      ]
    },
    "echtheit-seriennummern": {
      "checklist": [
        "Produkt hat Transparency-Codes? → Codes bereitstellen (siehe Transparency-Guide)",
        "Kein Transparency? → Seriennummern erfassen und ggf. FOTOS der Seriennummer am Gerät/auf der Verpackung hochladen",
        "Foto-Anforderungen: scharf, Seriennummer + Produkt klar erkennbar, ggf. mehrere Einheiten",
        "Manche Marken verlangen ein Autorisierungsschreiben (Letter of Authorization) des Herstellers",
        "Alles als saubere PDFs/Bilder sammeln, klar benannt"
      ],
      "extendedNotes": [
        "Noch nicht alle Produkte sind im Transparency-Programm, deshalb akzeptieren Marktplätze hilfsweise Seriennummern + Fotos als Echtheitsnachweis."
      ]
    },
    "antrag-stellen": {
      "checklist": [
        "Amazon: über \"Verkaufsantrag stellen\"/\"Freischaltung beantragen\" beim Listing, Rechnung + ggf. Seriennummern hochladen",
        "Kaufland / OTTO / eBay: jeweiligen Marken-/Kategorie-Freischaltungsantrag im Seller-Bereich",
        "Bei Ablehnung: konkreten Ablehnungsgrund lesen und gezielt nachbessern (oft: Datenabweichung oder Mindestmenge)",
        "Höflich, aber bestimmt nachfassen, Bearbeitung dauert oft mehrere Tage"
      ],
      "externalLinks": [
        {
          "label": "Amazon, Verkaufsbeschränkungen/Freischaltung",
          "url": "https://sellercentral.amazon.de/help/hub/reference/external/G201817360"
        }
      ],
      "warning": "Jeder Marktplatz prüft separat, eine Amazon-Freischaltung gilt NICHT für Kaufland/eBay. Pro Plattform denselben Nachweis-Stack einreichen.",
      "description": "Mit Rechnung + Echtheitsnachweisen den Freischaltungsantrag stellen, je Marktplatz im jeweiligen Flow."
    }
  },
  "dac7": {
    "verstehen": {
      "checklist": [
        "Betroffen: alle, die über Plattformen Waren/Dienstleistungen verkaufen (gewerblich und teils privat)",
        "DAC7 schafft KEINE neue Steuer, es ist Transparenz: die Plattform meldet, das Finanzamt gleicht mit deiner Erklärung ab",
        "Die Plattform sammelt + verifiziert deine Daten und meldet jährlich",
        "Falsche/fehlende Angaben → Plattform friert Auszahlungen/Konto ein"
      ]
    },
    "schwellen": {
      "checklist": [
        "De-minimis (Warenverkäufer): weniger als 30 Verkäufe UND unter 2.000 € Erlös pro Plattform/Jahr → keine DAC7-Meldung",
        "Beide Bedingungen müssen erfüllt sein, ab 30 Verkäufen ODER 2.000 € wird gemeldet",
        "Schwelle gilt PRO Plattform, auf mehreren Marktplätzen jeweils einzeln prüfen",
        "Wichtig: Die Steuerpflicht selbst hängt NICHT an dieser Schwelle, wer gewerblich handelt, muss ohnehin versteuern"
      ],
      "warning": "Verlass dich nicht auf die Bagatellgrenze, um Einkünfte \"unter dem Radar\" zu halten, Gewerblichkeit und Steuerpflicht bestehen unabhängig von DAC7. DAC7 macht es nur transparent."
    },
    "daten-liefern": {
      "checklist": [
        "Steuerliche Identifikationsnummer (Steuer-ID) bzw. USt-IdNr. bereithalten",
        "Vollständige Firmendaten: Name, Anschrift, Rechtsform, ggf. Handelsregisternummer",
        "Bei Aufforderung der Plattform (Amazon/eBay/Kaufland …) die DAC7-Datenfelder korrekt und zeitnah ausfüllen",
        "Daten müssen mit deiner Steuererklärung/Buchhaltung konsistent sein",
        "Frist der Plattform einhalten, sonst Auszahlungs-/Konto-Stopp"
      ],
      "extendedNotes": [
        "Die gemeldeten Erlöse fließen ans Finanzamt, stelle sicher, dass deine USt-Voranmeldung/EÜR/Bilanz dazu passt, sonst gibt es Rückfragen.",
        "Wenn eine Auszahlung wegen fehlender DAC7-Daten hängt: Daten vollständig nachreichen, dann gibt die Plattform i.d.R. wieder frei."
      ]
    }
  },
  "amazon-verkaeuferkonto-setup": {
    "konto-registrieren": {
      "checklist": [
        "Professionellen Verkaufstarif wählen (39 €/Mon), Basis (0,99 €/Verkauf) nur für Mini-Mengen",
        "Firmendaten exakt wie in Gewerbeanmeldung/Handelsregister eingeben",
        "Identitätsnachweis (Ausweis/Reisepass) + Kontoauszug/Kreditkarte für Adressverifizierung bereithalten",
        "Geschäftsadresse, auf die Amazon eine Postkarte mit Code schickt (Adressverifizierung)",
        "Ansprechpartner/wirtschaftlich Berechtigte angeben (bei GmbH/UG)",
        "Video-Verifizierung kann verlangt werden, Original-Dokumente bereithalten"
      ],
      "externalLinks": [
        {
          "label": "Amazon Seller Central Registrierung",
          "url": "https://sellercentral.amazon.de/"
        }
      ],
      "warning": "Daten müssen 1:1 zu deinen offiziellen Unterlagen passen (Name, Adresse, Rechtsform). Abweichungen blockieren die Verifizierung und kosten Wochen."
    },
    "steuer-ust": {
      "checklist": [
        "Deutsche USt-IdNr im Steuerbereich hinterlegen",
        "Steuereinstellungen: Standard-Steuersätze/Produktsteuercodes korrekt setzen",
        "Bei Pan-EU/Lagerung im Ausland: USt-Registrierung in jedem Lagerland nötig (FR/IT/ES/PL/CZ …)",
        "OSS (One-Stop-Shop) für Fernverkäufe an EU-Privatkunden über 10.000 € prüfen/anmelden",
        "Kleinunternehmer? Dann KEINE USt ausweisen, Einstellungen entsprechend (Vorsicht bei B2B/Reverse-Charge)",
        "Steuerberater mit Amazon-Erfahrung einbinden, DATEV-Export/amazon-Reports abstimmen"
      ],
      "warning": "Wer FBA-Pan-EU aktiviert, lagert automatisch in mehreren Ländern → dort sofort USt-pflichtig. Erst Registrierungen klären, DANN Pan-EU einschalten, sonst drohen Nachzahlungen.",
      "extendedNotes": [
        "OSS ersetzt NICHT die lokale Registrierung im Lagerland, OSS ist nur für grenzüberschreitende B2C-Verkäufe, nicht für lokale Lagerung."
      ]
    },
    "auto-rechnung": {
      "checklist": [
        "Berechnungsservice für die Umsatzsteuer (VCS) aktivieren → Amazon erstellt USt-Rechnungen automatisch",
        "Rechnungsdaten/Absenderangaben (Firmierung, USt-IdNr, Adresse) korrekt hinterlegen",
        "Alternativ/zusätzlich: externe Tools (z.B. über SP-API) für Rechnungen + DATEV-Export anbinden",
        "Für Amazon Business: Rechnungsstellung ist faktisch Pflicht (sonst Buy-Box-/Nachteil)"
      ],
      "extendedNotes": [
        "Mit aktivem VCS zeigt Amazon Preise B2B oft netto an und stellt automatisch korrekte Rechnungen, spart enorm Buchhaltungsaufwand."
      ]
    },
    "bankdaten-sicherheit": {
      "checklist": [
        "Bankkonto (EU-IBAN) als Einzahlungsmethode hinterlegen + verifizieren",
        "Gültige Kreditkarte für Gebühren hinterlegen",
        "2-Faktor-Authentifizierung (2FA) verpflichtend aktivieren",
        "Über Benutzerberechtigungen einen ZWEITEN Nutzer mit Admin-Rechten anlegen (z.B. Partner/Backup), Sicherheit gegen Aussperrung",
        "Wiederherstellungs-Telefonnummer/E-Mail aktuell halten"
      ],
      "warning": "Ein zweites eigenständiges VERKÄUFERKONTO ohne Amazon-Genehmigung ist Policy-Verstoß und führt zur Sperre BEIDER Konten. Für Redundanz stattdessen einen zweiten Admin-Nutzer im selben Konto anlegen.",
      "description": "Auszahlungskonto hinterlegen und das Konto gegen Verlust oder Fremdzugriff absichern. Wichtig: kein zweites VERKÄUFER-Konto (verboten), sondern einen zweiten Admin-NUTZER."
    },
    "versand": {
      "checklist": [
        "Versandvorlagen anlegen: Regionen (national/EU), Versandkosten, Lieferzeit",
        "Realistische Bearbeitungszeit (Handling Time) setzen, zu kurz = Defektrate, zu lang = schlechteres Ranking",
        "Kostenlosen Standardversand erwägen (Conversion-Hebel)",
        "Versanddienstleister + Tracking-Pflicht beachten (Sendungsverfolgung hochladen)",
        "Bei FBA: Versand macht Amazon, dann hier nur die FBM-Artikel konfigurieren"
      ],
      "description": "Für selbst versandte Artikel (FBM) bestimmen Versandvorlagen Lieferzeit, Regionen und Kosten, und beeinflussen direkt Buy-Box & Conversion."
    },
    "retouren-remission": {
      "checklist": [
        "Rücksendeeinstellungen: automatische Rücksendegenehmigung an/aus, Rücksendeadresse",
        "FBA-Rücksendungen: Regeln für (un)verkäufliche Retouren festlegen",
        "Automatische Remission (Rücksendung an dich) ODER Entsorgung für unverkäuflichen Bestand einstellen",
        "Langzeitlager-Gebühren vermeiden: automatische Entsorgung/Rücksendung für Altbestand aktivieren",
        "Erstattungs-/Reklamationsprozess kennen (für Differenzen → Fall erstellen, siehe letzter Schritt)"
      ],
      "extendedNotes": [
        "Automatische Entsorgung/Remission spart teure Langzeitlagergebühren, aber prüfe die Schwellen, damit nicht versehentlich guter Bestand entsorgt wird."
      ],
      "description": "Rücksendungen, und bei FBA: was mit unverkäuflichem/Langzeit-Lagerbestand passiert (zurücksenden oder entsorgen)."
    },
    "rechtstexte": {
      "checklist": [
        "Impressum in den \"Geschäftsinformationen\"/\"Über den Verkäufer\" vollständig hinterlegen",
        "AGB, Datenschutzerklärung, Widerrufsbelehrung + Widerrufsformular einpflegen",
        "Rechtstexte sauber aufgesetzt erstellen (siehe Rechtstext-Tools / Anwalt), nicht einfach kopieren",
        "Verkäufername/Firmierung konsistent zum Impressum"
      ],
      "warning": "Unvollständiges Impressum oder fehlende Widerrufsbelehrung = klassischer Abmahn-Trigger durch Wettbewerber. Vor dem ersten Verkauf erledigen.",
      "description": "Pflicht: Impressum, AGB, Datenschutz, Widerrufsbelehrung im Verkäuferprofil. Fehlende Rechtstexte sind ein häufiger Abmahn-Grund."
    },
    "laender-urlaubsmodus": {
      "checklist": [
        "Nur in DE verkaufen? → andere Länder-Marktplätze (FR/IT/ES/NL/PL …) deaktiviert lassen / Listings nicht ausspielen",
        "Internationale Listings (Build International Listings) nur bewusst aktivieren, sonst landest du ungewollt in allen EU-Marktplätzen (+ USt-Pflichten)",
        "Urlaubsmodus: Konto-Status pro Marktplatz auf \"inaktiv\" setzen, wenn du nicht versenden kannst (FBM), pausiert die Angebote sauber",
        "Bearbeitungszeit hochsetzen statt komplett zu schließen, wenn nur kurze Abwesenheit",
        "FBA-Artikel laufen im Urlaub weiter (Amazon versendet), nur FBM muss pausiert werden"
      ],
      "warning": "\"Build International Listings\" aktiviert oft automatisch alle EU-Marktplätze → dort sofort USt-/Compliance-Pflichten. Wenn du nur DE willst, lass es AUS.",
      "description": "Festlegen, in welchen Ländern du verkaufst, und wie du das Konto pausierst, ohne Kennzahlen zu ruinieren."
    },
    "erste-schritte": {
      "checklist": [
        "Erstes Produkt anlegen → Schritt-für-Schritt im Guide \"Eigenes Produkt anlegen (Amazon)\"",
        "Bei gesperrten Marken/Kategorien → Guide \"Marke/Kategorie zum Reselling freischalten\"",
        "Fall/Case erstellen: Seller Central → Hilfe → \"Support kontaktieren\" → passendes Thema → Case-Log verfolgen",
        "Für Erstattungen/Differenzen: konkreten Sachverhalt + IDs (Shipment-/FNSKU) angeben, Nachweise anhängen",
        "Case-Nummern dokumentieren und nachfassen, bis gelöst"
      ],
      "extendedNotes": [
        "Amazon hat KEINE API zum automatischen Fall-Erstellen, Cases werden immer manuell im Seller Central eröffnet. Du kannst den Inhalt aber vorbereiten und per Klick einreichen."
      ],
      "description": "Konto steht, jetzt das erste Listing und der Support-Weg für Probleme."
    }
  },
  "kaufland-produkt-anlegen": {
    "onboarding": {
      "checklist": [
        "Im Kaufland Seller-Portal registrieren (Firmendaten, USt-IdNr, Ansprechpartner)",
        "Gewerbe-/Handelsregisternachweis + Identität hinterlegen",
        "Bankdaten für Auszahlung + 2FA einrichten",
        "Marktplätze wählen: DE und optional CZ/SK/PL/AT (Kaufland-Expansion)",
        "Auf Freischaltung warten (Prüfung durch Kaufland)"
      ],
      "externalLinks": [
        {
          "label": "Kaufland Seller-Portal",
          "url": "https://sellerportal.kaufland.de"
        }
      ]
    },
    "produkt": {
      "checklist": [
        "EAN/GTIN prüfen: Produkt schon im Katalog? → nur Angebot anlegen",
        "Neu: Produktdaten anlegen (Titel, Kategorie, Attribute, Bilder, EAN)",
        "Bilder nach Kaufland-Vorgaben (freigestellt, ausreichend Auflösung)",
        "Upload-Weg wählen: Inventory Manager (CSV), Web-Oberfläche oder API/Connector",
        "Pflicht-Attribute der Kategorie vollständig füllen (sonst keine Veröffentlichung)"
      ],
      "warning": "Falsche/abweichende EAN führt zu Fehlmatch mit einem fremden Produkt, immer die korrekte GS1-EAN deines Produkts verwenden."
    },
    "angebot-versand": {
      "checklist": [
        "Preis + Bestand setzen",
        "Versandgruppen/Lieferzeiten definieren",
        "Fulfillment wählen: Selbstversand (FBM) oder Kaufland Fulfillment",
        "Sendungsverfolgung/Tracking pflegen (Service-Kennzahlen)"
      ]
    },
    "compliance": {
      "checklist": [
        "LUCID-Registriernummer (Verpackungsregister) hinterlegen",
        "Bei Elektrogeräten: WEEE-Reg.-Nr. hinterlegen (siehe WEEE-Guide)",
        "USt-IdNr + ggf. OSS für grenzüberschreitende Verkäufe",
        "GPSR: verantwortliche Person + Sicherheitshinweise",
        "Gated Kategorien ggf. freischalten lassen"
      ],
      "description": "Kaufland prüft Verpackungs- und Elektro-Registrierung, ohne Nachweise wird gesperrt."
    }
  },
  "otto-produkt-anlegen": {
    "voraussetzungen": {
      "checklist": [
        "Deutsche Rechtsform (Firma) + deutsche USt-IdNr",
        "Versand aus einem deutschen Lager",
        "Deutschsprachiger Kundenservice",
        "Du trittst gegenüber dem Endkunden als Verkäufer auf",
        "Auf otto.market registrieren (Firmendaten + Sortiment angeben)",
        "Bei erfüllten Voraussetzungen: Einladung zum OTTO Partner Connect Portal"
      ],
      "externalLinks": [
        {
          "label": "OTTO Market, Verkäufer werden",
          "url": "https://www.otto.market"
        }
      ],
      "warning": "Ohne deutsches Lager + deutschen Kundenservice + deutsche USt-IdNr lehnt OTTO i.d.R. ab. Das ist strenger als bei den meisten anderen Marktplätzen."
    },
    "anbindung": {
      "checklist": [
        "Zugang zum OTTO Partner Connect Portal aktivieren + 2-Faktor-Authentifizierung",
        "Vertragliche Details mit dem zugewiesenen Ansprechpartner klären",
        "Technische Anbindung wählen: Partner-Connect-API direkt ODER über ERP/Connector (z.B. Xentral, plentymarkets, Tradebyte, Channel-Tools)",
        "Test-Produkte/Test-Bestellungen durchspielen, bevor du live gehst"
      ],
      "externalLinks": [
        {
          "label": "OTTO Partner Connect",
          "url": "https://www.otto.market"
        }
      ],
      "extendedNotes": [
        "Kleinere Händler binden sich oft über einen Connector/Middleware an, größere direkt per Partner-Connect-API. Plane Zeit fürs technische Setup ein."
      ]
    },
    "produkt": {
      "checklist": [
        "Korrekte OTTO-Kategorie + alle Pflicht-Attribute der Kategorie befüllen",
        "EAN/GTIN je Variante, sauberer Titel + ausführliche Beschreibung",
        "Bilder nach OTTO-Bildrichtlinien (Freisteller, Auflösung, Anzahl)",
        "Varianten (Größe/Farbe) korrekt strukturieren",
        "Datenqualität prüfen, OTTO weist fehlerhafte/unvollständige Produkte zurück"
      ]
    },
    "service-compliance": {
      "checklist": [
        "Service-Level einhalten: schnelle Lieferzeiten, saubere Retourenabwicklung, Erreichbarkeit",
        "LUCID (Verpackungsregister) + bei Elektro WEEE hinterlegen",
        "GPSR: verantwortliche Person + Sicherheits-/Warnhinweise",
        "USt-IdNr / OSS korrekt",
        "Kennzahlen (Stornoquote, Lieferpünktlichkeit) im Blick behalten, OTTO sanktioniert schwache Performance"
      ],
      "warning": "OTTO ist service-getrieben: schlechte Liefer-/Stornoquoten führen schnell zu Sichtbarkeitsverlust oder Sperrung. Erst mit sauberer Logistik starten.",
      "description": "OTTO erwartet hohe Service-Standards und prüft die übliche EU-Compliance."
    }
  },
  "erste-webseite-seo": {
    "webseite-bauen": {
      "checklist": [
        "Ziel klären: Landingpage / Web-App (Lovable) · Onlineshop (Shopify) · Content/Blog (WordPress)",
        "Domain registrieren (Registrar mit fairem Verlängerungspreis, Achtung Auto-Renewal-Aufschlag)",
        "HTTPS/SSL aktivieren (Pflicht für SEO & Vertrauen)",
        "Backend/Datenbank bei Bedarf: Supabase (PostgreSQL/SQL, Login/Auth, Storage, API)",
        "Entwicklung/Anpassungen mit Claude Code (KI-Coding im Terminal), Features bauen, debuggen, deployen",
        "Saubere, sprechende URL-Struktur (keine ?id=123-Wüsten)"
      ],
      "externalLinks": [
        {
          "label": "Lovable (Web-App/Landingpage bauen)",
          "url": "https://lovable.dev"
        },
        {
          "label": "Supabase (DB/Auth/SQL Backend)",
          "url": "https://supabase.com"
        },
        {
          "label": "Claude Code (KI-Coding-Assistent)",
          "url": "https://www.anthropic.com/claude-code"
        },
        {
          "label": "Shopify (Onlineshop)",
          "url": "https://www.shopify.de"
        }
      ],
      "extendedNotes": [
        "Schnellster Weg für Nicht-Coder: Lovable für die Seite + Supabase als Backend, Feinschliff/Custom-Logik per Claude Code. Für reinen Verkauf von Waren ist Shopify oft schneller am Ziel."
      ]
    },
    "technische-basis": {
      "checklist": [
        "Mobile-first: Seite muss auf dem Handy einwandfrei laufen",
        "Ladezeit/Core Web Vitals optimieren (Bilder komprimieren, wenig Render-Blocking)",
        "HTTPS überall, keine Mixed-Content-Warnungen",
        "Eine klare Seiten-Hierarchie + interne Verlinkung",
        "Aussagekräftige, kurze URLs",
        "404-Seite + saubere Weiterleitungen (301) bei URL-Änderungen"
      ],
      "externalLinks": [
        {
          "label": "PageSpeed Insights / Core Web Vitals",
          "url": "https://pagespeed.web.dev"
        }
      ]
    },
    "onpage-seo": {
      "checklist": [
        "Pro Seite ein Haupt-Keyword/Thema (nicht alles auf eine Seite)",
        "Title-Tag (ca. 50-60 Zeichen) mit Keyword vorne",
        "Meta-Description (ca. 150-160 Zeichen), verkauft den Klick (kein Ranking-Faktor, aber CTR)",
        "Genau EINE H1, sinnvolle H2/H3-Struktur",
        "Hochwertiger Content, der die Suchintention WIRKLICH beantwortet (Länge folgt dem Bedarf)",
        "Bild-Alt-Texte + sprechende Dateinamen",
        "Interne Verlinkung zu thematisch passenden Unterseiten",
        "Strukturierte Daten (Schema.org) für Produkte/FAQ/Artikel"
      ],
      "extendedNotes": [
        "Keyword-Recherche vorab: an welchen Begriffen suchen deine Kunden? Title/H1/Content darum bauen, nicht um interne Produktnamen."
      ]
    },
    "search-console-sitemap": {
      "checklist": [
        "Google Search Console: Property anlegen (Domain-Property = ganze Domain, am stärksten)",
        "Inhaberschaft verifizieren (DNS-TXT-Eintrag, HTML-Datei oder Meta-Tag)",
        "Sitemap.xml erzeugen (CMS/Plugin oder generieren lassen), listet alle wichtigen URLs",
        "Sitemap in der Search Console einreichen (Bereich \"Sitemaps\")",
        "robots.txt anlegen: Crawling erlauben + Sitemap-URL darin referenzieren",
        "Optional: Bing Webmaster Tools (kostenlos, schnelle Extra-Sichtbarkeit)"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "Bing Webmaster Tools",
          "url": "https://www.bing.com/webmasters"
        }
      ],
      "warning": "Stell sicher, dass die robots.txt das Crawling NICHT versehentlich blockiert (häufiger Fehler: \"Disallow: /\" aus der Testphase bleibt drin), sonst wird gar nichts indexiert.",
      "description": "Das Pflicht-Setup, damit Google deine Seite überhaupt sauber crawlt und du siehst, wofür du rankst."
    },
    "indexierung-monitoring": {
      "checklist": [
        "Seiten für die wichtigsten Kaufabsichten bauen: konkrete Kosten, Vergleiche, Produkte oder Leistungen am Standort",
        "In Google suchen (site:deinedomain.de) und in der Search Console unter URL-Prüfung testen, ob die Seite indexiert und als Snippet angezeigt werden darf",
        "In der robots.txt prüfen, dass Googlebot, Bingbot und OAI-SearchBot (ChatGPT-Suche) Zugriff auf alle öffentlichen Seiten haben",
        "In Bing Webmaster Tools anmelden (zeigt über Bing AI Performance, welche Seiten in KI-Antworten von Copilot und ChatGPT zitiert werden)",
        "Konkrete Preise, eigene Vergleiche und dokumentierte Beispiele immer mit Stand-Datum und Quelle auf der Seite veröffentlichen"
      ],
      "externalLinks": [
        { "label": "Google Search Console", "url": "https://search.google.com/search-console" },
        { "label": "Bing Webmaster Tools", "url": "https://www.bing.com/webmasters" },
        { "label": "OpenAI Crawler (OAI-SearchBot)", "url": "https://platform.openai.com/docs/bots" }
      ],
      "description": "Eingereicht heißt noch nicht indexiert oder von KI-Antwortmaschinen zitiert. Hier prüfst du Google Search Console, OAI-SearchBot und Bing Webmaster Tools."
    },
    "lokal-analytics-tools": {
      "checklist": [
        "Bei einem Online-Shop: Produkte mit Preis und Verfügbarkeit im Google Merchant Center pflegen",
        "Bei einem lokalen Geschäft: Google Unternehmensprofil (Google Maps) vollständig anlegen und pflegen",
        "Web-Analytics einrichten: datenschutzfreundlich (Plausible/Matomo) oder Google Analytics 4",
        "Conversion- und Event-Tracking einrichten (Käufe, Anfragen, Quiz-Abschlüsse, Newsletter)",
        "Zahlungsanbieter integrieren: Mollie (EU-Zahlarten) oder Stripe (global)"
      ],
      "externalLinks": [
        {
          "label": "Google Merchant Center",
          "url": "https://merchants.google.com/"
        },
        {
          "label": "Google Unternehmensprofil",
          "url": "https://www.google.com/business/"
        },
        {
          "label": "Plausible (Privacy-Analytics)",
          "url": "https://plausible.io"
        },
        {
          "label": "Stripe (Zahlungsanbieter)",
          "url": "https://stripe.com/de"
        }
      ],
      "extendedNotes": [
        "Für Google und KI-Antworten (ChatGPT, Google-KI, Copilot) zählen belegbare Fakten: konkrete Brutto-Preise, echte Vergleiche und ein sichtbares Stand-Datum."
      ],
      "description": "Shop-Sichtbarkeit im Merchant Center, lokales Unternehmensprofil, Messung und Zahlungs-Setup."
    }
  },
  "us-accounts-deutscher": {
    "fundament": {
      "checklist": [
        "Ziel festlegen: Amazon.com verkaufen / US-Amex / TikTok Shop US / Target, jedes hat andere Mindest-Bausteine.",
        "Amazon.com Seller: geht MIT deutscher Firma (US-Entity optional) → Baustein EIN nur bei US-Bank nötig, sonst W-8BEN-E + Payoneer/Wise reicht.",
        "US-Amex (Global Card Relationship): braucht bestehende Amex-Karte + echte US-Adresse + US-Phone. KEINE LLC nötig, aber US-Adresse ist Pflicht.",
        "TikTok Shop US: braucht US-Entity (am besten C-Corp) + US-Bank + US-Person als Representative mit US-Wohnadresse & SSN/ITIN. Härtestes Ziel.",
        "Target Plus (Seller): invite-only + US-Entity + Ware physisch in den USA (3PL). Für frische DE-Gründer realistisch (noch) nicht.",
        "Ehrlichkeits-Check: Führst du die US-LLC faktisch von deinem Schreibtisch in DE aus? → i.d.R. deutsche Betriebsstätte = in DE steuerpflichtig (siehe Schritt Steuer-Setup)."
      ],
      "extendedNotes": [
        "Reihenfolge-Empfehlung: erst die Bausteine (Entity → EIN → US-Adresse → US-Phone → US-Bank → ggf. ITIN), dann Amazon (einfachster Payoff), dann Amex, dann TikTok (nur mit US-Partner), Target Plus zuletzt.",
        "Die vier Ziele im Machbarkeits-Ranking: Amazon.com = machbar (niedrig-mittel) · US-Amex = machbar bedingt (mittel) · TikTok Shop US = schwer (hoch) · Target Plus = praktisch nein (sehr hoch)."
      ]
    },
    "us-entity": {
      "fields": [
        { "name": "goal", "label": "Primär-Ziel (Amazon/Amex/TikTok/Target)" },
        { "name": "entity", "label": "Gewählte Entity (SMLLC / C-Corp / keine)" }
      ],
      "externalLinks": [
        { "label": "Guide: US-LLC gründen (Wyoming/Delaware/New Mexico)", "url": "/guides/us-llc" },
        { "label": "Tool: US-LLC Setup-Wizard", "url": "/cockpit/us-llc-wizard" }
      ],
      "extendedNotes": [
        "Single-Member-LLC (SMLLC): IRS behandelt sie als „disregarded entity” → 0 % US-Bundessteuer, solange nicht ETBUS. ABER: du gibst gegenüber Plattformen W-8BEN-E ab, NICHT W-9. Für Amazon & Amex perfekt.",
        "C-Corporation: eigene Steuerperson (21 % Corporate Tax + ggf. Quellensteuer auf Ausschüttung = Doppelbesteuerung). Der Grund, sie trotzdem zu nehmen: TikTok Shop verlangt ein W-9, das kann eine foreign-owned SMLLC nicht wahrheitsgemäß abgeben, eine US-C-Corp schon.",
        "Bundesstaat: Wyoming = anonym, günstig, Default für Solos. New Mexico = am billigsten, kein Annual Report. Delaware = nur bei geplanten Investoren/VCs (300 $/Jahr Franchise Tax).",
        "Merke: Für den reinen Amazon.com-Start brauchst du oft GAR KEINE US-Entity, die deutsche GmbH/Einzelunternehmen + W-8BEN-E + Payoneer genügt. Entity lohnt für US-Banking, US-Cards und TikTok."
      ],
      "description": "SMLLC vs. C-Corp ist die Weichenstellung: Die SMLLC ist steuerlich schlank (0 % / W-8), scheitert aber an TikToks W-9-Pflicht. Die C-Corp löst das W-9-Problem, kostet aber Doppelbesteuerung. Wähle nach Primär-Ziel: Amazon/Amex → SMLLC (oder gar keine US-Entity). TikTok Shop → C-Corp. Details & Filing im separaten Guide „US-LLC gründen”."
    },
    "ein-ohne-ssn": {
      "fields": [
        { "name": "fax_date", "label": "SS-4 gefaxt am", "type": "date" },
        { "name": "ein", "label": "Erhaltene EIN" }
      ],
      "externalLinks": [
        { "label": "IRS, Form SS-4 (PDF)", "url": "https://www.irs.gov/pub/irs-pdf/fss4.pdf" },
        { "label": "IRS, SS-4 Instructions", "url": "https://www.irs.gov/instructions/iss4" },
        { "label": "IRS, EIN für International Applicants (Telefon-Option)", "url": "https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online" },
        { "label": "LLC University, EIN ohne SSN (Anleitung)", "url": "https://www.llcuniversity.com/irs/apply-for-ein-without-ssn/" }
      ],
      "warning": "Line 7b NICHT leer lassen, dort MUSS „Foreign” stehen, wenn du keine SSN/ITIN hast. Leere 7b = automatische Ablehnung. Und: vor Tag 62 NICHT erneut faxen, sonst doppelte EIN-Vergabe / Verzögerung.",
      "extendedNotes": [
        "Fax-Nummern: +1-855-641-6935 (US/domestic) · +1-304-707-9471 (international). Online-Fax-Dienste (z.B. FaxZero, HelloFax) funktionieren.",
        "Kernfelder: Line 7a = dein Name, 7b = „Foreign”. Line 8a = Yes (LLC), 8b = Anzahl Members. Line 9a = „Other → Foreign-owned U.S. disregarded entity” (SMLLC) bzw. „Corporation” bei C-Corp. Line 10 = „Started new business”. Line 18 = No.",
        "Dauer: Fax-Rückantwort mit EIN typisch ~4 Werktage. Wer schneller will, nimmt einen CPA-/Third-Party-Designee (Line 18-Bereich), dann telefonisch am selben/nächsten Tag, 150-300 $.",
        "EIN ≠ ITIN: Das EIN gehört der Firma und reicht für US-Bank, Amazon-Tax-Interview und TikTok. Eine persönliche ITIN brauchst du erst für Consumer-Kreditkarten / Credit-Bureau-Reporting (eigener Schritt)."
      ]
    },
    "us-adresse-telefon": {
      "fields": [
        { "name": "address", "label": "Gewählte US-Adresse (Anbieter + Adresse)", "type": "textarea" },
        { "name": "phone", "label": "US-Telefonnummer" }
      ],
      "externalLinks": [
        { "label": "iPostal1 (Virtual Mailbox, echte Straßenadresse)", "url": "https://ipostal1.com" },
        { "label": "Anytime Mailbox (oft Non-CMRA-Adressen)", "url": "https://www.anytimemailbox.com" },
        { "label": "US Global Mail", "url": "https://www.usglobalmail.com" },
        { "label": "OpenPhone / Quo (US-Nummer von überall)", "url": "https://www.openphone.com" },
        { "label": "Google Voice", "url": "https://voice.google.com" }
      ],
      "warning": "CMRA-geflaggte Mailbox-Adressen (Commercial Mail Receiving Agency) werden von Banken UND Plattformen zunehmend abgelehnt, Mercury nimmt seit 2025 keine reinen Registered-Agent-Adressen mehr, Amex lehnt PO-Boxen/geflaggte Forwarder ab, TikTok akzeptiert eine Virtual-Mailbox NICHT als „US residential address” der Person. Wähle nach Möglichkeit eine Non-CMRA-Adresse (Anytime Mailbox hat viele) und nutze über ALLE Konten hinweg exakt dieselbe Adresse.",
      "extendedNotes": [
        "iPostal1 = echte Straßenadresse mit Boxnummer, aber alle Standorte sind USPS-CMRA. Anytime Mailbox = teils Non-CMRA-Adressen (oft in Wohngebieten), was für Bank-KYC unauffälliger ist.",
        "US-Phone: OpenPhone/Quo gibt dir in Minuten eine US-Nummer (~15 $/User/Mon), funktioniert als VoIP. Google Voice (personal) ist praktisch nur mit bereits bestehender US-Nummer neu zu bekommen, von DE aus schwierig.",
        "Achtung VoIP: Manche Bank-/Plattform-Verifizierungen lehnen VoIP-Nummern ab. Für „non-VoIP”-Anforderungen hilft eine US-Carrier-eSIM (z.B. US Mobile / Tello eSIM).",
        "Konsistenz ist verifikationskritisch: DIESELBE US-Adresse auf LLC-Articles, SS-4/EIN, Bank, Amazon und Amex verwenden. Abweichungen triggern Nachforderungen (Utility Bill) und Delays."
      ],
      "description": "Fast jedes US-Ziel verlangt eine US-Adresse und -Telefonnummer. Die Kunst ist, eine Adresse zu wählen, die als „echt” durchgeht (möglichst Non-CMRA) und sie überall identisch zu verwenden. Der häufigste Fehler ist eine reine Mailbox-/Registered-Agent-Adresse, die von Banken und Plattformen als kommerziell erkannt und abgelehnt wird."
    },
    "us-banking": {
      "fields": [
        { "name": "bank", "label": "Gewählter Anbieter" },
        { "name": "account_no", "label": "Kontonummer / Routing (Notiz)" }
      ],
      "externalLinks": [
        { "label": "Payoneer (niedrigste Hürde, gut als Amazon-Auszahlung)", "url": "https://www.payoneer.com" },
        { "label": "Wise Business (Multi-Currency, Registered-Agent-Adresse ok)", "url": "https://wise.com/business" },
        { "label": "Mercury (echtes US-Business-Banking)", "url": "https://mercury.com" },
        { "label": "Relay (verlangt SSN/ITIN)", "url": "https://relayfi.com" }
      ],
      "warning": "Bankdaten in den ersten ~90 Tagen nach Amazon-Registrierung NICHT ändern, das triggert eine Zusatz-Verifizierung. Kläre also die Bank VOR dem Amazon-Onboarding.",
      "extendedNotes": [
        "Payoneer: keine Entity zwingend, niedrigste Hürde, ideal als Auszahlungskonto für Amazon.com von DE aus. Nicht für ausgehende Zahlungen wie ein echtes Bankkonto gedacht.",
        "Wise Business: flexibel (US-LLC / UK-Ltd / OÜ), online, nimmt EIN + Reisepass (ohne SSN/ITIN) und ist bei der Adresse toleranter als Mercury. KYC seit 2025 aber strenger, viele Foreign-Owner-Ablehnungen.",
        "Mercury: echte US-Bankfunktionen + Debit-/Charge-Card. Seit 2025 härter: braucht eine echte US-Street-Address (KEINE reine Agent-Adresse), Prohibited-Country-Liste (Deutschland ist NICHT drauf), längere Reviews bei Neu-LLC ohne US-Umsatz.",
        "Relay & Brex: Relay verlangt SSN oder ITIN → für reine Non-Residents eine Hürde. Brex für kleine Foreign-Owner schwerer geworden.",
        "Für Amazon-only reicht Payoneer/Wise. Für TikTok Shop / US-Cards willst du Mercury (echtes Konto + Karte)."
      ],
      "description": "Rangfolge nach Genehmigungs-Wahrscheinlichkeit für eine frische foreign-owned LLC (2025/26): Payoneer (am einfachsten, Empfang) → Wise Business (flexibel) → Mercury (echtes Konto + Karte, aber strengeres KYC) → Relay/Brex (SSN/ITIN nötig bzw. schwer). Wähle nach Ziel: Amazon-Auszahlung = Payoneer/Wise genügt; US-Cards & TikTok = Mercury anstreben."
    },
    "itin": {
      "fields": [
        { "name": "caa", "label": "Gewählter Certifying Acceptance Agent" },
        { "name": "w7_date", "label": "W-7 eingereicht am", "type": "date" }
      ],
      "externalLinks": [
        { "label": "IRS, ITIN Acceptance Agent Program (CAA-Liste)", "url": "https://www.irs.gov/individuals/itin-acceptance-agent-program" },
        { "label": "IRS, Form W-7 (PDF)", "url": "https://www.irs.gov/pub/irs-pdf/fw7.pdf" },
        { "label": "IRS, W-7 Instructions", "url": "https://www.irs.gov/instructions/iw7" }
      ],
      "extendedNotes": [
        "ITIN ist die persönliche Steuer-ID (SSN-Ersatz) für dich als Individuum, nötig für Consumer-Kreditkarten mit Credit-Bureau-Reporting und für den Aufbau eines US-FICO-Scores. Für Firma/Amazon/Bank reicht das EIN.",
        "Schnellster Weg: über einen Certifying Acceptance Agent (CAA). Der beglaubigt deinen Reisepass, sodass du ihn NICHT im Original an die IRS schicken musst.",
        "Dauer: IRS-Richtwert ~7 Wochen off-peak, 9-11 Wochen in der Peak-Season Jan-April, real laufen die Zeiten 2025/2026 aber eher Richtung 11-14 Wochen. Großzügig puffern und früh beantragen. Mit CAA teils schneller.",
        "Reihenfolge fürs Credit-Building: erst US-Amex via Global Card Relationship holen (geht OHNE ITIN), dann ITIN besorgen, dann eine ZWEITE Karte mit ITIN beantragen, nur die reportet an Experian/Equifax/TransUnion."
      ],
      "description": "Die ITIN ist optional und nur nötig, wenn du persönliche US-Kreditkarten mit Bureau-Reporting oder einen US-FICO-Score willst (bzw. für Relay-Banking). Am schnellsten geht sie über einen Certifying Acceptance Agent, der deinen Pass beglaubigt, damit du das Original nicht verschicken musst."
    },
    "steuer-w8": {
      "externalLinks": [
        { "label": "IRS, Form W-8BEN-E (Entity) PDF", "url": "https://www.irs.gov/pub/irs-pdf/fw8bene.pdf" },
        { "label": "IRS, Form W-8BEN (Individuum) PDF", "url": "https://www.irs.gov/pub/irs-pdf/fw8ben.pdf" },
        { "label": "IRS, Form 5472 (Pflicht für foreign-owned SMLLC)", "url": "https://www.irs.gov/forms-pubs/about-form-5472" },
        { "label": "Guide: US-LLC gründen (Steuer-Kapitel)", "url": "/guides/us-llc" }
      ],
      "warning": "ZWEI teure Fallen: (1) Foreign-owned Single-Member-LLC MUSS jährlich Form 5472 + Pro-forma 1120 einreichen (Deadline 15. April), Versäumnis = 25.000 $ Strafe. (2) Wenn du die US-LLC faktisch von deinem Schreibtisch in Deutschland aus führst, hast du i.d.R. eine deutsche Betriebsstätte → die Gewinne sind in DEUTSCHLAND steuerpflichtig, egal was die US-Seite sagt. „0 % US-Steuer” heißt NICHT „0 % Steuer”.",
      "extendedNotes": [
        "W-8BEN-E (Entity) bzw. W-8BEN (Individuum) gibst du gegenüber US-Zahlern/Plattformen (Amazon, Stripe) ab → erklärt „income not effectively connected” und senkt die 30 % Quellensteuer auf 0 %.",
        "0 % US-Bundessteuer gilt nur, solange du NICHT ETBUS bist: kein festes US-Office, keine Angestellten/„dependent agents” physisch in den USA, Arbeit wird von außerhalb der USA erbracht. ACHTUNG für Amazon-FBA & eigenes US-Lager: US-Inventar/Warehouse, US-Mitarbeiter oder ein abhängiger US-Agent können ETBUS/ECI auslösen, der Test ist einzelfallabhängig und schwammig, „0 %” ist also NICHT automatisch. Im Zweifel CPA fragen.",
        "Form 5472 + Pro-forma 1120: reine Informations-Meldung (keine Steuer), aber Pflicht. Deadline 15. April, Verlängerung via Form 7004 bis 15. Oktober. Wegen 25.000-$-Risiko CPA empfohlen (300-800 $/Jahr).",
        "DE-Seite ehrlich klären: Betriebsstätte, Hinzurechnungsbesteuerung (§ 7 ff. AStG) und Wegzug sind reale Themen. Ein deutscher StB mit US-Erfahrung (200-500 €/Std, 1-3 h/Jahr) ist hier gut investiertes Geld, nicht optional."
      ],
      "description": "Der Steuer-Teil entscheidet, ob dein US-Setup sauber oder ein Bumerang ist. Kurz: W-8BEN-E gegenüber Plattformen senkt die Quellensteuer auf 0 %; die SMLLC zahlt 0 % US-Bundessteuer, solange sie nicht ETBUS ist. ABER die Form-5472-Pflicht (25.000 $ Strafe) und die deutsche Betriebsstätte, wenn du von DE aus steuerst, sind die zwei Punkte, die Gründer ruinieren. Beides gehört auf den Tisch, bevor du live gehst."
    },
    "amazon-us": {
      "checklist": [
        "Amazon.com Seller Central (Region Nordamerika: US/CA/MX) registrieren, separates Konto zu Amazon.de.",
        "Professional Plan (39,99 $/Mon) wählen (Individual nur für <40 Verkäufe/Mon sinnvoll).",
        "Tax Interview durchlaufen → als Foreign Entity W-8BEN-E (als Individuum W-8BEN) abgeben.",
        "Auszahlungskonto: Payoneer oder Wise (beide von Amazon akzeptiert), VOR der Registrierung fertig haben.",
        "Kreditkarte hinterlegen (funktioniert auch mit deutscher/virtueller Karte).",
        "Identity Verification vorbereiten: im Länder-Dropdown ggf. „United States” wählen, auch wenn du für einen anderen Markt verifizierst (bekanntes UI-Verhalten).",
        "Auf Video-Verifizierungs-Call einstellen: Original-Ausweis + Firmendokumente bereit, Frontkamera, stabile Verbindung, Safari oder Chrome."
      ],
      "externalLinks": [
        { "label": "Amazon Seller Central, Global Selling", "url": "https://sell.amazon.com/global-selling" },
        { "label": "Amazon, Identity Verification (Hilfe)", "url": "https://sellercentral.amazon.com/help/hub/reference/external/GQRP483PDN88Q3M9" },
        { "label": "YouTube: Sell on Amazon FBA USA as a Non-US Resident (2026, Full Guide + LLC)", "url": "https://www.youtube.com/watch?v=MIzNzffn79Q" },
        { "label": "YouTube: How To Pass The Amazon Seller Identity Verification Video Call", "url": "https://www.youtube.com/watch?v=um1NUgxD8QE" },
        { "label": "YouTube: Start a US LLC from Any Country (Amazon FBA Tutorial)", "url": "https://www.youtube.com/watch?v=h9NtFfg3tQc" }
      ],
      "warning": "Killer Nr. 1 = Adress-/Namens-Mismatch. Firmenname EXAKT wie im Handelsregister (inkl. Groß/Klein), Personenname EXAKT wie im Reisepass, EINE Adresse über LLC/IRS/Bank/Amazon hinweg. Amazon matched Dokumente automatisch gegen Seller Central, minimale Abweichung = Rejection. Bankdaten in den ersten 90 Tagen nicht ändern.",
      "extendedNotes": [
        "Amazon.com ist das machbarste der vier Ziele, es ist explizit auf globale Verkäufer ausgelegt. Eine US-LLC ist NICHT zwingend; deutsche Firma + W-8BEN-E + Payoneer genügt oft.",
        "W-8BEN läuft 3 Jahre + Jahresende ab → danach Tax Interview erneut.",
        "2025/26-Protokoll: verstärkte Checks, für neue US-Accounts oft ein Video-Call mit Face-Match. Ruhig, gut ausgeleuchtet, Dokumente griffbereit, die meisten Ablehnungen kommen von unscharfen/abweichenden Dokumenten, nicht vom Gespräch selbst.",
        "Wenn du eine US-LLC + Virtual Address nutzt, die nicht mit Bank- und Amazon-Records übereinstimmt, folgt oft eine Utility-Bill-Nachforderung, daher von Anfang an konsistente Adresse."
      ],
      "description": "Amazon.com ist der einfachste US-Payoff. Der ganze Prozess steht und fällt mit Konsistenz: identischer Name/identische Adresse über alle Dokumente, sauberes Tax Interview (W-8BEN-E) und ein ruhig vorbereiteter Identity-Video-Call. Payoneer/Wise als Auszahlungskonto vorab einrichten, dann registrieren."
    },
    "us-amex": {
      "checklist": [
        "Prüfen: Hast du eine bestehende, DIREKT von Amex ausgegebene Karte (keine Partner-Bank-/Corporate-Karte) als Primary, min. 3 Monate (besser 6-12) offen?",
        "Echte US-Wohnadresse bereit (physisch; PO-Box / geflaggter Forwarder = Ablehnung).",
        "US-Telefonnummer bereit.",
        "Reisepass bereit (ersetzt SSN im Global-Card-Relationship-Pfad).",
        "Zahlweg für die US-Rechnung: US-Konto bevorzugt (Mercury), Wise-USD als Backup.",
        "Global Card Relationship (= früheres „Global Transfer”) telefonisch starten über die offizielle US-New-Accounts-Line 1-877-621-2639 (auf diese Nummer verweist Amex von der Moving-Abroad-Seite). Einstieg: „I'm an existing American Express cardholder in Germany and I'd like to apply for a US card using the Global Card Relationship.”",
        "NÄCHSTER SCHRITT, US-Residence bestätigen: Amex fordert im Global-Transfer-Flow oft einen Adress-Nachweis auf deine US-Adresse an. Halte eine US-Utility-Bill (Strom-/Internet-/Handy-Rechnung) ODER einen Kontoauszug/Statement einer US-Bank auf DERSELBEN US-Adresse bereit, beides muss Name + US-Adresse zeigen. Zusätzlich ggf. Pass-Upload über einen zugesandten Link.",
        "Bei US-Banking-Angabe: Amex macht teils einen 3-Way-Call mit deiner US-Bank, um Kontodaten + hinterlegte US-Adresse zu verifizieren, also vorab sicherstellen, dass bei der US-Bank (Mercury/Wise) exakt dieselbe US-Adresse hinterlegt ist."
      ],
      "externalLinks": [
        { "label": "Amex, Global Card Relationship", "url": "https://www.americanexpress.com/us/customer-service/global-card-relationship/" },
        { "label": "Amex, Moving Abroad / Global Card Transfer", "url": "https://www.americanexpress.com/en-us/company/about-us/moving-abroad/" },
        { "label": "FlyerTalk, Global Card Relationship: Live-Erfahrungen", "url": "https://www.flyertalk.com/forum/american-express-membership-rewards/986747-global-card-relationship-fka-global-transfers-experiences-36.html" },
        { "label": "Sebastian Sauerborn, US Credit Cards for Non-Residents", "url": "https://www.sebsauerborn.com/insights-english/us-credit-cards-for-non-residents" }
      ],
      "warning": "Wichtig zur Deutschland-Eligibility: Es gibt KEINE offizielle Amex-Länder-Allowlist. Deutsche Amex-Karten werden direkt von American Express ausgegeben (kein Partner-Bank-Modell) und Deutschland steht in Amex' offiziellem Global-Card-Relationship-Netz, die Grundvoraussetzung ist damit erfüllt. Also zuerst Deutschland → USA DIREKT versuchen; die UK-Amex ist nur ein optionaler Fallback, FALLS der DE-Antrag abgelehnt wird (keine Pflicht-Umleitung). Kursierende „9-Länder-Listen” (AU/BR/CA/IN/UK …) stammen aus Blogs und sind Erfahrungs-, keine offiziellen Eligibility-Listen. Ehrlich: einen bestätigten DE→US-Erfolgsbericht für 2025/2026 konnten wir nicht finden, real-world unsicher, offiziell aber nicht ausgeschlossen. Reporting-Hinweis: Ohne ITIN eröffnete Karten berichten Community-Erfahrungen zufolge oft nur Amex-intern (nicht an Experian/Equifax/TransUnion), das ist NICHT offiziell bestätigt und wird auf FlyerTalk unterschiedlich berichtet.",
      "extendedNotes": [
        "Global Card Relationship (früher „Global Transfer”) ist der einzige verlässliche Weg an eine US-Amex OHNE SSN/ITIN: Amex nutzt deine Heimat-Karten-Historie statt eines US-Credit-Files.",
        "Online-Alternative zum Telefon: US-Antrag starten → Box „no US credit history but hold an eligible Amex card” ankreuzen → mit den ausländischen Amex-Zugangsdaten einloggen. „Member Since”-Datum wird übernommen, MR-Punkte NICHT.",
        "FICO aufbauen: Global-Relationship-Karte holen → ITIN besorgen → ZWEITE Karte mit ITIN beantragen (die reportet dann an die Bureaus). US-FICO entsteht ~Monat 6-18.",
        "Business-Alternativen ohne persönlichen US-Credit-Check: Ramp / Brex (Corporate-Cards auf Basis US-LLC + US-Banking-Guthaben) und die Mercury-Debit/Charge-Card. Für reine Business-Ausgaben oft der pragmatischste Weg.",
        "Häufigster Ablehnungsgrund im Global-Transfer-Flow ist NICHT die Bonität, sondern die Adress-Verifizierung: PO-Box/geflaggter Mail-Forwarder wird abgelehnt, und wenn Utility-Bill, US-Bank-Statement und die bei Amex angegebene US-Adresse nicht identisch sind, gibt's Rückfragen oder Ablehnung. Also EINE echte US-Adresse konsistent über Amex, US-Bank und Nachweis-Dokument. Entscheidung kommt oft in Minuten, kann aber bis 72 h dauern."
      ],
      "description": "Der einzig verlässliche Weg zur US-Amex ohne SSN ist das offizielle Global-Card-Relationship-Programm: Amex überträgt deine bestehende Amex-Karten-Historie in die USA. Du brauchst eine direkt von Amex ausgegebene Karte, eine echte US-Adresse, US-Phone und Reisepass. Da deutsche Amex-Karten direkt von Amex ausgegeben werden und Deutschland in Amex' offiziellem GCR-Netz steht, versuchst du Deutschland → USA direkt; eine UK-Amex ist nur ein optionaler Fallback bei Ablehnung. Für reine Firmen-Ausgaben sind Ramp/Brex/Mercury-Cards oft einfacher."
    },
    "tiktok-shop-us": {
      "checklist": [
        "Entscheiden: Hast du Zugang zu einer echten US-Person mit SSN + US-Wohnadresse, die Primary Business Representative (PBR) / UBO sein kann? Wenn nein, ist ein sauberer eigener US-Shop kaum möglich.",
        "US-Entity als C-Corporation aufsetzen (nicht SMLLC), damit ein wahrheitsgemäßes W-9 abgegeben werden kann.",
        "EIN, US-Business-Bankkonto (Mercury), US-Adresse, US-Phone bereit.",
        "PBR/UBO mit gültigem US-Government-ID (US-Pass / US-Führerschein) + verifizierbarer US-Wohnadresse + ITIN oder SSN benennen.",
        "Vor dem Submit die „irreversiblen” Felder (Entity-Typ, Representative) final fixieren, nach Absenden nicht mehr änderbar."
      ],
      "externalLinks": [
        { "label": "TikTok Seller US, University (Doku-Anforderungen)", "url": "https://seller-us.tiktok.com/university/essay?knowledge_id=258395901675310&lang=en" },
        { "label": "Globalfy, TikTok Shop USA als International Seller", "url": "https://globalfy.com/blog/register-tiktok-shop-usa-as-international-seller/" },
        { "label": "YouTube: How Non-Americans Can Sell on U.S. TikTok Shop (Full Guide)", "url": "https://www.youtube.com/watch?v=xbP7XH2wO4M" },
        { "label": "YouTube: The TRUTH About TikTok Shop Rules for Non-Residents", "url": "https://www.youtube.com/watch?v=yDDTiJ2HRzg" },
        { "label": "YouTube: LLC For TikTok Shop (2025), Non-US & UK Resident", "url": "https://www.youtube.com/watch?v=pHdnu7LcYG0" }
      ],
      "warning": "NIEMALS eine fremde SSN „leihen” (Einkommen wird auf deren SSN als 1099 gemeldet → deren Steuerproblem, und ToS-Verstoß) oder eine Fake-ID nutzen (TikTok validiert Identitäts- & Steuer-ID-Daten inkl. Selfie/Liveness gegen die Ausweis-/Utility-Bill-Angaben → bei Mismatch Account-Shutdown, meist endgültig). Der einzige saubere Weg ist eine echte US-Person als Representative.",
      "extendedNotes": [
        "Das ist das schwerste der vier Ziele, härteste KYC. Der Kern-Blocker ist nicht die Firma, sondern der Primary Business Representative / UBO: eine benannte Person mit echtem US-Government-ID UND verifizierbarer US-Wohnadresse. Eine Virtual-Mailbox reicht dafür ausdrücklich NICHT.",
        "W-9-Falle: TikTok verlangt von allen Sellern ein W-9 (nur für US-Taxpayer). Eine foreign-owned SMLLC ist „disregarded” und müsste W-8 abgeben, ein W-9 für sie wäre eine Falschangabe. Deshalb C-Corp.",
        "Sauberer Weg: C-Corp + echter US-Partner/Angestellter mit SSN + US-Wohnadresse als PBR/UBO. Spezialisierte „Corporate Representation”-Services (Globalfy, Clemta, NCP/nvinc) bieten das an, Grauzone je nach Anbieter, sorgfältig prüfen.",
        "Häufige Ablehnungsgründe: UBO ohne echte US-Adresse/ITIN/SSN, Formation-Dokumente matchen nicht EXAKT die IRS-Records, ID-Leseprobleme (der frühere SSN-Rettungspfad ist für Non-US-Reps weg)."
      ],
      "description": "TikTok Shop US ist das schwierigste Ziel und ehrlich gesagt ohne echte US-Person kaum sauber machbar. Der Blocker ist der Primary Business Representative/UBO, der ein US-Government-ID und eine echte US-Wohnadresse braucht, als in DE Wohnender kannst du das strukturell nicht selbst sein. Plus die W-9-Falle, die eine C-Corp statt SMLLC erzwingt. Wer keinen US-Partner hat, sollte dieses Ziel zurückstellen, statt mit fremder SSN/Fake-ID einen sicheren Bann zu riskieren."
    },
    "target": {
      "externalLinks": [
        { "label": "Target Plus, Marketplace (Seller-Info)", "url": "https://plus.target.com/" },
        { "label": "US Unlocked, bei Target aus dem Ausland kaufen", "url": "https://www.usunlocked.com/how-to-shop-at-target-from-outside-the-us/" },
        { "label": "BellaVix, Target Plus: Invite-Only & Requirements", "url": "https://www.bellavix.com/target-plus-marketplace-explained-invite-only-requirements-fulfillment-standards-and-whether-your-brand-is-ready/" }
      ],
      "warning": "Zwei völlig verschiedene Dinge nicht verwechseln: (a) Target.com Shopping-Account (Käufer) vs. (b) Target Plus Marketplace (Verkäufer). Target versendet NICHT nach Deutschland; klassische Package-Forwarder (Shipito/MyUS/Planet Express) werden offiziell nicht unterstützt und oft abgelehnt (Target behält sich das ausdrücklich vor), in der Praxis gehen viele Forwarder-Bestellungen zwar durch, zuverlässig ist es nicht. VPN-Logins werden häufig erkannt/gesperrt. Target Plus als Seller ist strikt invite-only und für frische ausländische Verkäufer effektiv nicht offen.",
      "extendedNotes": [
        "Target.com als Käufer: Account-Anlage von DE geht technisch mit US-VPN + US-Adresse, aber VPN-Erkennung führt oft zu Access-Denied/Lockouts. Versand nur über „Shop-for-me”-Concierge-Dienste (ein Dritter kauft für dich). Für „nur Preise/Verfügbarkeit sehen” reicht VPN + US-Adresse.",
        "Target Plus als Seller: invite-only, keine öffentliche Bewerbung, keine Fee-to-join, Target lädt Brands aktiv ein. Voraussetzung: registrierte US-Entity + US-Bankkonto + Ware physisch in den USA (24-h-Dispatch-Standard). Cross-Border-Fulfillment und Overseas-Dropshipping sind explizit ausgeschlossen.",
        "Realistischer Pfad zu Target Plus: erst de facto US-Präsenz aufbauen (US-LLC + US-Bank + US-3PL-Lager + Track-Record z.B. auf Amazon), dann auf ein Invite hinarbeiten bzw. sich über Kontakt/Agentur vorstellen lassen. Es gibt keinen „von DE aus in 2 Wochen”-Weg.",
        "Marktplatz-Größe 2025/26: >1.500 kuratierte Brands."
      ],
      "description": "Bei Target trennst du zwei Welten. Der Shopping-Account (Käufer) geht technisch via US-VPN + US-Adresse, scheitert aber am Versand (kein DE-Versand, keine Forwarder), Workaround nur über Shop-for-me-Dienste. Der Target-Plus-Marketplace (Seller) ist invite-only und verlangt eine echte US-Präsenz mit US-Lager; für frische DE-Gründer ist er ehrlicherweise vorerst kein realistisches Ziel, sondern etwas, worauf man über eine bestehende US-Operation hinarbeitet."
    }
  },
  "eigene-app-launchen": {
    "idee-validieren": {
      "checklist": [
        "5-10 Haupt-Keywords deiner App-Idee direkt im App Store + Play Store suchen (nicht bei Google!)",
        "Top-10-Konkurrenten notieren: Downloads (Play Store zeigt sie), Bewertungs-Anzahl, Sterne, letztes Update",
        "1-Stern- und 2-Stern-Reviews der Top-3-Konkurrenten lesen → wiederkehrende Beschwerden = dein USP",
        "Monetarisierung der Konkurrenz checken: Paid? Abo? Preispunkte? (im Listing unter \"In-App-Käufe\")",
        "Prüfen ob die Idee eine \"Vitamin-App\" (nice-to-have) oder \"Painkiller-App\" (löst echtes Problem) ist",
        "Retention-Frage ehrlich beantworten: Warum öffnet jemand die App in Woche 4 noch?",
        "Google-Trends + TikTok-Suche nach dem Problem, wächst die Nachfrage oder stirbt sie?",
        "Namens-Check: App-Name im Store frei? Domain frei? Markenrecht (DPMA/EUIPO) kollisionsfrei?",
        "Guardrail: Fällt deine App in eine regulierte Kategorie (Medizin/DiGA, Finanzen/BaFin, Glücksspiel, Kinder/COPPA)? → Sonderregeln VOR dem Bauen klären"
      ],
      "fields": [
        { "name": "app_idea", "label": "App-Idee in einem Satz (Wer + Problem + Lösung)", "type": "textarea" },
        { "name": "top_competitors", "label": "Top-3-Konkurrenten + deren größte Schwäche", "type": "textarea" },
        { "name": "usp", "label": "Warum lädt jemand DEINE App statt der Konkurrenz?", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "App Store (Web-Suche zum Recherchieren)", "url": "https://apps.apple.com/de/charts/iphone" },
        { "label": "Google Play Charts", "url": "https://play.google.com/store/apps" },
        { "label": "Google Trends", "url": "https://trends.google.de/trends/" },
        { "label": "AppFigures (Konkurrenz-Downloads schätzen, Free-Tier)", "url": "https://appfigures.com/" },
        { "label": "Sensor Tower (Markt-Daten)", "url": "https://sensortower.com/" }
      ],
      "warning": "Der häufigste Fehler: monatelang bauen, dann validieren. Dreh es um, wenn im Store KEINE Konkurrenz existiert, ist das meist ein schlechtes Zeichen (kein Markt), kein gutes. Du willst einen bewiesenen Markt mit schwachen Playern, nicht ein Vakuum.",
      "extendedNotes": [
        "Play Store zeigt Download-Ranges öffentlich (z.B. \"100.000+\"), nutze das als kostenlosen Markt-Size-Indikator. Der App Store zeigt keine Downloads, aber die Anzahl Bewertungen × 50-200 ist eine grobe Download-Schätzung.",
        "Schnellster Pre-Launch-Test ohne App: Landing-Page mit \"Bald im App Store\"-Button + 50-100 € TikTok/Meta-Ads drauf. Klickrate auf den Fake-Download-Button = ehrlichstes Nachfrage-Signal, bevor du eine Zeile Code schreibst.",
        "Kategorie-Realität 2026: Utility-Apps (Scanner, Widgets, Cleaner) sind übersättigt und werden von Apple unter Guideline 4.3 (Spam/Duplikat) aggressiv abgelehnt. Nischen-Apps mit klarer Zielgruppe (z.B. \"Trainingsplan für Kletterer\") haben bessere Chancen als generische Apps."
      ]
    },
    "tech-stack": {
      "checklist": [
        "Budget + eigene Skills ehrlich einordnen: kann ich coden / will ich es mit KI lernen / muss ich einkaufen?",
        "App-Art bestimmen: Content/Formulare/Listen (→ Cross-Platform reicht immer) vs. 3D/AR/Spiele/Hardware-nah (→ Nativ oder Game-Engine)",
        "Cross-Platform-Favoriten vergleichen: Flutter (Dart, sehr rund), React Native + Expo (JavaScript, größtes Ökosystem), Capacitor (bestehende Web-App → App)",
        "Wenn schon eine Web-App existiert: Capacitor prüfen, Web-Code bleibt, native Shell drumherum",
        "No-Code nur wählen, wenn Zeit > Geld UND die App simpel bleibt (FlutterFlow exportiert echten Flutter-Code, beste Exit-Option)",
        "Build-Frage klären: Für iOS-Builds brauchst du einen Mac ODER einen Cloud-Build-Service (Codemagic, Expo EAS, GitHub Actions macOS-Runner)",
        "Entscheidung dokumentieren und NICHT mehr ändern, Stack-Wechsel mitten im Projekt ist der teuerste Fehler"
      ],
      "fields": [
        { "name": "stack_choice", "label": "Gewählter Stack + Begründung" },
        { "name": "build_setup", "label": "iOS-Build-Weg (eigener Mac / Cloud-Build-Service)" }
      ],
      "externalLinks": [
        { "label": "Flutter (Google)", "url": "https://flutter.dev/" },
        { "label": "Expo (React Native)", "url": "https://expo.dev/" },
        { "label": "Capacitor (Web-App → native App)", "url": "https://capacitorjs.com/" },
        { "label": "FlutterFlow (No-Code mit Code-Export)", "url": "https://www.flutterflow.io/" },
        { "label": "Codemagic (Cloud-Builds ohne Mac)", "url": "https://codemagic.io/" }
      ],
      "warning": "\"Erst iOS, Android später\" (oder umgekehrt) klingt fokussiert, halbiert aber deinen Markt und du baust die zweite Version nie. Mit Flutter/React Native/Capacitor bekommst du beide Stores aus einer Codebase, es gibt 2026 fast keinen Grund mehr, als Solo-Gründer zwei native Codebasen zu pflegen.",
      "extendedNotes": [
        "Realistischer KI-Weg für Nicht-Programmierer 2026: Web-App mit Lovable/Claude bauen → mit Capacitor in eine native Shell packen → Cloud-Build (Codemagic/EAS) erzeugt die Store-Pakete (.ipa/.aab), ganz ohne eigenen Mac und ohne Xcode-Kenntnisse.",
        "Flutter vs. React Native in kurz: Flutter rendert alles selbst (pixelgleich auf beiden Plattformen, sehr konsistent), React Native nutzt native Elemente (fühlt sich \"nativer\" an, riesiges JS-Ökosystem). Beide sind produktionsreif, nimm das, dessen Sprache dir näher liegt.",
        "No-Code-Kostenfalle: Adalo/Glide berechnen laufende Monatsgebühren pro App und du besitzt den Code nicht. FlutterFlow ist die Ausnahme: ~30 $/Mon während der Entwicklung, danach echten Flutter-Code exportieren und kündigen.",
        "Progressive Web App (PWA) als Zwischenweg: keine Store-Gebühren, kein Review, aber kein Store-Traffic, eingeschränkte Push-Notifications auf iOS und null Sichtbarkeit. Für die meisten Consumer-Apps ist der Store der Vertriebskanal, nicht nur die Technik."
      ]
    },
    "mvp-design": {
      "checklist": [
        "Feature-Liste schreiben, dann 80 % streichen: nur der EINE Kern-Flow bleibt für v1",
        "Kern-Flow als 3-5 Screens skizzieren: Onboarding → Hauptfunktion → Ergebnis/Erfolg",
        "Onboarding auf max. 3 Screens begrenzen, jeder zusätzliche Screen kostet ~20 % der Nutzer",
        "In Figma (kostenlos) die Screens designen, oder Mobbin-Screenshots erfolgreicher Apps als Vorlage nutzen",
        "Apple Human Interface Guidelines überfliegen: Navigation unten (Tab-Bar), native Gesten, SF-Symbols",
        "Material Design 3 für Android beachten (Cross-Platform-Frameworks machen das meiste automatisch)",
        "Dark Mode von Anfang an mitdenken (nachträglich = doppelte Arbeit)",
        "App-Icon designen (lassen): simpel, ohne Text, auf 60×60 px noch erkennbar",
        "Empty States + Fehler-Zustände designen (leere Liste, kein Internet), genau hier fühlen sich billige Apps billig an"
      ],
      "fields": [
        { "name": "core_flow", "label": "Kern-Flow in Screens (z.B. Start → Eingabe → Ergebnis)", "type": "textarea" },
        { "name": "v2_parkplatz", "label": "Gestrichene Features (Parkplatz für v2)", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "Figma (kostenloses Design-Tool)", "url": "https://www.figma.com/" },
        { "label": "Mobbin, 100.000+ echte App-Screens als Referenz", "url": "https://mobbin.com/" },
        { "label": "Apple Human Interface Guidelines", "url": "https://developer.apple.com/design/human-interface-guidelines/" },
        { "label": "Material Design 3 (Google)", "url": "https://m3.material.io/" },
        { "label": "SF Symbols (Apples Icon-Bibliothek)", "url": "https://developer.apple.com/sf-symbols/" }
      ],
      "warning": "Apps werden in den ersten 10 Sekunden gelöscht oder behalten. Wenn dein MVP 8 Features hat, die alle mittelmäßig sind, verlierst du gegen die App mit 1 Feature, das perfekt ist. Durchschnittliche Day-30-Retention liegt bei unter 5 %, dagegen designst du an.",
      "extendedNotes": [
        "Design-Abkürzung ohne Designer: Such auf Mobbin die 3 besten Apps deiner Kategorie, screenshotte deren Kern-Screens und baue deine Version davon. Layout-Konventionen zu kopieren ist legal und schlau, Nutzer haben diese Muster bereits gelernt.",
        "Onboarding-Formel die konvertiert: (1) Ein Screen Nutzenversprechen, (2) optional 2-3 Personalisierungs-Fragen, (3) sofort in die Kern-Funktion. Registrierung erst NACH dem ersten Aha-Moment verlangen, Pflicht-Registrierung vor dem ersten Mehrwert ist Retention-Killer Nr. 1.",
        "Wenn du einen Design-Freelancer buchst (300-1.500 €): verlange Figma-Datei mit allen Screens in iOS- UND Android-Auflösung, App-Icon in 1024×1024 sowie die Store-Screenshots gleich mit, das spart dir später den zweiten Auftrag."
      ]
    },
    "entwicklung": {
      "description": "Jetzt wird gebaut, und 2026 hast du drei realistische Wege. Weg 1: Selbst mit KI-Tools (Claude Code, Cursor, Lovable). Auch ohne Programmier-Hintergrund kommst du damit zu einem funktionierenden MVP; rechne mit 4-8 Wochen Lernkurve + Bauzeit. Weg 2: Freelancer (3.000-10.000 € für ein MVP via Upwork/Fiverr Pro/Malt), du briefst mit deinen Figma-Designs, zahlst nach Meilensteinen. Weg 3: Agentur (ab 15.000 €, eher 30.000 €+ in DE), nur sinnvoll, wenn Budget da ist und die App dein Kern-Business wird. Für 90 % der Gründer ist Weg 1 oder 2 richtig. Egal welcher Weg: DU besitzt den Code (GitHub-Repo auf deinen Account), sonst bist du erpressbar.",
      "checklist": [
        "GitHub-Repository auf DEINEM Account anlegen, Freelancer/Agentur arbeiten als Collaborator, nie im eigenen Repo",
        "Meilensteine definieren: 1) Kern-Flow klickbar, 2) Backend angebunden, 3) Beta-fähig, 4) Store-ready",
        "Bei Freelancern: Werkvertrag mit IP-Übertragung (Code gehört nach Zahlung dir), Standard-Klausel, aber sie muss drinstehen",
        "Testgeräte organisieren: mind. 1 echtes iPhone + 1 Android-Gerät (Simulator reicht NICHT für Touch-Gefühl + Performance)",
        "Crash-freies Grundgerüst vor Feature-Ausbau: App-Start, Navigation, Offline-Verhalten müssen stabil sein",
        "Versionierung von Anfang an: Version 1.0.0, Build-Nummern hochzählen (beide Stores verlangen das)",
        "Secrets (API-Keys) NIE im App-Code hardcoden, Apps lassen sich dekompilieren, Keys gehören ins Backend"
      ],
      "fields": [
        { "name": "dev_weg", "label": "Gewählter Weg (KI-selbst / Freelancer / Agentur) + Budget" },
        { "name": "meilensteine", "label": "Deine 4 Meilensteine mit Ziel-Daten", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "Claude Code (KI-Entwicklung im Terminal)", "url": "https://claude.com/claude-code" },
        { "label": "Cursor (KI-Code-Editor)", "url": "https://cursor.com/" },
        { "label": "Upwork (Freelancer-Suche)", "url": "https://www.upwork.com/" },
        { "label": "Malt (DACH-Freelancer)", "url": "https://www.malt.de/" },
        { "label": "GitHub (kostenloses Code-Repository)", "url": "https://github.com/" }
      ],
      "warning": "Agentur-Falle für Erstgründer: \"App ab 5.000 €\"-Angebote enden regelmäßig bei 25.000 €+ durch Change Requests, oder du bekommst ein White-Label-Template, das Apple unter Guideline 4.3 ablehnt. Und: Wer dir eine App verspricht, ohne deine Figma-Designs oder ein Lastenheft zu verlangen, plant, dich mit Nachträgen zu melken.",
      "extendedNotes": [
        "Realistischer KI-Solo-Zeitplan für ein MVP (z.B. Tracking-/Content-/Listen-App): Woche 1-2 Kern-Flow als Web-App oder Expo-Projekt, Woche 3-4 Backend + Accounts, Woche 5-6 Politur (Empty States, Dark Mode, Icons), Woche 7-8 Beta + Store-Vorbereitung. Vollzeit halbiert das, nebenberuflich verdoppelt es.",
        "Freelancer-Briefing das funktioniert: Figma-Designs + User-Stories (\"Als Nutzer will ich X, damit Y\") + explizite NICHT-Ziele (\"kein Chat, keine Web-Version\"). Fixpreis pro Meilenstein statt Stundensatz, sonst zahlst du die Lernkurve des Freelancers.",
        "Code-Qualität als Nicht-Techniker prüfen: Lass dir wöchentlich einen Build aufs eigene Handy geben (TestFlight/APK). Wenn ein Freelancer das \"noch nicht kann\", ist das ein rotes Tuch, laufende installierbare Builds sind Standard.",
        "Für Hardware-nahe Features (Bluetooth, HealthKit, Kamera-ML) vorher in den Framework-Docs prüfen, ob es ein gepflegtes Plugin gibt, 1 fehlendes natives Plugin kann den Stack-Entscheid kippen."
      ]
    },
    "backend-dsgvo": {
      "description": "Fast jede App braucht ein Backend: Nutzer-Accounts, Daten-Sync, Push-Notifications. Die zwei Standard-Optionen für Gründer sind Supabase (EU-Hosting möglich, Postgres, DSGVO-freundlich) und Firebase (Google, riesiges Ökosystem, aber US-Datenflüsse sauber regeln). Beide haben Free-Tiers, die für tausende Nutzer reichen. Parallel legst du hier das DSGVO-Fundament: Welche Daten sammelst du wirklich (Datenminimierung!), wo liegen sie (EU-Region wählen!), und mit jedem Dienstleister (Supabase, Firebase, Analytics) brauchst du einen AV-Vertrag (Auftragsverarbeitung, Art. 28 DSGVO), die großen Anbieter stellen den als Standard-Dokument bereit, du musst ihn nur akzeptieren/archivieren.",
      "checklist": [
        "Backend wählen: Supabase (EU-Region Frankfurt wählbar) oder Firebase (europe-west3 als Region setzen)",
        "Nur Daten erheben, die die App WIRKLICH braucht, jedes Feld, das du nicht hast, musst du nicht schützen",
        "Login-Optionen planen: E-Mail + Apple-Login + Google-Login (Achtung: bietest du IRGENDEINEN Dritt-Login an, MACHT Apple \"Sign in with Apple\" zur Pflicht)",
        "Anonyme Nutzung ermöglichen, wo möglich, Account erst verlangen, wenn Sync/Bezahlung es erfordert",
        "AV-Verträge (DPA) mit allen Prozessoren abschließen/archivieren: Backend, Analytics, Push-Dienst, Crash-Reporting",
        "Account-Löschung IN der App einbauen, Apple-Pflicht seit 2022: Wer Account-Erstellung anbietet, muss In-App-Löschung anbieten",
        "Verschlüsselung: HTTPS überall (Standard), sensible Felder zusätzlich verschlüsseln",
        "Push-Notifications: APNs (Apple) + FCM (Google), oder OneSignal als Abstraktion über beide",
        "Backups des Backends aktivieren (Supabase: Point-in-Time-Recovery ab Pro-Plan)"
      ],
      "fields": [
        { "name": "backend_choice", "label": "Backend + Region (z.B. Supabase Frankfurt)" },
        { "name": "datenliste", "label": "Liste aller erhobenen Daten + Zweck (wird deine Datenschutzerklärung)", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "Supabase (Backend, EU-Region)", "url": "https://supabase.com/" },
        { "label": "Firebase (Google Backend)", "url": "https://firebase.google.com/" },
        { "label": "Supabase DPA (AV-Vertrag)", "url": "https://supabase.com/legal/dpa" },
        { "label": "Google Cloud / Firebase Data Processing Terms", "url": "https://cloud.google.com/terms/data-processing-addendum" },
        { "label": "OneSignal (Push für beide Plattformen)", "url": "https://onesignal.com/" }
      ],
      "warning": "Row Level Security (RLS) ist bei Supabase KEIN Optional: Ohne RLS-Policies kann jeder Nutzer mit dem öffentlichen API-Key die Daten ALLER Nutzer lesen. Das ist der häufigste Sicherheits-GAU bei KI-gebauten Apps. Vor dem Launch: jede Tabelle → RLS aktiv → Policy \"Nutzer sieht nur eigene Zeilen\".",
      "extendedNotes": [
        "Faustregel Datenstandort: EU-Region kostet nichts extra und erspart dir die komplette Drittland-Transfer-Diskussion (Schrems-II-Thema) für deine Kern-Daten. Bei US-Diensten (Firebase, OneSignal) auf EU-US Data Privacy Framework-Zertifizierung des Anbieters achten und in der Datenschutzerklärung erwähnen.",
        "Kosten-Realität: Supabase Free (500 MB DB, 50k monatliche Auth-Nutzer) bzw. Firebase Spark reichen locker bis zu deinen ersten tausenden Nutzern. Plane das Upgrade (25 $/Mon Supabase Pro) erst ein, wenn Umsatz da ist.",
        "Wenn deine App KEINE Accounts braucht (Rechner, Offline-Tool): Lass das Backend komplett weg. Lokale Speicherung + keine Datenerhebung = kürzeste Datenschutzerklärung, keine AV-Verträge, schnellster Review."
      ]
    },
    "apple-developer": {
      "description": "Ohne Apple Developer Program kein App Store: 99 $/Jahr (zzgl. USt-Behandlung, jährlich wiederkehrend). Du hast zwei Konto-Typen: Individual (läuft auf deinen Namen, im Store steht dein Klarname als Anbieter) oder Organization (läuft auf deine Firma, braucht eine D-U-N-S-Nummer und eine im Register auffindbare Rechtsform, z.B. GmbH/UG; Einzelunternehmen ohne HR-Eintrag werden oft NICHT als Organization akzeptiert). Die D-U-N-S-Nummer ist kostenlos, dauert aber bis zu 1-2 Wochen, früh beantragen! Die Anmeldung läuft über die Apple Developer App / developer.apple.com mit deiner Apple-ID + Zwei-Faktor. Apple verifiziert bei Organizations telefonisch, es muss jemand erreichbar sein, der zeichnungsberechtigt ist. Seit dem Digital Services Act (DSA) musst du als kommerzieller Anbieter in der EU zusätzlich deinen \"Trader Status\" hinterlegen: Adresse, Telefonnummer und E-Mail, die ÖFFENTLICH im App Store angezeigt werden, ohne Trader-Status fliegt deine App in der EU aus dem Store.",
      "checklist": [
        "Konto-Typ entscheiden: Individual (schnell, Klarname sichtbar) vs. Organization (Firmenname, braucht D-U-N-S + Rechtsform)",
        "Bei Organization: D-U-N-S-Nummer kostenlos bei Dun & Bradstreet beantragen (Vorlauf 1-2 Wochen)",
        "Apple-ID mit Zwei-Faktor-Authentifizierung anlegen/nutzen (Pflicht)",
        "Enrollment über developer.apple.com oder die Apple Developer App durchführen, 99 $/Jahr zahlen",
        "DSA-Trader-Status in App Store Connect hinterlegen (Adresse + Telefon + E-Mail, wird öffentlich angezeigt)",
        "Bank- und Steuerdaten in App Store Connect → \"Agreements, Tax, and Banking\" ausfüllen (IBAN, W-8BEN/W-8BEN-E für US-Quellensteuer)",
        "Paid Applications Agreement akzeptieren, wenn du irgendwann Geld verlangen willst (auch für spätere IAPs jetzt schon erledigen)",
        "Team-Zugriffe: Entwickler/Freelancer als Teammitglied mit Rolle \"Developer\" einladen, NIEMALS dein Apple-ID-Passwort teilen"
      ],
      "fields": [
        { "name": "account_typ", "label": "Konto-Typ (Individual / Organization)" },
        { "name": "duns", "label": "D-U-N-S-Nummer (falls Organization)" }
      ],
      "externalLinks": [
        { "label": "Apple Developer Program, Enrollment", "url": "https://developer.apple.com/programs/enroll/" },
        { "label": "D-U-N-S-Nummer prüfen/beantragen (Apple-Tool)", "url": "https://developer.apple.com/enroll/duns-lookup/" },
        { "label": "App Store Connect", "url": "https://appstoreconnect.apple.com/" },
        { "label": "Apple: EU-Trader-Anforderungen (DSA)", "url": "https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/" }
      ],
      "warning": "Als Individual-Account steht dein voller Klarname für jeden sichtbar unter der App. Wenn du das nicht willst, brauchst du die Organization-Variante mit eingetragener Firma (UG reicht), plane die D-U-N-S-Wartezeit ein, sie ist der häufigste unerwartete Zeitfresser vor dem Launch. Und: Der Trader-Status mit öffentlicher Adresse gilt auch für Individuals mit kommerziellen Apps, eine ladungsfähige Anschrift (ggf. Impressum-Service) gehört zur Planung.",
      "extendedNotes": [
        "Die 99 $ sind ein Abo: Läuft es aus, verschwinden deine Apps aus dem Store (Bestandsnutzer behalten sie installiert). Auto-Renewal aktivieren.",
        "Apple Small Business Program hier direkt mitdenken: Unter 1 Mio. $ Store-Umsatz/Jahr zahlst du nur 15 % statt 30 % Provision, die Teilnahme musst du aktiv in App Store Connect beantragen, sie kommt nicht automatisch!",
        "Verifizierungs-Anruf bei Organizations: Apple ruft die im D-U-N-S-Eintrag hinterlegte Nummer an. Stimmen Firmenname/Adresse dort nicht mit deinen Angaben überein, hängt das Enrollment wochenlang, D-U-N-S-Daten vorher via Apple-Lookup prüfen.",
        "Xcode-los arbeiten: Auch mit Cloud-Builds (Codemagic/EAS) brauchst du diesen Account, die Services signieren mit DEINEN Zertifikaten/Profilen. API-Key für App Store Connect (Rolle App Manager) erstellen und im Build-Service hinterlegen, dann läuft Upload + Signing automatisch."
      ]
    },
    "play-console": {
      "description": "Google Play Console: einmalig 25 $, kein Abo. Auch hier: Personal Account (Klarname + Wohnadresse werden ab kommerzieller Nutzung öffentlich angezeigt) oder Organization Account (Firma, braucht Registernachweis). WICHTIG, die Regel, über die 2024/25 die meisten Solo-Gründer gestolpert sind: Neue PERSONAL Accounts müssen vor dem ersten Production-Release einen geschlossenen Test (\"Closed Testing\") mit mindestens 12 Testern über mindestens 14 Tage durchlaufen. Erst danach kannst du \"Production Access\" beantragen und wirklich launchen. Organization-Accounts sind von der 12-Tester-Pflicht ausgenommen. Google verifiziert außerdem deine Identität (Ausweis-Upload) und bei Organizations die Firma. Plane für den kompletten Play-Zugang inklusive Test-Pflicht realistisch 3-4 Wochen ein, parallel zum Apple-Prozess, nicht danach.",
      "checklist": [
        "Google-Konto anlegen (am besten ein dediziertes Firmen-Google-Konto, nicht dein privates)",
        "Play Console Registrierung: 25 $ einmalig zahlen",
        "Konto-Typ: Personal (12-Tester-Pflicht!) vs. Organization (Registernachweis nötig, keine Tester-Pflicht)",
        "Identitätsverifizierung durchlaufen (Ausweis-Upload, bei Organization + Firmennachweis)",
        "DSA-Trader-Status auch hier hinterlegen (EU-Pflicht, analog Apple)",
        "Bei Personal Account: 12+ Tester organisieren (Freunde, Familie, Discord-Communities wie r/AndroidClosedTesting) und Closed Test 14 Tage laufen lassen",
        "Payments-Profil für Auszahlungen einrichten (Google Payments, IBAN + Steuerdaten)",
        "Zwei-Faktor-Authentifizierung auf dem Google-Konto erzwingen"
      ],
      "fields": [
        { "name": "play_account_typ", "label": "Konto-Typ (Personal / Organization)" },
        { "name": "tester_plan", "label": "Bei Personal: Woher kommen deine 12+ Tester?", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "Google Play Console, Registrierung", "url": "https://play.google.com/console/signup" },
        { "label": "Google: Anforderungen für neue Personal Accounts (Testing)", "url": "https://support.google.com/googleplay/android-developer/answer/14151465" },
        { "label": "Play Console Hilfe: Kontotypen", "url": "https://support.google.com/googleplay/android-developer/answer/13628312" }
      ],
      "warning": "Die 12-Tester-Regel ist KEINE Formalie: Google prüft beim \"Production Access\"-Antrag, ob die Tester die App wirklich genutzt haben (Engagement, nicht nur Installation) und stellt dir Fragen zum Test. Karteileichen-Tester = Ablehnung = weitere 14 Tage. Rekrutiere 15-20 echte Tester mit Puffer und gib ihnen konkrete Aufgaben in der App.",
      "extendedNotes": [
        "Wenn du eine UG/GmbH hast (oder ohnehin gründest): Der Organization-Account umgeht die Tester-Pflicht komplett und zeigt den Firmennamen statt deiner Privatadresse, für ernsthafte Projekte fast immer die bessere Wahl.",
        "Play zeigt bei Personal-Accounts mit Käufen/IAP deine Wohnadresse öffentlich im Listing an, dieselbe Impressum-Logik wie bei Apple. Virtual-Office/Impressum-Service ist zulässig, solange die Adresse ladungsfähig ist.",
        "Der 14-Tage-Closed-Test ist strategisch nutzbar: Genau in dieser Zeit machst du deinen echten Beta-Test (Schritt 12), die Pflicht wird zum Feature, wenn du sie früh einplanst statt am Ende draufzusetzen.",
        "App-Signing: Play App Signing ist Standard (Google verwaltet den Release-Key). Beim Setup einfach akzeptieren, eigener Key-Verlust wäre sonst fatal, so übernimmt Google das Risiko."
      ]
    },
    "monetarisierung": {
      "description": "Vier Modelle: (1) Abo, der Standard 2026, wiederkehrender Umsatz, funktioniert für Tools/Content/Fitness; (2) Einmal-Kauf / Lifetime-IAP, Nutzer lieben es, du verkaufst jedem nur einmal; (3) Freemium mit In-App-Käufen; (4) Werbung (AdMob), braucht 6-stellige Nutzerzahlen, für Nischen-Apps meist irrelevant. Die Provisions-Mathematik: Beide Stores nehmen 30 % Standard, ABER als kleiner Entwickler zahlst du real 15 %: Apple über das Small Business Program (unter 1 Mio. $/Jahr, aktiv beantragen!), Google automatisch auf die erste 1 Mio. $/Jahr; Abos kosten bei Apple ab dem 13. Monat je Abonnent ebenfalls nur noch 15 %. Digitale Inhalte MÜSSEN über die Store-Zahlsysteme laufen (Apple Guideline 3.1.1), physische Waren/Dienstleistungen außerhalb der App (z.B. dein E-Com-Shop) dürfen dagegen normale Payment-Anbieter nutzen und zahlen keine Store-Provision. Praktisch fast immer richtig: RevenueCat als Abstraktions-Layer über beiden Stores (Free bis 2.500 $/Mon), spart dir Wochen an StoreKit/Billing-Integration und liefert Abo-Analytics gratis dazu.",
      "checklist": [
        "Modell festlegen: Abo / Einmal-Kauf / Freemium-IAP / Ads (oder Hybrid: Abo + Lifetime-Option)",
        "Preispunkte der Top-5-Konkurrenten notieren und dich bewusst positionieren (nicht automatisch billiger!)",
        "Apple Small Business Program beantragen (15 % statt 30 %, App Store Connect → Small Business Program)",
        "Bei Google: 15 %-Tier gilt automatisch für die erste 1 Mio. $, nichts zu tun, aber in der Kalkulation berücksichtigen",
        "RevenueCat (o.ä.) einbinden statt StoreKit/Play Billing direkt, Produkte in beiden Stores + RevenueCat anlegen",
        "Paywall designen: Jahres-Abo prominent (mit \"nur X €/Monat\"-Umrechnung), 3-7 Tage Trial testen",
        "Preise pro Markt prüfen: Stores rechnen automatisch um, aber runde Preispunkte (9,99 €) manuell setzen",
        "Wiederherstellen-Button (\"Käufe wiederherstellen\") einbauen, Apple-Pflicht, häufiger Review-Ablehnungsgrund",
        "Kalkulation: Netto-Erlös = Preis ÷ 1,19 (USt) × 0,85 (Store-Cut), bei 9,99 € Abo bleiben dir ~7,14 €"
      ],
      "fields": [
        { "name": "modell", "label": "Monetarisierungs-Modell + Preispunkte" },
        { "name": "kalkulation", "label": "Netto-Erlös pro Nutzer nach Store-Cut + USt", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "RevenueCat (Abo-Infrastruktur, Free-Tier)", "url": "https://www.revenuecat.com/" },
        { "label": "Apple Small Business Program", "url": "https://developer.apple.com/app-store/small-business-program/" },
        { "label": "Google Play Service-Fee-Übersicht", "url": "https://support.google.com/googleplay/android-developer/answer/112622" },
        { "label": "RevenueCat State of Subscription Apps (Benchmarks)", "url": "https://www.revenuecat.com/state-of-subscription-apps/" },
        { "label": "AdMob (falls Werbung)", "url": "https://admob.google.com/" }
      ],
      "warning": "Guideline 3.1.1 ist Apples meist-durchgesetzte Regel: Digitale Güter/Features am Store-Payment vorbei zu verkaufen (Stripe-Link in der App, \"kauf auf unserer Website\"-Hinweis) führt zuverlässig zur Ablehnung. Die EU-DMA-Öffnung (alternative Zahlwege/Link-outs) existiert, ist aber mit eigenen Gebühren-Modellen und Auflagen verbunden, für dein MVP: Standard-IAP nutzen, DMA-Optimierung ist ein Later-Problem.",
      "extendedNotes": [
        "Benchmark-Realität (RevenueCat-Daten): Nur grob ~5 % der Free-Nutzer werden je zahlend, Trial-Start-zu-Paid-Conversion liegt je nach Kategorie bei 30-50 %. Rechne dein Business-Case mit diesen Zahlen, nicht mit Wunschwerten.",
        "Jahres-Abo schlägt Monats-Abo fast immer im LTV: Positioniere Jahr als Default (\"59,99 €/Jahr = 5 €/Monat\") und Monat als teure Alternative (9,99 €). Lifetime-IAP (z.B. 99,99 €) als drittes Angebot fängt Abo-Verweigerer ein.",
        "Kleinunternehmer-Hinweis: Die Store-Provision ist unabhängig von deiner USt-Stellung. Apple/Google treten dir gegenüber als Kommissionär auf und führen die USt auf den Endkundenpreis in den meisten Ländern selbst ab, Details und die korrekte Verbuchung kommen in Schritt 17.",
        "Preis-Anker: Es gibt in den Stores kaum Preis-Elastizität nach unten, eine 2,99 €-App verkauft sich selten öfter als eine 4,99 €-App. Teste höhere Preise zuerst, senken kannst du immer."
      ]
    },
    "rechtliches": {
      "description": "Beide Stores verlangen eine öffentlich erreichbare Datenschutzerklärungs-URL, ohne sie kommst du gar nicht durchs Einreichen. Für den deutschen Markt brauchst du: (1) Datenschutzerklärung nach DSGVO, spezifisch für die App (welche Daten, welche Dienste, Firebase, RevenueCat, AdMob etc. namentlich!), (2) Impressum (§ 5 DDG, als kommerzielle App bist du Diensteanbieter; in der App verlinken, z.B. in den Einstellungen), (3) AGB/EULA bei Abos dringend empfohlen (Apple bietet eine Standard-EULA, eigene AGB gehen vor), (4) bei Abos die Pflicht-Infos zu Laufzeit/Kündigung. Generator-Lösungen (eRecht24, Datenschutz-Generator.de von RA Schwenke, iubenda, Termly) liefern App-taugliche Texte ab 0-20 €/Mon, für den Start völlig okay, bei sensiblen Daten (Gesundheit, Kinder, Standort-Tracking) lohnt der Anwalts-Check (200-500 €).",
      "checklist": [
        "Liste aller Datenflüsse aus Schritt 5 nehmen: jeder Dienst (Backend, Analytics, Push, Ads, Payment) kommt namentlich in die Datenschutzerklärung",
        "Datenschutzerklärung generieren (App-spezifische Vorlage wählen, nicht Website-Vorlage!) und auf einer öffentlichen URL hosten",
        "Impressum erstellen und in der App verlinken (Einstellungen → \"Impressum\" + \"Datenschutz\")",
        "Bei Abos: EULA/AGB mit Laufzeit-, Verlängerungs- und Kündigungs-Infos; Widerrufsbelehrung (digitale Inhalte: Erlöschen des Widerrufs bei sofortiger Bereitstellung korrekt abbilden, machen die Stores im Kaufprozess größtenteils für dich)",
        "Tracking-Consent klären: Bei Werbe-Tracking/personalisierter Werbung → Apple ATT-Popup (App Tracking Transparency) einbauen + auf Android Consent-Flow (z.B. Google UMP)",
        "Wenn KEINE Einwilligungspflicht (nur technisch nötige Daten): auch gut, dann sauber ohne Cookie/Consent-Banner bleiben, weniger ist mehr",
        "Altersgrenzen prüfen: Richtet sich die App an Kinder unter 13/16? → Sonderregeln (COPPA/Art. 8 DSGVO, Play-\"Families\"-Policy), wenn nicht, Zielgruppe klar 13+/16+ deklarieren",
        "URLs sammeln für die Store-Listings: Datenschutz-URL, Support-URL, Marketing-URL (kann dieselbe Landing sein)"
      ],
      "fields": [
        { "name": "privacy_url", "label": "Datenschutzerklärungs-URL" },
        { "name": "support_url", "label": "Support-URL / Support-E-Mail" }
      ],
      "externalLinks": [
        { "label": "Datenschutz-Generator.de (RA Schwenke)", "url": "https://datenschutz-generator.de/" },
        { "label": "eRecht24 (Impressum + Datenschutz)", "url": "https://www.e-recht24.de/" },
        { "label": "iubenda (App-Datenschutz mehrsprachig)", "url": "https://www.iubenda.com/de/" },
        { "label": "Apple Standard-EULA", "url": "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" },
        { "label": "Google UMP / Consent (AdMob)", "url": "https://support.google.com/admob/answer/10113207" }
      ],
      "warning": "Die Datenschutzerklärung muss zur Realität passen: Apple und Google GLEICHEN deine Privacy-Labels/Data-Safety-Angaben (Schritte 10+11) mit dem tatsächlichen Netzwerkverkehr der App ab, Apps werden nachträglich gescannt. \"Wir sammeln nichts\" angeben, während Firebase Analytics mitläuft, ist der schnellste Weg zu Takedown + Strike auf dem Konto.",
      "extendedNotes": [
        "Deutsche Abmahn-Realität: Fehlendes Impressum in einer kommerziellen App ist abmahnfähig, genau wie eine Website. Der Einstellungs-Screen mit Impressum + Datenschutz + Lizenzen-Link ist Standard und in 30 Minuten eingebaut.",
        "Mehrsprachigkeit: Bietest du die App auf Deutsch UND Englisch an, sollten auch die Rechtstexte in beiden Sprachen vorliegen (iubenda kann das automatisch). Minimum: Deutsch für den DE-Store-Eintrag.",
        "ATT nur wenn nötig: Das Apple-Tracking-Popup (\"App möchte deine Aktivität tracken\") senkt Opt-ins auf ~20-30 % und ist NUR Pflicht, wenn du wirklich über Apps/Websites Dritter trackst (Meta-Ads-SDK, AdMob personalisiert). First-Party-Analytics wie TelemetryDeck oder anonymisiertes Firebase brauchen kein ATT, Setup aus Schritt 16 entsprechend wählen."
      ]
    },
    "app-store-connect": {
      "description": "In App Store Connect legst du die App an (Bundle-ID, Name, Primärsprache) und baust das Listing: App-Name (30 Zeichen, wichtigster ASO-Faktor), Untertitel (30 Zeichen), Keyword-Feld (100 Zeichen, unsichtbar für Nutzer, Komma-getrennt, keine Wiederholungen aus dem Namen), Beschreibung (4.000 Zeichen, bei Apple NICHT keyword-indexiert, schreibe für Menschen), Screenshots und optional App-Preview-Video. Pflicht-Screenshots: 6,9-Zoll-iPhone (1320×2868 px); iPad nur, wenn die App iPad unterstützt. Dazu füllst du die Privacy-\"Nutrition Labels\" aus (welche Daten sammelst du, sind sie mit Identität verknüpft, Tracking ja/nein) und die Export-Compliance-Frage (Standard-HTTPS = \"exempt\", einfach wahrheitsgemäß beantworten). Preis/IAPs aus Schritt 8 hier anlegen, Altersfreigabe-Fragebogen ausfüllen, Kategorie wählen (die Nische mit weniger Konkurrenz kann die bessere Chart-Platzierung bringen).",
      "checklist": [
        "App in App Store Connect anlegen: Bundle-ID (com.deinefirma.appname, später NICHT änderbar), Name, Primärsprache",
        "App-Name (30 Z.): Brand + wichtigstes Keyword (z.B. \"Kletterlog, Trainingstagebuch\")",
        "Untertitel (30 Z.): Nutzenversprechen mit Zweit-Keywords",
        "Keyword-Feld (100 Z.): Komma-getrennt, keine Leerzeichen nach Kommas, keine Duplikate aus Name/Untertitel, keine Markennamen der Konkurrenz",
        "Beschreibung: erste 3 Zeilen verkaufen (mehr sieht man ohne \"Mehr\"-Tap nicht), dann Features als Liste",
        "Screenshots 6,9\" (1320×2868): 3-5 Stück, erste 2 mit großem Text-Overlay (Nutzen, nicht Feature), die ersten 2 entscheiden",
        "Optional aber stark: App-Preview-Video (15-30 Sek., wird autoplayed)",
        "App-Privacy-Labels wahrheitsgemäß ausfüllen (Abgleich mit Datenliste aus Schritt 5/9)",
        "Altersfreigabe-Fragebogen + Kategorie (Haupt + Sekundär) setzen",
        "Preis/IAPs anlegen und mit Screenshots der Paywall einreichen (Apple will IAPs im Review sehen können)",
        "Support-URL + Datenschutz-URL + Copyright eintragen"
      ],
      "fields": [
        { "name": "bundle_id", "label": "Bundle-ID (com.firma.app)" },
        { "name": "app_name_store", "label": "App-Name + Untertitel (je 30 Zeichen)" },
        { "name": "keywords", "label": "Keyword-Feld (100 Zeichen)", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "App Store Connect", "url": "https://appstoreconnect.apple.com/" },
        { "label": "Apple: Screenshot-Spezifikationen", "url": "https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/" },
        { "label": "Apple: App-Privacy-Details (Labels)", "url": "https://developer.apple.com/app-store/app-privacy-details/" },
        { "label": "Figma Screenshot-Templates (Community, kostenlos)", "url": "https://www.figma.com/community/search?resource_type=files&sort_by=relevancy&query=app%20store%20screenshots" }
      ],
      "warning": "Der App-Name ist der stärkste einzelne Ranking-Faktor im App Store, aber Keyword-Stuffing im Namen (\"Kletterlog: Training, Tagebuch, Plan, Tracker, Log\") verstößt gegen Guideline 2.3.7 und wird abgelehnt. Ein Keyword im Namen, zwei im Untertitel, der Rest ins 100-Zeichen-Feld.",
      "extendedNotes": [
        "Keyword-Feld-Profi-Tipps: Singular ODER Plural reicht (Apple matcht beides), \"frei\" kombinierbare Wörter einzeln listen (\"kletter,log,tagebuch\" matcht auch \"klettertagebuch\"), deutsche UND englische Keywords über die Lokalisierungen verteilen (DE-Store indexiert auch die EN-Lokalisierung!).",
        "Screenshot-Formel die konvertiert: Screenshot 1 = größter Nutzen als 5-Wort-Headline über dem Device-Frame, Screenshot 2 = Social Proof oder Kern-Feature, 3-5 = weitere Features. Tools: Figma-Templates oder AppMockUp/Previewed (kostenlos bis günstig).",
        "Du kannst das komplette Listing VOR Fertigstellung der App bauen, mach das parallel zur Entwicklung, nicht am Ende. Der erste Build kommt später einfach dazu.",
        "In-App-Events, Promo-Codes (100 Stück pro Version für Presse/Influencer) und Custom Product Pages (verschiedene Landing-Varianten für Ads) sind mächtige Gratis-Features von App Store Connect, die kaum ein Indie nutzt."
      ]
    },
    "play-listing": {
      "description": "Gleiches Spiel in der Play Console, andere Regeln: Titel (30 Zeichen), Kurzbeschreibung (80 Zeichen, WIRD für Rankings indexiert!), lange Beschreibung (4.000 Zeichen, bei Google ebenfalls keyword-relevant, wichtigste Keywords 3-5× natürlich einbauen). Assets: App-Icon 512×512, Feature-Graphic 1024×500 (Pflicht, wird prominent angezeigt), mindestens 2 Screenshots pro unterstütztem Gerätetyp (Phone Pflicht, 7\"/10\"-Tablet nur wenn unterstützt). Dazu die Data-Safety-Sektion (Googles Pendant zu Apples Privacy-Labels, muss mit deiner Datenschutzerklärung übereinstimmen), der IARC-Content-Rating-Fragebogen (bestimmt die Altersfreigabe weltweit) und die Ziel-Zielgruppen-Deklaration. Anders als Apple indexiert Google auch die Beschreibung, dein Play-Listing ist SEO-Text, dein Apple-Listing ist Sales-Text.",
      "checklist": [
        "App in der Play Console anlegen (App-Name, Standardsprache, App/Spiel, kostenlos/kostenpflichtig)",
        "Titel (30 Z.) mit Haupt-Keyword, Kurzbeschreibung (80 Z.) mit Nutzen + Zweit-Keywords, beide werden indexiert",
        "Lange Beschreibung: Keywords 3-5× natürlich einbauen, erste 3 Zeilen = Pitch, Rest strukturiert mit Emojis/Absätzen",
        "App-Icon 512×512 px (32-bit PNG) + Feature-Graphic 1024×500 px hochladen",
        "Min. 4-8 Phone-Screenshots (16:9 oder 9:16, min. 1080 px), gleiche Overlay-Strategie wie bei Apple",
        "Data-Safety-Formular ausfüllen (Datenerhebung, Weitergabe, Verschlüsselung, Löschmöglichkeit)",
        "IARC-Content-Rating-Fragebogen ausfüllen (falsche Angaben = Suspension)",
        "Zielgruppe deklarieren (13+/16+/18+, bei \"auch Kinder\" gelten die strengen Families-Policies)",
        "Store-Eintrag-Experimente vormerken: Play erlaubt native A/B-Tests von Icon/Screenshots/Texten (Apple nur eingeschränkt via PPO)",
        "Kategorie + Tags wählen, Kontaktdaten (E-Mail Pflicht, öffentlich sichtbar) eintragen"
      ],
      "fields": [
        { "name": "play_titel", "label": "Titel (30 Z.) + Kurzbeschreibung (80 Z.)" },
        { "name": "data_safety_status", "label": "Data-Safety-Angaben konsistent mit Datenschutzerklärung? (ja/nein + offene Punkte)" }
      ],
      "externalLinks": [
        { "label": "Google Play Console", "url": "https://play.google.com/console" },
        { "label": "Play: Data-Safety-Sektion (Hilfe)", "url": "https://support.google.com/googleplay/android-developer/answer/10787469" },
        { "label": "Play: Grafik-Assets-Spezifikationen", "url": "https://support.google.com/googleplay/android-developer/answer/9866151" },
        { "label": "IARC Content-Rating", "url": "https://www.globalratings.com/" }
      ],
      "warning": "Data-Safety-Falle: Dein eingebundenes SDK (Firebase, AdMob, Facebook-SDK) sammelt Daten, auch wenn DU es nicht aktiv tust, und du bist für die Deklaration verantwortlich. Jedes große SDK publiziert eine eigene Data-Safety-Hilfsseite; geh deine SDK-Liste durch und übertrage deren Angaben. Inkonsistenzen zwischen Data Safety, Datenschutzerklärung und echtem Traffic sind ein Top-Grund für Play-Rejections und nachträgliche Takedowns.",
      "extendedNotes": [
        "Die Feature-Graphic (1024×500) wird oft lieblos gemacht, ist aber das größte visuelle Element deines Listings (und Video-Thumbnail, falls du ein Promo-Video verlinkst): großer App-Name + 1 Nutzen-Satz + Screenshot-Ausschnitt, fertig.",
        "Google-Play-Beschreibung = dein wichtigster ASO-Text: Anders als bei Apple lohnt hier echte Keyword-Arbeit. Struktur die funktioniert: Hook-Absatz mit Haupt-Keyword → \"DAS KANN [APP]\"-Liste → Social Proof → FAQ-artige Absätze mit Long-Tail-Keywords → Kontakt.",
        "Pre-Registration (Vormerkung) kann sich lohnen: Nutzer können die App vor Launch vormerken und bekommen sie am Launch-Tag automatisch, kostenloser Launch-Spike, der den Algorithmus füttert."
      ]
    },
    "beta-testing": {
      "description": "Jetzt kommt deine App zum ersten Mal auf fremde Geräte. iOS: TestFlight, interne Tester (bis 100, sofort, kein Review) und externe Tester (bis 10.000, Link teilbar, kurzer Beta-Review durch Apple). Android: der Closed Test aus Schritt 7, bei Personal-Accounts ohnehin Pflicht (12+ Tester, 14 Tage), bei Organization freiwillig aber dringend empfohlen. Ziel des Beta-Tests ist nicht \"Freunde finden es cool\", sondern: Crasht die App auf alten Geräten? Verstehen Fremde das Onboarding ohne Erklärung? Wo brechen Nutzer ab? Gib Testern 3 konkrete Aufgaben, sammle strukturiert Feedback (Formular, nicht WhatsApp-Chaos) und fixe die Top-Probleme VOR dem Store-Release, die ersten öffentlichen Bewertungen entscheiden über dein Ranking, und die bekommst du nie zurück.",
      "checklist": [
        "iOS: Build via TestFlight an interne Tester (sofort) + externen Test-Link erstellen (kurzer Beta-Review)",
        "Android: Closed-Testing-Track mit E-Mail-Liste oder Google-Group einrichten, Opt-in-Link teilen",
        "15-20 Tester rekrutieren: Zielgruppen-Kontakte > Freunde (Freunde schonen dich)",
        "3 konkrete Test-Aufgaben stellen (z.B. \"Erstelle einen Eintrag, ändere ihn, exportiere ihn\")",
        "Feedback-Formular (Google Forms/Tally) mit den 3 Kernfragen: Was war unklar? Wo gehakt? Würdest du zahlen, und was?",
        "Crash-Reports beobachten (TestFlight-Crashes + Firebase Crashlytics/Sentry ab jetzt aktiv)",
        "Onboarding-Beobachtungstest: 2-3 Leuten über die Schulter schauen (Bildschirmaufnahme), ohne zu helfen",
        "Top-3-Findings fixen, neuen Build verteilen, Kurz-Retest, dann Feature-Freeze für den Launch",
        "Bei Google Personal-Account: 14-Tage-Uhr läuft ab erstem Closed-Test-Release, Production-Access-Antrag direkt nach Ablauf stellen"
      ],
      "fields": [
        { "name": "tester_count", "label": "Anzahl aktive Tester iOS / Android" },
        { "name": "top_findings", "label": "Top-3-Findings aus dem Beta-Test", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "TestFlight (Apple Beta-Testing)", "url": "https://developer.apple.com/testflight/" },
        { "label": "Play Console: Test-Tracks einrichten", "url": "https://support.google.com/googleplay/android-developer/answer/9845334" },
        { "label": "Tally (kostenlose Feedback-Formulare)", "url": "https://tally.so/" },
        { "label": "Sentry (Crash-Monitoring, Free-Tier)", "url": "https://sentry.io/" }
      ],
      "warning": "Überspringe den Beta-Test nicht, um \"schneller zu launchen\": Eine App, die in Woche 1 bei echten Nutzern crasht, sammelt 1-Stern-Bewertungen, und ein Listing mit 2,8 Sternen ist praktisch tot, Bewertungen zu reparieren dauert 10× länger als der Beta-Test gedauert hätte.",
      "extendedNotes": [
        "TestFlight-Links sind auch dein erstes Marketing: In Nischen-Communities (Reddit, Discord, Facebook-Gruppen deiner Zielgruppe) nach Beta-Testern zu fragen ist erlaubt, bringt echte Zielgruppen-Tester UND baut eine Warteliste für den Launch auf.",
        "Geräte-Matrix Android: Teste mindestens ein Gerät mit Android 10/11 (alte Mittelklasse, z.B. gebrauchtes Samsung A-Serie ~80 €), dort sterben die meisten Apps, nicht auf dem Pixel des Entwicklers.",
        "Beta-Feedback richtig gewichten: Feature-Wünsche notieren, aber NICHT vor Launch bauen. Nur Blocker (Crashes, Verständnis-Probleme im Kern-Flow) werden gefixt, alles andere ist v1.1."
      ]
    },
    "apple-review": {
      "description": "Build hochladen (aus Xcode oder deinem Cloud-Build-Service), Version in App Store Connect vervollständigen, \"Zur Prüfung einreichen\". Apple reviewt heute meist in 24-48 Stunden (90 % innerhalb von 24h laut Apple), ein Mensch klickt sich tatsächlich durch deine App. Die häufigsten Ablehnungsgründe, und alle sind vermeidbar: Guideline 2.1 (App crasht, Bugs, Login-Demo-Zugang fehlt oder Review-Team kommt nicht durch den Flow), 2.3 (Metadaten irreführend: Screenshots zeigen Features, die es nicht gibt), 3.1.1 (digitale Käufe am IAP vorbei), 4.3 (Spam/zu ähnlich zu tausenden anderen Apps, Template-Apps!), 5.1.1 (Datenerhebung ohne Zweck/Erlaubnis, Registrierungszwang ohne Grund), fehlender \"Käufe wiederherstellen\"-Button, Sign-in-with-Apple fehlt trotz Dritt-Login. Eine Ablehnung ist KEIN Drama: Du bekommst den konkreten Grund im Resolution Center, antwortest oder lieferst einen Fix-Build, und der Re-Review ist meist schneller. Ruhig und sachlich bleiben, Diskussionen gewinnst du im Resolution Center, nicht mit Wut-Antworten.",
      "checklist": [
        "Finalen Build hochladen (Xcode / Codemagic / EAS Submit) und in App Store Connect der Version zuordnen",
        "Demo-Account für das Review-Team hinterlegen (App-Review-Informationen → Login + Passwort), falls die App Login hat",
        "Review-Notizen schreiben: Was macht die App, wie testet man den Kern-Flow, wo liegen IAPs (2-5 Sätze reichen)",
        "Vorab-Selbst-Review gegen die Top-Gründe: Crasht nichts? Alle Links funktionieren? Paywall hat Restore-Button? Preise stimmen mit Listing überein?",
        "Sign-in-with-Apple vorhanden, falls Google/Facebook-Login angeboten wird?",
        "Placeholder-Inhalte entfernt (Lorem ipsum, \"Coming soon\"-Screens = 2.1-Ablehnung)",
        "Einreichen + Release-Option wählen: \"Manuell freigeben\" statt Auto-Release (du kontrollierst den Launch-Tag)",
        "Bei Ablehnung: Grund im Resolution Center genau lesen, gezielt fixen oder sachlich antworten (bei Missverständnissen reicht oft eine Erklärung), erneut einreichen"
      ],
      "fields": [
        { "name": "demo_account", "label": "Demo-Zugang fürs Review-Team hinterlegt? (Login)" },
        { "name": "review_status", "label": "Review-Status / Ablehnungsgrund + Fix", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "App Store Review Guidelines (Pflichtlektüre-Skim)", "url": "https://developer.apple.com/app-store/review/guidelines/" },
        { "label": "Häufige Ablehnungsgründe (Apple)", "url": "https://developer.apple.com/app-store/review/#common-app-rejections" },
        { "label": "App Store Connect: Einreichen zur Prüfung", "url": "https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-for-review/" }
      ],
      "warning": "Guideline 4.3 (\"Spam\") trifft KI- und Template-Apps hart: Wenn deine App im Kern aussieht wie hundert andere (generischer Quiz-Klon, Wrapper um eine API, White-Label-Template), lehnt Apple ab, unabhängig von der Code-Qualität. Dein Schutz: sichtbare Eigenleistung (eigenes Design, eigene Inhalte, eigene Nische) VOR dem Einreichen, nicht als Reaktion auf die Ablehnung.",
      "extendedNotes": [
        "Erst-Einreichung dauert manchmal länger (bis zu einer Woche), Updates gehen danach schneller. Nicht direkt vor Feiertagen (Weihnachten: Review-Pause!) oder einem harten Launch-Termin einreichen, 1 Woche Puffer.",
        "Expedited Review existiert: Bei kritischen Bugs im Live-Betrieb kannst du eine beschleunigte Prüfung beantragen (App Store Connect → Contact Us). Sparsam einsetzen, wird aber real gewährt.",
        "Phased Release aktivieren: Updates rollen über 7 Tage an einen wachsenden Nutzer-Anteil aus, dein Sicherheitsnetz gegen einen Crash-Bug, der alle Nutzer gleichzeitig trifft (für das Erst-Release irrelevant, ab Update 1 Standard).",
        "Wenn du zweimal am selben Punkt abgelehnt wirst und die Begründung für falsch hältst: App Review Board Appeal (formeller Einspruch), höflich, mit Guideline-Zitaten argumentieren. Erfolgsquote ist ordentlich, wenn du sachlich belegst."
      ]
    },
    "play-review": {
      "description": "Bei Google läuft der Release über Tracks: Closed Testing (hast du schon) → optional Open Testing → Production. Beim Personal-Account stellst du nach den 14 Test-Tagen den Production-Access-Antrag (Fragen zur App + zum Test wahrheitsgemäß beantworten), dann kannst du den Production-Release anlegen. Googles Review ist stärker automatisiert als Apples (Malware-Scan, Policy-Checks, Data-Safety-Abgleich), dauert bei neuen Entwicklern aber ebenfalls Stunden bis mehrere Tage, plane bis zu 7 Tage ein. Der wichtigste Unterschied zu Apple: Nutze den GESTAFFELTEN Rollout (Staged Rollout), starte Production bei 10-20 %, beobachte Crashes/Vitals 1-2 Tage, dann auf 50 % und 100 % hochdrehen. Ein Vollausfall bei 10 % Rollout ist ein Ärgernis; bei 100 % ist er ein Bewertungs-Massaker.",
      "checklist": [
        "App-Bundle (.aab, Play akzeptiert kein reines APK mehr) in den Production-Track hochladen",
        "Bei Personal-Account: Production-Access beantragen (nach 14 Tagen Closed Test mit 12+ aktiven Testern)",
        "Alle Konsolen-Checkboxen grün: Store-Eintrag, Data Safety, Content-Rating, Zielgruppe, Preise & Länder",
        "Länder-Auswahl treffen (Start: DACH oder direkt weltweit, weltweit kostet nichts extra)",
        "Release-Notes schreiben (werden öffentlich angezeigt)",
        "Staged Rollout auf 10-20 % setzen, NICHT 100 %",
        "Android Vitals (Crash-Rate, ANR-Rate) täglich checken, Googles Ranking bestraft schlechte Vitals direkt",
        "Nach 24-48h ohne Auffälligkeiten: Rollout auf 50 %, dann 100 %",
        "Bei Policy-Ablehnung: E-Mail + Konsole nennen die verletzte Policy, fixen, neu einreichen; bei Fehlentscheidung Appeal-Formular nutzen"
      ],
      "fields": [
        { "name": "rollout_stufe", "label": "Aktuelle Rollout-Stufe (%)" },
        { "name": "vitals", "label": "Crash-Rate / ANR-Rate nach 48h" }
      ],
      "externalLinks": [
        { "label": "Play Console: Releases & Staged Rollout", "url": "https://support.google.com/googleplay/android-developer/answer/6346149" },
        { "label": "Google Play Policy Center", "url": "https://play.google.com/about/developer-content-policy/" },
        { "label": "Android Vitals (Hilfe)", "url": "https://support.google.com/googleplay/android-developer/answer/9844486" },
        { "label": "Play: Appeal-Formular bei Ablehnungen", "url": "https://support.google.com/googleplay/android-developer/answer/2477981" }
      ],
      "warning": "Google verteilt Policy-Strikes aufs KONTO, nicht nur auf die App, wiederholte Verstöße (auch aus Schlamperei: falsche Data-Safety-Angaben, Rating-Fragebogen geschönt) können zur Sperrung des gesamten Developer-Accounts führen, inklusive Verbot, je wieder einen zu eröffnen. Lieber eine Angabe zu konservativ als eine zu optimistisch.",
      "extendedNotes": [
        "Android Vitals sind ein direkter Ranking-Faktor: Crash-Rate über ~1,09 % oder ANR über ~0,47 % (Googles \"bad behavior\"-Schwellen) drückt deine Sichtbarkeit spürbar. Das ist der harte Grund für den Staged Rollout.",
        "Der Production-Access-Fragebogen fragt u.a., was du aus dem Closed Test gelernt hast, antworte konkret (gefundene Bugs, gefixte Punkte). Generische Antworten (\"alles gut\") führen zu Ablehnungen des Antrags.",
        "Update-Strategie Play: kleinere Updates kannst du komplett automatisiert ausrollen; Play unterstützt zudem In-App-Updates (Nutzer updaten ohne Store-Besuch), für später, wenn kritische Fixes schnell verteilt werden müssen."
      ]
    },
    "aso-launch": {
      "description": "Launch-Tag: Beide Apps live schalten (Apple: manueller Release; Google: Rollout hochdrehen). Aber \"live\" ist nicht \"gefunden\", jetzt beginnt ASO als Dauerdisziplin. Die Ranking-Faktoren: Keywords in den Metadaten (hast du gesetzt), Download-Velocity (Downloads pro Tag, deshalb Launch-Push!), Bewertungs-Anzahl und -Schnitt, Retention/Engagement. Dein Launch-Plan: Warteliste/Beta-Tester aktivieren, in deinen Zielgruppen-Communities posten (mit Kontext, nicht als Spam), 2-3 Nischen-Presse/Newsletter/YouTuber anschreiben (Promo-Codes!), optional Product Hunt. In der App: Rating-Prompt an den richtigen Moment hängen, direkt nach einem Erfolgs-Erlebnis (Ziel erreicht, Export fertig), NIE beim App-Start. Die native In-App-Review-API (Apple SKStoreReviewController / Google In-App-Review) zeigt das System-Popup, ohne dass Nutzer die App verlassen, das verzehnfacht Bewertungsraten gegenüber \"Bewerte uns im Store\"-Links.",
      "checklist": [
        "Launch-Tag koordinieren: Apple-Release manuell freigeben + Play-Rollout hochdrehen am selben Tag",
        "Beta-Tester + Warteliste anschreiben: \"Wir sind live\" + direkte Store-Links + Bitte um ehrliche Bewertung",
        "Rating-Prompt im Code an Erfolgs-Momente hängen (native In-App-Review-API beider Plattformen)",
        "3-5 Community-Posts in echten Zielgruppen-Foren (Reddit/Discord/Facebook-Gruppen), als Mitglied mit Story, nicht als Werbung",
        "Nischen-Multiplikatoren anschreiben (Newsletter, YouTuber, Blogs) mit Promo-Codes (Apple: 100/Version) + Presse-Kit (Screenshots, Kurztext, Icon)",
        "Eigene Landing-Page mit Smart-Banner + Store-Badges live (Apple/Google-Badge-Richtlinien beachten)",
        "Keyword-Rankings tracken (AppFigures/Astro/App Radar, Free-Tiers reichen anfangs)",
        "Nach 2-4 Wochen: erste ASO-Iteration, schwache Keywords austauschen, Screenshots testen (Play: Store-Listing-Experimente)",
        "Auf jede Bewertung antworten (beide Stores), sichtbar für alle, hebt Conversion und manchmal die Bewertung selbst"
      ],
      "fields": [
        { "name": "launch_datum", "label": "Launch-Datum" },
        { "name": "keyword_rankings", "label": "Top-5-Keywords + aktuelle Platzierung", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "AppFigures (ASO + Rank-Tracking, Free-Tier)", "url": "https://appfigures.com/" },
        { "label": "App Radar (ASO-Tool)", "url": "https://appradar.com/" },
        { "label": "Apple Marketing-Badges & Richtlinien", "url": "https://developer.apple.com/app-store/marketing/guidelines/" },
        { "label": "Google Play Badge-Generator", "url": "https://play.google.com/intl/de_de/badges/" },
        { "label": "Product Hunt", "url": "https://www.producthunt.com/" }
      ],
      "warning": "Kauf niemals Bewertungen oder Downloads (Fiverr-\"ASO-Boosts\", Review-Tausch-Gruppen): Beide Stores erkennen die Muster gut, und die Strafe ist Delisting bis Konto-Bann, dein 25-$-Boost kann das ganze Projekt kosten. Incentivierte Bewertungen (\"Bewerte für Premium\") sind ebenfalls verboten.",
      "extendedNotes": [
        "Realistische Erwartung: Ohne Bestands-Audience sind 10-50 Downloads/Tag in Woche 1 normal und okay. ASO ist Compound-Interest, Rankings bauen sich über Wochen auf, getrieben von Retention und Bewertungen, nicht vom Launch-Tag.",
        "Der stärkste organische Kanal 2026 für Consumer-Apps ist TikTok/Reels/Shorts: 3 Kurzvideos pro Woche, die das PROBLEM zeigen (nicht die App-Features), schlagen jedes ASO-Tool. App-Demos mit Screen-Recording + Hook in den ersten 2 Sekunden.",
        "Apple Search Ads als Gaspedal: Search-Results-Kampagne auf deine eigenen Brand-Keywords + engste Nischen-Keywords ab ~5-10 €/Tag liefert Daten, welche Keywords wirklich konvertieren, diese Erkenntnisse fließen zurück in deine organischen Metadaten.",
        "Featuring ist bewerbbar: Apple hat ein offizielles Featuring-Formular (App Store → \"Get featured\"). Chancen steigen mit gutem Design, In-App-Events und Nutzung neuer Apple-Features (Widgets, Live Activities)."
      ]
    },
    "analytics-updates": {
      "description": "Nach dem Launch beginnt die eigentliche Arbeit: messen, fixen, verbessern, in einem festen Rhythmus. Dein Minimal-Stack: Crash-Monitoring (Firebase Crashlytics oder Sentry, Crashes sind Ranking-Gift), Produkt-Analytics (Firebase Analytics kostenlos, TelemetryDeck als privacy-freundliche EU-Alternative ohne Consent-Bedarf, PostHog/Mixpanel für Funnels), Abo-Analytics (hat RevenueCat eingebaut: Trial-Conversion, Churn, LTV). Die 5 Kennzahlen, die zählen: Day-1/Day-7/Day-30-Retention, Trial-zu-Paid-Conversion, Crash-freie Sessions (Ziel: >99,5 %), Bewertungs-Schnitt, Umsatz/MRR. Update-Rhythmus: alle 2-4 Wochen ein Release, die Stores werten aktive Pflege positiv, Nutzer sehen Lebenszeichen, und du bleibst mit den jährlichen OS-Releases (iOS im September!) kompatibel. Apples jährliche Deadline nicht vergessen: Neue Builds müssen mit aktuellem SDK gebaut sein, ein technisch totes Jahr kann dich das Listing kosten (Apps ohne Updates + ohne Downloads werden ausgelistet).",
      "checklist": [
        "Crashlytics/Sentry-Alerts einrichten (E-Mail/Discord bei neuen Crash-Clustern)",
        "Analytics-Events für den Kern-Flow definieren: Onboarding-Steps, Kern-Aktion, Paywall-View, Kauf (max. 10-15 Events, mehr schaust du nie an)",
        "KPI-Dashboard bauen/nutzen: Retention D1/D7/D30, Trial-Conversion, Crash-Free-Rate, MRR (RevenueCat-Dashboard reicht anfangs)",
        "Feedback-Kanal in der App (Einstellungen → \"Feedback senden\" → E-Mail/Formular), fängt Frust ab, bevor er zur 1-Stern-Bewertung wird",
        "Update-Kadenz festlegen (alle 2-4 Wochen) + Release-Checkliste wiederverwenden",
        "iOS-/Android-Major-Releases (Sept/Herbst) im Kalender: Beta-SDKs früh testen, Kompatibilitäts-Update bereithalten",
        "Onboarding-Funnel nach 2 Wochen Daten analysieren: Wo ist der größte Drop? → das ist dein nächstes Update",
        "v1.1-Features aus Beta-Feedback + Bewertungs-Kommentaren priorisieren (was 3× genannt wird, wird gebaut)"
      ],
      "fields": [
        { "name": "kpis", "label": "Aktuelle KPIs (D7-Retention, Conversion, Crash-Free-Rate, MRR)", "type": "textarea" },
        { "name": "next_release", "label": "Nächstes Release: Datum + Inhalt" }
      ],
      "externalLinks": [
        { "label": "Firebase Crashlytics", "url": "https://firebase.google.com/products/crashlytics" },
        { "label": "TelemetryDeck (privacy-first Analytics, EU)", "url": "https://telemetrydeck.com/" },
        { "label": "PostHog (Produkt-Analytics, Free-Tier)", "url": "https://posthog.com/" },
        { "label": "RevenueCat Charts (Abo-KPIs)", "url": "https://www.revenuecat.com/docs/dashboard-and-metrics/charts" }
      ],
      "warning": "Analytics-Falle Nr. 1: 40 Events tracken und keins anschauen. Definiere VOR dem Einbau die eine Frage pro Event (\"Wie viele Onboarding-Starter erreichen die Kern-Aktion?\"), ein Event ohne Frage dahinter ist Datenmüll und bläht nur deine Datenschutzerklärung auf.",
      "extendedNotes": [
        "Benchmark-Orientierung (Consumer-Apps): D1-Retention ~25 %, D7 ~10 %, D30 ~4 % sind DURCHSCHNITT, liegst du deutlich drüber, hast du Product-Market-Fit-Signal und solltest auf Wachstum schalten; deutlich drunter → Onboarding/Kern-Nutzen fixen, kein Marketing-Geld verbrennen.",
        "TelemetryDeck-Vorteil für DE-Gründer: anonymisiert by design, EU-gehostet, kein Consent-Banner nötig, faire Preise, für viele Indie-Apps die sauberste Wahl gegenüber Firebase (US-Datenflüsse + ATT-Graubereich).",
        "Bewertungs-Kommentare sind deine kostenlose Produkt-Roadmap: Exportiere sie monatlich (AppFigures kann das) und cluster sie, die drei häufigsten Wünsche sind deine nächsten drei Releases."
      ]
    },
    "steuern-buchhaltung": {
      "description": "Die Abrechnung mit Apple/Google verwirrt jeden Steuerberater, der es zum ersten Mal sieht, so ist es richtig: Bei In-App-Käufen/Abos trittst nicht DU als Verkäufer gegenüber dem Endkunden auf, sondern Apple (Apple Distribution International Ltd., Irland) bzw. Google (Google Commerce Ltd., Irland) als Kommissionär/Eigenhändler. Die Stores berechnen und ABFÜHREN die Umsatzsteuer auf den Endkundenpreis in den jeweiligen Ländern selbst. DEINE Leistung ist eine sonstige Leistung an das irische Apple/Google-Unternehmen (B2B, Empfängerort-Prinzip §3a Abs. 2 UStG) → in Deutschland NICHT steuerbar, Reverse Charge: Du stellst keine USt in Rechnung, meldest die Umsätze aber in der USt-Voranmeldung (nicht steuerbare sonstige Leistungen, Kennziffer 21 / §18b) UND in der Zusammenfassenden Meldung (ZM) mit der USt-IdNr. des Stores. Dafür brauchst du zwingend eine eigene USt-IdNr., auch als Kleinunternehmer! Die monatlichen Auszahlungs-Reports (App Store Connect \"Payments and Financial Reports\", Play \"Umsatzberichte\") sind deine Buchungsgrundlage: Auszahlung = Endkunden-Umsatz minus Store-Provision minus ggf. einbehaltene Steuern.",
      "checklist": [
        "USt-IdNr. beantragen, falls noch nicht vorhanden (beim BZSt, kostenlos, auch als Kleinunternehmer nötig für die B2B-Leistungen an Irland)",
        "Steuerformulare in beiden Konsolen vollständig: Apple (W-8BEN/W-8BEN-E + irische USt-Abfrage), Google Payments-Steuerinfo",
        "Monatliche Financial Reports herunterladen und archivieren (GoBD: 10 Jahre), App Store Connect + Play Console",
        "Buchungslogik mit StB festlegen: Erlöse als nicht steuerbare sonstige Leistung EU-B2B (SKR03: z.B. 8336 / SKR04: 4336, Konto mit StB abstimmen)",
        "USt-VA: Umsätze an Apple/Google in Zeile \"nicht steuerbare sonstige Leistungen §18b\" melden",
        "Zusammenfassende Meldung (ZM) quartalsweise/monatlich mit den USt-IdNrn. von Apple Distribution International + Google Commerce Ltd. abgeben",
        "Kleinunternehmer-Check: §19 UStG betrifft nur Inlandsumsätze, die ZM-/§18b-Pflichten gelten trotzdem; mit StB klären, ob §19 für dich überhaupt noch sinnvoll ist",
        "Auszahlungs-Konten abstimmen: Auszahlung kommt 30-45 Tage versetzt (Apple: bis ~45 Tage nach Monatsende, Schwelle min. Auszahlungsbetrag beachten)",
        "Apple-/Google-Gebühren (99 $/Jahr, 25 $) als Betriebsausgabe buchen, die 99 $ von Apple kommen ebenfalls als Reverse-Charge-Leistung aus Irland (§13b: USt anmelden + als Vorsteuer ziehen)"
      ],
      "fields": [
        { "name": "ustid", "label": "Eigene USt-IdNr. vorhanden? (DE…)" },
        { "name": "stb_briefing", "label": "StB über Kommissionärs-Modell gebrieft? Offene Fragen", "type": "textarea" }
      ],
      "externalLinks": [
        { "label": "BZSt: USt-IdNr. beantragen", "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html" },
        { "label": "Apple: Payments and Financial Reports (Hilfe)", "url": "https://developer.apple.com/help/app-store-connect/getting-paid/view-payments-and-proceeds/" },
        { "label": "Apple: Tax-Übersicht für Entwickler", "url": "https://developer.apple.com/help/app-store-connect/manage-tax-information/tax-overview/" },
        { "label": "Google Play: Steuern & Compliance (Hilfe)", "url": "https://support.google.com/googleplay/android-developer/answer/10532353" },
        { "label": "BZSt: Zusammenfassende Meldung", "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/ZusammenfassendeMeldung/zusammenfassendemeldung_node.html" }
      ],
      "warning": "Der klassische Anfänger-Fehler: die monatliche Store-Auszahlung einfach als \"Umsatz 19 % USt\" buchen. Damit zahlst du USt doppelt (die Stores haben sie beim Endkunden schon abgeführt) und deine ZM fehlt trotzdem, das fällt bei der ersten USt-Sonderprüfung auf. Einmal sauber mit dem StB aufsetzen (dieser Guide-Schritt als Briefing), danach läuft es mechanisch.",
      "extendedNotes": [
        "Einnahmen aus WERBUNG (AdMob) laufen anders: Auch das ist eine B2B-Leistung an Google Irland (Reverse Charge/ZM), aber hier gibt es keinen Endkunden-USt-Layer, die AdMob-Gutschrift ist dein voller Erlös.",
        "Apple zahlt in EUR aufs deutsche Konto (Währung in App Store Connect einstellbar); Google via Google Payments ebenfalls. Wechselkurs-Differenzen zwischen Report und Auszahlung sind normal → als Kursgewinn/-verlust buchen.",
        "Gewinn-Realität fürs Forecasting: Von 9,99 € Endkundenpreis in DE bleiben nach USt (÷1,19) und 15 % Small-Business-Cut rund 7,14 € vor deinen Kosten und Ertragsteuern. Diese Zahl, nicht der Store-Preis, gehört in deine LTV/CAC-Rechnung.",
        "Wenn die App in einer GmbH/UG liegt: gleiche USt-Logik, plus KSt/GewSt auf den Gewinn. Die App-IP in einer Holding/IP-Struktur zu parken lohnt erst bei relevanten Gewinnen, siehe Holding-Guide."
      ]
    }
  },
  "tiktok-shop-starten": {
    "startklar": {
      "checklist": [
        "Rolle festlegen: Verkäufer, Affiliate-Creator oder beides",
        "Alter prüfen: TikTok Shop erst ab 18",
        "Produktliste: Elektro? Batterien/Akkus? Kosmetik? Lebensmittel?",
        "Zielmärkte: nur Deutschland oder auch Privatkunden im EU-Ausland?"
      ],
      "externalLinks": [
        { "label": "TikTok Newsroom: Ein Jahr TikTok Shop in Deutschland", "url": "https://newsroom.tiktok.com/tiktokshop-1-jahr?lang=de-DE" },
        { "label": "Gratis: TikTok-Shop-Checkliste", "url": "https://gruenderx.de/tiktok-shop-checkliste" }
      ]
    },
    "gewerbe": {
      "checklist": [
        "Personalausweis bereithalten",
        "Tätigkeit z. B. „Online-Handel mit … sowie Erbringung von Werbe- und Affiliate-Leistungen über soziale Medien“",
        "Beginn-Datum realistisch angeben, ab da läuft die Monatsfrist für den Fragebogen"
      ],
      "warning": "Eine zu enge Tätigkeitsbeschreibung (nur „Influencer“) deckt eigenen Warenverkauf nicht ab, dann ist eine Ummeldung nötig."
    },
    "fragebogen": {
      "checklist": [
        "ELSTER-Konto (Zertifikat kommt per Post, Vorlauf einplanen)",
        "Fragebogen zur steuerlichen Erfassung für Einzelunternehmen ausfüllen",
        "Umsatzschätzung für dieses und nächstes Jahr, sie entscheidet über Kleinunternehmer und Voranmeldungs-Rhythmus",
        "Registrierungsweg wählen: ohne Handelsregister als gewerbliche:r Verkäufer:in (Steuernummer reicht), als e.K. oder GbR zusätzlich USt-IdNr beim BZSt beantragen"
      ],
      "externalLinks": [
        { "label": "ELSTER", "url": "https://www.elster.de" },
        { "label": "BZSt: USt-IdNr beantragen", "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html" },
        { "label": "TikTok Seller University: Registrierung als Einzelunternehmer", "url": "https://seller-de.tiktok.com/university/essay?knowledge_id=6339509542340373&lang=de-DE" }
      ],
      "warning": "TikTok versteht unter „Einzelunternehmer“ nur im Handelsregister eingetragene Kaufleute (e.K.), mit normalem Kleingewerbe wählst du „gewerbliche:r Verkäufer:in“."
    },
    "kleinunternehmer": {
      "description": "Kleinunternehmer (§ 19 UStG) bist du, wenn dein Umsatz im Vorjahr höchstens 25.000 € betrug und im laufenden Jahr 100.000 € nicht übersteigt, im ersten Jahr zählt die 25.000-€-Grenze. Vorteil: keine Umsatzsteuer, keine Voranmeldungen. Nachteil: kein Vorsteuerabzug auf Wareneinkauf, Verpackung und Technik.",
      "checklist": [
        "Geplanten Jahresumsatz schätzen (inkl. viraler Spitzen)",
        "Vorsteuer aus Wareneinkauf gegenrechnen",
        "Entscheidung im Fragebogen eintragen"
      ],
      "externalLinks": [
        { "label": "Ratgeber: Kleinunternehmer 2026", "url": "https://gruenderx.de/ratgeber/kleinunternehmer-2026" }
      ]
    },
    "konto": {
      "description": "Ein eigenes Konto für Auszahlungen, Wareneinkauf und Gebühren hält die Buchhaltung sauber und macht Prüfungen einfacher.",
      "externalLinks": [
        { "label": "Geschäftskonto-Vergleich", "url": "https://gruenderx.de/ratgeber/bestes-geschaeftskonto-gruender-vergleich-2026" }
      ]
    },
    "produktpflichten": {
      "description": "Für Produkte im TikTok Shop gelten dieselben Pflichten wie in jedem Online-Shop, und zwar vor dem ersten Verkauf.",
      "checklist": [
        "LUCID: registrieren und Verpackungen bei einem dualen System beteiligen, bevor die erste befüllte Verpackung an Privatkunden geht",
        "Elektrogeräte: Registrierung bei der stiftung ear (WEEE-Nummer) vor dem ersten Angebot",
        "Batterien/Akkus (auch eingebaut): Registrierung bei der stiftung ear",
        "Kosmetik: CPNP-Meldung, Sicherheitsbewertung, verantwortliche Person",
        "Lebensmittel/Nahrungsergänzung: Registrierung bei der Lebensmittelüberwachung",
        "GPSR: Hersteller bzw. verantwortliche Person in der EU, Kontaktdaten und Sicherheitsinformationen im Angebot"
      ],
      "externalLinks": [
        { "label": "LUCID Verpackungsregister", "url": "https://lucid.verpackungsregister.org" },
        { "label": "stiftung ear", "url": "https://www.stiftung-ear.de" },
        { "label": "Ratgeber: LUCID anmelden", "url": "https://gruenderx.de/ratgeber/lucid-verpackungsregister-anmelden" }
      ],
      "warning": "Ohne Registrierung dürfen betroffene Produkte nicht angeboten werden, das gilt unabhängig von der Plattform."
    },
    "seller-center": {
      "description": "Registrierung im TikTok Shop Seller Center mit den Unternehmensdaten aus Gewerbeanmeldung und Fragebogen. Name, Anschrift und Steuernummern müssen exakt übereinstimmen.",
      "checklist": [
        "Gewerbeschein als PDF",
        "Steuernummer (e.K./GbR: plus USt-IdNr; UG/GmbH: Handelsregisternummer)",
        "Ausweis: Reisepass, Personalausweis oder unbefristeter Aufenthaltstitel, kein Führerschein",
        "Adressnachweis: z. B. Strom-, Gas-, Wasser-, Handy- oder Internetrechnung",
        "Geschäftskonto (IBAN auf deinen Namen)",
        "Rücksende- und Lageradresse",
        "Impressumsangaben"
      ],
      "externalLinks": [
        { "label": "TikTok Shop Seller Center DE", "url": "https://seller-de.tiktok.com" }
      ]
    },
    "affiliate": {
      "description": "Creator bewerben deine Produkte gegen Provision, für dich Betriebsausgaben. Bist du selbst Creator, sind deine Provisionen Betriebseinnahmen; Gratis-Samples, die du behältst, zählen mit dem üblichen Endpreis abzüglich üblicher Rabatte.",
      "checklist": [
        "Provisionssatz je Produkt festlegen und mit der Marge abgleichen",
        "Samples an Creator dokumentieren",
        "Als Creator: jede Provision und jedes Sample aufzeichnen",
        "Werbung im Video kennzeichnen"
      ],
      "externalLinks": [
        { "label": "Gratis: PR-Paket-Rechner", "url": "https://gruenderx.de/pr-paket-rechner" },
        { "label": "Finanzamt Hessen: Leitfaden Influencer (Juni 2026)", "url": "https://finanzamt.hessen.de/sites/finanzamt.hessen.de/files/2026-07/leitfaden_zur_besteuerung_von_influencerinnen_und_influencern.pdf" }
      ]
    },
    "meldung-oss": {
      "description": "Nach dem Plattformen-Steuertransparenzgesetz meldet TikTok Verkäufer an das Bundeszentralamt für Steuern, ausgenommen ist nur, wer im Jahr weniger als 30 Verkäufe und zusammen weniger als 2.000 € erzielt. Verkaufst du an Privatkunden im EU-Ausland und überschreitest EU-weit 10.000 € im Jahr, gilt die Umsatzsteuer des Ziellands, dann nutzt du das OSS-Verfahren.",
      "externalLinks": [
        { "label": "PStTG § 4", "url": "https://www.gesetze-im-internet.de/psttg/__4.html" },
        { "label": "Ratgeber: OSS-Anmeldung", "url": "https://gruenderx.de/ratgeber/oss-anmeldung" }
      ]
    },
    "buchhaltung": {
      "description": "Plattform-Abrechnungen zeigen Umsatz, Gebühren und Provisionen zusammen. Für die Buchhaltung trennst du sie: Umsatz als Erlös, TikTok-Gebühren und Affiliate-Provisionen als Ausgaben.",
      "checklist": [
        "Abrechnungen monatlich herunterladen und ablegen",
        "Erlöse, Gebühren und Provisionen getrennt buchen",
        "Bei Regelbesteuerung: Voranmeldung fristgerecht",
        "Jahresende: Anlage EÜR und Anlage G"
      ]
    }
  },
  "amex-us-beantragen": {
    "voraussetzungen-check": {
      "checklist": [
        "Prüfen, ob deine deutsche Amex seit mindestens 3 Monaten aktiv und sauber bezahlt ist",
        "Entscheiden: Erst private US-Amex über Global Transfer (schnellster Start aus Deutschland) oder zusätzlich später US-Business-Amex",
        "Einstiegskarte festlegen: Oft reicht die US Amex Gold als erster Baustein (4x Punkte auf Restaurants weltweit, 0 % Fremdwährungsgebühr)",
        "Reisepass griffbereit halten (wird für Bank- und Identitätsprüfung gebraucht)"
      ],
      "extendedNotes": [
        "Stand November 2026: Erst Adresse, Utility-Nachweis, US-Telefonnummer und Bankkonto klären, danach den Antrag stellen.",
        "Keine Steuer- oder Rechtsberatung: Konditionen, Boni und Prüfregeln der US-Banken und von American Express können sich jederzeit ändern."
      ]
    },
    "us-wohnadresse": {
      "checklist": [
        "Echte US-Wohnadresse buchen (z. B. über Cloud Residence, ca. 300 € im Quartal)",
        "Sicherstellen, dass eine Utility-Rechnung / ein Adressnachweis auf deinen Namen und diese US-Adresse verfügbar ist",
        "Alternativ: US-Mobilfunkrechnung (z. B. Tello) auf exakt diese US-Adresse ausstellen lassen",
        "Exakte Schreibweise (Straße, Apartment/Unit, ZIP-Code) überall einheitlich verwenden"
      ],
      "warning": "Viele günstige Briefkasten-Adressen sind als CMRA (Commercial Mail Receiving Agency) markiert und führen bei US-Banken oder Amex direkt zu Rückfragen oder Ablehnung.",
      "extendedNotes": [
        "Cloud Residence kostet rund 300 € im Quartal und liefert in der Regel auch den passenden Adressnachweis (Utility-Bill).",
        "Post-Weiterleitung für die physische US-Kreditkarte vorher klären, damit die Karte sicher bei dir in Deutschland ankommt."
      ]
    },
    "us-telefonnummer-tello": {
      "checklist": [
        "US-Mobilfunktarif bei Tello mit eSIM auswählen",
        "US-Adresse aus Schritt 2 als Rechnungsadresse hinterlegen (dient ggf. zusätzlich als Adressnachweis)",
        "eSIM auf dem Smartphone aktivieren und Wi-Fi Calling einschalten, damit US-Anrufe in Deutschland ankommen",
        "Testanruf und Test-SMS von einer zweiten Nummer durchführen, bevor du den Amex-Antrag abschickst"
      ],
      "warning": "Nutze keine reine VoIP-Nummer: Amex ruft regelmäßig aktiv an und schickt Verifizierungs-SMS. Wenn du den Anruf nicht annehmen kannst, hängt der Antrag.",
      "externalLinks": [
        { "label": "Tello (US eSIM)", "url": "https://tello.com" }
      ],
      "extendedNotes": [
        "Bei Tello aktivierst du Wi-Fi Calling (WLAN-Anrufe) auf dem iPhone oder Android-Gerät. So nimmst du US-Anrufe direkt aus Deutschland an."
      ]
    },
    "us-bankkonto": {
      "description": "Für Rückzahlungen (ACH) und mögliche Bankprüfungen brauchst du als Non-Resident ein US-Bankkonto. Hier gibt es zwei Wege mit klar unterschiedlichem Risiko: Wise ist die schnelle Risiko-Abkürzung, eine echte US-Filialbank wie Chase oder Bank of America der sichere Weg.",
      "checklist": [
        "Risiko ehrlich abwägen: Wise USD Account vs. echtes US-Filialbankkonto",
        "Wenn du den sicheren Weg gehst: Filialtermin bei Chase oder Bank of America in den USA einplanen",
        "Für den Filialbesuch mitnehmen: gültigen Reisepass (ggf. zweite ID / beglaubigte Kopie), US-Adresse, Utility-Nachweis und Tello-Nummer",
        "Erste kleine Einzahlung auf das US-Konto buchen, damit das Konto aktiv und mit Routing-/Kontonummer einsatzbereit ist"
      ],
      "warning": "Praxis-Warnung zu Wise: Du kannst es mit Wise versuchen. Kommt keine Bankprüfung von Amex, hast du Glück. Kommt jedoch eine Rückfrage bzw. Verifizierung deines US-Bankkontos, scheitert Wise in der Regel und der Antrag ist durch. Auf der sicheren Seite bist du nur mit einer echten US-Filialbank (z. B. Chase oder Bank of America) per Filialbesuch vor Ort.",
      "extendedNotes": [
        "Chase und Bank of America eröffnen Konten für Non-Residents grundsätzlich nur mit persönlichem Filialbesuch in den USA und gültigem Reisepass.",
        "Fintechs ohne eigene Filiale werden von US-Kartenherausgebern bei manuellen Bankprüfungen deutlich häufiger abgelehnt."
      ]
    },
    "cra-und-nachweise": {
      "description": "US-Kartenanbieter prüfen Identität, Adresse und ggf. Einträge bei US-Auskunfteien (Credit Reporting Agencies / CRA). Halte alle Nachweise konsistent bereit und prüfe aktuelle CRA-Anforderungen direkt vor dem Antrag.",
      "checklist": [
        "Reisepass-Scan, Utility-Bill und US-Banknachweis in einem Ordner griffbereit ablegen",
        "Prüfen, ob Name und US-Adresse in allen Dokumenten zeichengenau übereinstimmen",
        "Hinweis zu CRA (Credit Reporting Agencies): Anforderungen je nach persönlicher Ausgangslage (mit/ohne ITIN, Global Transfer) vor dem Antrag aktuell prüfen"
      ],
      "extendedNotes": [
        "Ehrlicher Stand-Hinweis: Einzelne CRA-Regeln und interne Prüfkriterien der Auskunfteien (Experian, Equifax, TransUnion) ändern sich laufend. Wir nennen hier bewusst nur die belegten Pflicht-Bausteine und keine pauschale Zusage."
      ]
    },
    "global-transfer-antrag": {
      "description": "Über Amex Global Transfer nutzt American Express deine bestehende deutsche Amex-Kundenhistorie als Vertrauensbasis für deine erste private US-Amex direkt aus Deutschland heraus.",
      "checklist": [
        "Auf americanexpress.com (US-Seite) die gewünschte Einstiegskarte wählen (oft US Amex Gold)",
        "Im Antragsprozess mit deinem bestehenden deutschen Amex-Login anmelden (Global Card Relationship)",
        "Deine US-Wohnadresse, deine Tello-US-Telefonnummer und deine US-Bankverbindung (ACH) angeben",
        "Einkommen realistisch in USD umgerechnet angeben und Antrag absenden"
      ],
      "fields": [
        { "name": "de_amex_seit", "label": "Deutsche Amex aktiv seit (Monat/Jahr)" },
        { "name": "ziel_karte", "label": "Gewünschte erste US-Karte (z. B. US Amex Gold)" },
        { "name": "bank_weg", "label": "Gewählter Bankweg (Chase / BoA / Wise-Risiko)" }
      ],
      "externalLinks": [
        { "label": "American Express US: Global Card Relationship", "url": "https://www.americanexpress.com/us/credit-cards/features-benefits/us-newcomers/" }
      ]
    },
    "amex-verifizierungsanruf": {
      "description": "Nach dem Antrag ruft Amex regelmäßig an oder bittet um Rückruf zur Identitäts- und Adressprüfung. Genau dafür hast du die Tello-eSIM eingerichtet.",
      "checklist": [
        "Tello eSIM mit aktiviertem Wi-Fi Calling eingeschaltet lassen",
        "Reisepass, US-Adresse (inkl. ZIP), Utility-Bill und Daten deiner deutschen Amex beim Telefonat bereithalten",
        "Rückfragen ruhig und konsistent beantworten (Adresse, bestehende deutsche Karte, Telefonnummer)",
        "Nach Genehmigung Versand an deine US-Adresse und Weiterleitung bestätigen"
      ],
      "extendedNotes": [
        "Amex will vor allem sicherstellen, dass hinter dem Antrag wirklich du steckst und deine US-Adresse sowie Telefonnummer erreichbar sind."
      ]
    },
    "punkte-strategie-de-us": {
      "description": "Sobald die private US-Amex aktiv ist, nutzt du die Vorteile direkt im Alltag in Deutschland und auf Reisen.",
      "checklist": [
        "US-Karte in Deutschland bei Restaurants einsetzen: 4x Punkte pro Dollar (z. B. US Amex Gold) bei 0 % Fremdwährungsgebühr",
        "Bis zu zweimal im Jahr deine deutschen Membership-Rewards-Punkte über den Amex-Support in dein US-Punktekonto übertragen (besserer Wechselkurs)",
        "Vor jeder Einlösung Transferpartner vergleichen: u. a. 1:1 bzw. deutlich bessere Kurse zu Hilton Honors, Avios (British Airways, Iberia, Qatar Airways) und weiteren Premium-Programmen",
        "Karten-Ausgaben monatlich per US-Bankkonto vollständig ausgleichen, damit keine US-Zinsen anfallen"
      ],
      "extendedNotes": [
        "Rechenbeispiel ohne Garantie: Schon die US Amex Gold ist ein starker Start. Wer über Zeit mehrere US-Karten-Boni sinnvoll kombiniert, kann Größenordnungen um 500.000 Punkte erreichen (je nach Route und Verfügbarkeit grob vier Business-Class-Flüge).",
        "Keine Steuerberatung: Die steuerliche Behandlung von Punkten bei privater vs. geschäftlicher Nutzung klärst du im Einzelfall mit deinem Steuerberater."
      ]
    },
    "us-business-amex": {
      "description": "Nach dem privaten Start kommt oft die Frage nach einer US-Business-Amex. Hier gelten strengere Voraussetzungen als bei privaten Global-Transfer-Karten.",
      "checklist": [
        "Prüfen, ob deine US-Entity (z. B. US-LLC) samt EIN sauber steht und aktiv Umsätze hat",
        "Erste 3 bis 6 Monate saubere Zahlungshistorie auf der privaten US-Amex aufbauen",
        "Prüfen, welche Identifikationsnummer verlangt wird (ITIN/SSN + Personal Guarantee bei Amex Business Cards; reine EIN-only-Alternativen ohne Personal Guarantee sind z. B. Mercury IO oder Ramp)",
        "Geschäftliche und private Ausgaben sauber trennen (eigene US-Business-Bankverbindung für die LLC)"
      ],
      "warning": "US-Business-Karten von Amex verlangen in der Regel eine persönliche Haftung (Personal Guarantee) und passende US-Daten. Wenn du zunächst nur mit einer US-LLC und EIN ohne ITIN starten willst, schau dir parallel unseren US-Kreditkarten-Vergleich (Mercury IO / Ramp) an.",
      "externalLinks": [
        { "label": "US-Kreditkarten-Vergleich im Cockpit öffnen", "url": "https://gruenderx.de/cockpit/us-kreditkarten" }
      ]
    }
  }
};
