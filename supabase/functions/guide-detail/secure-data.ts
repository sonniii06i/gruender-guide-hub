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
        ".de-Domain bei einem Registrar deiner Wahl sichern (z. B. IONOS, INWX, united-domains, Cloudflare Registrar)",
        ".com dazu, wenn du später ins Ausland willst",
        ".shop oder .store nur, wenn die .de vergeben ist, Kunden tippen meist .de",
        "Instagram-, TikTok- und ggf. Pinterest-Handle mit demselben Namen anlegen",
        "Markenrecherche im DPMAregister und bei EUIPO eSearch, bevor du Logo und Verpackung druckst",
        "Domain auf dich oder die Firma registrieren, nicht auf Agentur oder Freelancer"
      ],
      "externalLinks": [
        {
          "label": "→ Marken-/Domain-Check öffnen",
          "url": "/cockpit/check"
        },
        {
          "label": "IONOS (Anbieterprofil)",
          "url": "/anbieter/ionos"
        },
        {
          "label": "INWX (Anbieterprofil)",
          "url": "/anbieter/inwx"
        },
        {
          "label": "united-domains (Anbieterprofil)",
          "url": "/anbieter/united-domains"
        },
        {
          "label": "Cloudflare Registrar (Anbieterprofil)",
          "url": "/anbieter/cloudflare-registrar"
        },
        {
          "label": "DPMA: Marke anmelden",
          "url": "https://www.dpma.de/marken/anmeldung/index.html"
        },
        {
          "label": "→ Guide: Marke anmelden",
          "url": "/guides/marke-anmelden"
        }
      ],
      "extendedNotes": [
        "Domain selbst halten statt bei Shopify kaufen: Bei einem externen Registrar bleibt sie portabel, wenn du später das Shopsystem wechselst. Bei Shopify gekaufte Domains lassen sich zwar übertragen, der Umzug ist aber ein Extra-Schritt.",
        "Die DPMA-Anmeldung kostet elektronisch 290 € für bis zu drei Klassen, jede weitere Klasse 100 € (DPMA-Gebührenübersicht, Stand 07.12.2026). Eine Marke brauchst du nicht für Shopify selbst, aber spätestens für Amazon Brand Registry und gegen Nachahmer."
      ]
    },
    "shopify-account": {
      "checklist": [
        "Mit Business-E-Mail registrieren, nicht mit der privaten Adresse",
        "Land und Währung beim Start richtig setzen (Deutschland, EUR)",
        "Sprache Deutsch, weitere Sprachen später über Shopify Markets",
        "Zwei-Faktor-Authentifizierung sofort aktivieren",
        "Store-Name kann später geändert werden, die myshopify.com-Adresse nicht",
        "Plan erst wählen, wenn Theme, Produkte, Rechtstexte, Versand und Zahlung stehen"
      ],
      "externalLinks": [
        {
          "label": "Bei Shopify registrieren",
          "url": "https://shopify.pxf.io/9VELRQ"
        }
      ],
      "extendedNotes": [
        "Testphase laut Shopify-Preisseite: 3 Tage kostenlos, danach 1 € pro Monat für 3 Monate, ohne Kreditkarte beim Start. Das ist ein Einführungsangebot und kann sich ändern; maßgeblich ist, was dir beim Anlegen angezeigt wird (Stand 07.12.2026).",
        "In der Testphase ist der Shop im Privatmodus oder der Checkout inaktiv. Den Privatmodus kannst du abschalten, der Checkout bleibt laut Shopify-Hilfe aber inaktiv, bis du einen Plan wählst.",
        "Verlängern lässt sich die Testphase laut Shopify nicht. Plane die Einrichtung also so, dass du in den günstigen Monaten fertig wirst.",
        "Selbst machen oder abgeben: Ein Standard-Shop mit Gratis-Theme ist für Einsteiger in einigen Arbeitstagen machbar. Shopify-Agenturen und Freelancer findest du im Shopify-Partnerverzeichnis; lass dir vor Auftrag ein Festpreisangebot mit Liste der Seiten, Apps und Übergabe (Admin-Zugang auf dich) geben."
      ]
    },
    "plan-wahl": {
      "extendedNotes": [
        "Rechenbeispiel Basic gegen Grow: Grow kostet bei jährlicher Zahlung 52 € im Monat mehr und spart 0,3 Prozentpunkte bei Shopify Payments. Das gleicht sich erst ab rund 17.000 € Kartenumsatz im Monat aus (52 € ÷ 0,003). Vorher ist Basic günstiger, außer du brauchst Funktionen aus Grow.",
        "Jährlich zahlen spart bei Basic 9 € im Monat (27 € statt 36 €). Lohnt sich, wenn du sicher bist, dass der Shop das Jahr läuft.",
        "Die Zusatz-Transaktionsgebühr fällt nur an, wenn du Zahlungen über einen Drittanbieter statt Shopify Payments abwickelst. Bei 10.000 € Monatsumsatz über einen Drittanbieter sind das im Basic-Plan 200 € zusätzlich.",
        "Shopify Plus (ab 2.100 €/Monat) ist für Händler mit Großhandel, mehreren Shops oder eigenem Checkout-Code gedacht, nicht für den Start.",
        "Preise ohne USt. Prüf vor dem Abschluss die aktuelle Preisseite, Shopify ändert Tarife und Namen (der frühere Plan \"Shopify\" heißt heute \"Grow\")."
      ],
      "description": "Plan erst wählen, wenn der Shop fertig ist. Preise laut Shopify-Preisseite (Stand 07.12.2026): Basic 27 €/Monat bei jährlicher Zahlung bzw. 36 € monatlich, Grow 79 €/105 €, Advanced 289 €/384 €, Plus ab 2.100 €/Monat. Shopify Payments kostet online bei Standardkarten 2,1 % + 0,30 € (Basic), 1,8 % + 0,30 € (Grow) und 1,6 % + 0,30 € (Advanced). Nutzt du einen externen Zahlungsanbieter statt Shopify Payments, kommt eine Transaktionsgebühr von 2 % (Basic), 1 % (Grow) bzw. 0,6 % (Advanced) dazu.",
      "externalLinks": [
        {
          "label": "Shopify Preise (offiziell)",
          "url": "https://www.shopify.com/de/preise"
        },
        {
          "label": "Shopify (Anbieterprofil)",
          "url": "/anbieter/shopify"
        },
        {
          "label": "Shopify Payments (Anbieterprofil)",
          "url": "/anbieter/shopify-payments"
        },
        {
          "label": "→ Shop-System-Vergleich",
          "url": "/tools/vergleich-shop"
        }
      ]
    },
    "settings": {
      "checklist": [
        "Einstellungen → Allgemein: Firmenname, Anschrift, Kontakt-E-Mail, USt-IdNr. (erscheinen auf Rechnungen und im Impressum)",
        "Einstellungen → Steuern und Zölle: Deutschland als Steuerregion, Preise inkl. USt anzeigen",
        "Produkte mit 7 % (z. B. Bücher, viele Lebensmittel) über Steuer-Overrides oder Produktkategorie richtig zuordnen, Standard ist 19 %",
        "Kleinunternehmer nach § 19 UStG: Steuererhebung deaktivieren und Hinweis auf Rechnungen setzen",
        "Einstellungen → Märkte: nur Länder aktivieren, in die du wirklich lieferst",
        "Einstellungen → Versand und Zustellung: Versandzonen und Preise anlegen",
        "Einstellungen → Kundenkonten: Gastbestellung erlauben",
        "Einstellungen → Benachrichtigungen: Bestellbestätigung und Versandmail auf Deutsch prüfen",
        "Einstellungen → Checkout: Pflichtfelder, Telefonnummer optional, Express-Checkout aktiv",
        "Ab mehr als 10.000 € Fernverkäufen an Privatkunden in andere EU-Länder: Steuersätze der Zielländer aktivieren und OSS beim BZSt nutzen"
      ],
      "externalLinks": [
        {
          "label": "Shopify-Hilfe: Steuern in der EU",
          "url": "https://help.shopify.com/de/manual/taxes/eu"
        },
        {
          "label": "Shopify-Hilfe: Shopify Tax",
          "url": "https://help.shopify.com/de/manual/taxes/shopify-tax"
        },
        {
          "label": "BZSt: One-Stop-Shop (OSS)",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html"
        },
        {
          "label": "→ Guide: OSS-Anmeldung",
          "url": "/guides/oss-anmeldung"
        },
        {
          "label": "→ Ratgeber: OSS-Anmeldung",
          "url": "/ratgeber/oss-anmeldung"
        }
      ],
      "warning": "Shopify Tax ist kein reines US-Feature mehr: Es berechnet auch EU- und UK-Steuern. Laut Shopify ist es kostenlos, bis dein Shop 100.000 € Gesamtumsatz erreicht hat; danach kostet es 0,25 % je Bestellung in Regionen mit aktivierter Steuererhebung (Basic, Grow, Advanced), höchstens 0,99 € je Bestellung (Stand 07.12.2026). Wer nur in Deutschland verkauft, kommt mit den normalen Steuereinstellungen aus. Prüf vor dem Einschalten, ob du die Funktion brauchst.",
      "extendedNotes": [
        "Steuersätze: 19 % ist der Regelsatz, 7 % gilt nur für die Waren in Anlage 2 zum UStG (u. a. viele Lebensmittel, Bücher). Im Zweifel vor dem Launch mit dem Steuerberater klären, eine falsche Einordnung musst du nachzahlen.",
        "Kleinunternehmer (§ 19 UStG): keine USt auf Rechnungen, dafür kein Vorsteuerabzug. Sobald du Waren in andere EU-Länder verkaufst, prüf die Regeln für Fernverkäufe; die Kleinunternehmerregel gilt nur für Umsätze im Inland bzw. mit gesondertem EU-Verfahren.",
        "10.000-€-Schwelle (§ 3c Abs. 4 UStG): Liegen deine Fernverkäufe an Privatkunden in andere EU-Länder im Vorjahr und im laufenden Jahr bei höchstens 10.000 €, rechnest du mit deutscher USt. Darüber gilt die USt des Ziellands. Das OSS-Verfahren ist dann der Weg, diese USt zentral beim BZSt zu melden, statt dich in jedem Land zu registrieren. Die Meldung ist quartalsweise.",
        "Selbst machen oder abgeben: Die Grundeinstellungen schaffst du selbst. Für OSS und die Buchung der Shopify-Auszahlungen lohnt sich ein Steuerberater mit E-Commerce-Erfahrung oder ein Tool wie Taxdoo oder hellotax (siehe Anbieterprofile)."
      ],
      "description": "Firmendaten, Steuern, Märkte, Versand, Kundenkonten, Benachrichtigungen und Checkout. Für einen reinen Deutschland-Shop reichen die normalen Steuereinstellungen. Shopify Tax kann auch EU-Steuern berechnen, ist bis 100.000 € Gesamtumsatz kostenlos und danach kostenpflichtig."
    },
    "theme-wahl": {
      "checklist": [
        "Mit einem kostenlosen Shopify-Theme starten (z. B. Dawn oder ein anderes Gratis-Theme aus dem Theme Store)",
        "Im Theme Store nach Branche filtern und die Demo am Handy ansehen",
        "Premium-Theme nur, wenn du eine konkrete Funktion brauchst, die das Gratis-Theme nicht hat (z. B. Mega-Menü, Lookbook)",
        "Vor dem Kauf eines Premium-Themes prüfen: letztes Update, Support-Bewertungen im Theme Store, Ladezeit der Demo",
        "Page Builder (PageFly, GemPages u. a.) erst, wenn das Theme an Grenzen stößt"
      ],
      "externalLinks": [
        {
          "label": "Shopify Theme Store",
          "url": "https://themes.shopify.com"
        }
      ],
      "description": "Kostenlose Themes reichen für die meisten Starts. Ein Premium-Theme lohnt sich nur für eine bestimmte Funktion, die du sonst per App nachrüsten müsstest."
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
        "Hero-Bild in hoher Auflösung, aber komprimiert hochladen (Shopify liefert Bilder automatisch in passender Größe aus)",
        "Überschrift: was du verkaufst und für wen, in einem Satz",
        "Ein Button mit klarem Ziel (z. B. zur Bestseller-Kollektion)",
        "Darunter: Bestseller oder Neuheiten als Produktliste",
        "Versand, Rückgabe und Zahlarten kurz sichtbar machen",
        "Bewertungen erst einbauen, wenn es echte gibt, keine Platzhalter-Sterne",
        "Newsletter-Anmeldung mit Double-Opt-in; ein Rabatt als Anreiz ist erlaubt, aber dann auch einlösen können"
      ],
      "description": "Startseite oben: Hero, Produktliste, Vertrauenssignale. Ziel ist, dass ein Besucher in wenigen Sekunden versteht, was du verkaufst."
    },
    "theme-footer-mobile": {
      "checklist": [
        "Footer: Impressum, AGB, Widerrufsbelehrung, Datenschutz, Versand- und Zahlungsinfos verlinken",
        "Kontakt und Cookie-Einstellungen im Footer erreichbar machen",
        "Zahlarten-Symbole nur für Zahlarten zeigen, die wirklich aktiv sind",
        "Im Theme-Editor die Mobilansicht jeder Seite durchklicken",
        "Buttons und Links am Handy gut tippbar",
        "Menü am Handy: alle Kategorien erreichbar",
        "Ladezeit mit PageSpeed Insights prüfen"
      ],
      "warning": "Footer-Pflicht-Links können erst nach Rechtstexte-Step (eRecht24/IT-Recht-Kanzlei) final eingebunden werden, Platzhalter setzen.",
      "description": "Footer mit allen Pflichtlinks und ein Durchgang durch die Mobilansicht. Ein Großteil der Shop-Besuche kommt vom Handy, deshalb dort zuerst testen."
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
        "Kollektionen: eine für alle Produkte, eine für Bestseller oder Neuheiten und je Produktgruppe eine eigene. Automatische Kollektionen nach Tags sparen Pflege.",
        "Bilder: Dateiname und Alt-Text beschreiben, was zu sehen ist. Das hilft der Bildersuche und der Barrierefreiheit.",
        "Texte kannst du mit KI vorschreiben, musst sie aber selbst prüfen: Werbeaussagen (z. B. Gesundheits- oder Umweltversprechen) brauchen einen Beleg, sonst drohen Abmahnungen.",
        "Barcode (EAN/GTIN) brauchst du für Marktplätze und Google Shopping. Offizielle GTINs gibt es bei GS1 Germany: SmartStarter10 mit 10 GTINs für 60 € im Jahr (für Firmen bis 250.000 € Jahresumsatz), GS1 Complete ab 160 € im Jahr plus ab 250 € einmalig für 1.000 GTINs (GS1-Preisseite, Stand 07.12.2026).",
        "GPSR: Für Verbraucherprodukte gehören Hersteller- bzw. Verantwortlichen-Angaben und nötige Warnhinweise auch in den Online-Shop. Details im GPSR-Ratgeber."
      ],
      "description": "Bei <20 SKUs: manuell anlegen (Title, Description, Bilder, Varianten, Preise, Inventar). Bei 50+: CSV-Import. Pflicht-Felder: Title, Description, mindestens 1 Bild, Preis, SKU, Barcode (bei FBA), Gewicht (für Versand-Calc).",
      "externalLinks": [
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
        },
        {
          "label": "→ Ratgeber: GPSR für Händler",
          "url": "/ratgeber/gpsr-verordnung-haendler"
        }
      ]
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
        "Domain bei einem externen Registrar halten und nur die DNS-Einträge auf Shopify zeigen lassen. So bleibt die Domain portabel.",
        "Shopify zeigt dir im Admin unter Einstellungen → Domains die genauen DNS-Einträge (A-Eintrag und CNAME). Trag genau diese ein, nicht Werte aus alten Anleitungen.",
        "Mail-Einträge (MX, SPF, DKIM) beim Umstellen nicht löschen, sonst kommen deine E-Mails nicht mehr an.",
        "Die Domain kannst du schon während der Einrichtung verbinden. Verkaufen kannst du erst, wenn ein Plan gewählt ist, weil der Checkout bis dahin inaktiv ist."
      ],
      "description": "Statt deine-marke.myshopify.com läuft der Shop unter deiner eigenen Domain. Du trägst bei deinem Registrar die DNS-Einträge ein, die Shopify dir anzeigt, und setzt die Domain als Hauptdomain."
    },
    "zahlung": {
      "checklist": [
        "Shopify Payments aktivieren (Karten, Apple Pay, Google Pay); Identitäts- und Firmendaten bereithalten",
        "PayPal anbinden (eigenes PayPal-Geschäftskonto nötig)",
        "Klarna prüfen: läuft je nach Land über Shopify Payments oder eigenen Klarna-Vertrag",
        "Weitere Zahlarten nur, wenn deine Zielgruppe sie nutzt",
        "Gebühren je Zahlart in eine Tabelle schreiben und in die Preiskalkulation übernehmen",
        "Auszahlungsrhythmus und Konto in Shopify Payments prüfen"
      ],
      "extendedNotes": [
        "Shopify Payments: online 2,1 % + 0,30 € im Basic-Plan, internationale Karten 3,2 % + 0,30 € (Shopify-Preisseite, Stand 07.12.2026).",
        "Externe Zahlungsanbieter statt Shopify Payments kosten zusätzlich die Shopify-Transaktionsgebühr (Basic 2 %). Prüf deshalb, ob eine Zahlart innerhalb von Shopify Payments angeboten wird, bevor du einen eigenen Vertrag schließt. PayPal ist ein Sonderfall; was Shopify dafür berechnet, zeigt der Admin bei der Aktivierung.",
        "Die Prüfung von Shopify Payments kann Rückfragen auslösen. Halte Ausweis, Handelsregisterauszug (bei GmbH/UG) und Geschäftskonto bereit.",
        "Anbieter zum Vergleichen: Shopify Payments, PayPal, Klarna, Mollie, Stripe (siehe Anbieterprofile). Gebühren immer auf der Preisseite des Anbieters prüfen."
      ],
      "description": "Shopify Payments für Karten und Wallets, dazu PayPal und je nach Zielgruppe Rechnung oder Ratenkauf. Jede Zahlart hat eigene Gebühren, die gehören in deine Preiskalkulation.",
      "externalLinks": [
        {
          "label": "Shopify Payments (Anbieterprofil)",
          "url": "/anbieter/shopify-payments"
        },
        {
          "label": "PayPal (Anbieterprofil)",
          "url": "/anbieter/paypal"
        },
        {
          "label": "Klarna (Anbieterprofil)",
          "url": "/anbieter/klarna"
        },
        {
          "label": "Mollie (Anbieterprofil)",
          "url": "/anbieter/mollie"
        },
        {
          "label": "Stripe (Anbieterprofil)",
          "url": "/anbieter/stripe"
        }
      ]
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
          "label": "IT-Recht Kanzlei (Anbieterprofil)",
          "url": "/anbieter/it-recht-kanzlei"
        },
        {
          "label": "Händlerbund (Anbieterprofil)",
          "url": "/anbieter/haendlerbund"
        },
        {
          "label": "eRecht24 (Anbieterprofil)",
          "url": "/anbieter/erecht24"
        },
        {
          "label": "Trusted Shops (Anbieterprofil)",
          "url": "/anbieter/trusted-shops"
        }
      ],
      "warning": "Kopierte oder selbst gebastelte Rechtstexte sind ein häufiger Abmahngrund. Nutze Texte von einem Anbieter, der sie bei Gesetzesänderungen aktualisiert und für Fehler haftet, und binde sie so ein, dass Updates automatisch übernommen werden.",
      "description": "Impressum, AGB, Widerruf, Datenschutz, Versand, Zahlung. Ohne diese 6 Pflichttexte: hohes Abmahnrisiko.",
      "extendedNotes": [
        "Selbst machen oder abgeben: Rechtstexte-Pakete für Online-Shops gibt es u. a. bei IT-Recht Kanzlei, Händlerbund, eRecht24 und Trusted Shops. Vergleich nach: Haftungsübernahme, automatische Aktualisierung per Shopify-App oder Schnittstelle, Abdeckung für Marktplätze (Amazon, eBay, Kaufland) im selben Paket, Abmahnschutz bzw. Hilfe im Abmahnfall.",
        "Preise ändern sich und hängen vom Paket ab. Prüf die aktuelle Preisseite des Anbieters und ob Marktplatz-Texte extra kosten.",
        "Barrierefreiheitsstärkungsgesetz (BFSG): Online-Shops für Verbraucher fallen grundsätzlich darunter. Kleinstunternehmen, die Dienstleistungen anbieten, sind nach § 3 Abs. 3 BFSG ausgenommen; Kleinstunternehmen sind laut § 2 Nr. 17 BFSG Firmen mit weniger als zehn Beschäftigten und höchstens 2 Mio. € Jahresumsatz oder Jahresbilanzsumme."
      ]
    },
    "lucid": {
      "externalLinks": [
        {
          "label": "LUCID Verpackungsregister (Registrierung)",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "ZSVR: Verpackungsrecht-Durchführungsgesetz",
          "url": "https://www.verpackungsregister.org/stiftung-und-behoerde/verpackungsrecht-durchfuehrungsgesetz"
        },
        {
          "label": "Lizenzero (Anbieterprofil)",
          "url": "/anbieter/lizenzero"
        },
        {
          "label": "Reclay (Anbieterprofil)",
          "url": "/anbieter/reclay"
        },
        {
          "label": "Der Grüne Punkt (Anbieterprofil)",
          "url": "/anbieter/der-gruene-punkt"
        },
        {
          "label": "Zentek (Anbieterprofil)",
          "url": "/anbieter/zentek"
        },
        {
          "label": "→ LUCID-Anbieter vergleichen",
          "url": "/tools/vergleich-lucid"
        },
        {
          "label": "→ Ratgeber: LUCID anmelden",
          "url": "/ratgeber/lucid-verpackungsregister-anmelden"
        }
      ],
      "warning": "Seit dem 12.08.2026 gilt das Verpackungsrecht-Durchführungsgesetz (VerpackDG) statt des alten VerpackG. Die Pflichten bleiben im Kern: im LUCID-Register registrieren, Verpackungen bei einem Systembetreiber beteiligen, Mengen melden. Wer das nicht tut, darf die Ware nicht anbieten, und Marktplätze sperren Angebote ohne gültige Registrierung.",
      "description": "Bevor du die erste Ware verschickst: kostenlos im Verpackungsregister LUCID der Zentralen Stelle Verpackungsregister (ZSVR) registrieren und die Versand- und Produktverpackungen bei einem Systembetreiber beteiligen (lizenzieren). Die Mengen, die du beim System meldest, meldest du identisch auch in LUCID.",
      "checklist": [
        "In LUCID registrieren (kostenlos), Markennamen angeben",
        "Systembeteiligungsvertrag bei einem Systembetreiber oder Online-Lizenzierer abschließen",
        "Mengen schätzen: Versandkarton, Füllmaterial, Produktverpackung nach Material (Papier, Kunststoff, Glas …)",
        "Dieselben Mengen in LUCID melden wie beim System",
        "Registriernummer bei Marktplätzen hinterlegen (Amazon, Kaufland, OTTO)",
        "Zum Jahresende tatsächliche Mengen abgleichen und nachmelden"
      ],
      "extendedNotes": [
        "Kleine Mengen kosten wenig: Der Online-Lizenzierer Lizenzero zeigt im Rechner bei 0 kg einen Jahresbetrag von 25 € zzgl. USt (Servicepauschale, Stand 07.12.2026). Mit echten Mengen steigt der Preis je kg und Material. Vergleich mehrere Anbieter, die Preise unterscheiden sich je Material.",
        "Selbst machen oder abgeben: Registrierung und Mengenmeldung schaffst du selbst in unter einer Stunde. Abgeben lohnt sich erst bei vielen Verpackungsarten oder Ländern; Kaufland bietet für FR, IT und ES einen EPR-Service für 1,90 € je Produktkategorie und Monat (nur in Monaten mit Verkäufen)."
      ]
    },
    "versand": {
      "checklist": [
        "Am Anfang selbst versenden: Geschäftskundenkonto bei DHL oder einem anderen Paketdienst, dazu ein Versandtool für Etiketten",
        "Versandtools zum Vergleichen: Sendcloud, Packlink Pro oder das Geschäftskundenportal des Paketdienstes",
        "Ab einer Menge, bei der dich Packen vom Verkaufen abhält: Fulfillment-Dienstleister (3PL) anfragen",
        "Für 3PL-Angebote einholen: Einlagerung je Palette/Fach, Pick & Pack je Bestellung, Verpackungsmaterial, Retourenbearbeitung, Mindestvolumen, Vertragslaufzeit",
        "Sendungsverfolgung automatisch an Kunden schicken (Shopify-Versandbenachrichtigung)",
        "Retourenprozess festlegen: Etikett beilegen oder per Portal",
        "Versicherung: bei teurer Ware Haftungsgrenzen des Paketdienstes prüfen"
      ],
      "externalLinks": [
        {
          "label": "DHL Geschäftskunden (Anbieterprofil)",
          "url": "/anbieter/dhl-geschaeftskunden"
        },
        {
          "label": "Sendcloud (Anbieterprofil)",
          "url": "/anbieter/sendcloud"
        },
        {
          "label": "Packlink Pro (Anbieterprofil)",
          "url": "/anbieter/packlink-pro"
        },
        {
          "label": "GLS (Anbieterprofil)",
          "url": "/anbieter/gls"
        },
        {
          "label": "DPD (Anbieterprofil)",
          "url": "/anbieter/dpd"
        },
        {
          "label": "Hermes (Anbieterprofil)",
          "url": "/anbieter/hermes"
        },
        {
          "label": "byrd (Anbieterprofil)",
          "url": "/anbieter/byrd"
        },
        {
          "label": "Hive (Anbieterprofil)",
          "url": "/anbieter/hive-fulfillment"
        },
        {
          "label": "everstox (Anbieterprofil)",
          "url": "/anbieter/everstox"
        },
        {
          "label": "Amazon Multi-Channel-Versand (Anbieterprofil)",
          "url": "/anbieter/amazon-mcf"
        },
        {
          "label": "Seven Senders (Anbieterprofil)",
          "url": "/anbieter/seven-senders"
        },
        {
          "label": "→ 3PL-Vergleich",
          "url": "/tools/vergleich-3pl"
        },
        {
          "label": "→ Versand-Vergleich DE",
          "url": "/tools/vergleich-versand-de"
        },
        {
          "label": "→ Guide: Logistik und 3PL",
          "url": "/guides/logistik-3pl"
        }
      ],
      "extendedNotes": [
        "Selbst versenden oder abgeben: Rechne deine Zeit fürs Packen mit. Ein 3PL kostet je Bestellung Pick & Pack plus Lagerplatz plus Material; frag mehrere Anbieter mit denselben Zahlen an (Bestellungen pro Monat, Artikel pro Bestellung, Maße, Retourenquote), sonst sind die Angebote nicht vergleichbar.",
        "Amazon Multi-Channel-Versand (MCF) verschickt Shopify-Bestellungen aus deinem FBA-Bestand. Voraussetzung ist der Verkaufstarif Professionell bei Amazon (39 € zzgl. USt im Monat).",
        "Gutes 3PL-Angebot erkennst du an: Preisliste je Leistung statt Paketpreis ohne Aufschlüsselung, Shopify-Anbindung ohne Zusatzkosten oder mit klarem Preis, Kündigungsfrist von höchstens wenigen Monaten, Inventur und Schwund geregelt."
      ],
      "description": "Erst selbst versenden, später an einen Fulfillment-Dienstleister abgeben. Wann der Wechsel lohnt, hängt an deiner Zeit und an den Kosten je Bestellung, nicht an einer festen Bestellzahl."
    },
    "tracking": {
      "checklist": [
        "Consent-Banner mit Ablehnen-Button auf der ersten Ebene (z. B. Cookiebot, Usercentrics, CCM19, Shopify-eigenes Banner)",
        "Google Analytics 4 und Google Ads nur nach Einwilligung, Consent Mode v2 aktivieren",
        "Meta Pixel und Conversions API über den offiziellen Shopify-Kanal von Meta",
        "TikTok Pixel über die TikTok-App für Shopify",
        "Alle Dienste in der Datenschutzerklärung nennen",
        "Microsoft Clarity oder Hotjar nur, wenn du die Aufnahmen auch auswertest"
      ],
      "externalLinks": [
        {
          "label": "Cookiebot (Anbieterprofil)",
          "url": "/anbieter/cookiebot"
        },
        {
          "label": "Usercentrics (Anbieterprofil)",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "CCM19 (Anbieterprofil)",
          "url": "/anbieter/ccm19"
        },
        {
          "label": "Stape (Anbieterprofil)",
          "url": "/anbieter/stape-sgtm"
        },
        {
          "label": "Microsoft Clarity (Anbieterprofil)",
          "url": "/anbieter/microsoft-clarity"
        },
        {
          "label": "Triple Whale (Anbieterprofil)",
          "url": "/anbieter/triple-whale"
        },
        {
          "label": "Polar Analytics (Anbieterprofil)",
          "url": "/anbieter/polar-analytics"
        },
        {
          "label": "→ Tracking-Tools vergleichen",
          "url": "/tools/vergleich-tracking"
        }
      ],
      "extendedNotes": [
        "Server-seitiges Tracking (z. B. über Stape) überträgt Conversions auch, wenn der Browser Skripte blockiert. Es ersetzt die Einwilligung nicht.",
        "Analyse-Dashboards wie Triple Whale oder Polar Analytics lohnen sich erst, wenn du mehrere Werbekanäle gleichzeitig steuerst. Am Anfang reichen Shopify-Analysen und die Werbekonten selbst.",
        "Ein Consent-Banner ohne gleichwertigen Ablehnen-Button ist ein bekannter Abmahn- und Bußgeldgrund."
      ],
      "description": "Consent-Banner, GA4 mit Consent Mode v2, Meta Pixel mit Conversions API und TikTok Pixel. Erst Einwilligung, dann Tracking."
    },
    "apps-cost": {
      "checklist": [
        "E-Mail-Marketing: Shopify Email (im Plan enthalten, Kontingent prüfen), Klaviyo, Brevo, Omnisend",
        "Bewertungen: Judge.me, Loox, Okendo, Yotpo; nur echte Bewertungen von echten Käufern",
        "Gütesiegel und Käuferschutz: Trusted Shops; Kosten und Laufzeit vorher prüfen",
        "Kundenservice: Shopify Inbox (kostenlos), Gorgias, Tidio, Zendesk",
        "Retouren: Shopify-Retouren im Admin, bei vielen Retouren eigene Apps",
        "Treueprogramm und Empfehlungen: Smile.io, LoyaltyLion, ReferralCandy",
        "Abos: Recharge, Loop Subscriptions, Shopify Subscriptions",
        "Jede App mit Monatspreis in eine Liste schreiben und nach 3 Monaten prüfen, ob sie Umsatz oder Zeit bringt"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo (Anbieterprofil)",
          "url": "/anbieter/klaviyo"
        },
        {
          "label": "Brevo (Anbieterprofil)",
          "url": "/anbieter/brevo"
        },
        {
          "label": "Omnisend (Anbieterprofil)",
          "url": "/anbieter/omnisend"
        },
        {
          "label": "Judge.me (Anbieterprofil)",
          "url": "/anbieter/judge-me"
        },
        {
          "label": "Loox (Anbieterprofil)",
          "url": "/anbieter/loox"
        },
        {
          "label": "Okendo (Anbieterprofil)",
          "url": "/anbieter/okendo"
        },
        {
          "label": "Yotpo (Anbieterprofil)",
          "url": "/anbieter/yotpo"
        },
        {
          "label": "Trusted Shops (Anbieterprofil)",
          "url": "/anbieter/trusted-shops"
        },
        {
          "label": "Gorgias (Anbieterprofil)",
          "url": "/anbieter/gorgias"
        },
        {
          "label": "Tidio (Anbieterprofil)",
          "url": "/anbieter/tidio"
        },
        {
          "label": "Smile.io (Anbieterprofil)",
          "url": "/anbieter/smile-io"
        },
        {
          "label": "LoyaltyLion (Anbieterprofil)",
          "url": "/anbieter/loyaltylion"
        },
        {
          "label": "ReferralCandy (Anbieterprofil)",
          "url": "/anbieter/referralcandy"
        },
        {
          "label": "Recharge (Anbieterprofil)",
          "url": "/anbieter/recharge"
        },
        {
          "label": "Loop Subscriptions (Anbieterprofil)",
          "url": "/anbieter/loop-subscriptions"
        },
        {
          "label": "→ E-Mail-Tools vergleichen",
          "url": "/tools/vergleich-email"
        }
      ],
      "extendedNotes": [
        "App-Preise steigen oft mit Kontaktzahl oder Bestellungen. Prüf auf der Preisseite, was bei doppelter Größe passiert, bevor du dich festlegst.",
        "Jede App lädt Skripte. Deinstallierte Apps hinterlassen manchmal Code im Theme; nach dem Entfernen das Theme prüfen.",
        "Bewertungen: Gefälschte oder gekaufte Bewertungen sind nach UWG verboten. Wer mit Bewertungen wirbt, muss angeben, ob und wie er sicherstellt, dass sie von echten Käufern stammen."
      ],
      "description": "Apps summieren sich schnell. Starte mit dem, was du sofort nutzt (E-Mail, Bewertungen, Support), und prüf nach drei Monaten jede App gegen Umsatz oder gesparte Zeit."
    },
    "cro-international-buchhaltung": {
      "checklist": [
        "A/B-Tests erst, wenn genug Besucher da sind; Tools: Shoplift, Intelligems, Convert, VWO",
        "Heatmaps: Microsoft Clarity (kostenlos) oder Hotjar",
        "Shopify Markets für weitere Länder: Preise, Sprache, Währung je Markt",
        "Übersetzung: Shopify Translate & Adapt, Weglot oder Langify; Texte von Muttersprachlern prüfen lassen",
        "Buchhaltung: Shopify-Bestellungen und Auszahlungen automatisch in lexoffice, sevDesk oder über Billbee/Easybill übernehmen",
        "DATEV-Export für den Steuerberater einrichten",
        "Ladezeit: Bilder komprimieren, unnötige Apps entfernen, mit PageSpeed Insights messen",
        "Google Shopping, TikTok Shop und Instagram über die offiziellen Shopify-Kanäle anbinden"
      ],
      "externalLinks": [
        {
          "label": "Shoplift (Anbieterprofil)",
          "url": "/anbieter/shoplift"
        },
        {
          "label": "Intelligems (Anbieterprofil)",
          "url": "/anbieter/intelligems"
        },
        {
          "label": "Microsoft Clarity (Anbieterprofil)",
          "url": "/anbieter/microsoft-clarity"
        },
        {
          "label": "Hotjar (Anbieterprofil)",
          "url": "/anbieter/hotjar"
        },
        {
          "label": "Shopify Translate & Adapt",
          "url": "https://apps.shopify.com/translate-and-adapt"
        },
        {
          "label": "Weglot",
          "url": "https://www.weglot.com"
        },
        {
          "label": "DeepL Pro (Anbieterprofil)",
          "url": "/anbieter/deepl-pro"
        },
        {
          "label": "lexoffice (Anbieterprofil)",
          "url": "/anbieter/lexoffice"
        },
        {
          "label": "sevDesk (Anbieterprofil)",
          "url": "/anbieter/sevdesk"
        },
        {
          "label": "Billbee (Anbieterprofil)",
          "url": "/anbieter/billbee"
        },
        {
          "label": "Easybill (Anbieterprofil)",
          "url": "/anbieter/easybill"
        },
        {
          "label": "Google PageSpeed Insights",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "→ Buchhaltungs-Software vergleichen",
          "url": "/tools/vergleich-buchhaltung"
        },
        {
          "label": "→ Shop-Profit-Rechner",
          "url": "/tools/shop-profit-rechner"
        }
      ],
      "extendedNotes": [
        "A/B-Tests brauchen genug Traffic, sonst ist das Ergebnis Zufall. Bei wenigen hundert Besuchern pro Woche bringen Nutzer-Interviews und Heatmaps mehr.",
        "Buchhaltungs-Anbindung: Shopify-Auszahlungen enthalten Umsatz, Gebühren und Erstattungen in einer Summe. Ein Tool, das das aufschlüsselt, spart dir und dem Steuerberater Arbeit. Anbieter zum Vergleichen: lexoffice, sevDesk, Billbee, Easybill (siehe Anbieterprofile).",
        "Mehrere Länder über Shopify Markets heißt auch: Rechtstexte, Widerrufsbelehrung und Versandbedingungen je Land und Sprache."
      ],
      "description": "Wenn der Shop läuft: testen, was verkauft, weitere Länder über Shopify Markets öffnen und die Buchhaltung automatisch anbinden."
    },
    "test-bestellung": {
      "checklist": [
        "Bogus Gateway (Shopify-Testzahlung) aktivieren oder den Testmodus von Shopify Payments nutzen",
        "Erfolgreiche Testbestellung durchspielen",
        "Abgelehnte Zahlung durchspielen",
        "Bestellbestätigung und Versandmail prüfen (Posteingang und Spam)",
        "Rechnung prüfen: Firmendaten, USt, fortlaufende Nummer",
        "Eine echte Bestellung mit echter Zahlung pro Zahlart, danach erstatten",
        "Stornierung und Erstattung testen",
        "Checkout am Handy testen",
        "Testmodus wieder ausschalten"
      ],
      "warning": "Bogus Gateway nach Tests SOFORT deaktivieren. Wer das vergisst, hat einen 'Gratis-Shop' bis es jemand entdeckt.",
      "description": "Bevor du Live-Traffic auf den Shop schickst: kompletten Bestell-Flow durchspielen. Shopify hat einen 'Bogus Gateway', testet ohne echte Bezahlung. Plus: Eine ECHTE Mini-Bestellung (z.B. 1 €) mit Shopify Payments + Klarna + PayPal, sichert dass die Auszahlung läuft."
    },
    "launch": {
      "checklist": [
        "Erste Bestellungen aus dem eigenen Umfeld als Härtetest (ohne Bitte um Bewertungen gegen Gegenleistung)",
        "Werbung mit kleinem Tagesbudget testen und nach Kosten je Kauf bewerten, nicht nach Klicks",
        "Organische Inhalte auf den Kanälen deiner Zielgruppe",
        "Produktproben an Creator nur mit klarer Werbekennzeichnung",
        "Nach 4 Wochen: Kosten je Kauf, Warenkorbwert und Retourenquote auswerten"
      ],
      "description": "Kleine Tests statt großer Budgets: erst prüfen, welcher Kanal Käufe zu tragbaren Kosten bringt, dann dort erhöhen."
    }
  },
  "amazon-fba-launch": {
    "product-research": {
      "checklist": [
        "Keepa-Erweiterung installieren: Preis-, Rang- und Verkäuferverlauf jeder ASIN sehen (Saison, Preiskampf, Ausverkäufe)",
        "Mit Helium 10, Jungle Scout oder DataDive Nischen nach Nachfrage, Bewertungszahl der Top-Angebote und Preis filtern",
        "Pro Idee mindestens drei Wettbewerber-Listings zerlegen: Bewertungen (vor allem 1-3 Sterne), Bilder, Bullets, Preis",
        "Kalkulation mit dem Amazon-Umsatzrechner: Verkaufspreis − Verkaufsgebühr (je Kategorie, meist 8-15 %) − FBA-Versandgebühr − Lagergebühr − Einkauf inkl. Fracht und Zoll − Werbung",
        "Schutzrechte prüfen: Marken (DPMAregister, EUIPO eSearch) und Patente/Designs (DEPATISnet, EUIPO Designs)",
        "Kategorie-Compliance klären (Elektro, Batterien, Kosmetik, Spielzeug, Lebensmittel), bevor du bestellst",
        "Muster bei mehreren Lieferanten anfragen (siehe Schritt Sourcing)",
        "Die besten drei Ideen nach Nachfrage, Marge, Unterscheidbarkeit und Compliance-Aufwand vergleichen"
      ],
      "externalLinks": [
        {
          "label": "Amazon-Umsatzrechner (offiziell)",
          "url": "https://sellercentral-europe.amazon.com/revcalpublic"
        },
        {
          "label": "Amazon: Gebühren und Verkaufsgebühren je Kategorie",
          "url": "https://sell.amazon.de/preisgestaltung"
        },
        {
          "label": "Keepa",
          "url": "https://keepa.com"
        },
        {
          "label": "Helium 10",
          "url": "https://www.helium10.com"
        },
        {
          "label": "Jungle Scout",
          "url": "https://www.junglescout.com"
        },
        {
          "label": "DataDive",
          "url": "https://datadive.tools"
        },
        {
          "label": "Sellerboard (Gewinn-Tracking)",
          "url": "https://sellerboard.com"
        },
        {
          "label": "DPMAregister (Markensuche)",
          "url": "https://register.dpma.de/DPMAregister/marke/einsteiger"
        },
        {
          "label": "→ Marge-Tracker",
          "url": "/tools/marge-tracker"
        },
        {
          "label": "→ Ratgeber: Amazon FBA starten",
          "url": "/ratgeber/amazon-fba-starten-deutschland"
        }
      ],
      "warning": "Der häufigste teure Fehler: bestellen, weil die Idee gefällt, ohne Daten zu Nachfrage, Wettbewerb und Gebühren. Die Erstbestellung ist dann gebundenes Kapital, das sich nur mit Rabatt und Werbung wieder löst.",
      "extendedNotes": [
        "Verkaufsgebühren: Amazon nennt für die meisten Kategorien 8 % bis 15 % vom Gesamtpreis inkl. Versand, mindestens 0,30 € je Artikel; Computer und Unterhaltungselektronik z. B. 7 % (sell.amazon.de/preisgestaltung, Stand 07.12.2026). Rechne mit dem Satz deiner Kategorie, nicht mit einem Pauschalwert.",
        "Für Einsteiger einfacher: Produkte ohne Strom, Akku, Lebensmittel- oder Kosmetikrecht, klein und leicht (niedrigere FBA-Versandgebühr), kein Glas.",
        "Unterscheidung statt Kopie: Ein Bündel aus Hauptprodukt und Zubehör oder eine Verbesserung, die in den 1-3-Sterne-Bewertungen der Konkurrenz gefordert wird.",
        "Reverse-ASIN-Analyse (z. B. Helium 10 Cerebro) zeigt, über welche Suchbegriffe die Wettbewerber verkaufen. Daraus entsteht später dein Listing.",
        "Selbst machen oder abgeben: Recherche-Tools haben kostenlose Einstiegsfunktionen (Keepa-Erweiterung, Amazon-Umsatzrechner). Bezahlte Abos erst, wenn du regelmäßig recherchierst; Preise auf der Seite des Anbieters prüfen."
      ]
    },
    "brand": {
      "externalLinks": [
        {
          "label": "→ Guide: Marke anmelden",
          "url": "/guides/marke-anmelden"
        },
        {
          "label": "→ Guide: Amazon Brand Registry",
          "url": "/guides/amazon-brand-registry"
        },
        {
          "label": "→ DPMA-Wizard",
          "url": "/tools/dpma-wizard"
        },
        {
          "label": "→ Marken-/Domain-Check",
          "url": "/cockpit/check"
        }
      ],
      "warning": "Für Amazon Brand Registry reicht laut Amazon eine aktive eingetragene Marke oder eine anhängige Markenanmeldung bei einem Markenamt eines Landes mit Amazon-Store (sell.amazon.de/brand-registry, Stand 07.12.2026). Die DPMA-Anmeldung kostet online 290 € für bis zu drei Klassen. Melde die Marke an, bevor du Verpackung druckst, damit Name und Aufdruck übereinstimmen."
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
        "Mindestens 5 Lieferanten anschreiben, nie nur einen",
        "Auf Alibaba: Verified Supplier, Trade Assurance, Jahre auf der Plattform, Antwortquote prüfen",
        "Anfrage mit Spezifikation: Material, Maße, Verpackung, gewünschte Menge, Preis FOB (frei an Bord, Hafen in China) oder EXW",
        "Muster von mehreren Lieferanten bestellen und nebeneinander prüfen: Funktion, Verarbeitung, Maße, Verpackung",
        "Mängel schriftlich zurückmelden und nachbemustern lassen",
        "Bestellung mit Proforma-Rechnung (PI), Spezifikation, Qualitätsanforderungen und Liefertermin schriftlich festhalten",
        "Zahlung nur über Trade Assurance bzw. auf das Firmenkonto des Lieferanten, nie per Western Union oder Krypto",
        "Logo auf Produkt und Verpackung klären (für Brand Registry muss der Markenname dauerhaft auf Produkt oder Verpackung stehen)",
        "Kartonvorgaben von Amazon an den Lieferanten weitergeben (Kartongröße, Gewicht, Etiketten, ggf. Polybeutel mit Warnhinweis)",
        "Nach EU-Anforderungen fragen: CE-Unterlagen, Prüfberichte, REACH, Kennzeichnung"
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
          "label": "Foursource (B2B-Textil-Sourcing)",
          "url": "https://www.foursource.com"
        }
      ],
      "warning": "Zahl nie außerhalb der Plattform oder auf private Konten. Bei Streit hat Alibaba sonst keine Handhabe, und dein Geld ist weg.",
      "extendedNotes": [
        "Warnsignale: keine Trade Assurance, Zahlung per Western Union, Preis weit unter allen anderen, keine prüfbare Firmenadresse, Druck zur schnellen Zahlung.",
        "Fabrik oder Handelsfirma: Fabriken sind oft günstiger, verlangen aber höhere Mindestmengen. Handelsfirmen sind flexibler bei kleinen Mengen. Beides kann funktionieren, frag offen nach.",
        "Zahlungsbedingung: Eine Anzahlung bei Bestellung und der Rest nach bestandener Qualitätskontrolle ist üblich. 100 % vorab ist ein Risiko.",
        "Selbst machen oder abgeben: Sourcing-Agenten in China übernehmen Lieferantensuche, Verhandlung und Kontrolle vor Ort gegen Provision oder Pauschale. Lass dir Referenzen, Vertrag und Abrechnung schriftlich geben und prüf, ob der Agent von Lieferanten mitbezahlt wird.",
        "Zolldaten-Dienste wie ImportYeti oder Panjiva zeigen, welche Firmen bei welchen Lieferanten einkaufen (überwiegend US-Importdaten).",
        "1688.com ist der chinesische Inlandsmarktplatz, meist nur mit Agent oder chinesischem Konto nutzbar."
      ],
      "description": "Alibaba (englisch, B2B-Fokus, Verified Suppliers) für Anfänger. 1688 (chinesisch-only) für 30-50 % günstigere Preise wenn du Mandarin / Sourcing-Agent hast. Made-in-China alternative Plattform. Trade Assurance (Alibaba) ist Pflicht für Geld-zurück-Garantie."
    },
    "moq-bestellung": {
      "checklist": [
        "Erwartete Verkäufe pro Tag aus Recherche-Daten schätzen, eher vorsichtig",
        "Erstmenge für etwa 2-3 Monate Verkauf plus Puffer für die Nachbestellzeit planen",
        "Liquidität prüfen: Ware, Fracht, Zoll, Einfuhrumsatzsteuer, Werbung und die Zeit bis zur Auszahlung",
        "Transportweg wählen: Seefracht (FCL = ganzer Container, LCL = Teilladung), Luftfracht oder Bahn; Angebote mit Laufzeit einholen",
        "Zolltarifnummer bestimmen und Zollsatz in EZT-Online prüfen; dazu kommt die Einfuhrumsatzsteuer (19 % bzw. 7 %)",
        "Spediteur bzw. Zollagent beauftragen und Incoterm (FOB, EXW, DDP) klar vereinbaren",
        "Lieferziel: direkt an Amazon oder erst an einen Dienstleister zum Prüfen und Etikettieren",
        "Transportversicherung prüfen"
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
          "label": "Flexport (Spediteur)",
          "url": "https://www.flexport.com"
        },
        {
          "label": "Forto (Spediteur)",
          "url": "https://forto.com"
        },
        {
          "label": "Freightos (Frachtvergleich)",
          "url": "https://www.freightos.com"
        },
        {
          "label": "EZT-Online (Elektronischer Zolltarif)",
          "url": "https://auskunft.ezt-online.de/"
        },
        {
          "label": "Zoll: EORI-Nummer",
          "url": "https://www.zoll.de/DE/Fachthemen/Zoelle/EORI-Nummer/eori-nummer_node.html"
        }
      ],
      "extendedNotes": [
        "Zu viel bestellen kostet doppelt: gebundenes Geld und Lagergebühren bei Amazon (monatlich je Kubikmeter, dazu Langzeit- und Überbestandsgebühren). Zu wenig bestellen heißt ausverkauft und Ranking-Verlust.",
        "Einfuhrumsatzsteuer kannst du als Vorsteuer zurückholen, sie muss aber erst bezahlt werden. Plane sie in die Liquidität ein.",
        "Falsche Zolltarifnummer kann zu Nachzahlungen führen. Bei Unsicherheit eine verbindliche Zolltarifauskunft (vZTA) beim Zoll beantragen oder den Spediteur einbinden.",
        "Nachbestellung: Produktionszeit plus Transport plus Einlagerung bei Amazon rückwärts rechnen und rechtzeitig auslösen."
      ],
      "description": "Die Mindestbestellmenge (MOQ) verhandelst du mit dem Lieferanten. Die Erstbestellung sollte einige Monate Verkauf abdecken, aber nicht so viel, dass Geld und Lagerplatz lange gebunden sind."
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
          "label": "QIMA",
          "url": "https://www.qima.com"
        },
        {
          "label": "SGS",
          "url": "https://www.sgs.com"
        },
        {
          "label": "TÜV SÜD",
          "url": "https://www.tuvsud.com"
        },
        {
          "label": "TÜV Rheinland",
          "url": "https://www.tuv.com"
        },
        {
          "label": "Bureau Veritas",
          "url": "https://www.bureauveritas.com"
        }
      ],
      "warning": "Lieferant + QC-Firma müssen UNABHÄNGIG sein. NIE Inspection vom Lieferanten selbst organisieren lassen, Interessenkonflikt.",
      "extendedNotes": [
        "AQL (Acceptance Quality Limit, ISO 2859-1) legt fest, wie viele Stück geprüft werden und wie viele Fehler erlaubt sind. Die Stichprobengröße richtet sich nach der Losgröße; der Prüfdienst nennt sie dir im Angebot.",
        "Prüfzeitpunkte: vor Produktionsstart (Material, Muster), während der Produktion und vor dem Versand (Final Random Inspection, am häufigsten).",
        "Containerbeladung kontrollieren lassen, wenn du einen ganzen Container bestellst.",
        "Gutes Angebot erkennst du an: festem Preis je Prüftag inkl. Anreise, Bericht mit Fotos am selben oder nächsten Tag, Prüfung nach deiner Checkliste.",
        "Selbst machen oder abgeben: Vor Ort selbst prüfen ist für die meisten nicht machbar. Bei den ersten Bestellungen immer einen unabhängigen Prüfdienst beauftragen."
      ],
      "description": "Bevor der Lieferant verschickt, prüft ein unabhängiger Dienstleister eine Stichprobe vor Ort. Den Preis je Prüftag nennen die Anbieter im Angebot; die Kosten sind klein im Vergleich zu einer fehlerhaften Lieferung."
    },
    "seller-account": {
      "checklist": [
        "E-Mail-Adresse und Telefonnummer",
        "Kredit- oder Debitkarte (für die Gebühren)",
        "Bankdaten für die Auszahlungen",
        "USt-IdNr., wenn dein Unternehmen umsatzsteuerlich registriert ist",
        "Ausweis bzw. Reisepass und Firmendaten (bei GmbH/UG Handelsregisterauszug, wirtschaftlich Berechtigte)",
        "Steuerinterview in Seller Central ausfüllen"
      ],
      "externalLinks": [
        {
          "label": "Amazon: Verkaufen bei Amazon",
          "url": "https://sell.amazon.de/informationen"
        },
        {
          "label": "Amazon: Preise und Tarife",
          "url": "https://sell.amazon.de/preisgestaltung"
        },
        {
          "label": "Amazon Seller Central (Anbieterprofil)",
          "url": "/anbieter/amazon-seller-central"
        },
        {
          "label": "→ Guide: Verkäuferkonto komplett einrichten",
          "url": "/guides/amazon-verkaeuferkonto-setup"
        }
      ],
      "description": "Tarif Professionell: 39 € zzgl. USt pro Monat, Einzelanbieter: 0,99 € zzgl. USt je verkauftem Artikel, jeweils plus Verkaufsgebühr (sell.amazon.de, Stand 07.12.2026). Werbung, Berichte, APIs, mehrere Nutzer und Kategorien mit Freischaltung gibt es nur im Tarif Professionell.",
      "extendedNotes": [
        "Amazon nennt als Faustregel: ab mehr als 40 verkauften Artikeln im Monat ist Professionell günstiger.",
        "Neue Verkäufer bekommen laut Amazon Anreize, u. a. 10 % Rückerstattung auf die ersten 45.000 € qualifizierter Markenverkäufe (danach 5 % im ersten Jahr bis 900.000 €), 180 € Vine-Guthaben und automatische Teilnahme an FBA New Selection mit kostenloser monatlicher Lagerung für berechtigte neue ASINs. Bedingungen in Seller Central prüfen."
      ]
    },
    "verifikation": {
      "checklist": [
        "Ausweis oder Reisepass im Original bereithalten",
        "Kontoauszug oder Kreditkartenabrechnung, auf der Name und Anschrift stehen",
        "Bei GmbH/UG: aktueller Handelsregisterauszug",
        "Videotermin mit Amazon wahrnehmen, wenn er angeboten wird; Originaldokumente vorzeigen",
        "Ggf. Postkarte mit Code an die Geschäftsadresse abwarten und Code eingeben",
        "Alle Angaben exakt wie in den Dokumenten (Schreibweise, Adresse, Rechtsform)"
      ],
      "warning": "Abweichungen zwischen Eingaben und Dokumenten sind der häufigste Grund für Verzögerungen. Lade nur unbearbeitete Originale hoch und nutze für Amazon nur ein Verkäuferkonto.",
      "description": "Amazon prüft Identität, Adresse und Firma, teils per Videotermin. Die Dauer schwankt; plane einige Wochen Puffer ein und starte die Verifizierung früh."
    },
    "brand-registry": {
      "checklist": [
        "Voraussetzung: aktive eingetragene Marke oder anhängige Markenanmeldung (z. B. DPMA oder EUIPO), Wortmarke oder Wort-Bildmarke",
        "Markenname bzw. Logo dauerhaft auf Produkt oder Verpackung, Fotos davon bereit",
        "Registrier- oder Anmeldenummer der Marke parat",
        "Du musst Markeninhaber sein; Vertreter werden später als Nutzer hinzugefügt",
        "Mit denselben Zugangsdaten wie Seller Central bei Brand Registry anmelden",
        "Marke, Markenamt, Nummer, Produktkategorien und Länder angeben",
        "Verifizierungscode an den im Markenregister eingetragenen Kontakt abwarten und eingeben",
        "Nach Freischaltung: A+ Content, Markenshop, Sponsored Brands, Brand Analytics, Verstöße melden",
        "Später: Project Zero und Transparency prüfen (eigene Guides)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Registry (offiziell)",
          "url": "https://sell.amazon.de/brand-registry"
        },
        {
          "label": "Amazon IP Accelerator",
          "url": "https://sell.amazon.de/brand-registry/ip-accelerator"
        },
        {
          "label": "→ Guide: Amazon Brand Registry",
          "url": "/guides/amazon-brand-registry"
        },
        {
          "label": "→ Guide: Marke anmelden",
          "url": "/guides/marke-anmelden"
        }
      ],
      "warning": "Der Verifizierungscode geht an den Kontakt, der im Markenregister steht. Hat ein Anwalt die Marke angemeldet, geht der Code an ihn. Klär vorher, dass er ihn schnell weiterleitet.",
      "extendedNotes": [
        "Amazon akzeptiert laut eigener Seite neben eingetragenen Marken auch anhängige Markenanmeldungen; in einigen Fällen ist die Registrierung mit einer noch ausstehenden Eintragung möglich (sell.amazon.de/brand-registry, Stand 07.12.2026). Du musst also nicht auf die Eintragung warten.",
        "IP Accelerator vermittelt geprüfte Kanzleien für die Markenanmeldung. Teilnehmer bekommen laut Amazon Markenschutz-Funktionen schneller, auch wenn die Eintragung noch aussteht. Die Kanzleien rechnen selbst ab; Preise vorher schriftlich geben lassen.",
        "Ein Brand-Registry-Konto gilt weltweit. Du wählst bei der Registrierung eine Markenbehörde und kannst Marken weiterer Länder später hinzufügen.",
        "A+ Content und Markenshop sind mit Brand Registry kostenlos."
      ],
      "description": "Brand Registry schaltet A+ Content, Markenshop, Sponsored Brands, Brand Analytics und Markenschutz-Tools frei. Das Programm ist kostenlos; eine angemeldete Marke reicht laut Amazon für den Antrag."
    },
    "compliance-pflicht-basics": {
      "checklist": [
        "EORI-Nummer beim Zoll beantragen, bevor die erste Importsendung ankommt",
        "GTINs (EAN) bei GS1 Germany kaufen, eine je Produktvariante, oder GTIN-Befreiung bei Amazon beantragen",
        "Im Verpackungsregister LUCID registrieren (kostenlos), Marke angeben",
        "Systembeteiligung bei einem Systembetreiber abschließen und dieselben Mengen in LUCID melden",
        "LUCID-Registriernummer in Seller Central hinterlegen",
        "GPSR: Hersteller bzw. verantwortliche Person in der EU, Kontaktdaten, Produktkennzeichnung und Warnhinweise auf Produkt oder Verpackung",
        "GPSR: Sicherheitsinformationen und Hersteller-/Verantwortlichen-Angaben im Listing hinterlegen",
        "Technische Unterlagen und ggf. EU-Konformitätserklärung (z. B. bei CE-Produkten) bereithalten",
        "Gebrauchsanleitung und Sicherheitsinformationen in der Sprache des Verkaufslands"
      ],
      "externalLinks": [
        {
          "label": "Zoll: EORI-Nummer",
          "url": "https://www.zoll.de/DE/Fachthemen/Zoelle/EORI-Nummer/eori-nummer_node.html"
        },
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "ZSVR: Verpackungsrecht-Durchführungsgesetz",
          "url": "https://www.verpackungsregister.org/stiftung-und-behoerde/verpackungsrecht-durchfuehrungsgesetz"
        },
        {
          "label": "Lizenzero (Anbieterprofil)",
          "url": "/anbieter/lizenzero"
        },
        {
          "label": "Reclay (Anbieterprofil)",
          "url": "/anbieter/reclay"
        },
        {
          "label": "Der Grüne Punkt (Anbieterprofil)",
          "url": "/anbieter/der-gruene-punkt"
        },
        {
          "label": "GPSR-Verordnung (EU) 2023/988",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32023R0988"
        },
        {
          "label": "→ Ratgeber: GPSR für Händler",
          "url": "/ratgeber/gpsr-verordnung-haendler"
        },
        {
          "label": "→ Ratgeber: LUCID anmelden",
          "url": "/ratgeber/lucid-verpackungsregister-anmelden"
        },
        {
          "label": "→ LUCID-Wizard",
          "url": "/tools/lucid-wizard"
        }
      ],
      "warning": "Die GPSR gilt seit dem 13.12.2024, Amazon fragt Hersteller- und Sicherheitsangaben im Listing ab. Seit dem 12.08.2026 gilt in Deutschland das Verpackungsrecht-Durchführungsgesetz (VerpackDG); LUCID-Registrierung und Systembeteiligung bleiben Pflicht. Ohne EORI-Nummer kann der Zoll deine Importsendung nicht abfertigen.",
      "extendedNotes": [
        "GTIN-Preise bei GS1 Germany: SmartStarter10 mit 10 GTINs 60 € im Jahr ohne Bereitstellungspreis (für Firmen bis 250.000 € Jahresumsatz), GS1 Complete ab 160 € im Jahr plus ab 250 € einmalig für 1.000 GTINs (Stand 07.12.2026). Billige EANs von Wiederverkäufern passen oft nicht zu deiner Marke und führen bei Amazon zu Problemen.",
        "Systembeteiligung: Online-Lizenzierer zeigen für Kleinstmengen niedrige Jahresbeträge (Lizenzero-Rechner bei 0 kg: 25 € zzgl. USt, Stand 07.12.2026). Ohne Systembeteiligung gibt es keinen gültigen Nachweis, egal wie klein die Menge ist.",
        "Verkäufer mit Sitz außerhalb der EU brauchen für die GPSR einen Wirtschaftsakteur in der EU (z. B. einen Bevollmächtigten). Für Verkäufer mit Sitz in Deutschland ist das meist der eigene Betrieb.",
        "Selbst machen oder abgeben: EORI, LUCID und GS1 schaffst du selbst. Für GPSR-Risikoanalyse und Unterlagen bei technischen Produkten lohnt sich ein Prüflabor oder Compliance-Dienstleister."
      ],
      "description": "Pflicht für jedes Produkt: EORI für den Import, GTIN je Variante, LUCID-Registrierung mit Systembeteiligung nach VerpackDG und GPSR-Angaben seit 13.12.2024."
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
          "label": "stiftung ear (WEEE und Batterien)",
          "url": "https://www.stiftung-ear.de"
        },
        {
          "label": "CPNP-Portal",
          "url": "https://webgate.ec.europa.eu/cpnp/"
        },
        {
          "label": "BVL (Nahrungsergänzungsmittel)",
          "url": "https://www.bvl.bund.de"
        },
        {
          "label": "→ Guide: WEEE-Registrierung",
          "url": "/guides/weee-registrierung"
        },
        {
          "label": "→ WEEE-Check",
          "url": "/tools/weee-check"
        },
        {
          "label": "→ CE/RoHS-Check",
          "url": "/tools/ce-rohs"
        },
        {
          "label": "→ Prüflabore vergleichen",
          "url": "/tools/labor-vergleich"
        }
      ],
      "warning": "Fehlende Registrierungen bei Elektro, Batterien oder Kosmetik führen zu Vertriebsverboten, Bußgeldern und gesperrten Angeboten. Händler mit Sitz außerhalb Deutschlands brauchen für ElektroG und Batterierecht einen Bevollmächtigten.",
      "extendedNotes": [
        "WEEE (ElektroG): Registrierung bei der stiftung ear je Marke und Geräteart, vor dem ersten Verkauf. Details im WEEE-Guide.",
        "Kosmetik: Vor dem Verkauf braucht es eine verantwortliche Person in der EU, einen Sicherheitsbericht durch eine qualifizierte Person, eine Produktinformationsdatei (PIF) und die Notifizierung im CPNP. Plane dafür Vorlauf ein.",
        "Spielzeug: Tests nach EN 71 bei einem akkreditierten Labor und CE-Kennzeichnung. Bei Sets alle Teile prüfen lassen.",
        "Lebensmittel und Nahrungsergänzung: Anzeige bei der zuständigen Behörde (Nahrungsergänzung beim BVL), Kennzeichnung nach LMIV, nur zugelassene gesundheitsbezogene Angaben. Lass dich vor dem Start fachlich beraten."
      ],
      "description": "Zusätzliche Compliance je nach Produkt-Kategorie. Nur relevant wenn du eine dieser Kategorien verkaufst, nicht alle gleichzeitig nötig."
    },
    "produkt": {
      "checklist": [
        "Hauptbild: reinweißer Hintergrund, Produkt füllt den Großteil des Bildes, mind. 1.000 px an der längsten Seite für die Zoomfunktion",
        "Weitere Bilder: Anwendung, Details, Maße mit Vergleich, Lieferumfang, Vorteile als Grafik",
        "Optional ein kurzes Video",
        "Titel: Marke, Produkt, wichtigste Merkmale, Größe/Variante; Kategorie-Vorgaben zur Länge beachten",
        "Fünf Bullet Points: je ein Nutzen mit Beleg (Material, Maße, Anwendung, Lieferumfang, Garantie)",
        "Suchbegriffe-Feld: nur ergänzende Begriffe, keine Wiederholung aus dem Titel, keine fremden Markennamen",
        "A+ Content (mit Brand Registry): Markenstory, Vorteile, Vergleichstabelle deiner Produkte, Anwendung",
        "Hersteller- und GPSR-Angaben, Warnhinweise und Konformitätsangaben im Listing",
        "FBA-Etikettierung wählen: Amazon-Barcode (FNSKU) oder Hersteller-Barcode, wenn berechtigt"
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
          "label": "ProductPhotographer.de (DACH-Studio)",
          "url": "https://www.productphotographer.de"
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
        "Die meisten Käufer sehen dein Listing auf dem Handy. Prüf jedes Bild in der kleinen Vorschau: Ist der Text noch lesbar?",
        "Suchbegriffe-Feld: Synonyme, Schreibvarianten, Anwendungsfälle. Fremde Markennamen sind dort nicht erlaubt.",
        "Nach den ersten Wochen: Fragen und Bewertungen der Käufer lesen und Bullets und Bilder danach anpassen.",
        "KI-Tools für Texte und Bildbearbeitung sparen Zeit, das Ergebnis muss aber geprüft werden: Werbeaussagen brauchen Belege, Bildbearbeitung darf das Produkt nicht besser zeigen, als es ist.",
        "Selbst machen oder abgeben: Produktfotografen und Listing-Texter findest du lokal oder auf Plattformen wie Fiverr und Upwork. Vor dem Auftrag festlegen: Anzahl Bilder, Formate, Nutzungsrechte, Korrekturschleifen, Festpreis."
      ],
      "description": "Listing aus Hauptbild, weiteren Bildern, Titel, fünf Bullet Points, Beschreibung bzw. A+ Content und Suchbegriffen. Dazu die Pflichtangaben zu Hersteller und Sicherheit."
    },
    "fba-shipment": {
      "checklist": [
        "In Seller Central \"Versand an Amazon\" starten: Produkte und Mengen wählen",
        "Verpackungsvorgaben je Produkt prüfen (Polybeutel, Luftpolster, Etikett)",
        "Produktetiketten drucken und aufkleben, oder Hersteller-Barcode nutzen, wenn berechtigt",
        "Kartoninhalt, Maße und Gewichte korrekt angeben",
        "Kartonetiketten drucken, eines je Karton",
        "Versand über das Amazon-Partnerspediteur-Programm oder eigenen Spediteur buchen",
        "Sendungsnummer eintragen und Eingang im Lager verfolgen",
        "Nach dem Einlagern: empfangene gegen versendete Menge abgleichen und Differenzen per Fall klären"
      ],
      "warning": "Falsch etikettierte oder schlecht verpackte Ware kann Amazon gegen Gebühr nachbearbeiten oder zurückweisen. Prüf die Vorgaben vor dem Versand und gib dem Lieferanten die Anforderungen schriftlich.",
      "description": "Shipping Plan in Seller Central → Labels drucken → Karton packen → Versand zu Amazon-Lager.",
      "extendedNotes": [
        "Neue Verkäufer bekommen laut Amazon 90 € Guthaben für Versandgebühren bei Nutzung des Amazon-Partnerspediteur-Programms (sell.amazon.de/preisgestaltung, Stand 07.12.2026).",
        "Selbst machen oder abgeben: Prep-Dienstleister in Deutschland nehmen Ware aus China an, prüfen, etikettieren und schicken sie zu Amazon. Lohnt sich, wenn die Ware nicht schon beim Lieferanten fertig für Amazon vorbereitet wird."
      ]
    },
    "ppc": {
      "checklist": [
        "Start: automatische Sponsored-Products-Kampagne, um Suchbegriffe zu finden",
        "Parallel manuelle Kampagne mit den wichtigsten Suchbegriffen aus der Recherche",
        "Nach 1-2 Wochen: Suchbegriff-Bericht auswerten, gute Begriffe in exakte Kampagnen übernehmen",
        "Begriffe mit Klicks ohne Kauf als negative Keywords ausschließen",
        "Eigenen Markennamen mit Sponsored Brands schützen",
        "Sponsored Display für Retargeting und Produkt-Targeting testen",
        "Ziel festlegen: Wie viel Werbekosten pro Verkauf trägt deine Marge (Break-even-ACoS)?",
        "Wöchentlich Gebote, Budgets und Suchbegriffe prüfen"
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
          "label": "Pacvue (Enterprise-PPC + DSP)",
          "url": "https://www.pacvue.com"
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
      "warning": "Werbung auf ein schwaches Listing kostet viel und bringt wenig. Erst Bilder, Titel und Preis prüfen, dann das Budget erhöhen.",
      "extendedNotes": [
        "ACoS = Werbekosten ÷ Werbeumsatz. TACoS = Werbekosten ÷ Gesamtumsatz. Der Break-even-ACoS entspricht deiner Marge vor Werbung; darunter verdienst du mit Werbeverkäufen Geld.",
        "In der Startphase nehmen viele Verkäufer bewusst einen höheren ACoS in Kauf, um Verkäufe und Bewertungen aufzubauen. Leg vorher fest, wie lange und bis zu welchem Betrag.",
        "Neue Verkäufer erhalten laut Amazon bis zu 850 € Guthaben für Sponsored Products (sell.amazon.de/preisgestaltung, Stand 07.12.2026).",
        "Tools für Gebotssteuerung (z. B. Helium 10 Adtomic, Perpetua, Ad Badger, Pacvue) lohnen sich erst bei mehreren Kampagnen. Preise auf der Seite des Anbieters prüfen; viele rechnen nach Werbebudget ab."
      ],
      "description": "Sponsored Products zum Start, dann Suchbegriffe auswerten, gute Begriffe gezielt bewerben und schlechte ausschließen. Maßstab ist dein Break-even-ACoS."
    },
    "launch-strategy": {
      "checklist": [
        "Vor dem Start: eigene Kanäle aufbauen (Website, E-Mail-Liste, Social Media), damit du zum Launch Besucher schicken kannst",
        "Externen Traffic mit Amazon Attribution messen",
        "Coupons oder Rabatte für die ersten Wochen einplanen und in die Marge rechnen",
        "Deals (Blitzangebote, Top-Angebote) prüfen; Gebühren und Voraussetzungen zeigt Seller Central je Aktion",
        "Prime-exklusive Rabatte prüfen",
        "Spar-Abo (Subscribe & Save) für Verbrauchsprodukte aktivieren",
        "Brand Story und A+ Content nutzen (mit Brand Registry)",
        "Bundles oder Mehrfachpackungen als eigene ASIN prüfen",
        "Saisonalität einplanen: Bestand vor Spitzenzeiten rechtzeitig einlagern"
      ],
      "externalLinks": [
        {
          "label": "Amazon Promotions (Seller Central)",
          "url": "https://sellercentral.amazon.de/promotions"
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
      "warning": "Rabatte und Deals kosten Marge. Rechne vor jeder Aktion aus, was ein zusätzlicher Verkauf nach Rabatt, Gebühren und Werbung noch bringt.",
      "extendedNotes": [
        "Viele Verkäufer beobachten, dass neue Listings in den ersten Wochen besonders auf Verkaufsgeschwindigkeit reagieren. Amazon veröffentlicht dazu keine Regeln; plane den Start trotzdem so, dass Bestand, Werbung und Bewertungen gleichzeitig bereit sind.",
        "Spar-Abo lohnt sich bei Produkten, die regelmäßig nachgekauft werden (z. B. Pflege, Tierbedarf, Verbrauchsmaterial).",
        "Bonus für Markenverkäufe: Amazon schreibt Gutschriften für Verkäufe gut, die über Marketing außerhalb von Amazon entstehen (mit Brand Registry und Amazon Attribution). Höhe und Bedingungen in Seller Central prüfen.",
        "Neue Marken erhalten laut Amazon 10 % Rückerstattung auf die ersten 45.000 € qualifizierter Markenverkäufe, danach 5 % im ersten Jahr bis 900.000 € (Stand 07.12.2026)."
      ],
      "description": "Für den Start brauchst du gleichzeitig Bestand, ein fertiges Listing, Werbung und erste Bewertungen. Aktionen wie Coupons und Deals kosten Marge und sollten vorher durchgerechnet sein."
    },
    "vine-reviews": {
      "checklist": [
        "Vine-Voraussetzungen in Seller Central prüfen (u. a. Brand Registry, FBA-Bestand, wenige vorhandene Bewertungen)",
        "Anzahl der Vine-Einheiten festlegen und Gebühr in Seller Central prüfen",
        "Vine-Guthaben für neue Marken nutzen, falls verfügbar",
        "Funktion \"Bewertung anfordern\" in Seller Central nutzen oder eine Amazon-konforme Automatisierung",
        "Nur neutral um Feedback bitten, keine Gegenleistung, keine Bitte um gute Bewertungen",
        "Negative Bewertungen auswerten und Produkt oder Listing verbessern"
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
      "warning": "Amazon geht hart gegen manipulierte Bewertungen vor. Jede Verknüpfung von Rabatt, Geschenk oder Rückerstattung mit einer Bewertung kann zur Kontosperre führen.",
      "extendedNotes": [
        "Vine-Tester bewerten frei, auch negativ. Die Bewertungen sind als Vine gekennzeichnet.",
        "Neue Marken erhalten laut Amazon 180 € Guthaben für Vine (sell.amazon.de/preisgestaltung, Stand 07.12.2026). Die aktuelle Vine-Gebühr siehst du bei der Anmeldung in Seller Central.",
        "Verboten (Sperrgrund): bezahlte Bewertungen, Bewertungen von Familie, Freunden oder Mitarbeitern, Rabatte oder Geschenke gegen Bewertung, Bitte nur an zufriedene Kunden.",
        "Beilagen in der Verpackung dürfen auf Kundenservice und Anleitung hinweisen, aber nicht zu einer (positiven) Bewertung auffordern oder dafür etwas versprechen."
      ],
      "description": "Amazon Vine liefert erste Bewertungen von ausgewählten Testern. Die Gebühr zeigt Seller Central; neue Marken bekommen laut Amazon 180 € Vine-Guthaben."
    },
    "amazon-power-tooling": {
      "checklist": [
        "Gewinn-Tracking: Sellerboard oder ähnliches Tool, um Gebühren, Werbung und Erstattungen je Produkt zu sehen",
        "FBA-Erstattungen prüfen: verlorene oder beschädigte Ware, nicht zurückgeschickte Retouren, falsch berechnete Gebühren; selbst per Fall oder über einen Dienstleister",
        "Bestandsplanung: Nachbestellpunkte je Produkt festlegen, ab mehreren Produkten mit Tool",
        "Steuer: Bei Lagerung im Ausland (Pan-EU, Mitteleuropa-Programm) Registrierungen und Meldungen mit Steuerberater oder Tool klären",
        "Brand Analytics (mit Brand Registry, kostenlos): Suchanfragen-Leistung, Warenkorbanalyse, Wiederholungskäufe",
        "Markenshop und Beiträge (mit Brand Registry, kostenlos)",
        "Amazon Attribution: Verkäufe aus externer Werbung messen",
        "Amazon DSP erst, wenn Sponsored Ads ausgereizt sind"
      ],
      "externalLinks": [
        {
          "label": "Keepa Pro (API + Tracking)",
          "url": "https://keepa.com"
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
        },
        {
          "label": "→ Amazon-Erstattungen prüfen",
          "url": "/tools/amazon-erstattungen"
        },
        {
          "label": "→ Amazon-USt-Tool",
          "url": "/tools/amazon-ust"
        },
        {
          "label": "Taxdoo (Anbieterprofil)",
          "url": "/anbieter/taxdoo"
        },
        {
          "label": "hellotax (Anbieterprofil)",
          "url": "/anbieter/hellotax"
        }
      ],
      "warning": "Erstattungsansprüche gegenüber Amazon haben Fristen, die Amazon in Seller Central nennt. Wer erst nach einem Jahr prüft, verliert einen Teil.",
      "extendedNotes": [
        "Erstattungen selbst fordern oder abgeben: Dienstleister arbeiten meist gegen einen Prozentsatz der erstatteten Summe. Vergleich Prozentsatz, Mindestlaufzeit und ob sie mit deinen echten Einkaufspreisen rechnen (Amazon erstattet oft nach eigenem Schätzwert).",
        "Bestandsplanung: Ausverkauf kostet Ranking, Überbestand kostet Lager-, Langzeit- und Überbestandsgebühren. Beides vermeidet eine einfache Tabelle mit Verkäufen pro Tag, Lieferzeit und Sicherheitsbestand.",
        "Brand Analytics zeigt dir, bei welchen Suchbegriffen du Impressionen, Klicks und Käufe im Vergleich zum Gesamtmarkt bekommst."
      ],
      "description": "Wenn die ersten Produkte laufen: Gewinn je Produkt messen, Erstattungen einfordern, Bestand planen, Steuern bei Auslandslagerung klären und die kostenlosen Brand-Registry-Daten nutzen."
    },
    "multi-channel-external": {
      "checklist": [
        "Weitere Marktplätze prüfen: Kaufland, OTTO, eBay, eigener Shop (eigene Guides)",
        "Bestände zentral führen, z. B. mit JTL, plentymarkets, Xentral, Billbee oder einem Feed-Tool wie Channable",
        "Amazon Multi-Channel-Versand (MCF): Bestellungen aus anderen Kanälen aus deinem FBA-Bestand verschicken lassen (Tarif Professionell nötig)",
        "Amazon Attribution für externe Werbung einrichten",
        "Beilagen mit Anleitung und Kundenservice-Kontakt, um Retouren zu senken",
        "Monatlich Rücksendegründe in Seller Central auswerten und Listing oder Produkt anpassen"
      ],
      "externalLinks": [
        {
          "label": "Amazon Multi-Channel-Versand",
          "url": "https://sell.amazon.de/versand-durch-amazon/multi-channel-versand"
        },
        {
          "label": "Amazon MCF (Anbieterprofil)",
          "url": "/anbieter/amazon-mcf"
        },
        {
          "label": "Channable (Anbieterprofil)",
          "url": "/anbieter/channable"
        },
        {
          "label": "Lengow (Anbieterprofil)",
          "url": "/anbieter/lengow"
        },
        {
          "label": "JTL-Wawi (Anbieterprofil)",
          "url": "/anbieter/jtl-wawi"
        },
        {
          "label": "plentymarkets (Anbieterprofil)",
          "url": "/anbieter/plentymarkets"
        },
        {
          "label": "Xentral (Anbieterprofil)",
          "url": "/anbieter/xentral"
        },
        {
          "label": "Billbee (Anbieterprofil)",
          "url": "/anbieter/billbee"
        },
        {
          "label": "Amazon Attribution",
          "url": "https://advertising.amazon.de/products/amazon-attribution"
        },
        {
          "label": "→ Guide: Kaufland launchen",
          "url": "/guides/kaufland-launch"
        },
        {
          "label": "→ Guide: OTTO Market",
          "url": "/guides/otto-produkt-anlegen"
        }
      ],
      "warning": "Mehrere Kanäle ohne zentrale Bestandsführung führen zu Überverkäufen und Stornos, die auf allen Marktplätzen die Kennzahlen drücken.",
      "extendedNotes": [
        "MCF setzt den Verkaufstarif Professionell (39 € zzgl. USt/Monat) voraus. Die MCF-Gebühren je Paket findest du in der Gebührenübersicht von Amazon.",
        "Jeder weitere Marktplatz bringt eigene Pflichten: Rechtstexte, Registriernummern (LUCID, WEEE), Kundenservice in der Landessprache."
      ],
      "description": "Über Amazon hinaus verkaufen: weitere Marktplätze, eigener Shop mit Versand aus dem FBA-Bestand (MCF) und externe Werbung, die du mit Amazon Attribution misst."
    },
    "account-health": {
      "checklist": [
        "Wöchentlich das Dashboard Kontozustand prüfen",
        "Zielwerte von Amazon kennen: Rate fehlerhafter Bestellungen unter 1 %, Stornorate vor Versand unter 2,5 %, Rate verspäteter Lieferungen unter 4 % (Selbstversand)",
        "Käufernachrichten innerhalb von 24 Stunden beantworten",
        "A-bis-z-Garantieanträge schnell lösen, bevor Amazon entscheidet",
        "Bei gesperrtem Angebot: Grund lesen, Ursache beheben, Unterlagen (Rechnungen, Prüfberichte) einreichen",
        "Bei Kontosperre: Maßnahmenplan mit Ursache, Sofortmaßnahmen und Vorbeugung schreiben",
        "Lieferkette dokumentieren: Rechnungen, Lieferantendaten, Prüfberichte für jede ASIN ablegen",
        "Produkthaftpflicht-Versicherung prüfen"
      ],
      "externalLinks": [
        {
          "label": "Hiscox (Anbieterprofil)",
          "url": "/anbieter/hiscox"
        },
        {
          "label": "exali (Anbieterprofil)",
          "url": "/anbieter/exali"
        },
        {
          "label": "Red Points (Anbieterprofil)",
          "url": "/anbieter/red-points"
        },
        {
          "label": "BrandShield (Anbieterprofil)",
          "url": "/anbieter/brandshield"
        },
        {
          "label": "→ Guide: Amazon Transparency",
          "url": "/guides/amazon-transparency"
        },
        {
          "label": "→ Guide: Versicherungen",
          "url": "/guides/insurance-stack"
        }
      ],
      "warning": "Bei einer Kontosperre werden Auszahlungen zurückgehalten, und FBA-Lagergebühren laufen weiter. Halte Rechnungen und Lieferkettenbelege jederzeit griffbereit.",
      "extendedNotes": [
        "Häufige Sperrgründe: Beschwerden wegen angeblicher Fälschung oder nicht authentischer Ware, Rechteverletzungen (Marke, Patent, Design), Sicherheitsbeschwerden, fehlende Compliance-Nachweise.",
        "Maßnahmenplan: konkrete Ursache, was du sofort geändert hast, wie du es künftig verhinderst. Allgemeine Vorlagen werden oft abgelehnt.",
        "Selbst machen oder abgeben: Bei komplexen Sperren oder Rechteverletzungsvorwürfen lohnt eine Kanzlei mit Erfahrung im Marktplatzrecht. Lass dir vorab Honorar und Leistungsumfang schriftlich geben.",
        "Markenschutz-Dienste wie Red Points oder BrandShield suchen automatisch nach Fälschungen; für den Start reichen meist Brand Registry, \"Einen Verstoß melden\" und ggf. Transparency."
      ],
      "description": "Amazon misst u. a. die Rate fehlerhafter Bestellungen (Ziel unter 1 %), die Stornorate vor Versand (unter 2,5 %), verspätete Lieferungen (unter 4 %) und die Antwortzeit (24 Stunden). Dauerhafte Verstöße führen zu Sperren."
    }
  },
  "kaufland-launch": {
    "voraussetzungen": {
      "checklist": [
        "Gewerbe angemeldet (Einzelunternehmen mit Gewerbeschein reicht, ein Handelsregistereintrag ist nicht nötig)",
        "Offizielle EAN (GTIN) für jedes Produkt",
        "Telefonisch und per E-Mail gut erreichbar",
        "Keine Artikel aus verbotenen Kategorien",
        "Retourenadresse innerhalb der EU",
        "Kundenkommunikation in der Sprache des jeweiligen Marktplatzes",
        "Unterlagen nach Rechtsform: Einzelunternehmen Ausweis (Prüfung per IDnow) + Gewerbeschein; e.K. Ausweis; GmbH/UG/OHG/KG Ausweise aller Vertreter + Handelsregisterauszug + Nachweis der Beteiligungsverhältnisse; GbR Ausweise + Gewerbeschein + Beteiligungsnachweis",
        "Wirtschaftlich Berechtigte (ab 25 % Anteil oder Stimmrechte) mit Name, Geburtsdatum und -ort, Privatanschrift und Anteil angeben"
      ],
      "warning": "Ohne offizielle EAN kannst du bei Kaufland nicht listen. Kauf GTINs bei GS1, bevor du die Produktdaten vorbereitest.",
      "externalLinks": [
        {
          "label": "Kaufland: Voraussetzungen und Registrierung",
          "url": "https://www.kauflandglobalmarketplace.com/haendler-registrierung/"
        },
        {
          "label": "Kaufland Marketplace (Anbieterprofil)",
          "url": "/anbieter/kaufland-marketplace"
        },
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
        }
      ],
      "extendedNotes": [
        "Frühere Anleitungen behaupten, Kaufland nehme nur Firmen mit Handelsregistereintrag. Das stimmt laut Kauflands eigener Registrierungsseite nicht: Für Einzelunternehmen reichen Ausweis und Gewerbeschein (Stand 07.12.2026)."
      ]
    },
    "konditionen": {
      "extendedNotes": [
        "Grundgebühr laut Kaufland (Stand 07.12.2026): Basic 39,95 € zzgl. USt im Monat, Plus 59,95 € zzgl. USt (zusätzlich Verlinkung auf deinen Onlineshop). Beide enthalten 30 € Guthaben im Monat für Sponsored Product Ads und gelten für alle Kaufland-Marktplätze zusammen. Ein Upgrade wirkt sofort, ein Downgrade vier Wochen nach Antrag.",
        "Provision je Kategorie auf den Brutto-Verkaufspreis inkl. Versandkosten, zzgl. USt. Beispiele für DE, AT, CZ, SK, FR, IT, ES, NL: Computer und Unterhaltungselektronik 7 %, Werkzeug und Gartengeräte 10 %, Parfüm 10 %, Kleingeräte und Elektronik-Zubehör 13 %, Möbel, Sport, Spielwaren, Babyprodukte, Lebensmittel 13 %, Küche und Haushalt, Bekleidung, Schuhe, Tierbedarf 14 %, Schmuck 16 %, alle anderen Kategorien 13 %. Medien 13 % plus 0,70 € je Artikel. In Polen gelten niedrigere Sätze (4-12 %).",
        "Auszahlung: Die Erlöse werden 14 Tage nach Zustellung laut Sendungsnummer freigegeben, ohne Sendungsnummer 21 Tage nach Versandmarkierung. Ein offenes Ticket unterbricht die Frist. Die Überweisung auf dein Konto löst du im Seller Portal unter Buchhaltung aus.",
        "Rechenbeispiel: Verkaufspreis 50 € inkl. Versand in einer 13-%-Kategorie ergibt 6,50 € Provision zzgl. 1,24 € USt. Als vorsteuerabzugsberechtigter Händler holst du die USt zurück; als Kleinunternehmer nicht.",
        "Vergleich zu Amazon: Kaufland bietet kein eigenes Prime-Programm und keine FBA-Pflicht. Ob sich der Kanal lohnt, hängt von deiner Kategorie ab; teste mit einem Teil des Sortiments."
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Konditionen und Provisionen",
          "url": "https://www.kauflandglobalmarketplace.com/konditionen/"
        },
        {
          "label": "Kaufland: Zahlungsabwicklung",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/zahlungsabwicklung/"
        },
        {
          "label": "Kaufland Marketplace (Anbieterprofil)",
          "url": "/anbieter/kaufland-marketplace"
        }
      ],
      "warning": "Die Grundgebühr läuft unabhängig davon, ob du verkaufst. Plane den Start so, dass Produktdaten und Versand fertig sind, bevor du das Abo abschließt."
    },
    "registrierung": {
      "checklist": [
        "Registrierung über die Kaufland-Seite für Händler starten",
        "Firmendaten exakt wie in Gewerbeanmeldung bzw. Handelsregister",
        "Identitätsprüfung per IDnow durchführen",
        "Unterlagen nach Rechtsform hochladen (siehe Voraussetzungen)",
        "Wirtschaftlich Berechtigte angeben",
        "USt-IdNr. und ggf. OSS-Nummer angeben (OSS-Nummer kann auch später in den Onboarding-Einstellungen ergänzt werden)",
        "Zwei-Faktor-Authentifizierung einrichten",
        "Bankverbindung je Vertriebskanal unter Einstellungen → Shop-Einstellungen → Zahlungsdaten hinterlegen",
        "Rechtstexte (AGB, Widerrufsbelehrung, Datenschutz, Impressum) je Verkaufsland hinterlegen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Voraussetzungen und Registrierung",
          "url": "https://www.kauflandglobalmarketplace.com/haendler-registrierung/"
        },
        {
          "label": "Kaufland Seller University: Onboarding",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/anmeldung/onboarding/"
        },
        {
          "label": "Kaufland: Rechtstexte je Verkaufsland",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/rechtstexte-je-verkaufsland/"
        },
        {
          "label": "Kaufland Seller Portal (Login)",
          "url": "https://sellerportal.kaufland.de"
        }
      ],
      "extendedNotes": [
        "Namen und Adressen müssen exakt zu deinen Unterlagen passen, sonst verzögert sich die Prüfung.",
        "Rechtstexte für Kaufland bieten u. a. IT-Recht Kanzlei, Händlerbund und Trusted Shops an (siehe Anbieterprofile). Achte darauf, dass das Paket alle Länder abdeckt, in denen du verkaufst."
      ]
    },
    "produktdaten": {
      "checklist": [
        "Pflichtattribute für alle Kategorien: EAN, Kategorie, Titel, Beschreibung, Hersteller, Bild",
        "Kategoriespezifische Pflichtattribute prüfen (z. B. Textilkennzeichnung, Grundpreis, Lebensmittel, Spielwaren, Leuchtmittel) laut Kaufland-Übersicht",
        "Titel: Marke, Produkt, wichtigstes Merkmal; Vorgaben der Produktdaten-Guideline beachten",
        "Bilder: Hauptbild freigestellt, weitere Bilder mit Anwendung und Details",
        "Beschreibung vollständig und korrekt, keine Werbeversprechen ohne Beleg",
        "Varianten (Größe, Farbe) als Variantengruppe anlegen",
        "GPSR: Hersteller- bzw. Verantwortlichen-Angaben und Sicherheitsinformationen",
        "Angebotsdaten: Preis, Bestand, Bearbeitungszeit, Versandgruppe"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Pflichtattribute je Kategorie",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/produktdaten/produktdaten-pflichtattribute/"
        },
        {
          "label": "Kaufland: Produktdaten-Guideline",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/produktdaten/produkdaten-guideline/"
        },
        {
          "label": "Kaufland: Produktvarianten",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/produktdaten/produktvarianten/"
        },
        {
          "label": "Kaufland: GPSR",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/gpsr/"
        },
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
        }
      ],
      "extendedNotes": [
        "Kaufland arbeitet mit einem EAN-basierten Katalog: Gibt es das Produkt schon, hängst du nur dein Angebot an. Sonst legst du die Produktdaten neu an.",
        "Kaufland schreibt, dass eine grobe Missachtung der Produktdaten-Guideline zu Einschränkungen deiner Verkaufsaktivitäten führen kann.",
        "Berichte \"ungültige Artikel\" und \"nicht gefundene EANs\" im Seller Portal regelmäßig prüfen und abarbeiten.",
        "GTINs: GS1 SmartStarter10 mit 10 GTINs 60 € im Jahr (für Firmen bis 250.000 € Jahresumsatz), GS1 Complete ab 160 € im Jahr plus ab 250 € einmalig (GS1, Stand 07.12.2026)."
      ],
      "description": "Für jede Kategorie gelten die Pflichtattribute EAN, Kategorie, Titel, Beschreibung, Hersteller und Bild, dazu kategoriespezifische Angaben. Hochladen kannst du im Seller Portal, per Datei-Import (CSV/XML) oder über die Marketplace Seller API."
    },
    "mirakl-integration": {
      "checklist": [
        "Weg wählen: Seller Portal von Hand (wenige Artikel), Datei-Import CSV/XML (mittleres Sortiment), Software-Partner oder eigene API-Anbindung (größeres Sortiment, mehrere Kanäle)",
        "Im Technologiepartner-Netzwerk prüfen, ob deine Warenwirtschaft oder dein Shopsystem eine Kaufland-Schnittstelle hat",
        "Kategorien und Attribute einmal sauber zuordnen (Mapping)",
        "Mit wenigen Testartikeln starten, Ergebnis im Portal prüfen, dann den Rest",
        "Bestandsabgleich automatisieren, damit du nicht überverkaufst",
        "Bestellungen, Sendungsnummern und Rechnungen automatisch übertragen",
        "Eigene Entwicklung: Marketplace Seller API mit OpenAPI-Spezifikation und Seller API Playground nutzen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Technologiepartner-Netzwerk",
          "url": "https://www.kauflandglobalmarketplace.com/home/technologiepartner/"
        },
        {
          "label": "Kaufland: Datenpflege per API/Schnittstelle",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/datenpflege-per-api-schnittstelle/"
        },
        {
          "label": "Kaufland: Seller API Playground",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/seller-api-playground/"
        },
        {
          "label": "JTL-Wawi (Anbieterprofil)",
          "url": "/anbieter/jtl-wawi"
        },
        {
          "label": "plentymarkets (Anbieterprofil)",
          "url": "/anbieter/plentymarkets"
        },
        {
          "label": "Billbee (Anbieterprofil)",
          "url": "/anbieter/billbee"
        },
        {
          "label": "Afterbuy (Anbieterprofil)",
          "url": "/anbieter/afterbuy"
        },
        {
          "label": "Xentral (Anbieterprofil)",
          "url": "/anbieter/xentral"
        },
        {
          "label": "Tradebyte (Anbieterprofil)",
          "url": "/anbieter/tradebyte"
        },
        {
          "label": "Channable (Anbieterprofil)",
          "url": "/anbieter/channable"
        },
        {
          "label": "Lengow (Anbieterprofil)",
          "url": "/anbieter/lengow"
        },
        {
          "label": "Shopware (Anbieterprofil)",
          "url": "/anbieter/shopware"
        }
      ],
      "warning": "Wer auf mehreren Marktplätzen verkauft und den Bestand von Hand pflegt, überverkauft früher oder später. Händlerbedingte Stornos zählen bei Kaufland in die Stornoquote, Zielwert unter 1 %.",
      "extendedNotes": [
        "Kaufland betreibt eine eigene Schnittstelle (Marketplace Seller API). Kaufland nennt als Anbindungswege die eigene API und die Partner im Technologiepartner-Netzwerk. Ältere Anleitungen sprechen von einem Mirakl-Connector; auf Kauflands Seiten taucht Mirakl nicht auf.",
        "Warenwirtschaft (JTL, plentymarkets, Xentral, Billbee, Afterbuy) lohnt sich, wenn du mehrere Kanäle aus einem Bestand bedienst. Feed-Tools (Channable, Lengow) sind stark bei Produktdaten, Bestellungen laufen dann meist über ein anderes System.",
        "Selbst machen oder abgeben: Für die Einrichtung gibt es im Kaufland-Agenturpartner-Netzwerk Dienstleister. Lass dir vorher zeigen, welche Prozesse (Artikel, Bestand, Bestellungen, Retouren, Rechnungen) automatisch laufen.",
        "Kosten: Preise der Software-Anbieter auf deren Preisseiten prüfen; viele rechnen nach Bestellungen oder Kanälen ab."
      ],
      "description": "Kaufland bietet das Seller Portal, Datei-Import (CSV/XML) und die eigene Marketplace Seller API. Warenwirtschaften und Shopsysteme aus dem Technologiepartner-Netzwerk binden Produkte, Bestand, Bestellungen und Rechnungen automatisch an."
    },
    "buy-box": {
      "checklist": [
        "Prüfen, ob andere Händler dasselbe Produkt (gleiche EAN) anbieten",
        "Preis, Versandkosten und Lieferzeit wettbewerbsfähig halten",
        "Smart Pricing aktivieren: Tiefstpreis hinterlegen, dann zwischen Standard und Plus wählen",
        "Bestand aktuell halten, ausverkaufte Angebote verlieren die BuyBox",
        "Keine ungültigen Artikel und keine nicht gefundenen EANs im Konto",
        "Preise, Lieferkosten und Lieferzeiten möglichst gleich wie auf anderen Plattformen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: BuyBox",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/buybox/"
        },
        {
          "label": "Kaufland: Smart Pricing",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/smart-pricing/"
        }
      ],
      "extendedNotes": [
        "Smart Pricing Standard passt deinen Preis so an, dass er beim Gewinn der BuyBox dem zweitbesten Angebot entspricht (wie eine Zweitpreis-Auktion). Bei gleichem Mindestpreis gewinnt das Angebot mit der schnellsten Lieferzeit.",
        "Smart Pricing Plus berücksichtigt zusätzlich den günstigsten online verfügbaren Preis inkl. Versand (aus Preisvergleichern) und kann deinen Preis senken oder erhöhen, nie unter deinen Tiefstpreis.",
        "Aktiviert wird Smart Pricing, sobald du einen Tiefstpreis hinterlegst (Portal, Datei-Import Spalte minimum_price oder API).",
        "Externe Repricer brauchst du dafür nicht zwingend. Wer mehrere Marktplätze zentral repricen will, vergleicht Anbieter wie SELLERLOGIC oder BQool.",
        "Bist du der einzige Anbieter einer EAN (z. B. Eigenmarke), hast du die BuyBox ohne Preiskampf."
      ],
      "description": "Teilen sich mehrere Händler ein Produkt, bekommt eines die BuyBox. Kaufland nennt Preis, Lieferzeit und gleiche Angaben wie auf anderen Plattformen als Hebel und bietet mit Smart Pricing eine eingebaute Preisanpassung."
    },
    "compliance": {
      "checklist": [
        "LUCID-Registrierung (Verpackungsregister, nach VerpackDG) und Systembeteiligung",
        "Elektrogeräte: WEEE-Registrierungsnummer der stiftung ear",
        "Batterien: Registrierung nach Batterierecht",
        "Kosmetik: CPNP-Notifizierung und verantwortliche Person",
        "GPSR: Hersteller bzw. verantwortliche Person und Sicherheitsinformationen",
        "Für FR, IT, ES, NL: eigene EPR-Registrierungen je Land oder EPR-Service by Kaufland",
        "Energielabel bei elektronischen Produkten, wo vorgeschrieben",
        "Konformitätserklärungen bereithalten"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: EPR-Richtlinien",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/epr-richtlinien/"
        },
        {
          "label": "Kaufland: EPR-Service by Kaufland",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/epr-richtlinien/epr-service-by-kaufland/"
        },
        {
          "label": "Kaufland: GPSR",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/gpsr/"
        },
        {
          "label": "Kaufland: EU-Verpackungsverordnung (PPWR)",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/eu-ppwr/"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "→ Guide: WEEE-Registrierung",
          "url": "/guides/weee-registrierung"
        },
        {
          "label": "→ Ratgeber: LUCID anmelden",
          "url": "/ratgeber/lucid-verpackungsregister-anmelden"
        }
      ],
      "description": "LUCID, WEEE, Batterien, Kosmetik und GPSR wie bei Amazon. Für Frankreich, Italien, Spanien und die Niederlande brauchst du zusätzlich EPR-Registrierungen je Land, die Kaufland gegen Gebühr übernehmen kann.",
      "extendedNotes": [
        "EPR-Service by Kaufland: Kaufland übernimmt in einigen Ländern Registrierung, Berechnung und Meldung der Öko-Beiträge. Servicegebühr 1,90 € je Produktkategorie und Monat, nur in Monaten mit Verkäufen; die Öko-Beiträge selbst werden ohne Aufschlag weiterberechnet (Stand 07.12.2026).",
        "Seit dem 12.08.2026 gilt in Deutschland das Verpackungsrecht-Durchführungsgesetz (VerpackDG). Die LUCID-Registrierung bleibt Pflicht."
      ]
    },
    "versand": {
      "checklist": [
        "Versandgruppen im Seller Portal anlegen: Transportzeit je Region",
        "Bearbeitungszeit je Angebot realistisch setzen (Lieferfenster = Bearbeitungszeit + Transportzeit)",
        "Jede Sendung mit gültiger Sendungsnummer versenden",
        "Paketdienst anbinden (DHL, DPD, GLS, Hermes, UPS) oder Versandtool wie Sendcloud",
        "Retourenadresse in der EU hinterlegen und Retouren-Einstellungen prüfen",
        "Optional: Fulfillment by Kaufland prüfen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Versand-Einstellungen",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/einstellungen/versand-einstellungen/"
        },
        {
          "label": "Kaufland: Retouren-Einstellungen",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/einstellungen/retouren-einstellungen/"
        },
        {
          "label": "Kaufland: Liefer-Performance KPI",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/service-performance/liefer-performance-kpi/"
        },
        {
          "label": "Sendcloud (Anbieterprofil)",
          "url": "/anbieter/sendcloud"
        },
        {
          "label": "DHL Geschäftskunden (Anbieterprofil)",
          "url": "/anbieter/dhl-geschaeftskunden"
        },
        {
          "label": "→ Versand-Vergleich DE",
          "url": "/tools/vergleich-versand-de"
        }
      ],
      "description": "Das Lieferfenster für Kunden ergibt sich aus Bearbeitungszeit und Transportzeit. Kaufland erwartet, dass höchstens 10 % zu spät und höchstens 10 % zu früh ankommen und mindestens 80 % der Sendungen eine Sendungsnummer haben.",
      "extendedNotes": [
        "Zielwerte laut Kaufland: verfrüht und verspätet zugestellte Bestelleinheiten jeweils höchstens 10 %, Rate verfolgbarer Sendungen mindestens 80 % (Stand 07.12.2026).",
        "Verzögert dein Paketdienst, verlängere die Lieferzeit vorübergehend, statt Verspätungen zu sammeln.",
        "Versandkosten für Kunden legst du selbst fest. Die Provision wird auch auf die Versandkosten berechnet."
      ]
    },
    "rechnung": {
      "checklist": [
        "Rechnung an Kunden selbst ausstellen und per Seller Portal, Schnittstelle oder API hochladen",
        "USt-Satz des Landes, in dem der Kunde sitzt (bei EU-Fernverkäufen über 10.000 €)",
        "Fortlaufende Rechnungsnummern",
        "Polen: BDO-Nummer auf der Rechnung angeben",
        "Recyclingabgaben in Ländern, die das verlangen, separat ausweisen",
        "Buchhaltungs-Tool anbinden (z. B. lexoffice, sevDesk, Easybill)"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Kundenrechnungen",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/kundenrechnungen/"
        },
        {
          "label": "Kaufland: Steuersätze",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/steuersaetze/"
        },
        {
          "label": "Easybill (Anbieterprofil)",
          "url": "/anbieter/easybill"
        },
        {
          "label": "lexoffice (Anbieterprofil)",
          "url": "/anbieter/lexoffice"
        },
        {
          "label": "sevDesk (Anbieterprofil)",
          "url": "/anbieter/sevdesk"
        },
        {
          "label": "Billbee (Anbieterprofil)",
          "url": "/anbieter/billbee"
        }
      ],
      "description": "Rechnungen an Kunden stellst du selbst aus und lädst sie hoch. Kaufland stellt dir die Provision in Rechnung und liefert am 1. jedes Monats die Monatsabrechnung.",
      "extendedNotes": [
        "Kunden-Tickets mit dem Grund \"Rechnung\" zählen in die händlerbedingte Ticketrate. Lade die Rechnung deshalb direkt beim Versand hoch.",
        "Landessprache ist laut Kaufland nicht Pflicht, lokale Behörden können bei einer Prüfung aber Rechnungen in der Landessprache verlangen."
      ]
    },
    "ppc": {
      "checklist": [
        "Sponsored Product Ads im Seller Portal starten, die 30 € Monatsguthaben aus Basic/Plus nutzen",
        "Mit automatischer Kampagne beginnen, dann manuelle Gebote auf Produktebene testen",
        "Gebote: Mindestgebot 0,01 €; du zahlst den Preis des zweithöchsten Gebots",
        "Sponsored Brand Ads für deine Marke prüfen",
        "Produktdaten zuerst vollständig machen: Kaufland verknüpft Suchbegriffe anhand deiner Produkte",
        "Wöchentlich Kosten je Verkauf prüfen und schwache Produkte aus Kampagnen nehmen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Sponsored Product Ads",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/sponsored-ads/sponsored-product-ads/"
        },
        {
          "label": "Kaufland: Sponsored Brand Ads",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/sponsored-ads/sponsored-brand-ads/"
        }
      ],
      "extendedNotes": [
        "Sponsored Product Ads erscheinen auf Kategorie-, Suchergebnis- und Produktdetailseiten. Abgerechnet wird pro Klick in einer Auktion; laut Kaufland zahlst du den Preis des zweithöchsten Gebots (Stand 07.12.2026).",
        "Wie hoch die Klickpreise in deiner Kategorie sind, zeigt nur ein Test. Starte klein und erhöhe dort, wo Verkäufe kommen."
      ],
      "description": "Kaufland Sponsored Product Ads werden pro Klick abgerechnet, das Mindestgebot liegt bei 0,01 €. Beide Tarife enthalten 30 € Werbeguthaben im Monat."
    },
    "tooling-reviews-cs": {
      "checklist": [
        "Kundenanfragen innerhalb von 48 Stunden beantworten (Kaufland erwartet 100 %), Wochenenden und Feiertage zählen nicht",
        "Vertretung für Urlaub und Krankheit regeln",
        "Helpdesk mit Kaufland-Anbindung prüfen, z. B. eDesk, Replyco oder Zendesk",
        "Keine Gegenleistung für Bewertungen anbieten",
        "Bestand über alle Kanäle zentral führen (Warenwirtschaft oder Multichannel-Tool)",
        "Retourenprozess so aufsetzen, dass Erstattungen schnell laufen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Kundenservice-KPIs",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/service-performance/kundenservice-kpis/"
        },
        {
          "label": "eDesk (Anbieterprofil)",
          "url": "/anbieter/edesk"
        },
        {
          "label": "Replyco (Anbieterprofil)",
          "url": "/anbieter/replyco"
        },
        {
          "label": "Zendesk (Anbieterprofil)",
          "url": "/anbieter/zendesk"
        },
        {
          "label": "Channable (Anbieterprofil)",
          "url": "/anbieter/channable"
        },
        {
          "label": "JTL-Wawi (Anbieterprofil)",
          "url": "/anbieter/jtl-wawi"
        }
      ],
      "extendedNotes": [
        "Händlerbedingte Tickets entstehen durch Lieferverzug, nicht erhaltene, unvollständige oder falsche Lieferung, Defekt/Schaden und fehlende Rechnung. Kaufland zeigt dir die Rate wöchentlich im Seller Portal.",
        "Ein Helpdesk lohnt sich, sobald du mehrere Marktplätze bedienst. Prüf vor dem Kauf, ob Kaufland-Tickets direkt angebunden sind und was das Tool je Nutzer kostet."
      ],
      "description": "Kundenservice ist bei Kaufland eine gemessene Kennzahl: Erstantwort innerhalb von 48 Stunden bei allen Tickets. Dazu kommen Bestandsabgleich über alle Kanäle und ein sauberer Retourenprozess."
    },
    "expansion": {
      "checklist": [
        "Länder wählen: Kaufland betreibt Marktplätze in DE, AT, CZ, SK, PL, FR, IT, ES und NL; die Grundgebühr gilt für alle",
        "Steuer klären: als EU-Händler OSS-Verfahren oder eine USt-IdNr. je Land; für Kaufland.es ist eine im VIES gültige USt-IdNr. Pflicht",
        "Ab mehr als 10.000 € Fernverkäufen an Privatkunden in andere EU-Länder gilt die USt des Ziellands",
        "Rechtstexte je Verkaufsland hinterlegen",
        "Produktdaten übersetzen; Kundenkommunikation in der Landessprache des Marktplatzes",
        "EPR-Pflichten je Land (FR, IT, ES, NL) erfüllen oder EPR-Service by Kaufland nutzen",
        "Polen: BDO-Nummer auf Rechnungen",
        "Versand und Retouren je Land festlegen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Steuerliche Registrierung",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/steuerliche-registrierung/"
        },
        {
          "label": "Kaufland: International verkaufen",
          "url": "https://www.kauflandglobalmarketplace.com/expand-your-business/"
        },
        {
          "label": "BZSt: One-Stop-Shop (OSS)",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html"
        },
        {
          "label": "→ Guide: OSS-Anmeldung",
          "url": "/guides/oss-anmeldung"
        },
        {
          "label": "DeepL Pro (Anbieterprofil)",
          "url": "/anbieter/deepl-pro"
        }
      ],
      "warning": "OSS ist keine Pflicht, sondern ein Meldeverfahren: Über 10.000 € EU-Fernverkäufen schuldest du die USt des Ziellands. Entweder meldest du sie zentral über OSS beim BZSt (quartalsweise) oder du registrierst dich in jedem Land einzeln.",
      "extendedNotes": [
        "10.000-€-Schwelle (§ 3c Abs. 4 UStG): Liegen die Fernverkäufe an Privatkunden in andere EU-Länder im Vorjahr und im laufenden Jahr nicht über 10.000 €, gilt deutsche USt. Kleinunternehmer-Regeln sind davon getrennt zu prüfen.",
        "Österreich ist für deutsche Händler der einfachste Einstieg (gleiche Sprache). Für CZ, SK, PL, FR, IT, ES und NL brauchst du Übersetzungen und Kundenservice in der Landessprache.",
        "Selbst machen oder abgeben: Übersetzungen mit DeepL vorbereiten und von Muttersprachlern prüfen lassen. Für OSS und ausländische Registrierungen lohnt ein Steuerberater oder ein Dienst wie Taxdoo oder hellotax."
      ],
      "description": "Eine Grundgebühr deckt alle neun Kaufland-Marktplätze (DE, AT, CZ, SK, PL, FR, IT, ES, NL). Für jedes weitere Land brauchst du Steuerregistrierung oder OSS, Rechtstexte, Übersetzungen, Kundenservice in der Landessprache und ggf. EPR-Registrierungen."
    },
    "performance": {
      "checklist": [
        "Wöchentlich die Service-Performance im Seller Portal prüfen",
        "Ticketreaktionszeit: alle Tickets innerhalb von 48 Stunden beantworten (Ziel 100 %)",
        "Händlerbedingte Stornoquote unter 1 % halten (Monatswert)",
        "Verspätete und verfrühte Zustellungen jeweils höchstens 10 %",
        "Rate verfolgbarer Sendungen mindestens 80 %",
        "Händlerbedingte Ticketrate beobachten (Lieferverzug, fehlende Lieferung, Falschlieferung, Defekt, Rechnung)",
        "Feiertage im Verkaufsland bei Lieferzeiten berücksichtigen"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Service-Performance",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/service-performance/"
        },
        {
          "label": "Kaufland: Kundenservice-KPIs",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/service-performance/kundenservice-kpis/"
        },
        {
          "label": "Kaufland: Liefer-Performance KPI",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/ihre-performance/service-performance/liefer-performance-kpi/"
        }
      ],
      "warning": "Kaufland kontaktiert Händler bei konkretem Handlungsbedarf und kann Verkaufsaktivitäten einschränken. Ausverkaufte Ware, falsche Preise und fehlerhafte Produktdaten zählen als händlerbedingte Stornos.",
      "extendedNotes": [
        "Händlerbedingte Stornogründe laut Kaufland: Ware nicht auf Lager, Preis falsch angegeben, Stornierung ohne Grund, fehlerhafte Produktdaten, Ware nicht erhalten, keine Reaktion des Händlers, Lieferverzug.",
        "Ältere Anleitungen nennen einen \"Performance-Score\" mit festen Gewichtungen. Kaufland veröffentlicht stattdessen einzelne Kennzahlen mit Zielwerten; an diesen solltest du dich orientieren.",
        "Produkthaftpflicht-Versicherung prüfen (Anbieter z. B. Hiscox, exali, siehe Anbieterprofile)."
      ],
      "description": "Kaufland misst einzelne Service-Kennzahlen: Ticketantwort binnen 48 Stunden (Ziel 100 %), händlerbedingte Stornos unter 1 %, verspätete bzw. verfrühte Zustellungen je höchstens 10 % und mindestens 80 % Sendungen mit Sendungsnummer."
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
        "Wyoming: Articles of Organization 100 $, danach jährlich Annual Report mit License Tax von mindestens 60 $ (0,0002 × Vermögen in Wyoming, falls höher). Quelle: Gebührenliste des Wyoming Secretary of State (sos.wyo.gov/Business/Docs/BusinessFees.pdf), Stand 12/2026.",
        "Delaware: Certificate of Formation 110 $, jährliche Annual Tax für LLCs 400 $ (fällig 1. Juni), auch ohne Umsatz. Lohnt sich, wenn du später Investoren aufnehmen willst, die Delaware erwarten. Stripe Atlas gründet LLCs nur in Delaware.",
        "New Mexico: 50 $ für die Articles, kein jährlicher Annual Report für LLCs. Am günstigsten im Unterhalt. Gebühr vor dem Filing im Portal enterprise.sos.nm.gov gegenprüfen.",
        "Texas, Florida, Nevada und andere: möglich. Vergleiche Gründungs- und Jahresgebühren beim jeweiligen Secretary of State. Ohne Bezug zu einem bestimmten Staat wählen Nicht-US-Gründer meist Wyoming oder New Mexico, mit Investorenplänen Delaware.",
        "Wichtig für die Wahl: Der Bundesstaat ändert nichts an der IRS-Pflicht (Form 5472) und nichts an der deutschen Besteuerung. Er bestimmt nur Gebühren, Jahrespflichten und Datenschutz im öffentlichen Register."
      ],
      "externalLinks": [
        {
          "label": "Wyoming SOS, Gebührenliste (PDF)",
          "url": "https://sos.wyo.gov/Business/Docs/BusinessFees.pdf"
        },
        {
          "label": "Anbieter: Stripe Atlas (nur Delaware)",
          "url": "/anbieter/stripe-atlas"
        },
        {
          "label": "Anbieter: Firstbase",
          "url": "/anbieter/firstbase"
        },
        {
          "label": "Anbieter: doola",
          "url": "/anbieter/doola"
        }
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
          "label": "New Mexico SOS Enterprise (Suche und Filing)",
          "url": "https://enterprise.sos.nm.gov"
        },
        {
          "label": "USPTO Trademark Search",
          "url": "https://tmsearch.uspto.gov"
        }
      ],
      "checklist": [
        "Namen in der Datenbank des Staats suchen (Links unten), auch ähnliche Schreibweisen",
        "Endung wählen: LLC, L.L.C. oder Limited Liability Company",
        "Keine geschützten Wörter wie Bank, Trust oder Insurance ohne Genehmigung",
        "Prüfen, ob die passende .com-Domain und ein US-Markenregister-Eintrag (USPTO) frei sind",
        "Exakt diese Schreibweise später überall verwenden: Articles, SS-4, Bank, Amazon, Stripe"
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
          "label": "Wyoming Registered Agent (Preise)",
          "url": "https://www.wyomingregisteredagent.com"
        },
        {
          "label": "Harbor Compliance, Registered Agent",
          "url": "https://www.harborcompliance.com/registered-agent"
        },
        {
          "label": "Anbieter: Northwest Registered Agent",
          "url": "/anbieter/northwest-registered-agent"
        },
        {
          "label": "Cloud Peak Law (heute wyomingllcattorney.com)",
          "url": "https://wyomingllcattorney.com"
        },
        {
          "label": "Anbieter: Firstbase (Agent + Mailroom)",
          "url": "/anbieter/firstbase"
        },
        {
          "label": "Anbieter: doola",
          "url": "/anbieter/doola"
        },
        {
          "label": "Anbieter: Bizee",
          "url": "/anbieter/bizee-incfile"
        }
      ],
      "extendedNotes": [
        "Registered Agent und Postadresse sind zwei Dinge. Der Agent ist die gesetzliche Zustelladresse für Behörden und Klagen im Gründungsstaat. Die Mailing- oder Business-Adresse ist die Anschrift, die du auf Formularen und gegenüber Partnern nutzt. Viele Anbieter verkaufen beides, aber als getrennte Posten.",
        "Wyoming Registered Agent: 99 $/Jahr für den Agenten, LLC-Gründung für 202 $ inklusive Staatsgebühr, Postadresse mit Scan-Service 19 $/Monat (laut eigener Website, Stand 12/2026).",
        "Harbor Compliance: 99 $ im ersten Jahr, danach 159 $/Jahr (laut eigener Website, Stand 12/2026).",
        "Northwest Registered Agent und Cloud Peak Law: Preise auf der jeweiligen Website prüfen, wir konnten sie im Dezember 2026 nicht automatisch abrufen.",
        "Komplettpakete für Nicht-US-Gründer: Stripe Atlas 500 $ einmalig inklusive Staatsgebühr, EIN und erstem Jahr Agent, danach 100 $/Jahr, nur Delaware. Firstbase: Agent 299 $/Jahr, Steuer-Filing 899 $/Jahr. doola Starter 193 $/Jahr als Aktionspreis (regulär 297 $). Bizee ab 0 $ plus Staatsgebühr. Alle Preise Stand 12/2026 laut Anbieterseiten.",
        "Achte beim Vergleich darauf, was ab dem zweiten Jahr kostet. Lockpreise im ersten Jahr sind üblich, die Verlängerung ist der eigentliche Preis.",
        "Die Agent-Adresse taugt nicht für alles: Mercury lehnt laut eigener Hilfe Registered-Agent- und virtuelle Adressen als Firmenadresse ab. Kläre vor der Bank, welche Adresse du dort angibst."
      ],
      "description": "Jeder Bundesstaat verlangt einen Registered Agent mit physischer Adresse im Staat. Viele Anbieter verkaufen dazu eine Postadresse mit Scan-Service. Vergleiche die Preise ab dem zweiten Jahr und kläre vorher, ob deine Bank diese Adresse als Firmenadresse akzeptiert.",
      "checklist": [
        "Anbieter wählen und Preis ab Jahr 2 notieren",
        "Prüfen, ob Annual-Report-Erinnerung oder -Filing enthalten ist",
        "Prüfen, ob eine Postadresse mit Scan-Service dabei ist oder extra kostet",
        "Kündigungsweg und Auto-Renewal notieren",
        "Agent-Name und Adresse exakt so in die Articles übernehmen"
      ]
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
          "label": "Delaware Division of Corporations",
          "url": "https://corp.delaware.gov"
        },
        {
          "label": "New Mexico SOS Enterprise (Filing)",
          "url": "https://enterprise.sos.nm.gov"
        }
      ],
      "extendedNotes": [
        "Wyoming direkt beim Secretary of State: online über WyoBiz (sos.wyo.gov, Online Business Services, New Business Entity Wizard). Gebühr 100 $, Zahlung per Kreditkarte. So sparst du die Servicegebühr eines Anbieters.",
        "Pflichtangaben in Wyoming: LLC-Name mit Endung, Principal Office Address, Name und Adresse des Registered Agent in Wyoming, Name und Unterschrift des Organizers.",
        "Papierweg Wyoming: PDF ausfüllen und mit Scheck oder Money Order an Wyoming Secretary of State, Herschler Building East, 122 W 25th St, Suite 101, Cheyenne, WY 82002-0020, USA. Dauert deutlich länger als online.",
        "Delaware: Certificate of Formation (110 $) über die Division of Corporations oder über deinen Registered Agent. New Mexico: Articles (50 $) über enterprise.sos.nm.gov.",
        "Selbst machen oder abgeben: Wenn du nur filen willst, kostet es dich die Staatsgebühr und etwa eine Stunde. Ein Paketanbieter lohnt sich, wenn er auch EIN, Agent und Erinnerungen übernimmt. Prüfe, ob die Staatsgebühr im Paketpreis steckt.",
        "Ergebnis ist das gestempelte Certificate oder die Articles mit Filing-Nummer. Speichere das PDF, Bank und IRS fragen danach."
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
          "label": "Instructions for Form SS-4 (IRS)",
          "url": "https://www.irs.gov/instructions/iss4"
        }
      ],
      "warning": "Line 7b nicht leer lassen. Die IRS-Anleitung sagt: Hat die verantwortliche Person keine SSN oder ITIN und kann keine bekommen, trägst du „foreign“ oder „N/A“ ein. Und schick den Antrag nicht doppelt, sonst bekommst du im schlechtesten Fall zwei EINs.",
      "extendedNotes": [
        "Der Online-Antrag der IRS setzt eine SSN oder ITIN voraus. Ohne beides bleiben dir Telefon, Fax oder Post.",
        "Telefon (nur für Antragsteller ohne Sitz in den USA): +1 267-941-1099, kein Gratis-Anruf, Montag bis Freitag 6 bis 23 Uhr Eastern Time, also 12 bis 5 Uhr deutscher Zeit. Die EIN gibt es meist direkt im Gespräch. Füll das SS-4 vorher aus, die IRS-Mitarbeiter fragen es Zeile für Zeile ab.",
        "Fax aus dem Ausland: +1 304-707-9471. Laut IRS kommt die EIN per Fax in der Regel binnen 4 Werktagen zurück, wenn du eine Rückfaxnummer angibst. Online-Faxdienste funktionieren.",
        "Die Nummer 855-641-6935 ist nur für Antragsteller mit Sitz in einem US-Bundesstaat. Ohne US-Sitz und innerhalb der USA gilt 855-215-1627.",
        "Post (ohne US-Sitz): Internal Revenue Service, Attn: EIN International Operation, Cincinnati, OH 45999, USA. Laut IRS rund 4 Wochen.",
        "Line 9a: Für eine Single-Member-LLC eines Ausländers kreuzt du „Other“ an und schreibst laut IRS-Anleitung „Foreign-owned U.S. disregarded entity filing Form 5472“ dazu.",
        "Line 12 (Closing month): meist December für das Kalenderjahr.",
        "Third Party Designee: Wenn ein Dienstleister den Antrag für dich stellt, trägst du ihn im Designee-Feld ein und unterschreibst. Seine Vollmacht endet mit Vergabe der EIN.",
        "Abgeben oder selbst machen: Der Anruf kostet dich 30 bis 60 Minuten und eine Telefonrechnung. Paketanbieter wie Stripe Atlas, Firstbase oder doola haben die EIN im Paket, Einzelservices nehmen dafür Geld. Die IRS selbst verlangt nichts."
      ],
      "description": "Die EIN ist die Steuernummer der LLC. Ohne SSN oder ITIN geht der Online-Antrag nicht. Für Gründer ohne US-Sitz gibt es den Telefonweg (+1 267-941-1099), Fax (+1 304-707-9471, Antwort meist binnen 4 Werktagen) oder Post (rund 4 Wochen). Die IRS verlangt keine Gebühr.",
      "checklist": [
        "SS-4 vollständig ausfüllen, bevor du anrufst oder faxt",
        "Line 7b: „foreign“ oder „N/A“, wenn du keine SSN/ITIN hast",
        "Line 9a: Other + „Foreign-owned U.S. disregarded entity filing Form 5472“",
        "Line 10: Started new business, Line 12: December",
        "Unterschrift als Member, Rückfaxnummer angeben",
        "EIN-Bestätigung (CP 575 oder Fax-Bestätigung) als PDF ablegen"
      ]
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
          "label": "Cloud Peak Law, Wyoming-Vorlagen",
          "url": "https://wyomingllcattorney.com"
        }
      ],
      "description": "Wyoming und New Mexico schreiben kein Operating Agreement vor, Banken und Steuerberater wollen es trotzdem sehen. Für eine Ein-Personen-LLC reicht eine solide Vorlage.",
      "extendedNotes": [
        "Kostenlose Vorlagen haben viele Registered Agents im Kundenbereich. Ein US-Anwalt kostet für ein einfaches Single-Member-Agreement grob einige hundert Dollar.",
        "Schreib Name und Adresse exakt wie in den Articles. Unterschrift reicht, eine Beglaubigung brauchst du nicht."
      ]
    },
    "boi": {
      "checklist": [
        "Prüfen: Wurde deine LLC in einem US-Bundesstaat gegründet? Dann bist du von der BOI-Meldung befreit.",
        "Keinen Dienstleister für eine BOI-Meldung bezahlen, der Posten fällt weg",
        "Alte Angebote oder Rechnungen für „BOI Filing“ kündigen bzw. reklamieren",
        "Pflicht bleibt nur für ausländische Gesellschaften, die sich in einem US-Staat registriert haben (foreign reporting companies)"
      ],
      "externalLinks": [
        {
          "label": "FinCEN, Beneficial Ownership Information (Stand der Regel)",
          "url": "https://www.fincen.gov/boi"
        }
      ],
      "warning": "Seit der Endregel vom August 2026 sind US-Gesellschaften dauerhaft befreit. Wer dir noch eine BOI-Meldung für deine US-LLC verkaufen will, verkauft dir nichts, was du brauchst.",
      "extendedNotes": [
        "FinCEN schreibt dazu: „U.S. companies are exempt from BOI reporting requirements and therefore, are no longer required to file BOI reports.“ Die Ausnahme kam zuerst mit der Interim Final Rule vom 26.03.2025 und wurde mit der Endregel vom 11.08.2026 dauerhaft.",
        "Das gilt unabhängig davon, wo du als Gründer wohnst. Entscheidend ist, dass die LLC in den USA gegründet wurde."
      ],
      "description": "Die BOI-Meldung an FinCEN ist für US-Gesellschaften entfallen, auch für LLCs mit Gründern aus Deutschland. Du musst nichts melden."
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
          "label": "Anbieter: Mercury",
          "url": "/anbieter/mercury"
        },
        {
          "label": "Anbieter: Wise Business",
          "url": "/anbieter/wise-business"
        },
        {
          "label": "Anbieter: Relay",
          "url": "/anbieter/relay"
        },
        {
          "label": "Anbieter: Payoneer",
          "url": "/anbieter/payoneer"
        },
        {
          "label": "Anbieter: Airwallex",
          "url": "/anbieter/airwallex"
        }
      ],
      "extendedNotes": [
        "Mercury: nimmt laut eigener Hilfe auch Gründer, die nicht in den USA wohnen. Als Firmenadresse akzeptiert Mercury aber keine Postfächer, virtuellen Adressen oder Registered-Agent-Adressen und kann einen Nachweis über US-Geschäftstätigkeit verlangen. Plane dafür eine echte Adresse ein.",
        "Wise Business: USD-Kontodaten mit Routing- und Kontonummer für ACH-Eingänge, kein klassisches US-Bankkonto. Reicht für Auszahlungen von Amazon, Stripe und Kunden.",
        "Payoneer und Airwallex: gut als Empfangskonto für Marktplatz-Auszahlungen, für ausgehende US-Zahlungen eingeschränkter als eine Bank.",
        "Relay: Frag vor dem Antrag nach, ob Relay ohne SSN oder ITIN eröffnet. Bisher war das eine Hürde für Gründer ohne US-Steuernummer.",
        "Filialbanken wie Chase, Bank of America oder Wells Fargo eröffnen Firmenkonten für Nicht-Residenten in der Regel nur mit Besuch in einer US-Filiale.",
        "Häufigster Ablehnungsgrund in der Praxis: Adresse und Name passen nicht exakt zu Articles und EIN-Bescheid, oder das Geschäftsmodell ist nicht klar beschrieben. Leg eine kurze Beschreibung mit Website, Produkten und Kundenländern bereit."
      ],
      "description": "Für eine frische LLC ohne US-Wohnsitz sind Fintechs der realistische Weg: Mercury (echtes Konto, strenge Adressregeln), Wise Business (USD-Kontodaten), Payoneer oder Airwallex (Empfang). Filialbanken wollen dich meist persönlich sehen."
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
          "label": "Anbieter: Xero",
          "url": "/anbieter/xero"
        },
        {
          "label": "Wave",
          "url": "https://www.waveapps.com"
        },
        {
          "label": "Bench (managed bookkeeping)",
          "url": "https://www.bench.co"
        },
        {
          "label": "Pilot (managed bookkeeping)",
          "url": "https://pilot.com"
        }
      ],
      "warning": "Fang mit der Buchhaltung nicht erst zum Jahresende an. Nachträgliches Aufarbeiten (Catch-up Bookkeeping) kostet beim CPA deutlich mehr als ein monatlicher Abgleich mit dem Kontoauszug.",
      "extendedNotes": [
        "QuickBooks ist bei US-Steuerberatern (CPA) Standard. Wenn dein CPA damit arbeitet, spart dir das Abstimmung.",
        "Xero US: Listenpreise laut Website Early 27 $/Monat, Growing 59 $/Monat, Established 97 $/Monat, in den ersten drei Monaten oft stark rabattiert (Stand 12/2026).",
        "Wave: Buchhaltung kostenlos, Zusatzfunktionen kosten extra.",
        "Bench bietet laut Website laufende Buchhaltung ab 399 $/Monat (Stand 12/2026). Pilot nennt Preise auf Anfrage. Managed Bookkeeping lohnt sich erst, wenn du viele Transaktionen hast.",
        "Für eine LLC mit wenigen Buchungen reicht oft eine saubere Tabelle plus Kontoauszüge, solange jede Zahlung zwischen dir und der LLC erkennbar ist. Genau diese Zahlungen braucht der CPA für Form 5472.",
        "Owner's Draw: Bei einer Single-Member-LLC zahlst du dir kein Gehalt, du entnimmst. Entnahmen und Einlagen sind meldepflichtige Transaktionen in Form 5472.",
        "Die IRS-Anleitung zu Form 5472 verlangt Aufzeichnungen über die Transaktionen mit dir als Eigentümer. Fehlen sie, droht dieselbe Strafe wie für ein fehlendes Formular."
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
          "label": "Sales Tax Institute (Übersicht)",
          "url": "https://www.salestaxinstitute.com"
        },
        {
          "label": "Streamlined Sales Tax Project",
          "url": "https://www.streamlinedsalestax.org"
        },
        {
          "label": "Anrok (Sales Tax für SaaS)",
          "url": "https://www.anrok.com"
        },
        {
          "label": "Tool: Sales-Tax-Nexus-Check",
          "url": "/cockpit/sales-tax-nexus"
        }
      ],
      "warning": "Sales Tax betrifft dich, sobald du in einem Bundesstaat die Schwelle für Economic Nexus überschreitest. Schwellen und Regeln unterscheiden sich je Staat und ändern sich. Prüfe sie bei der Steuerbehörde des Staats, bevor du dich darauf verlässt.",
      "extendedNotes": [
        "South Dakota v. Wayfair (2018): Seitdem dürfen Bundesstaaten Sales Tax auch von Händlern ohne physische Präsenz verlangen, sobald Umsatz- oder Transaktionsschwellen erreicht sind (Economic Nexus).",
        "Marketplace Facilitator: Amazon, Etsy, eBay und Walmart ziehen in den meisten Staaten die Sales Tax selbst ein und führen sie ab. Ob du für diese Verkäufe trotzdem registriert sein oder Nullmeldungen abgeben musst, regelt jeder Staat anders.",
        "Eigener Shop (Shopify, WooCommerce): Hier bist du selbst zuständig. Shopify Tax, Stripe Tax, TaxJar oder Avalara zeigen dir, wo du Schwellen erreichst.",
        "SaaS wird nicht überall besteuert. Anrok und Avalara führen dazu je Staat Listen.",
        "Selbst machen oder abgeben: Bei ein bis drei Staaten ist Selbstmelden machbar. Ab mehreren Staaten mit monatlichen Fristen lohnt ein Filing-Service, Preise je nach Anbieter und Zahl der Staaten.",
        "Die IRS hat mit Sales Tax nichts zu tun. Zuständig ist das Department of Revenue jedes einzelnen Staats."
      ],
      "description": "Sales Tax ist Sache der einzelnen Bundesstaaten. Seit dem Wayfair-Urteil 2018 reicht wirtschaftliche Präsenz (Umsatz oder Zahl der Transaktionen über der Schwelle des Staats). Marktplätze wie Amazon führen die Steuer meist selbst ab, im eigenen Shop bist du zuständig."
    },
    "estimated-tax": {
      "checklist": [
        "Mit US-CPA klären, ob deine LLC in den USA gewerblich tätig ist (ETBUS) und ob Gewinne einer US-Betriebsstätte zuzurechnen sind",
        "Wenn nein: keine Estimated Tax, aber trotzdem jedes Jahr Form 5472 mit Pro-forma-1120",
        "Wenn ja: Steuererklärung 1040-NR für dich als Eigentümer, Vorauszahlungen über Form 1040-ES (NR)",
        "Für die 1040-NR brauchst du eine ITIN (W-7 wird mit der Erklärung eingereicht)",
        "Zahlung über IRS Direct Pay oder EFTPS",
        "Ergebnis und Belege an den deutschen Steuerberater geben"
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
      "warning": "Ob deine LLC US-Einkommen versteuern muss, hängt am Einzelfall: Personal, Büro oder abhängige Vertreter in den USA, Betriebsstätte nach dem DBA. Lass das einmal von einem US-CPA prüfen, statt es zu raten.",
      "extendedNotes": [
        "Eine Single-Member-LLC zahlt selbst keine Bundessteuer. Steuerpflichtig wärst du als Eigentümer, und zwar nur, wenn die LLC in den USA gewerblich tätig ist und Gewinne einer US-Betriebsstätte zuzurechnen sind.",
        "Multi-Member-LLC: gilt in den USA standardmäßig als Partnership und gibt Form 1065 ab. Für ausländische Partner gelten Quellensteuer-Regeln, das gehört in Profi-Hände.",
        "Online-Geschäft ohne Personal, Büro oder abhängige Vertreter in den USA führt in vielen Fällen zu keiner US-Einkommensteuer. Bei eigenem US-Lager oder US-Mitarbeitern sieht das anders aus. Lass diese Fälle prüfen.",
        "Wenn US-Steuer anfällt, regelt das DBA Deutschland-USA, ob und wie Deutschland sie berücksichtigt. Das ist Sache deines deutschen Steuerberaters."
      ],
      "description": "Die meisten Gründer mit reinem Online-Geschäft aus Deutschland zahlen über die LLC keine US-Einkommensteuer. Ob das für dich gilt, hängt an US-Personal, US-Büro oder abhängigen Vertretern. Nur wenn US-Steuer anfällt, kommen 1040-NR, ITIN und Vorauszahlungen ins Spiel."
    },
    "itin": {
      "externalLinks": [
        {
          "label": "Form W-7 PDF (IRS)",
          "url": "https://www.irs.gov/pub/irs-pdf/fw7.pdf"
        },
        {
          "label": "Instructions for Form W-7 (IRS)",
          "url": "https://www.irs.gov/instructions/iw7"
        },
        {
          "label": "IRS, Acceptance Agents in Deutschland",
          "url": "https://www.irs.gov/individuals/international-taxpayers/acceptance-agents-germany"
        }
      ],
      "extendedNotes": [
        "Eine ITIN gibt es nur für einen Steuerzweck. Laut IRS reichst du die W-7 in der Regel zusammen mit der Steuererklärung ein, für die du die ITIN brauchst, und heftest sie vorne an. Für einige Fälle gibt es Ausnahmen, die in der W-7-Anleitung aufgezählt sind.",
        "Postanschrift: Internal Revenue Service, ITIN Operation, P.O. Box 149342, Austin, TX 78714-9342, USA.",
        "Bearbeitungszeit laut IRS: 7 Wochen, 9 bis 11 Wochen in der Hochsaison (15. Januar bis 30. April) oder wenn du aus dem Ausland einreichst.",
        "Ein Certifying Acceptance Agent (CAA) prüft deinen Pass und gibt ihn dir sofort zurück. Ohne CAA musst du das Original oder eine beglaubigte Kopie der ausstellenden Behörde schicken. Eine deutsche Notarbeglaubigung reicht nicht.",
        "Für eine Single-Member-LLC ohne US-Steuerpflicht brauchst du keine ITIN, die EIN genügt."
      ],
      "description": "Die ITIN brauchst du nur, wenn du persönlich eine US-Steuererklärung abgeben musst oder eine Ausnahme der W-7-Anleitung greift. Für Bank, Amazon und Form 5472 genügt die EIN der LLC."
    },
    "5472-1120": {
      "externalLinks": [
        {
          "label": "Instructions for Form 5472 (IRS)",
          "url": "https://www.irs.gov/instructions/i5472"
        },
        {
          "label": "Form 5472 PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/f5472.pdf"
        },
        {
          "label": "Form 1120 PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/f1120.pdf"
        },
        {
          "label": "Form 7004 (Verlängerung)",
          "url": "https://www.irs.gov/forms-pubs/about-form-7004"
        }
      ],
      "warning": "25.000 $ Strafe je Formular, wenn Form 5472 fehlt, zu spät kommt oder im Wesentlichen unvollständig ist. Die gleiche Strafe gilt, wenn du die vorgeschriebenen Aufzeichnungen nicht führst. Läuft das Versäumnis nach einer IRS-Mahnung mehr als 90 Tage weiter, kommen je 30 Tage weitere 25.000 $ hinzu.",
      "extendedNotes": [
        "Wer muss: jede US-LLC, die vollständig einer ausländischen Person gehört und steuerlich ignoriert wird (foreign-owned U.S. disregarded entity). Sie reicht jedes Jahr eine Pro-forma-1120 mit Form 5472 ein, auch ohne Umsatz, sobald es Transaktionen mit dir gab. Schon die Zahlung der Gründungskosten durch dich zählt.",
        "Elektronisch geht nicht. Laut IRS: „If you are a foreign-owned U.S. DE, you cannot file Form 5472 electronically.“",
        "Einreichen per Fax (300 DPI oder besser) an +1 855-887-7737 oder per Post an: Internal Revenue Service, 1973 Rulon White Blvd, M/S 6112, Attn: PIN Unit, Ogden, UT 84201, USA. Oben auf die 1120 schreibst du „Foreign-owned U.S. DE“.",
        "Frist: 15. April des Folgejahres bei Kalenderjahr. Verlängerung um sechs Monate mit Form 7004, die ebenfalls an dieselbe Fax-Nummer oder Adresse geht, oben ebenfalls mit „Foreign-owned U.S. DE“.",
        "Pro-forma-1120 heißt: nur Kopfdaten (Name, Adresse, EIN, Gründungsdatum, Vermögen), keine Gewinnrechnung.",
        "Selbst machen oder abgeben: Mit sauberer Liste deiner Ein- und Auszahlungen ist das Formular in ein bis zwei Stunden machbar. Firstbase verlangt für Tax Filing 899 $/Jahr, viele CPAs liegen darunter oder darüber. Die Strafe ist so hoch, dass sich ein zweiter Blick lohnt."
      ],
      "description": "Jede LLC, die ganz dir als Ausländer gehört, reicht jährlich Form 5472 mit einer Pro-forma-1120 ein, per Fax oder Post, nicht elektronisch. Frist 15. April, Verlängerung mit Form 7004. Strafe 25.000 $ je fehlendem oder unvollständigem Formular.",
      "checklist": [
        "Alle Zahlungen zwischen dir und der LLC im Jahr auflisten (Einlagen, Entnahmen, Darlehen, bezahlte Rechnungen)",
        "Pro-forma-1120: nur Kopfdaten, oben „Foreign-owned U.S. DE“",
        "Form 5472 Part I bis IV ausfüllen, Teil zu dir als 25-%-Eigentümer",
        "Bis 15. April faxen (+1 855-887-7737) oder per Post nach Ogden schicken",
        "Bei Bedarf vorher Form 7004 für sechs Monate Verlängerung",
        "Faxbestätigung bzw. Einlieferungsbeleg aufheben"
      ]
    },
    "annual-report": {
      "extendedNotes": [
        "Wyoming: Annual Report mit License Tax von mindestens 60 $ jährlich, fällig im Monat des Gründungsjubiläums. Wer nicht zahlt, riskiert die Auflösung durch den Staat, die Wiederaufnahme (Reinstatement) kostet 100 $ plus Rückstände.",
        "Delaware: Annual Tax 400 $ pro Jahr für LLCs, fällig zum 1. Juni, auch wenn die LLC keinen Umsatz hatte.",
        "New Mexico: kein Annual Report für LLCs.",
        "Viele Registered Agents erinnern dich oder erledigen das Filing gegen Aufpreis. Prüfe, ob das in deinem Paket steckt."
      ],
      "description": "Wyoming: Annual Report mit mindestens 60 $ License Tax. Delaware: 400 $ Annual Tax zum 1. Juni. New Mexico: kein Annual Report. Wer nicht zahlt, verliert den Good Standing und riskiert die Auflösung."
    },
    "de-anrechnung": {
      "checklist": [
        "Mit deutschem Steuerberater mit US-Erfahrung sprechen, bevor die LLC Umsatz macht",
        "Einordnung der LLC nach dem Typenvergleich klären: wie eine Kapitalgesellschaft oder wie eine Personengesellschaft (BMF-Schreiben vom 19.03.2004)",
        "Ort der Geschäftsleitung bestimmen: Wo triffst du die wichtigen Entscheidungen? Liegt er in Deutschland, ist eine wie eine Kapitalgesellschaft eingeordnete LLC hier unbeschränkt körperschaftsteuerpflichtig (§ 10 AO, § 1 KStG)",
        "Bei Einordnung als Kapitalgesellschaft: Hinzurechnungsbesteuerung prüfen (§§ 7 ff. AStG). Passive Einkünfte gelten als niedrig besteuert, wenn die Belastung unter 15 % liegt (§ 8 Abs. 5 AStG)",
        "Mitteilung nach § 138 Abs. 2 AO ans Finanzamt: Beteiligung an ausländischer Gesellschaft ab 10 % bzw. Anschaffungskosten über 150.000 €, mit der Steuererklärung, spätestens 14 Monate nach Jahresende",
        "Jährlich Unterlagen aus den USA (Kontoauszüge, Buchhaltung, Form 5472) an den Steuerberater geben"
      ],
      "warning": "Wer die LLC vom Schreibtisch in Deutschland aus führt, hat die Geschäftsleitung meist in Deutschland. Dann zahlst du die Steuer hier, egal was in den USA anfällt. „0 % US-Steuer“ heißt nicht „0 % Steuer“.",
      "description": "In Deutschland entscheidet der Typenvergleich, ob deine LLC wie eine Personen- oder Kapitalgesellschaft behandelt wird. Danach richten sich Gewinnzurechnung, Ort der Geschäftsleitung, Hinzurechnungsbesteuerung und die Meldepflicht nach § 138 AO.",
      "extendedNotes": [
        "Das BMF sagt zur US-LLC: Eine generelle Aussage über die Einordnung ist nicht möglich, es zählt die konkrete Gestaltung im Einzelfall (BMF-Schreiben vom 19.03.2004, IV B 4 - S 1301 USA - 22/04, laut Positivliste des BMF weiter anwendbar).",
        "Wird die LLC wie eine Personengesellschaft eingeordnet, werden dir die Gewinne direkt zugerechnet. Wird sie wie eine Kapitalgesellschaft eingeordnet, zählt, wo sie geleitet wird, und Ausschüttungen an dich sind Kapitalerträge.",
        "Die Mitteilungspflicht nach § 138 AO ist bußgeldbewehrt, bis 25.000 € (§ 379 AO).",
        "Für die Hinzurechnungsbesteuerung ist entscheidend, ob die Einkünfte aktiv sind. Handel und Dienstleistungen zählen nur dann als aktiv, wenn die Gesellschaft ohne Mitwirkung des deutschen Gesellschafters arbeitet (§ 8 Abs. 1 Nr. 4 und 5 AStG). Bei Ein-Personen-LLCs ist das oft schwer zu belegen.",
        "Kosten: Ein Erstgespräch mit einem Steuerberater mit US-Erfahrung ist gut investiert. Frag vorab nach Pauschale oder Stundensatz."
      ],
      "externalLinks": [
        {
          "label": "BMF-Schreiben US-LLC im Körperschaftsteuer-Handbuch",
          "url": "https://ao.bundesfinanzministerium.de/ksth/2026/B-Anlagen/Anlage-10/inhalt.html"
        },
        {
          "label": "§ 138 AO (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__138.html"
        },
        {
          "label": "§ 8 AStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/astg/__8.html"
        },
        {
          "label": "Tool: DBA-CFC-Rechner",
          "url": "/cockpit/dba-cfc"
        }
      ]
    },
    "dissolution": {
      "checklist": [
        "Offene Rechnungen, Gebühren und Steuern begleichen",
        "Restguthaben an dich auszahlen und dokumentieren",
        "Bankkonto schließen",
        "Auflösung beim Staat einreichen: Wyoming Articles of Dissolution 60 $, Delaware Certificate of Cancellation, New Mexico Articles of Dissolution (Gebühr jeweils vor Einreichung beim Staat prüfen)",
        "Letzte Form 5472 mit Pro-forma-1120 für das letzte Jahr einreichen, als final markieren",
        "EIN-Konto bei der IRS schließen lassen (Brief mit EIN, Name, Adresse, Grund, Kopie des EIN-Bescheids)",
        "Registered Agent kündigen, sonst läuft die Jahresgebühr weiter",
        "Deutschen Steuerberater informieren (Auflösung kann in Deutschland steuerliche Folgen haben)",
        "Unterlagen aufbewahren"
      ],
      "externalLinks": [
        {
          "label": "Wyoming SOS, Gebührenliste (Dissolution 60 $)",
          "url": "https://sos.wyo.gov/Business/Docs/BusinessFees.pdf"
        },
        {
          "label": "Delaware Division of Corporations",
          "url": "https://corp.delaware.gov"
        },
        {
          "label": "New Mexico SOS Enterprise",
          "url": "https://enterprise.sos.nm.gov"
        },
        {
          "label": "IRS, Canceling an EIN",
          "url": "https://www.irs.gov/businesses/small-businesses-self-employed/canceling-an-ein-closing-your-account"
        }
      ],
      "warning": "Eine LLC, die du nicht formell auflöst, bleibt mit allen Pflichten bestehen: Annual Report, Agent-Gebühr und Form 5472. Auflösen, sobald du sie nicht mehr brauchst.",
      "extendedNotes": [
        "Reihenfolge: erst Konten leeren und Rechnungen bezahlen, dann beim Staat auflösen, dann die letzte Form 5472 und die EIN-Schließung.",
        "Die IRS schließt ein EIN-Konto nur, wenn alle fälligen Erklärungen abgegeben sind. Die Anleitung steht auf der verlinkten IRS-Seite.",
        "Lässt du die LLC einfach liegen, löst der Staat sie irgendwann wegen fehlender Zahlungen auf (Administrative Dissolution). Die Rückstände und die Pflicht zu Form 5472 für die Jahre davor bleiben trotzdem.",
        "Viele Registered Agents bieten die Auflösung als Paket an. Vergleiche das mit der reinen Staatsgebühr."
      ],
      "description": "Wenn du die LLC nicht mehr brauchst, löse sie formell auf: Konten leeren, Auflösung beim Staat einreichen, letzte Form 5472 abgeben, EIN-Konto schließen, Agent kündigen."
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
          "label": "Companies Registry, ICRIS (Namenssuche)",
          "url": "https://www.icris.cr.gov.hk"
        },
        {
          "label": "Companies Registry, Gebührenübersicht",
          "url": "https://www.cr.gov.hk/en/services/fees.htm"
        }
      ],
      "checklist": [
        "Englischen Namen mit Endung „Limited“ wählen, optional einen chinesischen Namen mit 有限公司",
        "Im ICRIS-Register nach gleichen und sehr ähnlichen Namen suchen",
        "Keine Wörter, die eine Genehmigung brauchen (z. B. Bank, Trust, Insurance)",
        "Domain und Markenlage in deinen Zielmärkten prüfen"
      ]
    },
    "secretary": {
      "externalLinks": [
        {
          "label": "Anbieter: Osome HK",
          "url": "/anbieter/osome-hk"
        },
        {
          "label": "Anbieter: Sleek HK",
          "url": "/anbieter/sleek-hk"
        },
        {
          "label": "Statrys (Konto + Gründungspaket)",
          "url": "https://statrys.com"
        },
        {
          "label": "Companies Registry, FAQ Directors und Company Secretary",
          "url": "https://www.cr.gov.hk/en/faq/local-company/directors-secretary.htm"
        }
      ],
      "extendedNotes": [
        "Laut Companies Registry muss eine Company Secretary, die eine natürliche Person ist, ihren gewöhnlichen Aufenthalt in Hongkong haben. Ist es eine Firma, muss sie ihren Sitz oder Geschäftssitz in Hongkong haben.",
        "Ein alleiniger Director darf nicht gleichzeitig Company Secretary derselben Gesellschaft sein. Als Gründer aus Deutschland brauchst du also in jedem Fall einen Dienstleister.",
        "Osome, Sleek und Statrys bieten Pakete aus Gründung, Company Secretary, Registered Address und teils Buchhaltung an. Vergleiche, was ab dem zweiten Jahr kostet und ob Annual Return, Significant Controllers Register und Erinnerungen enthalten sind.",
        "Prüfliste für ein gutes Angebot: Anbieter mit Lizenz als Trust or Company Service Provider (TCSP), feste Jahrespauschale, klare Leistungsliste, Kündigungsfrist, Herausgabe aller Unterlagen bei Wechsel."
      ],
      "checklist": [
        "Mindestens zwei Angebote einholen und die Jahresgebühr ab Jahr 2 vergleichen",
        "TCSP-Lizenz des Anbieters prüfen",
        "Klären, ob Registered Address, SCR-Führung und Annual Return enthalten sind",
        "Klären, wer die Buchhaltung und den Kontakt zum Auditor übernimmt"
      ]
    },
    "address": {
      "description": "Jede HK-Limited braucht eine eingetragene Adresse in Hongkong. Sie ist meist im Paket des Company-Secretary-Anbieters enthalten.",
      "checklist": [
        "Prüfen, ob die Adresse im Secretary-Paket enthalten ist",
        "Klären, wie Behördenpost (IRD, Companies Registry) gescannt und weitergeleitet wird",
        "Adresse exakt so in der Gründungsanmeldung angeben"
      ],
      "extendedNotes": [
        "An dieser Adresse liegen auch Register wie das Significant Controllers Register. Post vom Inland Revenue Department hat Fristen, achte auf schnelles Scannen."
      ]
    },
    "incorporate": {
      "externalLinks": [
        {
          "label": "e-Registry (Online-Gründung)",
          "url": "https://www.eregistry.gov.hk"
        },
        {
          "label": "Companies Registry, Gebühren",
          "url": "https://www.cr.gov.hk/en/services/fees.htm"
        },
        {
          "label": "Companies Registry, Formulare",
          "url": "https://www.cr.gov.hk/en/forms/specified.htm"
        }
      ],
      "extendedNotes": [
        "Gebühr laut Companies Registry für eine private Limited mit Aktienkapital: 1.545 HKD elektronisch, 1.720 HKD auf Papier. Dazu kommt die Gebühr für die Business Registration, die gleich mit der Gründung bezahlt wird (siehe nächster Schritt).",
        "Mindestens ein Director muss eine natürliche Person sein (Section 457(2) Companies Ordinance). Wohnsitz in Hongkong ist für Directors nicht nötig.",
        "Shareholder: mindestens einer, bei einer private company höchstens 50.",
        "Aktienkapital: kein Mindestbetrag. Viele gründen mit kleinem Kapital, z. B. 10.000 HKD.",
        "Postanschrift der Companies Registry für Papiereinreichung: 14/F, Queensway Government Offices, 66 Queensway, Hong Kong."
      ],
      "description": "Gründungsanmeldung (Form NNC1) mit Articles of Association bei der Companies Registry, online über e-Registry. Gebühr 1.545 HKD elektronisch bzw. 1.720 HKD auf Papier, plus Business-Registration-Gebühr."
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
          "label": "Companies Registry (Bereich Significant Controllers Register)",
          "url": "https://www.cr.gov.hk/en/services/fees.htm"
        }
      ],
      "warning": "Das Register ist Pflicht und muss an der eingetragenen Adresse in Hongkong oder an einem gemeldeten Ort zur Einsicht für Behörden bereitliegen. Halt es bei jeder Anteilsänderung aktuell.",
      "extendedNotes": [
        "Das Register ist nicht öffentlich. Behörden können es einsehen.",
        "Bei Paketanbietern ist die Führung des Registers meist enthalten. Lass dir eine Kopie geben.",
        "Bestimm eine Designated Representative: eine Person (z. B. die Company Secretary), die Behördenanfragen zum Register beantwortet."
      ],
      "description": "Seit 2018 führt jede HK-Limited ein Significant Controllers Register, in dem alle stehen, die mehr als 25 % der Anteile oder Stimmrechte halten oder sonst maßgeblichen Einfluss haben. Meist führt es die Company Secretary."
    },
    "br": {
      "externalLinks": [
        {
          "label": "IRD, Business Registration",
          "url": "https://www.ird.gov.hk/eng/tax/bre.htm"
        },
        {
          "label": "IRD, Business Registration Fee and Levy Table (PDF)",
          "url": "https://www.ird.gov.hk/eng/pdf/brfee_table.pdf"
        }
      ],
      "extendedNotes": [
        "Gebühr laut IRD-Tabelle für Zertifikate mit Beginn 01.04.2026 bis 31.03.2027: 1 Jahr 2.350 HKD (2.200 Gebühr + 150 Levy), 3 Jahre 6.170 HKD. Für Beginn 01.04.2025 bis 31.03.2026 waren es 2.200 bzw. 6.020 HKD.",
        "Bei Gründung über die Companies Registry beantragst du die Business Registration gleich mit und zahlst die Gebühr dort. Das Zertifikat gilt ab dem Gründungstag.",
        "Die Erneuerung kommt vom IRD per Post an die eingetragene Adresse. Wer nicht zahlt, bekommt Strafzuschläge.",
        "Postanschrift IRD: Inland Revenue Department, GPO Box 132, Hong Kong."
      ],
      "description": "Jede HK-Limited braucht ein Business Registration Certificate vom Inland Revenue Department. Für Zertifikate ab dem 01.04.2026 kostet es 2.350 HKD für ein Jahr oder 6.170 HKD für drei Jahre."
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
          "label": "Anbieter: Airwallex",
          "url": "/anbieter/airwallex"
        },
        {
          "label": "Currenxie",
          "url": "https://currenxie.com"
        },
        {
          "label": "Anbieter: Wise Business",
          "url": "/anbieter/wise-business"
        }
      ],
      "description": "Statrys, Airwallex, Currenxie sind 100 % remote möglich. HSBC, DBS, Standard Chartered verlangen persönliche Vorstellung in HK.",
      "extendedNotes": [
        "Fintechs wie Statrys, Airwallex oder Currenxie eröffnen Konten für HK-Limiteds per Video-Identifizierung. Gebühren laut Website des Anbieters vergleichen, Stand vor dem Antrag prüfen.",
        "Klassische Banken (HSBC, Standard Chartered, Bank of China HK) wollen die Directors in der Regel persönlich sehen und prüfen die Substanz in Hongkong genau.",
        "Bereite eine kurze Darstellung vor: was die Firma verkauft, an wen, über welche Lieferanten, mit welchem erwarteten Volumen. Fehlende Erklärung ist ein häufiger Ablehnungsgrund."
      ]
    },
    "tax-regime": {
      "checklist": [
        "Profits Tax gilt nur für Gewinne mit Quelle in Hongkong (territoriales Prinzip)",
        "Two-tiered Rates: 8,25 % auf die ersten 2 Mio. HKD Gewinn, 16,5 % darüber. Bei verbundenen Gesellschaften kann nur eine den niedrigen Satz nutzen",
        "Offshore-Claim: Gewinne ohne Quelle in Hongkong sind nicht steuerpflichtig. Der Anspruch wird mit der Profits Tax Return geltend gemacht und muss mit Belegen nach den IRD-Grundsätzen in DIPN 21 (Locality of Profits) gestützt werden",
        "Belege sammeln: Wo wurden Verträge verhandelt und geschlossen, wo sitzen Kunden und Lieferanten, wo wird die Ware bewegt, wer hat das gemacht",
        "FSIE-Regime prüfen: Auslandsdividenden, Zinsen, IP-Einkünfte und Gewinne aus Anteilsverkäufen, die in Hongkong ankommen, gelten bei Mitgliedern einer multinationalen Gruppe als in Hongkong erzielt, wenn keine Ausnahme greift",
        "Mit dem Auditor und einem HK-Steuerberater vor der ersten Return klären, ob ein Offshore-Claim tragfähig ist"
      ],
      "externalLinks": [
        {
          "label": "IRD, Profits Tax (Steuersätze)",
          "url": "https://www.ird.gov.hk/eng/tax/bus_pft.htm"
        },
        {
          "label": "IRD, DIPN 21 Locality of Profits (PDF)",
          "url": "https://www.ird.gov.hk/eng/pdf/dipn21.pdf"
        },
        {
          "label": "IRD, FSIE-Regime",
          "url": "https://www.ird.gov.hk/eng/tax/bus_fsie.htm"
        },
        {
          "label": "Tool: HK-Tax-Helper",
          "url": "/cockpit/hk-tax-helper"
        }
      ],
      "warning": "Ein Offshore-Claim ist kein Antrag mit Vorabgenehmigung. Die IRD prüft ihn mit Rückfragen, oft über Monate. Wer die Geschäfte tatsächlich aus Hongkong steuert, hat keine Offshore-Gewinne. Und die deutsche Seite (Geschäftsleitung, Hinzurechnungsbesteuerung) gilt unabhängig davon.",
      "extendedNotes": [
        "Rechenbeispiel Two-tiered: Bei 2 Mio. HKD Gewinn zahlst du 165.000 HKD (8,25 %). Bei 5 Mio. HKD: 165.000 + 3 Mio. × 16,5 % = 660.000 HKD.",
        "DIPN 21 beschreibt den „operations test“: Entscheidend ist, was die Firma getan hat, um den Gewinn zu erzielen, und wo sie es getan hat.",
        "FSIE: Laut IRD gilt die Regel für Mitglieder einer multinationalen Gruppe „irrespective of its revenue or asset size“. Eine HK-Limited mit einer Tochter oder Betriebsstätte im Ausland kann also betroffen sein. Ausnahmen gibt es bei ausreichender wirtschaftlicher Substanz, bei IP über den Nexus-Ansatz und bei Beteiligungen über die Participation-Ausnahme.",
        "Die Gewinne müssen für FSIE in Hongkong ankommen (received in Hong Kong). Ausländische Steuern auf diese Einkünfte rechnet Hongkong an.",
        "Die globale Mindeststeuer (Pillar Two) betrifft nur Konzerne ab 750 Mio. € Umsatz, keine kleinen Limiteds."
      ],
      "description": "Hongkong besteuert nur Gewinne mit Quelle in Hongkong: 8,25 % bis 2 Mio. HKD, 16,5 % darüber. Gewinne ohne Hongkong-Quelle kannst du mit der Steuererklärung als offshore geltend machen, die IRD prüft das nach DIPN 21. Für passive Auslandseinkünfte in Konzernen gilt seit 2023 das FSIE-Regime."
    },
    "audit": {
      "extendedNotes": [
        "Jede HK-Limited legt geprüfte Abschlüsse (audited financial statements) vor, auch wenn sie klein ist. Prüfen darf nur ein in Hongkong zugelassener CPA mit Practising Certificate.",
        "Die IRD schickt die Profits Tax Return an die eingetragene Adresse. Bis zur Abgabefrist auf dem Formular muss der Abschluss geprüft sein, plane den Auditor also früh ein.",
        "Kosten hängen von Umsatz, Zahl der Buchungen und Qualität der Buchhaltung ab. Hol mehrere Angebote ein, Paketanbieter vermitteln Auditoren.",
        "Saubere monatliche Buchhaltung senkt die Prüfungskosten am stärksten."
      ],
      "description": "Pflicht jedes Jahr: geprüfter Abschluss durch einen in Hongkong zugelassenen Auditor. Er gehört zur Profits Tax Return."
    },
    "annual-return": {
      "externalLinks": [
        {
          "label": "Companies Registry, Gebühren (Annual Return)",
          "url": "https://www.cr.gov.hk/en/services/fees.htm"
        },
        {
          "label": "Companies Registry, Formulare",
          "url": "https://www.cr.gov.hk/en/forms/specified.htm"
        }
      ],
      "extendedNotes": [
        "Fällig innerhalb von 42 Tagen nach dem Jahrestag der Gründung. Gebühr laut Companies Registry: 105 HKD pünktlich.",
        "Verspätungsgebühren laut Companies Registry: 870 HKD bis 3 Monate, 1.740 HKD bis 6 Monate, 2.610 HKD bis 9 Monate, 3.480 HKD danach.",
        "Die Company Secretary reicht die NAR1 meist für dich ein, wenn das im Paket steht."
      ],
      "description": "Form NAR1 einmal im Jahr bei der Companies Registry, binnen 42 Tagen nach dem Jahrestag der Gründung. 105 HKD pünktlich, bis 3.480 HKD bei Verspätung."
    },
    "director-salary": {
      "checklist": [
        "Klären, ob du überhaupt in Hongkong arbeitest. Salaries Tax knüpft an Einkünfte aus Tätigkeit in Hongkong an",
        "Arbeitsvertrag zwischen Limited und Director schriftlich festhalten, wenn ein Gehalt gezahlt wird",
        "Form IR56B (Employer's Return): IRD verschickt sie jedes Jahr Anfang April, Abgabe innerhalb eines Monats",
        "Freibeträge 2025/26: Basic Allowance 132.000 HKD, Married Person's Allowance 264.000 HKD, Child Allowance 130.000 HKD je Kind. Ab 2026/27: 145.000 / 290.000 / 140.000 HKD",
        "Steuer: progressiv 2 %, 6 %, 10 %, 14 % auf je 50.000 HKD, darüber 17 %, oder Standard Rate 15 % (über 5 Mio. HKD Nettoeinkommen 16 %) auf das Einkommen vor Freibeträgen, je nachdem, was niedriger ist",
        "Deutsche Seite: Bist du in Deutschland unbeschränkt steuerpflichtig, zählt dein Welteinkommen. Ein DBA mit Hongkong gibt es nicht, ausländische Steuer wird nur nach § 34c EStG berücksichtigt"
      ],
      "externalLinks": [
        {
          "label": "IRD, Freibeträge und Steuersätze (PDF)",
          "url": "https://www.ird.gov.hk/eng/pdf/pam61e.pdf"
        },
        {
          "label": "IRD, FAQ Haushalt 2026-27 (neue Freibeträge)",
          "url": "https://www.ird.gov.hk/eng/faq/budget2026_27.htm"
        },
        {
          "label": "Form IR56B (Employer's Return)",
          "url": "https://www.ird.gov.hk/eng/pdf/ir56b.pdf"
        }
      ],
      "extendedNotes": [
        "Rechenbeispiel 2025/26: 360.000 HKD Gehalt minus 132.000 Basic Allowance = 228.000 HKD. Steuer: 1.000 + 3.000 + 5.000 + 7.000 + 78.000 × 17 % = 29.260 HKD. Standard Rate wäre 15 % × 360.000 = 54.000 HKD, also gilt der niedrigere Wert.",
        "Dividenden der Limited sind in Hongkong steuerfrei. In Deutschland sind sie bei dir Kapitaleinkünfte.",
        "Eine Strategie „Gehalt statt Dividende“ ohne echte Tätigkeit in Hongkong geht in der Regel nicht auf. Ohne DBA kommt es auf den Einzelfall an, lass das vor dem ersten Gehalt prüfen."
      ],
      "description": "Wenn die Limited dir als Director ein Gehalt zahlt, gilt in Hongkong Salaries Tax für Einkünfte aus Tätigkeit in Hongkong: progressiv bis 17 % nach Freibeträgen, höchstens 15 % Standard Rate. Die Limited meldet Gehälter jedes Jahr mit Form IR56B."
    },
    "mpf": {
      "checklist": [
        "Prüfen: Beschäftigst du in Hongkong Mitarbeiter zwischen 18 und 64 Jahren? Dann gilt grundsätzlich MPF",
        "Für dich als Director ohne Tätigkeit in Hongkong vorab klären, ob MPF anfällt (Ausnahmen bei der MPFA prüfen)",
        "MPF-Anbieter (Trustee) wählen und Firma anmelden",
        "Beiträge: Arbeitgeber 5 %, Arbeitnehmer 5 % vom relevanten Einkommen, je höchstens 1.500 HKD im Monat (Einkommensgrenze 30.000 HKD)",
        "Unter 7.100 HKD Monatseinkommen zahlt nur der Arbeitgeber seine 5 %",
        "Beiträge pünktlich abführen, sonst Zuschläge"
      ],
      "externalLinks": [
        {
          "label": "MPFA, Mandatory Contributions für Arbeitnehmer",
          "url": "https://www.mpfa.org.hk/en/mpf-system/mandatory-contributions/employees"
        },
        {
          "label": "MPFA",
          "url": "https://www.mpfa.org.hk"
        },
        {
          "label": "HSBC MPF",
          "url": "https://www.hsbc.com.hk/mpf/"
        }
      ],
      "extendedNotes": [
        "Die Einkommensgrenzen von 7.100 und 30.000 HKD gelten laut MPFA seit 2013/2014 unverändert.",
        "Arbeitgeberbeiträge sind als Betriebsausgabe abziehbar.",
        "Für ein Ein-Personen-Setup ohne Mitarbeiter in Hongkong fällt MPF meist gar nicht an. Sobald du für Substanz Personal in Hongkong einstellst, rechne rund 5 % des Gehalts als Zusatzkosten."
      ],
      "description": "MPF ist die Pflicht-Altersvorsorge in Hongkong. Arbeitgeber und Arbeitnehmer zahlen je 5 % des relevanten Einkommens, je höchstens 1.500 HKD im Monat. Relevant wird es, sobald du in Hongkong Personal beschäftigst."
    },
    "de-besteuerung": {
      "checklist": [
        "Mit deutschem Steuerberater mit Asien-Erfahrung sprechen, bevor die Limited Umsatz macht",
        "Ort der Geschäftsleitung klären: Triffst du die wesentlichen Entscheidungen in Deutschland, ist die Limited hier unbeschränkt körperschaftsteuerpflichtig (§ 10 AO, § 1 Abs. 1 KStG)",
        "Es gibt kein umfassendes DBA zwischen Deutschland und Hongkong. Doppelbesteuerung wird nur über einseitige Regeln wie § 34c EStG bzw. § 26 KStG gemildert",
        "Hinzurechnungsbesteuerung prüfen: Hältst du mehr als die Hälfte (§ 7 AStG) und liegt die Belastung unter 15 % (§ 8 Abs. 5 AStG), werden passive Einkünfte dir in Deutschland zugerechnet. 8,25 % oder 0 % offshore liegen darunter",
        "Handel und Dienstleistungen zählen nur als aktiv, wenn die Limited ohne Mitwirkung des deutschen Gesellschafters arbeitet (§ 8 Abs. 1 Nr. 4 und 5 AStG). Der Substanznachweis nach § 8 Abs. 2 AStG steht Gesellschaften in Hongkong nicht offen, er gilt nur für EU/EWR",
        "Mitteilung nach § 138 Abs. 2 AO: Gründung oder Erwerb einer Beteiligung ab 10 % bzw. über 150.000 € Anschaffungskosten und beherrschender Einfluss auf eine Drittstaat-Gesellschaft melden, mit der Steuererklärung, spätestens 14 Monate nach Jahresende",
        "Jährlich Abschluss, Profits-Tax-Bescheid und Belege an den deutschen Steuerberater geben"
      ],
      "warning": "Wer in Deutschland wohnt und die Limited von hier aus führt, hat die Geschäftsleitung meist in Deutschland. Dann zahlt die Limited hier Körperschaft- und Gewerbesteuer, egal was Hongkong verlangt. Die Mitteilung nach § 138 AO zu vergessen kostet bis zu 25.000 € Bußgeld (§ 379 AO).",
      "description": "Für Gründer mit Wohnsitz in Deutschland entscheidet die deutsche Seite: Ort der Geschäftsleitung (§ 10 AO), Hinzurechnungsbesteuerung bei Belastung unter 15 % (§ 8 Abs. 5 AStG) und die Meldepflicht nach § 138 AO. Ein DBA mit Hongkong gibt es nicht.",
      "externalLinks": [
        {
          "label": "§ 8 AStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/astg/__8.html"
        },
        {
          "label": "§ 138 AO (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__138.html"
        },
        {
          "label": "§ 10 AO (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__10.html"
        },
        {
          "label": "Tool: DBA-CFC-Rechner",
          "url": "/cockpit/dba-cfc"
        },
        {
          "label": "Tool: Substance-Checker",
          "url": "/cockpit/substance-checker"
        }
      ],
      "extendedNotes": [
        "„Mittelpunkt der geschäftlichen Oberleitung“ (§ 10 AO) heißt: Wo werden die laufenden wichtigen Entscheidungen getroffen? Ein Company Secretary in Hongkong ändert daran nichts.",
        "Die Hinzurechnungsbesteuerung trifft passive Einkünfte wie Zinsen, Lizenzen und Handel mit Mitwirkung des deutschen Gesellschafters. Typischer Fall: Du kaufst über die Limited in China ein und verkaufst an deine eigene deutsche Firma.",
        "Eine HK-Limited kann sinnvoll sein, wenn wirklich Personal und Entscheidungen in Hongkong sitzen. Für einen Gründer, der in Deutschland wohnt und arbeitet, bringt sie steuerlich meist nichts außer Aufwand."
      ]
    },
    "dissolution-hk": {
      "checklist": [
        "Voraussetzungen der Deregistration: Geschäft nie aufgenommen oder eingestellt, keine offenen Verbindlichkeiten, alle Mitglieder einverstanden, kein laufendes Verfahren",
        "Bankkonto leeren und schließen, Restvermögen verteilen",
        "Letzten geprüften Abschluss und letzte Profits Tax Return erledigen, alle Steuern bezahlen",
        "Notice of No Objection bei der IRD beantragen: Form IR1263, 270 HKD, nicht erstattungsfähig, Bearbeitung laut IRD normalerweise binnen 21 Arbeitstagen",
        "Antrag auf Deregistration (Form NDR1) bei der Companies Registry einreichen: 420 HKD",
        "Companies Registry veröffentlicht die Absicht im Amtsblatt (Gazette). Ohne Einwand wird die Gesellschaft danach aufgelöst",
        "Company Secretary, Adresse und MPF kündigen",
        "Unterlagen aufbewahren"
      ],
      "externalLinks": [
        {
          "label": "IRD, Notice of No Objection beantragen",
          "url": "https://www.ird.gov.hk/eng/tax/bus_han.htm"
        },
        {
          "label": "Companies Registry, FAQ Deregistration und Restoration",
          "url": "https://www.cr.gov.hk/en/faq/companies-ordinance/co-deregistration-restoration.htm"
        },
        {
          "label": "Companies Registry, Gebühren",
          "url": "https://www.cr.gov.hk/en/services/fees.htm"
        }
      ],
      "warning": "Eine HK-Limited, die du liegen lässt, kostet jedes Jahr weiter: Business Registration (2.350 HKD für 2026/27), Annual Return, Audit, Company Secretary. Auflösen, sobald du sie nicht mehr brauchst.",
      "extendedNotes": [
        "Deregistration ist der einfache Weg für solvente, ruhende Gesellschaften. Die Notice of No Objection gibt es nur, wenn keine Steuern oder Erklärungen mehr offen sind.",
        "Striking off ist ein Verfahren, das die Companies Registry selbst betreibt. Für deine eigene Auflösung ist es nicht der saubere Weg.",
        "Eine per Deregistration aufgelöste Gesellschaft kann auf Antrag beim Court of First Instance wiederhergestellt werden, etwa wenn Gläubiger auftauchen.",
        "Members' Voluntary Winding Up ist der formelle Weg für Gesellschaften mit Vermögen oder Verbindlichkeiten, mit Liquidator und deutlich höheren Kosten.",
        "Auch die deutsche Seite gehört dazu: Auflösung und Ausschüttung des Restvermögens kann in Deutschland steuerpflichtig sein."
      ],
      "description": "Für eine ruhende, schuldenfreie Limited ist die Deregistration der saubere Weg: Notice of No Objection der IRD (270 HKD), dann Antrag NDR1 bei der Companies Registry (420 HKD), Veröffentlichung im Amtsblatt."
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
        "Verkäufe der letzten Monate je Land aus Seller Central exportieren",
        "Drei Wege vergleichen: EFN (Lager nur in DE, Versand ins EU-Ausland gegen grenzüberschreitende Gebühr), Programm Mitteleuropa (Lager in DE, PL, CZ für den deutschen Markt), Pan-EU (Lager in mehreren EU-Ländern)",
        "Mit dem Amazon-Umsatzrechner die Versandgebühren je Weg für deine Top-Produkte vergleichen",
        "USt-Aufwand dagegenrechnen: jedes Lagerland braucht eine eigene Registrierung und Meldungen",
        "Prüfen, ob deine Produkte in allen Lagerländern verkehrsfähig sind (Sprache, Kennzeichnung, EPR)",
        "Entscheidung für die nächsten 12 Monate treffen und Steuerberater einbinden"
      ],
      "externalLinks": [
        {
          "label": "Amazon: Versand in Europa (EFN, Pan-EU)",
          "url": "https://sell.amazon.de/versand-durch-amazon/europa"
        },
        {
          "label": "Amazon: Programm Mitteleuropa",
          "url": "https://sell.amazon.de/versand-durch-amazon/central-europe-program"
        },
        {
          "label": "Amazon-Umsatzrechner",
          "url": "https://sellercentral-europe.amazon.com/revcalpublic"
        },
        {
          "label": "→ Amazon-USt-Tool",
          "url": "/tools/amazon-ust"
        }
      ],
      "extendedNotes": [
        "EFN (Europäisches Versandnetzwerk): Amazon lagert nur lokal, du zahlst lokale Gebühren in Lagerländern und grenzüberschreitende EFN-Gebühren in den übrigen EU-Ländern. Steuerlich am einfachsten: deutsche Registrierung plus ggf. OSS.",
        "Pan-EU laut Amazon (Stand 07.12.2026): Shops in Deutschland, Frankreich, Italien, Spanien, den Niederlanden, Polen, Schweden, Belgien und Irland. Du ermöglichst die Lagerung in mindestens zwei Ländern (aus Frankreich, Deutschland, Italien, Spanien), schickst den Bestand in ein EU-Logistikzentrum, und Amazon verteilt ihn ohne Zusatzkosten um. Amazon wirbt mit bis zu 53 % niedrigeren Versandgebühren gegenüber EFN.",
        "Neue Pflicht: Ab dem 3. September 2026 brauchen alle Pan-EU-Produkte ein aktives Angebot in den Niederlanden, ab dem 26. Februar 2027 bei der Anmeldung auch in Belgien (Amazon, Stand 07.12.2026).",
        "Programm Mitteleuropa: Amazon lagert Bestand für den deutschen Markt auch in Polen und Tschechien und nennt eine Ersparnis von mindestens 0,26 € je Einheit. Dafür brauchst du USt-Registrierungen in PL und CZ.",
        "UK gehört nicht zu Pan-EU. Wer in UK lagert, braucht eine UK-VAT-Registrierung; für Firmen ohne Sitz in UK gilt laut HMRC (VAT Notice 700/1) keine Umsatzschwelle.",
        "Faustregel statt Umsatzgrenze: Pan-EU lohnt sich, wenn die gesparten Versandgebühren in den Zielländern die laufenden Steuerkosten (Berater oder Dienst je Land) deutlich übersteigen. Rechne das mit deinen eigenen Zahlen."
      ]
    },
    "ust-registrierungen": {
      "checklist": [
        "Deutsche USt-IdNr. vorhanden",
        "Für jedes Land, in dem Amazon deine Ware lagert, eine USt-Registrierung beantragen (Amazon: mit zwei Ländern starten möglich)",
        "Frankreich: Registrierung beim Service des impôts des entreprises étrangères (SIEE); für Firmen mit Sitz in der EU ist kein Fiskalvertreter nötig",
        "Italien: für EU-Firmen direkte Identifizierung statt Fiskalvertreter möglich; Formular und Zuständigkeit beim Agenzia delle Entrate prüfen",
        "Spanien, Polen, Tschechien: Registrierung je Land, Unterlagen meist mit beglaubigter Übersetzung",
        "Registrierungsnummern in Seller Central unter Steuereinstellungen eintragen",
        "Fristen und Meldezeiträume je Land in einem Kalender festhalten"
      ],
      "externalLinks": [
        {
          "label": "Amazon: Versand in Europa (EFN, Pan-EU)",
          "url": "https://sell.amazon.de/versand-durch-amazon/europa"
        },
        {
          "label": "impots.gouv.fr: TVA für EU-Unternehmen",
          "url": "https://www.impots.gouv.fr/international-professionnel/tva-entreprise-dans-lue"
        },
        {
          "label": "HMRC VAT Notice 700/1 (UK)",
          "url": "https://www.gov.uk/government/publications/vat-notice-7001-should-i-be-registered-for-vat/vat-notice-7001-should-i-be-registered-for-vat"
        },
        {
          "label": "Taxdoo (Anbieterprofil)",
          "url": "/anbieter/taxdoo"
        },
        {
          "label": "hellotax (Anbieterprofil)",
          "url": "/anbieter/hellotax"
        },
        {
          "label": "Avalara EU",
          "url": "https://www.avalara.com/eu/"
        },
        {
          "label": "AVASK",
          "url": "https://www.avaskgroup.com"
        },
        {
          "label": "→ Steuerberater-Marktplatz",
          "url": "/tools/stb-marketplace"
        }
      ],
      "warning": "Verspätete oder fehlende Meldungen im Ausland kosten Säumniszuschläge und Zinsen nach dem Recht des jeweiligen Landes. Aktiviere Pan-EU erst, wenn die Registrierungen in allen gewählten Lagerländern vorliegen.",
      "extendedNotes": [
        "Fiskalvertreter: Frankreich verlangt laut impots.gouv.fr von Unternehmen mit Sitz in einem anderen EU-Staat keinen Fiskalvertreter. Ältere Anleitungen, die ihn für FR, IT oder ES pauschal als Pflicht nennen, meinen Händler mit Sitz außerhalb der EU.",
        "Selbst machen oder abgeben: Registrierung und laufende Meldungen in mehreren Ländern machen die meisten nicht selbst. Anbieter zum Vergleichen: Taxdoo, hellotax, Avalara, AVASK oder ein Steuerberater mit EU-Netzwerk. Lass dir einen Festpreis je Land für Registrierung und je Meldung geben und frag, ob ZM, Intrastat und OSS enthalten sind.",
        "Gutes Angebot erkennst du an: Preis je Land und Meldung statt Paket ohne Aufschlüsselung, Datenimport direkt aus Amazon, klare Haftung für Fristversäumnisse, Kündigung ohne lange Bindung."
      ],
      "description": "Für jedes Land, in dem Amazon deine Ware lagert, brauchst du eine eigene USt-Registrierung. Amazon erlaubt den Start mit zwei Lagerländern. Firmen mit Sitz in der EU brauchen in Frankreich keinen Fiskalvertreter."
    },
    "lager-aktivierung": {
      "checklist": [
        "In Seller Central die Einstellungen für den Versand in Europa öffnen und die Lagerländer wählen (mindestens zwei)",
        "USt-Nummern der Lagerländer hinterlegt?",
        "Produkte mit derselben SKU in allen erforderlichen EU-Shops anbieten (inkl. Niederlande, ab 26.02.2027 auch Belgien)",
        "Produktkonformität je Land prüfen (Sprache, Kennzeichnung, EPR)",
        "Bestand an ein EU-Logistikzentrum senden, Amazon verteilt um",
        "Bestandsberichte nach Land wöchentlich prüfen",
        "Produkte, die in einem Land nicht verkauft werden dürfen, dort ausschließen"
      ],
      "extendedNotes": [
        "Amazon übernimmt laut eigener Seite die Umverteilung ohne zusätzliche Kosten; du zahlst die inländischen FBA-Versandgebühren des jeweiligen Lands.",
        "Jede Umlagerung aus Deutschland in ein anderes Land ist umsatzsteuerlich ein innergemeinschaftliches Verbringen (§ 3 Abs. 1a UStG) und muss gemeldet werden, siehe Schritt USt-Meldungen."
      ],
      "externalLinks": [
        {
          "label": "Amazon: Versand in Europa (EFN, Pan-EU)",
          "url": "https://sell.amazon.de/versand-durch-amazon/europa"
        }
      ],
      "description": "Lagerländer in Seller Central wählen, Angebote in allen nötigen EU-Shops mit gleicher SKU anlegen und den Bestand an ein EU-Logistikzentrum schicken. Amazon verteilt ihn danach selbst."
    },
    "uebersetzungen": {
      "checklist": [
        "Deutsches Listing als Vorlage fertig optimieren",
        "Maschinell vorübersetzen (z. B. DeepL), dann von Muttersprachlern prüfen lassen",
        "Suchbegriffe je Land neu recherchieren, nicht nur übersetzen",
        "Titel, Bullets, Beschreibung und Suchbegriffe je Sprache anpassen",
        "A+ Content je Sprache anlegen",
        "Gebrauchsanleitung und Sicherheitsinformationen in der Landessprache beilegen",
        "Preise je Land am lokalen Wettbewerb ausrichten"
      ],
      "externalLinks": [
        {
          "label": "DeepL Pro (Anbieterprofil)",
          "url": "/anbieter/deepl-pro"
        },
        {
          "label": "Helium 10 Magnet (Keyword-Recherche je Land)",
          "url": "https://www.helium10.com/tools/magnet/"
        },
        {
          "label": "Fiverr (Übersetzer)",
          "url": "https://www.fiverr.com"
        }
      ],
      "extendedNotes": [
        "Reine Maschinenübersetzung übersieht oft die Begriffe, nach denen Käufer im Land tatsächlich suchen. Ein Muttersprachler mit Amazon-Erfahrung prüft Übersetzung und Suchbegriffe zusammen.",
        "Für Pan-EU brauchst du Angebote in mehreren Sprachen: Französisch, Italienisch, Spanisch, Niederländisch, Polnisch, Schwedisch und für Belgien ggf. Französisch bzw. Niederländisch."
      ],
      "description": "Jedes Pan-EU-Land braucht ein Listing in der Landessprache. Erst maschinell vorübersetzen, dann Suchbegriffe je Land recherchieren und von Muttersprachlern prüfen lassen."
    },
    "compliance-pro-land": {
      "checklist": [
        "Verpackung: in jedem Verkaufsland die Registrierungs- und Lizenzpflicht klären (DE: LUCID nach VerpackDG; FR z. B. Citeo; IT CONAI; ES Ecoembes; NL Verpact (früher Afvalfonds Verpakkingen); PL BDO-Register)",
        "Elektrogeräte: WEEE-Registrierung je Land, in dem du verkaufst",
        "Batterien: Registrierung nach Batterierecht je Land",
        "GPSR: Hersteller bzw. verantwortliche Person in der EU, Sicherheitsinformationen in der Landessprache",
        "Gebrauchsanleitung und Warnhinweise in der Sprache des Verkaufslands",
        "Konformitätserklärung bereithalten",
        "EPR-Nummern dort hinterlegen, wo Amazon sie abfragt"
      ],
      "externalLinks": [
        {
          "label": "Citeo (Frankreich)",
          "url": "https://www.citeo.com"
        },
        {
          "label": "CONAI (Italien)",
          "url": "https://www.conai.org"
        },
        {
          "label": "Ecoembes (Spanien)",
          "url": "https://www.ecoembes.com"
        },
        {
          "label": "Verpact, früher Afvalfonds Verpakkingen (Niederlande)",
          "url": "https://www.verpact.nl"
        },
        {
          "label": "LUCID Verpackungsregister (DE)",
          "url": "https://lucid.verpackungsregister.org"
        }
      ],
      "warning": "Fehlt die Registrierung in einem Land, kann Amazon dort deine Angebote sperren. Die Pflichten gelten für das Land, in das du verkaufst, nicht nur für Deutschland.",
      "description": "Jedes Verkaufsland hat eigene Pflichten für Verpackung, Elektro und Batterien (EPR), dazu Sprachvorgaben für Anleitung und Sicherheitshinweise.",
      "extendedNotes": [
        "Selbst machen oder abgeben: EPR-Registrierungen in mehreren Ländern bündeln Dienstleister (z. B. Lizenzero, Reclay, Zentek, Der Grüne Punkt für Teile davon; siehe Anbieterprofile). Frag nach Preis je Land und Kategorie und ob die Mengenmeldung enthalten ist.",
        "Die EU-Verpackungsverordnung (PPWR) vereinheitlicht schrittweise die Regeln; bis dahin gelten die nationalen Systeme."
      ]
    },
    "consolidated-vat": {
      "checklist": [
        "Verkäufe aus einem Lagerland an Kunden im selben Land: lokale USt-Erklärung dort",
        "Verkäufe aus einem Lagerland an Privatkunden in andere EU-Länder: über OSS melden (Schwelle 10.000 € beachten)",
        "Umlagerungen zwischen Ländern: innergemeinschaftliches Verbringen in der deutschen USt-Voranmeldung und Zusammenfassenden Meldung (ZM) bis zum 25. des Folgemonats",
        "Gegenstück im Zielland: innergemeinschaftlicher Erwerb in der dortigen Erklärung",
        "Intrastat: Meldepflicht ab 1 Mio. € Versendungen bzw. 3 Mio. € Eingängen im Vorjahr oder laufenden Jahr (seit Januar 2025)",
        "B2B-Verkäufe in andere EU-Länder ebenfalls in die ZM",
        "Amazon-Umsatzsteuer-Transaktionsbericht monatlich an Steuerberater oder Dienst übergeben"
      ],
      "externalLinks": [
        {
          "label": "Destatis: Intrastat-Anmeldeschwellen ab 2025",
          "url": "https://www.destatis.de/DE/Themen/Wirtschaft/Aussenhandel/anmeldeschwellen-2025.html"
        },
        {
          "label": "BZSt: One-Stop-Shop (OSS)",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html"
        },
        {
          "label": "Taxdoo (Anbieterprofil)",
          "url": "/anbieter/taxdoo"
        },
        {
          "label": "hellotax (Anbieterprofil)",
          "url": "/anbieter/hellotax"
        },
        {
          "label": "→ Guide: OSS-Anmeldung",
          "url": "/guides/oss-anmeldung"
        }
      ],
      "extendedNotes": [
        "Häufiger Fehler: nur OSS gemeldet, Umlagerungen und lokale Verkäufe vergessen. Die Finanzverwaltungen gleichen die Daten ab, und Amazon meldet Verkäuferdaten zusätzlich nach DAC7.",
        "Rechtsgrundlagen: Verbringen § 3 Abs. 1a UStG, Zusammenfassende Meldung § 18a UStG, Fernverkaufsschwelle § 3c Abs. 4 UStG.",
        "Tools, die den Amazon-Transaktionsbericht direkt verarbeiten, sparen viel Handarbeit. Prüf, ob dein Steuerberater damit arbeitet."
      ],
      "description": "OSS deckt nur Fernverkäufe an Privatkunden in andere EU-Länder ab. Lokale Verkäufe aus einem Lagerland und Umlagerungen zwischen Ländern brauchen lokale Erklärungen, Zusammenfassende Meldung und ggf. Intrastat."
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
        "Beteiligung an einer Kapitalgesellschaft (GmbH, UG, AG, auch ausländische) von mindestens 1 % innerhalb der letzten fünf Jahre, unmittelbar oder mittelbar (§ 17 Abs. 1 EStG)?",
        "Innerhalb der letzten zwölf Jahre vor dem Wegzug insgesamt mindestens sieben Jahre in Deutschland unbeschränkt steuerpflichtig (§ 6 Abs. 2 AStG)?",
        "Auslöser prüfen: Aufgabe von Wohnsitz und gewöhnlichem Aufenthalt, Schenkung oder Erbschaft der Anteile an jemanden ohne deutsche Steuerpflicht, oder Verlust des deutschen Besteuerungsrechts auf anderem Weg, etwa durch Doppelwohnsitz (§ 6 Abs. 1 AStG)",
        "Anteile im Privatvermögen? Für Anteile im Betriebsvermögen gelten andere Entstrickungsregeln",
        "Fondsanteile: Für Investmentfonds gibt es eine eigene Wegzugsregel ab 1 % der Anteile oder 500.000 € Anschaffungskosten (§ 19 Abs. 3 InvStG)",
        "Familienmitglieder mit eigenen Anteilen sind jeder für sich betroffen"
      ],
      "externalLinks": [
        {
          "label": "§ 6 AStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/astg/__6.html"
        },
        {
          "label": "§ 17 EStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/estg/__17.html"
        },
        {
          "label": "§ 19 InvStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/invstg_2018/__19.html"
        }
      ],
      "warning": "§ 6 AStG greift nicht nur beim Umzug. Auch eine Schenkung der Anteile an jemanden im Ausland oder ein zweiter Wohnsitz, durch den das Ausland nach dem DBA das Besteuerungsrecht bekommt, kann die Steuer auslösen. Eine bloße Abmeldung ohne echten Umzug beendet die Steuerpflicht dagegen nicht.",
      "extendedNotes": [
        "Der Gesetzestext: Bei unbeschränkt Steuerpflichtigen steht der Veräußerung von Anteilen im Sinne des § 17 EStG zum gemeinen Wert unter anderem „die Beendigung der unbeschränkten Steuerpflicht infolge der Aufgabe des Wohnsitzes oder des gewöhnlichen Aufenthalts“ gleich.",
        "Die Sieben-aus-zwölf-Jahre-Regel steht in § 6 Abs. 2 AStG. Wer erst seit wenigen Jahren in Deutschland lebt, kann außen vor sein.",
        "Die frühere zinslose Dauerstundung für EU/EWR-Wegzüge gibt es seit 2022 nicht mehr. Alle Ziele werden gleich behandelt."
      ]
    },
    "steuer-berechnung": {
      "checklist": [
        "Gemeinen Wert der Anteile zum Wegzugszeitpunkt ermitteln lassen (Bewertungsgutachten)",
        "Anschaffungskosten belegen: Stammkapital, Aufgeld, Einlagen, Kaufpreise",
        "Fiktiver Gewinn = gemeiner Wert minus Anschaffungskosten",
        "Teileinkünfteverfahren: 40 % steuerfrei, 60 % steuerpflichtig (§ 3 Nr. 40 Buchst. c EStG)",
        "Steuer = 60 % × Gewinn × persönlicher Steuersatz plus Solidaritätszuschlag",
        "Rechenbeispiel: Wert 2 Mio. €, Anschaffungskosten 25.000 €, Gewinn 1.975.000 €. Steuerpflichtig 1.185.000 €. Bei 45 % Spitzensatz rund 533.000 € Einkommensteuer plus Soli, also deutlich über eine halbe Million"
      ],
      "warning": "Ohne Vorbereitung ist die Steuer mit dem Bescheid fällig, obwohl du nichts verkauft hast. Den Wert legt im Zweifel das Finanzamt fest. Ein belastbares Gutachten vor dem Wegzug ist deshalb Pflicht.",
      "extendedNotes": [
        "Maßgeblich ist der gemeine Wert. Lässt er sich nicht aus Verkäufen unter fremden Dritten aus dem letzten Jahr ableiten, wird er unter Berücksichtigung der Ertragsaussichten der Gesellschaft ermittelt (§ 11 Abs. 2 BewG). Bewertung und Anschaffungskosten sind die zwei Punkte, über die mit dem Finanzamt am häufigsten gestritten wird.",
        "Ein späterer echter Verkauf im Ausland kann je nach Zielland noch einmal Steuer auslösen. Ob das Zielland den deutschen Wert als Anschaffungskosten anerkennt, regelt das jeweilige DBA bzw. das Recht dort."
      ]
    },
    "stundung-eu": {
      "checklist": [
        "Antrag auf Ratenzahlung beim Finanzamt stellen (§ 6 Abs. 4 AStG)",
        "Sieben gleiche Jahresraten. Die erste Rate ist einen Monat nach Bekanntgabe des Bescheids fällig, die übrigen jeweils am 31. Juli der Folgejahre",
        "Die Raten sind nicht zu verzinsen",
        "In der Regel nur gegen Sicherheitsleistung (Bankbürgschaft, Verpfändung, Grundschuld)",
        "Die Reststeuer wird auf einmal fällig, wenn du eine Rate nicht zahlst, Mitteilungspflichten verletzt, insolvent wirst, die Anteile veräußerst oder überträgst, oder mehr als ein Viertel des Werts ausgeschüttet wird",
        "Jedes Jahr bis 31. Juli dem Finanzamt elektronisch die aktuelle Anschrift mitteilen und bestätigen, dass dir die Anteile noch gehören (§ 6 Abs. 5 AStG)",
        "Rückkehr: Wirst du binnen sieben Jahren wieder in Deutschland unbeschränkt steuerpflichtig, entfällt der Steueranspruch, wenn die Bedingungen des § 6 Abs. 3 AStG erfüllt sind. Die Frist kann auf Antrag um höchstens fünf Jahre verlängert werden"
      ],
      "externalLinks": [
        {
          "label": "§ 6 AStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/astg/__6.html"
        }
      ],
      "extendedNotes": [
        "Wörtlich: „Die Jahresraten sind nicht zu verzinsen.“ Wer zurückkehrt und vorher auf die Raten verzichtet hat, zahlt dagegen Zinsen nach § 234 AO auf den gestundeten Betrag.",
        "Die Sicherheitsleistung ist oft das eigentliche Problem: Banken wollen für eine Bürgschaft Sicherheiten und Gebühren. Kläre das mit deiner Bank, bevor der Bescheid kommt.",
        "Die Ratenzahlung gilt seit 2022 für EU/EWR und Drittstaaten gleich."
      ],
      "description": "Seit dem ATAD-Umsetzungsgesetz (Wegzüge ab 01.01.2022) gibt es keine zinslose Dauerstundung mehr. Du kannst die Steuer auf Antrag in sieben gleichen, unverzinsten Jahresraten zahlen, in der Regel gegen Sicherheit. Das gilt für alle Zielländer."
    },
    "stundung-drittland": {
      "checklist": [
        "Wie bei EU/EWR: Antrag auf sieben unverzinste Jahresraten nach § 6 Abs. 4 AStG",
        "Sicherheitsleistung einplanen: Bankbürgschaft, Hinterlegung, Grundschuld",
        "Jährliche Mitteilung bis 31. Juli nicht vergessen",
        "Bei Veräußerung der Anteile oder Ausschüttungen über einem Viertel des Werts wird der Rest sofort fällig",
        "DBA mit dem Zielland prüfen: Ob dort ein späterer Verkauf noch einmal besteuert wird und wie die deutsche Steuer berücksichtigt wird"
      ],
      "warning": "Seit 2022 gibt es für Drittstaaten wie die Schweiz, Großbritannien, die USA oder die VAE keine Verzinsung der Raten und keinen Unterschied mehr zu EU/EWR. Unterschiede liegen beim späteren Verkauf und bei der Frage, ob das Zielland die deutsche Steuer berücksichtigt.",
      "description": "Für Drittstaaten gelten dieselben Regeln wie für EU/EWR: sieben unverzinste Jahresraten auf Antrag, in der Regel gegen Sicherheit. Prüfe zusätzlich das DBA mit dem Zielland.",
      "extendedNotes": [
        "Ältere Ratgeber nennen 6 % Zinsen oder eine Sonderbehandlung für Drittstaaten. Das ist für Wegzüge ab 2022 überholt, § 6 Abs. 4 AStG unterscheidet nicht mehr."
      ],
      "externalLinks": [
        {
          "label": "§ 6 AStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/astg/__6.html"
        }
      ]
    },
    "holding-restruct": {
      "checklist": [
        "Ziel klären: Eine Holding senkt die Wegzugsteuer nicht. Die Holding-Anteile sind so viel wert wie die Firma darunter, und sie sind selbst Anteile im Sinne des § 17 EStG",
        "Anteilstausch in eine Holding (§ 21 UmwStG) vor dem Wegzug: Er löst eine siebenjährige Sperrfrist aus (§ 22 Abs. 2 UmwStG). Wie der spätere Wegzug mit dieser Sperrfrist zusammenspielt, muss ein Steuerberater für deinen Fall prüfen",
        "Was eine Holding bringt: Verkauft die Holding später die Tochter, sind 95 % des Gewinns steuerfrei (§ 8b Abs. 2 und 3 KStG). Das hilft beim Exit, nicht beim Wegzug",
        "Alternativen, die Berater prüfen: Anteile in eine gewerbliche Personengesellschaft einbringen, Wegzug in Raten, Zeitpunkt des Wegzugs, Bewertungsstichtag. Jede davon hat eigene Fallstricke",
        "Holding im Zielland: verlagert nicht die deutsche Wegzugsteuer, kann aber für die Zeit danach sinnvoll sein. Substanz im Zielland nötig"
      ],
      "extendedNotes": [
        "Der Wortlaut des § 22 Abs. 2 Satz 6 UmwStG knüpft beim Anteilstausch an Vorgänge bei der übernehmenden Gesellschaft an. Nach § 22 Abs. 2 Satz 5 entfällt der Einbringungsgewinn II, soweit die stillen Reserven über § 6 AStG aufgedeckt werden und die Steuer nicht gestundet wird. Ob Jahresraten als „gestundet“ gelten, ist eine Frage für deinen Berater.",
        "Familien-Pools und Schenkungen vor dem Wegzug verteilen die Anteile, die Steuer bleibt aber bei jedem Beschenkten mit Anteilen ab 1 %, wenn er selbst wegzieht. Und eine Schenkung an Personen im Ausland ist selbst ein Auslöser.",
        "Bleibt die GmbH in Deutschland und du ziehst weg, kann ihre Geschäftsleitung mit dir ins Ausland wandern. Dann drohen zusätzlich Folgen auf Ebene der GmbH."
      ],
      "description": "Eine Holding senkt die Wegzugsteuer nicht, denn ihre Anteile sind so viel wert wie die Firma darunter. Sie hilft beim späteren Exit (95 % steuerfrei nach § 8b KStG) und löst bei Einbringung eine siebenjährige Sperrfrist aus. Umstrukturierungen vor dem Wegzug nur mit Berater.",
      "warning": "Die Aussage „Holding vor dem Wegzug gründen, dann ist der Wert niedriger“ ist falsch. Eine frisch gegründete Holding hält dieselbe Firma und hat denselben Wert. Wer umstrukturiert, braucht Vorlauf und einen Berater, der UmwStG und AStG zusammen kennt."
    },
    "substanz-zielland": {
      "checklist": [
        "Wohnsitz in Deutschland wirklich aufgeben: Mietvertrag kündigen oder Wohnung vermieten, nicht nur abmelden",
        "Wohnsitz im Zielland mit Mietvertrag oder Kauf, Anmeldung und Steuernummer dort",
        "Steuerliche Ansässigkeit im Zielland nach dessen Regeln klären (Tage, Wohnsitz, Mittelpunkt der Lebensinteressen)",
        "Krankenversicherung, Bankkonto, Familie und Arbeitsalltag im Zielland",
        "Abmeldung beim Einwohnermeldeamt, letzte deutsche Steuererklärung für das Jahr des Wegzugs",
        "Laufende deutsche Einkünfte (Miete, Geschäftsführergehalt, Dividenden) bleiben ggf. beschränkt steuerpflichtig",
        "Erweiterte beschränkte Steuerpflicht (§ 2 AStG) bei Wegzug in ein Niedrigsteuerland mit dem Steuerberater prüfen"
      ],
      "warning": "Ein Wohnsitz in Deutschland reicht für die unbeschränkte Steuerpflicht. Behältst du eine Wohnung, die du jederzeit nutzen kannst, bleibst du in Deutschland steuerpflichtig, auch wenn du dich abmeldest.",
      "description": "Die Wegzugsteuer setzt voraus, dass deine unbeschränkte Steuerpflicht in Deutschland wirklich endet. Dafür musst du Wohnsitz und gewöhnlichen Aufenthalt aufgeben. Eine Wohnung, die dir weiter zur Verfügung steht, hält dich steuerpflichtig.",
      "extendedNotes": [
        "„183 Tage“ ist keine deutsche Wohnsitzregel. Unbeschränkt steuerpflichtig ist, wer im Inland einen Wohnsitz oder gewöhnlichen Aufenthalt hat (§ 1 EStG). Einen Wohnsitz hat, wer eine Wohnung so innehat, dass er sie beibehalten und benutzen wird (§ 8 AO). Die 183 Tage spielen beim gewöhnlichen Aufenthalt und in vielen Zielländern eine Rolle.",
        "Bei Wohnsitzen in zwei Ländern entscheidet das DBA, wo du ansässig bist. Bekommt das Zielland dadurch das Besteuerungsrecht, kann das selbst § 6 AStG auslösen."
      ],
      "externalLinks": [
        {
          "label": "§ 8 AO Wohnsitz",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__8.html"
        },
        {
          "label": "§ 2 AStG erweiterte beschränkte Steuerpflicht",
          "url": "https://www.gesetze-im-internet.de/astg/__2.html"
        }
      ]
    },
    "popular-routes": {
      "extendedNotes": [
        "Für die deutsche Wegzugsteuer ist das Zielland seit 2022 fast egal: Raten, Zinsfreiheit und Sicherheit gelten überall gleich. Wichtig wird das Zielland für die Zeit danach: Steuern auf Gehalt, Dividenden und einen späteren Verkauf.",
        "Prüfe für jedes Zielland vier Fragen: Gibt es ein DBA mit Deutschland? Wie werden Dividenden und Veräußerungsgewinne besteuert? Erkennt das Land den deutschen Wert als Anschaffungskosten an? Welche Sonderregime für Zuzügler gibt es aktuell, und wie lange?",
        "Sonderregime für Zuzügler (etwa in Portugal, Italien oder die Pauschalbesteuerung in Schweizer Kantonen) ändern sich häufig und haben Fristen. Lass dir den aktuellen Stand im Zielland von einem Berater dort schriftlich bestätigen, bevor du planst.",
        "Niedrigsteuerländer (z. B. VAE): Als Deutscher, der in den letzten zehn Jahren mindestens fünf Jahre unbeschränkt steuerpflichtig war, kannst du nach dem Wegzug in ein Land mit niedriger Besteuerung weiter erweitert beschränkt steuerpflichtig sein, wenn du wesentliche wirtschaftliche Interessen in Deutschland behältst (§ 2 AStG).",
        "Estland: E-Residency ist kein Wohnsitz und beendet keine deutsche Steuerpflicht."
      ],
      "description": "Für die deutsche Wegzugsteuer spielt das Zielland seit 2022 kaum noch eine Rolle. Wichtig ist es für die Jahre danach: DBA, Besteuerung von Dividenden und Verkäufen, Sonderregime für Zuzügler."
    }
  },
  "mitarbeiter-beteiligung": {
    "vehikel-wahl": {
      "checklist": [
        "Aktuelle Team-Größe + erwartete Skalierung 12-24 Monate",
        "Liquidity-Event geplant? (Exit, IPO, Sekundär-Verkauf)",
        "Mitarbeiter-Profil: Senior-Hire der echte Anteile will vs. Mid-Level der mit Bonus-Anreiz zufrieden ist",
        "Komplexitäts-Toleranz: VSOP = einfach, ESOP = mittel, echte Anteile = komplex",
        "Cap-Table-Auswirkung: ESOP/echte Anteile verwässern bestehende Gesellschafter"
      ],
      "externalLinks": [
        {
          "label": "BMWK Mitarbeiterbeteiligung",
          "url": "https://www.bmwk.de"
        },
        {
          "label": "Zukunftsfinanzierungsgesetz §19a EStG",
          "url": "https://www.gesetze-im-internet.de/estg/__19a.html"
        }
      ],
      "extendedNotes": [
        "VSOP (Virtual Stock Options): Mitarbeiter bekommt KEIN Anteil, sondern Bonus-Versprechen bei Exit. Vorteil: einfach, keine Notar-Kosten, kein Cap-Table-Eintrag. Nachteil: Mitarbeiter ist nicht emotional 'Mitgesellschafter'.",
        "ESOP (Employee Stock Option Plan): Optionen auf echte GmbH-Anteile, Ausübung typisch bei Exit oder Vesting-Erfüllung. Mehr Aufwand (Anwalt + Notar), aber 'echtes Eigentum' = höhere Bindung.",
        "Echte Anteile (Hurdle Shares / Sweat Equity): direkt GmbH-Anteile übertragen. Sofort Mitgesellschafter mit Stimmrecht. Hohes Commitment-Signal, aber komplexe Strukturen bei mehreren Mitarbeitern.",
        "Zukunftsfinanzierungsgesetz seit 2024 (§19a EStG): nachgelagerte Besteuerung für ESOP, Steuer erst bei Verkauf statt bei Übertragung. GAME-CHANGER für DE-Startups.",
        "Sweet-Spot 2026: VSOP für ersten 5-10 Mitarbeiter (einfach), ESOP ab 10+ Mitarbeitern (skalierbar) mit Zukunftsfinanzierungsgesetz-Vorteil."
      ]
    },
    "esop-pool": {
      "checklist": [
        "Pool-Größe festlegen: typisch 10-15 % bei Pre-Seed, 15-23 % bei Seed-A",
        "Pool-Implementierung VOR ersten Vergaben + VOR VC-Pre-Money-Runde (sonst verwässern Founders zusätzlich)",
        "Anteilsklasse für ESOP definieren (typisch eigene Klasse mit gleichen wirtschaftlichen Rechten ohne Stimmrecht)",
        "Vesting-Standard im Pool: 4 Jahre, 1 Jahr Cliff, monatliches Vesting nach Cliff",
        "Beschluss in Gesellschafterversammlung + Notar-Doku",
        "Pool-Verwaltung: Tool wie Carta / Ledgy / Capdesk (ab 0-500 €/Mon)"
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
      ]
    },
    "vesting": {
      "checklist": [
        "Standard-Schedule: 4 Jahre Vesting + 1 Jahr Cliff (US/EU-Standard)",
        "Cliff: Mitarbeiter verlässt Firma vor Cliff = 0 Anteile",
        "Nach Cliff (1 Jahr): 25 % sofort vested, dann 1/48 monatlich für 3 weitere Jahre",
        "Acceleration-Klausel: Bei Exit (Single-Trigger) ODER Exit + Kündigung (Double-Trigger) sofort 100 % vested",
        "Bad-Leaver-Klausel: Bei Kündigung wegen wichtigem Grund (Diebstahl, Vertragsbruch) → vested Anteile gehen zurück an Pool",
        "Good-Leaver-Klausel: Bei freiwilligem Ausstieg → vested Anteile bleiben (typisch)",
        "Vesting-Tracking automatisiert via Carta/Ledgy/Capdesk"
      ]
    },
    "bewertung": {
      "checklist": [
        "Pre-Money-Bewertung der GmbH (z.B. 5 Mio €)",
        "Strike Price = Anteils-Preis zum Bewertungs-Datum (z.B. 1 Mio Stamm-Anteile = 5 €/Anteil)",
        "Hurdle bei VSOP = Wert pro Anteil zum Zeitpunkt der Vergabe",
        "Bei Ausübung (ESOP): Mitarbeiter zahlt Strike Price + bekommt aktuellen Wert. Differenz = sein Gewinn.",
        "Bei VSOP-Auszahlung: Aktueller Anteils-Wert minus Hurdle = Bonus an Mitarbeiter",
        "Bewertungs-Update bei jeder Vergabe-Welle (Mitarbeiter aus späteren Wellen kriegen höheren Strike Price)",
        "Pro-Tipp: 409A-/Anteils-Wert-Gutachten alle 12 Monate durch unabhängigen Bewerter"
      ],
      "description": "Bei ESOP: Strike Price = Preis pro Anteil bei Ausübung. Bei VSOP: Hurdle = Mindest-Exit-Erlös bevor Bonus gezahlt wird."
    },
    "steuer-zukunft": {
      "checklist": [
        "Voraussetzung Zukunftsfinanzierungsgesetz: Startup (< 20 Jahre alt + erweiterte KMU-Schwellen: < 1.000 MA, < 100 Mio € Umsatz / 86 Mio € Bilanzsumme)",
        "Mitarbeiter mit ≤ 25 % Beteiligung erlaubt",
        "Steuer-Stundung: ESt entsteht bei Vergabe → wird gestundet bis Verkauf der Anteile (max. 15 Jahre)",
        "Bei Verkauf: ESt-Pflicht auf damaligen Vorteil (Mitarbeiter-Anteils-Wert minus Eigen-Beitrag)",
        "Bei Wegzug aus DE oder Arbeitsverhältnis-Ende: §19a-Vorteil endet (Steuer wird sofort fällig)",
        "Antrag im Steuerformular durch Mitarbeiter (nicht durch Unternehmen)",
        "Bei VSOP: §19a NICHT anwendbar (kein Anteils-Übertrag), Steuer entsteht erst bei Auszahlung"
      ],
      "externalLinks": [
        {
          "label": "§19a EStG",
          "url": "https://www.gesetze-im-internet.de/estg/__19a.html"
        }
      ],
      "extendedNotes": [
        "Vor 2024: ESOP-Übertragung war 'dry income' → Mitarbeiter musste sofort 42-45 % ESt zahlen ohne Cash zu haben → Programm meist unattraktiv.",
        "Seit Zukunftsfinanzierungsgesetz: ESOP wird als attraktives Instrument richtig nutzbar. DE-Startups konkurrenzfähiger zu US/UK."
      ],
      "description": "Seit 2024 nachgelagerte Besteuerung möglich: Steuer entsteht erst bei Verkauf statt bei Übertragung. Verhindert 'dry income'-Problem (Steuer ohne Cash)."
    },
    "doku": {
      "checklist": [
        "Master-Beteiligungs-Vertrag durch Anwalt entwerfen",
        "Vesting-Schedule pro Mitarbeiter (Anlage zum Vertrag)",
        "Cap-Table aktuell halten (mit jeder Vergabe + Ausübung)",
        "Mitarbeiter-Brief: Erklärung des Programms + Vesting + Steuer-Behandlung",
        "Cap-Table-Tool: Carta (Premium, Standard für VC-funded), Ledgy (DACH-Mid-Tier), Capdesk (UK)",
        "Jährliches Update an Mitarbeiter (vested-Anteile, Anteils-Wert, was bei Exit zu erwarten)",
        "GoBD-konforme Aufbewahrung 10 Jahre + Backup"
      ],
      "externalLinks": [
        {
          "label": "Bundesverband Deutsche Startups Templates",
          "url": "https://deutschestartups.org"
        },
        {
          "label": "Carta DE",
          "url": "https://carta.com"
        },
        {
          "label": "Ledgy (DACH-fokussiert)",
          "url": "https://ledgy.com"
        },
        {
          "label": "Capdesk (UK-Markt)",
          "url": "https://www.capdesk.com"
        }
      ],
      "description": "Pflicht-Dokumente: Beteiligungs-Vertrag, Vesting-Plan, Pool-Beschluss, Mitarbeiter-Brief mit Vergabe-Details. Standardisierung spart Anwalts-Kosten."
    },
    "exit-handling": {
      "checklist": [
        "Acceleration-Trigger prüfen (Single oder Double bei deinem Programm)",
        "Vested-Anteile pro Mitarbeiter berechnen",
        "Bei VSOP: Bonus-Auszahlung als Lohn-Bestandteil → ESt + SV-Pflicht",
        "Bei ESOP: Anteils-Verkauf → ESt nach §19a (gestundet seit 2024) + ggf. Halbeinkünfte-Verfahren",
        "Notar-Termin für Anteils-Übertragungen bei ESOP/echten Anteilen",
        "Cap-Table-Update + Carta/Ledgy-Datenpflege",
        "Tax-Notice an alle Mitarbeiter (Steuer-Beratungs-Empfehlung)"
      ],
      "warning": "Exit-Auszahlungen ohne korrekte §19a-Beachtung: Mitarbeiter zahlt ggf. doppelte Steuer. StB pro Mitarbeiter empfehlen vor Exit.",
      "description": "Bei Exit (Verkauf, IPO, Übernahme): Acceleration-Klauseln greifen, Anteile werden ausgezahlt, Mitarbeiter werden zu Liquidität-Empfängern."
    }
  },
  "co-founder-agreement": {
    "equity-split": {
      "checklist": [
        "Beitrags-Faktoren bewerten: Idee (5-10 %), Time-Commitment (40-50 %), Kapital (10-23 %), Skills/Network (15-25 %), Risk-Taking (10-15 %)",
        "Wer ist CEO? (Tendenz: +5-10 % wegen höherem Risiko)",
        "Full-Time vs. Part-Time-Founder (Part-Time: 50-70 % vom Full-Time-Anteil)",
        "Kapital-Investments separat behandeln (Convertible Loan oder Anteils-Kauf zum gleichen Bewertungs-Stand)",
        "Reservoir für späte Founders/Key-Hires (5-10 % Pool)",
        "Beispiel 2-Founder-Team: 60/40 wenn 1 CEO + Idee, 50/50 wenn alles gleich, 70/30 wenn 1 Vollzeit + 1 Teilzeit",
        "Beispiel 3-Founder-Team: 40/30/30 oder 50/30/20 je nach Beitrag"
      ],
      "externalLinks": [
        {
          "label": "Slicing Pie Framework",
          "url": "https://slicingpie.com"
        },
        {
          "label": "Y Combinator Founder-Equity-Calculator",
          "url": "https://www.ycombinator.com"
        },
        {
          "label": "FoundersBeta Equity-Split-Tool",
          "url": "https://www.foundersbeta.com"
        }
      ],
      "warning": "Häufiger Fehler: '50/50 fühlt sich fair an' → bei späterer ungleicher Belastung wird es zur Konflikt-Bombe. Lieber 60/40 mit objektiver Begründung."
    },
    "vesting-cliff": {
      "checklist": [
        "Standard: 4 Jahre Vesting, 1 Jahr Cliff",
        "Vor Cliff: Austritt = 0 vested Anteile (alle gehen zurück)",
        "Cliff überschritten: 25 % sofort, dann 1/48 monatlich",
        "Acceleration: Single-Trigger (bei Exit) ODER Double-Trigger (Exit + Kündigung)",
        "Bad-Leaver: Bei Vertragsbruch / Diebstahl / Konkurrenz-Verbot-Verletzung → vested Anteile gehen zurück",
        "Good-Leaver: Bei freiwilligem Ausstieg → vested Anteile bleiben",
        "Death/Disability: 100 % Acceleration typisch",
        "VC-Erwartung: Founder-Vesting ist Pre-Seed-Pflicht ab 2022. Ohne Vesting: keine Investorenrunde möglich."
      ],
      "extendedNotes": [
        "Bei DE-GmbH: Vesting wird über 'Anteile-Treuhand' oder 'Verfallklausel' im Gesellschaftsvertrag implementiert. Notar-Pflicht.",
        "Bei UG: gleiche Logik. Kapital-Erhöhung-Sperre wegen 25k Stamm-Schwelle ab UG → GmbH-Wechsel beachten."
      ]
    },
    "rollen-entscheidungen": {
      "checklist": [
        "CEO: extern (Investoren, Kunden), Strategie, Finanzen",
        "CTO: Tech, Product, Hiring-Engineering",
        "COO: Operations, Logistik, Customer-Service",
        "CMO/CPO: Marketing, Brand, ggf. Sales",
        "Entscheidungs-Matrix: Solo-Entscheidung (Standard-Operativ), Co-Founder-Konsens (>50k Investitionen, neue Hires), Gesellschafter-Beschluss (Anteils-Verkauf, Liquidation)",
        "Eskalations-Pfad bei Uneinigkeit (z.B. Mediation → Schiedsverfahren)",
        "Quartals-Reviews: jeder Founder bewertet andere offen + Plan für nächstes Quartal",
        "Salary-Politik: alle gleich? Nach Marktwert? Bonus-System?",
        "Vertretungsregelung im Krankheitsfall / Urlaub"
      ]
    },
    "exit-szenarien": {
      "checklist": [
        "Drag-Along: bei Mehrheits-Beschluss (>75 %) für Verkauf können Minderheits-Founder zum Mitverkauf gezwungen werden, Voraussetzung für Exit-Fähigkeit",
        "Tag-Along: wenn Mehrheits-Founder verkauft, dürfen Minderheit zu gleichen Konditionen mitverkaufen",
        "Right of First Refusal (RoFR): bei Anteils-Verkauf eines Founders haben anderen Vorkaufsrecht zu gleichen Konditionen",
        "Lock-Up-Period: Founder dürfen Anteile in den ersten 3-5 Jahren nicht verkaufen ohne Konsens",
        "IPO/Trade-Sale-Klausel: bei Liquidity-Event automatische Anteils-Verteilung nach Cap-Table",
        "Liquidations-Präferenz: Investoren bekommen ihren Investment vor Founders zurück (1x, 2x oder mehr, Verhandlungsfrage)"
      ],
      "description": "Pflicht-Klauseln: Drag-Along (Mehrheit kann Minderheit zum Verkauf zwingen), Tag-Along (Minderheit darf bei Mehrheits-Verkauf mitverkaufen), Right-of-First-Refusal (Co-Founder hat Vorkaufsrecht)."
    },
    "konflikt-resolution": {
      "checklist": [
        "Stufe 1: Direkt-Gespräch (Pflicht 14 Tage Frist)",
        "Stufe 2: Externer Mediator (typisch 200-400 €/Std, 1-3 Sitzungen)",
        "Stufe 3: Schiedsgericht (DIS-Schiedsklausel im Vertrag), vertraulich, schneller als Gericht",
        "Stufe 4: Ordentliches Gericht (letztes Mittel, vermeiden!)",
        "Buy-Out-Mechanismus: ein Founder kann den anderen zum Buy-Out zwingen, wenn unauflösbar (Russian-Roulette / Texas-Shoot-Out)",
        "Russian-Roulette: A bietet Preis pro Anteil, B kann zu diesem Preis kaufen ODER verkaufen",
        "Texas Shoot-Out: beide bieten verdeckt einen Preis, höchster Bieter kauft",
        "Founder-Insurance: einige Versicherungen decken Buy-Out-Cost (selten)"
      ],
      "externalLinks": [
        {
          "label": "DIS (Deutsches Schiedsgerichts-Institut)",
          "url": "https://www.disarb.org"
        },
        {
          "label": "Mediations-Verbände",
          "url": "https://www.bafm-mediation.de"
        }
      ],
      "warning": "Häufige Fehler-Quelle: kein Konflikt-Mechanismus. Bei Streit landet die Firma im 'Shareholder-Deadlock' = paralysiert für 6-24 Monate.",
      "description": "Eskalations-Pfad bei Uneinigkeit: Direkt-Gespräch → externer Mediator → Schiedsgericht. Verhindert Gerichtsstreit (öffentlich, teuer, Image-Schaden)."
    },
    "ip-und-confidentiality": {
      "checklist": [
        "Alle IP der Founders (vor + während Firmen-Tätigkeit) wird automatisch der GmbH zugeordnet",
        "Patente, Marken, Software-Code, Designs, alle assigned",
        "Externe Auftrags-Arbeiten: Founder kann keine konkurrierende Tätigkeit für Dritte ohne Zustimmung",
        "Confidentiality: Pflicht-Verschwiegenheit über Geschäfts-Geheimnisse, bleibt 5 Jahre nach Austritt",
        "Non-Compete: 12-24 Monate nach Austritt kein Aufbau eines direkten Wettbewerbers (in DE: muss bezahlt werden, ~50 % letzter Vergütung pro Jahr)",
        "Non-Solicitation: 12-24 Monate kein Abwerben von Kunden + Mitarbeitern"
      ],
      "description": "Founder-IP (Code, Designs, Patente) MUSS auf die GmbH übertragen werden, sonst kann ein Founder bei Streit IP zurückziehen + Firma killen."
    },
    "anwalt-doku": {
      "checklist": [
        "Anwalt mit Startup-Erfahrung (nicht General-Anwalt), 2.000-5.000 € pro Custom-Vertrag",
        "Mediations-Klausel + DIS-Schiedsklausel einbauen",
        "Vesting-Mechanismus über Treuhand oder Verfallklausel (Notar-Pflicht!)",
        "Cap-Table-Tool wie Carta / Ledgy von Tag 1 nutzen (vermeidet spätere Recht-Streitigkeiten)",
        "Jährlicher Review-Termin (Founder + Anwalt), Anpassung an Wachstum",
        "Bei VC-Runde: SHA (Shareholders Agreement) ersetzt Founder-Agreement teilweise"
      ],
      "externalLinks": [
        {
          "label": "Bundesverband Deutsche Startups Anwalts-Verzeichnis",
          "url": "https://deutschestartups.org"
        },
        {
          "label": "Founders Foundation Anwalts-Pool",
          "url": "https://www.foundersfoundation.de"
        }
      ],
      "description": "Founder-Agreement wird typisch in 2 Dokumenten implementiert: Gesellschaftsvertrag (Notar-Pflicht bei GmbH) + Beteiligungsvertrag (Privat-Anwalt)."
    }
  },
  "foerderung-stipendium": {
    "uebersicht": {
      "externalLinks": [
        {
          "label": "BMWK Förderdatenbank",
          "url": "https://www.foerderdatenbank.de"
        },
        {
          "label": "Existenzgründer-Portal BMWK",
          "url": "https://www.existenzgruender.de"
        },
        {
          "label": "→ Förderung-Datenbank Tool",
          "url": "/cockpit/foerderung"
        }
      ],
      "extendedNotes": [
        "Pre-Seed (0-12 Monate): EXIST-Gründerstipendium (max 134k über 12 Mon), regionale Startup-Stipendien (Berlin, NRW, BY).",
        "Seed (Tech): EXIST-Forschungstransfer (max 950k €), HTGF-Beteiligung (bis 600k Pre-Seed-Investment).",
        "Wachstum: KfW-StartGeld (bis 125k Kredit, 80 % Haftungsfreistellung), KfW-ERP-Universal (bis 25 Mio).",
        "Investitionen: BAFA INVEST (20-25 % Zuschuss auf Business-Angel-Investments).",
        "Innovation: ZIM (Zentrales Innovationsprogramm Mittelstand, max 380k €), EUREKA, Horizon Europe (EU).",
        "Kombinations-Strategie: EXIST-Stipendium → KfW-StartGeld → INVEST → ZIM (4 Programme über 2-3 Jahre möglich)."
      ]
    },
    "exist-stipendium": {
      "checklist": [
        "Voraussetzung: bis 5 Jahre nach Hochschul-Abschluss (oder noch im Studium)",
        "Tech-Bezug + Innovations-Charakter (KEIN reines E-Commerce, muss Tech-IP haben)",
        "Hochschul-Anbindung suchen (Mentor-Professor oder Gründer-Center der Uni)",
        "Antrag-Inhalt: Idee + Markt + Team + Meilensteine + Finanzplan 12 Monate",
        "Lebensunterhalt: 3.000 €/Monat (Promovierte 3.500 €), 12 Monate",
        "Coaching: 5.000 € Jahres-Budget für externe Berater",
        "Sachmittel: 30.000 € pro Team (Tech-Equipment, Software-Lizenzen)",
        "Antragsbearbeitung: 8-16 Wochen via Hochschul-Gründer-Center",
        "Erfolgsquote: ~30 % der Anträge, qualitäts-fokussierter Antrag entscheidend"
      ],
      "externalLinks": [
        {
          "label": "EXIST-Gründerstipendium",
          "url": "https://www.exist.de"
        },
        {
          "label": "Hochschul-Gründungs-Netzwerk",
          "url": "https://www.exist.de/EXIST-Gruender-Netzwerk"
        }
      ],
      "extendedNotes": [
        "Häufige Ablehnungsgründe: zu wenig Tech-IP, zu schwacher Markt, zu schwaches Team. Vor Antrag mit Hochschul-Coach reviewen.",
        "Nachfolge-Programme: EXIST-Forschungstransfer (für Hochschul-Spin-offs, bis 950k über 18 Mon) für komplexere Tech."
      ]
    },
    "kfw-startgeld": {
      "checklist": [
        "Voraussetzung: bis 5 Jahre nach Gründung",
        "Beantragung NICHT direkt bei KfW, sondern über deine Hausbank",
        "Vor Antrag: Business-Plan + Finanzplan 5 Jahre + Lebenslauf + persönliches Vermögensverzeichnis",
        "KfW-Beratungs-Stunden bezuschusst (50-90 % je nach Förder-Topf)",
        "80 % Haftungsfreistellung: Bank trägt nur 20 % Risiko → höhere Bewilligungsquote",
        "Tilgungsfreie Anlaufjahre: 1-2 Jahre (je nach Vertrag)",
        "Laufzeit: bis 10 Jahre · Sondertilgung jederzeit möglich ohne Vorfälligkeit",
        "Bewilligung typisch 4-12 Wochen"
      ],
      "externalLinks": [
        {
          "label": "KfW-StartGeld Übersicht",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCnden-Erweitern/F%C3%B6rderprodukte/ERP-Gr%C3%BCndungskredit-StartGeld-(067)/"
        },
        {
          "label": "KfW Antragstellung über Hausbank",
          "url": "https://www.kfw.de"
        }
      ],
      "extendedNotes": [
        "Hausbank-Wahl wichtig: nicht jede Bank ist KfW-affin. Kontist, FYRST, Holvi, Genossenschaftsbanken sind oft entgegenkommender als Großbanken.",
        "Bei Ablehnung Hausbank: andere Bank fragen, KfW-Förderung ist nicht ausgeschlossen, nur weil eine Bank ablehnt."
      ]
    },
    "invest-bafa": {
      "checklist": [
        "Voraussetzung Startup: < 7 Jahre alt, < 50 MA, < 10 Mio Bilanz, KMU-Status",
        "Voraussetzung Investor: privater Business Angel (kein institutioneller VC), DE-Steuersitz",
        "Mindest-Investment: 10.000 € · Maximum 500.000 € pro Investor pro Jahr",
        "Erwerbszuschuss: 20 % des Investments (Standard)",
        "Erwerbszuschuss erhöht: 25 % wenn Innovation+Hochrisiko (Tech, Healthcare, Cleantech)",
        "Zuschuss geht an den Angel (nicht ans Startup)",
        "Effekt für Startup: Angel kann zu höherer Bewertung investieren (effektiv 20-25 % Bonus für ihn)",
        "Antrag VOR dem Investment beim BAFA",
        "Mind. 3 Jahre Beteiligungs-Pflicht durch den Angel"
      ],
      "externalLinks": [
        {
          "label": "INVEST BAFA",
          "url": "https://www.bafa.de/DE/Wirtschaft_Wagniskapital/Invest/invest_node.html"
        }
      ],
      "description": "Wenn du einen Business-Angel hast, bezahlt das BAFA bis zu 25 % seines Investments als Zuschuss an den Angel. Effektiv erhöht das deine Bewertung."
    },
    "regional": {
      "externalLinks": [
        {
          "label": "Berlin Startup Stipendium",
          "url": "https://www.berlin.de/sen/wirtschaft"
        },
        {
          "label": "START NRW",
          "url": "https://www.start-nrw.de"
        },
        {
          "label": "BayStartUP / FlügelStipendium",
          "url": "https://www.baystartup.de"
        },
        {
          "label": "Hamburg InnoFinTech",
          "url": "https://www.hamburg.de"
        },
        {
          "label": "Junge Innovatoren BW",
          "url": "https://www.startupbw.de"
        }
      ],
      "extendedNotes": [
        "Berlin Startup Stipendium: 2.000 €/Monat, 6 Monate, plus 5.000 € Sachmittel. Sweet-Spot für Berliner Hochschul-Spin-offs.",
        "START NRW: bis 25.000 € pro Gründerteam. Für NRW-Tech-Startups.",
        "BayStartUP / FlügelStipendium: Bayern-Startups, max 80.000 €.",
        "Hamburg InnoFinTech / InnoRampUp: bis 200.000 € für Hamburg-Tech-Startups.",
        "Junge Innovatoren BW: bis 110.000 € über 24 Monate, sehr selektiv.",
        "Kombinations-Strategie: EXIST + regional-Stipendium möglich, wenn unterschiedlicher Förder-Zeitraum."
      ],
      "description": "Bundesländer haben eigene Pre-Seed-Stipendien (Berlin Startup-Stipendium, START NRW, Munich Startup-Voucher etc.). Oft kombinierbar mit EXIST."
    },
    "htgf-eic": {
      "checklist": [
        "HTGF: 600k bis 4M € Investment, Pre-Seed/Seed-Tech, Beteiligung-Modell, sehr schnell (8-12 Wochen)",
        "HTGF-Voraussetzung: TGFS-Bewertung + Tech-Innovation + skalierbares Business",
        "EIC Accelerator: 0,5-2,5 Mio Grant + bis 15 Mio Equity, EU-weit",
        "EIC-Voraussetzung: Innovations-Charakter, Marktreife in 12-24 Mon, EU-Bezug",
        "EIC-Antrags-Erfolgsquote: ~5-10 %, extrem kompetitiv, aber lebensverändernd bei Erfolg",
        "Kombinations-Strategie: EXIST → HTGF Pre-Seed → EIC Accelerator (typischer DACH-Tech-Path)"
      ],
      "externalLinks": [
        {
          "label": "HTGF (High-Tech Gründerfonds)",
          "url": "https://www.htgf.de"
        },
        {
          "label": "EIC Accelerator",
          "url": "https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en"
        }
      ],
      "description": "HTGF (High-Tech Gründerfonds): bis 600k Pre-Seed-Investment für Tech. EIC Accelerator (EU): bis 17,5 Mio € für Innovation. Höchste Hürde, aber game-changing."
    },
    "antrags-strategie": {
      "externalLinks": [
        {
          "label": "RKW Gründer-Verzeichnis (kostenlose Beratung)",
          "url": "https://www.rkw-kompetenzzentrum.de"
        }
      ],
      "extendedNotes": [
        "Antrags-Quality > Quantity: 1 hochwertiger EXIST-Antrag schlägt 3 mittelmäßige.",
        "Markt-Größe quantifizieren: TAM/SAM/SOM mit Quellen, kein Bauchgefühl.",
        "Team-Komplementarität zeigen: tech-CTO + business-CEO ist Standard. Single-Founder-Team wird oft abgelehnt.",
        "Meilensteine quantifizieren: 'in 6 Monaten 100 Beta-Kunden' statt 'wir wollen wachsen'.",
        "Finanzplan realistisch: kein Hockey-Stick-Forecast ohne Begründung.",
        "Beratungs-Stunden bezuschusst nutzen: kostenlose Pre-Review durch Gründer-Center (50-90 % Bezuschussung).",
        "Bei Ablehnung: Feedback einholen + nochmal probieren (60 % der Erst-Ablehnungen werden bei Re-Submit angenommen)."
      ],
      "description": "Gewinner-Anträge folgen Mustern. 80 % der Ablehnungen wegen vermeidbarer Schwächen (zu schwacher Markt, unklare USPs, zu kleines Team)."
    }
  },
  "vc-pitch-deck": {
    "round-strategie": {
      "checklist": [
        "Aktuelle Metrics: Revenue, Wachstum, Kunden, Team-Größe, Brennrate",
        "Geld-Bedarf für nächste 18 Mon (Brennrate × 18 = Round-Größe)",
        "Investor-Fit prüfen: welche Runden machen Tier-1 VCs überhaupt? (Tickets-Range checken)",
        "Konkurrenz-Beispiele: ähnliche Startups Round-Sizes letzte 24 Monate (per Crunchbase, Dealroom, Pitchbook)"
      ],
      "extendedNotes": [
        "Pre-Seed (Pre-Revenue): Ticket 50-500k, Bewertung 1-3M Pre-Money, Lead = Friends&Family + Angels + EXIST + HTGF",
        "Seed (Pre-Product-Market-Fit): Ticket 500k-2M, Bewertung 3-10M Pre-Money, Lead = Pre-Seed-VCs (Cherry, Earlybird, Atlantic Labs, Capital, Project A)",
        "Series A (Post-PMF + Skalierung): Ticket 2-10M, Bewertung 10-50M, Lead = Tier-1 VCs (Insight, Index, Atomico, Lightspeed)",
        "Series B+ (Scaling): Ticket 10-50M+, Bewertung 50-500M, Growth-VCs",
        "Convertible Loans / SAFE: Bridge zwischen Runden (bis 1-2M, ohne Bewertung jetzt, bei nächster Runde Conversion)",
        "Sweet-Spot 2026 DACH: Pre-Seed bei 300-700k @ 3-5M Pre-Money. Seed bei 1-3M @ 6-12M Pre-Money."
      ]
    },
    "pitch-deck": {
      "checklist": [
        "Slide 1: Cover (Logo, 1-Sentence-Pitch, Round-Stage, Datum)",
        "Slide 2: Problem (Quantifiziert, mit Daten/Quote)",
        "Slide 3: Solution (Visual-First, in 30 Sek verständlich)",
        "Slide 4: Market (TAM/SAM/SOM mit Quellen)",
        "Slide 5: Product (Screenshots, Demo-Link)",
        "Slide 6: Traction (Hockey-Stick wenn echt, sonst Pilot-Customers + Logos)",
        "Slide 7: Business Model (Revenue-Streams + Unit-Economics)",
        "Slide 8: Competition (Position-Matrix, USPs)",
        "Slide 9: Team (Founders + Key-Hires + Advisors mit Vorgeschichte)",
        "Slide 10: Financials (P&L 3-5 Jahre + Annahmen)",
        "Slide 11: Use of Funds (Bar-Chart: Marketing X %, Hiring Y %, Tech Z %)",
        "Slide 12: Ask (Round-Größe + Bewertung + Closing-Datum)",
        "Anhang: detaillierte Financials, Tech-Architecture, IP-Status",
        "Format: PDF (max 20MB) für Email-Versand + Editierbar (Notion/Pitch.com)",
        "Lesedauer-Test: VCs lesen Deck in 3-5 Min, jeder Slide muss in 20 Sek wirken"
      ],
      "externalLinks": [
        {
          "label": "Sequoia Pitch-Deck-Template",
          "url": "https://www.sequoiacap.com/article/writing-a-business-plan/"
        },
        {
          "label": "Y Combinator Pitch-Templates",
          "url": "https://www.ycombinator.com/library"
        },
        {
          "label": "Slidebean Pitch-Generator",
          "url": "https://slidebean.com"
        }
      ],
      "extendedNotes": [
        "Häufige Fehler: zu textlastig (>30 Wörter pro Slide = Tod), zu kleiner Font (< 18pt), Hockey-Stick ohne Daten-Begründung, fehlende Konkurrenz-Analyse.",
        "Top-Decks haben: 1 Killer-Insight pro Slide, große Visuals, Confidence ohne Hype, Daten-driven Storytelling."
      ]
    },
    "cap-table": {
      "checklist": [
        "Tool-Auswahl: Carta (US-Standard, premium), Ledgy (DACH-Mid-Tier), Capdesk (UK-Markt)",
        "Aktueller Cap-Table: Founders + Pool + bestehende Investoren + Vesting-Status",
        "Pre-Money + Post-Money für geplante Runde simulieren",
        "Verwässerung pro Founder durchrechnen",
        "ESOP-Pool refresh vor Runde (typisch VC-Forderung 10-15 %)",
        "Liquidations-Präferenzen modellieren (1x/2x, participating/non-participating)",
        "Anti-Dilution-Klauseln (Full-Ratchet, Weighted-Average) verstehen",
        "Datenraum-fähige Cap-Table-Exports (PDF + Excel)"
      ],
      "externalLinks": [
        {
          "label": "Carta",
          "url": "https://carta.com"
        },
        {
          "label": "Ledgy (DACH)",
          "url": "https://ledgy.com"
        },
        {
          "label": "Capdesk (UK)",
          "url": "https://www.capdesk.com"
        }
      ]
    },
    "datenraum": {
      "checklist": [
        "01_Corporate: Gesellschaftsvertrag, HR-Auszug, Cap-Table, Founder-Agreements",
        "02_Financial: P&L 3 Jahre, Bilanz, Cashflow-Prognose, Bank-Auszüge, Tax-Returns",
        "03_Team: CVs aller Founders + Key-Hires, Org-Chart, Salary-Plan",
        "04_Product: Roadmap, Tech-Architecture, IP-Status, Open-Source-Lizenzen",
        "05_Market: Markt-Studien, Konkurrenz-Analyse, Customer-Interviews",
        "06_Customers: Kunden-Liste (anonymisiert oder NDA-required), Churn-Analyse, Retention-Cohorts",
        "07_Sales: Sales-Pipeline, CRM-Export, Conversion-Rates",
        "08_Marketing: Channel-Performance, Brand-Assets, Content-Plan",
        "09_Legal: Verträge mit Lieferanten/Kunden, Patente/Marken, Compliance-Dokumente",
        "10_Operations: Tech-Stack, Tools, KPI-Dashboard",
        "Permissions: Read-only mit Watermark, Tracking wer wann was gelesen hat",
        "Update-Disziplin: jeden Monat aktualisieren während Round läuft"
      ],
      "externalLinks": [
        {
          "label": "DocSend (gängig für Pitch+Datenraum)",
          "url": "https://www.docsend.com"
        },
        {
          "label": "Drooms (Enterprise)",
          "url": "https://www.drooms.com"
        }
      ],
      "description": "Investoren-Due-Diligence verlangt strukturierten Datenraum. Standard-Tool: DocSend, Drooms, oder einfach Google Drive mit Permissions."
    },
    "investoren-liste": {
      "checklist": [
        "VC-Filter: Stage (Pre-Seed/Seed/A), Sektor (B2B-SaaS/D2C/etc.), Region (DACH/EU/global)",
        "100-150 relevante VCs identifizieren via Dealroom + Crunchbase",
        "Priorisieren: Tier-1 (Top-5 Wunsch-VCs), Tier-2 (Backup, ähnliches Profil), Tier-3 (lange Tail)",
        "Pro VC: 2-3 Portfolio-Companies notieren (Konflikt-Check)",
        "Warm-Intro-Map: wer kennt wen über LinkedIn / bestehende Investoren / Founder-Friends",
        "Outreach-Sequenz: Tier-3 zuerst (Übung), dann Tier-2, dann Tier-1 (Best Foot Forward)",
        "Cold-Email-Template: 100-150 Wörter, Hook + Traction + Ask-Meeting",
        "Pitch-Meeting: 30 min, 12 Slides, 50 % Pitch + 50 % Q&A",
        "Follow-up nach 48h, dann nach 1 Woche, dann nach 2 Wochen",
        "Kein-Response = Soft-No nach 3 Wochen ignorieren"
      ],
      "externalLinks": [
        {
          "label": "Dealroom (EU VC-Datenbank)",
          "url": "https://dealroom.co"
        },
        {
          "label": "Crunchbase",
          "url": "https://www.crunchbase.com"
        },
        {
          "label": "VCStack (DACH-Liste)",
          "url": "https://vcstack.io"
        }
      ],
      "description": "100+ relevante VCs identifizieren, priorisieren, dann sequentiell + warm-intro outreachen. Kalt-Email funktioniert, aber Warm-Intros 5-10x höhere Conversion."
    },
    "term-sheet": {
      "externalLinks": [
        {
          "label": "NVCA Model Term Sheet",
          "url": "https://nvca.org/model-legal-documents/"
        },
        {
          "label": "Y Combinator SAFE-Templates",
          "url": "https://www.ycombinator.com/documents"
        },
        {
          "label": "Bundesverband Deutsche Startups Templates",
          "url": "https://deutschestartups.org"
        }
      ],
      "extendedNotes": [
        "Bewertung: nicht alleine entscheidend! 5M @ Standard-Terms ist besser als 8M @ 2x participating.",
        "Liquidations-Präferenz: 1x non-participating ist Standard. 2x participating = Investor bekommt 2x Investment + danach noch sein Anteil = TÖDLICH für Founder bei kleinen Exits.",
        "Anti-Dilution: Weighted-Average ist fair. Full-Ratchet ist gefährlich (Investor wird bei Down-Round NICHT verwässert, alle anderen brutal).",
        "Pool-Refresh: 'pre-money pool refresh' verwässert NUR Founder, 'post-money refresh' verwässert auch Investoren, versuche letzteres.",
        "Board-Seats: 1 Investor-Seat bei Seed-A typisch. Founder kontrollieren typisch 2 von 3 Seats bei Seed.",
        "Vesting-Refresh: Investoren wollen oft Founder-Re-Vesting (4 Jahre neu), verhandle mit bestehenden Vesting anrechnen.",
        "Drag-Along: Standard 75 % Schwelle. Vorsicht bei niedrigerer Schwelle (50 %), Investoren können dich zu Exit zwingen.",
        "Information Rights: monatliche/quartalsweise Reports, Standard.",
        "Most-Favored-Nation: bei zukünftigen Runden bekommt dieser Investor automatisch beste Konditionen.",
        "Approval Rights: was darf das Board verbieten? Hire/Fire CEO, Budget > X €, M&A, typisch."
      ],
      "description": "Term-Sheet = nicht-bindendes Agreement der Schlüssel-Konditionen. Wichtigste Punkte: Bewertung, Liquidations-Präferenzen, Pool-Refresh, Anti-Dilution, Board-Seats."
    },
    "closing": {
      "checklist": [
        "Term-Sheet unterschreiben (typisch nicht-bindend, aber Lock-Up von 30-60 Tagen)",
        "SHA (Shareholders Agreement) wird in 4-8 Wochen verhandelt",
        "Due Diligence: VC prüft Datenraum, IP, Verträge, Team",
        "Beteiligungsvertrag (Reservierung) → Notar-Termin → Geld-Eingang",
        "Anteils-Übertragung im HR aktualisieren",
        "Cap-Table-Update in Carta/Ledgy",
        "Investor-Welcome-Pack: Update-Cadence, KPI-Dashboard-Zugang, Board-Termine",
        "Erste Board-Sitzung 4-8 Wochen nach Closing"
      ],
      "warning": "Closing-Risiken: Down-Round nach Term-Sheet (Bewertung sinkt), DD findet IP-Lücke (z.B. fehlende Founder-IP-Übertragung), Markt-Disruption (kompetitive Runde). Closings können in letzter Minute platzen.",
      "description": "Term-Sheet → SHA (Shareholders Agreement) → Notar → Geld-Eingang → Cap-Table-Update. 6-12 Wochen typisch."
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
        "Outcome definieren: 'Was muss in 90 Tagen erreicht sein?' (NICHT 'Tasks')",
        "Top-3-Verantwortlichkeiten (max, sonst zu unfocussiert)",
        "Must-Have vs. Nice-to-Have Skills trennen",
        "Senior/Mid/Junior-Tier definieren (Berufserfahrung Jahre + Verantwortungs-Tier)",
        "Salary-Range festlegen (Marktforschung via kununu, Glassdoor, levels.fyi)",
        "Remote / Hybrid / On-Site?, Pool-Größe vs. Kultur-Trade-Off",
        "Stellenanzeige Header: klarer Job-Title + Company + Location",
        "Stellenanzeige Body: Mission der Firma + Rolle + Erfolg-Definition + Pakets",
        "Diversity-Statement (in DE seit AGG Pflicht-Formulierung achten)",
        "Anti-Diskriminierungs-Sprache: 'm/w/d', neutrale Pronomen"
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
          "label": "levels.fyi (Tech)",
          "url": "https://www.levels.fyi"
        }
      ]
    },
    "channels": {
      "externalLinks": [
        {
          "label": "LinkedIn Talent Solutions",
          "url": "https://business.linkedin.com/talent-solutions"
        },
        {
          "label": "StepStone",
          "url": "https://www.stepstone.de"
        },
        {
          "label": "Wellfound (Startups)",
          "url": "https://wellfound.com"
        },
        {
          "label": "Indeed",
          "url": "https://de.indeed.com"
        },
        {
          "label": "Honeypot (Tech)",
          "url": "https://www.honeypot.io"
        }
      ],
      "extendedNotes": [
        "LinkedIn: Standard für alle Rollen. LinkedIn Easy Apply = volume, LinkedIn Search = quality.",
        "StepStone: gut für Mid-Level non-Tech (Vertrieb, Marketing, Office). Tech weniger.",
        "Wellfound (Ex-AngelList): Standard für Tech-Startups. Founder-fokussiert.",
        "Honeypot: Reverse-Marketplace für Tech (Developers bewerben sich bei Firmen). Premium-Pool.",
        "Active Sourcing via LinkedIn Recruiter: Senior-Roles + Spezialisten. Personal-Outreach 5-10x höhere Conversion.",
        "Employee-Referrals: 30-50 % Conversion + Bonus von 1.000-3.000 € pro Hire, günstigster Channel."
      ]
    },
    "ats": {
      "checklist": [
        "Tool-Wahl basierend auf Team-Größe + Internationalität",
        "Stellen-Templates pro Rolle (CTO, Marketing-Lead, Customer-Success, etc.)",
        "Bewerber-Pipeline-Stages: New → Screening → Interview → Offer → Hired",
        "Auto-Email-Templates für jede Stage",
        "Interview-Scorecards (strukturiertes Interview, AGG-konform)",
        "Datenschutz-konform: Datenspeicherung 6 Monate nach Absage (DSGVO-Frist)",
        "Abgesagten-Pool für spätere Re-Engagement"
      ],
      "externalLinks": [
        {
          "label": "Personio (DACH-Standard)",
          "url": "https://www.personio.de"
        },
        {
          "label": "Recruitee",
          "url": "https://recruitee.com"
        },
        {
          "label": "Workable",
          "url": "https://workable.com"
        },
        {
          "label": "AshbyHQ",
          "url": "https://www.ashbyhq.com"
        }
      ]
    },
    "interview-prozess": {
      "checklist": [
        "Stage 1 (Screening, 30 min): Background, Motivation, Salary-Range, typisch HR/Recruiter",
        "Stage 2 (Skill-Test, 60-120 min): rollen-relevant, NICHT 8h Take-Home für Junior!",
        "Stage 3 (Hiring-Manager, 60 min): vertieft Skills + erste Kultur-Fit-Fragen",
        "Stage 4 (Team-Interview, 60 min): zukünftige Kollegen + Kultur",
        "Stage 5 (Founder/CEO, 30-45 min): Vision + Final-Decision",
        "Strukturierte Scorecards: jeder Interviewer bewertet gleiche Kriterien (1-5)",
        "Decision-Meeting nach allen Interviews: Hire / No-Hire / Re-Interview",
        "AGG-Konform: keine Fragen zu Religion, Familie, Politik, Schwangerschaft",
        "Total-Prozess max 2-3 Wochen, länger und Top-Bewerber ist weg"
      ],
      "warning": "Häufiger Fehler: Take-Home-Tests > 4h erwartet. Top-Bewerber haben mehrere Angebote, akzeptieren keine endlos-Tests.",
      "description": "Strukturiertes Interview-Setup: Screening → Skill-Test → Kultur-Fit → Founder-Final. AGG-konform, ohne Diskriminierungs-Risiko."
    },
    "vertrag": {
      "checklist": [
        "Vertragstyp: Befristet (max 2 Jahre ohne Sachgrund) oder Unbefristet",
        "Probezeit: 6 Monate (max), Kündigungsfrist 2 Wochen während Probezeit",
        "Vergütung: Brutto-Jahresgehalt + 13. Gehalt + Bonus + ggf. ESOP-Ankündigung",
        "Arbeitszeit: 40h/Woche Standard, Teilzeit-Option, Mehrarbeit-Regelung",
        "Urlaub: 24-30 Tage (gesetzlich min 24, marktüblich 28-30)",
        "Krankheit: 6 Wochen Lohnfortzahlung Pflicht (kann nicht reduziert werden)",
        "Kündigungsfrist nach Probezeit: 4 Wochen zum 15. oder Monatsende (gesetzlich)",
        "Vertraulichkeit + Verschwiegenheit",
        "Wettbewerbsverbot: nur mit 50 % letzter Vergütung pro Jahr, sonst unwirksam!",
        "Nebenbeschäftigung: Genehmigungs-Pflicht NUR wenn Konflikt drohend",
        "ESOP-/VSOP-Klausel mit Verweis auf Programm-Bedingungen",
        "Datenschutz: Mitarbeiter-Daten + Geschäfts-Geheimnisse",
        "Schlussbestimmung: Schriftform, Salvatorische Klausel, Gerichtsstand"
      ],
      "externalLinks": [
        {
          "label": "BMAS Arbeitsrecht-Übersicht",
          "url": "https://www.bmas.de"
        },
        {
          "label": "Personio Vertrags-Templates",
          "url": "https://www.personio.de"
        }
      ],
      "warning": "Wettbewerbsverbot ohne Karenzentschädigung (50 % letzte Vergütung) ist UNWIRKSAM. Häufiger Fehler, Klausel hilft Firma null wenn unwirksam formuliert.",
      "description": "DE-Arbeitsrecht ist arbeitnehmer-freundlich. Standard-Templates + Anwalt-Review für Custom-Klauseln. Falsche Klauseln = unwirksam + Klage-Risiko."
    },
    "probezeit": {
      "checklist": [
        "Probezeit max 6 Monate (gesetzlich)",
        "Kündigungsfrist Probezeit: 2 Wochen (kalendertäglich)",
        "Nach Probezeit: gesetzliche Frist 4 Wochen zum 15./Monatsende",
        "Verlängerte Fristen je Beschäftigungsdauer (§622 BGB)",
        "Kündigungsschutz §1 KSchG ab 11 Mitarbeitern (Vollzeit-Äquivalent)",
        "Personenbedingt / Verhaltensbedingt / Betriebsbedingt, nur diese 3 Gründe akzeptiert",
        "Schwerbehinderten-Schutz, Schwangeren-Schutz, Eltern-Schutz, Betriebsräte-Schutz",
        "Aufhebungsvertrag als Alternative zu Kündigung, typisch 0,5-1 Monatsgehalt pro Beschäftigungsjahr Abfindung",
        "Probezeit-Trennung: dokumentiere Performance-Issues schriftlich (Feedback-Gespräche)"
      ],
      "warning": "Trennung nach Probezeit ist KOMPLEX. Pre-Probezeit klare Performance-Indikatoren setzen + monatliche 1:1s mit dokumentierten Feedback-Notes.",
      "description": "Probezeit max 6 Monate, danach voller Kündigungsschutz §1 KSchG (ab 11 MA). Wichtig: Kündigungsfristen + Abfindungs-Risiken kennen."
    },
    "onboarding": {
      "checklist": [
        "Day -7 (vor Start): Welcome-Email + Equipment + Zugriffe + Buddy-Zuweisung",
        "Day 1: Welcome + Founder-Coffee + Team-Intro + Tools-Setup",
        "Week 1: Kontext-Sessions (Mission, Markt, Konkurrenz, Roadmap)",
        "Week 2: Stakeholder-1:1s (alle Cross-funktionalen Partner)",
        "Day 30: 30-Tage-Review mit Manager, Erste Eindrücke + Hindernisse",
        "Day 60: 60-Tage-Review, erste Outputs + Direction-Setting",
        "Day 90: 90-Tage-Review, Probezeit-Bestätigung oder Trennung",
        "Buddy-System: Junior-MA bekommen Senior-Buddy (kein Manager) für Fragen",
        "Onboarding-Doku: Tool-Setup-Guide, Org-Chart, Process-Wiki",
        "Erste 90 Tage: kleine Projekte mit klaren Outcomes für Quick-Wins"
      ],
      "externalLinks": [
        {
          "label": "Personio Onboarding-Doku",
          "url": "https://www.personio.de/hr-lexikon/onboarding-prozess/"
        }
      ],
      "description": "Strukturiertes 90-Tage-Onboarding ist DER Hebel für Retention. Schlechte Onboardings = 30 % verlassen Firma in 90 Tagen."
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
        "Pricing-Modell wählen: Per-Seat (Slack, Zoom), Usage-Based (AWS, Twilio), Per-Workspace (Notion), Hybrid",
        "3-Tier-Standard: Starter (Self-Service, niedrigster Preis), Pro (mid-market), Enterprise (custom)",
        "Pricing-Anchor: höchster Tier definiert Wert-Wahrnehmung, bewusst hoch ansetzen",
        "Decoy-Tier (Pro): macht Enterprise wertvoller wirken (Behavioral Pricing)",
        "Annual-Discount: 15-23 % Rabatt für Jahres-Vorauszahlung, Cashflow-Boost",
        "Free-Trial vs Freemium: Trial 14-30 Tage besser für SMB-Conversion, Freemium für Bottom-Up-Adoption",
        "Geo-Pricing prüfen (DACH = Premium, EE/PL/CZ niedriger)",
        "Pricing-Test-Strategie: A/B-Test alle 6 Monate via Pricing-Page-Variants"
      ],
      "externalLinks": [
        {
          "label": "ProfitWell Pricing-Resources",
          "url": "https://www.profitwell.com"
        },
        {
          "label": "OpenView SaaS Benchmarks",
          "url": "https://openviewpartners.com"
        },
        {
          "label": "Stripe Pricing-Doku",
          "url": "https://stripe.com/atlas/guides/saas-pricing"
        }
      ],
      "extendedNotes": [
        "Sweet-Spot Pricing-Steigerung: jährlich 5-10 % auf Bestandskunden + 15-30 % auf Neukunden möglich. Grandfathering für Loyalty.",
        "Häufiger Fehler: Pricing zu niedrig im Launch → schwer nach oben zu korrigieren (Customer-Erwartungs-Setting).",
        "Enterprise-Tier ohne Listenpreis: 'Contact Sales' triggert Sales-Process, ermöglicht Custom-Deal je Konto-Größe."
      ]
    },
    "stripe-grundgeruest": {
      "checklist": [
        "Stripe-Account erstellen + Business-Verifizierung (HR-Auszug, USt-ID, Bankverbindung)",
        "Products in Stripe anlegen, pro Tier (Starter / Pro / Enterprise) ein Product",
        "Prices pro Product: Monatlich + Jährlich (Annual-Discount typisch 15-23 %)",
        "Trial-Period konfigurieren: 14 Tage Standard, optional Card-Required toggle",
        "Webhook-Endpoint im Backend einrichten (URL + Signing-Secret)",
        "Pflicht-Webhooks abonnieren: subscription.created, subscription.updated, subscription.deleted",
        "Pflicht-Webhooks: invoice.payment_succeeded, invoice.payment_failed, customer.deleted",
        "Customer-Portal aktivieren: Self-Service-Plan-Wechsel, Card-Update, Cancellation",
        "Pricing-Page-Integration: Stripe Checkout (Standard) oder Custom mit Stripe Elements",
        "Test-Mode: Test-Subscriptions durchspielen mit Test-Cards (4242 4242 4242 4242)",
        "Live-Mode: erst nach 100% Webhook-Handling + Test-Subscription-Cycle"
      ],
      "externalLinks": [
        {
          "label": "Stripe Billing",
          "url": "https://stripe.com/billing"
        },
        {
          "label": "Stripe Customer Portal",
          "url": "https://stripe.com/docs/customer-management"
        },
        {
          "label": "Stripe Webhooks-Doku",
          "url": "https://stripe.com/docs/webhooks"
        },
        {
          "label": "Chargebee (Stripe-Alternative)",
          "url": "https://www.chargebee.com"
        },
        {
          "label": "Paddle (Merchant-of-Record)",
          "url": "https://www.paddle.com"
        }
      ],
      "extendedNotes": [
        "**Stripe vs. Paddle**: Stripe = Payment-Processor (du verantwortest Tax + Compliance). Paddle = Merchant of Record (regelt globale Tax inkl. US-Sales-Tax, höhere Fee 5 % + 0,50 €).",
        "**Chargebee Sweet-Spot**: ab 100k MRR wenn Komplex-Dunning, Custom-Coupons, B2B-Quotes nötig. Bis dahin Stripe Billing pur ausreichend."
      ]
    },
    "stripe-rechnungserstellung": {
      "checklist": [
        "Stripe Tax aktivieren (Settings → Tax → Enable)",
        "Tax-Registrierungen pro Land hinterlegen (DE-USt-ID Pflicht)",
        "EU-OSS-Konfiguration: alle EU-Länder als 'OSS' markieren (eine USt-Meldung in DE)",
        "USA-Sales-Tax: pro State separat (nur wenn Nexus erreicht)",
        "UK-VAT: separate Registrierung ab UK-Sales > 0 £ (Post-Brexit)",
        "Invoice-Template anpassen: Logo + Firmen-Adresse + USt-ID + Pflicht-Felder §14 UStG",
        "Invoice-Nummer-Format: fortlaufend mit Präfix (z.B. 2026-0001)",
        "Reverse-Charge-Klausel für B2B-EU-Verkäufe automatisch (Stripe Tax handhabt das)",
        "Dunning-Email-Flow definieren: 1-3-7-Tage-Reminder bei Failed-Payment",
        "Smart Retries aktiviert (Stripe-Algorithmus retried optimal, höhere Recovery-Rate)",
        "Final-Dunning: nach 21 Tagen Subscription auto-cancel oder manuelles Review",
        "PDF-Rechnung-Archivierung GoBD-konform (10 Jahre), via Stripe-API zu Lexoffice/sevDesk",
        "Buchhaltung-Sync: Stripe → Lexoffice/sevDesk/DATEV (Plugins verfügbar)"
      ],
      "externalLinks": [
        {
          "label": "Stripe Tax",
          "url": "https://stripe.com/tax"
        },
        {
          "label": "Stripe Invoicing-Doku",
          "url": "https://stripe.com/docs/invoicing"
        },
        {
          "label": "Stripe Smart Retries (Dunning)",
          "url": "https://stripe.com/docs/billing/revenue-recovery/smart-retries"
        },
        {
          "label": "→ OSS-Anmeldung Playbook",
          "url": "/playbook/oss-anmeldung"
        }
      ],
      "warning": "OSS-Pflicht ab 10k €/Jahr EU-Cross-Border. Ohne Setup: lokale USt-Registrierung in jedem EU-Land Pflicht (extrem teuer). Stripe Tax automatisiert das.",
      "extendedNotes": [
        "**Stripe Tax-ROI**: 0,5 % auf Tax-relevant Transactions vs. Steuerberater-Stunden für manuelle USt-Berechnung pro EU-Land. Bei > 5k €/Mon EU-Sales lohnt es sich klar.",
        "**Dunning-Realität**: Smart Retries recovern typisch 60-70 % der Failed Payments. Ohne Dunning: 30-50 % Subscriber-Churn durch reine Card-Updates die nicht passieren.",
        "**Buchhaltung-Sync**: Lexoffice + sevDesk haben native Stripe-Integration (Plugins). DATEV via Drittanbieter wie BillBee oder Easybill als Bridge.",
        "**Rechnungs-Pflicht-Felder DE**: Aussteller + Empfänger + Datum + fortlaufende Nr + Leistungs-Beschreibung + Netto + USt-Satz + USt-Betrag + Brutto + USt-ID Aussteller. Stripe-Standard-Template erfüllt das, aber prüfen!"
      ]
    },
    "mrr-metrics": {
      "checklist": [
        "MRR-Aufschlüsselung: New MRR (Neukunden), Expansion MRR (Upgrades + Add-Ons), Churn MRR (Cancels), Contraction MRR (Downgrades)",
        "Net-Revenue-Retention (NRR): (Beginning MRR + Expansion - Churn - Contraction) / Beginning MRR. Ziel > 110 % bei Mid-Market, > 130 % bei Enterprise",
        "Gross-Revenue-Retention: ohne Expansion. Ziel > 90 %",
        "CAC (Customer Acquisition Cost): (Sales+Marketing-Costs) / Neukunden",
        "CAC-Payback-Period: CAC / (Monthly Customer Revenue × Gross Margin). Ziel < 12 Mon SMB, < 18 Mon Mid-Market, < 24 Mon Enterprise",
        "LTV: Monthly ARPU × Gross Margin / Monthly Churn-Rate",
        "LTV/CAC-Ratio: > 3x ist gesund, > 5x ist exzellent",
        "Cohort-Retention-Charts: Monatliche Sign-Up-Cohorts mit Retention-Decay über 12 Monate",
        "Logo-Churn vs. Revenue-Churn: bei Enterprise-Mix ist Logo-Churn höher (kleine Logos churnen, große bleiben)"
      ],
      "externalLinks": [
        {
          "label": "ChartMogul (SaaS-Metrics)",
          "url": "https://chartmogul.com"
        },
        {
          "label": "Baremetrics",
          "url": "https://baremetrics.com"
        },
        {
          "label": "ProfitWell (free under 100k ARR)",
          "url": "https://www.profitwell.com"
        }
      ],
      "extendedNotes": [
        "Industry-Benchmarks 2026: Top-Quartil B2B-SaaS hat NRR > 120 %, CAC-Payback < 18 Mon, Annual Churn < 10 %.",
        "Schlechte Metrics-Hierarchie: ARR ist 'Vanity'-KPI, NRR + Cohort-Retention sind 'Truth'-KPIs."
      ],
      "description": "SaaS lebt von MRR + Cohort-Retention. Pflicht-KPIs: MRR (New/Expansion/Churn), Net-Revenue-Retention (NRR), CAC-Payback, LTV/CAC-Ratio."
    },
    "customer-success": {
      "checklist": [
        "Onboarding-Flow: 30-60-90-Tage-Plan pro Kunde mit klaren Outcomes",
        "Activation-Metric definieren: was muss Kunde tun damit er 'aktiviert' ist? (Aha-Moment)",
        "Time-to-Value (TTV): wie schnell erreicht Kunde ersten Wert? Ziel < 7 Tage SMB, < 30 Tage Enterprise",
        "Health-Score-Modell: Engagement (Logins, Feature-Usage), Sentiment (NPS, Support-Tickets), Adoption (Key-Features), Commercial (Renewal-Datum)",
        "Health-Score-Trigger: rote Konten → CS-Manager-Outreach, gelbe → Auto-Email, grüne → Expansion-Push",
        "Quarterly Business Reviews (QBRs) für Mid-Market + Enterprise: ROI-Reports, Roadmap-Sneak-Peek, Expansion-Opportunities",
        "Renewal-Process: 90 Tage vor Renewal CS-Outreach, 60 Tage Pre-Renewal-Meeting, 30 Tage Contract-Reviews",
        "Churn-Process: Exit-Interviews bei Cancellation, Win-Back-Campaign 6 Monate später",
        "NPS-Survey alle 6 Monate (Promoters → Reference-Customer-Programm)",
        "CS-Hire-Schwelle: ab 50k MRR ersten CS-Manager, ab 500k MRR CS-Team"
      ],
      "externalLinks": [
        {
          "label": "Vitally (Customer-Success)",
          "url": "https://www.vitally.io"
        },
        {
          "label": "Gainsight",
          "url": "https://www.gainsight.com"
        },
        {
          "label": "ChurnZero",
          "url": "https://churnzero.com"
        }
      ],
      "extendedNotes": [
        "Customer-Success-Manager-Ratio: 1 CSM pro 50-100 SMB-Konten ODER 5-15 Mid-Market ODER 1-3 Enterprise.",
        "ROI-Berechnung: 1 CSM @ 70k €/Jahr senkt Churn von 8 % auf 5 % bei 1M ARR = 30k € geretteter ARR/Jahr, payback in 2 Jahren."
      ],
      "description": "B2B-SaaS lebt von Retention. Customer-Success ist NICHT Customer-Support, sondern proaktive Wertschöpfung. Onboarding + QBRs + Health-Score sind Pflicht."
    },
    "enterprise-sales": {
      "checklist": [
        "MEDDIC-Qualifikation für jeden Enterprise-Deal: Metrics (was misst Käufer?), Economic Buyer (wer hat Budget?), Decision Criteria (auf was wird entschieden?), Decision Process (Schritte + Zeitlinie?), Identify Pain (echtes Problem?), Champion (interner Treiber?)",
        "Sales-Stages: Lead → MQL → SQL → Discovery → Demo → Proposal → Negotiation → Closed-Won/Lost",
        "Discovery-Call: 30-45 min, fokus auf Pain + Use-Case, KEINE Demo",
        "Demo-Tailored: nicht 'Feature-Tour', sondern Kunde-spezifische Use-Cases zeigen",
        "POC/Trial-Phase: 2-4 Wochen mit klarem Success-Criteria",
        "Proposal-Template: Executive Summary + Use-Cases + ROI-Berechnung + Pricing + Implementation-Plan",
        "Procurement-Process kennen: Verträge, Security-Reviews, Legal-Approval, Finance-Approval, kann 4-12 Wochen dauern",
        "Master Service Agreement (MSA) + Order Form (OF) als 2-Doc-Strategie: MSA einmalig, OF pro Renewal",
        "Security-Documentation parat: SOC2, ISO 27001, DSGVO-Compliance, Penetration-Tests",
        "Pricing-Verhandlung: max 15-23 % Discount, dafür Multi-Year-Commitment oder Logo-Right"
      ],
      "externalLinks": [
        {
          "label": "Pipedrive CRM",
          "url": "https://www.pipedrive.com"
        },
        {
          "label": "HubSpot CRM",
          "url": "https://www.hubspot.com"
        },
        {
          "label": "Apollo.io (Sales-Engagement)",
          "url": "https://www.apollo.io"
        },
        {
          "label": "Outreach.io",
          "url": "https://www.outreach.io"
        }
      ],
      "extendedNotes": [
        "Enterprise-Sales-Cycle 2026 DACH: typisch 60-180 Tage für 50k+ ACV. Plane Sales-Pipeline 3x länger als gewünscht.",
        "AE (Account Executive) hire: ab 1M ARR. Ratio: 1 AE pro 30-50 Outbound-Leads/Mon.",
        "SDR (Sales Development Rep) für Outbound: ab 500k ARR. 1 SDR generiert ~10-20 SQLs/Monat in DACH."
      ],
      "description": "Enterprise-Deals (50k+ ACV) brauchen Sales-Methodik. MEDDIC-Framework (Metrics, Economic Buyer, Decision Criteria, Decision Process, Identify Pain, Champion) + Procurement-Verständnis."
    },
    "expansion-revenue": {
      "checklist": [
        "Upsell-Triggers: Usage-Limits erreicht (Seats, API-Calls, Storage), Feature-Anfrage, Wachstum",
        "Cross-Sell-Module: Add-On-Produkte (Analytics-Premium, AI-Features, White-Label)",
        "Annual Pricing-Increase 5-10 % auf Bestandskunden (mit 60-Tage-Vorab-Notice)",
        "Grandfathering-Strategie: Loyalty-Tier mit altem Preis bei Renewal, reduziert Churn-Risiko",
        "Multi-Year-Commits: 3-Jahres-Verträge mit 10-23 % Discount → längere Retention + Cash-Vorauszahlung",
        "Logo-Right-Trade: Logo-Veröffentlichung gegen 10 % Discount bei Mid-Market+",
        "Volume-Discounts ab bestimmten Seat-/Volumen-Schwellen",
        "Expansion-Dashboard: pro Konto Trend in MRR, Usage, Health-Score"
      ],
      "description": "Top-Quartil-SaaS bekommt 30-50 % vom MRR-Wachstum aus Bestandskunden. Expansion ist günstiger als Acquisition."
    },
    "retention-churn": {
      "checklist": [
        "Churn-Reasons-Tracking: Cost, Lack-of-Value, Switched-Vendor, Project-Ended, Bad-Fit",
        "Save-Plays: bei rotem Health-Score automatische CS-Outreach (Anruf, nicht Email)",
        "Pause-Option als Save: Statt Cancel anbieten 'Account Pause' für 3-6 Monate (oft 50 % der Pause-User reaktivieren)",
        "Win-Back-Campaign: 6 Monate nach Cancel mit neuen Features + Discount",
        "Renewal-Risk-Score: 90 Tage vor Renewal Sentiment + Usage prüfen",
        "Executive-Sponsor-Programm für Top-20-Konten: Quartals-Calls mit Founder/CEO",
        "NPS-Promoter zu Reference-Customers konvertieren",
        "Churn-Cohort-Analyse: welche Customers churned am meisten? (Persona, Onboarding-Quality, Use-Case)"
      ],
      "description": "Churn ist Death-by-1000-Cuts. Proaktive Churn-Prevention via Health-Score + Save-Plays + Renewal-Prozess."
    }
  },
  "patente-schutzrechte": {
    "schutzrecht-wahl": {
      "checklist": [
        "Was schützen? (Name → Marke, Tech → Patent/Gebrauchsmuster, Optik → Design)",
        "Budget: Patent DE 5.000-15.000 € total, EP-Patent 15.000-30.000 €, Gebrauchsmuster 500-2.000 €, Design 70-500 €",
        "Zeit-Druck: Patent dauert 12-36 Monate, Gebrauchsmuster 3-6 Wochen",
        "Kombi-Strategie: parallel Marke + Design + ggf. Gebrauchsmuster ist Standard für Tech-Startups"
      ],
      "externalLinks": [
        {
          "label": "DPMA-Übersicht Schutzrechte",
          "url": "https://www.dpma.de"
        },
        {
          "label": "→ Marke-Anmelden Playbook",
          "url": "/playbook/marke-anmelden"
        }
      ],
      "extendedNotes": [
        "**Patent**: technische Erfindung (Maschine, Verfahren, chemische Verbindung). Voraussetzung: Neuheit + Erfindungshöhe + gewerbliche Anwendbarkeit. Schutzdauer 20 Jahre. Aufwand hoch.",
        "**Gebrauchsmuster**: 'kleines Patent' für technische Erfindungen. Niedrigere Erfindungshöhe, schnellere Eintragung (3-6 Wochen), max 10 Jahre Schutzdauer. Sweet-Spot für Tech-Startups.",
        "**Design (Geschmacksmuster)**: schützt Erscheinungsbild eines Produkts (Form, Konturen, Farben, Materialien). Schutzdauer 25 Jahre (alle 5 Jahre verlängern). Günstig.",
        "**Topographieschutz**: für Halbleiter-Mikrochip-Layouts. Sehr selten genutzt.",
        "**Sortenschutz**: für Pflanzenzüchtungen.",
        "**Sweet-Spot D2C-Brand**: Marke (Name+Logo) + Design (Verpackung, Produkt-Form) + ggf. Patent (innovative Tech). Software wird selten in DE patentiert (Patentierungs-Grenzen §1 PatG)."
      ]
    },
    "patent-recherche": {
      "checklist": [
        "Keywords definieren (Funktion, Eigenschaft, Zweck der Erfindung)",
        "DEPATISnet (DPMA) für DE-Patente + Gebrauchsmuster",
        "Espacenet (EPA) für EP + Worldwide-Patents",
        "Google Patents für KI-unterstützte Suche",
        "Klassifikationen prüfen: IPC (Internationale Patentklassifikation) eingrenzen",
        "Familien-Patente: ein Patent kann in mehreren Ländern angemeldet sein, alle prüfen",
        "Ähnliche Lösungen aus Wissenschafts-Publikationen prüfen (Google Scholar)",
        "Wenn Stand-der-Technik gefunden: Anpassung der Erfindung oder Anmeldung verwerfen",
        "Pro-Tipp: Recherche durch Patent-Anwalt = höhere Erfolgsquote (kennen Klassifikationen + Sprache der Patentprüfer)"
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
        }
      ],
      "warning": "Patent-Anmeldung ohne Recherche = 50-70 % Ablehnungsrate. Investierte 6.000 € weg + 2 Jahre Zeit verloren."
    },
    "patent-anmeldung": {
      "checklist": [
        "Erfindungs-Beschreibung schriftlich (Patentanwalt-Pflicht für komplexe Fälle)",
        "Patentansprüche formulieren (was genau wird beansprucht)",
        "Zeichnungen + Beschreibungen einreichen",
        "DE-Anmeldung: 60 € + Prüfungsantrag 350 € (binnen 7 Jahren)",
        "Internationale Phase optional: PCT-Anmeldung binnen 12 Monaten (Priorität sichern)",
        "EP-Validierung: in welchen Ländern Patent gelten soll (jeweils Übersetzung + nationale Gebühren)",
        "Bearbeitungszeit DE: 18-36 Monate · EP: 24-48 Monate",
        "Nach Erteilung: Jahresgebühren steigend (3.-20. Jahr, von 90 € auf 1.940 €/Jahr beim DPMA)"
      ],
      "externalLinks": [
        {
          "label": "DPMA Patent-Anmeldung",
          "url": "https://www.dpma.de/patente/anmeldung/index.html"
        },
        {
          "label": "EPA (Europäisches Patentamt)",
          "url": "https://www.epo.org"
        },
        {
          "label": "WIPO PCT",
          "url": "https://www.wipo.int/pct/"
        }
      ],
      "extendedNotes": [
        "Strategie 'Priorität sichern': zuerst DE-Patent (60 € + Anwalt) → binnen 12 Monaten EP/PCT-Folge-Anmeldung mit Priorität → Bedenkzeit für internationalen Ausbau ohne Konkurrenz-Risiko.",
        "Software-Patent in DE/EU: nur erlaubt wenn 'technischer Effekt' (z.B. Daten-Komprimierung, Bildverarbeitung). Reine Geschäftsmethoden + Software 'as such' nicht patentierbar.",
        "USA-Patent (USPTO): separate Strategie nötig. Software-Patente leichter, aber teurer (10.000-30.000 $).",
        "PCT-Vorteil: 30 Monate Zeit-Puffer bevor du in Einzelländer-Phase eintrittst, Markt-Validierung möglich."
      ]
    },
    "gebrauchsmuster": {
      "checklist": [
        "Voraussetzung: technische Erfindung mit gewerblicher Anwendbarkeit",
        "Niedrigere Erfindungshöhe als Patent (entscheidend bei kleinen Verbesserungen)",
        "Anmeldung beim DPMA: Beschreibung + Schutzansprüche + Zeichnungen + 40 €",
        "Eintragungs-Zeit: 3-6 Wochen (vs. Patent 18-36 Monate)",
        "Schutzdauer max 10 Jahre (3-/6-/8-/10-Jahre-Verlängerungs-Gebühren)",
        "Nicht für Verfahren oder biologische Erfindungen (nur Patent)",
        "'Abzweigung': aus laufender Patent-Anmeldung kann Gebrauchsmuster abgezweigt werden, beste Strategie",
        "Nicht international möglich: Gebrauchsmuster nur in DE. EU-/Welt-Schutz via Patent."
      ],
      "externalLinks": [
        {
          "label": "DPMA Gebrauchsmuster",
          "url": "https://www.dpma.de/gebrauchsmuster/index.html"
        }
      ],
      "extendedNotes": [
        "Startup-Strategie: Gebrauchsmuster ALS ERSTES anmelden (3-6 Wo Schutz), dann parallel DE-Patent + EP/PCT für tieferen Schutz. Gebrauchsmuster wirkt als 'Lückenfüller' während Patent-Verfahren läuft.",
        "Häufiger Anfänger-Fehler: nur Patent angemeldet, im Markt aktive Konkurrenz nutzt Verfahrens-Lücken. Gebrauchsmuster gibt schnellen Schutz."
      ],
      "description": "Gebrauchsmuster ist 'kleines Patent', schneller, billiger, niedrigere Erfindungshöhe, max 10 Jahre. Sweet-Spot für DACH-Tech-Startups."
    },
    "design-anmeldung": {
      "checklist": [
        "Design-Bilder vorbereiten: 1-7 Ansichten (Vorder-, Seiten-, Rück-, Drauf-, Untersicht, Detail, perspektivisch)",
        "Bildformat: PNG/JPG, neutralem Hintergrund, technische Zeichnung möglich",
        "DPMA-Anmeldung: 70 € (1 Design), Sammelantrag bis 100 Designs für 80-110 €",
        "EU-Design (EUIPO): 350 € für 1 Design, Sammelantrag 175 €/zusätzliches",
        "Schutzdauer: 5 Jahre, alle 5 Jahre verlängerbar bis max 25 Jahre",
        "Hinterlegung beim DPMA = vorläufiger Schutz vor Plagiaten",
        "Veröffentlichung 1-3 Wochen nach Anmeldung (eintragungs-bestätigt)",
        "Hague-Anmeldung (WIPO) für international (1 Anmeldung, mehrere Länder)"
      ],
      "externalLinks": [
        {
          "label": "DPMA Design",
          "url": "https://www.dpma.de/designs/index.html"
        },
        {
          "label": "EUIPO RCD (EU-Design)",
          "url": "https://euipo.europa.eu/ohimportal/de/registered-community-design"
        },
        {
          "label": "WIPO Hague-Anmeldung (international)",
          "url": "https://www.wipo.int/hague/en/"
        }
      ],
      "extendedNotes": [
        "Beauty/Fashion/Kitchen-Brands sollten Design-Schutz für Verpackung + Produkt-Form anmelden, schützt vor Lookalike-Konkurrenten.",
        "Pro-Tipp: 'Hinterlegung ohne Veröffentlichung' (geheime Hinterlegung) für 30 Monate möglich, schützt während Markt-Validierung."
      ],
      "description": "Schützt Erscheinungsbild eines Produkts: Form, Konturen, Farben, Oberflächen. Sweet-Spot für D2C-Brands (Verpackung, Produkt-Optik)."
    },
    "anwalt-vs-diy": {
      "checklist": [
        "WIPANO-Förderung prüfen (BMWK, 50 % Zuschuss bis 16.500 € für Patent-Anwaltskosten)",
        "Anwalt-Vergleich: 3 Erstberatungs-Termine (typisch kostenlos)",
        "Erfahrung in deinem Tech-Bereich (Software vs. Mechanik vs. Chemie)",
        "Erfolgsquote pro Anwalt erfragen (gute liegen bei 70-85 % Eintragung)"
      ],
      "externalLinks": [
        {
          "label": "Patentanwaltskammer (Anwalts-Verzeichnis)",
          "url": "https://www.patentanwalt.de"
        }
      ],
      "extendedNotes": [
        "DIY-tauglich: Gebrauchsmuster (einfache Form), Design (visuell), kleine Patent-Anmeldungen mit eigener Recherche.",
        "Anwalt-Pflicht: komplexe Patente, EP-/PCT-Anmeldung, Patent-Streit, internationale Strategien.",
        "Patent-Anwalt-Kosten: 3.000-10.000 € pro DE-Patent, 8.000-20.000 € pro EP-Patent (inkl. Beschreibung + Ansprüche + Eintragungs-Begleitung).",
        "Förderung WIPANO: BMWK-Programm fördert Patent-Anwalt-Kosten 50 % bis 16.500 € (Voraussetzung: KMU). Game-Changer für Tech-Startups."
      ],
      "description": "DIY möglich für Gebrauchsmuster + Design. Patent ist DIY-fähig aber riskant (technische Sprache). Anwalt für komplexe Patente Pflicht."
    },
    "verteidigung-durchsetzung": {
      "checklist": [
        "Watch-Setup: regelmäßige Monitoring-Recherche nach ähnlichen Patenten + Produkten",
        "Verletzungs-Indikatoren: Konkurrenz-Produkt am Markt mit ähnlichen technischen Merkmalen",
        "Erste Maßnahme: Cease-and-Desist (C&D) durch Patent-Anwalt, kostengünstig, oft erfolgreich",
        "Lizenz-Verhandlung als Alternative zu Klage: Gegenseite zahlt 2-5 % Royalty + Anerkennung",
        "Klage als Letztes Mittel: 50-500k € Kosten, 1-3 Jahre Dauer, 50-70 % Erfolgsquote",
        "Zoll-Beschlagnahme bei Import-Plagiaten via Zollanwalt (DPMA-Eintragung Pflicht)",
        "Patent-Pool: Beitritt zu Konsortien gegen Plagiate (Branchen-Initiativen)"
      ],
      "externalLinks": [
        {
          "label": "Wettbewerbszentrale",
          "url": "https://www.wettbewerbszentrale.de"
        }
      ],
      "warning": "Patent ohne Durchsetzung ist wertlos. Setze von Tag 1 Watch-Service auf, sonst Plagiate etablieren sich + Klage wird teurer.",
      "description": "IP ist nur wertvoll wenn durchgesetzt. Verletzungs-Klagen + Cease-and-Desist sind Tools. Patent-Pool + Lizenz-Verhandlungen alternative Strategien."
    }
  },
  "ma-sell-side": {
    "exit-readiness": {
      "checklist": [
        "Finanzen: Jahresabschlüsse der letzten drei Jahre, bereinigtes Ergebnis (EBITDA) mit Begründung jeder Bereinigung, Monatszahlen, Kunden- und Kohortendaten. Kleine GmbHs sind nicht prüfungspflichtig, ein freiwilliger Review durch einen Wirtschaftsprüfer erhöht aber das Vertrauen",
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
      "warning": "Schwächen, die der Käufer in der Due Diligence findet, nutzt er für Preisabschläge oder strengere Garantien. Plane für die Vorbereitung mehrere Monate ein.",
      "extendedNotes": [
        "Holding-Frage zuerst: Wenn du über eine Holding-GmbH verkaufen willst (95 % des Gewinns steuerfrei nach § 8b KStG), muss die Struktur lange vor dem Verkauf stehen. Bringst du Anteile per Anteilstausch (§ 21 UmwStG) in eine Holding ein und verkauft die Holding innerhalb von sieben Jahren, wird der Einbringungsgewinn rückwirkend besteuert, für jedes volle Jahr seit der Einbringung um ein Siebtel weniger (§ 22 Abs. 2 UmwStG).",
        "Bist du Einzelunternehmer oder Mitunternehmer und verkaufst deinen Betrieb: Ab 55 Jahren oder bei dauernder Berufsunfähigkeit gibt es einmal im Leben einen Freibetrag von 45.000 € (abgeschmolzen ab 136.000 € Gewinn, § 16 Abs. 4 EStG) und auf Antrag den ermäßigten Steuersatz von 56 % des Durchschnittssatzes, mindestens 14 % (§ 34 Abs. 3 EStG)."
      ]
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
          "label": "Crunchbase (Transaktionen)",
          "url": "https://www.crunchbase.com"
        },
        {
          "label": "Dealroom",
          "url": "https://dealroom.co"
        }
      ],
      "extendedNotes": [
        "Multiples schwanken stark nach Branche, Größe, Wachstum, Marge und Marktlage. Verlass dich nicht auf Faustwerte aus Artikeln, sondern auf vergleichbare Transaktionen, die dein Berater oder Datenbanken liefern.",
        "Kleine Firmen mit Inhaberabhängigkeit werden meist auf Basis des bereinigten Ergebnisses bewertet. Je austauschbarer der Inhaber, desto höher das Multiple.",
        "DCF eignet sich für Firmen mit planbarem Cashflow, für Startups ohne Gewinn eher Umsatz-Multiples.",
        "Leg drei Werte fest: deinen Mindestpreis (darunter kein Deal), deinen Zielpreis und den Startpreis für die Verhandlung.",
        "Ein Bewertungsgutachten eines Wirtschaftsprüfers (z. B. nach IDW S 1) ist für Verhandlungen selten nötig, für Gesellschafterstreit, Erbschaft oder Finanzamt manchmal schon."
      ]
    },
    "berater-team": {
      "checklist": [
        "M&A-Berater: 3-5 Boutiquen oder Banken in ersten Gesprächen (Unverbindlich)",
        "Berater-Auswahl: Branchen-Erfahrung > Größe der Firma",
        "Mandatsvereinbarung: Laufzeit, Exklusivität, Retainer, Erfolgshonorar mit Staffel, Mindesthonorar, Kostenerstattung, Nachlaufklausel (Honorar auch bei Deals kurz nach Mandatsende)",
        "Anwalt mit M&A-Erfahrung in ähnlichen Deal-Größen, kein Generalist",
        "Wirtschaftsprüfer für Vendor-DD: testiert + bekannt im Käufer-Pool (Big-4 erkannter, aber teuer)",
        "Tax-Berater: M&A-Spezialist für Transaction-Tax-Strukturierung (Asset-Deal vs. Share-Deal)",
        "Internal Team: CEO + CFO als Hauptansprechpartner, ggf. zusätzliche Consultants für Datenraum-Pflege"
      ],
      "externalLinks": [
        {
          "label": "BVK Bundesverband Beteiligungskapital",
          "url": "https://www.bvkap.de"
        },
        {
          "label": "DUB, M&A-Berater finden",
          "url": "https://www.dub.de"
        },
        {
          "label": "Tool: StB-Match",
          "url": "/cockpit/stb-match"
        }
      ],
      "extendedNotes": [
        "Honorarmodelle: monatlicher Retainer plus Erfolgshonorar oder reines Erfolgshonorar. Lass dir die Staffel und ein Mindesthonorar schriftlich geben und rechne sie an zwei Kaufpreisen durch.",
        "Die Lehman-Formel (5-4-3-2-1 % auf Tranchen) ist ein altes Referenzmodell. Heute ist fast alles Verhandlungssache.",
        "Prüfliste für einen Berater: abgeschlossene Deals in deiner Größe und Branche mit Referenzkontakt, wer im Team deinen Deal tatsächlich macht, Zugang zu Käufern statt nur Datenbanken, Umgang mit Interessenkonflikten."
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
        "NDA: Laufzeit, Abwerbeverbot für Mitarbeitende und Kunden, Rückgabe bzw. Löschung der Unterlagen bei Abbruch, Gerichtsstand",
        "IM (Information Memorandum, 30-50 Seiten): Company-Overview, Markt, Financials, Strategy, Investment-Highlights",
        "Erstes Round: 3-6 Wochen Zeitfenster für Initial-Indications-of-Interest (IOI)"
      ],
      "externalLinks": [
        {
          "label": "Mergermarket",
          "url": "https://www.mergermarket.com"
        },
        {
          "label": "Dealroom",
          "url": "https://dealroom.co"
        },
        {
          "label": "nexxt-change (für kleinere Firmen)",
          "url": "https://www.nexxt-change.org"
        },
        {
          "label": "DUB Unternehmensbörse",
          "url": "https://www.dub.de"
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
          "label": "Drooms",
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
      "description": "Käufer prüft Finanzen, Legal, Tech, HR, Commercial. Datenraum vorbereitet von Tag 1 = schnellerer Prozess + besseres Pricing.",
      "extendedNotes": [
        "Datenraum-Preise nennen die großen Anbieter meist nur auf Anfrage. Für kleine Deals reichen oft günstigere Tools mit Rechteverwaltung und Zugriffsprotokoll. Wichtig: Wasserzeichen, Download-Sperre, Protokoll, wer was angesehen hat.",
        "Lege Dokumente erst in den Datenraum, wenn sie vollständig und lesbar sind. Ein Q&A-Prozess mit festen Fristen spart dir Wochen.",
        "Personenbezogene Daten (Mitarbeitende, Kunden) nur so weit offenlegen, wie es für die Prüfung nötig ist, notfalls geschwärzt."
      ]
    },
    "term-sheet-loi": {
      "checklist": [
        "Pricing: Cash-at-Closing + Earn-Out + Stock (bei Strategic-Buyer Aktien)",
        "Earn-Out-Strukturen: Performance-basiert (ARR, EBITDA, Customer-Retention) über 1-3 Jahre",
        "Asset-Deal vs. Share-Deal: Steuerlich + rechtlich unterschiedlich (Founder-Sicht meist Share-Deal besser)",
        "Working-Capital-Adjustment: Pricing wird angepasst basierend auf Net-Working-Capital zum Closing",
        "Reps & Warranties: Founder-Garantien für Korrektheit aller Aussagen + Datenraum-Inhalte",
        "Haftung: Höchstbetrag (Cap), Freibetrag, Verjährung der Garantien und Steuerfreistellung verhandeln",
        "W&I-Versicherung: deckt Garantieverletzungen, Prämie und Selbstbehalt im Angebot des Versicherers vergleichen",
        "Lock-Up: Founder bleiben 1-3 Jahre nach Closing (oft via Earn-Out gekoppelt)",
        "Wettbewerbsverbot für dich als Verkäufer: Dauer, Gebiet und Gegenstand eng fassen, zu weite Verbote können unwirksam sein",
        "Exclusivity: 30-90 Tage No-Shop-Period während Final-Verhandlung"
      ],
      "extendedNotes": [
        "Earn-out: Ein Teil des Preises hängt an Kennzahlen nach dem Verkauf. Das Risiko liegt bei dir, denn der Käufer steuert dann die Firma. Definiere Kennzahl, Bilanzierungsregeln, Informationsrechte und was bei Integration oder Weiterverkauf passiert.",
        "Rückbeteiligung (Roll-over): Bei Finanzinvestoren bleibst du oft mit einem Teil beteiligt. Kläre Bewertung, Mitspracherechte und Ausstiegsregeln."
      ],
      "description": "Nach DD: Käufer macht Binding-Offer via LOI/Term-Sheet. Definiert Pricing, Struktur (Asset/Share), Closing-Bedingungen, Earn-Out, Reps & Warranties."
    },
    "spa-closing": {
      "checklist": [
        "SPA-Drafting (Käufer-Anwalt) + Mark-Up (Verkäufer-Anwalt) iterativ",
        "Conditions Precedent (CP): Cartel-Clearance, Customer-Consents bei Change-of-Control, Audit-Confirmation",
        "Fusionskontrolle: In Deutschland anmeldepflichtig, wenn alle Beteiligten weltweit mehr als 500 Mio. € Umsatz haben und im Inland einer mehr als 50 Mio. € und ein anderer mehr als 17,5 Mio. € (§ 35 Abs. 1 GWB) oder der Kaufpreis über 400 Mio. € liegt und das Zielunternehmen erheblich im Inland tätig ist (§ 35 Abs. 1a GWB). Die EU-Fusionskontrolle hat eigene, höhere Umsatzschwellen",
        "Customer-Change-of-Control-Klauseln: Top-Customers müssen evtl. zustimmen vor Closing",
        "Mitarbeitende: Gibt es einen Wirtschaftsausschuss (Unternehmen mit mehr als 100 ständig Beschäftigten), ist er über eine Übernahme mit Kontrollerwerb zu unterrichten (§ 106 Abs. 3 Nr. 9a BetrVG). Beim Asset Deal gilt zusätzlich die Unterrichtung nach § 613a BGB",
        "Notartermin: Bei GmbH-Anteilen sind Kaufvertrag und Abtretung notariell zu beurkunden (§ 15 GmbHG). Kaufpreiszahlung und Übertragung Zug um Zug",
        "Treuhandkonto (Escrow) oder Einbehalt für Garantieansprüche: Höhe und Laufzeit verhandeln",
        "Closing-Memorandum: alle CP-Erfüllungen dokumentiert",
        "Day-1-Communication: Mitarbeiter, Customers, Suppliers informiert",
        "Founder-Onboarding ins Käufer-Unternehmen (typisch 90-Tage-Integrations-Plan)"
      ],
      "warning": "Closing-Risiken: Conditions Precedent nicht erfüllt (Customer verweigert Consent), Cartel-Block, Käufer-Financing fällt durch, Marktveränderung führt zu MAC-Klausel-Auslösung.",
      "description": "Sale-and-Purchase-Agreement (SPA) ist final-Vertrag. 100+ Seiten Detail-Verhandlung über 4-12 Wochen. Closing nach Bedingungen erfüllt + Cartel-Clearance.",
      "externalLinks": [
        {
          "label": "§ 35 GWB",
          "url": "https://www.gesetze-im-internet.de/gwb/__35.html"
        },
        {
          "label": "§ 106 BetrVG",
          "url": "https://www.gesetze-im-internet.de/betrvg/__106.html"
        },
        {
          "label": "§ 15 GmbHG",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        }
      ],
      "extendedNotes": [
        "Notarkosten richten sich nach dem GNotKG und dem Geschäftswert. Lass dir vorab eine Kostenschätzung geben und kläre im Vertrag, wer sie trägt."
      ]
    },
    "post-closing": {
      "checklist": [
        "Earn-Out-Tracking: monatliche KPI-Reviews mit Käufer (objektiv messbar)",
        "Integration-Plan: 100-Tage-Plan mit Käufer-Operations-Team",
        "Customer-Retention sicherstellen: Founder bleibt Ansprechpartner für Top-Konten",
        "Mitarbeiter-Retention: Bonus-Programme + Founder-Sponsorship für Key-Hires",
        "Steuer: Der Kaufpreis wird in dem Jahr versteuert, in dem du die Anteile überträgst. Eine Holding hilft nur, wenn sie schon vor dem Verkauf Eigentümerin war (siehe Exit-Readiness)",
        "Vermögensplanung: bei großem Exit-Erlös Family-Office / Asset-Manager engagieren",
        "Lock-Up-Phase: typisch 1-3 Jahre, danach Optionen für nächstes Vorhaben",
        "Reputation-Pflege: positive Public-Communication mit Käufer abgestimmt"
      ],
      "extendedNotes": [
        "Steuer beim Verkauf von GmbH-Anteilen: Privat hältst du sie, sind 60 % des Gewinns mit deinem persönlichen Steuersatz zu versteuern (Teileinkünfteverfahren). Verkauft eine Holding-GmbH, bleiben 95 % steuerfrei, 5 % gelten als nicht abziehbare Betriebsausgaben (§ 8b Abs. 2 und 3 KStG). Der Unterschied ist groß, setzt aber eine rechtzeitige Holding-Struktur voraus.",
        "Earn-out-Streit vermeiden: Monatlich die vereinbarten Kennzahlen dokumentieren und Abweichungen sofort schriftlich ansprechen."
      ],
      "description": "Nach Closing folgen Integration + Earn-Out-Periode + ggf. Founder-Transition. Cardinal Sin: nach Closing 'abzuschalten', Earn-Out hängt davon ab."
    }
  },
  "crowdfunding-token": {
    "modell-wahl": {
      "checklist": [
        "Kapitalbedarf und Zeitpunkt festlegen: Wie viel brauchst du, bis wann, wofür genau (Produktion, Team, Marketing)?",
        "Was willst du abgeben? Equity-Crowdfunding kostet Anteile oder eine Gewinnbeteiligung, Reward-Crowdfunding kostet Ware, ein Token kostet Regulierungsaufwand",
        "Wer soll zahlen? Anleger, die Rendite wollen (Equity), Kunden, die vorbestellen (Reward), oder Krypto-Käufer (Token)",
        "Rechtsform prüfen: Ein öffentliches Token-Angebot nach MiCA darf nur eine juristische Person machen (Art. 4 Abs. 1 lit. a MiCA), also z. B. GmbH oder UG",
        "Gebühren der Plattform vergleichen (Stand 12/2026): Companisto 15 % der eingesammelten Summe, Startnext 5–14 % plus Zahlungskosten, Kickstarter 5 % plus Zahlungsgebühren",
        "Aufwand ehrlich schätzen: Jede Variante braucht vorher eine Community, die mitzieht. Ohne eigene Reichweite tragen Plattformen allein keine Kampagne"
      ],
      "externalLinks": [
        {
          "label": "BaFin: Crowdfunding verstehen (Risiken, Informationsblätter)",
          "url": "https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/geldanlage/crowdfunding/crowdfunding_node.html"
        },
        {
          "label": "Companisto (Equity, Pool-Modell)",
          "url": "/anbieter/companisto"
        },
        {
          "label": "Startnext (Reward, DACH)",
          "url": "/anbieter/startnext"
        },
        {
          "label": "Kickstarter (Reward, international)",
          "url": "/anbieter/kickstarter"
        },
        {
          "label": "BaFin: MiCAR-Überblick",
          "url": "https://www.bafin.de/DE/Aufsicht/MiCAR/MiCAR_node.html"
        }
      ],
      "extendedNotes": [
        "**Equity-Crowdfunding (Crowdinvesting):** Viele Anleger beteiligen sich mit kleinen Beträgen. In Deutschland läuft das entweder über Plattformen mit EU-Zulassung als Schwarmfinanzierungsdienstleister (ECSP-VO, bis 5 Mio € je Projektträger in 12 Monaten) oder über Vermögensanlagen wie Nachrangdarlehen nach dem Vermögensanlagengesetz (Befreiung bis 6 Mio € in 12 Monaten, § 2a VermAnlG). Details im Guide „Crowdfunding-Track: Equity“.",
        "**Reward-Crowdfunding:** Unterstützer zahlen vorab und bekommen ein Produkt oder eine Gegenleistung. Keine Anteile, kein Finanzaufsichtsrecht, aber Verbraucherrecht und Umsatzsteuer gelten. Details im Guide „Crowdfunding-Track: Reward“.",
        "**Token-Launch:** Für Token, die weder Stablecoin (E-Geld-Token, EMT) noch vermögenswertereferenzierter Token (ART) sind, verlangt MiCA ein Kryptowerte-Whitepaper, das spätestens 20 Arbeitstage vor Veröffentlichung an die BaFin geht. Eine Genehmigung gibt es nicht. Verkörpert der Token Gewinn- oder Anteilsrechte, ist er meist ein Finanzinstrument und fällt aus MiCA heraus ins Wertpapierrecht (Art. 2 Abs. 4 MiCA). Details im Guide „Crowdfunding-Track: Token-Launch“.",
        "**Faustregel:** Hast du ein greifbares Produkt und Käufer, die darauf warten, ist Reward oft der kürzeste Weg. Hast du ein Unternehmen mit Wachstumsplan und eine Marke, hinter der Fans stehen, passt Equity. Ein Token lohnt nur, wenn er im Produkt eine echte Funktion hat, nicht als Finanzierungstrick."
      ]
    },
    "equity-cf-setup": {
      "checklist": [
        "Weg wählen: ECSP-Plattform (Wertpapiere oder Darlehen, Anlagebasisinformationsblatt, bis 5 Mio € in 12 Monaten) oder Vermögensanlage über eine Plattform mit § 34f-GewO-Erlaubnis (Vermögensanlagen-Informationsblatt, bis 6 Mio € in 12 Monaten nach § 2a VermAnlG)",
        "Voraussetzung: Kapitalgesellschaft (GmbH/UG oder AG), saubere Buchhaltung, aktuelle Gesellschafterliste, Jahresabschlüsse",
        "Erstgespräch mit 2–3 Plattformen führen: Bewertung, Instrument, Pooling, Gebühren, Zeitplan, Pflichten nach der Runde schriftlich geben lassen",
        "Instrument verstehen: Wandeldarlehen, Nachrangdarlehen, Genussrechte oder echte Anteile über eine Poolgesellschaft. Jedes Instrument hat andere Folgen für spätere VC-Runden",
        "Informationsblatt erstellen: das Anlagebasisinformationsblatt erstellt der Projektträger, also du (Art. 23 Abs. 2 ECSP-VO), höchstens sechs DIN-A4-Seiten",
        "Anlegergrenzen kennen: Bei Vermögensanlagen nach § 2a VermAnlG darf ein Privatanleger 1.000 € investieren, mit Selbstauskunft bis 10.000 € bzw. bis zum Zweifachen seines Monatsnettos, höchstens 25.000 €",
        "Kampagnenmaterial: Video, Pitch-Deck, Finanzplan, Team, Risiken. Alles, was du zeigst, muss zum Informationsblatt passen",
        "Mindest- und Maximalsumme festlegen: Wird die Mindestsumme verfehlt, gehen die Zusagen in der Regel zurück",
        "Zeit einplanen: Vorbereitung mit der Plattform mehrere Wochen, Kampagne meist 4–8 Wochen"
      ],
      "externalLinks": [
        {
          "label": "Companisto: FAQ für Startups und Investoren",
          "url": "https://www.companisto.com/de/faq"
        },
        {
          "label": "§ 2a VermAnlG (Befreiung für Schwarmfinanzierungen)",
          "url": "https://www.gesetze-im-internet.de/vermanlg/__2a.html"
        },
        {
          "label": "ECSP-VO (EU) 2020/1503 im Volltext",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32020R1503"
        },
        {
          "label": "BaFin: Betrieb einer Schwarmfinanzierungsplattform",
          "url": "https://www.bafin.de/DE/unternehmen-maerkte/erlaubnis-registrierung/fintech/schwarmfinanzierung/schwarmfinanzierung_node.html"
        }
      ],
      "extendedNotes": [
        "**Gebühren (Stand 12/2026):** Companisto nennt eine erfolgsabhängige Provision von 15 % der eingesammelten Investitionssumme, die das Startup zahlt, plus eine Carry-Fee von 15 % auf Gewinne der Anleger (companisto.com/de/faq). Andere Plattformen nennen ihre Konditionen meist erst im Gespräch. Lass dir alles schriftlich geben.",
        "**Companisto arbeitet nicht unter ECSP:** Laut eigener FAQ operiert Companisto „bewusst nicht unter dem European Crowdfunding Service Provider (ECSP) Regime“. Privatanleger investieren ab 250 € über eine Poolgesellschaft, Anleger erhalten ein Vermögensanlagen-Informationsblatt (VIB).",
        "**Seedmatch:** seedmatch.de leitet seit 2025 auf onecrowd.de weiter. Vor Gesprächen den aktuellen Status der Plattform prüfen (Handelsregister, Insolvenzbekanntmachungen).",
        "**ECSP-Plattformen** stehen im Register der ESMA. Invesdor gibt zum Beispiel an, nach der EU-ECSP-Verordnung lizenziert zu sein.",
        "**Selbst machen oder abgeben:** Die Kampagne macht die Plattform mit dir. Das Informationsblatt und die Verträge prüft besser ein Anwalt mit Kapitalmarktrecht, die Kosten dafür nennt dir die Kanzlei nach Umfang. Hol mindestens zwei Angebote ein."
      ]
    },
    "reward-cf-kickstarter": {
      "checklist": [
        "Plattform wählen: Startnext (deutschsprachig, DACH), Kickstarter (international, Alles-oder-nichts), Indiegogo (international)",
        "Gebühren durchrechnen (Stand 12/2026): Startnext 5 % (Basis), 11 % (Pro) oder 14 % (Premium) Erfolgsprovision plus Transaktionskosten und MwSt; Kickstarter 5 % plus Zahlungsgebühren (laut Kickstarter-Hilfe für Deutschland 3 % + 0,30 € je Unterstützung)",
        "Herstellkosten je Stück mit Verpackung, Versand und Zoll kalkulieren, bevor du einen Preis festlegst",
        "Fundingziel = Summe, mit der du wirklich liefern kannst. Ein zu niedriges Ziel ohne Puffer ist der häufigste Grund für spätere Lieferprobleme",
        "Vorlauf 6–12 Wochen: Landingpage mit E-Mail-Liste, Prototyp-Video, erste Unterstützer persönlich ansprechen",
        "Belohnungsstufen klar beschreiben: Was, in welcher Variante, voraussichtlicher Liefermonat, Versandkosten je Land",
        "Kampagne 30–45 Tage, in der ersten Woche regelmäßig Updates",
        "Nach der Kampagne: Umfrage für Adressen und Varianten, Produktion, Versand, Updates bis zur Lieferung"
      ],
      "externalLinks": [
        {
          "label": "Startnext: Gebührenübersicht",
          "url": "https://www.startnext.com/hilfe/gebuehren.html"
        },
        {
          "label": "Kickstarter: Gebühren Deutschland",
          "url": "https://www.kickstarter.com/help/fees?country=DE"
        },
        {
          "label": "Startnext im Anbietervergleich",
          "url": "/anbieter/startnext"
        },
        {
          "label": "Kickstarter im Anbietervergleich",
          "url": "/anbieter/kickstarter"
        },
        {
          "label": "Indiegogo im Anbietervergleich",
          "url": "/anbieter/indiegogo"
        }
      ],
      "extendedNotes": [
        "**Startnext-Transaktionskosten:** Startnext gibt die Kosten von Stripe und PayPal pauschal weiter, PayPal zum Beispiel mit 3,5 % + 45 Cent netto je Transaktion. Gebühren fallen nur bei Projekterfolg und Auszahlung an (startnext.com/hilfe/gebuehren.html, Stand 12/2026).",
        "**Umsatzsteuer:** Bekommt der Unterstützer eine Gegenleistung, ist sein Geld eine Anzahlung. Die Umsatzsteuer entsteht bei Anzahlungen schon mit Vereinnahmung (§ 13 Abs. 1 Nr. 1 Buchst. a Satz 4 UStG). Plane die Steuer in deine Kalkulation ein, wenn du nicht Kleinunternehmer bist.",
        "**Verbraucherrecht:** Unterstützer sind meist Verbraucher. Liefertermin, Eigenschaften und Rückgaberegeln sollten so beschrieben sein, wie du sie halten kannst. Vor dem Start AGB und Widerrufsbelehrung prüfen lassen, z. B. über die IT-Recht Kanzlei oder eRecht24."
      ]
    },
    "token-launch": {
      "checklist": [
        "Token einordnen: E-Geld-Token (EMT), vermögenswertereferenzierter Token (ART) oder „anderer Kryptowert“ (z. B. Utility-Token). Für Gründer kommt fast immer nur die dritte Gruppe infrage",
        "Prüfen, ob der Token ein Finanzinstrument ist (Anteils- oder Gewinnrechte). Dann gilt nicht MiCA, sondern Wertpapierrecht (Art. 2 Abs. 4 MiCA)",
        "Anbieter muss eine juristische Person sein (Art. 4 Abs. 1 lit. a MiCA)",
        "Ausnahmen prüfen: weniger als 150 Personen je Mitgliedstaat, höchstens 1 Mio € in 12 Monaten oder nur qualifizierte Anleger → kein Whitepaper nötig (Art. 4 Abs. 2 MiCA)",
        "Kryptowerte-Whitepaper nach Art. 6 MiCA erstellen (ESMA-Excel-Vorlage nutzbar)",
        "Whitepaper spätestens 20 Arbeitstage vor Veröffentlichung an whitepaper@bafin.de senden (Art. 8 MiCA). Die BaFin genehmigt es nicht",
        "Marketing nur im Einklang mit dem Whitepaper und klar als Werbung erkennbar (Art. 7 MiCA)",
        "Kleinanleger, die direkt bei dir kaufen, haben 14 Kalendertage Widerrufsrecht (Art. 13 MiCA)",
        "Smart Contract von einer unabhängigen Firma prüfen lassen, Bericht veröffentlichen",
        "Wallet- und Verwahrfragen klären: Verwahrung für Kunden ist eine erlaubnispflichtige Kryptowerte-Dienstleistung"
      ],
      "externalLinks": [
        {
          "label": "MiCA (EU) 2023/1114 im Volltext",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114"
        },
        {
          "label": "BaFin: MiCAR, Whitepaper-Übermittlung",
          "url": "https://www.bafin.de/DE/Aufsicht/MiCAR/MiCAR_node.html"
        },
        {
          "label": "→ Detail-Guide Token-Launch",
          "url": "/playbook/crowdfunding-token-launch"
        }
      ],
      "warning": "Sanktionen nach Art. 111 MiCA für Verstöße gegen die Whitepaper-Regeln (Art. 4–14): Die Mitgliedstaaten müssen Geldbußen von mindestens bis zu 5 Mio € oder 3 % des Jahresumsatzes gegen juristische Personen und mindestens bis zu 700.000 € gegen natürliche Personen ermöglichen. Plane die Compliance vor dem ersten Marketing-Post ein.",
      "extendedNotes": [
        "**Zeitplan:** MiCA gilt seit 30.12.2024, die Regeln für ART und EMT (Titel III und IV) schon seit 30.06.2024 (Art. 149 MiCA).",
        "**Haftung:** Für unvollständige oder irreführende Angaben im Whitepaper haftet der Anbieter gegenüber den Käufern (Art. 15 MiCA).",
        "**Kosten:** Eine amtliche Genehmigungsgebühr wie bei einer Lizenz gibt es für die Whitepaper-Übermittlung nicht. Die Kosten entstehen bei Anwalt, Smart-Contract-Prüfung und KYC-Dienstleistern. Hol für jede Leistung mehrere Angebote ein.",
        "**Steuer:** Token-Verkäufe sind beim Unternehmen Betriebseinnahmen. Für die eigene Krypto-Steuer hilft der Rechner unter /tools/crypto-steuer."
      ],
      "description": "Seit 30.12.2024 gilt MiCA voll. Für „andere Kryptowerte“ (z. B. Utility-Token) brauchst du keine Lizenz, aber ein Whitepaper, das spätestens 20 Arbeitstage vor Veröffentlichung an die BaFin geht. Die BaFin prüft es nicht vorab. Anbieten darf nur eine juristische Person."
    },
    "compliance-fundraising": {
      "checklist": [
        "Wertpapiere (Aktien, Anleihen) öffentlich anbieten: bis 8 Mio € Wertpapier-Informationsblatt (WIB), darüber Prospektpflicht (BaFin)",
        "Vermögensanlagen (z. B. Nachrangdarlehen) über eine Plattform: Befreiung bis 6 Mio € in 12 Monaten nach § 2a VermAnlG, Vermögensanlagen-Informationsblatt (VIB), das die BaFin vorab prüft",
        "ECSP-Plattform: bis 5 Mio € je Projektträger in 12 Monaten, Anlagebasisinformationsblatt höchstens 6 Seiten, wird nicht behördlich genehmigt",
        "Nicht kundige Anleger auf ECSP-Plattformen: Kenntnistest, Verlustsimulation, bei Anlagen über 1.000 € bzw. 5 % des Reinvermögens Risikowarnung, 4 Kalendertage Bedenkzeit (Art. 21, 22 ECSP-VO)",
        "Reward-Crowdfunding: kein Kapitalmarktrecht, aber Verbraucherrecht, Impressum, AGB und Umsatzsteuer",
        "Token: MiCA-Whitepaper oder, bei Finanzinstrumenten, Wertpapierrecht",
        "Werbung: Risiken nicht kleinreden, keine Renditeversprechen, Hinweis auf das Informationsblatt",
        "Geldwäsche: Plattformen identifizieren Anleger nach dem Geldwäschegesetz. Bei eigenen Token-Verkäufen brauchst du einen KYC-Prozess"
      ],
      "externalLinks": [
        {
          "label": "BaFin: Crowdfunding (WIB bis 8 Mio €, VIB)",
          "url": "https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/geldanlage/crowdfunding/crowdfunding_node.html"
        },
        {
          "label": "§ 2a VermAnlG",
          "url": "https://www.gesetze-im-internet.de/vermanlg/__2a.html"
        },
        {
          "label": "ECSP-VO (EU) 2020/1503",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32020R1503"
        },
        {
          "label": "MiCA (EU) 2023/1114",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114"
        }
      ],
      "description": "Welche Regeln gelten, hängt am Instrument: Wertpapiere (WIB bis 8 Mio €), Vermögensanlagen über Plattformen (§ 2a VermAnlG bis 6 Mio €), ECSP-Plattformen (bis 5 Mio €), Reward ohne Kapitalmarktrecht, Token nach MiCA. Kläre das Instrument, bevor du Marketing machst."
    },
    "post-funding-mgmt": {
      "checklist": [
        "Reporting-Pflichten aus dem Beteiligungsvertrag in einen Kalender eintragen (Quartals- oder Jahresberichte, Termine)",
        "Investoren-Update: Umsatz, Kosten, Meilensteine, Probleme, nächste Schritte. 1–2 Seiten reichen",
        "Jahresabschluss fristgerecht offenlegen (GmbH/UG im Unternehmensregister)",
        "Reward: Lieferstand regelmäßig posten, Verzögerungen sofort mit Grund und neuem Termin melden",
        "Token: nach befristetem Angebot innerhalb von 20 Arbeitstagen das Ergebnis auf der Website veröffentlichen (Art. 10 MiCA); Whitepaper bei wesentlichen Änderungen aktualisieren (Art. 12 MiCA)",
        "Folgerunde: Vorkaufs- und Zustimmungsrechte der Crowd im Vertrag nachlesen, bevor du mit VCs sprichst",
        "Community-Kanal (Newsletter, Discord, Telegram) mit klaren Regeln: keine Kursprognosen, keine Renditeversprechen"
      ],
      "warning": "Wer nach der Kampagne nichts mehr hören lässt, verliert Vertrauen und riskiert bei Equity Streit über Informationsrechte. Schlechte Nachrichten früh und mit Plan kommunizieren.",
      "description": "Nach der Finanzierung hast du hunderte Geldgeber. Halte die vertraglichen Berichtspflichten ein, liefere bei Reward-Kampagnen pünktlich oder erkläre Verzögerungen, und veröffentliche bei Token-Angeboten das Ergebnis fristgerecht."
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
        "Solo-Freelancer: du verkaufst deine Stunden, wenig Fixkosten, Einnahmen hängen an deiner Auslastung",
        "Agentur: Team aus Angestellten oder Freelancern, mehr Umsatz möglich, dafür Projektsteuerung, Personalkosten und Haftung",
        "Produktisierte Dienstleistung: festes Paket zum festen Preis (z. B. „SEO-Audit in 10 Tagen“), gut planbar, braucht klare Abgrenzung",
        "Entscheide, ob du ein Unternehmen zum Verkaufen aufbaust oder ein profitables kleines Team behalten willst. Das ändert Rechtsform und Personalplanung",
        "Stundensatz durchrechnen, bevor du Preise nennst"
      ],
      "externalLinks": [
        {
          "label": "→ Stundensatz-Rechner",
          "url": "/tools/stundensatz-rechner"
        },
        {
          "label": "→ Freiberufler anmelden",
          "url": "/playbook/freiberufler-anmelden"
        },
        {
          "label": "→ B2B-SaaS-Spezifika (wenn aus Service Software werden soll)",
          "url": "/playbook/b2b-saas-spezifika"
        }
      ]
    },
    "rechtsform": {
      "checklist": [
        "Einzelunternehmen oder Freiberufler: schnell, günstig, volle persönliche Haftung",
        "Freier Beruf nur bei Katalogberufen oder ähnlichen Tätigkeiten (§ 18 EStG), z. B. beratende Betriebswirte, Ingenieure. Reine Werbe- oder Marketingdienstleistung ist meist Gewerbe",
        "Mischtätigkeit in einer Personengesellschaft (GbR): gewerbliche Einnahmen können die ganze Gesellschaft gewerblich machen (Abfärbung, § 15 Abs. 3 Nr. 1 EStG)",
        "UG oder GmbH bei Haftungsrisiken (Kampagnenbudgets von Kunden, Software für Kunden, Personal)",
        "Berufs- oder Vermögensschadenhaftpflicht abschließen, unabhängig von der Rechtsform",
        "Künstlersozialabgabe: Wer regelmäßig Designer, Texter, Fotografen oder andere Kreative beauftragt, zahlt 4,9 % (2026) auf deren Honorare an die Künstlersozialkasse"
      ],
      "externalLinks": [
        {
          "label": "→ Rechtsform-Wizard",
          "url": "/tools/rechtsform-wizard"
        },
        {
          "label": "→ Gewerbe-Check",
          "url": "/tools/gewerbe-check"
        },
        {
          "label": "→ Einzelunternehmen gründen",
          "url": "/playbook/einzelunternehmen-gruendung"
        },
        {
          "label": "→ UG gründen",
          "url": "/playbook/ug-gruendung"
        },
        {
          "label": "→ GmbH gründen",
          "url": "/playbook/gmbh-gruendung"
        },
        {
          "label": "Künstlersozialabgabe-Verordnung 2026 (4,9 %)",
          "url": "https://www.gesetze-im-internet.de/ksabg2026v/__1.html"
        },
        {
          "label": "exali (Haftpflicht für Dienstleister) im Anbietervergleich",
          "url": "/anbieter/exali"
        },
        {
          "label": "Hiscox im Anbietervergleich",
          "url": "/anbieter/hiscox"
        }
      ]
    },
    "service-vertraege": {
      "checklist": [
        "Vertragstyp bewusst wählen: Dienstvertrag (§ 611 BGB) schuldet die Tätigkeit, Werkvertrag (§ 631 BGB) den Erfolg",
        "Werkvertrag: Abnahme regeln (§ 640 BGB), sonst wird die Vergütung nicht fällig",
        "Kunde kann einen Werkvertrag jederzeit kündigen; du behältst die Vergütung abzüglich ersparter Aufwendungen, vermutet werden 5 % für den nicht erbrachten Teil (§ 648 BGB). Eigene Regel im Vertrag festlegen",
        "Leistungsbeschreibung mit Liste, was nicht enthalten ist",
        "Änderungswünsche: Verfahren und Preis für Zusatzleistungen vorab festlegen",
        "Nutzungsrechte: welche Rechte, ab wann (meist erst nach vollständiger Zahlung), Quelldateien ja oder nein",
        "Mitwirkungspflichten des Kunden (Zugänge, Freigaben, Fristen)",
        "Zahlungsplan: Anzahlung, Abschläge nach Meilensteinen, Zahlungsziel",
        "Haftungsbegrenzung, soweit gesetzlich möglich",
        "Auftragsverarbeitungsvertrag (AVV), wenn du personenbezogene Daten des Kunden verarbeitest (z. B. Newsletter, CRM, Werbekonten)",
        "Geheimhaltung, ggf. separate NDA vor dem Angebot"
      ],
      "externalLinks": [
        {
          "label": "§ 631 BGB (Werkvertrag)",
          "url": "https://www.gesetze-im-internet.de/bgb/__631.html"
        },
        {
          "label": "§ 648 BGB (Kündigung durch den Besteller)",
          "url": "https://www.gesetze-im-internet.de/bgb/__648.html"
        },
        {
          "label": "IT-Recht Kanzlei im Anbietervergleich",
          "url": "/anbieter/it-recht-kanzlei"
        },
        {
          "label": "eRecht24 im Anbietervergleich",
          "url": "/anbieter/erecht24"
        }
      ],
      "warning": "Beim Werkvertrag trägst du das Erfolgsrisiko und brauchst eine Abnahme, damit die Vergütung fällig wird. Beschreib den Erfolg so konkret, dass beide Seiten wissen, wann er erreicht ist."
    },
    "pricing-modelle": {
      "checklist": [
        "Stundensatz aus Zielgewinn, Fixkosten, Steuern, Sozialversicherung und realistischen bezahlten Stunden",
        "Festpreis nur mit klarer Leistungsbeschreibung und Puffer für Abstimmungen",
        "Monatliche Pauschale (Retainer): festen Leistungsumfang und Regel für nicht genutzte Stunden festlegen",
        "Erfolgsbeteiligung nur mit sauber messbarer Kennzahl und Zugang zu den Daten",
        "Preise gegenüber Verbrauchern immer inklusive Umsatzsteuer angeben"
      ],
      "externalLinks": [
        {
          "label": "→ Stundensatz-Rechner",
          "url": "/tools/stundensatz-rechner"
        }
      ],
      "extendedNotes": [
        "**Stunden:** einfach, transparent, aber der Kunde zahlt für Aufwand statt Ergebnis.",
        "**Festpreis:** du verdienst mehr, wenn du effizient bist, und verlierst bei unklarem Umfang.",
        "**Retainer:** planbare Einnahmen, dafür musst du den Wert jeden Monat zeigen.",
        "**Erfolgsbeteiligung:** nur, wenn du die Kennzahl selbst beeinflussen und prüfen kannst.",
        "**Kombination:** Einrichtungspauschale plus monatliche Pauschale ist bei Agenturen verbreitet."
      ],
      "description": "Wähle das Preismodell nach Planbarkeit und Risiko: Stunden sind einfach, Festpreise belohnen Effizienz, Retainer bringen planbare Einnahmen. Rechne den Stundensatz immer zuerst."
    },
    "pm-stack": {
      "checklist": [
        "Projektmanagement: Asana, ClickUp, Notion, Linear (Software-Teams), Trello",
        "Zeiterfassung (Stand 12/2026): Toggl Track Starter 9 $/Nutzer/Monat, Clockify ab 5,49 $/Nutzer/Monat bei Jahreszahlung, Harvest",
        "Agentur-Software mit Projekten, Zeiten und Rechnungen in einem: awork, MOCO, Productive",
        "Kommunikation: Slack oder Microsoft Teams, Kundenkanäle getrennt",
        "Dateien: gemeinsame Ablage mit klaren Rechten, keine Kundendaten in privaten Konten",
        "AVV mit jedem Tool, das Kundendaten verarbeitet"
      ],
      "externalLinks": [
        {
          "label": "Asana im Anbietervergleich",
          "url": "/anbieter/asana"
        },
        {
          "label": "ClickUp im Anbietervergleich",
          "url": "/anbieter/clickup"
        },
        {
          "label": "Notion im Anbietervergleich",
          "url": "/anbieter/notion"
        },
        {
          "label": "Linear im Anbietervergleich",
          "url": "/anbieter/linear"
        },
        {
          "label": "Toggl Track: Preise",
          "url": "https://toggl.com/track/pricing/"
        },
        {
          "label": "Clockify: Preise",
          "url": "https://clockify.me/pricing"
        },
        {
          "label": "awork: Preise",
          "url": "https://www.awork.com/de/preise"
        },
        {
          "label": "Slack im Anbietervergleich",
          "url": "/anbieter/slack"
        }
      ],
      "description": "Ab mehreren parallelen Projekten brauchst du ein Projekttool, Zeiterfassung und getrennte Kundenkommunikation. Agentur-Software wie awork oder MOCO bündelt Projekte, Zeiten und Rechnungen."
    },
    "subunternehmer": {
      "checklist": [
        "Freelancer mit eigenem Auftritt, mehreren Auftraggebern, eigener Ausstattung und freier Zeiteinteilung beauftragen",
        "Keine Eingliederung: keine festen Arbeitszeiten, keine Weisungen wie bei Angestellten, kein eigener Platz im Organigramm",
        "Vertrag mit konkretem Auftrag (Ergebnis oder abgegrenzte Leistung) statt „Unterstützung im Team“",
        "Im Zweifel Statusfeststellung bei der Clearingstelle der Deutschen Rentenversicherung Bund beantragen (§ 7a SGB IV, Antrag V0027). Seit 2022 auch als Prognose vor Beginn, wenn der Vertrag schriftlich vorliegt",
        "Künstlersozialabgabe auf Honorare an Kreative (4,9 % in 2026) einplanen",
        "Nutzungsrechte und Geheimhaltung im Freelancer-Vertrag an deine Kundenverträge anpassen"
      ],
      "externalLinks": [
        {
          "label": "→ Scheinselbstständigkeit prüfen",
          "url": "/tools/scheinselbststaendigkeit"
        },
        {
          "label": "→ Freelancer beauftragen",
          "url": "/playbook/hiring-freelancer"
        },
        {
          "label": "DRV: Clearingstelle und Statusfeststellung",
          "url": "https://www.deutsche-rentenversicherung.de/DRV/DE/Rente/Arbeitnehmer-und-Selbststaendige/03_Selbststaendige/clearingstelle-drv-bund.html"
        },
        {
          "label": "§ 7a SGB IV (Feststellung des Erwerbsstatus)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__7a.html"
        }
      ],
      "warning": "Stellt die Rentenversicherung eine Beschäftigung fest, zahlst du Sozialversicherungsbeiträge nach. Ansprüche verjähren in vier Jahren, bei vorsätzlich vorenthaltenen Beiträgen in 30 Jahren (§ 25 SGB IV).",
      "extendedNotes": [
        "**Statusfeststellung:** Antrag V0027 „Antrag auf Feststellung des Erwerbsstatus“ bei der DRV Bund, mit Beschreibung des Auftragsverhältnisses. Beide Seiten können ihn stellen. Läuft schon eine Betriebsprüfung zum selben Verhältnis, lehnt die Clearingstelle ab.",
        "**Typische Warnzeichen:** ein einziger Auftraggeber über lange Zeit, feste Arbeitszeiten, Firmen-E-Mail-Adresse und -Rechner, Teilnahme an internen Teamterminen wie ein Angestellter, Bezahlung nach Stunden ohne eigenes Unternehmerrisiko.",
        "**Selbst machen oder abgeben:** Den Vertrag kannst du mit einer Vorlage beginnen. Bei Freelancern, die lange und fast nur für dich arbeiten, lohnt eine Prüfung durch einen Anwalt für Arbeits- oder Sozialversicherungsrecht."
      ],
      "description": "Freelancer sind der schnellste Weg zu mehr Kapazität, aber falsch eingesetzt werden sie zu Scheinangestellten. Gestalte Verträge und Zusammenarbeit wie mit einem eigenständigen Unternehmen und lass Zweifelsfälle von der DRV feststellen."
    },
    "acquisition": {
      "checklist": [
        "Nische schärfen: Branche plus Problem („Shopify-Shops mit hohen Retourenquoten“) statt „Online-Marketing“",
        "Empfehlungen aktiv erfragen, Empfehlungsprämie schriftlich regeln",
        "Fallstudien mit Zahlen nur mit Freigabe des Kunden",
        "LinkedIn: Profil auf die Nische ausrichten, regelmäßig Beiträge aus echten Projekten",
        "Kaltakquise per E-Mail an Unternehmen: nach § 7 Abs. 2 Nr. 2 UWG ohne Einwilligung grundsätzlich unzulässig. Rechtliche Lage vor dem ersten Massenversand prüfen lassen",
        "Kaltakquise per Telefon an Unternehmen nur bei mutmaßlicher Einwilligung (§ 7 Abs. 2 Nr. 1 UWG)",
        "Inbound: Inhalte, die Fragen deiner Zielkunden beantworten (Blog, Newsletter, Vorträge)"
      ],
      "externalLinks": [
        {
          "label": "§ 7 UWG (unzumutbare Belästigungen)",
          "url": "https://www.gesetze-im-internet.de/uwg_2004/__7.html"
        },
        {
          "label": "LinkedIn Sales Navigator im Anbietervergleich",
          "url": "/anbieter/linkedin-sales-navigator"
        }
      ],
      "warning": "Werbe-E-Mails ohne vorherige ausdrückliche Einwilligung sind auch im B2B grundsätzlich unzulässig (§ 7 Abs. 2 Nr. 2 UWG). Abmahnungen von Wettbewerbern oder Empfängern sind die Folge. US-Outbound-Taktiken lassen sich nicht 1:1 übernehmen.",
      "description": "Neue Kunden kommen über Empfehlungen, sichtbare Fachbeiträge und gezielte Ansprache. Kalte Werbe-E-Mails sind in Deutschland auch an Firmen grundsätzlich unzulässig, Anrufe nur mit mutmaßlicher Einwilligung."
    },
    "skalierung-hiring": {
      "checklist": [
        "Wiederkehrende Leistungen in feste Pakete mit Ablauf und Vorlagen gießen",
        "Erste Einstellung dort, wo dich Arbeit am meisten bremst (oft Projektsteuerung oder Umsetzung)",
        "Vor der ersten Einstellung: Lohnabrechnung, Betriebsnummer, Berufsgenossenschaft klären",
        "Prozesse dokumentieren, bevor neue Leute kommen",
        "Marke für Agenturname oder Produkt prüfen und anmelden"
      ],
      "externalLinks": [
        {
          "label": "→ Erste Mitarbeiter einstellen",
          "url": "/playbook/hiring-erste-10"
        },
        {
          "label": "→ Festanstellung",
          "url": "/playbook/hiring-festanstellung"
        },
        {
          "label": "→ Minijob und Werkstudent",
          "url": "/playbook/hiring-minijob-werkstudent"
        },
        {
          "label": "→ Marke anmelden",
          "url": "/playbook/marke-anmelden"
        }
      ],
      "description": "Wachstum heißt erst standardisieren, dann einstellen. Wer Pakete und Abläufe vorher festlegt, kann Arbeit abgeben, ohne dass die Qualität leidet."
    },
    "crm-sales-stack": {
      "checklist": [
        "CRM: HubSpot (kostenloser Einstieg), Pipedrive (ab 14 €/Nutzer/Monat bei Jahreszahlung, Stand 12/2026), Close, Attio, folk, CentralStationCRM (deutscher Anbieter)",
        "Pipeline-Stufen einfach halten: Anfrage, Gespräch, Angebot, Verhandlung, gewonnen/verloren",
        "Angebote und digitale Unterschrift: PandaDoc, DocuSign, Yousign, Skribble",
        "Terminbuchung: Calendly (Standard 10 $/Nutzer/Monat, Stand 12/2026), Cal.com, Zeeg",
        "Rechnungen: Lexware Office (S 7,90 €, M 12,90 € netto/Monat, Stand 12/2026, Aktionspreise in den ersten Monaten), sevDesk, easybill",
        "E-Rechnung: Seit 2025 musst du E-Rechnungen von Firmenkunden empfangen können. Papier- oder PDF-Rechnungen an Unternehmen sind nur noch übergangsweise erlaubt: bis Ende 2026 für alle, bis Ende 2027 bei Vorjahresumsatz bis 800.000 € (§ 27 Abs. 38 UStG)",
        "Wiederkehrende Abrechnung für Retainer: Stripe Billing oder Lastschrift über GoCardless",
        "Outbound-Tools (Apollo, Lemlist, Instantly, Smartlead) nur im Rahmen von § 7 UWG und DSGVO einsetzen"
      ],
      "externalLinks": [
        {
          "label": "HubSpot CRM im Anbietervergleich",
          "url": "/anbieter/hubspot-crm"
        },
        {
          "label": "Pipedrive im Anbietervergleich",
          "url": "/anbieter/pipedrive"
        },
        {
          "label": "Close im Anbietervergleich",
          "url": "/anbieter/close-crm"
        },
        {
          "label": "Attio im Anbietervergleich",
          "url": "/anbieter/attio"
        },
        {
          "label": "CentralStationCRM im Anbietervergleich",
          "url": "/anbieter/centralstationcrm"
        },
        {
          "label": "PandaDoc im Anbietervergleich",
          "url": "/anbieter/pandadoc"
        },
        {
          "label": "Yousign im Anbietervergleich",
          "url": "/anbieter/yousign"
        },
        {
          "label": "Calendly im Anbietervergleich",
          "url": "/anbieter/calendly"
        },
        {
          "label": "Lexware Office im Anbietervergleich",
          "url": "/anbieter/lexoffice"
        },
        {
          "label": "sevDesk im Anbietervergleich",
          "url": "/anbieter/sevdesk"
        },
        {
          "label": "easybill im Anbietervergleich",
          "url": "/anbieter/easybill"
        },
        {
          "label": "Stripe im Anbietervergleich",
          "url": "/anbieter/stripe"
        },
        {
          "label": "GoCardless im Anbietervergleich",
          "url": "/anbieter/gocardless"
        },
        {
          "label": "→ Buchhaltungssoftware vergleichen",
          "url": "/tools/vergleich-buchhaltung"
        }
      ],
      "extendedNotes": [
        "**Klein anfangen:** Ein CRM mit fünf Stufen und eine Wiedervorlage für jedes offene Angebot reichen für die ersten Kunden.",
        "**Datenschutz:** Kontaktdaten aus Datenbanken (Apollo, Lusha) sind personenbezogene Daten. Du brauchst eine Rechtsgrundlage und musst Betroffene informieren.",
        "**Selbst machen oder abgeben:** Die Einrichtung eines CRMs schaffst du an einem Tag. Automationen zwischen CRM, Angebot und Rechnung kann ein Freelancer bauen; vereinbare, dass die Konten auf dich laufen."
      ],
      "description": "Ein einfaches CRM, digitale Angebote mit Unterschrift und ein Rechnungsprogramm mit E-Rechnung reichen für den Anfang. Outbound-Tools nur im Rahmen von UWG und DSGVO."
    },
    "pitfalls": {
      "warning": "Agenturen geraten meist über Liquidität, unklaren Leistungsumfang und Abhängigkeit von wenigen Kunden in Schwierigkeiten.",
      "extendedNotes": [
        "**Fehler 1:** Kein schriftlich definierter Leistungsumfang → endlose Änderungsrunden ohne Bezahlung.",
        "**Fehler 2:** Werkvertrag ohne Abnahmeregel → Vergütung wird nicht fällig.",
        "**Fehler 3:** Ein Kunde macht einen großen Teil des Umsatzes → Kündigung bedroht die Firma.",
        "**Fehler 4:** Freelancer wie Angestellte eingesetzt → Nachzahlung von Sozialversicherungsbeiträgen (vier Jahre, bei Vorsatz 30 Jahre).",
        "**Fehler 5:** Künstlersozialabgabe auf Honorare an Kreative vergessen.",
        "**Fehler 6:** Kalte Werbe-E-Mails an Firmen → Abmahnung nach § 7 UWG.",
        "**Fehler 7:** Keine Zeiterfassung → du weißt nicht, welche Projekte Geld verlieren.",
        "**Fehler 8:** Lange Zahlungsziele bei großen Kunden ohne Anzahlung → Liquiditätsengpass."
      ],
      "description": "Die häufigsten Agentur-Probleme: unklarer Leistungsumfang, fehlende Abnahme, Abhängigkeit von einem Kunden, Scheinselbstständigkeit, vergessene Künstlersozialabgabe und unzulässige Kaltakquise."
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
        "1:1-Coaching: individuelle Beratung, Einnahmen hängen an deinen Stunden",
        "Gruppenprogramm: mehrere Kunden gleichzeitig, mehr Einnahmen je Stunde, aber Curriculum und Aufzeichnungen machen schnell Fernunterricht daraus",
        "Selbstlern-Kurs: Videos zum Abruf, skaliert ohne deine Zeit, fällt mit Fragemöglichkeit fast immer unter das FernUSG",
        "Membership: laufender Beitrag für Community und Inhalte, Kündigungsbutton und Abo-Regeln beachten",
        "Für jedes Modell die FernUSG-Frage stellen, bevor du Preise und Funnel baust (Schritt „FernUSG-Falle“)",
        "Stundensatz realistisch rechnen: nur ein Teil deiner Arbeitszeit ist bezahlte Kundenzeit (Akquise, Verwaltung, Vorbereitung)"
      ],
      "externalLinks": [
        {
          "label": "→ Stundensatz-Rechner",
          "url": "/tools/stundensatz-rechner"
        },
        {
          "label": "→ Track 1:1-Coaching",
          "url": "/playbook/coach-1-on-1"
        },
        {
          "label": "→ Track Gruppenprogramm",
          "url": "/playbook/coach-group-mastermind"
        },
        {
          "label": "→ Track Online-Kurs",
          "url": "/playbook/coach-online-course"
        },
        {
          "label": "→ Track Membership",
          "url": "/playbook/coach-membership"
        }
      ]
    },
    "rechtsform-freiberuf": {
      "checklist": [
        "Unterrichtende Tätigkeit ist freiberuflich (§ 18 Abs. 1 Nr. 1 EStG). Live-Unterricht, Seminare und individuelles Coaching mit Lehrcharakter können darunter fallen",
        "Verkauf standardisierter Produkte (fertige Videokurse, Vorlagen, Memberships ohne eigenen Unterricht) ordnet das Finanzamt oft als Gewerbe ein",
        "Mischtätigkeit: Gewerbliche Einnahmen können freiberufliche Einnahmen einer Personengesellschaft infizieren (Abfärbung). Getrennte Buchführung oder getrennte Einheiten mit dem Steuerberater besprechen",
        "Einordnung nicht raten: im Fragebogen zur steuerlichen Erfassung die Tätigkeit genau beschreiben, bei Zweifel verbindliche Auskunft beim Finanzamt beantragen (gebührenpflichtig, Gebühr nach Gegenstandswert)",
        "Kleinunternehmerregelung: steuerfrei, wenn der Umsatz im Vorjahr 25.000 € nicht überschritten hat und im laufenden Jahr 100.000 € nicht überschreitet (§ 19 Abs. 1 UStG)",
        "Kurse zum Abruf an Verbraucher in anderen EU-Ländern: Elektronische Dienstleistungen werden im Land des Kunden versteuert, sobald deine EU-Auslandsumsätze dieser Art 10.000 € im Jahr übersteigen (§ 3a Abs. 5 UStG), Abwicklung über OSS. Ein Reseller übernimmt das für dich",
        "Gesundheits- und Psycho-Themen: Wer Krankheiten oder psychische Störungen feststellt, heilt oder lindert, braucht eine Heilpraktiker- oder Approbationserlaubnis (§ 1 HeilprG). Coaching ohne Erlaubnis bleibt bei Gesunden"
      ],
      "externalLinks": [
        {
          "label": "§ 18 EStG (freiberufliche Tätigkeit)",
          "url": "https://www.gesetze-im-internet.de/estg/__18.html"
        },
        {
          "label": "§ 19 UStG (Kleinunternehmer)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__19.html"
        },
        {
          "label": "→ Gewerbe oder freier Beruf? Gewerbe-Check",
          "url": "/tools/gewerbe-check"
        },
        {
          "label": "→ Rechtsform-Wizard",
          "url": "/tools/rechtsform-wizard"
        },
        {
          "label": "→ Freiberufler anmelden",
          "url": "/playbook/freiberufler-anmelden"
        },
        {
          "label": "→ ELSTER-Fragebogen ausfüllen",
          "url": "/playbook/elster-fse-fillout"
        }
      ]
    },
    "fernusg-falle": {
      "checklist": [
        "Leistungsbeschreibung aufschreiben: Welche Inhalte, in welcher Form (Video, Skript, Live-Call, 1:1), mit welchem Stundenanteil?",
        "Asynchron vs. synchron zählen: Videos, Skripte und aufgezeichnete Calls sind asynchron. Überwiegen sie, liegt räumliche Trennung vor",
        "Schwerpunkt prüfen: Vermittelst du standardisiertes Wissen (Module, Lektionen, Workbook) oder berätst du individuell zu der Lage des Kunden?",
        "Fragerecht prüfen: Darf der Kunde laut Vertrag oder Programmbeschreibung Fragen zum Stoff stellen? Dann liegt Lernerfolgskontrolle vor",
        "Kein Ausweg über B2B: Das FernUSG gilt auch gegenüber Unternehmern",
        "Ergebnis unklar? Vor dem Verkauf die ZFU fragen oder die Zulassung beantragen. Die ZFU-FAQ beschreibt die Abgrenzung ausführlich",
        "Bestehende Programme ohne Zulassung: mit einem Anwalt für Fernunterrichtsrecht klären, wie du laufende Verträge und neue Verkäufe behandelst"
      ],
      "externalLinks": [
        {
          "label": "ZFU: Zulassung und Gebührenrechner",
          "url": "https://zfu.de/veranstaltende/zulassung"
        },
        {
          "label": "ZFU: FAQ zur Zulassungspflicht",
          "url": "https://zfu.de/veranstaltende/faq"
        },
        {
          "label": "FernUSG im Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        },
        {
          "label": "BGH III ZR 109/24 (FernUSG auch B2B)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2024/III_ZR_109-24.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 137/25 (Live-Online ist keine räumliche Trennung)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR_137-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 80/25 (Coaching: Einzelfall, Schwerpunkt)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR__80-25.pdf?__blob=publicationFile&v=1"
        }
      ],
      "warning": "Ohne ZFU-Zulassung ist ein Fernunterrichtsvertrag nichtig (§ 7 FernUSG). Kunden können gezahltes Geld zurückfordern, auch Unternehmer. Seit 2025 haben Gerichte das in mehreren Coaching-Fällen so entschieden, der BGH hat die Linie mehrfach bestätigt.",
      "extendedNotes": [
        "**Was Fernunterricht ist (§ 1 Abs. 1 FernUSG):** entgeltliche Vermittlung von Kenntnissen und Fähigkeiten auf Vertragsbasis, bei der Lehrender und Lernender „ausschließlich oder überwiegend räumlich getrennt“ sind und der Lehrende den Lernerfolg überwacht. Fehlt die Zulassung, ist der Vertrag nichtig (§ 7 Abs. 1).",
        "**Auch B2B:** Das Gesetz gilt nicht nur für Verbraucher, sondern auch für Unternehmer (BGH, Urteil vom 12.06.2025, III ZR 109/24). Eine Klausel „Kunde bestätigt Unternehmerstatus“ schützt also nicht.",
        "**Lernerfolgskontrolle reicht schnell:** Der BGH legt das Merkmal weit aus. Es genügt, wenn der Teilnehmer nach dem Vertrag Fragen zum Stoff stellen darf, etwa in Online-Meetings, per Mail oder in einer Gruppe (III ZR 109/24).",
        "**Live-Calls zählen nicht als Trennung, Aufzeichnungen schon:** Synchrone Online-Kommunikation in beide Richtungen, bei der man wie im Präsenzunterricht ohne Aufwand Kontakt zum Lehrenden aufnehmen kann, gilt nicht als räumlich getrennt (BGH, Urteil vom 05.02.2026, III ZR 137/25). Live-Termine, die aufgezeichnet und zum späteren Abruf bereitgestellt werden, behandelt der BGH dagegen als asynchronen Unterricht (III ZR 109/24). Entscheidend ist, ob asynchrone Anteile (Videos, Aufzeichnungen, Skripte) überwiegen.",
        "**Coaching oder Kurs?** Ob ein Coaching- oder Mentoring-Angebot unter das FernUSG fällt, entscheidet der Einzelfall: Liegt der Schwerpunkt auf Wissensvermittlung oder auf individueller, persönlicher Beratung und Begleitung (BGH, Urteil vom 15.01.2026, III ZR 80/25)? Themenbasierte „Coaching Calls“ zu den Videomodulen zählen als Wissensvermittlung (BGH, Urteil vom 02.10.2025, III ZR 173/24).",
        "**Verfassungsgemäß:** Der BGH sieht keinen Grund, Zulassungspflicht und Nichtigkeitsfolge dem Bundesverfassungsgericht vorzulegen (BGH, Urteil vom 05.02.2026, III ZR 74/25).",
        "**Folgen bei fehlender Zulassung:** Vertrag nichtig, gezahltes Geld kann zurückgefordert werden. Einen Wertersatz für deine Leistung bekommst du nur, wenn du darlegen kannst, welche übliche Vergütung der Teilnehmer erspart hat, und höchstens bis zum vereinbarten Preis (III ZR 109/24). Dazu Bußgeld bis 10.000 € (§ 21 FernUSG).",
        "**Gebühr (Gebührenrechner der ZFU, Tarifstelle 13.2 AVerwGebO NRW, Stand 12/2026):** Zulassung 150 % des Lehrgangspreises, mindestens 1.050 €; bei einem Lehrgangspreis unter 100 € 262,50 €, unter 250 € 525 €. Vorläufige Zulassung: das Zweifache des Lehrgangspreises. Registrierung eines Hobby-Lehrgangs: 100 €. Wesentliche Änderung: die Hälfte der Neuzulassung, mindestens 525 €.",
        "**Dauer:** Entscheidet die ZFU nicht innerhalb von drei Monaten, gilt die Zulassung als erteilt (§ 12a Abs. 2 FernUSG). Die Frist läuft erst, wenn die Unterlagen vollständig und widerspruchsfrei sind.",
        "**Was die ZFU prüft:** Eignung des Lehrgangs für das Lehrgangsziel, Informationsmaterial für Interessenten (§ 16 FernUSG) und Vertragsbedingungen (§ 12 Abs. 2).",
        "**Hobby-Lehrgänge:** Kurse, die ausschließlich der Freizeitgestaltung oder Unterhaltung dienen, brauchen keine Zulassung, müssen aber angezeigt werden (§ 12 Abs. 1 Satz 3 und 4 FernUSG). Sobald Teilnehmer damit Geld verdienen sollen, ist es kein Hobby-Lehrgang mehr.",
        "**Kündigung durch Teilnehmer:** Bei zugelassenem Fernunterricht kann der Teilnehmer erstmals zum Ende des ersten Halbjahres mit sechs Wochen Frist kündigen, danach jederzeit mit drei Monaten Frist (§ 5 Abs. 1 FernUSG). Das gehört in deine Preis- und Ratenplanung."
      ]
    },
    "kurs-plattform": {
      "checklist": [
        "ablefy (früher elopage, Stand 12/2026): Plan ab 27 €/Monat plus 2,7 % + 0,50 € je Zahlung; Reseller-Modell gegen Aufpreis (+2,5 % + 1,00 €), dann ist ablefy Vertragspartner deiner Käufer und übernimmt Rechnung, Steuer und Mahnwesen",
        "Digistore24 (Stand 12/2026): keine Grundgebühr, ab 5 % + 1 € je Verkauf (5–7,9 % je nach Jahresumsatz auf den Preisanteil bis 400 €, darüber 4,9 %), arbeitet als Wiederverkäufer",
        "CopeCart: deutsche Reseller-Plattform ohne Fixkosten, Gebühren je Verkauf auf der Anbieterseite prüfen",
        "Kajabi (Stand 12/2026): Basic 179 $/Monat bzw. 143 $/Monat bei Jahreszahlung, keine Umsatzbeteiligung, zuzüglich Zahlungsgebühren. Du verkaufst selbst und kümmerst dich um Rechnungen und EU-Umsatzsteuer",
        "Teachable, Thinkific, Podia: internationale Kursplattformen, Preise in US-Dollar, Rechnungen und deutsche Pflichtangaben selbst prüfen",
        "Reseller oder Eigenverkauf? Beim Reseller verkauft die Plattform an deinen Kunden und rechnet mit dir per Gutschrift ab. Das spart dir Rechnungs- und OSS-Aufwand, kostet aber Prozent je Verkauf",
        "Vor der Wahl testen: Checkout auf dem Handy, Ratenzahlung, Gutscheine, Affiliate-Programm, Export deiner Kundendaten bei Kündigung"
      ],
      "externalLinks": [
        {
          "label": "ablefy: Preise",
          "url": "https://ablefy.io/preise"
        },
        {
          "label": "ablefy im Anbietervergleich",
          "url": "/anbieter/ablefy-elopage"
        },
        {
          "label": "Digistore24: Preise",
          "url": "https://www.digistore24.com/de/preise"
        },
        {
          "label": "Digistore24 im Anbietervergleich",
          "url": "/anbieter/digistore24"
        },
        {
          "label": "CopeCart im Anbietervergleich",
          "url": "/anbieter/copecart"
        },
        {
          "label": "Kajabi im Anbietervergleich",
          "url": "/anbieter/kajabi"
        },
        {
          "label": "Teachable im Anbietervergleich",
          "url": "/anbieter/teachable"
        },
        {
          "label": "Podia im Anbietervergleich",
          "url": "/anbieter/podia"
        }
      ],
      "description": "Wähle zwischen Reseller-Plattformen (ablefy, Digistore24, CopeCart), die als Verkäufer auftreten und Rechnung und Steuer übernehmen, und Kurs-Software (Kajabi, Teachable, Podia), bei der du selbst verkaufst. Reseller kosten mehr Prozent je Verkauf, sparen aber Buchhaltung und OSS."
    },
    "agb-widerruf": {
      "checklist": [
        "Verbraucher haben 14 Tage Widerrufsrecht. Ohne korrekte Belehrung verlängert es sich auf bis zu zwölf Monate und 14 Tage (§ 356 Abs. 3 und 4 BGB)",
        "Digitale Inhalte (z. B. Videokurs zum Abruf): Widerrufsrecht erlischt nur, wenn der Kunde ausdrücklich zustimmt, dass du vor Fristablauf beginnst, bestätigt, dass er dadurch sein Widerrufsrecht verliert, und du ihm eine Bestätigung nach § 312f BGB schickst (§ 356 Abs. 6 BGB)",
        "Dienstleistungen (Live-Coaching): Das Widerrufsrecht erlischt erst mit vollständiger Erbringung, wenn der Kunde dem vorzeitigen Beginn zugestimmt hat (§ 356 Abs. 5 BGB). Bei einem Widerruf mittendrin schuldet er Wertersatz für das bereits Erbrachte",
        "Neu im BGB: Bei Online-Verträgen brauchst du eine Widerrufsfunktion mit der Beschriftung „Vertrag widerrufen“ oder gleichbedeutend, während der Widerrufsfrist ständig verfügbar (§ 356a BGB)",
        "Abos und Memberships: Kündigungsbutton nach § 312k BGB auf der Website",
        "Gilt das FernUSG, gelten zusätzlich dessen Vertragsregeln (Informationspflichten, Kündigung nach § 5)",
        "Impressum, Datenschutzerklärung, Auftragsverarbeitungsvertrag (AVV) mit Kursplattform, Mail-Tool und Zahlungsanbieter",
        "Rechtstexte nicht kopieren: Abo-Dienste wie IT-Recht Kanzlei, eRecht24 oder Händlerbund liefern Vorlagen und Updates"
      ],
      "externalLinks": [
        {
          "label": "§ 356 BGB (Erlöschen des Widerrufsrechts)",
          "url": "https://www.gesetze-im-internet.de/bgb/__356.html"
        },
        {
          "label": "§ 356a BGB (Widerrufsfunktion)",
          "url": "https://www.gesetze-im-internet.de/bgb/__356a.html"
        },
        {
          "label": "§ 312k BGB (Kündigungsbutton)",
          "url": "https://www.gesetze-im-internet.de/bgb/__312k.html"
        },
        {
          "label": "IT-Recht Kanzlei im Anbietervergleich",
          "url": "/anbieter/it-recht-kanzlei"
        },
        {
          "label": "eRecht24 im Anbietervergleich",
          "url": "/anbieter/erecht24"
        },
        {
          "label": "Händlerbund im Anbietervergleich",
          "url": "/anbieter/haendlerbund"
        }
      ],
      "warning": "Fehlt die Zustimmung zum vorzeitigen Beginn oder die Bestätigung, bleibt das Widerrufsrecht bei digitalen Inhalten bestehen. Bei fehlerhafter Belehrung kann der Kunde bis zu zwölf Monate und 14 Tage widerrufen.",
      "description": "Verbraucher können 14 Tage widerrufen. Bei Videokursen erlischt das Recht nur mit ausdrücklicher Zustimmung, Bestätigung des Kunden und Vertragsbestätigung. Neu ist die Pflicht zur Widerrufsfunktion „Vertrag widerrufen“ auf der Website."
    },
    "pricing-modelle": {
      "checklist": [
        "Kosten zuerst: Plattformgebühr, Zahlungsgebühr, Umsatzsteuer, Werbung, Tools, deine Zeit",
        "Preis an Ergebnis und Zielgruppe ausrichten, nicht an anderen Coaches",
        "Ratenzahlung bei hohen Preisen: Gesamtpreis und Raten transparent angeben; bei Fernunterricht die Kündigungsregeln des § 5 FernUSG einrechnen",
        "Garantien nur, wenn du sie einhalten kannst. Erfolgsversprechen („garantiert 10.000 € im Monat“) sind irreführend",
        "Preisänderungen bei Abos nur nach den vertraglich vereinbarten Regeln"
      ],
      "extendedNotes": [
        "**1:1:** Einzelsitzung oder Paket über mehrere Wochen. Pakete binden Kunden länger, enthalten aber oft Lernmaterial. Prüfe dann die FernUSG-Frage erneut.",
        "**Gruppe:** Ein Festpreis je Teilnehmer für ein Programm mit Start und Ende.",
        "**Kurs:** Einmalpreis für dauerhaften oder befristeten Zugang. Mit ZFU-Zulassung zahlst du 150 % des Lehrgangspreises als Gebühr (mind. 1.050 €), das gehört in die Kalkulation.",
        "**Membership:** Monats- oder Jahresbeitrag. Jahrespreise senken die Kündigungen, Monatspreise den Einstieg.",
        "**Preisangaben:** Gegenüber Verbrauchern immer Endpreise inklusive Umsatzsteuer angeben."
      ],
      "description": "Rechne zuerst alle Kosten je Verkauf und deine Zeit durch, dann setz den Preis. Bei zugelassenem Fernunterricht gehören ZFU-Gebühr und das Kündigungsrecht nach § 5 FernUSG in die Kalkulation."
    },
    "launch-funnel": {
      "checklist": [
        "Kostenloser Einstieg (Checkliste, Mini-Training, Webinar) gegen E-Mail-Adresse mit Double-Opt-in",
        "E-Mail-Strecke, die Problem, Lösung und Angebot erklärt",
        "Live-Webinar oder Info-Call mit klarem Angebot am Ende",
        "Bei hohen Preisen: Bewerbungsformular und Beratungsgespräch statt Direktkauf",
        "Webinar-Werbung: Was im kostenlosen Webinar passiert, ist nicht Teil des bezahlten Vertrags. Achte darauf, dass das bezahlte Programm sauber beschrieben ist",
        "Werbekosten erst hochfahren, wenn du Kosten je Anmeldung und Verkaufsquote kennst",
        "Werbeaussagen belegen können (Kundenzahlen, Ergebnisse). Testimonials nur echt und mit Einwilligung"
      ],
      "externalLinks": [
        {
          "label": "KlickTipp im Anbietervergleich",
          "url": "/anbieter/klicktipp"
        },
        {
          "label": "Kit (ConvertKit) im Anbietervergleich",
          "url": "/anbieter/convertkit"
        },
        {
          "label": "Brevo im Anbietervergleich",
          "url": "/anbieter/brevo"
        },
        {
          "label": "ActiveCampaign im Anbietervergleich",
          "url": "/anbieter/activecampaign"
        },
        {
          "label": "→ E-Mail-Marketing-Stack",
          "url": "/playbook/email-marketing-stack"
        }
      ],
      "description": "Ein Launch braucht eine E-Mail-Liste, einen kostenlosen Einstieg und ein klar beschriebenes Angebot. Werbebudget erst erhöhen, wenn du deine Zahlen kennst, und jede Werbeaussage belegen können."
    },
    "customer-success-refund": {
      "checklist": [
        "Onboarding: Willkommensmail, Zugang, erster Termin, erste Aufgabe in den ersten Tagen",
        "Rückfragen-Kanal festlegen (Mail, Community, Sprechstunde) und Antwortzeit nennen",
        "Freiwillige Geld-zurück-Garantie nur mit klaren Bedingungen schriftlich festhalten; gesetzliche Rechte (Widerruf, Kündigung nach FernUSG) bleiben davon unberührt",
        "Erstattungen und Kündigungsgründe dokumentieren und monatlich auswerten",
        "Rückforderungen nach FernUSG nicht ignorieren: Anwalt einschalten, Fristen beachten",
        "Abschluss- oder Teilnahmebescheinigung nur ausstellen, wenn sie nicht mehr verspricht als das Programm leistet"
      ],
      "description": "Gute Betreuung senkt Abbrüche. Halte freiwillige Garantien schriftlich fest, trenne sie von gesetzlichen Rechten und werte Erstattungsgründe regelmäßig aus."
    },
    "skalierung-coach": {
      "checklist": [
        "Gruppenprogramme: FernUSG-Frage neu prüfen, sobald Module, Aufzeichnungen oder Workbooks dazukommen",
        "Affiliate-Programm über die Verkaufsplattform: Provision, Werberegeln und Kennzeichnungspflicht schriftlich festlegen",
        "Lizenzmodelle (andere Coaches nutzen deine Methode): Lizenzvertrag mit Nutzungsrechten, Markenschutz prüfen",
        "Mitarbeiter oder freie Coaches: Scheinselbstständigkeit prüfen, bevor du jemanden fest einplanst",
        "Eigene Marke für Programm oder Methode anmelden, bevor du sie bekannt machst"
      ],
      "externalLinks": [
        {
          "label": "→ Scheinselbstständigkeit prüfen",
          "url": "/tools/scheinselbststaendigkeit"
        },
        {
          "label": "→ Marke anmelden",
          "url": "/playbook/marke-anmelden"
        },
        {
          "label": "→ Freelancer beauftragen",
          "url": "/playbook/hiring-freelancer"
        },
        {
          "label": "→ Erste Mitarbeiter",
          "url": "/playbook/hiring-erste-10"
        }
      ],
      "description": "Wachstum kommt über Gruppenprogramme, Partner und Lizenzen. Jeder Schritt verändert die Rechtslage: neue Formate erneut gegen das FernUSG prüfen, freie Mitarbeiter auf Scheinselbstständigkeit, Programmnamen auf Markenschutz."
    },
    "crm-community-webinar-stack": {
      "checklist": [
        "Terminbuchung: Calendly (Standard 10 $/Nutzer/Monat, Stand 12/2026), Cal.com, Zeeg, TidyCal",
        "Videocalls: Zoom, Google Meet oder Microsoft Teams. Auftragsverarbeitungsvertrag abschließen",
        "E-Mail-Marketing: KlickTipp, Kit, Brevo, ActiveCampaign, MailerLite",
        "Community (Stand 12/2026): Skool Hobby 9 $/Monat + 10 % Transaktionsgebühr oder Pro 99 $/Monat + 2,9 %; Circle Professional 89 $/Monat + 2 %; Mighty Networks ab 95 $/Monat; Discord kostenlos",
        "CRM für Beratungsgespräche: HubSpot (kostenloser Einstieg), Pipedrive (ab 14 €/Nutzer/Monat bei Jahreszahlung), Close",
        "Formulare für Bewerbungen: Typeform, Tally",
        "Aufnahmen: Riverside, Loom, Descript",
        "Datenschutz: Für jedes Tool mit Kundendaten AVV abschließen, US-Anbieter auf Rechtsgrundlage für Datenübermittlung prüfen",
        "Wenige Tools, die du wirklich nutzt, schlagen viele halb eingerichtete"
      ],
      "externalLinks": [
        {
          "label": "Calendly im Anbietervergleich",
          "url": "/anbieter/calendly"
        },
        {
          "label": "Cal.com im Anbietervergleich",
          "url": "/anbieter/cal-com"
        },
        {
          "label": "Zeeg im Anbietervergleich",
          "url": "/anbieter/zeeg"
        },
        {
          "label": "Skool: Preise",
          "url": "https://www.skool.com/pricing"
        },
        {
          "label": "Circle: Preise",
          "url": "https://circle.so/pricing"
        },
        {
          "label": "Mighty Networks: Preise",
          "url": "https://www.mightynetworks.com/pricing"
        },
        {
          "label": "HubSpot CRM im Anbietervergleich",
          "url": "/anbieter/hubspot-crm"
        },
        {
          "label": "Pipedrive im Anbietervergleich",
          "url": "/anbieter/pipedrive"
        },
        {
          "label": "Typeform im Anbietervergleich",
          "url": "/anbieter/typeform"
        },
        {
          "label": "Tally im Anbietervergleich",
          "url": "/anbieter/tally-so"
        },
        {
          "label": "Riverside im Anbietervergleich",
          "url": "/anbieter/riverside-fm"
        },
        {
          "label": "Loom im Anbietervergleich",
          "url": "/anbieter/loom"
        }
      ],
      "warning": "Aufzeichnungen deiner Live-Calls, die du Kunden zum Abruf gibst, zählen nach dem BGH als asynchroner Unterricht. Die Wahl deines Tool-Stacks kann also über die FernUSG-Pflicht mitentscheiden.",
      "extendedNotes": [
        "**Skool-Preise geändert:** Skool bietet inzwischen zwei Pläne. Bei kleinen Communities ist Hobby günstiger, ab einigen tausend Euro Monatsumsatz lohnt Pro wegen der niedrigeren Transaktionsgebühr. Rechne mit deinem erwarteten Umsatz.",
        "**Selbst machen oder abgeben:** Einrichtung von Funnel und Automationen können Freelancer übernehmen. Vereinbare dann schriftlich, dass alle Konten auf dich laufen."
      ],
      "description": "Du brauchst Terminbuchung, Videocalls, E-Mail-Marketing, einen Ort für die Community und ein einfaches CRM. Preise der Community-Plattformen haben sich 2026 geändert, rechne mit Grundgebühr plus Transaktionsgebühr."
    },
    "pitfalls": {
      "warning": "Die teuersten Fehler im Coaching sind rechtlich: fehlende ZFU-Zulassung, fehlerhafte Widerrufsbelehrung und Werbung mit unbelegten Ergebnissen.",
      "extendedNotes": [
        "**Fehler 1:** Kurs oder Mentoring mit Videos und Fragemöglichkeit ohne ZFU-Zulassung verkaufen. Folge: Verträge nichtig, Rückforderungen auch von Unternehmern (BGH III ZR 109/24).",
        "**Fehler 2:** Live-Calls aufzeichnen und bereitstellen, ohne die FernUSG-Folgen zu kennen. Aufzeichnungen zählen als asynchron.",
        "**Fehler 3:** Widerrufsrecht bei Videokursen nicht wirksam zum Erlöschen bringen (Zustimmung, Bestätigung, Vertragsbestätigung fehlen).",
        "**Fehler 4:** Heilversprechen oder Therapie ohne Erlaubnis bei Gesundheits- und Psycho-Themen (§ 1 HeilprG).",
        "**Fehler 5:** Einkommensversprechen und Vorher-Nachher-Ergebnisse ohne Beleg. Werbeaussagen müssen stimmen.",
        "**Fehler 6:** Gewerbe vs. freier Beruf falsch eingeordnet. Beschreib die Tätigkeit dem Finanzamt genau.",
        "**Fehler 7:** Nur auf einer Social-Media-Plattform aufbauen. Eigene E-Mail-Liste von Anfang an.",
        "**Fehler 8:** Freie Coaches wie Angestellte einsetzen (feste Zeiten, Weisungen) → Scheinselbstständigkeit."
      ],
      "description": "Die häufigsten Fehler betreffen FernUSG, Widerruf, Heilkunde und Werbung. Wer sie vor dem ersten Verkauf klärt, spart sich Rückforderungen und Abmahnungen."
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
        "Konzept in wenigen Sätzen: Küche, Zielgruppe, Preisniveau, Öffnungszeiten, Sitzplätze, Außer-Haus-Anteil",
        "Standort an mehreren Tagen zu deinen geplanten Öffnungszeiten beobachten und Passanten zählen",
        "Konkurrenz im Umkreis besuchen: Preise, Auslastung, Lücken",
        "Vor dem Mietvertrag beim Bauamt klären, ob die Fläche als Gaststätte genehmigt ist oder eine Nutzungsänderung braucht",
        "Mietvertrag: Laufzeit, Optionen, Konkurrenzschutz, Außenfläche, wer zahlt Umbau und Lüftung, Fettabscheider, Rückbaupflicht",
        "Businessplan mit Wareneinsatz, Personal, Miete, Energie, Abschreibungen und Anlaufverlusten",
        "Finanzierung: Eigenkapital, Hausbank, ERP-Gründerkredit der KfW, Bürgschaftsbank",
        "Bei Übernahme eines bestehenden Lokals: Inventarliste, Wartungsnachweise, offene Auflagen der Behörden, Pachtbedingungen der Brauerei prüfen"
      ],
      "externalLinks": [
        {
          "label": "DEHOGA Bundesverband",
          "url": "https://www.dehoga-bundesverband.de"
        },
        {
          "label": "IHK Berlin: Existenzgründung in der Gastronomie",
          "url": "https://www.ihk.de/berlin/service-und-beratung/recht-und-steuern/mb-existenzgruendung-gastronomie-7115742"
        },
        {
          "label": "KfW-Gründerkredit im Anbietervergleich",
          "url": "/anbieter/kfw-gruenderkredit"
        },
        {
          "label": "Bürgschaftsbanken im Anbietervergleich",
          "url": "/anbieter/buergschaftsbanken"
        },
        {
          "label": "→ Förderdatenbank",
          "url": "/tools/foerderung-db"
        }
      ]
    },
    "rechtsform": {
      "checklist": [
        "Einzelunternehmen: schnell, günstig, du haftest mit dem Privatvermögen für Miete, Lieferanten und Personal",
        "UG oder GmbH: Haftung auf das Gesellschaftsvermögen begrenzt. Vermieter und Banken verlangen trotzdem oft eine persönliche Bürgschaft",
        "GbR mit Partner: beide haften voll, Gesellschaftsvertrag schriftlich",
        "Bei Kapitalgesellschaften: Gaststättenerlaubnis bzw. Anzeige läuft auf die Gesellschaft, Zuverlässigkeit wird bei den Geschäftsführern geprüft"
      ],
      "externalLinks": [
        {
          "label": "→ Rechtsform-Wizard",
          "url": "/tools/rechtsform-wizard"
        },
        {
          "label": "→ GmbH gründen",
          "url": "/playbook/gmbh-gruendung"
        },
        {
          "label": "→ UG gründen",
          "url": "/playbook/ug-gruendung"
        }
      ]
    },
    "konzession": {
      "checklist": [
        "Bundesland klären: Das Gaststättengesetz des Bundes gilt nur noch dort, wo das Land kein eigenes Gesetz erlassen hat",
        "Bund-GastG: Erlaubnis nötig, wenn du Alkohol ausschenkst. Ohne Erlaubnis zulässig sind alkoholfreie Getränke, unentgeltliche Kostproben und zubereitete Speisen (§ 2 GastG)",
        "Eigene Landesgesetze (laut DIHK): Brandenburg, Bremen, Hessen, Niedersachsen, Saarland, Sachsen, Sachsen-Anhalt, Thüringen. Dort entfällt die IHK-Unterrichtung, Verfahren beim Ordnungsamt erfragen",
        "Berlin: neues Berliner Gaststättengesetz ab 08.01.2027, dann Anzeigepflicht für jedes Gaststättengewerbe, Zuverlässigkeitsprüfung bei Alkoholausschank",
        "Unterlagen (typisch): Führungszeugnis und Auszug aus dem Gewerbezentralregister zur Vorlage bei einer Behörde, Auskunft aus dem Schuldnerverzeichnis, steuerliche Unbedenklichkeitsbescheinigung, Mietvertrag, Grundriss, Baugenehmigung für die Nutzung",
        "IHK-Unterrichtung über lebensmittelrechtliche Grundlagen, wo sie verlangt wird (§ 4 Abs. 1 Nr. 4 GastG; in Baden-Württemberg weiter Pflicht)",
        "Gewerbeanmeldung zusätzlich, Sperrzeit und Außengastronomie (Sondernutzungserlaubnis) bei der Stadt",
        "Antrag mehrere Wochen vor Eröffnung stellen, Bearbeitungszeit beim Ordnungsamt erfragen"
      ],
      "externalLinks": [
        {
          "label": "§ 2 GastG (Erlaubnispflicht)",
          "url": "https://www.gesetze-im-internet.de/gastg/__2.html"
        },
        {
          "label": "§ 4 GastG (Versagungsgründe, IHK-Unterrichtung)",
          "url": "https://www.gesetze-im-internet.de/gastg/__4.html"
        },
        {
          "label": "DIHK: Gaststättenrecht der Länder",
          "url": "https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/gaststaettengewerbe-158436"
        },
        {
          "label": "DIHK: Gaststättenunterrichtung",
          "url": "https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/gaststaettenunterrichtung-158438"
        }
      ],
      "warning": "Wer nach Bundesrecht ohne Erlaubnis Alkohol ausschenkt, begeht eine Ordnungswidrigkeit (Bußgeld bis 5.000 €, § 28 GastG). Die Gebühren für Erlaubnis oder Anzeige legt jede Kommune selbst fest, in Berlin nach neuem Recht z. B. 60–250 € für Einzelunternehmer und 75–350 € für GmbHs (IHK Berlin).",
      "extendedNotes": [
        "**Warum das Land zählt:** Seit der Föderalismusreform 2006 dürfen die Länder das Gaststättenrecht selbst regeln. Wo es ein Landesgesetz gibt, ersetzt es das Bundesgesetz. Ruf vor dem Mietvertrag beim Ordnungsamt an und frag, welches Verfahren gilt.",
        "**Berlin ab 2027:** Laut IHK Berlin wurde das Gesetz zur Neuregelung des Gaststättenrechts am 08.07.2026 verkündet und gilt ab 08.01.2027. Die Anzeige erfolgt ausschließlich elektronisch."
      ]
    },
    "hygiene": {
      "checklist": [
        "Erstbelehrung beim Gesundheitsamt oder einem beauftragten Arzt für jede Person mit Lebensmittelkontakt, Bescheinigung bei Arbeitsbeginn nicht älter als drei Monate (§ 43 Abs. 1 IfSG)",
        "Arbeitgeber belehrt danach selbst: nach Aufnahme der Tätigkeit und alle zwei Jahre, Teilnahme dokumentieren (§ 43 Abs. 4 IfSG)",
        "Betrieb vor der Eröffnung bei der Lebensmittelüberwachung registrieren (Art. 6 Abs. 2 VO (EG) 852/2004)",
        "Eigenkontrollen nach HACCP-Grundsätzen (Art. 5 VO (EG) 852/2004): Gefahren, kritische Punkte, Temperaturen, Maßnahmen, Dokumentation",
        "Reinigungs- und Temperaturpläne, Wareneingangskontrolle, Schädlingsmonitoring",
        "Allergene bei loser Ware schriftlich angeben, z. B. in der Speisekarte, per Aushang oder elektronisch (§ 4 LMIDV)",
        "Trinkwasser, Fettabscheider und Lüftung mit den zuständigen Stellen klären"
      ],
      "externalLinks": [
        {
          "label": "§ 43 IfSG (Belehrung)",
          "url": "https://www.gesetze-im-internet.de/ifsg/__43.html"
        },
        {
          "label": "§ 4 LMIDV (Allergenangabe bei loser Ware)",
          "url": "https://www.gesetze-im-internet.de/lmidv/__4.html"
        },
        {
          "label": "VO (EG) 852/2004 Lebensmittelhygiene",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:02004R0852-20210324"
        }
      ],
      "description": "Jede Person mit Lebensmittelkontakt braucht vor dem ersten Arbeitstag eine Belehrung beim Gesundheitsamt. Danach belehrst du selbst alle zwei Jahre. Den Betrieb registrierst du vor der Eröffnung bei der Lebensmittelüberwachung."
    },
    "tse-kasse": {
      "checklist": [
        "Kasse mit zertifizierter technischer Sicherheitseinrichtung (TSE) wählen (§ 146a Abs. 1 AO)",
        "Kasse innerhalb eines Monats nach Anschaffung dem Finanzamt melden, elektronisch über ELSTER (§ 146a Abs. 4 AO). Gleiches gilt für die Außerbetriebnahme",
        "Belegausgabepflicht: zu jedem Vorgang einen Beleg erstellen und anbieten, elektronisch oder auf Papier (§ 146a Abs. 2 AO)",
        "Bewirtungsbelege für Geschäftskunden ausdrucken können",
        "Datenexport (DSFinV-K) testen, damit du ihn bei einer Prüfung liefern kannst",
        "Zertifikat und Ablaufdatum der TSE im Blick behalten",
        "Kassenanbieter vergleichen: z. B. orderbird, Lightspeed, SumUp, Gastrofix (Lightspeed), ready2order. Kosten für Hardware, Software, TSE und Zahlungsabwicklung getrennt abfragen"
      ],
      "externalLinks": [
        {
          "label": "§ 146a AO (Kassen, TSE, Mitteilungspflicht)",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__146a.html"
        },
        {
          "label": "§ 146b AO (Kassen-Nachschau)",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__146b.html"
        },
        {
          "label": "Lightspeed im Anbietervergleich",
          "url": "/anbieter/lightspeed"
        },
        {
          "label": "SumUp im Anbietervergleich",
          "url": "/anbieter/sumup"
        },
        {
          "label": "orderbird",
          "url": "https://www.orderbird.com"
        }
      ],
      "warning": "Das Finanzamt darf ohne Ankündigung zur Kassen-Nachschau kommen (§ 146b AO). Wer eine Kasse ohne oder mit falsch geschützter TSE nutzt, riskiert ein Bußgeld bis 25.000 € (§ 379 Abs. 1 Nr. 4, 5 und Abs. 6 AO) und eine Schätzung der Umsätze.",
      "description": "Elektronische Kassen brauchen eine zertifizierte TSE, müssen binnen eines Monats nach Anschaffung über ELSTER gemeldet werden und jeder Vorgang braucht einen Beleg. Das Finanzamt kann ohne Ankündigung prüfen."
    },
    "gema": {
      "checklist": [
        "Musik im Lokal (Radio, Streaming, Playlist, Live-Musik) vor dem ersten Einsatz bei der GEMA anmelden. Der Tarif hängt an Raumgröße und Art der Nutzung",
        "Private Streaming-Abos (Spotify, Apple Music) sind für die öffentliche Wiedergabe nicht lizenziert. Nutze einen Dienst mit Gewerbelizenz oder melde bei der GEMA an",
        "Rundfunkbeitrag für die Betriebsstätte: bis 8 Beschäftigte ein Drittelbeitrag, 6,12 € im Monat (Stand 12/2026); bei 9 bis 19 Beschäftigten 18,36 €",
        "Künstlersozialabgabe auf Honorare an Musiker und andere Künstler: 4,9 % in 2026",
        "Fernseher für Gäste (z. B. Fußball): Rechte für die öffentliche Vorführung beim Anbieter klären"
      ],
      "externalLinks": [
        {
          "label": "GEMA: Musiknutzer",
          "url": "https://www.gema.de/musiknutzer"
        },
        {
          "label": "Rundfunkbeitrag für Unternehmen",
          "url": "https://www.rundfunkbeitrag.de/unternehmen_und_institutionen/informationen/index_ger.html"
        },
        {
          "label": "Künstlersozialabgabe-Verordnung 2026",
          "url": "https://www.gesetze-im-internet.de/ksabg2026v/__1.html"
        },
        {
          "label": "Künstlersozialkasse: Abgabepflicht",
          "url": "https://www.kuenstlersozialkasse.de/unternehmen-und-verwerter/wer-ist-abgabepflichtig"
        }
      ],
      "description": "Musik im Lokal meldest du vor dem ersten Einsatz bei der GEMA an. Dazu kommen der Rundfunkbeitrag für die Betriebsstätte und bei Live-Künstlern die Künstlersozialabgabe von 4,9 % (2026)."
    },
    "personal": {
      "checklist": [
        "Betriebsnummer bei der Bundesagentur für Arbeit beantragen",
        "Sofortmeldung spätestens bei Arbeitsaufnahme an die Rentenversicherung, Pflicht im Gaststättengewerbe (§ 28a Abs. 4 SGB IV), auch für Minijobber",
        "Beschäftigte schriftlich darauf hinweisen, dass sie ihren Ausweis mitführen müssen, Hinweis aufbewahren (§ 2a SchwarzArbG)",
        "Arbeitszeit (Beginn, Ende, Dauer) spätestens bis zum siebten Tag nach dem Arbeitstag aufzeichnen und zwei Jahre aufbewahren (§ 17 MiLoG)",
        "Mindestlohn 13,90 € brutto je Stunde ab 01.01.2026, 14,60 € ab 01.01.2027 (MiLoV5)",
        "Unfallversicherung bei der BGN innerhalb einer Woche nach Betriebsbeginn anmelden (§ 192 SGB VII)",
        "Lohnabrechnung einrichten (Software oder Steuerbüro)",
        "Preisverzeichnis für Speisen und Getränke gut lesbar auslegen bzw. aushängen (Preisangabenverordnung)",
        "Umsatzsteuer: Speisen im Restaurant 7 %, Getränke 19 % (§ 12 Abs. 2 Nr. 15 UStG). Kasse entsprechend einstellen",
        "Nichtraucherschutz nach dem Landesgesetz deines Bundeslands"
      ],
      "externalLinks": [
        {
          "label": "BGN (Berufsgenossenschaft Nahrungsmittel und Gastgewerbe)",
          "url": "https://www.bgn.de"
        },
        {
          "label": "§ 28a SGB IV (Sofortmeldung)",
          "url": "https://www.gesetze-im-internet.de/sgb_4/__28a.html"
        },
        {
          "label": "§ 17 MiLoG (Arbeitszeitaufzeichnung)",
          "url": "https://www.gesetze-im-internet.de/milog/__17.html"
        },
        {
          "label": "MiLoV5 (Mindestlohn 2026/2027)",
          "url": "https://www.gesetze-im-internet.de/milov5/__1.html"
        },
        {
          "label": "§ 12 UStG (ermäßigter Steuersatz)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__12.html"
        },
        {
          "label": "→ Erste Mitarbeiter",
          "url": "/playbook/hiring-erste-10"
        },
        {
          "label": "→ Minijob und Werkstudent",
          "url": "/playbook/hiring-minijob-werkstudent"
        }
      ],
      "warning": "Die Gastronomie gehört zu den Branchen mit Sofortmeldepflicht und Ausweispflicht. Der Zoll prüft vor Ort; fehlende Arbeitszeitaufzeichnungen oder Sofortmeldungen sind Ordnungswidrigkeiten.",
      "description": "Vor dem ersten Arbeitstag: Betriebsnummer, Sofortmeldung, Belehrung, Hinweis auf Ausweispflicht. Arbeitszeiten bis zum siebten Tag aufzeichnen, Mindestlohn 13,90 € (2026), Speisen mit 7 % und Getränke mit 19 % Umsatzsteuer abrechnen."
    }
  },
  "handwerk-gruenden": {
    "anlage-check": {
      "checklist": [
        "Anlage A (zulassungspflichtig, 53 Handwerke): u. a. Maurer und Betonbauer, Dachdecker, Elektrotechniker, Installateur und Heizungsbauer, Tischler, Kfz-Techniker, Friseure, Bäcker, Fliesen-, Platten- und Mosaikleger, Estrichleger, Parkettleger, Raumausstatter",
        "Anlage B Abschnitt 1 (zulassungsfrei): u. a. Uhrmacher, Gold- und Silberschmiede, Maßschneider, Schuhmacher, Gebäudereiniger, Fotografen, Keramiker",
        "Anlage B Abschnitt 2 (handwerksähnlich): u. a. Bodenleger, Fuger, Kabelverleger im Hochbau (ohne Anschlussarbeiten), Kosmetiker, Bestatter",
        "Wesentliche Tätigkeiten prüfen: Nur wer wesentliche Tätigkeiten eines Anlage-A-Handwerks ausübt, braucht die Meisterqualifikation. Einfache Tätigkeiten können zulassungsfrei sein",
        "Im Zweifel bei der Handwerkskammer anfragen, bevor du Gewerbe anmeldest und Aufträge annimmst"
      ],
      "externalLinks": [
        {
          "label": "HwO Anlage A (53 zulassungspflichtige Handwerke)",
          "url": "https://www.gesetze-im-internet.de/hwo/anlage_a.html"
        },
        {
          "label": "HwO Anlage B (zulassungsfrei und handwerksähnlich)",
          "url": "https://www.gesetze-im-internet.de/hwo/anlage_b.html"
        },
        {
          "label": "Handwerkskammer finden (ZDH)",
          "url": "https://www.zdh.de/ueber-uns/organisationen-des-handwerks/handwerkskammern/"
        }
      ]
    },
    "meister-alternativen": {
      "checklist": [
        "Meister im eigenen Handwerk oder gleichwertige Qualifikation: Ingenieure, Absolventen technischer Hochschulen und staatlicher oder staatlich anerkannter Fachschulen für Technik oder Gestaltung mit passendem Schwerpunkt (§ 7 Abs. 2 HwO)",
        "Altgesellenregelung (§ 7b HwO): Gesellenprüfung plus sechs Jahre Tätigkeit im Handwerk, davon vier Jahre in leitender Stellung. Gilt nicht für Schornsteinfeger, Augenoptiker, Hörakustiker, Orthopädietechniker, Orthopädieschuhmacher und Zahntechniker (Anlage A Nr. 12 und 33–37)",
        "Ausnahmebewilligung (§ 8 HwO): wenn du die nötigen Kenntnisse nachweist und die Meisterprüfung eine unzumutbare Belastung wäre; kann befristet oder auf Teiltätigkeiten beschränkt werden",
        "Ausübungsberechtigung für ein anderes Handwerk (§ 7a HwO), wenn du bereits in einem Handwerk eingetragen bist",
        "Ausländische Abschlüsse aus EU/EWR/Schweiz: Anerkennung nach § 9 HwO und EU/EWR-Handwerk-Verordnung",
        "Angestellter Betriebsleiter mit Meistertitel: Der Betrieb wird eingetragen, der Betriebsleiter muss tatsächlich im Betrieb tätig sein",
        "Meister machen: Aufstiegs-BAföG fördert Lehrgangs- und Prüfungsgebühren bis 15.000 €, davon 50 % als Zuschuss; bei bestandener Prüfung werden 50 % des Darlehensrests erlassen (Stand 12/2026)"
      ],
      "externalLinks": [
        {
          "label": "§ 7b HwO (Altgesellenregelung)",
          "url": "https://www.gesetze-im-internet.de/hwo/__7b.html"
        },
        {
          "label": "§ 8 HwO (Ausnahmebewilligung)",
          "url": "https://www.gesetze-im-internet.de/hwo/__8.html"
        },
        {
          "label": "Aufstiegs-BAföG: Wie wird gefördert?",
          "url": "https://www.aufstiegs-bafoeg.de/aufstiegsbafoeg/de/die-foerderung/wie-wird-gefoerdert/wie-wird-mit-dem-aufstiegs-bafoeg-gefoerdert.html"
        },
        {
          "label": "→ Förderdatenbank (Meisterbonus der Länder)",
          "url": "/tools/foerderung-db"
        }
      ],
      "extendedNotes": [
        "**Betriebsleiter teuer einkalkulieren:** Ein angestellter Meister kostet ein volles Gehalt plus Arbeitgeberanteile. Ein Betriebsleiter, der nur auf dem Papier existiert, gefährdet die Eintragung.",
        "**Antrag:** Anträge nach §§ 7a, 7b und 8 HwO stellst du über die Handwerkskammer. Die HWK Berlin verlangt für die Eintragung mit Ausnahmebewilligung oder Ausübungsberechtigung 105 € (Stand 12/2026); Gebühren für den Antrag selbst kommen je nach Kammer hinzu."
      ]
    },
    "handwerksrolle": {
      "checklist": [
        "Zuständige Handwerkskammer nach Betriebssitz suchen",
        "Antrag auf Eintragung in die Handwerksrolle (Anlage A) bzw. ins Verzeichnis zulassungsfreier oder handwerksähnlicher Gewerbe (Anlage B)",
        "Nachweise: Meisterbrief, gleichwertige Prüfung, Ausnahmebewilligung oder Ausübungsberechtigung; bei Betriebsleiter dessen Nachweise und Arbeitsvertrag",
        "Ausweis, bei Gesellschaften Handelsregisterauszug und Gesellschaftsvertrag",
        "Existenzgründererklärung abgeben: Kammerbeiträge sind für Gründer im ersten Jahr ganz, im zweiten und dritten Jahr teilweise erlassen, wenn der Gewinn 25.000 € nicht übersteigt (§ 113 Abs. 2 HwO)",
        "Gebühr (Beispiele Stand 12/2026): HWK Berlin 80 € mit Meisterprüfung, 105 € mit Ausnahmebewilligung oder Ausübungsberechtigung, 180 € für juristische Personen; HWK Ulm 150 € inkl. Handwerkskarte",
        "Nach Eintragung bekommst du die Handwerkskarte"
      ],
      "externalLinks": [
        {
          "label": "§ 1 HwO (Eintragungspflicht)",
          "url": "https://www.gesetze-im-internet.de/hwo/__1.html"
        },
        {
          "label": "§ 113 HwO (Beiträge, Gründerbefreiung)",
          "url": "https://www.gesetze-im-internet.de/hwo/__113.html"
        },
        {
          "label": "Service Berlin: Eintragung in die Handwerksrolle",
          "url": "https://service.berlin.de/dienstleistung/329439/"
        }
      ],
      "warning": "Ein zulassungspflichtiges Handwerk ohne Eintragung selbstständig zu betreiben ist eine Ordnungswidrigkeit (bis 10.000 €, § 117 HwO). Bei Leistungen in erheblichem Umfang gilt es als Schwarzarbeit mit Bußgeld bis 50.000 € (§ 8 SchwarzArbG)."
    },
    "gewerbe": {
      "checklist": [
        "Gewerbeanmeldung bei der Gemeinde (§ 14 GewO), viele Städte bieten das online an",
        "Handwerkskarte bzw. Eintragungsbestätigung bereithalten; das Gewerbeamt übermittelt die Daten der Anmeldung an die Handwerkskammer (§ 14 GewO)",
        "Fragebogen zur steuerlichen Erfassung bei ELSTER ausfüllen",
        "Kleinunternehmerregelung prüfen (25.000 € Vorjahr, 100.000 € laufendes Jahr, § 19 UStG)",
        "Bauleistungen an Unternehmer: Bauabzugsteuer von 15 % (§ 48 EStG), Freistellungsbescheinigung beim Finanzamt beantragen (§ 48b EStG)",
        "Bauleistungen an andere Bauunternehmer: Umkehr der Steuerschuld (§ 13b Abs. 2 Nr. 4 UStG) beachten"
      ],
      "externalLinks": [
        {
          "label": "→ ELSTER-Fragebogen ausfüllen",
          "url": "/playbook/elster-fse-fillout"
        },
        {
          "label": "→ Gewerbeanmeldung-Assistent",
          "url": "/tools/gewerbeanmeldung-wizard"
        },
        {
          "label": "§ 48 EStG (Bauabzugsteuer)",
          "url": "https://www.gesetze-im-internet.de/estg/__48.html"
        },
        {
          "label": "§ 48b EStG (Freistellungsbescheinigung)",
          "url": "https://www.gesetze-im-internet.de/estg/__48b.html"
        }
      ],
      "description": "Nach der Eintragung meldest du das Gewerbe bei der Gemeinde an und füllst den Fragebogen zur steuerlichen Erfassung aus. Für Bauleistungen an Unternehmen brauchst du eine Freistellungsbescheinigung, sonst behält der Kunde 15 % ein."
    },
    "bg-bau": {
      "checklist": [
        "Zuständige Berufsgenossenschaft nach Gewerk, z. B. BG BAU (Bau), BG ETEM (Elektro), BGHM (Holz und Metall). Bei Unklarheit fragt die Handwerkskammer oder die DGUV weiter",
        "Anmeldung binnen einer Woche nach Beginn des Unternehmens (§ 192 Abs. 1 SGB VII). Die Gewerbeanmeldung gilt als Mitteilung, wenn sie binnen einer Woche erfolgt",
        "Unternehmerversicherung für dich selbst: je nach Satzung der BG Pflicht oder freiwillig, bei deiner BG erfragen",
        "Mitarbeiter: Betriebsnummer, Sofortmeldung im Baugewerbe (§ 28a Abs. 4 SGB IV), Ausweispflicht (§ 2a SchwarzArbG)",
        "Bauhauptgewerbe: Beitragspflicht zur SOKA-BAU prüfen",
        "Arbeitsschutz: Gefährdungsbeurteilung, Unterweisung, arbeitsmedizinische Vorsorge"
      ],
      "externalLinks": [
        {
          "label": "BG BAU",
          "url": "https://www.bgbau.de"
        },
        {
          "label": "BG ETEM",
          "url": "https://www.bgetem.de"
        },
        {
          "label": "BGHM",
          "url": "https://www.bghm.de"
        },
        {
          "label": "§ 192 SGB VII (Anmeldefrist)",
          "url": "https://www.gesetze-im-internet.de/sgb_7/__192.html"
        },
        {
          "label": "SOKA-BAU",
          "url": "https://www.soka-bau.de"
        }
      ],
      "description": "Melde den Betrieb binnen einer Woche bei der zuständigen Berufsgenossenschaft. Ob du selbst pflichtversichert bist, regelt die Satzung deiner BG. Mit Mitarbeitern im Bau gelten Sofortmelde- und Ausweispflicht."
    },
    "versicherungen": {
      "checklist": [
        "Betriebshaftpflicht mit Einschluss von Bearbeitungs- und Tätigkeitsschäden sowie Mietsachschäden",
        "Deckungssumme an deine Aufträge anpassen. Größere Auftraggeber schreiben Mindestsummen oft im Vertrag vor",
        "Werkzeug- und Maschinenversicherung (Diebstahl aus dem Fahrzeug prüfen)",
        "Inhaltsversicherung für Werkstatt und Lager",
        "Bauleistungsversicherung bei größeren Projekten (oft schließt sie der Bauherr ab)",
        "Gewährleistung einplanen: Mängelansprüche bei Bauwerken verjähren in fünf Jahren (§ 634a Abs. 1 Nr. 2 BGB)",
        "Mindestens zwei Angebote einholen, Bedingungen vergleichen, nicht nur Preise"
      ],
      "externalLinks": [
        {
          "label": "→ Versicherungs-Basis-Check",
          "url": "/tools/versicherungs-basis-check"
        },
        {
          "label": "Hiscox im Anbietervergleich",
          "url": "/anbieter/hiscox"
        },
        {
          "label": "§ 634a BGB (Verjährung Mängelansprüche)",
          "url": "https://www.gesetze-im-internet.de/bgb/__634a.html"
        }
      ],
      "description": "Eine Betriebshaftpflicht mit Bearbeitungsschäden ist im Handwerk Pflichtprogramm. Mängelansprüche bei Bauwerken laufen fünf Jahre, das gehört in deine Rücklagen- und Versicherungsplanung."
    },
    "einkauf": {
      "extendedNotes": [
        "**Großhandel:** Bei mehreren Großhändlern deines Gewerks Kundenkonten eröffnen (Gewerbenachweis bzw. Handwerkskarte bereithalten) und Preise vergleichen.",
        "**Skonto:** 2 % Skonto bei Zahlung in 10 statt 30 Tagen entspricht hochgerechnet rund 36 % Jahreszins. Wenn die Liquidität reicht, Skonto ziehen.",
        "**Abschläge vom Kunden:** Für erbrachte Teilleistungen kannst du Abschlagszahlungen verlangen (§ 632a BGB). Bei Bauverträgen kannst du eine Sicherheit für deine Vergütung verlangen (§ 650f BGB).",
        "**Innung:** Freiwillige Mitgliedschaft, oft mit Rahmenverträgen, Tarifbindung und Beratung. Beitrag bei der örtlichen Innung erfragen."
      ],
      "externalLinks": [
        {
          "label": "§ 632a BGB (Abschlagszahlungen)",
          "url": "https://www.gesetze-im-internet.de/bgb/__632a.html"
        },
        {
          "label": "§ 650f BGB (Bauhandwerkersicherung)",
          "url": "https://www.gesetze-im-internet.de/bgb/__650f.html"
        }
      ],
      "description": "Eröffne Konten bei mehreren Großhändlern, nutze Skonto und sichere deine Liquidität über Abschlagszahlungen und die Bauhandwerkersicherung."
    }
  },
  "immobilien-gmbh": {
    "strategie": {
      "warning": "Wer Objekte in größerem Umfang kauft und wieder verkauft, verlässt die reine Vermögensverwaltung. Die Rechtsprechung zieht dafür als Anhaltspunkt die Drei-Objekt-Grenze heran: mehr als drei Objekte in engem zeitlichem Zusammenhang (in der Regel fünf Jahre) gekauft bzw. gebaut und verkauft. Dann fällt die erweiterte Kürzung weg und Gewerbesteuer kommt dazu, je nach Hebesatz insgesamt rund 30 % statt 15,825 %.",
      "extendedNotes": [
        "Bestandshalter: kaufen, vermieten, lange halten. Das ist das Modell, für das die erweiterte Kürzung gedacht ist.",
        "Händler oder Bauträger: Für Kauf, Sanierung und Weiterverkauf passt eine normale GmbH ohne erweiterte Kürzung, getrennt von der Bestands-GmbH.",
        "Die 15,825 % sind 15 % Körperschaftsteuer plus 5,5 % Solidaritätszuschlag darauf. Sie gelten für Gewinne in der GmbH. Schüttest du an dich aus, kommt die Steuer auf Dividenden dazu.",
        "Privat gehaltene Immobilien sind nach zehn Jahren steuerfrei verkaufbar (§ 23 EStG). In der GmbH gibt es keine solche Frist, jeder Verkaufsgewinn ist körperschaftsteuerpflichtig. Rechne beide Wege für deinen Plan durch."
      ],
      "externalLinks": [
        {
          "label": "§ 9 GewStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/gewstg/__9.html"
        }
      ]
    },
    "satzung": {
      "checklist": [
        "Unternehmensgegenstand: Verwaltung und Nutzung eigenen Grundbesitzes, ggf. eigenen Kapitalvermögens",
        "Kein Bauträger-, Makler- oder Handelszweck im Gegenstand",
        "Nicht an eine Firma vermieten, an der du als Gesellschafter beteiligt bist: Dient der Grundbesitz ganz oder zum Teil dem Gewerbebetrieb eines Gesellschafters, fällt die erweiterte Kürzung weg (§ 9 Nr. 1 Satz 5 Nr. 1 GewStG)",
        "Keine Betriebsvorrichtungen (z. B. Maschinen, Lastenaufzüge mit Betriebsbezug) mitvermieten",
        "Holding prüfen: Eine Holding-GmbH als Gesellschafterin kann später Anteile mit 95 % Steuerfreiheit verkaufen (§ 8b KStG)"
      ],
      "extendedNotes": [
        "Die Satzung allein sichert die Kürzung nicht. Entscheidend ist, was die GmbH tatsächlich jedes Jahr tut.",
        "Lass den Unternehmensgegenstand vor dem Notartermin von einem Steuerberater lesen. Ändern kostet später einen neuen Notartermin."
      ]
    },
    "gmbh-gruendung": {
      "externalLinks": [
        {
          "label": "Guide: GmbH gründen",
          "url": "/guides/gmbh-gruendung"
        },
        {
          "label": "Guide: Holding gründen",
          "url": "/guides/holding"
        },
        {
          "label": "Tool: Holding-Designer",
          "url": "/cockpit/holding-designer"
        }
      ]
    },
    "finanzierung": {
      "checklist": [
        "Eigenkapital einplanen: Banken verlangen bei GmbHs meist mehr Eigenkapital als bei Privatkäufern, Höhe im Gespräch klären",
        "Persönliche Bürgschaft des Gesellschafters ist bei jungen GmbHs üblich",
        "Unterlagen: Exposé, Mietliste, Mietverträge, Wirtschaftlichkeitsrechnung, Gesellschaftsvertrag, Handelsregisterauszug, Selbstauskunft",
        "Mehrere Banken anfragen: Sparkassen, Volksbanken, Pfandbriefbanken, Vermittlerplattformen",
        "Konditionen vergleichen: Zins, Zinsbindung, Tilgung, Sondertilgung, Bereitstellungszinsen"
      ],
      "description": "Eine junge vermögensverwaltende GmbH bekommt Kredit meist nur mit mehr Eigenkapital und persönlicher Bürgschaft als ein Privatkäufer. Hol mehrere Angebote ein und vergleiche Zins, Zinsbindung und Nebenbedingungen.",
      "extendedNotes": [
        "Die persönliche Bürgschaft hebelt die Haftungsbeschränkung der GmbH für diesen Kredit aus. Rechne das in deine Risikoabwägung ein."
      ]
    },
    "ankauf-prozess": {
      "checklist": [
        "Grundbuchauszug, Baulastenverzeichnis, Altlastenauskunft, Energieausweis prüfen",
        "Mietverträge, Mieterliste, Nebenkostenabrechnungen, Rückstände prüfen",
        "Bei Eigentumswohnungen: Teilungserklärung, Protokolle der Eigentümerversammlungen, Höhe der Erhaltungsrücklage",
        "Kaufvertrag im Namen der GmbH beim Notar, Handelsregisterauszug mitbringen",
        "Grunderwerbsteuer zahlen, danach Eintragung im Grundbuch",
        "Gebäude- und Haftpflichtversicherung übernehmen oder neu abschließen"
      ],
      "description": "Käuferin ist die GmbH, vertreten durch die Geschäftsführung. Nebenkosten: Grunderwerbsteuer je Bundesland zwischen 3,5 % und 6,5 %, Notar und Grundbuch, ggf. Makler.",
      "extendedNotes": [
        "Share Deal statt Kauf der Immobilie: Kauft man Anteile an einer grundbesitzenden Gesellschaft, fällt Grunderwerbsteuer an, wenn innerhalb von zehn Jahren mindestens 90 % der Anteile auf neue Gesellschafter übergehen oder in einer Hand vereinigt werden (§ 1 Abs. 2a, 2b, 3 GrEStG).",
        "Kaufpreisaufteilung: Nur das Gebäude wird abgeschrieben, nicht der Grund und Boden. Leg die Aufteilung im Kaufvertrag plausibel fest. Das BMF bietet dafür eine Arbeitshilfe an."
      ],
      "externalLinks": [
        {
          "label": "§ 1 GrEStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/grestg_1983/__1.html"
        },
        {
          "label": "BMF-Arbeitshilfe Kaufpreisaufteilung",
          "url": "https://www.bundesfinanzministerium.de/Content/DE/Downloads/Steuern/Berechnung-Aufteilung-Grundstueckskaufpreis.html"
        }
      ]
    },
    "buchhaltung-afa": {
      "extendedNotes": [
        "Lineare Gebäude-AfA (§ 7 Abs. 4 EStG): 3 % für Gebäude, die nach dem 31.12.2022 fertiggestellt wurden, 2 % für Fertigstellung 1925 bis 2022, 2,5 % für Fertigstellung vor 1925. Für Betriebsgebäude ohne Wohnzwecke gelten ebenfalls 3 %.",
        "Degressive AfA für neue Wohngebäude: 5 % vom Restwert, wenn mit dem Bau nach dem 30.09.2023 und vor dem 01.10.2029 begonnen wurde (§ 7 Abs. 5a EStG).",
        "Anschaffungsnaher Aufwand: Übersteigen Instandsetzungen in den ersten drei Jahren nach dem Kauf 15 % der Gebäude-Anschaffungskosten (ohne Umsatzsteuer), werden sie zu Herstellungskosten und nur noch abgeschrieben (§ 6 Abs. 1 Nr. 1a EStG).",
        "Erhaltungsaufwand außerhalb dieser Grenze ist sofort abziehbar, wertsteigernde Herstellungskosten werden aktiviert.",
        "Die GmbH bilanziert und muss den Jahresabschluss beim Unternehmensregister offenlegen (§ 325 HGB). Wer das versäumt, riskiert ein Ordnungsgeld (§ 335 HGB)."
      ],
      "description": "Die GmbH bilanziert und schreibt das Gebäude ab: linear 2 % bis 3 % je nach Baujahr, bei neuen Wohngebäuden mit Baubeginn ab Oktober 2023 auch degressiv 5 %. Grund und Boden wird nicht abgeschrieben. Achte auf die 15-%-Grenze für anschaffungsnahen Aufwand.",
      "externalLinks": [
        {
          "label": "§ 7 EStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/estg/__7.html"
        },
        {
          "label": "§ 6 EStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/estg/__6.html"
        },
        {
          "label": "Tool: Abschreibungs-Erklärer",
          "url": "/cockpit/abschreibung"
        }
      ]
    },
    "ek-pruefung": {
      "checklist": [
        "In der Gewerbesteuererklärung die erweiterte Kürzung beantragen (§ 9 Nr. 1 Satz 2 GewStG)",
        "Prüfen, ob die GmbH im ganzen Jahr ausschließlich eigenen Grundbesitz (und ggf. eigenes Kapitalvermögen) verwaltet hat",
        "Stromlieferung aus PV-Anlagen oder Ladestationen: unschädlich, solange diese Einnahmen nicht mehr als 20 % der Mieteinnahmen betragen; Strom aus erneuerbaren Energien nur an Mieter oder ins Netz, nicht an fremde Letztverbraucher (§ 9 Nr. 1 Satz 3 Buchst. b GewStG)",
        "Andere Leistungen direkt an Mieter (z. B. Reinigung, Möblierungsservice): höchstens 5 % der Mieteinnahmen (§ 9 Nr. 1 Satz 3 Buchst. c GewStG)",
        "Bei solchen Nebeneinnahmen: Gewinn aus der Grundstücksverwaltung gesondert ermitteln (§ 9 Nr. 1 Satz 4 GewStG)",
        "Kein Grundbesitz an Firmen eines Gesellschafters vermietet (§ 9 Nr. 1 Satz 5 Nr. 1 GewStG)"
      ],
      "description": "Die erweiterte Kürzung gibt es nur auf Antrag, jedes Jahr neu, und nur, wenn die GmbH im ganzen Jahr ausschließlich eigenen Grundbesitz verwaltet. Seit den Gesetzesänderungen sind Stromlieferungen bis 20 % und andere Mieterleistungen bis 5 % der Mieteinnahmen unschädlich, wenn der Gewinn getrennt ermittelt wird.",
      "extendedNotes": [
        "Ältere Ratgeber sagen, PV-Strom an Mieter sei nur über eine Schwester-GmbH möglich. Das ist überholt, es gilt die 20-%-Grenze mit gesonderter Gewinnermittlung.",
        "Schon eine kleine schädliche Tätigkeit kann die Kürzung für das ganze Jahr kosten. Lass Nebeneinnahmen vor Vertragsabschluss vom Steuerberater prüfen."
      ],
      "externalLinks": [
        {
          "label": "§ 9 GewStG (gesetze-im-internet.de)",
          "url": "https://www.gesetze-im-internet.de/gewstg/__9.html"
        }
      ]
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
        "Suchprofil festlegen: Branche, Region, Größe (Umsatz, Ergebnis, Mitarbeitende), dein Budget inklusive Eigenkapital",
        "Börsen nutzen: nexxt-change (vom Bundeswirtschaftsministerium verantwortet, Inserate kostenlos und anonym), DUB, BIZ-trade",
        "Kaufgesuch selbst inserieren, nicht nur Angebote lesen",
        "IHK- und Handwerkskammer-Nachfolgeberatung ansprechen, dort kennen die Berater Inhaber, die noch nicht inseriert haben",
        "Steuerberater, Banken und Branchenverbände in der Region fragen",
        "Direktansprache von Inhabern ab etwa 60 Jahren in deiner Zielbranche",
        "M&A-Berater bzw. Unternehmensmakler: Honorar und wer ihn bezahlt (Käufer oder Verkäufer) vorher schriftlich klären"
      ],
      "externalLinks": [
        {
          "label": "nexxt-change (Unternehmensbörse)",
          "url": "https://www.nexxt-change.org"
        },
        {
          "label": "DUB Unternehmensbörse",
          "url": "https://www.dub.de"
        },
        {
          "label": "BIZ-trade",
          "url": "https://www.biz-trade.de"
        },
        {
          "label": "IfM Bonn, Unternehmensnachfolgen 2026 bis 2030 (PDF)",
          "url": "https://www.ifm-bonn.org/fileadmin/data/redaktion/publikationen/daten_und_fakten/dokumente/Daten-und-Fakten-37_2025.pdf"
        }
      ],
      "extendedNotes": [
        "Das IfM Bonn schätzt, dass von 2026 bis 2030 etwa 186.000 Familienunternehmen zur Übergabe anstehen, also rund 37.000 pro Jahr. Laut IfM stagniert die Zahl, weil sich bei schwächerer Ertragslage eine Übernahme seltener lohnt.",
        "Viele inserierte Firmen sind sehr klein oder hängen stark am Inhaber. Frag früh: Wer macht den Umsatz, wenn der Inhaber weg ist?",
        "Prüfliste für Berater: Spezialisierung auf deine Größe und Branche, Referenzen aus abgeschlossenen Deals, klares Honorarmodell, Exklusivität und Laufzeit des Mandats."
      ],
      "description": "Über Unternehmensbörsen, Kammern, Steuerberater, Banken oder direkt bei Inhabern. Das IfM Bonn rechnet mit rund 186.000 Übergaben von 2026 bis 2030. Viel Angebot, aber die Qualität schwankt stark."
    },
    "loi": {
      "checklist": [
        "Vertraulichkeitsvereinbarung (NDA) vor Einsicht in Zahlen unterschreiben",
        "Indikativen Kaufpreis als Spanne mit Bewertungsgrundlage nennen (z. B. Vielfaches des bereinigten Ergebnisses)",
        "Exklusivität für einen festen Zeitraum vereinbaren",
        "Vorbehalte festhalten: Due Diligence, Finanzierung, Gremien, ggf. Zustimmung Dritter",
        "Struktur grob festlegen: Share Deal oder Asset Deal, Übergabezeit des Verkäufers",
        "Klarstellen, welche Punkte bindend sind (Vertraulichkeit, Exklusivität, Kosten) und welche nicht",
        "Zugang zu Datenraum und Ansprechpartnern regeln"
      ]
    },
    "due-diligence": {
      "checklist": [
        "Financial DD: 3-Jahres-BWA, Bilanzen, Forderungen, Verbindlichkeiten, EBITDA-Bereinigung",
        "Tax DD: laufende Betriebsprüfung? Latente Steuern? Verlustvorträge?",
        "Steuern bei Asset Deal: Du haftest als Übernehmer für betriebliche Steuern und Steuerabzugsbeträge, die seit Beginn des letzten Kalenderjahrs vor der Übernahme entstanden sind, bis zur Höhe des übernommenen Vermögens (§ 75 AO). Lass dir Unbedenklichkeitsbescheinigungen geben",
        "Legal DD: laufende Verträge, Mietverträge, Arbeitsverträge, IP, Rechtsstreitigkeiten",
        "Commercial DD: Kundenkonzentration (Top-3 < 30 % Umsatz?), Wettbewerb, Marktanteil",
        "HR-DD: Schlüssel-Mitarbeiter, Pensionsverpflichtungen, Tarifverträge",
        "IT-DD: Lizenzen, Cybersecurity-Audit, technische Schulden",
        "Environmental DD bei Industrie: Altlasten-Risiko",
        "Grundbesitz im Share Deal: Gehen mindestens 90 % der Anteile an einer grundbesitzenden Gesellschaft über, fällt Grunderwerbsteuer an (§ 1 GrEStG)"
      ],
      "extendedNotes": [
        "Bei kleinen Firmen machst du die kaufmännische Prüfung oft selbst, Steuern und Recht lässt du prüfen. Ein Festpreis-Angebot für eine eingegrenzte Prüfung ist bei kleinen Deals üblich und gut vergleichbar.",
        "Prüfe die Zahlen gegen Kontoauszüge und Steuerbescheide, nicht nur gegen die BWA.",
        "Rote Flaggen: Umsatz hängt an einem Kunden oder am Inhaber, ungeklärte Betriebsprüfung, Investitionsstau, Altverträge mit Sonderkündigungsrecht beim Inhaberwechsel."
      ]
    },
    "deal-struktur": {
      "extendedNotes": [
        "Asset Deal: Du kaufst einzelne Wirtschaftsgüter und kannst den Kaufpreis abschreiben. Verträge mit Kunden, Lieferanten und Vermietern gehen nur mit deren Zustimmung über.",
        "Arbeitsverhältnisse gehen beim Asset Deal kraft Gesetzes mit über (§ 613a BGB). Die Mitarbeitenden sind vorher in Textform zu unterrichten und können binnen eines Monats nach Zugang schriftlich widersprechen.",
        "Firmenfortführung: Führst du das Geschäft unter der bisherigen Firma weiter, haftest du für alle Geschäftsverbindlichkeiten des früheren Inhabers (§ 25 Abs. 1 HGB). Ein Ausschluss wirkt nur, wenn er im Handelsregister eingetragen oder dem Dritten mitgeteilt wird.",
        "Steuerhaftung beim Asset Deal: § 75 AO, begrenzt auf das übernommene Vermögen.",
        "Share Deal: Du kaufst die Anteile an der GmbH. Alle Verträge, Genehmigungen und Risiken bleiben in der Gesellschaft. Die Abtretung von GmbH-Anteilen braucht einen notariellen Vertrag (§ 15 Abs. 3 und 4 GmbHG).",
        "Verkäufersicht: Ein Privatverkäufer zahlt beim Share Deal nach dem Teileinkünfteverfahren auf 60 % des Gewinns Steuern, eine verkaufende Holding nur auf 5 % (§ 8b KStG). Deshalb wollen Verkäufer meist den Share Deal, Käufer eher den Asset Deal. Der Preis spiegelt diesen Unterschied oft wider."
      ],
      "description": "Asset = einzelne Vermögensgegenstände kaufen (du wählst aus). Share = Anteile an der GmbH/AG kaufen (alles drin, auch Risiken). Steuerliche Konsequenzen massiv unterschiedlich.",
      "externalLinks": [
        {
          "label": "§ 613a BGB",
          "url": "https://www.gesetze-im-internet.de/bgb/__613a.html"
        },
        {
          "label": "§ 25 HGB",
          "url": "https://www.gesetze-im-internet.de/hgb/__25.html"
        },
        {
          "label": "§ 75 AO",
          "url": "https://www.gesetze-im-internet.de/ao_1977/__75.html"
        },
        {
          "label": "§ 15 GmbHG",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        }
      ]
    },
    "finanzierung": {
      "checklist": [
        "Eigenkapital zusammenstellen: Banken erwarten einen eigenen Anteil, Höhe im Gespräch klären",
        "KfW ERP-Förderkredit Gründung und Nachfolge (077): bis 500.000 € je Antragsteller, höchstens 35 % der förderfähigen Kosten, mit Garantie einer Bürgschaftsbank, Antrag über die Hausbank",
        "KfW ERP-Gründerkredit StartGeld (067) für kleinere Vorhaben bis 200.000 €",
        "KfW ERP-Förderkredit KMU (365/366) für größere Vorhaben bis 25 Mio. €, Unternehmensnachfolge ist förderfähig",
        "Bürgschaftsbank des Bundeslandes einbinden, wenn Sicherheiten fehlen",
        "Verkäuferdarlehen: Teil des Kaufpreises wird gestundet und in Raten gezahlt. Zeigt, dass der Verkäufer an die Firma glaubt",
        "Earn-out: Teil des Preises hängt an Ergebnissen der Folgejahre. Kennzahl und Berechnung exakt definieren",
        "Förderkredit mit der Hausbank vor Unterschrift unter den Kaufvertrag besprechen und den Zeitpunkt des Antrags klären"
      ],
      "externalLinks": [
        {
          "label": "KfW ERP-Förderkredit Gründung und Nachfolge (077)",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCndung-und-Nachfolge/F%C3%B6rderprodukte/ERP-F%C3%B6rderkredit-Gr%C3%BCndung-und-Nachfolge-(077)/"
        },
        {
          "label": "KfW ERP-Förderkredit KMU (365/366)",
          "url": "https://www.kfw.de/inlandsfoerderung/Unternehmen/Gr%C3%BCndung-und-Nachfolge/F%C3%B6rderprodukte/ERP-F%C3%B6rderkredit-KMU-(365-366)/"
        },
        {
          "label": "Anbieter: Bürgschaftsbanken",
          "url": "/anbieter/buergschaftsbanken"
        },
        {
          "label": "Anbieter: KfW-Gründerkredit",
          "url": "/anbieter/kfw-gruenderkredit"
        },
        {
          "label": "Tool: Bankgespräch vorbereiten",
          "url": "/cockpit/bankgespraech"
        }
      ],
      "description": "Kaum ein Kauf wird nur mit Eigenkapital bezahlt. Üblich ist ein Mix aus Eigenkapital, Bankkredit mit KfW-Förderung (z. B. ERP-Förderkredit Gründung und Nachfolge bis 500.000 €), Bürgschaftsbank, Verkäuferdarlehen und ggf. Earn-out.",
      "extendedNotes": [
        "Zinsen der KfW-Kredite legt die Hausbank je nach Bonität und Sicherheiten fest. Aktuelle Konditionen stehen auf der jeweiligen KfW-Seite.",
        "Rechne die Kapitaldienstfähigkeit durch: Reicht das Ergebnis der Firma nach deinem eigenen Gehalt für Zins und Tilgung, auch in einem schwächeren Jahr?"
      ]
    },
    "spa": {
      "checklist": [
        "Garantiekatalog: Abschlüsse, Steuern, Eigentum an Anteilen und Vermögen, Verträge, Rechtsstreitigkeiten, IP, Compliance",
        "Haftungshöchstbetrag, Freibetrag (De-minimis) und Verjährung der Garantien verhandeln",
        "Steuerfreistellung für Zeiträume vor dem Stichtag",
        "Kaufpreismechanik: fester Preis (Locked Box) oder Anpassung über Stichtagsbilanz (Closing Accounts)",
        "Wettbewerbsverbot des Verkäufers: Dauer, Gebiet und Gegenstand eng fassen, zu weite Verbote können unwirksam sein",
        "Übergabepflichten des Verkäufers (Einarbeitung, Kundenübergabe) mit Dauer und Vergütung",
        "Vollzugsbedingungen: Finanzierung, Zustimmungen, ggf. Fusionskontrolle",
        "W&I-Versicherung bei größeren Deals prüfen"
      ],
      "description": "Share Deal an einer GmbH: Kaufvertrag und Abtretung müssen notariell beurkundet werden (§ 15 GmbHG). Asset Deal: Schriftform reicht meist, außer es gehören Grundstücke dazu. Der Garantiekatalog ist das zentrale Verhandlungsfeld.",
      "extendedNotes": [
        "Notarkosten richten sich nach dem Gerichts- und Notarkostengesetz (GNotKG) und dem Geschäftswert, nicht nach einem festen Prozentsatz. Lass dir vorab eine Kostenschätzung geben.",
        "Fusionskontrolle beim Bundeskartellamt nur bei großen Fällen: weltweit mehr als 500 Mio. € Umsatz aller Beteiligten und im Inland ein Beteiligter über 50 Mio. € und ein anderer über 17,5 Mio. € (§ 35 GWB). Für typische Nachfolgen spielt das keine Rolle."
      ],
      "externalLinks": [
        {
          "label": "§ 15 GmbHG",
          "url": "https://www.gesetze-im-internet.de/gmbhg/__15.html"
        },
        {
          "label": "§ 35 GWB",
          "url": "https://www.gesetze-im-internet.de/gwb/__35.html"
        }
      ]
    },
    "closing-100tage": {
      "checklist": [
        "Closing-Memo: alle CPs erfüllt, Übergabe-Bilanz, Stichtags-Inventur",
        "Neue Geschäftsführung im Handelsregister anmelden, neue Gesellschafterliste über den Notar einreichen lassen",
        "Bankkonten und Vollmachten umstellen",
        "Kommunikation: Mitarbeiter (Tag 1!), Kunden (Top-20 persönlich), Lieferanten",
        "Verkäufer-Übergabezeit fixieren (3-12 Monate, oft als Berater)",
        "100-Tage-Plan: 5 Quick Wins identifizieren, keine Großumbauten in Phase 1",
        "Monats-Reporting ab Tag 1, Cashflow eng monitoren",
        "Beim Asset Deal: Gewerbe ummelden, Finanzamt informieren, Versicherungen und Verträge umschreiben"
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
        "Zielkunde in einem Satz beschreiben (wer, welches Problem, welcher Anlass)",
        "Bezahlte Stunden pro Woche realistisch planen, Vorbereitung und Nachbereitung einrechnen",
        "Stundensatz aus Zielgewinn, Kosten, Steuern und bezahlten Stunden ableiten",
        "Format festlegen: Einzelsitzung, Paket über mehrere Wochen, Sprechstunde per Mail",
        "Pakete mit Videos, Workbooks oder Lektionen machen aus Coaching schnell Lernstoff. Dann FernUSG-Schritt beachten"
      ],
      "externalLinks": [
        {
          "label": "→ Stundensatz-Rechner",
          "url": "/tools/stundensatz-rechner"
        }
      ]
    },
    "booking-vertrag": {
      "checklist": [
        "Buchungstool: Calendly (Standard 10 $/Nutzer/Monat, Stand 12/2026), Cal.com, Zeeg, Acuity, TidyCal",
        "Puffer zwischen Terminen und Absagefrist im Tool einstellen",
        "Vertrag mit: Leistungsbeschreibung (individuelle Beratung, keine Lehrgangsinhalte), Vergütung, Termine und Absagen, Vertraulichkeit, Haftung, Kündigung",
        "Bei Verbrauchern: Widerrufsbelehrung und Zustimmung zum vorzeitigen Beginn (§ 356 Abs. 5 BGB), Widerrufsfunktion bei Online-Buchung (§ 356a BGB)",
        "Digitale Unterschrift über PandaDoc, DocuSign, Yousign oder Skribble",
        "Zahlung: Rechnung mit Vorkasse für Pakete oder Zahlung beim Buchen über Stripe",
        "Auftragsverarbeitungsvertrag mit Buchungstool und Videotool abschließen"
      ],
      "externalLinks": [
        {
          "label": "Calendly im Anbietervergleich",
          "url": "/anbieter/calendly"
        },
        {
          "label": "Cal.com im Anbietervergleich",
          "url": "/anbieter/cal-com"
        },
        {
          "label": "Zeeg im Anbietervergleich",
          "url": "/anbieter/zeeg"
        },
        {
          "label": "Acuity Scheduling im Anbietervergleich",
          "url": "/anbieter/acuity-scheduling"
        },
        {
          "label": "PandaDoc im Anbietervergleich",
          "url": "/anbieter/pandadoc"
        },
        {
          "label": "Yousign im Anbietervergleich",
          "url": "/anbieter/yousign"
        },
        {
          "label": "Skribble im Anbietervergleich",
          "url": "/anbieter/skribble"
        }
      ]
    },
    "fernusg-safe": {
      "checklist": [
        "Leistungsbeschreibung aufschreiben: Welche Inhalte, in welcher Form (Video, Skript, Live-Call, 1:1), mit welchem Stundenanteil?",
        "Asynchron vs. synchron zählen: Videos, Skripte und aufgezeichnete Calls sind asynchron. Überwiegen sie, liegt räumliche Trennung vor",
        "Schwerpunkt prüfen: Vermittelst du standardisiertes Wissen (Module, Lektionen, Workbook) oder berätst du individuell zu der Lage des Kunden?",
        "Fragerecht prüfen: Darf der Kunde laut Vertrag oder Programmbeschreibung Fragen zum Stoff stellen? Dann liegt Lernerfolgskontrolle vor",
        "Kein Ausweg über B2B: Das FernUSG gilt auch gegenüber Unternehmern",
        "Ergebnis unklar? Vor dem Verkauf die ZFU fragen oder die Zulassung beantragen. Die ZFU-FAQ beschreibt die Abgrenzung ausführlich",
        "Bestehende Programme ohne Zulassung: mit einem Anwalt für Fernunterrichtsrecht klären, wie du laufende Verträge und neue Verkäufe behandelst"
      ],
      "externalLinks": [
        {
          "label": "ZFU: Zulassung und Gebührenrechner",
          "url": "https://zfu.de/veranstaltende/zulassung"
        },
        {
          "label": "ZFU: FAQ zur Zulassungspflicht",
          "url": "https://zfu.de/veranstaltende/faq"
        },
        {
          "label": "FernUSG im Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        },
        {
          "label": "BGH III ZR 109/24 (FernUSG auch B2B)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2024/III_ZR_109-24.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 137/25 (Live-Online ist keine räumliche Trennung)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR_137-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 80/25 (Coaching: Einzelfall, Schwerpunkt)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR__80-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "→ FernUSG im Detail (Coach-Setup)",
          "url": "/playbook/coach-experte-setup"
        }
      ],
      "extendedNotes": [
        "**Gutes Zeichen:** Reines 1:1-Coaching live per Video ohne Aufzeichnungen, ohne Module und mit individueller Beratung zur Lage des Kunden. Synchrone Kommunikation in beide Richtungen gilt nach dem BGH nicht als räumliche Trennung (III ZR 137/25), und der Schwerpunkt liegt auf persönlicher Begleitung (III ZR 80/25).",
        "**Warnzeichen:** Programmname wie „Ausbildung“ oder „Masterclass“, Videomodule, Workbooks, aufgezeichnete Calls zum Abruf, Abschlusszertifikat. Dann kann auch ein 1:1-Angebot Fernunterricht sein.",
        "**Kein Ausweg über B2B:** Auch gegenüber Selbstständigen und Unternehmen gilt das FernUSG (III ZR 109/24).",
        "**Im Zweifel:** ZFU fragen oder Zulassung beantragen. Gebühr laut ZFU-Gebührenrechner 150 % des Lehrgangspreises, mindestens 1.050 €."
      ]
    },
    "rechtsform-1on1": {
      "checklist": [
        "Unterrichtende Tätigkeit ist freiberuflich (§ 18 Abs. 1 Nr. 1 EStG). Live-Unterricht, Seminare und individuelles Coaching mit Lehrcharakter können darunter fallen",
        "Verkauf standardisierter Produkte (fertige Videokurse, Vorlagen, Memberships ohne eigenen Unterricht) ordnet das Finanzamt oft als Gewerbe ein",
        "Mischtätigkeit: Gewerbliche Einnahmen können freiberufliche Einnahmen einer Personengesellschaft infizieren (Abfärbung). Getrennte Buchführung oder getrennte Einheiten mit dem Steuerberater besprechen",
        "Einordnung nicht raten: im Fragebogen zur steuerlichen Erfassung die Tätigkeit genau beschreiben, bei Zweifel verbindliche Auskunft beim Finanzamt beantragen (gebührenpflichtig, Gebühr nach Gegenstandswert)",
        "Kleinunternehmerregelung: steuerfrei, wenn der Umsatz im Vorjahr 25.000 € nicht überschritten hat und im laufenden Jahr 100.000 € nicht überschreitet (§ 19 Abs. 1 UStG)",
        "Kurse zum Abruf an Verbraucher in anderen EU-Ländern: Elektronische Dienstleistungen werden im Land des Kunden versteuert, sobald deine EU-Auslandsumsätze dieser Art 10.000 € im Jahr übersteigen (§ 3a Abs. 5 UStG), Abwicklung über OSS. Ein Reseller übernimmt das für dich",
        "Gesundheits- und Psycho-Themen: Wer Krankheiten oder psychische Störungen feststellt, heilt oder lindert, braucht eine Heilpraktiker- oder Approbationserlaubnis (§ 1 HeilprG). Coaching ohne Erlaubnis bleibt bei Gesunden"
      ],
      "externalLinks": [
        {
          "label": "§ 18 EStG (freiberufliche Tätigkeit)",
          "url": "https://www.gesetze-im-internet.de/estg/__18.html"
        },
        {
          "label": "§ 19 UStG (Kleinunternehmer)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__19.html"
        },
        {
          "label": "→ Gewerbe oder freier Beruf? Gewerbe-Check",
          "url": "/tools/gewerbe-check"
        },
        {
          "label": "→ Rechtsform-Wizard",
          "url": "/tools/rechtsform-wizard"
        },
        {
          "label": "→ Freiberufler anmelden",
          "url": "/playbook/freiberufler-anmelden"
        },
        {
          "label": "→ ELSTER-Fragebogen ausfüllen",
          "url": "/playbook/elster-fse-fillout"
        }
      ],
      "description": "Ob dein 1:1-Coaching freiberuflich oder gewerblich ist, hängt an der Tätigkeit. Beschreib sie im Fragebogen zur steuerlichen Erfassung genau und prüf die Kleinunternehmerregelung (25.000 € Vorjahr, 100.000 € laufendes Jahr)."
    },
    "skalierung-1on1": {
      "externalLinks": [
        {
          "label": "→ Track Gruppenprogramm",
          "url": "/playbook/coach-group-mastermind"
        },
        {
          "label": "→ Track Online-Kurs",
          "url": "/playbook/coach-online-course"
        },
        {
          "label": "→ Track Membership",
          "url": "/playbook/coach-membership"
        }
      ],
      "extendedNotes": [
        "**Grenze von 1:1:** Mehr Einnahmen gehen nur über höhere Preise oder mehr Stunden.",
        "**Gruppe:** Mehrere Kunden pro Termin. Live ohne Aufzeichnungen bleibt die FernUSG-Frage überschaubar.",
        "**Kurs:** Skaliert ohne deine Zeit, braucht aber fast immer eine ZFU-Zulassung.",
        "**Membership:** Laufende Einnahmen, dafür Content- und Community-Pflege jede Woche."
      ],
      "description": "Wer über 1:1 hinaus wachsen will, geht in Gruppenprogramme, Kurse oder Memberships. Jedes Format verändert die FernUSG-Frage, prüf sie vor dem Umbau."
    }
  },
  "coach-group-mastermind": {
    "format-pricing": {
      "checklist": [
        "Format festlegen: Laufzeit, Gruppengröße, Anzahl Live-Termine, Einzeltermine, Community",
        "Mastermind (Austausch unter Gleichgesinnten, Moderation) oder Gruppencoaching mit Lehrinhalten? Das ist auch die FernUSG-Frage",
        "Preis aus Kosten, Zeitaufwand und Gruppengröße rechnen; Ausfallquote einplanen",
        "Ratenzahlung: Gesamtpreis angeben. Bei zugelassenem Fernunterricht kann der Teilnehmer nach § 5 FernUSG kündigen, erstmals zum Ende des ersten Halbjahres",
        "Bewerbungsprozess, damit die Gruppe zusammenpasst"
      ],
      "externalLinks": [
        {
          "label": "→ Stundensatz-Rechner",
          "url": "/tools/stundensatz-rechner"
        }
      ]
    },
    "fernusg-group": {
      "checklist": [
        "Leistungsbeschreibung aufschreiben: Welche Inhalte, in welcher Form (Video, Skript, Live-Call, 1:1), mit welchem Stundenanteil?",
        "Asynchron vs. synchron zählen: Videos, Skripte und aufgezeichnete Calls sind asynchron. Überwiegen sie, liegt räumliche Trennung vor",
        "Schwerpunkt prüfen: Vermittelst du standardisiertes Wissen (Module, Lektionen, Workbook) oder berätst du individuell zu der Lage des Kunden?",
        "Fragerecht prüfen: Darf der Kunde laut Vertrag oder Programmbeschreibung Fragen zum Stoff stellen? Dann liegt Lernerfolgskontrolle vor",
        "Kein Ausweg über B2B: Das FernUSG gilt auch gegenüber Unternehmern",
        "Ergebnis unklar? Vor dem Verkauf die ZFU fragen oder die Zulassung beantragen. Die ZFU-FAQ beschreibt die Abgrenzung ausführlich",
        "Bestehende Programme ohne Zulassung: mit einem Anwalt für Fernunterrichtsrecht klären, wie du laufende Verträge und neue Verkäufe behandelst"
      ],
      "externalLinks": [
        {
          "label": "ZFU: Zulassung und Gebührenrechner",
          "url": "https://zfu.de/veranstaltende/zulassung"
        },
        {
          "label": "ZFU: FAQ zur Zulassungspflicht",
          "url": "https://zfu.de/veranstaltende/faq"
        },
        {
          "label": "FernUSG im Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        },
        {
          "label": "BGH III ZR 109/24 (FernUSG auch B2B)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2024/III_ZR_109-24.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 137/25 (Live-Online ist keine räumliche Trennung)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR_137-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 80/25 (Coaching: Einzelfall, Schwerpunkt)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR__80-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "→ FernUSG im Detail (Coach-Setup)",
          "url": "/playbook/coach-experte-setup"
        }
      ],
      "warning": "Gruppenprogramme mit Modulen, Workbooks und aufgezeichneten Calls sind der typische Fall, den der BGH 2025 und 2026 als Fernunterricht eingestuft hat. Ohne Zulassung sind die Verträge nichtig, auch mit Selbstständigen und Unternehmen.",
      "extendedNotes": [
        "**Was Fernunterricht ist (§ 1 Abs. 1 FernUSG):** entgeltliche Vermittlung von Kenntnissen und Fähigkeiten auf Vertragsbasis, bei der Lehrender und Lernender „ausschließlich oder überwiegend räumlich getrennt“ sind und der Lehrende den Lernerfolg überwacht. Fehlt die Zulassung, ist der Vertrag nichtig (§ 7 Abs. 1).",
        "**Auch B2B:** Das Gesetz gilt nicht nur für Verbraucher, sondern auch für Unternehmer (BGH, Urteil vom 12.06.2025, III ZR 109/24). Eine Klausel „Kunde bestätigt Unternehmerstatus“ schützt also nicht.",
        "**Lernerfolgskontrolle reicht schnell:** Der BGH legt das Merkmal weit aus. Es genügt, wenn der Teilnehmer nach dem Vertrag Fragen zum Stoff stellen darf, etwa in Online-Meetings, per Mail oder in einer Gruppe (III ZR 109/24).",
        "**Live-Calls zählen nicht als Trennung, Aufzeichnungen schon:** Synchrone Online-Kommunikation in beide Richtungen, bei der man wie im Präsenzunterricht ohne Aufwand Kontakt zum Lehrenden aufnehmen kann, gilt nicht als räumlich getrennt (BGH, Urteil vom 05.02.2026, III ZR 137/25). Live-Termine, die aufgezeichnet und zum späteren Abruf bereitgestellt werden, behandelt der BGH dagegen als asynchronen Unterricht (III ZR 109/24). Entscheidend ist, ob asynchrone Anteile (Videos, Aufzeichnungen, Skripte) überwiegen.",
        "**Coaching oder Kurs?** Ob ein Coaching- oder Mentoring-Angebot unter das FernUSG fällt, entscheidet der Einzelfall: Liegt der Schwerpunkt auf Wissensvermittlung oder auf individueller, persönlicher Beratung und Begleitung (BGH, Urteil vom 15.01.2026, III ZR 80/25)? Themenbasierte „Coaching Calls“ zu den Videomodulen zählen als Wissensvermittlung (BGH, Urteil vom 02.10.2025, III ZR 173/24).",
        "**Verfassungsgemäß:** Der BGH sieht keinen Grund, Zulassungspflicht und Nichtigkeitsfolge dem Bundesverfassungsgericht vorzulegen (BGH, Urteil vom 05.02.2026, III ZR 74/25).",
        "**Folgen bei fehlender Zulassung:** Vertrag nichtig, gezahltes Geld kann zurückgefordert werden. Einen Wertersatz für deine Leistung bekommst du nur, wenn du darlegen kannst, welche übliche Vergütung der Teilnehmer erspart hat, und höchstens bis zum vereinbarten Preis (III ZR 109/24). Dazu Bußgeld bis 10.000 € (§ 21 FernUSG).",
        "**Format ohne Zulassung, wenn es passt:** Live-Gruppentermine mit Austausch in beide Richtungen, keine Aufzeichnungen zum Abruf, keine Videomodule und Workbooks als Kern, Schwerpunkt auf der individuellen Lage der Teilnehmer. Ob dein Programm darunter fällt, bleibt Einzelfallfrage.",
        "**Format mit Zulassung:** Willst du Videos, Aufzeichnungen und Workbooks, beantrag die Zulassung, bevor du verkaufst.",
        "**Gebühr (Gebührenrechner der ZFU, Tarifstelle 13.2 AVerwGebO NRW, Stand 12/2026):** Zulassung 150 % des Lehrgangspreises, mindestens 1.050 €; bei einem Lehrgangspreis unter 100 € 262,50 €, unter 250 € 525 €. Vorläufige Zulassung: das Zweifache des Lehrgangspreises. Registrierung eines Hobby-Lehrgangs: 100 €. Wesentliche Änderung: die Hälfte der Neuzulassung, mindestens 525 €.",
        "**Dauer:** Entscheidet die ZFU nicht innerhalb von drei Monaten, gilt die Zulassung als erteilt (§ 12a Abs. 2 FernUSG). Die Frist läuft erst, wenn die Unterlagen vollständig und widerspruchsfrei sind.",
        "**Was die ZFU prüft:** Eignung des Lehrgangs für das Lehrgangsziel, Informationsmaterial für Interessenten (§ 16 FernUSG) und Vertragsbedingungen (§ 12 Abs. 2).",
        "**Hobby-Lehrgänge:** Kurse, die ausschließlich der Freizeitgestaltung oder Unterhaltung dienen, brauchen keine Zulassung, müssen aber angezeigt werden (§ 12 Abs. 1 Satz 3 und 4 FernUSG). Sobald Teilnehmer damit Geld verdienen sollen, ist es kein Hobby-Lehrgang mehr.",
        "**Kündigung durch Teilnehmer:** Bei zugelassenem Fernunterricht kann der Teilnehmer erstmals zum Ende des ersten Halbjahres mit sechs Wochen Frist kündigen, danach jederzeit mit drei Monaten Frist (§ 5 Abs. 1 FernUSG). Das gehört in deine Preis- und Ratenplanung."
      ]
    },
    "community-platform": {
      "checklist": [
        "Skool (Stand 12/2026): Hobby 9 $/Monat + 10 % Transaktionsgebühr, Pro 99 $/Monat + 2,9 %",
        "Circle (Stand 12/2026): Professional 89 $/Monat + 2 % Transaktionsgebühr, Business 199 $/Monat + 1 %",
        "Mighty Networks (Stand 12/2026): Starter 95 $/Monat bei monatlicher Zahlung",
        "Discord: kostenlos, Bezahlung und Zugangssteuerung über ein externes Tool",
        "Kursplattformen mit Community-Bereich (ablefy, Kajabi) prüfen, wenn du sowieso dort verkaufst",
        "Datenschutz: AVV mit der Plattform, Hinweis in der Datenschutzerklärung",
        "Aufbau: Begrüßung, Regeln, Fragen, Erfolge. Wenige Kanäle reichen"
      ],
      "externalLinks": [
        {
          "label": "Skool: Preise",
          "url": "https://www.skool.com/pricing"
        },
        {
          "label": "Circle: Preise",
          "url": "https://circle.so/pricing"
        },
        {
          "label": "Mighty Networks: Preise",
          "url": "https://www.mightynetworks.com/pricing"
        },
        {
          "label": "Skool im Anbietervergleich",
          "url": "/anbieter/skool"
        },
        {
          "label": "Circle im Anbietervergleich",
          "url": "/anbieter/circle"
        },
        {
          "label": "Mighty Networks im Anbietervergleich",
          "url": "/anbieter/mighty-networks"
        },
        {
          "label": "Discord im Anbietervergleich",
          "url": "/anbieter/discord-community"
        }
      ]
    },
    "launch-sales": {
      "checklist": [
        "Warteliste vor dem Start aufbauen",
        "Info-Webinar oder Beratungsgespräch mit klarer Leistungsbeschreibung",
        "Bewerbungsformular (Typeform, Tally) vor teuren Programmen",
        "Vertrag vor Zahlung: Leistungsumfang, Termine, Aufzeichnungen ja/nein, Kündigung, Widerruf",
        "Fester Anmeldeschluss nur, wenn er wirklich gilt. Erfundene Knappheit ist irreführend",
        "Zahlungen über Reseller-Plattform oder eigenen Checkout mit Rechnung"
      ],
      "externalLinks": [
        {
          "label": "Typeform im Anbietervergleich",
          "url": "/anbieter/typeform"
        },
        {
          "label": "Tally im Anbietervergleich",
          "url": "/anbieter/tally-so"
        },
        {
          "label": "KlickTipp im Anbietervergleich",
          "url": "/anbieter/klicktipp"
        },
        {
          "label": "→ E-Mail-Marketing-Stack",
          "url": "/playbook/email-marketing-stack"
        }
      ],
      "description": "Gruppenprogramme füllst du über Warteliste, Info-Webinar und Gespräche. Beschreib im Vertrag genau, was live passiert und ob es Aufzeichnungen gibt. Diese Angabe entscheidet mit über die FernUSG-Frage."
    },
    "delivery-cadence": {
      "checklist": [
        "Fester Rhythmus für Live-Termine, im Vertrag beschrieben",
        "Aufzeichnungen nur bewusst anbieten (FernUSG-Folgen siehe oben)",
        "Einzeltermine für die individuelle Lage jedes Teilnehmers",
        "Zwischenstand nach der Hälfte der Laufzeit mit jedem Teilnehmer",
        "Erfolge der Teilnehmer nur mit Einwilligung öffentlich nutzen",
        "Abschluss mit Feedback und Angebot für das nächste Programm"
      ],
      "description": "Ein fester Rhythmus aus Live-Terminen, Einzelgesprächen und Community hält die Gruppe zusammen. Aufzeichnungen sind bequem, ändern aber die FernUSG-Einordnung."
    }
  },
  "coach-online-course": {
    "fernusg-pflicht": {
      "checklist": [
        "Leistungsbeschreibung aufschreiben: Welche Inhalte, in welcher Form (Video, Skript, Live-Call, 1:1), mit welchem Stundenanteil?",
        "Asynchron vs. synchron zählen: Videos, Skripte und aufgezeichnete Calls sind asynchron. Überwiegen sie, liegt räumliche Trennung vor",
        "Schwerpunkt prüfen: Vermittelst du standardisiertes Wissen (Module, Lektionen, Workbook) oder berätst du individuell zu der Lage des Kunden?",
        "Fragerecht prüfen: Darf der Kunde laut Vertrag oder Programmbeschreibung Fragen zum Stoff stellen? Dann liegt Lernerfolgskontrolle vor",
        "Kein Ausweg über B2B: Das FernUSG gilt auch gegenüber Unternehmern",
        "Ergebnis unklar? Vor dem Verkauf die ZFU fragen oder die Zulassung beantragen. Die ZFU-FAQ beschreibt die Abgrenzung ausführlich",
        "Bestehende Programme ohne Zulassung: mit einem Anwalt für Fernunterrichtsrecht klären, wie du laufende Verträge und neue Verkäufe behandelst",
        "Antrag bei der ZFU (zfu.de) mit Lehrgangsmaterial, Vertragsbedingungen und Informationsmaterial vorbereiten",
        "Erst nach Zulassung verkaufen; bis dahin nur Warteliste ohne Vertrag"
      ],
      "externalLinks": [
        {
          "label": "ZFU: Zulassung und Gebührenrechner",
          "url": "https://zfu.de/veranstaltende/zulassung"
        },
        {
          "label": "ZFU: FAQ zur Zulassungspflicht",
          "url": "https://zfu.de/veranstaltende/faq"
        },
        {
          "label": "FernUSG im Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        },
        {
          "label": "BGH III ZR 109/24 (FernUSG auch B2B)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2024/III_ZR_109-24.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 137/25 (Live-Online ist keine räumliche Trennung)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR_137-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 80/25 (Coaching: Einzelfall, Schwerpunkt)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR__80-25.pdf?__blob=publicationFile&v=1"
        }
      ],
      "warning": "Ein Selbstlernkurs mit Videos und einer Fragemöglichkeit (Community, Mail, Q&A-Call) ist der klassische Fernunterricht. Ohne Zulassung sind die Verträge nichtig, auch gegenüber Unternehmern. Ein reiner Videokurs ohne jede Lernerfolgskontrolle ist kein Fernunterricht, verkauft sich aber oft schlechter.",
      "extendedNotes": [
        "**Was Fernunterricht ist (§ 1 Abs. 1 FernUSG):** entgeltliche Vermittlung von Kenntnissen und Fähigkeiten auf Vertragsbasis, bei der Lehrender und Lernender „ausschließlich oder überwiegend räumlich getrennt“ sind und der Lehrende den Lernerfolg überwacht. Fehlt die Zulassung, ist der Vertrag nichtig (§ 7 Abs. 1).",
        "**Auch B2B:** Das Gesetz gilt nicht nur für Verbraucher, sondern auch für Unternehmer (BGH, Urteil vom 12.06.2025, III ZR 109/24). Eine Klausel „Kunde bestätigt Unternehmerstatus“ schützt also nicht.",
        "**Lernerfolgskontrolle reicht schnell:** Der BGH legt das Merkmal weit aus. Es genügt, wenn der Teilnehmer nach dem Vertrag Fragen zum Stoff stellen darf, etwa in Online-Meetings, per Mail oder in einer Gruppe (III ZR 109/24).",
        "**Live-Calls zählen nicht als Trennung, Aufzeichnungen schon:** Synchrone Online-Kommunikation in beide Richtungen, bei der man wie im Präsenzunterricht ohne Aufwand Kontakt zum Lehrenden aufnehmen kann, gilt nicht als räumlich getrennt (BGH, Urteil vom 05.02.2026, III ZR 137/25). Live-Termine, die aufgezeichnet und zum späteren Abruf bereitgestellt werden, behandelt der BGH dagegen als asynchronen Unterricht (III ZR 109/24). Entscheidend ist, ob asynchrone Anteile (Videos, Aufzeichnungen, Skripte) überwiegen.",
        "**Coaching oder Kurs?** Ob ein Coaching- oder Mentoring-Angebot unter das FernUSG fällt, entscheidet der Einzelfall: Liegt der Schwerpunkt auf Wissensvermittlung oder auf individueller, persönlicher Beratung und Begleitung (BGH, Urteil vom 15.01.2026, III ZR 80/25)? Themenbasierte „Coaching Calls“ zu den Videomodulen zählen als Wissensvermittlung (BGH, Urteil vom 02.10.2025, III ZR 173/24).",
        "**Verfassungsgemäß:** Der BGH sieht keinen Grund, Zulassungspflicht und Nichtigkeitsfolge dem Bundesverfassungsgericht vorzulegen (BGH, Urteil vom 05.02.2026, III ZR 74/25).",
        "**Folgen bei fehlender Zulassung:** Vertrag nichtig, gezahltes Geld kann zurückgefordert werden. Einen Wertersatz für deine Leistung bekommst du nur, wenn du darlegen kannst, welche übliche Vergütung der Teilnehmer erspart hat, und höchstens bis zum vereinbarten Preis (III ZR 109/24). Dazu Bußgeld bis 10.000 € (§ 21 FernUSG).",
        "**Gebühr (Gebührenrechner der ZFU, Tarifstelle 13.2 AVerwGebO NRW, Stand 12/2026):** Zulassung 150 % des Lehrgangspreises, mindestens 1.050 €; bei einem Lehrgangspreis unter 100 € 262,50 €, unter 250 € 525 €. Vorläufige Zulassung: das Zweifache des Lehrgangspreises. Registrierung eines Hobby-Lehrgangs: 100 €. Wesentliche Änderung: die Hälfte der Neuzulassung, mindestens 525 €.",
        "**Dauer:** Entscheidet die ZFU nicht innerhalb von drei Monaten, gilt die Zulassung als erteilt (§ 12a Abs. 2 FernUSG). Die Frist läuft erst, wenn die Unterlagen vollständig und widerspruchsfrei sind.",
        "**Was die ZFU prüft:** Eignung des Lehrgangs für das Lehrgangsziel, Informationsmaterial für Interessenten (§ 16 FernUSG) und Vertragsbedingungen (§ 12 Abs. 2).",
        "**Hobby-Lehrgänge:** Kurse, die ausschließlich der Freizeitgestaltung oder Unterhaltung dienen, brauchen keine Zulassung, müssen aber angezeigt werden (§ 12 Abs. 1 Satz 3 und 4 FernUSG). Sobald Teilnehmer damit Geld verdienen sollen, ist es kein Hobby-Lehrgang mehr.",
        "**Kündigung durch Teilnehmer:** Bei zugelassenem Fernunterricht kann der Teilnehmer erstmals zum Ende des ersten Halbjahres mit sechs Wochen Frist kündigen, danach jederzeit mit drei Monaten Frist (§ 5 Abs. 1 FernUSG). Das gehört in deine Preis- und Ratenplanung."
      ]
    },
    "plattform-wahl": {
      "checklist": [
        "ablefy (früher elopage, Stand 12/2026): Plan ab 27 €/Monat plus 2,7 % + 0,50 € je Zahlung; Reseller-Modell gegen Aufpreis (+2,5 % + 1,00 €), dann ist ablefy Vertragspartner deiner Käufer und übernimmt Rechnung, Steuer und Mahnwesen",
        "Digistore24 (Stand 12/2026): keine Grundgebühr, ab 5 % + 1 € je Verkauf (5–7,9 % je nach Jahresumsatz auf den Preisanteil bis 400 €, darüber 4,9 %), arbeitet als Wiederverkäufer",
        "CopeCart: deutsche Reseller-Plattform ohne Fixkosten, Gebühren je Verkauf auf der Anbieterseite prüfen",
        "Kajabi (Stand 12/2026): Basic 179 $/Monat bzw. 143 $/Monat bei Jahreszahlung, keine Umsatzbeteiligung, zuzüglich Zahlungsgebühren. Du verkaufst selbst und kümmerst dich um Rechnungen und EU-Umsatzsteuer",
        "Teachable, Thinkific, Podia: internationale Kursplattformen, Preise in US-Dollar, Rechnungen und deutsche Pflichtangaben selbst prüfen",
        "Reseller oder Eigenverkauf? Beim Reseller verkauft die Plattform an deinen Kunden und rechnet mit dir per Gutschrift ab. Das spart dir Rechnungs- und OSS-Aufwand, kostet aber Prozent je Verkauf",
        "Vor der Wahl testen: Checkout auf dem Handy, Ratenzahlung, Gutscheine, Affiliate-Programm, Export deiner Kundendaten bei Kündigung"
      ],
      "externalLinks": [
        {
          "label": "ablefy: Preise",
          "url": "https://ablefy.io/preise"
        },
        {
          "label": "ablefy im Anbietervergleich",
          "url": "/anbieter/ablefy-elopage"
        },
        {
          "label": "Digistore24: Preise",
          "url": "https://www.digistore24.com/de/preise"
        },
        {
          "label": "Digistore24 im Anbietervergleich",
          "url": "/anbieter/digistore24"
        },
        {
          "label": "CopeCart im Anbietervergleich",
          "url": "/anbieter/copecart"
        },
        {
          "label": "Kajabi im Anbietervergleich",
          "url": "/anbieter/kajabi"
        },
        {
          "label": "Teachable im Anbietervergleich",
          "url": "/anbieter/teachable"
        },
        {
          "label": "Podia im Anbietervergleich",
          "url": "/anbieter/podia"
        }
      ]
    },
    "kurs-aufbau": {
      "checklist": [
        "Lernziel je Modul in einem Satz",
        "Kurze Lektionen mit einer Aufgabe pro Lektion",
        "Arbeitsmaterial (Vorlagen, Checklisten) als PDF",
        "Fragen-Kanal festlegen. Achtung: Das Fragerecht macht den Kurs zum Fernunterricht, siehe Schritt 1",
        "Technik: ordentliches Mikrofon ist wichtiger als Kamera; Bildschirmaufnahmen mit Loom oder Descript",
        "Musik, Bilder und Schriften nur mit Lizenz",
        "Barrierearm: Untertitel und Transkripte"
      ],
      "externalLinks": [
        {
          "label": "Loom im Anbietervergleich",
          "url": "/anbieter/loom"
        },
        {
          "label": "Descript im Anbietervergleich",
          "url": "/anbieter/descript"
        },
        {
          "label": "Riverside im Anbietervergleich",
          "url": "/anbieter/riverside-fm"
        }
      ]
    },
    "agb-widerruf": {
      "checklist": [
        "Verbraucher haben 14 Tage Widerrufsrecht. Ohne korrekte Belehrung verlängert es sich auf bis zu zwölf Monate und 14 Tage (§ 356 Abs. 3 und 4 BGB)",
        "Digitale Inhalte (z. B. Videokurs zum Abruf): Widerrufsrecht erlischt nur, wenn der Kunde ausdrücklich zustimmt, dass du vor Fristablauf beginnst, bestätigt, dass er dadurch sein Widerrufsrecht verliert, und du ihm eine Bestätigung nach § 312f BGB schickst (§ 356 Abs. 6 BGB)",
        "Dienstleistungen (Live-Coaching): Das Widerrufsrecht erlischt erst mit vollständiger Erbringung, wenn der Kunde dem vorzeitigen Beginn zugestimmt hat (§ 356 Abs. 5 BGB). Bei einem Widerruf mittendrin schuldet er Wertersatz für das bereits Erbrachte",
        "Neu im BGB: Bei Online-Verträgen brauchst du eine Widerrufsfunktion mit der Beschriftung „Vertrag widerrufen“ oder gleichbedeutend, während der Widerrufsfrist ständig verfügbar (§ 356a BGB)",
        "Abos und Memberships: Kündigungsbutton nach § 312k BGB auf der Website",
        "Gilt das FernUSG, gelten zusätzlich dessen Vertragsregeln (Informationspflichten, Kündigung nach § 5)",
        "Impressum, Datenschutzerklärung, Auftragsverarbeitungsvertrag (AVV) mit Kursplattform, Mail-Tool und Zahlungsanbieter",
        "Rechtstexte nicht kopieren: Abo-Dienste wie IT-Recht Kanzlei, eRecht24 oder Händlerbund liefern Vorlagen und Updates"
      ],
      "externalLinks": [
        {
          "label": "§ 356 BGB (Erlöschen des Widerrufsrechts)",
          "url": "https://www.gesetze-im-internet.de/bgb/__356.html"
        },
        {
          "label": "§ 356a BGB (Widerrufsfunktion)",
          "url": "https://www.gesetze-im-internet.de/bgb/__356a.html"
        },
        {
          "label": "§ 312k BGB (Kündigungsbutton)",
          "url": "https://www.gesetze-im-internet.de/bgb/__312k.html"
        },
        {
          "label": "IT-Recht Kanzlei im Anbietervergleich",
          "url": "/anbieter/it-recht-kanzlei"
        },
        {
          "label": "eRecht24 im Anbietervergleich",
          "url": "/anbieter/erecht24"
        },
        {
          "label": "Händlerbund im Anbietervergleich",
          "url": "/anbieter/haendlerbund"
        }
      ],
      "warning": "Ein Häkchen „Ich verzichte auf mein Widerrufsrecht“ reicht nicht. Du brauchst die ausdrückliche Zustimmung zum vorzeitigen Beginn, die Bestätigung des Kunden, dass er sein Widerrufsrecht verliert, und eine Vertragsbestätigung nach § 312f BGB.",
      "description": "Bei Videokursen für Verbraucher erlischt das Widerrufsrecht nur mit Zustimmung, Kenntnisbestätigung und Vertragsbestätigung. Ist der Kurs Fernunterricht, gelten zusätzlich die Vertragsregeln des FernUSG."
    },
    "launch-funnel-course": {
      "checklist": [
        "Live-Launch: kostenloser Inhalt über einige Tage, dann Verkaufsfenster",
        "Webinar mit Angebot am Ende",
        "Evergreen: aufgezeichnetes Webinar plus E-Mail-Strecke, laufend",
        "Frühbucherpreise nur mit echtem Enddatum",
        "Erstattungen und Widerrufe in der Liquiditätsplanung berücksichtigen",
        "Affiliate-Partner über die Plattform, mit Kennzeichnung als Werbung"
      ],
      "externalLinks": [
        {
          "label": "→ E-Mail-Marketing-Stack",
          "url": "/playbook/email-marketing-stack"
        },
        {
          "label": "KlickTipp im Anbietervergleich",
          "url": "/anbieter/klicktipp"
        },
        {
          "label": "Kit (ConvertKit) im Anbietervergleich",
          "url": "/anbieter/convertkit"
        }
      ],
      "description": "Ein Kurs verkauft sich über Live-Launches, Webinare oder eine laufende E-Mail-Strecke. Rabattfristen nur mit echtem Ende, Erstattungen in die Liquidität einplanen."
    }
  },
  "coach-membership": {
    "membership-modell": {
      "checklist": [
        "Inhalt-Modell: regelmäßig neue Inhalte, Bibliothek wächst",
        "Community-Modell: Austausch und Live-Termine, wenig neue Inhalte",
        "Mischmodell: Bibliothek, Community und regelmäßige Live-Calls",
        "Monats- und Jahrespreis festlegen, Jahrespreis mit echtem Vorteil",
        "Kündigungsfrist und Laufzeit klar und kundenfreundlich",
        "Prüfen, ob die Bibliothek ein strukturierter Kurs ist (FernUSG, siehe Schritt 3)"
      ]
    },
    "platform-skool": {
      "checklist": [
        "Skool (Stand 12/2026): Hobby 9 $/Monat + 10 % Transaktionsgebühr, Pro 99 $/Monat + 2,9 %",
        "Circle (Stand 12/2026): Professional 89 $/Monat + 2 %, Business 199 $/Monat + 1 %",
        "Mighty Networks (Stand 12/2026): ab 95 $/Monat",
        "ablefy: Membership-Pakete im Plan „Create & Sell“, deutscher Anbieter mit Reseller-Option",
        "Rechne mit deinem erwarteten Monatsumsatz: Bei 10 % Transaktionsgebühr ist Skool Hobby schnell teurer als Pro",
        "Kündigungsbutton (§ 312k BGB) und Widerrufsfunktion (§ 356a BGB) müssen technisch umgesetzt sein. Prüfe, ob die Plattform das leistet"
      ],
      "externalLinks": [
        {
          "label": "Skool: Preise",
          "url": "https://www.skool.com/pricing"
        },
        {
          "label": "Circle: Preise",
          "url": "https://circle.so/pricing"
        },
        {
          "label": "Mighty Networks: Preise",
          "url": "https://www.mightynetworks.com/pricing"
        },
        {
          "label": "ablefy: Preise",
          "url": "https://ablefy.io/preise"
        },
        {
          "label": "Skool im Anbietervergleich",
          "url": "/anbieter/skool"
        },
        {
          "label": "Circle im Anbietervergleich",
          "url": "/anbieter/circle"
        },
        {
          "label": "§ 312k BGB (Kündigungsbutton)",
          "url": "https://www.gesetze-im-internet.de/bgb/__312k.html"
        }
      ],
      "extendedNotes": [
        "**Rechenbeispiel:** 3.000 $ Monatsumsatz: Skool Hobby 9 $ + 300 $ = 309 $; Skool Pro 99 $ + 87 $ = 186 $. Zahlungsgebühren des Zahlungsanbieters kommen jeweils dazu, wenn sie nicht enthalten sind. Prüf die Preisseite vor der Entscheidung."
      ]
    },
    "fernusg-membership": {
      "checklist": [
        "Leistungsbeschreibung aufschreiben: Welche Inhalte, in welcher Form (Video, Skript, Live-Call, 1:1), mit welchem Stundenanteil?",
        "Asynchron vs. synchron zählen: Videos, Skripte und aufgezeichnete Calls sind asynchron. Überwiegen sie, liegt räumliche Trennung vor",
        "Schwerpunkt prüfen: Vermittelst du standardisiertes Wissen (Module, Lektionen, Workbook) oder berätst du individuell zu der Lage des Kunden?",
        "Fragerecht prüfen: Darf der Kunde laut Vertrag oder Programmbeschreibung Fragen zum Stoff stellen? Dann liegt Lernerfolgskontrolle vor",
        "Kein Ausweg über B2B: Das FernUSG gilt auch gegenüber Unternehmern",
        "Ergebnis unklar? Vor dem Verkauf die ZFU fragen oder die Zulassung beantragen. Die ZFU-FAQ beschreibt die Abgrenzung ausführlich",
        "Bestehende Programme ohne Zulassung: mit einem Anwalt für Fernunterrichtsrecht klären, wie du laufende Verträge und neue Verkäufe behandelst"
      ],
      "externalLinks": [
        {
          "label": "ZFU: Zulassung und Gebührenrechner",
          "url": "https://zfu.de/veranstaltende/zulassung"
        },
        {
          "label": "ZFU: FAQ zur Zulassungspflicht",
          "url": "https://zfu.de/veranstaltende/faq"
        },
        {
          "label": "FernUSG im Volltext",
          "url": "https://www.gesetze-im-internet.de/fernusg/"
        },
        {
          "label": "BGH III ZR 109/24 (FernUSG auch B2B)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2024/III_ZR_109-24.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 137/25 (Live-Online ist keine räumliche Trennung)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR_137-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "BGH III ZR 80/25 (Coaching: Einzelfall, Schwerpunkt)",
          "url": "https://www.bundesgerichtshof.de/SharedDocs/Entscheidungen/DE/Zivilsenate/III_ZS/2025/III_ZR__80-25.pdf?__blob=publicationFile&v=1"
        },
        {
          "label": "→ FernUSG im Detail (Coach-Setup)",
          "url": "/playbook/coach-experte-setup"
        }
      ],
      "extendedNotes": [
        "**Eher kein Fernunterricht:** Community-Zugang mit Austausch und Live-Terminen ohne Aufzeichnungen zum Abruf und ohne strukturierten Lehrgang.",
        "**Eher Fernunterricht:** Modulbibliothek mit Lektionen, aufgezeichnete Calls, Fragerecht zum Stoff. Auch ein Abo-Modell ändert daran nichts.",
        "**Kein Ausweg über B2B:** Das FernUSG gilt auch gegenüber Unternehmern (BGH III ZR 109/24).",
        "**Live-Calls:** Synchrone Kommunikation in beide Richtungen ist keine räumliche Trennung (BGH III ZR 137/25). Werden die Calls aufgezeichnet und bereitgestellt, zählen sie als asynchron (III ZR 109/24)."
      ]
    },
    "content-cadence": {
      "checklist": [
        "Fester Wochenplan: z. B. ein Live-Termin, ein neuer Beitrag, Antworten auf Fragen",
        "Monatlich ein Schwerpunktthema",
        "Neue Mitglieder in der ersten Woche persönlich begrüßen",
        "Aktivität messen: Wer war in den letzten 7 Tagen aktiv? Inaktive gezielt ansprechen",
        "Regeln für die Community veröffentlichen und durchsetzen",
        "Inhalte von Mitgliedern nur mit Einwilligung weiterverwenden"
      ],
      "description": "Mitglieder bleiben, wenn regelmäßig etwas passiert. Ein fester Wochenplan, persönliche Begrüßung und klare Regeln halten die Community lebendig."
    },
    "churn-retention": {
      "checklist": [
        "Kündigungsquote monatlich messen",
        "Kündigungsgründe kurz abfragen, ohne die Kündigung zu erschweren. Der Kündigungsbutton muss direkt funktionieren (§ 312k BGB)",
        "Pause statt Kündigung anbieten, freiwillig",
        "Jahresplan aktiv anbieten, wenn Mitglieder länger dabei sind",
        "Erste zwei Monate besonders begleiten: Onboarding, erste Erfolge",
        "Rückgewinnung per Mail nur mit Einwilligung bzw. im Rahmen der Bestandskunden-Ausnahme"
      ],
      "description": "Kündigungen kosten eine Membership am meisten. Miss die Quote, frag nach Gründen und begleite neue Mitglieder in den ersten Wochen eng. Kündigen muss trotzdem einfach bleiben."
    }
  },
  "crowdfunding-equity": {
    "plattform-wahl-equity": {
      "checklist": [
        "Zwei Wege unterscheiden: Plattform mit EU-Zulassung nach der Schwarmfinanzierungsverordnung (ECSP-VO) oder Plattform, die als Finanzanlagenvermittler nach § 34f GewO Vermögensanlagen vermittelt. Laut BaFin arbeiten die meisten deutschen Crowdfunding-Plattformen auf dem zweiten Weg",
        "Companisto (Stand 12/2026): Privatanleger ab 250 € über eine Poolgesellschaft, Business Angels ab 10.000 € direkt; 15 % Provision auf die eingesammelte Summe, zahlt das Startup; zusätzlich 15 % Carry auf Gewinne der Anleger; ausdrücklich nicht unter ECSP",
        "Seedmatch: seedmatch.de leitet auf onecrowd.de weiter. Aktuellen Status prüfen, bevor du Unterlagen schickst",
        "ECSP-Plattformen findest du im Register der ESMA, z. B. Invesdor (gibt eine Lizenz nach der EU-ECSP-Verordnung an)",
        "Im Erstgespräch fragen: Welches Instrument (Anteile im Pool, Wandeldarlehen, Nachrangdarlehen)? Wer macht Bewertung und Verträge? Was kostet es inklusive Marketingpaket? Welche Berichtspflichten folgen? Wie läuft eine spätere VC-Runde?",
        "Referenzen anschauen: abgeschlossene Kampagnen ähnlicher Größe und Branche auf der Plattform, inklusive späterer Entwicklung der Unternehmen"
      ],
      "externalLinks": [
        {
          "label": "Companisto: FAQ (Gebühren, Pool, Instrumente)",
          "url": "https://www.companisto.com/de/faq"
        },
        {
          "label": "Companisto im Anbietervergleich",
          "url": "/anbieter/companisto"
        },
        {
          "label": "BaFin: Crowdfunding für Anleger erklärt",
          "url": "https://www.bafin.de/DE/verbraucherinnen-verbraucher/themen-finanzprodukte/geldanlage/crowdfunding/crowdfunding_node.html"
        },
        {
          "label": "BaFin: Schwarmfinanzierungsdienstleister (Zulassung, ESMA-Register)",
          "url": "https://www.bafin.de/DE/unternehmen-maerkte/erlaubnis-registrierung/fintech/schwarmfinanzierung/schwarmfinanzierung_node.html"
        }
      ],
      "extendedNotes": [
        "**Warum der Weg wichtig ist:** Auf ECSP-Plattformen gilt die 5-Mio-€-Grenze je Projektträger in 12 Monaten (Art. 1 Abs. 2 lit. c ECSP-VO). Bei Vermögensanlagen nach § 2a VermAnlG liegt die Grenze bei 6 Mio € in 12 Monaten, dafür gelten Einzelanlegergrenzen (1.000 €, mit Selbstauskunft bis 10.000 € oder bis zum Zweifachen des Monatsnettos, höchstens 25.000 €).",
        "**Nachrangdarlehen:** Die BaFin warnt Anleger ausdrücklich vor dem Risiko qualifizierter Nachrangdarlehen mit vorinsolvenzlicher Durchsetzungssperre. Für dich heißt das: Diese Risiken müssen im Informationsblatt klar stehen, sonst haftest du.",
        "**Selbst machen oder abgeben:** Plattformen liefern Vertragsvorlagen und Kampagnenseite. Einen eigenen Anwalt brauchst du trotzdem für die Prüfung von Bewertung, Pooling- und Zustimmungsrechten, weil die Plattform nicht deine Interessen vertritt."
      ]
    },
    "vib-wib-doku": {
      "checklist": [
        "ECSP-Plattform: Anlagebasisinformationsblatt erstellst du als Projektträger, höchstens sechs DIN-A4-Seiten, eigenständiges Dokument, klar getrennt von Werbung (Art. 23 ECSP-VO). Die Behörde genehmigt es nicht, die Plattform prüft auf Klarheit und Vollständigkeit",
        "Vermögensanlage über § 34f-Plattform: Vermögensanlagen-Informationsblatt (VIB). Die BaFin prüft das VIB nach gesetzlichen Vorgaben, aber nicht die inhaltliche Richtigkeit oder dein Geschäftsmodell",
        "Wertpapiere außerhalb von ECSP: bis 8 Mio € Wertpapier-Informationsblatt (WIB), darüber Prospekt",
        "Inhalte vorbereiten: Angaben zu dir, Projekt, Instrument, Risiken, Kosten, Verwendung des Geldes, Ausstiegsmöglichkeiten",
        "Zahlen müssen zum Finanzplan, zur Kampagnenseite und zum Pitch-Video passen. Widersprüche sind das, was später Haftung auslöst",
        "Änderungen während der Kampagne (neue Zahlen, Verzögerungen) sofort mit der Plattform abstimmen"
      ],
      "externalLinks": [
        {
          "label": "BaFin: hinterlegte VIB, WIB und Prospekte durchsuchen",
          "url": "https://www.bafin.de/DE/die-bafin/publikationen-daten/datenbanken-uebersichten/prospektdatenbanken/prospektdatenbanken_node.html"
        },
        {
          "label": "ECSP-VO Art. 23 (Anlagebasisinformationsblatt)",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32020R1503"
        },
        {
          "label": "§ 2a VermAnlG",
          "url": "https://www.gesetze-im-internet.de/vermanlg/__2a.html"
        }
      ],
      "extendedNotes": [
        "**Vorlagen anschauen:** In der BaFin-Prospektdatenbank findest du hinterlegte Informationsblätter anderer Emittenten. Das zeigt dir Aufbau und Tiefe, bevor du selbst schreibst.",
        "**Haftung:** Für die Angaben im Anlagebasisinformationsblatt haftet nach Art. 23 Abs. 9 ECSP-VO der Projektträger bzw. seine Leitung, wenn sie irreführend oder unrichtig sind. Lass das Blatt von einem Anwalt mit Kapitalmarktrecht gegenlesen."
      ]
    },
    "kampagne-marketing": {
      "checklist": [
        "Vor dem Start: Interessentenliste aufbauen (Newsletter, Kunden, Social Media), damit am ersten Tag sichtbar Geld fließt",
        "Bestehende Kunden zuerst informieren. Wer dein Produkt kennt, investiert eher als Fremde",
        "Werbung nur mit Inhalten, die zum Informationsblatt passen. Keine Renditeversprechen, Risiken nicht verstecken",
        "Kampagnenseite: Problem, Produkt, Zahlen, Team, Verwendung des Geldes, Risiken",
        "Updates während der Kampagne: Meilensteine, Presse, neue Kunden",
        "Fragen von Anlegern öffentlich auf der Plattform beantworten",
        "Letzte Woche: Erinnerung an Interessenten, die noch nicht investiert haben"
      ],
      "externalLinks": [
        {
          "label": "→ Newsletter-Aufbau mit Klaviyo",
          "url": "/playbook/klaviyo-setup"
        },
        {
          "label": "→ E-Mail-Marketing-Stack",
          "url": "/playbook/email-marketing-stack"
        },
        {
          "label": "→ Meta Ads Setup",
          "url": "/playbook/meta-ads-setup"
        }
      ]
    },
    "pooling-vehicle": {
      "checklist": [
        "Klären, ob die Plattform ein Pool-Modell mitbringt (Companisto: Privatanleger investieren über eine Poolgesellschaft)",
        "Pooling-Vertrag lesen: Wer stimmt für die Crowd ab? Gibt es Mitverkaufsrechte (Tag-Along) und Mitverkaufspflichten (Drag-Along)?",
        "Folgerunden: Verwässerungsschutz, Zustimmungsvorbehalte und Informationsrechte der Crowd mit einem VC-erfahrenen Anwalt prüfen",
        "Bei Darlehensmodellen (Wandel- oder Nachrangdarlehen): Wandlungsbedingungen und Rückzahlungsfälle durchrechnen",
        "Gesellschafterliste und Cap Table nach Abschluss aktualisieren"
      ],
      "externalLinks": [
        {
          "label": "→ Holding-Strukturen",
          "url": "/playbook/holding"
        },
        {
          "label": "Companisto: Warum werden Beteiligungen gepoolt?",
          "url": "https://www.companisto.com/de/faq"
        }
      ],
      "warning": "Hunderte Einzelgesellschafter im Handelsregister machen jede Folgerunde und jeden Gesellschafterbeschluss schwer. Kläre vor der Kampagne, wie die Crowd gebündelt wird und wer für sie entscheidet.",
      "extendedNotes": [
        "**Was ein Pool macht:** Eine eigene Gesellschaft hält die Anteile der Crowd und tritt gegenüber deiner GmbH als ein Gesellschafter auf. Companisto begründet das Pooling damit, dass die Verträge auf Anschlussfinanzierungen durch VC optimiert sind.",
        "**Kein Pool nötig:** Bei Nachrangdarlehen oder Wandeldarlehen werden Anleger keine Gesellschafter. Dafür ist die Rückzahlung oder Wandlung genau zu regeln.",
        "**Kosten:** Bei Plattformen mit eingebautem Pool ist die Struktur meist Teil des Pakets. Eine eigene Poolgesellschaft verursacht Gründungs-, Notar- und laufende Buchhaltungskosten. Lass dir das vor der Entscheidung beziffern."
      ],
      "description": "Ohne Bündelung stehen bei Anteilsmodellen viele Kleinanleger direkt im Gesellschafterkreis. Ein Pool oder ein Darlehensmodell verhindert das. Kläre die Struktur mit der Plattform und einem VC-erfahrenen Anwalt, bevor die Kampagne startet."
    },
    "post-funding": {
      "checklist": [
        "Berichtspflichten aus Beteiligungs- oder Darlehensvertrag in den Kalender (Frequenz, Inhalt, Frist)",
        "Investoren-Update: Umsatz, Liquidität, Meilensteine, Probleme, nächste Schritte",
        "Jahresabschluss fristgerecht erstellen und offenlegen",
        "Bei Darlehen: Zins- und Tilgungstermine, Wandlungsereignisse überwachen",
        "Folgerunde: bestehende Rechte der Crowd (Zustimmung, Vorkauf, Verwässerung) vor dem ersten VC-Gespräch prüfen",
        "Kapitalerträge an Anleger: Bei Ausschüttungen oder Zinsen behält die Gesellschaft Kapitalertragsteuer ein und meldet sie an (Steuerberater einbinden)"
      ],
      "description": "Nach der Kampagne hast du Berichtspflichten gegenüber vielen Geldgebern. Halte Fristen ein, berichte auch über Probleme und kläre die Rechte der Crowd, bevor du in die nächste Runde gehst."
    }
  },
  "crowdfunding-reward": {
    "plattform-reward": {
      "checklist": [
        "Startnext (Stand 12/2026): Erfolgsprovision je Plan 5 % (Basis), 11 % (Pro), 14 % (Premium) für klassisches Crowdfunding, plus Transaktionskosten und MwSt; Staffelrabatte ab 25.000 € in Pro und Premium; Gebühren nur bei Erfolg",
        "Kickstarter: Alles-oder-nichts. Laut Kickstarter-Hilfe für Deutschland 5 % Plattformgebühr plus 3 % + 0,30 € Zahlungsgebühr je Unterstützung; bei verfehltem Ziel keine Gebühren",
        "Indiegogo: international, Konditionen direkt auf indiegogo.com prüfen",
        "Zielgruppe entscheidet: deutschsprachige Käufer → Startnext; internationale Technik-Käufer → Kickstarter oder Indiegogo",
        "Versand ins Ausland vorher kalkulieren (Zoll, Einfuhrumsatzsteuer, Versandkosten je Land)",
        "Projektrichtlinien der Plattform lesen: Was ist verboten oder braucht Prototyp-Nachweise?"
      ],
      "externalLinks": [
        {
          "label": "Startnext: Gebühren",
          "url": "https://www.startnext.com/hilfe/gebuehren.html"
        },
        {
          "label": "Kickstarter: Gebühren Deutschland",
          "url": "https://www.kickstarter.com/help/fees?country=DE"
        },
        {
          "label": "Startnext im Anbietervergleich",
          "url": "/anbieter/startnext"
        },
        {
          "label": "Kickstarter im Anbietervergleich",
          "url": "/anbieter/kickstarter"
        },
        {
          "label": "Indiegogo im Anbietervergleich",
          "url": "/anbieter/indiegogo"
        }
      ],
      "extendedNotes": [
        "**Rechenbeispiel Startnext Basis:** 20.000 € Funding → 1.000 € Provision (5 %) plus Transaktionskosten. PayPal-Zahlungen kosten laut Startnext 3,5 % + 0,45 € netto je Transaktion. Startnext empfiehlt Einzelbeträge zwischen 25 € und 75 €, weil der Fixanteil sonst stärker ins Gewicht fällt.",
        "**Rechenbeispiel Kickstarter:** 20.000 € aus 400 Unterstützungen → 1.000 € Plattformgebühr plus 600 € + 120 € Zahlungsgebühren = 1.720 € (Sätze laut Kickstarter-Hilfe Deutschland, vor dem Start prüfen)."
      ]
    },
    "pre-launch-audience": {
      "checklist": [
        "Landingpage mit Produktbild, Nutzen in einem Satz, E-Mail-Feld und geplantem Starttermin",
        "Double-Opt-in für die E-Mail-Liste (Nachweis der Einwilligung)",
        "Prototyp zeigen: kurzes Video vom echten Gerät, keine reinen Renderings",
        "Erste 50–100 Unterstützer persönlich ansprechen (Freunde, Kunden, Community)",
        "Presse und Nischen-Blogs 2–4 Wochen vor Start mit Testmuster anschreiben",
        "Werbeanzeigen erst testen, wenn die Landingpage konvertiert. Kosten je Anmeldung messen, bevor du das Budget erhöhst",
        "Startdatum festlegen und Liste am Starttag zuerst informieren"
      ],
      "externalLinks": [
        {
          "label": "→ Newsletter-Aufbau mit Klaviyo",
          "url": "/playbook/klaviyo-setup"
        },
        {
          "label": "→ E-Mail-Marketing-Stack",
          "url": "/playbook/email-marketing-stack"
        },
        {
          "label": "Brevo im Anbietervergleich",
          "url": "/anbieter/brevo"
        },
        {
          "label": "MailerLite im Anbietervergleich",
          "url": "/anbieter/mailerlite"
        }
      ]
    },
    "reward-tiers": {
      "checklist": [
        "Wenige, klar unterscheidbare Stufen: Unterstützer-Dankeschön, Hauptprodukt, Bundle, limitierte Sonderedition",
        "Frühbucher-Stufe mit begrenzter Stückzahl und echtem Preisvorteil",
        "Jede Stufe mit voraussichtlichem Liefermonat, Inhalt und Versandkosten je Region",
        "Marge pro Stufe nach Plattformgebühr, Zahlungsgebühr, Herstellung, Verpackung, Versand und Umsatzsteuer prüfen",
        "Stretch Goals (Zusatzziele) nur anbieten, wenn sie Lieferzeit und Kosten nicht gefährden",
        "Add-ons (Zubehör) nur mit fester Kalkulation"
      ]
    },
    "post-campaign": {
      "checklist": [
        "Umfrage an alle Unterstützer: Lieferadresse, Variante, Größe, Add-ons. Startnext und Kickstarter bieten dafür eigene Funktionen, externe Pledge-Manager wie BackerKit kosten extra",
        "Produktion beauftragen und Qualitätsprüfung vor Verschiffung einplanen",
        "Versand: bis einige hundert Pakete selbst, darüber ein Fulfillment-Dienstleister",
        "Monatliche Updates bis zur Lieferung, auch wenn es nichts Neues gibt",
        "Verzögerung? Grund, neuer Termin, was du dagegen tust. Früh melden",
        "Umsatzsteuer: Die Steuer auf Vorauszahlungen entsteht mit Vereinnahmung (§ 13 Abs. 1 Nr. 1 Buchst. a Satz 4 UStG), also im Voranmeldezeitraum der Auszahlung",
        "Verpackungsgesetz: Vor dem ersten Versand an Endkunden bei LUCID registrieren und Verpackung lizenzieren"
      ],
      "externalLinks": [
        {
          "label": "→ Fulfillment-Dienstleister vergleichen",
          "url": "/tools/vergleich-3pl"
        },
        {
          "label": "→ LUCID-Registrierung (Verpackungsgesetz)",
          "url": "/tools/lucid-wizard"
        },
        {
          "label": "§ 13 UStG (Entstehung der Steuer bei Anzahlungen)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13.html"
        }
      ],
      "description": "Nach der Kampagne beginnt die eigentliche Arbeit: Adressen sammeln, produzieren, versenden, berichten. Plane Umsatzsteuer auf die Vorauszahlungen und die Verpackungsregistrierung vor dem ersten Paket ein."
    },
    "post-launch-shop": {
      "externalLinks": [
        {
          "label": "→ Shopify-Launch",
          "url": "/playbook/shopify-launch"
        },
        {
          "label": "→ Brand-Owner D2C-Setup",
          "url": "/playbook/brand-owner-d2c-setup"
        }
      ],
      "extendedNotes": [
        "**Nach dem Ende:** Die Kampagne ist abgeschlossen, weitere Bestellungen brauchst du über einen eigenen Shop oder einen Vorbestellungs-Bereich.",
        "**Unterstützer behalten:** Die Kontakte aus der Kampagne nur mit Einwilligung in deinen Newsletter übernehmen. Frag in der Umfrage nach der Einwilligung.",
        "**Lieferung zuerst:** Neue Kunden erst bedienen, wenn die Unterstützer beliefert sind. Sonst kommen Beschwerden öffentlich auf die Kampagnenseite."
      ],
      "description": "Die Kampagnenseite verkauft nach dem Ende nicht weiter. Bau einen eigenen Shop auf und übernimm Unterstützer nur mit Einwilligung in deinen Newsletter."
    }
  },
  "crowdfunding-token-launch": {
    "micar-applicability": {
      "checklist": [
        "Ist der Token ein Finanzinstrument (Gewinn-, Anteils-, Rückzahlungsrechte)? Dann gilt MiCA nicht (Art. 2 Abs. 4 lit. a), sondern Wertpapier- bzw. Prospektrecht",
        "Bezieht sich der Wert auf eine Währung (E-Geld-Token) oder einen Korb von Werten (vermögenswertereferenzierter Token)? Dann brauchst du eine Zulassung, für EMT als Kredit- oder E-Geld-Institut",
        "Alles andere ist ein „anderer Kryptowert“, z. B. ein Utility-Token mit Zugang zu deinem Dienst: Whitepaper, Übermittlung, Veröffentlichung, keine Lizenz",
        "Anbieter muss eine juristische Person sein (Art. 4 Abs. 1 lit. a MiCA)",
        "Ausnahmen vom Whitepaper (Art. 4 Abs. 2): Angebot an weniger als 150 Personen je Mitgliedstaat, höchstens 1 Mio € in 12 Monaten, oder nur an qualifizierte Anleger",
        "Einordnung schriftlich begründen lassen. Mit dem Whitepaper musst du der BaFin ohnehin erläutern, warum der Token kein Finanzinstrument, EMT oder ART ist (Art. 8 Abs. 4 MiCA)"
      ],
      "externalLinks": [
        {
          "label": "MiCA (EU) 2023/1114 im Volltext",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114"
        },
        {
          "label": "BaFin: MiCAR-Seite (Whitepaper an whitepaper@bafin.de)",
          "url": "https://www.bafin.de/DE/Aufsicht/MiCAR/MiCAR_node.html"
        },
        {
          "label": "BaFin-Merkblatt: Zulassung ART und EMT",
          "url": "https://www.bafin.de/SharedDocs/Veroeffentlichungen/DE/Merkblatt/mb_250103_zulassung_art_emt.html"
        }
      ],
      "warning": "MiCA gilt seit 30.12.2024 (Titel III und IV für ART/EMT seit 30.06.2024). Bußgelder nach Art. 111: gegen juristische Personen mindestens bis zu 5 Mio € oder 3 % des Jahresumsatzes, gegen natürliche Personen mindestens bis zu 700.000 €.",
      "extendedNotes": [
        "**Utility-Token:** Für Gründer meist die einzige realistische Klasse. Keine Lizenz, aber volle Informations- und Haftungspflichten.",
        "**Stablecoins (EMT, ART):** Zulassungsverfahren bei der BaFin mit Eigenmittel- und Reserveanforderungen. Für ein Startup ohne Bankpartner praktisch nicht machbar.",
        "**Anteils-Token:** Fällt in das Wertpapierrecht. Für kleinere Volumen kann eine Plattform mit ECSP-Zulassung oder ein Wertpapier-Informationsblatt (bis 8 Mio €) der Weg sein."
      ]
    },
    "white-paper-bafin": {
      "checklist": [
        "Inhalt nach Art. 6 und Anhang I MiCA: Anbieter, Emittent, Projekt, Angebot, Rechte und Pflichten, Technik, Risiken, Umweltindikatoren",
        "Pflicht-Warnhinweise und Erklärung der Leitung aufnehmen (Art. 6 MiCA)",
        "ESMA-Excel-Vorlage für das Whitepaper nutzen; Formulare und Mustertexte regelt die Durchführungsverordnung (EU) 2024/2984 (laut BaFin)",
        "Erläuterung beifügen, warum der Token kein Finanzinstrument, EMT oder ART ist (Art. 8 Abs. 4)",
        "Spätestens 20 Arbeitstage vor Veröffentlichung an whitepaper@bafin.de senden (Art. 8 Abs. 5)",
        "Liste der Mitgliedstaaten, in denen du anbieten willst, und Starttermin mitschicken (Art. 8 Abs. 6)",
        "Whitepaper auf deiner Website veröffentlichen, solange die Token öffentlich gehalten werden (Art. 9)",
        "Bei wesentlichen Änderungen das Whitepaper ändern und erneut übermitteln (Art. 12)"
      ],
      "externalLinks": [
        {
          "label": "BaFin: MiCAR (Whitepaper, ESMA-Vorlage)",
          "url": "https://www.bafin.de/DE/Aufsicht/MiCAR/MiCAR_node.html"
        },
        {
          "label": "MiCA Art. 6 und Anhang I",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114"
        }
      ],
      "extendedNotes": [
        "**Keine Genehmigung:** Die BaFin verlangt keine vorherige Genehmigung des Whitepapers (Art. 8 Abs. 3 MiCA). Sie kann aber nach der Übermittlung Änderungen verlangen oder das Angebot untersagen.",
        "**Haftung:** Für unvollständige, unredliche oder irreführende Angaben haften Anbieter und Leitungsorgan gegenüber den Käufern (Art. 15 MiCA).",
        "**Selbst machen oder abgeben:** Die Struktur gibt die ESMA-Vorlage vor. Die rechtliche Einordnung und die Haftungsfragen gehören zu einer Kanzlei mit Krypto- und Kapitalmarkterfahrung. Kosten nennen Kanzleien nach Umfang, hol mindestens zwei Angebote ein."
      ]
    },
    "kyc-aml-custody": {
      "checklist": [
        "Wer verkauft? Verkaufst du direkt, brauchst du einen Identifizierungsprozess (KYC) und Sanktionslisten-Abgleich. Über eine Handelsplattform übernimmt sie diese Pflichten gegenüber ihren Kunden",
        "Kein Verwahren für Kunden ohne Erlaubnis: Wallets, die du für Käufer führst, sind eine erlaubnispflichtige Kryptowerte-Dienstleistung",
        "Eingesammelte Gelder bei befristeten Angeboten sicher verwahren (Art. 10 Abs. 3 MiCA)",
        "Kleinanleger haben 14 Kalendertage Widerrufsrecht beim Kauf direkt vom Anbieter (Art. 13 MiCA). Rückzahlungsprozess einplanen",
        "KYC-Dienstleister vergleichen (z. B. Sumsub, Veriff, IDnow). Preise gibt es meist nur auf Anfrage",
        "Smart Contract vor dem Verkauf von einer unabhängigen Prüffirma testen lassen, Bericht veröffentlichen"
      ],
      "externalLinks": [
        {
          "label": "BaFin: Kryptowerte-Dienstleistungen",
          "url": "https://www.bafin.de/DE/unternehmen-maerkte/erlaubnis-registrierung/geschaefte-krypto/kryptowerte-dienstleistungen/kryptowerte-dienstleistungen_node.html"
        },
        {
          "label": "Sumsub (KYC)",
          "url": "https://sumsub.com"
        }
      ]
    },
    "marketing-token": {
      "checklist": [
        "Jede Marketingmitteilung ist eindeutig als Werbung erkennbar (Art. 7 Abs. 1 MiCA)",
        "Inhalte redlich, eindeutig, nicht irreführend und im Einklang mit dem Whitepaper",
        "Hinweis, dass ein Whitepaper veröffentlicht wurde, plus Website, Telefonnummer und E-Mail-Adresse des Anbieters (Art. 7 Abs. 1 lit. d)",
        "Kein Marketing, bevor das Whitepaper veröffentlicht ist (Art. 7 Abs. 2 MiCA)",
        "Pflichterklärung in jede Werbung: „Diese Kryptowert-Marketingmitteilung wurde von keiner zuständigen Behörde eines Mitgliedstaats der Europäischen Union geprüft oder genehmigt. Der Anbieter des Kryptowerts trägt die alleinige Verantwortung für den Inhalt dieser Kryptowert-Marketingmitteilung.“ (Art. 7 Abs. 1 lit. e)",
        "Influencer und Affiliates schriftlich auf diese Regeln verpflichten und Inhalte vorher freigeben",
        "Keine Kursziele und keine Renditeversprechen, auch nicht in Community-Kanälen"
      ],
      "externalLinks": [
        {
          "label": "MiCA Art. 7 (Marketingmitteilungen)",
          "url": "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32023R1114"
        }
      ],
      "extendedNotes": [
        "**Übermittlung auf Verlangen:** Marketingmitteilungen musst du der BaFin und Behörden anderer Mitgliedstaaten auf Verlangen vorlegen (Art. 8 Abs. 2 MiCA). Archiviere alles, was du veröffentlichst.",
        "**Werbekennzeichnung:** Zusätzlich gelten die allgemeinen Regeln zur Kennzeichnung von Werbung, z. B. bei Influencer-Posts."
      ],
      "description": "Token-Werbung muss als Werbung erkennbar sein, zum Whitepaper passen und darf erst nach dessen Veröffentlichung erscheinen. Kursversprechen sind tabu, auch über Influencer."
    },
    "non-eu-alternative": {
      "extendedNotes": [
        "**Schweiz:** Die FINMA ordnet Token nach Funktion ein (Zahlungs-, Nutzungs- und Anlage-Token, Wegleitung vom 16.02.2018). Eine Stiftung oder AG in der Schweiz ändert nichts daran, dass Angebote an Käufer in der EU unter MiCA fallen.",
        "**Angebot an EU-Bürger:** MiCA knüpft an öffentliche Angebote in der Union an. Wer aus dem Ausland gezielt EU-Käufer anspricht, kommt nicht automatisch heraus. Wer EU-Käufer ausschließen will, braucht wirksame Sperren (Länderprüfung im KYC, keine EU-Werbung).",
        "**Steuer und Substanz:** Eine Auslandsgesellschaft ohne echte Geschäftsleitung vor Ort kann in Deutschland steuerpflichtig bleiben. Mit dem Steuerberater prüfen, bevor du gründest.",
        "**Ehrliche Einschätzung:** Für Gründer mit Sitz in Deutschland ist ein sauberer MiCA-Weg mit GmbH und Whitepaper meist einfacher als eine Auslandsstruktur."
      ],
      "externalLinks": [
        {
          "label": "FINMA: Wegleitung zu ICOs",
          "url": "https://www.finma.ch/de/news/2018/02/20180216-mm-ico-wegleitung/"
        },
        {
          "label": "→ Substanz-Check für Auslandsgesellschaften",
          "url": "/tools/substance-checker"
        }
      ],
      "description": "Ein Launch über die Schweiz oder andere Länder hebt MiCA nicht auf, sobald du Käufer in der EU ansprichst. Für Gründer in Deutschland ist der MiCA-Weg mit GmbH und Whitepaper meist der einfachere."
    }
  },
  "hiring-festanstellung": {
    "recruiting-stellenausschreibung": {
      "checklist": [
        "Job-Profil: 3 Must-Haves + 3 Nice-to-Haves + Gehaltsband (z.B. 55-65k Senior-Dev)",
        "Stellenanzeige: 1 starke Headline + Outcome (was wird der MA bewirken) + Stack/Tools + Benefits",
        "AGG-konform formulieren: keine Diskriminierung (m/w/d Pflicht, keine Alters-/Herkunfts-Angaben)",
        "Channels: Stepstone/Indeed (Volumen), LinkedIn (Senior), Honeypot/GitHub (Dev), Empfehlungen (beste Quality)",
        "Interview-Prozess: 1) Screening-Call 30 min, 2) Fachgespräch 60-90 min, 3) Probearbeit/Case, 4) Founder-Final",
        "Bias-Reduktion: strukturierte Fragen + 2 Interviewer + Scorecard pro Kandidat",
        "Time-to-Hire-Ziel: 4-6 Wochen von Ausschreibung bis Vertragsunterschrift"
      ],
      "externalLinks": [
        {
          "label": "Stepstone (Mainstream)",
          "url": "https://www.stepstone.de"
        },
        {
          "label": "LinkedIn (Tech/Mid+)",
          "url": "https://www.linkedin.com"
        },
        {
          "label": "Indeed (Volumen)",
          "url": "https://www.indeed.de"
        },
        {
          "label": "Honeypot (Dev-spezifisch)",
          "url": "https://www.honeypot.io"
        }
      ],
      "extendedNotes": [
        "**Empfehlungs-Quote**: 30-40 % aller Hires kommen über Netzwerk, günstigster Kanal mit höchster Retention",
        "**Probearbeit-Tag bezahlen**: 200-500 € für 1 Tag → zeigt Wertschätzung + senkt Bias",
        "**Red Flags im Interview**: Lästern über Ex-AG, fehlende Selbstreflexion, unklare Lücken im Lebenslauf"
      ]
    },
    "arbeitsvertrag": {
      "checklist": [
        "Standard-Klauseln: Position, Aufgaben, Gehalt, Urlaub (20-30 Tage), Arbeitszeit, Probezeit (6 Monate)",
        "Befristung: max 2 Jahre ohne Grund (sachgrundlos befristet), danach unbefristet ODER Sachgrund nötig",
        "Probezeit-Klausel: 6 Monate mit 2-Wochen-Kündigungsfrist (statt 4 Wochen ab Mon 7)",
        "Wettbewerbsverbot: nur mit Karenz-Entschädigung wirksam (50 % Gehalt für Dauer), oft nicht sinnvoll bei Junior-Hires",
        "Geheimhaltungs-Klausel: für IP-Schutz + Customer-Data-Protection",
        "Probezeit-Optionen: nach 6 Monaten Wechsel zu KSchG-Schutz (= viel schwerer kündbar), Probe genau nutzen"
      ],
      "externalLinks": [
        {
          "label": "Bundesagentur für Arbeit",
          "url": "https://www.arbeitsagentur.de"
        },
        {
          "label": "Arbeitsrecht-Anwalts-Suche",
          "url": "https://www.anwalt.de"
        }
      ]
    },
    "sozialvers-anmeldung": {
      "checklist": [
        "Betriebsnummer beantragen: bei BA (Bundesagentur für Arbeit) → Pflicht-Voraussetzung für SV-Meldungen",
        "Krankenkasse anmelden: bei der Krankenkasse des MA (Wunsch-Kasse)",
        "DRV-Anmeldung: über SV-Meldeverfahren automatisch via Krankenkasse",
        "Berufsgenossenschaft (BG): branchen-spezifisch (z.B. VBG für Verwaltung, BG Verkehr für Logistik)",
        "Lohnsteuer-Anmeldung: monatlich bei FA via ELSTER",
        "SV-Beiträge: ~21 % AG-Anteil zusätzlich zum Bruttogehalt (KV + RV + ALV + PV)",
        "Lohn-Buchhaltung: extern via Lexoffice/sevDesk/DATEV ODER eigener Lohn-Buchhalter (30-100 €/Mon)"
      ],
      "externalLinks": [
        {
          "label": "DRV (Rentenversicherung)",
          "url": "https://www.deutsche-rentenversicherung.de"
        },
        {
          "label": "ELSTER (Lohnsteuer)",
          "url": "https://www.elster.de"
        }
      ]
    },
    "probezeit-management": {
      "warning": "Nach 6 Monaten Probezeit gilt KSchG (Kündigungsschutz-Gesetz), Kündigung nur mit social-justified Grund + Sozialauswahl. PRE-KSCHG-PHASE für definitive Entscheidung nutzen.",
      "extendedNotes": [
        "**Probezeit-Optionen**: Standard 6 Monate, max 6 Monate erlaubt. Kündigungsfrist 2 Wochen (statt 4 Wochen)",
        "**Probezeit-Check-Routine**: Monat 1, 3, 5 strukturierte Reviews mit klaren Outcomes",
        "**KSchG-Schutz nach 6 Monaten + Betriebsgröße >10 MA**: Kündigung nur 3 Gründe: betriebsbedingt, verhaltensbedingt, personenbedingt + Sozialauswahl",
        "**Befristung als Alternative**: 2 Jahre sachgrundlos befristet → in 2 Jahren entscheiden ob entfristen oder beenden",
        "**Worst-Case-Wechsel**: nach 6 Monaten Kündigung kann zu Abfindung 0,5 Monatsgehälter pro Beschäftigungs-Jahr werden (Vergleich vor Arbeitsgericht)"
      ],
      "description": "6-Monate-Probezeit GENAU nutzen. Nach Probezeit greift KSchG → viel schwerer kündbar."
    },
    "onboarding": {
      "checklist": [
        "Tag 1: Welcome-Pack (Laptop, Logins, Zugangsdaten), 1-h-Onboarding-Call mit Founder",
        "Woche 1: Office-Tour (auch remote via Loom), Tool-Stack-Walkthrough, 5 Wichtige People-Intros",
        "Woche 2-4: Buddy-System (1 Senior-MA als Mentor), Shadow-Tasks, kleine erste Verantwortung",
        "Monat 1-Review: 1-zu-1 mit Founder, Feedback in beide Richtungen, Klärung Erwartungen",
        "Monat 3-Review: erste echte KPI-Performance-Check, Adjust-Erwartungen wenn nötig",
        "Monat 6-Review: Probezeit-Ende-Entscheidung (Continue / Befristen / Entlassen)",
        "Documentation: Onboarding-Doc in Notion mit allen wichtigen Infos → Skalierbar für Hire 2-10"
      ],
      "description": "Strukturiertes Onboarding ist Retention-Hebel. Mitarbeiter die schlecht onboarded werden quitten 2-3x häufiger in Jahr 1."
    },
    "trennung-kuendigung": {
      "checklist": [
        "Trennungs-Entscheidung dokumentieren: Performance-Issues + Gespräche + Verbesserungs-Versuche",
        "Probezeit-Kündigung: 2 Wochen Frist, kein Grund nötig (innerhalb 6 Monaten)",
        "Verhaltens-Kündigung: Abmahnung Pflicht (mind. 1×, oft 2×) bevor Kündigung möglich",
        "Aufhebungsvertrag: oft besser als Kündigung, keine Sperrzeit ALG bei einvernehmlich + Abfindung-Klausel",
        "Abfindungs-Bandbreite: 0,5-1 Monatsgehalt pro Beschäftigungs-Jahr (Faustregel, kein gesetzlicher Anspruch)",
        "Freistellung: ab Kündigungs-Ausspruch unwiderruflich freistellen → kein Wissensabfluss, Resturlaub abgegolten",
        "Abmeldung Sozialversicherung: Krankenkasse + BG + Lohnsteuer-Schluss-Meldung via ELSTER",
        "Arbeitszeugnis erstellen: qualifiziertes Zeugnis ist Pflicht, neutrale Sprache, keine geheimen Codes"
      ],
      "externalLinks": [
        {
          "label": "Bundesagentur, Pflichten bei Trennung",
          "url": "https://www.arbeitsagentur.de"
        }
      ],
      "warning": "Nach 6 Monaten Probezeit + Betrieb >10 MA: KSchG-Schutz aktiv → Kündigung nur mit triftigem Grund (verhaltens-, personen-, betriebsbedingt) + Sozialauswahl. Risiko Kündigungsschutz-Klage hoch.",
      "extendedNotes": [
        "**KSchG-Schutz greift bei**: >6 Monate Beschäftigung UND >10 Mitarbeiter im Betrieb (Vollzeit-Äquivalente).",
        "**Sperrzeit ALG vermeiden**: Aufhebungsvertrag mit Abfindung in Höhe einer ordentlichen Kündigungsfrist UND klarem betriebs-/verhaltensbedingten Hintergrund → keine Sperrzeit",
        "**Massenentlassung**: ab 6 Kündigungen in 30 Tagen + >20 MA = §17 KSchG Anzeigepflicht bei BA"
      ],
      "description": "Trennungs-Gespräch + KSchG-konforme Kündigung + Aufhebungsvertrag-Alternative. Saubere Trennungen schützen vor Klagen."
    }
  },
  "hiring-freelancer": {
    "werkvertrag-sauber aufgesetzt": {
      "checklist": [
        "Werkvertrag-Pflicht: konkrete Werk-Definition (z.B. 'Fertige iOS-App nach Spec X')",
        "Dienstvertrag (§611 BGB) als Alternative: Zeit-/Beratungs-Leistung ohne fixiertes Ergebnis. Höheres Scheinselbst-Risiko",
        "Werk-Übergabe + Abnahme-Klausel: Werk gilt als geliefert nach schriftlicher Abnahme",
        "Eigenverantwortlichkeit: Freelancer entscheidet selbst über Arbeitszeit + Arbeitsort + Methode",
        "Mehrere Auftraggeber: Klausel im Vertrag dass Freelancer auch für andere arbeitet (Anti-Scheinselbst)",
        "Haftung: für Werk-Mängel + Folgeschäden, kann begrenzt werden",
        "Geheimhaltungs-Klausel: für Customer-Data + IP-Schutz"
      ],
      "externalLinks": [
        {
          "label": "BGB §631 (Werkvertrag)",
          "url": "https://www.gesetze-im-internet.de/bgb/__631.html"
        },
        {
          "label": "DRV-Statusfeststellungs-Antrag",
          "url": "https://www.deutsche-rentenversicherung.de"
        }
      ]
    },
    "scheinselbst-vermeidung": {
      "warning": "Scheinselbstständigkeit-Aufdeckung = Nachzahlung 4-Jahre-Sozialversicherungs-Beiträge (AG + AN-Anteil) + Strafverfahren wegen Vorenthaltens von Sozialbeiträgen (§266a StGB). EXISTENZBEDROHEND.",
      "extendedNotes": [
        "**Top-5-Scheinselbst-Indikatoren**: 1) >5/6 Umsatz von 1 Auftraggeber, 2) fester Arbeitsort beim Auftraggeber, 3) Weisungsgebundenheit, 4) Eingliederung in Auftraggeber-Organisation, 5) keine eigene Infrastruktur",
        "**Anti-Scheinselbst**: Freelancer hat 3+ Auftraggeber gleichzeitig, eigenes Office/Büro, eigenes Equipment, eigene Werkverträge",
        "**Statusfeststellungs-Verfahren**: vor Engagement bei DRV einreichen (kostenfrei), gibt rechtliche Sicherheit ob Selbstständig oder Scheinselbst",
        "**Worst-Case-Math**: Freelancer 5k €/Mon × 12 Mon × 4 Jahre × 40 % SV (AG+AN) = 96k € Nachzahlung + Strafe + Anwalt",
        "**Safe-Practice**: Vertrag dokumentiert mehrere Auftraggeber, Werkverträge statt Dienstverträge, Eigenes Equipment"
      ]
    },
    "rechnungsstellung": {
      "checklist": [
        "Freelancer-Rechnung: mit USt-ID, fortlaufende Rechnungs-Nr, Leistung + Datum + Brutto/Netto",
        "Standard-USt: 19 % (Beratung, Programming, Design)",
        "Kleinunternehmer §19 UStG-Hinweis bei KU-Freelancer (keine USt-Berechnung)",
        "Reverse-Charge bei EU-B2B-Freelancern: §13b UStG-Hinweis, USt-Schuldner ist Empfänger",
        "Drittland-Freelancer (USA, UK Post-Brexit): Reverse-Charge bei B2B, keine USt-Ausweis",
        "Zahlungsziel: Net-14 / Net-30 (Standard), schneller = bessere Beziehung"
      ]
    },
    "freelancer-pool": {
      "checklist": [
        "Pro Skill-Set 3-5 Freelancer als Pool (z.B. 3 Programmierer, 3 Designer, 3 Texter)",
        "Recruiting via Upwork (Mid-Market), Toptal (Premium), Fiverr (Bootstrap), LinkedIn-Outreach",
        "Test-Project: 200-500 € initialer Auftrag um Quality + Fit zu prüfen",
        "Verfügbarkeits-Tracking: monatlich kurz Check-in mit jedem Freelancer",
        "Reorientation bei Skalierung: Top-Performer als 'Lead-Freelancer' positionieren, koordinieren andere Freelancer"
      ],
      "externalLinks": [
        {
          "label": "Upwork",
          "url": "https://www.upwork.com"
        },
        {
          "label": "Toptal (Premium)",
          "url": "https://www.toptal.com"
        },
        {
          "label": "Fiverr",
          "url": "https://www.fiverr.com"
        }
      ],
      "description": "Single-Freelancer-Risiko ist hoch. 3-5 pro Skill-Set für Resilienz + Skalierungs-Hebel."
    }
  },
  "hiring-minijob-werkstudent": {
    "minijob-538": {
      "checklist": [
        "Minijob-Grenze: max 603 €/Mon Brutto (Stand 2026, dynamisch an Mindestlohn 13,90 € gekoppelt; 7.236 €/Jahr)",
        "Lohnneben-Kosten: 13 % KV + 15 % RV (AG-Anteil) + 2 % Pauschalsteuer = ~30 % AG-Belastung",
        "Anmeldung: bei Minijob-Zentrale (online, kostenlos)",
        "Arbeitsvertrag: schriftlich Pflicht, einfacher als Vollzeit-Vertrag",
        "Werkstudent-vs-Minijob: Minijob max 603€/Mon, Werkstudent bis 1.000+€ möglich aber max 20h/Woche während Semester",
        "Probezeit + Kündigung: gleiche Regeln wie Vollzeit (Probezeit 6 Mon, Kündigungsfrist 4 Wochen ab Mon 7)"
      ],
      "externalLinks": [
        {
          "label": "Minijob-Zentrale",
          "url": "https://www.minijob-zentrale.de"
        }
      ]
    },
    "werkstudent-status": {
      "checklist": [
        "Werkstudent-Status-Voraussetzungen: immatrikuliert + max 20h/Woche während Vorlesungszeit (in Ferien 40h+ OK)",
        "Immatrikulations-Bescheinigung: max 3 Monate alt, jährlich neu",
        "Reduzierte SV: nur Rentenversicherung 9,3 % AG-Anteil + 9,3 % AN-Anteil (= 18,6 % total)",
        "KEINE KV/PV/ALV-Pflicht: Student bleibt in Familienversicherung oder studentischen KV",
        "Stundenlohn: Mindestlohn (13,90 €/h ab 01.01.2026) PFLICHT, gerne mehr",
        "Vertrag: einfacher als Vollzeit, fokussiert auf Stunden + Stundenlohn + Tätigkeit",
        "Steuer: bis 1.180 €/Mon meist steuerbegünstigt (Grundfreibetrag-Verteilung)"
      ],
      "externalLinks": [
        {
          "label": "Studentenwerk Status-Info",
          "url": "https://www.studentenwerke.de"
        }
      ]
    },
    "midi-job-zone": {
      "extendedNotes": [
        "**Midijob-Zone**: 603,01 € bis 2.000 €/Mon Brutto (Stand 2026)",
        "**AG-Seite**: volle SV-Beiträge ~21 % wie bei Vollzeit",
        "**AN-Seite**: reduzierte SV-Beiträge → mehr Netto in dieser Zone",
        "**Anwendung**: gut für Teilzeit-Hires mit etwas mehr Stunden als Minijob, aber unter Vollzeit",
        "**Steuerlich**: normal versteuert (kein Pauschalsteuer wie bei Minijob)"
      ]
    },
    "use-cases": {
      "externalLinks": [
        {
          "label": "→ Hiring-Festanstellung Track",
          "url": "/playbook/hiring-festanstellung"
        },
        {
          "label": "→ Hiring-Freelancer Track",
          "url": "/playbook/hiring-freelancer"
        }
      ],
      "extendedNotes": [
        "**Minijob (603€/Mon)**: Test-Phase für neue Rolle, Side-Tasks (Social-Media, Customer-Support-Side-Gig), Mini-Aushilfe",
        "**Werkstudent (max 20h/Woche)**: technische Aufgaben (Code, Design), günstiger Premium-Skill, oft langfristige Festanstellung-Pipeline",
        "**Midijob (1.000-2.000€/Mon)**: Teilzeit-Rolle mit ernsthafterer Verantwortung (Marketing-Specialist Halbzeit)",
        "**Festanstellung**: ab 2.500€+/Mon, Full-Time-Commitment, Skalierungs-Hebel",
        "**Freelancer**: spezialisierte Projekt-Arbeit, keine langfristige Bindung, höchste Flexibilität",
        "**Hire-Sequenz typisch**: Freelancer (test) → Werkstudent (validate) → Festanstellung (commit) bei guter Performance"
      ],
      "description": "Entscheidungs-Logik je Bedürfnis. Festanstellung nicht immer best Option."
    }
  },
  "amazon-brand-registry": {
    "voraussetzungen": {
      "checklist": [
        "Aktive eingetragene Marke oder anhängige Markenanmeldung bei einem Markenamt eines Landes mit Amazon-Store (z. B. DPMA, EUIPO, USPTO)",
        "Wortmarke oder Wort-Bildmarke mit Wörtern, Buchstaben oder Ziffern; eine reine Bildmarke ohne Text reicht nicht",
        "Markenname im Antrag = Text der eingetragenen bzw. angemeldeten Marke",
        "Du bist Markeninhaber; Agenturen oder Vertreter fügt der Inhaber später als Nutzer hinzu",
        "Registrier- oder Anmeldenummer der Marke parat",
        "Seller-Central- oder Vendor-Central-Zugang (dieselben Zugangsdaten für Brand Registry nutzen)"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Registry (offiziell)",
          "url": "https://sell.amazon.de/brand-registry"
        },
        {
          "label": "Amazon IP Accelerator",
          "url": "https://sell.amazon.de/brand-registry/ip-accelerator"
        },
        {
          "label": "DPMA: Marke anmelden",
          "url": "https://www.dpma.de/marken/anmeldung/index.html"
        },
        {
          "label": "DPMA: Gebühren Marken",
          "url": "https://www.dpma.de/service/gebuehren/marken/index.html"
        },
        {
          "label": "EUIPO",
          "url": "https://euipo.europa.eu"
        },
        {
          "label": "→ Guide: Marke anmelden",
          "url": "/guides/marke-anmelden"
        },
        {
          "label": "→ DPMA-Wizard",
          "url": "/tools/dpma-wizard"
        }
      ],
      "warning": "Weicht der Markenname im Antrag vom Text der Marke oder vom Aufdruck auf dem Produkt ab, lehnt Amazon ab. Bei einer Wort-Bildmarke muss das hochgeladene Bild genau dem Registereintrag entsprechen.",
      "extendedNotes": [
        "Amazon akzeptiert laut eigener Seite eine aktive eingetragene Marke oder eine anhängige Markenanmeldung (sell.amazon.de/brand-registry, Stand 07.12.2026). Du musst also nicht bis zur Eintragung warten. Die genauen Anforderungen je Markenamt zeigt Amazon nach dem Login.",
        "DPMA-Gebühr: 290 € bei elektronischer Anmeldung für bis zu drei Klassen, jede weitere Klasse 100 € (DPMA, Stand 07.12.2026).",
        "Selbst machen oder abgeben: Eine DPMA-Anmeldung schaffen viele selbst. Über IP Accelerator vermittelt Amazon geprüfte Kanzleien; die Kanzlei rechnet selbst ab, lass dir Festpreis und Leistungsumfang (Recherche, Klassen, Widerspruchsbetreuung) schriftlich geben."
      ]
    },
    "produkt-vorbereiten": {
      "checklist": [
        "Foto: Markenname oder Logo dauerhaft auf dem Produkt (gedruckt, graviert, eingenäht)",
        "Foto: Markenname auf der Verpackung",
        "Bilder müssen das echte Produkt zeigen, keine Entwürfe oder Renderings",
        "Liste der Produktkategorien, in denen die Marke verkauft wird",
        "Länder bzw. Amazon-Shops, in denen du verkaufst",
        "Markenurkunde oder Anmeldebestätigung als PDF"
      ],
      "warning": "Amazon verlangt, dass Markenname oder Logo dauerhaft auf Produkt oder Verpackung angebracht ist. Nachträglich aufgeklebte Etiketten reichen oft nicht."
    },
    "einreichen": {
      "checklist": [
        "Brand Registry mit den Seller-Central-Zugangsdaten öffnen",
        "Marke anlegen: Name, Markenamt, Registrier- oder Anmeldenummer, Kategorien, Länder",
        "Produkt- und Verpackungsfotos hochladen",
        "Bei Wort-Bildmarke: Bild hochladen, das exakt dem Registereintrag entspricht",
        "Amazon schickt einen Verifizierungscode an den Kontakt im Markenregister",
        "Code im Fall in Brand Registry zurückmelden",
        "Weitere Marken anderer Länder später im selben Konto hinzufügen"
      ],
      "externalLinks": [
        {
          "label": "Amazon Brand Registry (offiziell)",
          "url": "https://sell.amazon.de/brand-registry"
        }
      ],
      "extendedNotes": [
        "Der Code geht an den Kontakt, der im Register steht. Hast du selbst angemeldet, bist das du; hat eine Kanzlei angemeldet, geht er an die Kanzlei. Klär vorher, dass sie den Code schnell weiterleitet.",
        "Ein Brand-Registry-Konto gilt weltweit. Bei der Registrierung wählst du eine Markenbehörde, weitere Marken kannst du nach der Freigabe ergänzen.",
        "Die Prüfung dauert meist einige Tage nach Code-Eingabe; Rückfragen beantwortet Amazon im Fall."
      ]
    },
    "tools-aktivieren": {
      "checklist": [
        "A+ Content für die wichtigsten Produkte anlegen",
        "Markenshop (Brand Store) aufbauen",
        "Sponsored Brands und Sponsored Display einrichten",
        "Brand Analytics öffnen: Suchanfragen-Leistung, Warenkorbanalyse",
        "\"Einen Verstoß melden\" gegen Fälschungen und Rechteverletzungen nutzen",
        "Anreize für neue Marken prüfen: 10 % Rückerstattung auf die ersten 45.000 € Markenverkäufe, danach 5 % im ersten Jahr bis 900.000 €, 180 € Vine-Guthaben (Bedingungen in Seller Central)",
        "Amazon Vine für erste Bewertungen",
        "Später: Project Zero (Voraussetzung: \"Einen Verstoß melden\" in den letzten sechs Monaten mit mindestens 90 % Akzeptanz) und Transparency"
      ],
      "description": "Nach der Freigabe stehen A+ Content, Markenshop, Sponsored Brands, Brand Analytics und \"Einen Verstoß melden\" zur Verfügung. Neue Marken bekommen laut Amazon zusätzlich Rückerstattungen auf Markenverkäufe und Vine-Guthaben.",
      "externalLinks": [
        {
          "label": "Amazon: Project Zero",
          "url": "https://sell.amazon.de/brand-registry/project-zero"
        },
        {
          "label": "Amazon: Transparency",
          "url": "https://sell.amazon.de/brand-registry/transparency"
        },
        {
          "label": "→ Guide: Amazon Transparency",
          "url": "/guides/amazon-transparency"
        },
        {
          "label": "→ Marken-Monitor",
          "url": "/tools/marken-monitor"
        }
      ],
      "extendedNotes": [
        "Project Zero erlaubt es, Fälschungsangebote selbst zu entfernen. Wer es nutzt, muss laut Amazon eine Genauigkeit von mindestens 99 % halten.",
        "Markenschutz-Dienste wie Red Points oder BrandShield (siehe Anbieterprofile) lohnen sich meist erst, wenn Fälschungen regelmäßig auftauchen."
      ]
    }
  },
  "amazon-transparency": {
    "voraussetzungen": {
      "checklist": [
        "Marke in Brand Registry mit der Rolle Rechteinhaber",
        "Aktives registriertes Markenzeichen (so nennt es Amazon auf der Transparency-Seite; eine nur angemeldete Marke ist dort nicht als Voraussetzung genannt)",
        "GTIN für jedes Produkt, das du registrieren willst",
        "Du kannst auf jede hergestellte Einheit einen Code bringen, unabhängig davon, wo sie verkauft wird",
        "Drucker oder Etikettendienst bzw. Lieferant, der die Codes in den Verpackungsdruck übernimmt"
      ],
      "externalLinks": [
        {
          "label": "Amazon Transparency (DE)",
          "url": "https://sell.amazon.de/brand-registry/transparency"
        },
        {
          "label": "Amazon Transparency: Preise (US-Seite)",
          "url": "https://sell.amazon.com/brand-registry/transparency"
        },
        {
          "label": "→ Guide: Amazon Brand Registry",
          "url": "/guides/amazon-brand-registry"
        },
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
        }
      ],
      "warning": "Transparency-Codes vergibt nur Amazon (oder Amazon verknüpft deine eigenen Seriennummern). Codes selbst zu erzeugen oder zu kopieren ist Betrug und führt zur Sperre.",
      "extendedNotes": [
        "Wichtig: Nimmst du ein Produkt in Transparency auf, muss jede Einheit einen Code tragen, auch Ware, die du außerhalb von Amazon verkaufst. Einheiten ohne gültigen Code lehnt Amazon beim Wareneingang ab.",
        "Laut Amazon wurden über 2,7 Milliarden Produkteinheiten mit Transparency geschützt (sell.amazon.de, Stand 07.12.2026)."
      ]
    },
    "anmelden": {
      "checklist": [
        "Im Transparency-Portal mit den Brand-Registry-Zugangsdaten anmelden",
        "Marke für das Programm registrieren",
        "GTINs der Produkte eintragen, die du schützen willst",
        "Weg festlegen: Amazon-Codes (26 Zeichen, 2D-Code) oder eigene Seriennummern verknüpfen",
        "Weitere Nutzer (z. B. Lieferant, Druckerei) im Transparency-Konto hinzufügen"
      ],
      "externalLinks": [
        {
          "label": "Amazon Transparency (DE)",
          "url": "https://sell.amazon.de/brand-registry/transparency"
        },
        {
          "label": "Transparency-Portal",
          "url": "https://transparency.amazon.com"
        }
      ],
      "extendedNotes": [
        "Eigene Seriennummern lassen sich verbinden, wenn jede Einheit einen eindeutigen Code hat, die Codes extern scanbar sind (1D, QR oder 2D) und auf derselben Verpackungsseite wie die GTIN stehen, und die Nummern 7 bis 20 Zeichen lang sind (Amazon, Stand 07.12.2026)."
      ]
    },
    "codes-bestellen-anbringen": {
      "checklist": [
        "Codes je Produktionscharge in passender Menge bestellen",
        "Codes in den Verpackungsdruck oder als Etikett beim Lieferanten einplanen",
        "Gut sichtbar, scharf, nicht über Kante oder Falz",
        "Stichprobe vor dem Versand mit der Transparency-App scannen",
        "FBA: Überprüfung im Transparency-Portal starten; beim Selbstversand Codes bei der Bestellbestätigung in Seller Central angeben"
      ],
      "extendedNotes": [
        "Kosten laut Amazons US-Seite: keine Anmelde- oder Abogebühr, nur ein Preis je Code: 0,05 $ für 1 bis 1.000.000 Codes, 0,03 $ bis 10.000.000, 0,01 $ darüber; die Mengenstufe gilt kumuliert pro Jahr ab Kontoerstellung. Amazon schreibt, dass die Gebühren nach Menge und Region variieren; den Preis für dein Konto siehst du im Portal (Stand 07.12.2026).",
        "Plane die Codes in die Produktion ein. Tausende Einheiten nachträglich zu bekleben ist teuer und fehleranfällig.",
        "Selbst machen oder abgeben: Etikettendruck übernehmen Druckereien oder Prep-Dienstleister. Prüf, dass jedes Etikett genau einer Einheit zugeordnet wird und keine Codes doppelt verwendet werden."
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
        "Eigene Marke: GTINs bei GS1 Germany kaufen (SmartStarter10: 10 GTINs, 60 €/Jahr für Firmen bis 250.000 € Umsatz; GS1 Complete ab 160 €/Jahr plus ab 250 € einmalig)",
        "Keine gebrauchten oder weiterverkauften EANs aus Drittquellen; Amazon prüft, ob die GTIN zur Marke passt",
        "Alternativ: GTIN-Befreiung in Seller Central beantragen (z. B. Eigenmarke ohne Barcode, Handarbeit)",
        "Jeder Variante (Größe, Farbe, Menge) eine eigene GTIN zuordnen",
        "GTIN-Zuordnung in einer Tabelle festhalten"
      ],
      "externalLinks": [
        {
          "label": "GS1 Germany: GTIN kaufen",
          "url": "https://www.gs1-germany.de/ean-gtin-barcode/ean-kaufen/"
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
        "Im Katalog nach GTIN, Marke und Produkt suchen",
        "Identisches Produkt vorhanden: Angebot an die bestehende ASIN anhängen, kein neues Listing",
        "Nicht identisch (andere Menge, Farbe, Ausführung): eigene ASIN bzw. Variante",
        "Eigene Marke: vorher Brand Registry beantragen (angemeldete Marke reicht laut Amazon), damit du die Produktdaten kontrollierst",
        "Gesperrte Marke oder Kategorie? Erst Freischaltung beantragen (eigener Guide)"
      ],
      "externalLinks": [
        {
          "label": "→ Guide: Amazon Brand Registry",
          "url": "/guides/amazon-brand-registry"
        },
        {
          "label": "→ Guide: Freischaltung (Ungating)",
          "url": "/guides/reseller-freischaltung"
        }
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
        "Kostenlos starten: Autovervollständigung im Amazon-Suchfeld, Wettbewerber-Listings und deren Bewertungen. Tools wie Helium 10 oder Jungle Scout liefern geschätztes Suchvolumen, sind aber am Anfang kein Muss.",
        "Mit Brand Registry zeigt Brand Analytics echte Suchbegriff-Ränge und deine Anteile an Impressionen, Klicks und Käufen."
      ]
    },
    "listing-erstellen": {
      "checklist": [
        "Titel: Marke, Produkt, wichtigste Merkmale; Kategorie-Vorgaben zur Länge beachten, keine Werbephrasen",
        "Hauptbild: Produkt auf reinem Weiß, mind. 1.000 px an der längsten Seite für die Zoomfunktion",
        "Weitere Bilder: Anwendung, Maße, Lieferumfang, Details",
        "Fünf Bullet Points: Nutzen mit Beleg",
        "Beschreibung bzw. A+ Content (A+ mit Brand Registry)",
        "Suchbegriffe-Feld: ergänzende Begriffe, keine Wiederholung, keine fremden Markennamen",
        "Richtige Produktart und alle Pflichtattribute (Material, Maße, Zielgruppe)"
      ],
      "warning": "Falsche Kategorie oder fehlende Pflichtattribute = Listing wird unterdrückt (\"suppressed\") und ist nicht auffindbar.",
      "description": "Titel, Bilder und Bullets entscheiden über Sichtbarkeit und Conversion. Amazon hat klare Bild-/Text-Vorgaben."
    },
    "angebot-compliance": {
      "checklist": [
        "Preis und Zustand (neu) festlegen",
        "Versand wählen: FBA (Amazon versendet) oder selbst",
        "GPSR: Hersteller bzw. verantwortliche Person und Sicherheits-/Warnhinweise hinterlegen",
        "Elektrogeräte: WEEE-Registrierungsnummer hinterlegen (siehe WEEE-Guide)",
        "Verpackung: LUCID-Registriernummer hinterlegen (seit 12.08.2026 nach VerpackDG)",
        "Batterien: Registrierung nach Batterierecht, falls zutreffend",
        "Veröffentlichen und Listing live prüfen (Bilder, Varianten, BuyBox)"
      ],
      "extendedNotes": [
        "Fehlen GPSR-, WEEE- oder Verpackungsangaben, kann Amazon das Angebot sperren oder den Verkauf in einzelnen EU-Ländern blockieren.",
        "Neue Verkäufer werden laut Amazon automatisch für FBA New Selection angemeldet, wenn die erste Lieferung eines neuen Markenartikels innerhalb von 90 Tagen nach Erstellung des Angebots im Logistikzentrum eingeht; das bringt u. a. kostenlose monatliche Lagerung für berechtigte neue ASINs (Stand 07.12.2026)."
      ],
      "description": "Preis, Versandart und, wichtig, die regulatorischen Nachweise, bevor du veröffentlichst.",
      "externalLinks": [
        {
          "label": "→ Ratgeber: GPSR für Händler",
          "url": "/ratgeber/gpsr-verordnung-haendler"
        },
        {
          "label": "→ Ratgeber: LUCID anmelden",
          "url": "/ratgeber/lucid-verpackungsregister-anmelden"
        },
        {
          "label": "→ Guide: WEEE-Registrierung",
          "url": "/guides/weee-registrierung"
        }
      ]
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
        "Reihenfolge der Hebel: gute Bilder und erste Bewertungen, dann Werbung auf das Hauptkeyword, dann Preis- oder Coupon-Aktion. Ohne Bewertungen bringt Werbung wenig.",
        "Vine (mit Brand Registry) ist der zulässige Weg zu ersten Bewertungen. Neue Marken bekommen laut Amazon 180 € Vine-Guthaben; Gegenleistungen für Bewertungen sind verboten.",
        "Neue Verkäufer bekommen laut Amazon bis zu 850 € Guthaben für Sponsored Products (Stand 07.12.2026)."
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
        "Manche Kategorien (z.B. bestimmte Elektronik, Marken-Restriktionen) brauchen zusätzlich Hersteller-Erlaubnis",
        "Amazon: Anträge für Kategorien mit Freischaltung gibt es nur im Tarif Professionell",
        "OTTO: nur Neuware mit EAN; Kaufland: offizielle EAN für jedes Produkt"
      ],
      "warning": "Nicht auf gut Glück listen, ein abgelehnter/auffälliger Antrag erschwert spätere Freischaltungen. Erst Anforderungen sauber sammeln.",
      "extendedNotes": [
        "Laut Amazons Tarifvergleich kannst du nur mit dem Tarif Professionell (39 € zzgl. USt/Monat) Produkte in Kategorien verkaufen, die eine Freischaltung erfordern (sell.amazon.de/preisgestaltung, Stand 07.12.2026).",
        "Ist ein Produkt in Amazon Transparency, brauchst du für jede Einheit einen gültigen Code. Ohne Code nimmt Amazon die Ware nicht an, auch wenn die Marke freigeschaltet ist."
      ]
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
        },
        {
          "label": "→ Guide: Amazon Transparency",
          "url": "/guides/amazon-transparency"
        },
        {
          "label": "→ Guide: Kaufland launchen",
          "url": "/guides/kaufland-launch"
        },
        {
          "label": "→ Guide: OTTO Market",
          "url": "/guides/otto-produkt-anlegen"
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
        "Tarif Professionell wählen (39 € zzgl. USt/Monat); Einzelanbieter (0,99 € zzgl. USt je verkauftem Artikel) nur bei sehr wenigen Verkäufen",
        "Bereithalten: E-Mail, Telefonnummer, Kredit- oder Debitkarte, Bankdaten, USt-IdNr. (falls registriert)",
        "Firmendaten exakt wie in Gewerbeanmeldung bzw. Handelsregister eingeben",
        "Ausweis oder Reisepass und einen Nachweis mit Name und Anschrift (z. B. Kontoauszug)",
        "Bei GmbH/UG: wirtschaftlich Berechtigte und Vertreter angeben",
        "Videotermin oder Adressprüfung per Code abwarten, Originale bereithalten"
      ],
      "externalLinks": [
        {
          "label": "Amazon: Verkaufen bei Amazon",
          "url": "https://sell.amazon.de/informationen"
        },
        {
          "label": "Amazon: Preise und Tarife",
          "url": "https://sell.amazon.de/preisgestaltung"
        },
        {
          "label": "Amazon Seller Central",
          "url": "https://sellercentral.amazon.de/"
        }
      ],
      "warning": "Daten müssen 1:1 zu deinen offiziellen Unterlagen passen (Name, Adresse, Rechtsform). Abweichungen blockieren die Verifizierung und kosten Wochen.",
      "extendedNotes": [
        "Nur der Tarif Professionell erlaubt laut Amazon Werbung, Berichte und APIs, mehrere Nutzer, Massen-Upload, eigene Versandkosten und Anträge für Kategorien mit Freischaltung. Auch der Multi-Channel-Versand (MCF) setzt Professionell voraus.",
        "Amazon nennt als Faustregel: ab mehr als 40 verkauften Artikeln im Monat ist Professionell günstiger. Den Tarif kannst du jederzeit wechseln.",
        "Neue Verkäufer bekommen laut Amazon Anreize im Wert von über 47.250 €, u. a. Rückerstattungen auf Markenverkäufe, 180 € Vine-Guthaben, 90 € Versandguthaben beim Partnerspediteur-Programm, bis zu 850 € Werbeguthaben (Stand 07.12.2026). Viele davon setzen Brand Registry oder FBA voraus."
      ]
    },
    "steuer-ust": {
      "checklist": [
        "Deutsche USt-IdNr. im Steuerbereich hinterlegen",
        "Steuerinterview ausfüllen und Produktsteuercodes (19 %/7 %) korrekt setzen",
        "Lagerung im Ausland (Pan-EU, Programm Mitteleuropa mit PL und CZ): in jedem Lagerland eine USt-Registrierung, bevor du die Lagerung aktivierst",
        "Fernverkäufe an Privatkunden in andere EU-Länder über 10.000 € im Jahr: USt des Ziellands, Meldung über OSS beim BZSt oder Registrierung je Land",
        "Kleinunternehmer: keine USt ausweisen, Einstellungen entsprechend; Fernverkäufe ins EU-Ausland gesondert prüfen",
        "Steuerberater mit Amazon-Erfahrung einbinden und den Umsatzsteuer-Transaktionsbericht monatlich übergeben"
      ],
      "warning": "Wer FBA-Pan-EU aktiviert, lagert automatisch in mehreren Ländern → dort sofort USt-pflichtig. Erst Registrierungen klären, DANN Pan-EU einschalten, sonst drohen Nachzahlungen.",
      "extendedNotes": [
        "OSS ersetzt nicht die Registrierung im Lagerland. OSS deckt nur Fernverkäufe an Privatkunden in andere EU-Länder ab, nicht Verkäufe aus einem ausländischen Lager an Kunden im selben Land und nicht Umlagerungen.",
        "10.000-€-Schwelle nach § 3c Abs. 4 UStG: Liegen die EU-Fernverkäufe im Vorjahr und im laufenden Jahr nicht darüber, gilt deutsche USt."
      ],
      "externalLinks": [
        {
          "label": "BZSt: One-Stop-Shop (OSS)",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/one_stop_shop_eu_node.html"
        },
        {
          "label": "→ Guide: Pan-EU FBA",
          "url": "/guides/pan-eu-fba"
        },
        {
          "label": "→ Guide: OSS-Anmeldung",
          "url": "/guides/oss-anmeldung"
        },
        {
          "label": "→ Amazon-USt-Tool",
          "url": "/tools/amazon-ust"
        },
        {
          "label": "Taxdoo (Anbieterprofil)",
          "url": "/anbieter/taxdoo"
        },
        {
          "label": "hellotax (Anbieterprofil)",
          "url": "/anbieter/hellotax"
        }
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
      "description": "Festlegen, in welchen Ländern du verkaufst, und wie du das Konto pausierst, ohne Kennzahlen zu ruinieren.",
      "extendedNotes": [
        "Wer FBA nutzt und nur in Deutschland lagern will, prüft in den Versandeinstellungen, ob die Lagerung in anderen Ländern (Pan-EU, Programm Mitteleuropa) deaktiviert ist."
      ]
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
        "Gewerbe angemeldet; Einzelunternehmen mit Gewerbeschein reicht",
        "Registrierung mit Firmendaten, USt-IdNr. und Ansprechpartner",
        "Identitätsprüfung per IDnow, Unterlagen nach Rechtsform",
        "Wirtschaftlich Berechtigte angeben",
        "Bankverbindung je Vertriebskanal und Zwei-Faktor-Authentifizierung einrichten",
        "Tarif wählen: Basic 39,95 € oder Plus 59,95 € zzgl. USt/Monat, gilt für alle Kaufland-Marktplätze",
        "Länder wählen: DE und optional AT, CZ, SK, PL, FR, IT, ES, NL"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Voraussetzungen und Registrierung",
          "url": "https://www.kauflandglobalmarketplace.com/haendler-registrierung/"
        },
        {
          "label": "Kaufland: Konditionen und Provisionen",
          "url": "https://www.kauflandglobalmarketplace.com/konditionen/"
        },
        {
          "label": "Kaufland Seller Portal (Login)",
          "url": "https://sellerportal.kaufland.de"
        },
        {
          "label": "→ Guide: Kaufland launchen",
          "url": "/guides/kaufland-launch"
        }
      ]
    },
    "produkt": {
      "checklist": [
        "EAN prüfen: Produkt schon im Katalog? Dann nur ein Angebot anhängen",
        "Neues Produkt: Pflichtattribute EAN, Kategorie, Titel, Beschreibung, Hersteller, Bild",
        "Kategoriespezifische Pflichtattribute ergänzen (laut Kaufland-Übersicht)",
        "Bilder nach Produktdaten-Guideline",
        "Upload-Weg: Seller Portal, Datei-Import (CSV/XML) oder API bzw. Software-Partner",
        "Berichte \"ungültige Artikel\" und \"nicht gefundene EANs\" prüfen"
      ],
      "warning": "Falsche/abweichende EAN führt zu Fehlmatch mit einem fremden Produkt, immer die korrekte GS1-EAN deines Produkts verwenden.",
      "externalLinks": [
        {
          "label": "Kaufland: Pflichtattribute je Kategorie",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/produktdaten/produktdaten-pflichtattribute/"
        },
        {
          "label": "Kaufland: Produktdaten-Guideline",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/produktdaten/produkdaten-guideline/"
        }
      ]
    },
    "angebot-versand": {
      "checklist": [
        "Preis, Bestand und Bearbeitungszeit je Angebot setzen",
        "Optional Tiefstpreis hinterlegen, um Smart Pricing zu aktivieren",
        "Versandgruppen mit Transportzeit je Region anlegen",
        "Jede Sendung mit Sendungsnummer verschicken (Ziel mindestens 80 %)",
        "Selbstversand oder Fulfillment by Kaufland"
      ],
      "externalLinks": [
        {
          "label": "Kaufland: Smart Pricing",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/smart-pricing/"
        },
        {
          "label": "Kaufland: Versand-Einstellungen",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/verkaufen/einstellungen/versand-einstellungen/"
        }
      ]
    },
    "compliance": {
      "checklist": [
        "LUCID-Registriernummer (Verpackungsregister, VerpackDG) hinterlegen",
        "Elektrogeräte: WEEE-Registrierungsnummer (siehe WEEE-Guide)",
        "USt-IdNr. und ggf. OSS-Nummer für grenzüberschreitende Verkäufe",
        "GPSR: Hersteller bzw. verantwortliche Person und Sicherheitsinformationen",
        "Für FR, IT, ES, NL: EPR-Registrierungen je Land oder EPR-Service by Kaufland"
      ],
      "description": "Kaufland verlangt die Registriernummern für Verpackung (LUCID) und ggf. Elektrogeräte (WEEE), dazu GPSR-Angaben. Für Frankreich, Italien, Spanien und die Niederlande kommen eigene EPR-Registrierungen dazu.",
      "externalLinks": [
        {
          "label": "Kaufland: EPR-Richtlinien",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/epr-richtlinien/"
        },
        {
          "label": "Kaufland: GPSR",
          "url": "https://www.kauflandglobalmarketplace.com/seller-university/formale-rahmenbedingungen/gpsr/"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "→ Guide: WEEE-Registrierung",
          "url": "/guides/weee-registrierung"
        }
      ]
    }
  },
  "otto-produkt-anlegen": {
    "voraussetzungen": {
      "checklist": [
        "Firmensitz in Deutschland, den Niederlanden, Polen, Österreich, Frankreich oder Dänemark (Dänemark als Pilot)",
        "Zugelassene Rechtsform; in Deutschland u. a. Einzelunternehmen ohne Handelsregistrierung, e.K., GbR, GmbH, UG, KG, OHG, AG",
        "Kleinunternehmer nach § 19 UStG sind ausgeschlossen",
        "Eigene USt-IdNr. des Sitzlands; Organschaften mit gemeinsamer USt-IdNr. können nicht angebunden werden; Firmen außerhalb Deutschlands nehmen am OSS teil",
        "Versand aus einem Lager in Deutschland oder der EU",
        "Retouren in ein Lager in Deutschland oder in DK, FR, IT, NL, AT, PL, ES, CZ",
        "Deutschsprachiger Kundenservice",
        "Nur Neuware, jedes Produkt mit EAN, Sortiment aus den freigegebenen Produktgruppen",
        "Bewerbung über das Registrierungsformular auf otto.market"
      ],
      "externalLinks": [
        {
          "label": "OTTO Market: Checkliste",
          "url": "https://www.otto.market/de/checkliste.html"
        },
        {
          "label": "OTTO Market: Formalien",
          "url": "https://www.otto.market/de/sofunktionierts/formalien.html"
        },
        {
          "label": "OTTO Market: Sortimente und Provisionen",
          "url": "https://www.otto.market/de/sofunktionierts/sortimente-uebersicht.html"
        },
        {
          "label": "OTTO Market: Bewerbung",
          "url": "https://www.otto.market/de/registrierungsformular.html"
        },
        {
          "label": "OTTO Market (Anbieterprofil)",
          "url": "/anbieter/otto-market"
        }
      ],
      "warning": "Kleinunternehmer nach § 19 UStG nimmt OTTO nicht auf, ebenso Organschaften mit gemeinsamer USt-IdNr. Ein deutsches Lager ist dagegen nicht mehr nötig, Versand aus der EU ist erlaubt.",
      "extendedNotes": [
        "Kosten laut OTTO-FAQ (Stand 07.12.2026): Grundgebühr 99,90 € zzgl. USt im Monat, erstmals berechnet ab dem Monat nach der technischen Verkaufsfähigkeit, auch wenn noch keine Produkte eingespielt sind. Kündigung mit einem Monat Frist zum Monatsende.",
        "Provision je Produktgruppe auf Verkaufspreis und Versandkosten (jeweils inkl. MwSt.), Payment-Gebühr von 2,7 % bereits enthalten. Beispiele: Elektronik 7 %, PC-Komponenten 7 %, Spielekonsolen 8 %, Kopfhörer 12 %, Küchenkleingeräte 15 %, Technik-Zubehör 15 %, Schmuck 22 % auf den Anteil bis 100 €. Einige Gruppen haben preisabhängige Staffeln.",
        "OTTO prüft jede Bewerbung einzeln. Ältere Anleitungen nennen ein deutsches Lager und eine deutsche Rechtsform als Pflicht; das gilt seit der Öffnung für EU-Händler nicht mehr."
      ]
    },
    "anbindung": {
      "checklist": [
        "Zugangsdaten zu OTTO Partner Connect per E-Mail erhalten",
        "Zwei-Faktor-Authentifizierung mit Authenticator-App einrichten (Pflicht bei jedem Login)",
        "Nutzungsbedingungen (Otto GmbH & Co. KGaA) und Zahlungsdiensterahmenvertrag (OTTO Payments) zustimmen; Firmenname und USt-IdNr. werden mit dem BZSt abgeglichen",
        "Legitimationsprüfung von OTTO Payments: Angaben zu Antragsteller, Firma, gesetzlichen Vertretern, wirtschaftlich Berechtigten und Dokumente hochladen (Dauer bis zu 15 Werktage)",
        "Ab Anbindung an OTTO Payments läuft die Grundgebühr",
        "Technische Anbindung: direkt über die OTTO Market API oder über einen Dienstleister bzw. Connector",
        "Testprodukte anlegen und Prozesse (Bestellung, Versand, Retoure) durchspielen"
      ],
      "externalLinks": [
        {
          "label": "OTTO Market: Anmeldung (Ablauf)",
          "url": "https://www.otto.market/de/sofunktionierts/anmeldung.html"
        },
        {
          "label": "OTTO Partner Connect",
          "url": "https://www.otto.market/de/sofunktionierts/otto-partner-connect.html"
        },
        {
          "label": "OTTO Market API (Dokumentation)",
          "url": "https://api.otto.market/docs"
        },
        {
          "label": "OTTO Market: Dienstleister",
          "url": "https://www.otto.market/de/vorteile-und-services/dienstleister.html"
        },
        {
          "label": "plentymarkets (Anbieterprofil)",
          "url": "/anbieter/plentymarkets"
        },
        {
          "label": "JTL-Wawi (Anbieterprofil)",
          "url": "/anbieter/jtl-wawi"
        },
        {
          "label": "Xentral (Anbieterprofil)",
          "url": "/anbieter/xentral"
        },
        {
          "label": "Tradebyte (Anbieterprofil)",
          "url": "/anbieter/tradebyte"
        },
        {
          "label": "Channable (Anbieterprofil)",
          "url": "/anbieter/channable"
        },
        {
          "label": "Billbee (Anbieterprofil)",
          "url": "/anbieter/billbee"
        }
      ],
      "extendedNotes": [
        "Kleinere Händler binden OTTO meist über ihre Warenwirtschaft oder einen Connector an, größere direkt über die API. Frag beim Anbieter nach, ob OTTO-Bestellungen, Versandmeldungen, Retouren und Bestände automatisch laufen und was der Kanal kostet.",
        "Weil die Grundgebühr ab der Anbindung an OTTO Payments läuft, lohnt es sich, Produktdaten und Anbindung vorher fertig vorzubereiten."
      ],
      "description": "Nach der Zusage bekommst du Zugang zu OTTO Partner Connect. Es folgen Zwei-Faktor-Authentifizierung, Vertragszustimmung, die Legitimationsprüfung von OTTO Payments (bis zu 15 Werktage) und die technische Anbindung über API oder Dienstleister."
    },
    "produkt": {
      "checklist": [
        "Produktgruppe prüfen: Ist sie auf OTTO Market verkaufsfähig? (Sortimente-Übersicht)",
        "Korrekte Kategorie und alle Pflichtattribute füllen",
        "EAN je Variante, nur Neuware",
        "Titel und ausführliche Beschreibung, keine unbelegten Werbeaussagen",
        "Bilder nach OTTO-Bildrichtlinien",
        "Varianten (Größe, Farbe) sauber strukturieren",
        "Nachhaltigkeits- und Ausschlussregeln beachten (z. B. kein Echtpelz, kein PVC in Verpackungen und Textilien)"
      ],
      "externalLinks": [
        {
          "label": "OTTO Market: Sortimente und Provisionen",
          "url": "https://www.otto.market/de/sofunktionierts/sortimente-uebersicht.html"
        },
        {
          "label": "OTTO Market: Checkliste (Ausschlüsse)",
          "url": "https://www.otto.market/de/checkliste.html"
        }
      ]
    },
    "service-compliance": {
      "checklist": [
        "Versand mit DHL, DHL Express, GLS, Hermes, DPD oder UPS",
        "Retouren nach Deutschland nur mit DHL, GLS oder Hermes; in EU-Länder nur DHL eCommerce",
        "Jede Sendung, auch Retouren, mit Sendungsnummer",
        "LUCID (Verpackungsregister, VerpackDG) und bei Elektro WEEE hinterlegen",
        "GPSR: Hersteller bzw. verantwortliche Person und Sicherheitsinformationen",
        "USt-IdNr. und ggf. OSS korrekt",
        "Kundenanfragen im Partner Connect zügig beantworten, Lieferzeiten einhalten"
      ],
      "warning": "OTTO ist service-getrieben: schlechte Liefer-/Stornoquoten führen schnell zu Sichtbarkeitsverlust oder Sperrung. Erst mit sauberer Logistik starten.",
      "description": "OTTO erwartet hohe Service-Standards und prüft die übliche EU-Compliance.",
      "externalLinks": [
        {
          "label": "OTTO Market: Versand und Retouren",
          "url": "https://www.otto.market/de/sofunktionierts/versand-retouren.html"
        },
        {
          "label": "OTTO Market: Abrechnung",
          "url": "https://www.otto.market/de/vorteile-und-services/abrechnung.html"
        },
        {
          "label": "LUCID Verpackungsregister",
          "url": "https://lucid.verpackungsregister.org"
        },
        {
          "label": "→ Guide: WEEE-Registrierung",
          "url": "/guides/weee-registrierung"
        }
      ],
      "extendedNotes": [
        "Auszahlung laut OTTO: wöchentlich donnerstags, mit einer Fälligkeit von 14 Tagen. Gebühren und Provisionen werden mit deinem Guthaben verrechnet.",
        "Für Retouren in EU-Länder ohne eigenes Retourenlager bietet OTTO eine DHL-Konsolidierung über Göttingen an."
      ]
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
        "US-Amex (Global Card Relationship): braucht bestehende Amex-Karte + echte US-Adresse + US-Phone. Eine LLC ist dafür nicht nötig, eine US-Adresse schon.",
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
        {
          "name": "goal",
          "label": "Primär-Ziel (Amazon/Amex/TikTok/Target)"
        },
        {
          "name": "entity",
          "label": "Gewählte Entity (SMLLC / C-Corp / keine)"
        }
      ],
      "externalLinks": [
        {
          "label": "Guide: US-LLC gründen (Wyoming/Delaware/New Mexico)",
          "url": "/guides/us-llc"
        },
        {
          "label": "Tool: US-LLC Setup-Wizard",
          "url": "/cockpit/us-llc-wizard"
        },
        {
          "label": "Anbieter: Stripe Atlas, Firstbase, doola im Vergleich",
          "url": "/anbieter/stripe-atlas"
        }
      ],
      "extendedNotes": [
        "Single-Member-LLC (SMLLC): IRS behandelt sie als „disregarded entity” → 0 % US-Bundessteuer, solange nicht ETBUS. Gegenüber Plattformen gibst du W-8BEN-E ab, kein W-9. Für Amazon & Amex perfekt.",
        "C-Corporation: eigene Steuerperson (21 % Corporate Tax + ggf. Quellensteuer auf Ausschüttung = Doppelbesteuerung). Der Grund, sie trotzdem zu nehmen: TikTok Shop verlangt ein W-9, das kann eine foreign-owned SMLLC nicht wahrheitsgemäß abgeben, eine US-C-Corp schon.",
        "Bundesstaat: Wyoming und New Mexico sind günstig im Unterhalt (Wyoming mind. 60 $/Jahr, New Mexico ohne Annual Report). Delaware kostet 400 $ Annual Tax pro Jahr und lohnt sich vor allem mit Investorenplänen.",
        "Merke: Für den reinen Amazon.com-Start brauchst du oft gar keine US-Firma, die deutsche GmbH/Einzelunternehmen + W-8BEN-E + Payoneer genügt. Entity lohnt für US-Banking, US-Cards und TikTok."
      ],
      "description": "SMLLC vs. C-Corp ist die Weichenstellung: Die SMLLC ist steuerlich schlank (0 % / W-8), scheitert aber an TikToks W-9-Pflicht. Die C-Corp löst das W-9-Problem, kostet aber Doppelbesteuerung. Wähle nach Primär-Ziel: Amazon/Amex → SMLLC (oder gar keine US-Entity). TikTok Shop → C-Corp. Details & Filing im separaten Guide „US-LLC gründen”."
    },
    "ein-ohne-ssn": {
      "fields": [
        {
          "name": "fax_date",
          "label": "SS-4 gefaxt am",
          "type": "date"
        },
        {
          "name": "ein",
          "label": "Erhaltene EIN"
        }
      ],
      "externalLinks": [
        {
          "label": "IRS, Form SS-4 (PDF)",
          "url": "https://www.irs.gov/pub/irs-pdf/fss4.pdf"
        },
        {
          "label": "IRS, SS-4 Instructions",
          "url": "https://www.irs.gov/instructions/iss4"
        },
        {
          "label": "Guide: US-LLC gründen (EIN-Schritt)",
          "url": "/guides/us-llc"
        }
      ],
      "warning": "Line 7b nicht leer lassen. Die IRS-Anleitung sagt wörtlich: „Enter “foreign” or N/A on line 7b if the responsible party doesn’t have and is ineligible to obtain an SSN or ITIN.“ Und stell den Antrag nur einmal, ein zweiter Antrag kann zu einer zweiten EIN führen.",
      "extendedNotes": [
        "Fax aus dem Ausland: +1 304-707-9471. Die Nummer 855-641-6935 gilt nur für Antragsteller mit Sitz in einem US-Bundesstaat. Online-Faxdienste funktionieren.",
        "Telefon nur für Antragsteller ohne US-Sitz: +1 267-941-1099, Montag bis Freitag 6 bis 23 Uhr Eastern Time (12 bis 5 Uhr deutscher Zeit). Die EIN gibt es meist direkt am Telefon.",
        "Kernfelder: Line 7a dein Name, 7b „foreign“ oder „N/A“. Line 8a Yes (LLC), 8b Anzahl Members. Line 9a bei Single-Member-LLC „Other“ mit dem Text „Foreign-owned U.S. disregarded entity filing Form 5472“, bei C-Corp „Corporation“. Line 10 „Started new business“.",
        "Dauer laut IRS: per Fax in der Regel binnen 4 Werktagen, per Post rund 4 Wochen.",
        "EIN ist nicht ITIN: Die EIN gehört der Firma und reicht für US-Bank, Amazon-Tax-Interview und Form 5472. Die ITIN ist deine persönliche Steuernummer und hängt an einer US-Steuererklärung (eigener Schritt)."
      ],
      "description": "Ohne SSN oder ITIN geht der Online-Antrag der IRS nicht. Du stellst das SS-4 per Telefon (+1 267-941-1099), per Fax aus dem Ausland (+1 304-707-9471, meist binnen 4 Werktagen) oder per Post (rund 4 Wochen). In Line 7b steht „foreign“ oder „N/A“. Die EIN brauchst du für US-Bank, Amazon-Tax-Interview und TikTok Shop."
    },
    "us-adresse-telefon": {
      "fields": [
        {
          "name": "address",
          "label": "Gewählte US-Adresse (Anbieter + Adresse)",
          "type": "textarea"
        },
        {
          "name": "phone",
          "label": "US-Telefonnummer"
        }
      ],
      "externalLinks": [
        {
          "label": "Anbieter: Anytime Mailbox",
          "url": "/anbieter/anytime-mailbox"
        },
        {
          "label": "iPostal1 (Virtual Mailbox)",
          "url": "https://ipostal1.com"
        },
        {
          "label": "US Global Mail",
          "url": "https://www.usglobalmail.com"
        },
        {
          "label": "Anbieter: OpenPhone / Quo",
          "url": "/anbieter/openphone-quo"
        },
        {
          "label": "Anbieter: Tello US-eSIM",
          "url": "/anbieter/tello-us-esim"
        },
        {
          "label": "Google Voice",
          "url": "https://voice.google.com"
        }
      ],
      "warning": "Mailbox-Adressen (Commercial Mail Receiving Agency, kurz CMRA) und Registered-Agent-Adressen werden von Banken und Plattformen oft abgelehnt. Mercury nimmt sie laut eigener Hilfe als Firmenadresse nicht an. Amex beschreibt den Global-Card-Weg für Kunden, die in die USA ziehen, und verlangt die Adresse im neuen Land. Nutze eine Adresse, die du wahrheitsgemäß angeben kannst, und überall exakt dieselbe.",
      "extendedNotes": [
        "Virtual-Mailbox-Anbieter wie iPostal1, Anytime Mailbox oder US Global Mail geben dir eine Straßenadresse mit Boxnummer und scannen deine Post. Für Bank-KYC und Kreditkarten sind diese Adressen oft nicht ausreichend, für Firmenpost und Marktplatz-Konten reichen sie meist.",
        "US-Telefonnummer: OpenPhone/Quo ist VoIP und schnell eingerichtet. Manche Banken und Kartenanbieter akzeptieren VoIP-Nummern nicht. Eine US-eSIM wie Tello ist eine Mobilfunknummer und läuft mit WLAN-Telefonie auch in Deutschland.",
        "Google Voice ist von Deutschland aus kaum neu zu bekommen, weil es eine bestehende US-Nummer zur Verifizierung verlangt.",
        "Konsistenz: Dieselbe Schreibweise der Adresse auf Articles, SS-4, Bank, Amazon und Kartenantrag. Jede Abweichung führt zu Rückfragen."
      ],
      "description": "Fast jedes US-Ziel verlangt eine US-Adresse und -Telefonnummer. Die Kunst ist, eine Adresse zu wählen, die als „echt” durchgeht (möglichst Non-CMRA) und sie überall identisch zu verwenden. Der häufigste Fehler ist eine reine Mailbox-/Registered-Agent-Adresse, die von Banken und Plattformen als kommerziell erkannt und abgelehnt wird."
    },
    "us-banking": {
      "fields": [
        {
          "name": "bank",
          "label": "Gewählter Anbieter"
        },
        {
          "name": "account_no",
          "label": "Kontonummer / Routing (Notiz)"
        }
      ],
      "externalLinks": [
        {
          "label": "Anbieter: Payoneer",
          "url": "/anbieter/payoneer"
        },
        {
          "label": "Anbieter: Wise Business",
          "url": "/anbieter/wise-business"
        },
        {
          "label": "Anbieter: Mercury",
          "url": "/anbieter/mercury"
        },
        {
          "label": "Anbieter: Airwallex",
          "url": "/anbieter/airwallex"
        },
        {
          "label": "Anbieter: Relay",
          "url": "/anbieter/relay"
        }
      ],
      "warning": "Ändere die Bankdaten in den ersten rund 90 Tagen nach der Amazon-Registrierung nicht, das löst oft eine zusätzliche Verifizierung aus. Kläre die Bank also vor dem Amazon-Onboarding.",
      "extendedNotes": [
        "Payoneer: keine US-Firma nötig, gut als Auszahlungskonto für Amazon.com. Für ausgehende US-Zahlungen eingeschränkt.",
        "Wise Business: USD-Kontodaten mit Routing- und Kontonummer für ACH-Eingänge, eröffnet für deutsche und US-Firmen. Kein klassisches US-Bankkonto.",
        "Mercury: echtes US-Geschäftskonto mit Karte, auch für Gründer ohne US-Wohnsitz. Als Firmenadresse akzeptiert Mercury laut eigener Hilfe keine Postfächer, virtuellen Adressen, Mail-Center oder Registered-Agent-Adressen und kann Nachweise über US-Geschäftstätigkeit verlangen.",
        "Airwallex: Multiwährungskonto mit USD-Kontodaten, ebenfalls eher Empfangs- und Zahlungskonto als Bank.",
        "Relay und Brex: Frag vor dem Antrag nach, ob ohne SSN oder ITIN eröffnet wird.",
        "Für Amazon-only reichen Payoneer oder Wise. Für US-Karten mit Bankprüfung brauchst du eher ein Konto bei einer US-Bank."
      ],
      "description": "Rangfolge nach Genehmigungs-Wahrscheinlichkeit für eine frische foreign-owned LLC (2025/26): Payoneer (am einfachsten, Empfang) → Wise Business (flexibel) → Mercury (echtes Konto + Karte, aber strengeres KYC) → Relay/Brex (SSN/ITIN nötig bzw. schwer). Wähle nach Ziel: Amazon-Auszahlung = Payoneer/Wise genügt; US-Cards & TikTok = Mercury anstreben."
    },
    "itin": {
      "fields": [
        {
          "name": "caa",
          "label": "Gewählter Certifying Acceptance Agent"
        },
        {
          "name": "w7_date",
          "label": "W-7 eingereicht am",
          "type": "date"
        }
      ],
      "externalLinks": [
        {
          "label": "IRS, Acceptance Agents in Deutschland",
          "url": "https://www.irs.gov/individuals/international-taxpayers/acceptance-agents-germany"
        },
        {
          "label": "IRS, Form W-7 (PDF)",
          "url": "https://www.irs.gov/pub/irs-pdf/fw7.pdf"
        },
        {
          "label": "IRS, W-7 Instructions",
          "url": "https://www.irs.gov/instructions/iw7"
        }
      ],
      "extendedNotes": [
        "Die ITIN ist nur für Steuerzwecke da. Laut IRS reichst du die W-7 zusammen mit der US-Steuererklärung ein, für die du die ITIN brauchst (vorne angeheftet), oder du fällst unter eine der Ausnahmen in der W-7-Anleitung. „Ich will eine Kreditkarte“ ist kein Steuergrund.",
        "Ein Certifying Acceptance Agent (CAA) prüft deinen Reisepass und gibt ihn sofort zurück. Ohne CAA schickst du das Original oder eine beglaubigte Kopie der ausstellenden Behörde. Die IRS führt eine Liste der Acceptance Agents in Deutschland.",
        "Bearbeitungszeit laut IRS: 7 Wochen, 9 bis 11 Wochen in der Hochsaison (15. Januar bis 30. April) oder bei Einreichung aus dem Ausland.",
        "Wann du eine ITIN realistisch bekommst: wenn du eine 1040-NR abgeben musst, etwa weil deine LLC US-Einkünfte hat, oder wenn eine Ausnahme passt (z. B. bestimmte Quellensteuerfälle). Lass das von einem CAA oder CPA prüfen."
      ],
      "description": "Die ITIN ist deine persönliche US-Steuernummer. Die IRS vergibt sie nur mit Steuergrund, in der Regel zusammen mit einer US-Steuererklärung oder über eine Ausnahme der W-7-Anleitung. Für Firma, Amazon und Bank reicht die EIN."
    },
    "steuer-w8": {
      "externalLinks": [
        {
          "label": "IRS, Form W-8BEN-E (Entity) PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/fw8bene.pdf"
        },
        {
          "label": "IRS, Form W-8BEN (Individuum) PDF",
          "url": "https://www.irs.gov/pub/irs-pdf/fw8ben.pdf"
        },
        {
          "label": "IRS, Form 5472 (Pflicht für foreign-owned SMLLC)",
          "url": "https://www.irs.gov/forms-pubs/about-form-5472"
        },
        {
          "label": "Guide: US-LLC gründen (Steuer-Kapitel)",
          "url": "/guides/us-llc"
        }
      ],
      "warning": "Zwei teure Fallen: (1) Eine LLC, die ganz dir gehört, reicht jährlich Form 5472 mit Pro-forma-1120 ein, bis 15. April, per Fax oder Post. Fehlt sie, drohen 25.000 $ Strafe. (2) Führst du die LLC von Deutschland aus, liegt die Geschäftsleitung meist hier. Dann zahlst du in Deutschland Steuern, egal was in den USA anfällt.",
      "extendedNotes": [
        "W-8BEN-E (für Firmen) bzw. W-8BEN (für dich als Person) gibst du gegenüber US-Zahlern wie Amazon oder Stripe ab. Damit erklärst du, dass du keine US-Person bist, und vermeidest unnötigen Quellensteuerabzug.",
        "Eine Single-Member-LLC zahlt selbst keine US-Bundessteuer. Ob du als Eigentümer US-Steuer zahlst, hängt daran, ob die LLC in den USA gewerblich tätig ist (Büro, Personal, abhängige Vertreter in den USA). Bei eigenem US-Lager oder US-Mitarbeitern lass das prüfen.",
        "Form 5472: reine Meldung, keine Steuer. Fax +1 855-887-7737 oder Post nach Ogden, elektronisch nicht möglich. Verlängerung mit Form 7004.",
        "Deutsche Seite: Typenvergleich der LLC, Ort der Geschäftsleitung, Hinzurechnungsbesteuerung (§§ 7 ff. AStG) und die Mitteilung nach § 138 Abs. 2 AO ans Finanzamt. Details im Guide „US-LLC gründen“."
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
        {
          "label": "Amazon Seller Central, Global Selling",
          "url": "https://sell.amazon.com/global-selling"
        },
        {
          "label": "Amazon, Identity Verification (Hilfe)",
          "url": "https://sellercentral.amazon.com/help/hub/reference/external/GQRP483PDN88Q3M9"
        },
        {
          "label": "Anbieter: Amazon Seller Central",
          "url": "/anbieter/amazon-seller-central"
        },
        {
          "label": "YouTube: Sell on Amazon FBA USA as a Non-US Resident (2026, Full Guide + LLC)",
          "url": "https://www.youtube.com/watch?v=MIzNzffn79Q"
        },
        {
          "label": "YouTube: How To Pass The Amazon Seller Identity Verification Video Call",
          "url": "https://www.youtube.com/watch?v=um1NUgxD8QE"
        },
        {
          "label": "YouTube: Start a US LLC from Any Country (Amazon FBA Tutorial)",
          "url": "https://www.youtube.com/watch?v=h9NtFfg3tQc"
        }
      ],
      "warning": "Killer Nr. 1 = Adress-/Namens-Mismatch. Firmenname EXAKT wie im Handelsregister (inkl. Groß/Klein), Personenname EXAKT wie im Reisepass, EINE Adresse über LLC/IRS/Bank/Amazon hinweg. Amazon matched Dokumente automatisch gegen Seller Central, minimale Abweichung = Rejection. Bankdaten in den ersten 90 Tagen nicht ändern.",
      "extendedNotes": [
        "Amazon.com ist das machbarste der vier Ziele, es ist explizit auf globale Verkäufer ausgelegt. Eine US-LLC ist nicht zwingend, deutsche Firma + W-8BEN-E + Payoneer genügt oft.",
        "W-8BEN läuft 3 Jahre + Jahresende ab → danach Tax Interview erneut.",
        "2025/26-Protokoll: verstärkte Checks, für neue US-Accounts oft ein Video-Call mit Face-Match. Ruhig, gut ausgeleuchtet, Dokumente griffbereit, die meisten Ablehnungen kommen von unscharfen/abweichenden Dokumenten, nicht vom Gespräch selbst.",
        "Wenn du eine US-LLC + Virtual Address nutzt, die nicht mit Bank- und Amazon-Records übereinstimmt, folgt oft eine Utility-Bill-Nachforderung, daher von Anfang an konsistente Adresse."
      ],
      "description": "Amazon.com ist der einfachste US-Payoff. Der ganze Prozess steht und fällt mit Konsistenz: identischer Name/identische Adresse über alle Dokumente, sauberes Tax Interview (W-8BEN-E) und ein ruhig vorbereiteter Identity-Video-Call. Payoneer/Wise als Auszahlungskonto vorab einrichten, dann registrieren."
    },
    "us-amex": {
      "checklist": [
        "Prüfen: Hast du eine direkt von American Express ausgegebene Karte als Hauptkarteninhaber, seit einigen Monaten ohne Zahlungsprobleme?",
        "Ehrlich prüfen: Amex beschreibt Global Card Relationship für Kunden, die in ein anderes Land ziehen, und lässt mit der Adresse im neuen Land beantragen. Hast du eine US-Adresse, die du wahrheitsgemäß angeben kannst?",
        "US-Telefonnummer bereit, die Anrufe und SMS annimmt",
        "Reisepass bereit",
        "Zahlweg für die US-Rechnung: US-Konto, über das du per ACH zahlen kannst",
        "Antrag auf der US-Amex-Seite starten, mit deinem bestehenden Amex-Login anmelden, damit Amex deine Kontohistorie nutzen kann",
        "Mit Rückfragen zum Adressnachweis rechnen: Halte eine Rechnung oder einen Kontoauszug auf deinen Namen und diese US-Adresse bereit",
        "Bei Rückfragen zur Bank: Bei der US-Bank muss dieselbe Adresse hinterlegt sein"
      ],
      "externalLinks": [
        {
          "label": "Amex, Global Card Relationship",
          "url": "https://www.americanexpress.com/us/customer-service/global-card-relationship/"
        },
        {
          "label": "Amex, Moving Abroad",
          "url": "https://www.americanexpress.com/en-us/company/about-us/moving-abroad/"
        },
        {
          "label": "FlyerTalk, Global Card Relationship: Erfahrungen (Forum)",
          "url": "https://www.flyertalk.com/forum/american-express-membership-rewards/986747-global-card-relationship-fka-global-transfers-experiences-36.html"
        },
        {
          "label": "Guide: Amex US beantragen",
          "url": "/guides/amex-us-beantragen"
        }
      ],
      "warning": "Amex selbst beschreibt Global Card Relationship so: Karten im neuen Land ansehen, mit deinem Konto anmelden, mit der Adresse im Land beantragen, in das du ziehst. Es gibt keine offizielle Länderliste der Herkunftsländer auf dieser Seite. Erfahrungsberichte aus Foren sind keine Zusage. Deine bestehenden Karten bleiben offen, und du haftest für alle Konten in allen Ländern.",
      "extendedNotes": [
        "Global Card Relationship (früher Global Transfer) nutzt deine Amex-Historie statt einer US-Kreditauskunft. Laut Amex kannst du dein ursprüngliches „Member Since“-Datum behalten.",
        "Die US Amex Gold kostet laut Amex 325 $ Jahresgebühr, 4 Punkte je Dollar in Restaurants weltweit (bis 50.000 $ Umsatz im Jahr), 4 Punkte in US-Supermärkten (bis 25.000 $), keine Fremdwährungsgebühren (Stand 12/2026).",
        "Ob eine ohne ITIN oder SSN eröffnete Karte an US-Auskunfteien meldet, beschreibt Amex nicht. Foren berichten Unterschiedliches.",
        "Business-Alternativen ohne persönliche US-Kreditauskunft: Firmenkarten von Ramp oder Brex auf Basis einer US-LLC mit Kontoguthaben, oder die Karte deines US-Geschäftskontos.",
        "Häufigster Stolperstein laut Erfahrungsberichten ist die Adressprüfung, nicht die Bonität. Eine Adresse, die du nicht wirklich nutzt, ist auch rechtlich heikel."
      ],
      "description": "Global Card Relationship ist der offizielle Weg von Amex, deine Kartenhistorie in ein neues Land mitzunehmen. Amex beschreibt ihn für Kunden, die umziehen, und lässt mit der Adresse im neuen Land beantragen. Du brauchst eine direkt von Amex ausgegebene Karte, eine US-Adresse, eine US-Telefonnummer und einen Zahlweg in USD. Für reine Firmenausgaben sind Karten von Ramp, Brex oder deinem US-Geschäftskonto oft einfacher."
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
        {
          "label": "TikTok Seller US, University (Doku-Anforderungen)",
          "url": "https://seller-us.tiktok.com/university/essay?knowledge_id=258395901675310&lang=en"
        },
        {
          "label": "Globalfy, TikTok Shop USA als International Seller",
          "url": "https://globalfy.com/blog/register-tiktok-shop-usa-as-international-seller/"
        },
        {
          "label": "YouTube: How Non-Americans Can Sell on U.S. TikTok Shop (Full Guide)",
          "url": "https://www.youtube.com/watch?v=xbP7XH2wO4M"
        },
        {
          "label": "YouTube: The TRUTH About TikTok Shop Rules for Non-Residents",
          "url": "https://www.youtube.com/watch?v=yDDTiJ2HRzg"
        },
        {
          "label": "YouTube: LLC For TikTok Shop (2025), Non-US & UK Resident",
          "url": "https://www.youtube.com/watch?v=pHdnu7LcYG0"
        }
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
        {
          "label": "Target Plus, Marketplace (Seller-Info)",
          "url": "https://plus.target.com/"
        },
        {
          "label": "US Unlocked, bei Target aus dem Ausland kaufen",
          "url": "https://www.usunlocked.com/how-to-shop-at-target-from-outside-the-us/"
        },
        {
          "label": "BellaVix, Target Plus: Invite-Only & Requirements",
          "url": "https://www.bellavix.com/target-plus-marketplace-explained-invite-only-requirements-fulfillment-standards-and-whether-your-brand-is-ready/"
        }
      ],
      "warning": "Zwei völlig verschiedene Dinge nicht verwechseln: (a) Target.com Shopping-Account (Käufer) vs. (b) Target Plus Marketplace (Verkäufer). Target versendet nicht nach Deutschland, klassische Package-Forwarder (Shipito/MyUS/Planet Express) werden offiziell nicht unterstützt und oft abgelehnt (Target behält sich das ausdrücklich vor), in der Praxis gehen viele Forwarder-Bestellungen zwar durch, zuverlässig ist es nicht. VPN-Logins werden häufig erkannt/gesperrt. Target Plus als Seller ist strikt invite-only und für frische ausländische Verkäufer effektiv nicht offen.",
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
        "Prüfen, ob deine deutsche Amex direkt von American Express ausgegeben ist, du Hauptkarteninhaber bist und sie seit mindestens 3 Monaten ohne Zahlungsprobleme läuft",
        "Lies, wie Amex den Weg selbst beschreibt: Global Card Relationship ist für Kunden gedacht, die in ein anderes Land ziehen. Beantragt wird mit der Adresse im neuen Land",
        "Entscheiden: erst private US-Amex über Global Card Relationship, später ggf. US-Business-Amex",
        "Einstiegskarte festlegen, z. B. US Amex Gold (325 $ Jahresgebühr, Stand 12/2026)",
        "Reisepass griffbereit halten"
      ],
      "extendedNotes": [
        "Stand Dezember 2026: Erst Adresse, Adressnachweis, US-Telefonnummer und Bankkonto klären, danach den Antrag stellen.",
        "Amex schreibt: „Apply using the address in the country you are moving to“. Deine bestehenden Karten bleiben offen, du haftest für alle Konten in allen Ländern.",
        "Keine Steuer- oder Rechtsberatung: Prüfregeln, Gebühren und Boni von American Express und US-Banken können sich jederzeit ändern."
      ],
      "externalLinks": [
        {
          "label": "American Express US: Global Card Relationship",
          "url": "https://www.americanexpress.com/us/customer-service/global-card-relationship/"
        },
        {
          "label": "American Express: Moving Abroad",
          "url": "https://www.americanexpress.com/en-us/company/about-us/moving-abroad/"
        }
      ]
    },
    "us-wohnadresse": {
      "checklist": [
        "US-Adresse wählen, die du gegenüber Amex und Bank wahrheitsgemäß als deine Adresse angeben kannst",
        "Klären, ob der Anbieter eine Wohnadresse (residential) oder eine Mailbox-Adresse (CMRA) liefert",
        "Klären, wie du einen Adressnachweis bekommst: Kontoauszug, Versorger- oder Kartenrechnung auf deinen Namen, nicht älter als 60 Tage",
        "Exakte Schreibweise (Straße, Apartment/Unit, ZIP-Code) überall gleich verwenden",
        "Weiterleitung der Kartenpost nach Deutschland klären"
      ],
      "warning": "Viele günstige Adressen sind als CMRA (Commercial Mail Receiving Agency) gekennzeichnet und führen bei US-Banken oder Amex zu Rückfragen oder Ablehnung. Eine Adresse anzugeben, an der du nicht wohnst, kann gegen die Bedingungen von Bank und Amex verstoßen. Prüfe das für deinen Fall.",
      "extendedNotes": [
        "Cloud Residence wird in Communities für Nicht-US-Bürger als Anbieter einer US-Wohnadresse mit Adressnachweis genannt, nach Angaben aus der Praxis für rund 300 € im Quartal. Eine öffentliche Website mit Preisen konnten wir im Dezember 2026 nicht finden. Lass dir Leistung und Preis vor dem Kauf schriftlich bestätigen.",
        "Alternativen mit öffentlicher Preisliste: VirtualPostMail TruResidence (wirbt mit verifizierter US-Wohnadresse), Anytime Mailbox, US Global Mail und iPostal1. Die letzten drei sind klassische Mailbox-Dienste und als Adresse für Kreditkartenanträge oft nicht geeignet.",
        "Post-Weiterleitung für die physische Karte vorher klären, damit sie sicher bei dir in Deutschland ankommt."
      ],
      "externalLinks": [
        {
          "label": "VirtualPostMail TruResidence",
          "url": "https://virtualpostmail.com/truresidence/"
        },
        {
          "label": "Anbieter: Anytime Mailbox",
          "url": "/anbieter/anytime-mailbox"
        },
        {
          "label": "US Global Mail",
          "url": "https://www.usglobalmail.com"
        }
      ],
      "description": "Amex prüft Adressen streng und lehnt viele Mailbox-Adressen ab. Du brauchst eine US-Wohnadresse und einen Adressnachweis auf deinen Namen, etwa eine Versorger- oder Mobilfunkrechnung. Vergleiche Anbieter und lass dir vor dem Kauf bestätigen, was du bekommst."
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
        {
          "label": "Anbieter: Tello US-eSIM",
          "url": "/anbieter/tello-us-esim"
        },
        {
          "label": "Tello (Website)",
          "url": "https://tello.com"
        }
      ],
      "extendedNotes": [
        "Tello läuft im Netz von T-Mobile US. Mit WLAN-Telefonie nimmst du US-Anrufe und SMS in Deutschland an. Aktuelle Tarifpreise auf tello.com prüfen, sie ändern sich.",
        "Alternativen: andere US-Prepaid-Anbieter mit eSIM. VoIP-Dienste wie OpenPhone/Quo sind für Firmen praktisch, werden aber bei Kartenprüfungen öfter nicht akzeptiert."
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
      "warning": "Praxisbericht: Mit Wise kann es klappen. Fragt Amex aber das US-Bankkonto nach, scheitert ein Wise-Konto nach Erfahrungen aus der Praxis häufig, und der Antrag ist durch. Sicherer ist ein Konto bei einer US-Filialbank, das du meist nur mit Besuch vor Ort eröffnest.",
      "extendedNotes": [
        "Chase und Bank of America eröffnen Konten für Personen ohne US-Wohnsitz in der Regel nur mit Besuch in einer US-Filiale. Frag vorher bei der Filiale, welche Dokumente sie verlangt.",
        "Wise gibt dir USD-Kontodaten mit Routing- und Kontonummer. Damit kannst du die Amex-Rechnung per ACH bezahlen. Eine Bankprüfung durch Amex ist etwas anderes als eine Zahlung.",
        "Einzahlung und regelmäßige Nutzung halten das Konto aktiv."
      ],
      "externalLinks": [
        {
          "label": "Anbieter: Chase Business",
          "url": "/anbieter/chase-business"
        },
        {
          "label": "Anbieter: Bank of America Business",
          "url": "/anbieter/bank-of-america-business"
        },
        {
          "label": "Anbieter: Wise Business",
          "url": "/anbieter/wise-business"
        }
      ]
    },
    "cra-und-nachweise": {
      "description": "US-Kartenanbieter prüfen Identität, Adresse und ggf. Einträge bei US-Auskunfteien (Credit Reporting Agencies / CRA). Halte alle Nachweise konsistent bereit und prüfe aktuelle CRA-Anforderungen direkt vor dem Antrag.",
      "checklist": [
        "Reisepass-Scan, Adressnachweis und US-Bankunterlagen in einem Ordner ablegen",
        "Name und US-Adresse in allen Dokumenten zeichengenau abgleichen",
        "Adressnachweis aktuell halten: In Amex' Antragshilfe für die Global Dollar Card zählen u. a. Kontoauszug, Versorgerrechnung (nicht als Schlussrechnung) oder Kreditkartenabrechnung, jeweils nicht älter als 60 Tage. Für Privatkarten ist das ein guter Maßstab",
        "Credit Reporting Agencies (Experian, Equifax, TransUnion): Ohne SSN oder ITIN hast du dort keine Akte. Rechne nicht damit, mit der ersten Karte einen US-Score aufzubauen"
      ],
      "extendedNotes": [
        "Ehrlicher Stand-Hinweis: Einzelne CRA-Regeln und interne Prüfkriterien der Auskunfteien (Experian, Equifax, TransUnion) ändern sich laufend. Wir nennen hier bewusst nur die belegten Pflicht-Bausteine und keine pauschale Zusage."
      ],
      "externalLinks": [
        {
          "label": "American Express, Antragshilfe Global Dollar Card (Nachweise, PDF)",
          "url": "https://www.americanexpress.com/content/dam/amex/en-us/business/payment-solutions/global-dollar-card/GDCCardApplicationTipsGuide.pdf"
        }
      ]
    },
    "global-transfer-antrag": {
      "description": "Über Amex Global Transfer nutzt American Express deine bestehende deutsche Amex-Kundenhistorie als Vertrauensbasis für deine erste private US-Amex direkt aus Deutschland heraus.",
      "checklist": [
        "Auf der US-Seite von American Express (Global Card Relationship) „United States“ als Zielland wählen und die Karte aussuchen, z. B. US Amex Gold",
        "Mit deinem bestehenden deutschen Amex-Login anmelden, damit Amex deine Kontohistorie für die Entscheidung nutzen kann",
        "US-Wohnadresse, US-Telefonnummer und US-Bankverbindung (ACH) angeben",
        "Einkommen wahrheitsgemäß in USD umgerechnet angeben und Antrag absenden",
        "Laut Amex kannst du dein ursprüngliches „Member Since“-Datum behalten"
      ],
      "fields": [
        {
          "name": "de_amex_seit",
          "label": "Deutsche Amex aktiv seit (Monat/Jahr)"
        },
        {
          "name": "ziel_karte",
          "label": "Gewünschte erste US-Karte (z. B. US Amex Gold)"
        },
        {
          "name": "bank_weg",
          "label": "Gewählter Bankweg (Chase / BoA / Wise-Risiko)"
        }
      ],
      "externalLinks": [
        {
          "label": "American Express US: Global Card Relationship",
          "url": "https://www.americanexpress.com/us/customer-service/global-card-relationship/"
        },
        {
          "label": "American Express US: Gold Card",
          "url": "https://www.americanexpress.com/us/credit-cards/card/gold-card/"
        }
      ],
      "extendedNotes": [
        "US Amex Gold laut Amex (Stand 12/2026): 325 $ Jahresgebühr, 4 Punkte je Dollar in Restaurants weltweit bis 50.000 $ Umsatz im Jahr, 4 Punkte in US-Supermärkten bis 25.000 $, keine Fremdwährungsgebühren."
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
      "description": "Sobald die US-Amex aktiv ist, nutzt du sie im Alltag. Rechne vorher, ob sich 325 $ Jahresgebühr bei deinem Restaurant- und Reiseumsatz lohnen.",
      "checklist": [
        "US Amex Gold in Restaurants einsetzen: 4 Punkte je Dollar weltweit bis 50.000 $ im Jahr, keine Fremdwährungsgebühr",
        "Prüfen, ob sich die Jahresgebühr von 325 $ für dich rechnet",
        "Punkte zwischen deinem deutschen und deinem US-Konto übertragen: Einen offiziellen Weg dafür beschreibt Amex auf den öffentlichen Seiten nicht. Erfahrungsberichte aus Foren sind keine Zusage, frag den Kundenservice selbst",
        "Vor jeder Einlösung Transferpartner und Kurse im US-Punkteprogramm vergleichen",
        "Kartenumsätze monatlich vollständig ausgleichen, damit keine Zinsen anfallen"
      ],
      "extendedNotes": [
        "Punkte sind kein Bargeld. Ihr Wert hängt von Einlösung, Verfügbarkeit und Partnerkursen ab, die sich ändern.",
        "Keine Steuerberatung: Die Behandlung von Punkten aus geschäftlichen Ausgaben klärst du mit deinem Steuerberater."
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
      "warning": "US-Business-Karten von Amex verlangen in der Regel eine persönliche Haftung (Personal Guarantee) und US-Steuerdaten des Antragstellers. Willst du mit einer US-LLC und EIN ohne ITIN starten, schau dir Firmenkarten von Ramp, Brex oder deines US-Geschäftskontos an.",
      "externalLinks": [
        {
          "label": "Tool: US-Kreditkarten im Dashboard",
          "url": "/cockpit/us-kreditkarten"
        },
        {
          "label": "Anbieter: Ramp",
          "url": "/anbieter/ramp"
        },
        {
          "label": "Anbieter: Brex",
          "url": "/anbieter/brex"
        },
        {
          "label": "Anbieter: Mercury",
          "url": "/anbieter/mercury"
        }
      ]
    }
  }
};
