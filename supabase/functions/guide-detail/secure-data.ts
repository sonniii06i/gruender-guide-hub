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
        "Kontakte heute und in 12 Monaten schätzen. Bei Klaviyo zählt die Zahl der aktiven Profile, bei MailerLite die Abonnenten, bei Brevo die Zahl der Mails",
        "Integration mit deinem Shop prüfen (Shopify, WooCommerce, Shopware). Für Amazon oder Kaufland bekommst du keine Kundenmails für Werbung, dort hilft dir kein Mail-Tool",
        "Preis für 500, 2.500 und 10.000 Kontakte im Preisrechner jedes Anbieters ablesen und mit Datum notieren",
        "Gratis-Tarif oder Testphase mit einem echten Flow testen (1-2 Wochen), nicht nur mit einer Test-Kampagne",
        "Entscheidung treffen und dabei bleiben: ein späterer Wechsel heißt, alle Flows, Vorlagen und Segmente neu zu bauen",
        "Auftragsverarbeitungsvertrag (AVV, Art. 28 DSGVO) des Anbieters herunterladen und ablegen. Bei US-Anbietern prüfen, ob sie unter dem EU-US Data Privacy Framework zertifiziert sind",
        "Gratis-Grenzen kennen (Stand 12/2026): Klaviyo 250 aktive Profile und 500 Mails im Monat, MailerLite 250 Abonnenten und 2.500 Mails, Brevo 300 Mails pro Tag"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo Preise",
          "url": "https://www.klaviyo.com/pricing"
        },
        {
          "label": "MailerLite Preise",
          "url": "https://www.mailerlite.com/pricing"
        },
        {
          "label": "Brevo Preise",
          "url": "https://www.brevo.com/de/preise/"
        },
        {
          "label": "ActiveCampaign Preise",
          "url": "https://www.activecampaign.com/pricing"
        },
        {
          "label": "GründerX-Anbieterseite: Klaviyo",
          "url": "/anbieter/klaviyo"
        },
        {
          "label": "GründerX-Anbieterseite: MailerLite",
          "url": "/anbieter/mailerlite"
        },
        {
          "label": "GründerX-Anbieterseite: Brevo",
          "url": "/anbieter/brevo"
        },
        {
          "label": "GründerX-Anbieterseite: Omnisend",
          "url": "/anbieter/omnisend"
        },
        {
          "label": "GründerX-Anbieterseite: rapidmail (Server in Deutschland)",
          "url": "/anbieter/rapidmail"
        },
        {
          "label": "GründerX-Anbieterseite: CleverReach",
          "url": "/anbieter/cleverreach"
        },
        {
          "label": "GründerX-Anbieterseite: KlickTipp",
          "url": "/anbieter/klicktipp"
        },
        {
          "label": "GründerX-Anbieterseite: ActiveCampaign",
          "url": "/anbieter/activecampaign"
        }
      ],
      "extendedNotes": [
        "Klaviyo (klaviyo.com/pricing, gelesen 07.12.2026): Gratis bis 250 aktive Profile und 500 Mails im Monat. Der E-Mail-Tarif beginnt bei 20 $ im Monat für 500 aktive Profile und 5.000 Mails. Klaviyo ist bei Shopify-Shops verbreitet, weil Bestell-, Produkt- und Surfdaten ohne Zusatzarbeit ankommen. Mit wachsender Liste steigt der Preis schnell, deshalb inaktive Profile regelmäßig aussortieren.",
        "MailerLite (mailerlite.com/pricing, gelesen 07.12.2026): Der Gratis-Tarif gilt nur noch bis 250 Abonnenten und 2.500 Mails im Monat. Bezahlt geht es mit Comfort ab 11 € im Monat (500 Abonnenten, 9,90 € bei Jahreszahlung) los, Power kostet ab 19 €. Gut für Newsletter und einfache Automationen, schwächer bei Shop-Daten als Klaviyo.",
        "Brevo (brevo.com/de/preise, gelesen 07.12.2026): Gratis mit bis zu 300 Mails pro Tag. Starter ab 9 $ im Monat mit 5.000 Mails, Automationen ohne Grenzen erst im Standard-Tarif ab 18 $. Die Preisseite zeigt je nach Standort US-Dollar, den Euro-Preis siehst du im Konto. SMS kaufst du dort als Guthaben dazu.",
        "ActiveCampaign hat keinen Gratis-Tarif. Die Preise stehen nur im Rechner der Preisseite und hängen an der Kontaktzahl. Sinnvoll, wenn du Vertrieb und Mail verbinden willst (Lead-Scoring, Pipeline), für einen reinen Shop meist mehr als nötig.",
        "Deutsche Anbieter mit Servern in Deutschland bzw. der EU: rapidmail (Essential ab 15 € netto im Monat für 500 Kontakte), CleverReach (Lite gratis bis 250 Empfänger, Basic ab 15 € netto), KlickTipp (Standard 30 € im Monat). Die Shop-Automationen sind schlichter als bei Klaviyo, dafür fällt die Frage nach Datentransfers in die USA weg. Preise laut den GründerX-Anbieterseiten, Stand 12/2026.",
        "Omnisend ist die häufigste Klaviyo-Alternative für Shopify: gratis bis 250 Kontakte und 500 Mails, Standard ab 11,20 $ im Monat. Mailchimp gibt es auch noch (gratis bis 250 Kontakte), für Shops mit Warenkorb-Flows aber selten erste Wahl.",
        "Selbst machen oder abgeben: Welcome-, Warenkorb- und Nachkauf-Flow baust du mit den Vorlagen der Tools in 2 bis 4 Arbeitstagen selbst. Wenn du eine Agentur oder einen Freelancer nimmst, achte auf diese Punkte im Angebot: Das Konto läuft auf deine Firma und du gibst nur Nutzerzugang; Vorlagen und Flows gehören nach Bezahlung dir; Anzahl der Flows, Mails pro Flow und Testumfang stehen schriftlich drin; der Umsatz wird pro Flow mit dem Zuordnungsfenster des Tools berichtet; Kündigung ist ohne lange Mindestlaufzeit möglich.",
        "Ein späterer Wechsel ist aufwendig: Flows, Vorlagen, Segmente und Formulare musst du neu bauen. Kontakte darfst du mitnehmen, die Einwilligungsnachweise (Zeitpunkt, Formular, Bestätigung) musst du mitexportieren, sonst kannst du die Einwilligung nicht mehr belegen."
      ],
      "warning": "Wer Kontakte aus Amazon-, eBay- oder Kaufland-Bestellungen in ein Mail-Tool lädt, verstößt gegen die Marktplatz-Regeln und hat keine Einwilligung für Werbung. Bau die Liste über deinen eigenen Shop und deine eigenen Formulare auf."
    },
    "shop-integration": {
      "checklist": [
        "Shopify/WooCommerce-App installieren + Account verbinden",
        "Daten-Sync verifizieren: Bestellungen + Kunden + Produkt-Katalog erscheinen im Tool",
        "Web-Tracking-Pixel auf Webseite einbauen (für Browse-Abandonment-Flow)",
        "Custom-Properties pro Kunde definieren (LTV, Avg Order Value, Lieblings-Kategorie)",
        "Newsletter-Sign-Up-Form Shop-seitig integrieren (Footer + Pop-up)",
        "Einwilligung sauber einholen: Für Werbemails brauchst du eine ausdrückliche Einwilligung (§ 7 Abs. 2 Nr. 2 UWG), die du beweisen können musst (Art. 7 Abs. 1 DSGVO). Das übliche Mittel dafür ist Double-Opt-In",
        "Tracking-Skript des Mail-Tools nur nach Zustimmung im Cookie-Banner laden: Es speichert Kennungen im Browser und fällt damit unter § 25 TDDDG",
        "Prüfen, ob die Checkout-Abfrage zur Newsletter-Einwilligung ein eigenes, nicht vorangehaktes Kästchen ist"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo: Einstieg mit Shopify",
          "url": "https://help.klaviyo.com/hc/en-us/articles/115005080407"
        },
        {
          "label": "MailerLite Shopify-App",
          "url": "https://www.mailerlite.com/integrations/shopify"
        },
        {
          "label": "§ 7 UWG (Werbung per E-Mail)",
          "url": "https://www.gesetze-im-internet.de/uwg_2004/__7.html"
        },
        {
          "label": "§ 25 TDDDG (Cookies und Tracking)",
          "url": "https://www.gesetze-im-internet.de/ttdsg/__25.html"
        }
      ],
      "extendedNotes": [
        "Warum das Tracking-Skript Zustimmung braucht: § 25 Abs. 1 TDDDG erlaubt das Speichern und Auslesen von Informationen im Browser nur mit Einwilligung, außer es ist für den vom Nutzer gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2). Ein Skript für Browse- und Warenkorb-Erinnerungen ist das nicht. Folge: Wer im Banner ablehnt, löst keine Browse-Abandonment-Mail aus. Rechne das in deine Erwartungen ein.",
        "Bei Shopify überträgt die Klaviyo-App Bestellungen, Kunden und Produkte selbst. Prüf nach dem ersten Import, ob die Einwilligungs-Felder richtig übernommen wurden: Kunden ohne Marketing-Zustimmung dürfen nicht in deiner Newsletter-Liste landen.",
        "Bei WooCommerce und Shopware gibt es offizielle Plugins der meisten Anbieter. Teste nach der Installation einen Kauf mit einer eigenen Adresse und schau, ob Bestellung und Produkt im Profil erscheinen."
      ]
    },
    "welcome-flow-setup": {
      "checklist": [
        "Trigger definieren: Newsletter-Sign-Up via Pop-Up + Footer-Form",
        "Double-Opt-In aktiv: Die Bestätigungsmail ist dein Nachweis, dass die Einwilligung von der Person selbst kam (Art. 7 Abs. 1 DSGVO verlangt den Nachweis)",
        "Discount-Code-Generator: 1-time-Use pro Kunde (kein Sharing)",
        "Code-Format: WELCOME-XXXX (Tracking pro Quelle möglich)",
        "Rabatthöhe nach Marge festlegen: 10 % ist verbreitet, rechne vorher aus, ob der Erstkauf mit Rabatt noch Gewinn bringt",
        "Code-Gültigkeit 14 Tage, das Ablaufdatum steht ehrlich in der Mail",
        "Absender-Adresse: hello@deinedomain.de oder ähnlich, kein noreply@ (Antworten sollen ankommen)",
        "Absender-Name: Marke oder Marke + Vorname, wenn du selbst schreibst (z. B. 'Sarah von Brand X')",
        "Anmeldeformular mit Pflichtangaben: wofür du mailst, wie oft ungefähr, dass Abmelden jederzeit geht, Link zur Datenschutzerklärung",
        "Einwilligung protokollieren: Zeitpunkt der Anmeldung, Formular, Zeitpunkt der Bestätigung. Die Tools speichern das, prüf es an einem Testkontakt"
      ],
      "extendedNotes": [
        "Double-Opt-In steht so nicht im Gesetz. Gesetzlich gilt: Werbung per E-Mail nur mit vorheriger ausdrücklicher Einwilligung (§ 7 Abs. 2 Nr. 2 UWG), und du musst die Einwilligung nachweisen können (Art. 7 Abs. 1 DSGVO). Ohne Bestätigungsmail kann jeder fremde Adressen eintragen, und du kannst nicht belegen, dass der Inhaber zugestimmt hat. Deshalb ist Double-Opt-In in Deutschland Standard.",
        "Die Bestätigungsmail selbst darf keine Werbung enthalten, nur die Bitte um Bestätigung. Den Rabattcode schickst du erst nach dem Klick.",
        "Ein Rabatt für die Anmeldung ist üblich. Schreib im Formular klar, dass es um Werbung geht und der Code mit der Anmeldung kommt."
      ]
    },
    "welcome-flow-email1": {
      "checklist": [
        "Betreff: konkret und ehrlich, z. B. 'Willkommen, hier ist dein 10-%-Code'",
        "Vorschautext (Pre-Header): ergänzt den Betreff, z. B. 'Gilt 14 Tage für deine erste Bestellung'",
        "Hero-Bild: Brand-Hauptbild oder Lifestyle-Shot",
        "Headline: 'Willkommen bei [Brand]!'",
        "Discount-Code prominent (Box + Copy-Button)",
        "3 Bestseller mit Bildern + 'Shop now'-Buttons",
        "Brand-Story-Teaser (2-3 Sätze, Link zu Story-Page)",
        "Auf dem Handy testen: Die meisten Mails werden dort geöffnet, prüf Schriftgröße, Button und Bildgröße",
        "Fußzeile: Abmeldelink, Impressumsangaben bzw. Link zum Impressum (§ 5 DDG), Link zur Datenschutzerklärung"
      ],
      "description": "Mail 1 geht sofort nach der Bestätigung raus und wird meist am häufigsten geöffnet, weil die Anmeldung gerade erst passiert ist. Hier steckst du die meiste Zeit rein: Code, drei Bestseller, kurzer Satz, wer hinter der Marke steht."
    },
    "welcome-flow-email2-4": {
      "checklist": [
        "Email 2 (+1 Tag): Subject 'Diese Produkte lieben unsere Kunden'",
        "Mail 2 Inhalt: Top-3-Bestseller + echte Kundenbewertungen mit Sternen. Wenn du Bewertungen zeigst, sag, ob und wie du prüfst, dass sie von echten Käufern stammen (§ 5b Abs. 3 UWG)",
        "Email 3 (+3 Tage): Subject '[Founder]: Wie wir [Brand] gestartet haben'",
        "Email 3 Content: Founder-Story (warum + wie + wohin), damit Leser wissen, wer hinter der Marke steht",
        "Mail 4 (+5 Tage): Betreff 'Dein Code läuft in X Tagen ab', nur wenn das Ablaufdatum wirklich so gesetzt ist",
        "Email 4 Content: Discount-Reminder + Top-Produkte + 7 Tage Restzeit",
        "Jede Email: 1 klare CTA (nicht 5 verschiedene)",
        "Jede Email: DSGVO-Footer + Mobile-First",
        "Keine erfundenen Bewertungen, keine gekauften Sterne: Gefälschte Verbraucherbewertungen sind nach dem UWG unzulässig und abmahnfähig"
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
        "Mail 1 im Posteingang prüfen (nicht im Spam). Mail-Tester-Ergebnis ansehen und jede gemeldete Schwäche beheben (SPF, DKIM, DMARC, kaputte Links)",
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
          "label": "Mail-Tester (Spam-Check)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "Litmus (Darstellung in Mailprogrammen)",
          "url": "https://www.litmus.com"
        },
        {
          "label": "Google Postmaster Tools",
          "url": "https://postmaster.google.com"
        }
      ],
      "warning": "Teste vor dem Start, nicht danach. Wenn viele Empfänger deine ersten Mails als Spam markieren, sinkt die Zustellung für alle folgenden Mails, und das wieder aufzubauen dauert Wochen.",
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
        "Rechtlich sauber: Warenkorb-Mails sind Werbung. Schick sie nur an Kontakte mit Werbe-Einwilligung, die Ausnahme für Bestandskunden (§ 7 Abs. 3 UWG) greift bei jemandem, der noch nie gekauft hat, nicht",
        "A/B-Test Discount-Höhe: 5 % vs. 10 % vs. 15 % (Marge-Test)",
        "Warenkorb-Erinnerung in der Kasse ankündigen (z. B. bei der Newsletter-Checkbox: 'inkl. Erinnerung an deinen Warenkorb')",
        "Wirkung messen: Umsatz pro Empfänger und Kaufquote je Mail im Flow-Report, nicht nur Öffnungsraten"
      ],
      "extendedNotes": [
        "Rechnen statt glauben: Nimm deine Zahl der Warenkorb-Abbrüche mit bekannter Mailadresse und Einwilligung, multipliziere mit der Kaufquote aus dem Flow-Report und dem Ø-Bestellwert. Das ist der echte Wert des Flows. Branchenwerte aus Blogs passen selten zu deinem Shop.",
        "Warum nicht an alle Abbrecher: Die Ausnahme in § 7 Abs. 3 UWG gilt nur, wenn du die Adresse im Zusammenhang mit einem Verkauf bekommen hast. Bei einem abgebrochenen Kauf ist das umstritten. Sicher bist du nur mit Einwilligung, Anwälte bewerten den Rest unterschiedlich. Das ist ein Spielraum, kein Freifahrtschein.",
        "Rabatt nicht schon in Mail 1 geben: Wer merkt, dass Abbrechen einen Code bringt, bricht beim nächsten Mal absichtlich ab."
      ],
      "description": "Warenkorb-Abbrüche sind meist die größte Lücke im Shop. Drei Mails nach dem Abbruch holen einen Teil davon zurück, wie viel, zeigt dir nach vier Wochen der Flow-Report."
    },
    "post-purchase": {
      "checklist": [
        "Email 1 (sofort): Bestellung-Bestätigung + What-Next",
        "Email 2 (Versand): Tracking-Link + Vorfreude erzeugen (Anwendungs-Tipps)",
        "Email 3 (Lieferung): Anwendungs-Anleitung + Best-Practices",
        "Mail 4 (+7 Tage nach Zustellung): Bitte um eine Bewertung. Neutral formulieren, nicht um fünf Sterne bitten, und nur, wenn die Voraussetzungen von § 7 Abs. 3 UWG erfüllt sind oder eine Einwilligung vorliegt",
        "Email 5 (+14 Tage): Cross-Sell + Empfehlung passender Produkte",
        "Email 6 (+30 Tage): Re-Order-Reminder (bei Verbrauchsprodukten)",
        "Refer-A-Friend-Programm Email mit Trackable-Link (typisch 30-60 Tage nach Kauf)",
        "Bestandskunden-Ausnahme richtig nutzen (§ 7 Abs. 3 UWG): Werbung nur für eigene ähnliche Produkte, Kunde hat nicht widersprochen, Hinweis auf das Widerspruchsrecht schon beim Erfassen der Adresse im Checkout und in jeder Mail"
      ],
      "description": "Nach Kauf: Bestätigung, Shipping-Update, Anwendung-Tipps, Review-Anfrage, Cross-Sell. Hebt LTV deutlich.",
      "externalLinks": [
        {
          "label": "§ 7 UWG (Bestandskunden-Ausnahme in Abs. 3)",
          "url": "https://www.gesetze-im-internet.de/uwg_2004/__7.html"
        },
        {
          "label": "§ 5b UWG (Angaben zu Bewertungen)",
          "url": "https://www.gesetze-im-internet.de/uwg_2004/__5b.html"
        },
        {
          "label": "GründerX-Anbieterseite: Judge.me (Bewertungen für Shopify)",
          "url": "/anbieter/judge-me"
        },
        {
          "label": "GründerX-Anbieterseite: Trustpilot",
          "url": "/anbieter/trustpilot"
        },
        {
          "label": "GründerX-Anbieterseite: Okendo",
          "url": "/anbieter/okendo"
        }
      ],
      "extendedNotes": [
        "Bestellbestätigung und Versandmail sind keine Werbung und brauchen keine Einwilligung. Sobald du dort Produktempfehlungen oder eine Bewertungsbitte einbaust, wird die Mail zur Werbung.",
        "Der Bundesgerichtshof hat eine Zufriedenheitsabfrage in einer Rechnungsmail als Werbung eingestuft (BGH, Urteil vom 10.07.2018, VI ZR 225/17). Folge: Bewertungsbitten nur an Kunden mit Einwilligung oder unter den Bedingungen des § 7 Abs. 3 UWG, also mit Widerspruchshinweis schon beim Kauf.",
        "Bewertungs-Tools (Stand 12/2026 laut GründerX-Anbieterseiten): Judge.me hat einen Gratis-Tarif, Awesome kostet 15 $ im Monat. Okendo ist bis 50 Bestellungen im Monat gratis. Trustpilot gratis mit 50 Einladungen im Monat, Plus ab 189 € im Monat bei Jahreszahlung.",
        "Wenn du Bewertungen im Shop oder in Mails zeigst, musst du angeben, ob und wie du sicherstellst, dass sie von Käufern stammen (§ 5b Abs. 3 UWG). Ein Satz unter den Bewertungen reicht, z. B. 'Bewerten können nur Kunden mit Bestellung, wir prüfen das über die Bestellnummer'."
      ]
    },
    "winback": {
      "checklist": [
        "Auslöser: 60 bis 90 Tage seit dem letzten Kauf, je nach Kaufrhythmus deiner Produkte (Verbrauchsware früher, Langlebiges später)",
        "Email 1: 'Wir vermissen dich' + 15 % Discount + Top-Empfehlung",
        "Email 2 (+7 Tage): Neue Produkte seit letztem Besuch + Customer-Reviews",
        "Email 3 (+14 Tage): Last-Chance Discount + Sentiment-Frage (Was war nicht gut?)",
        "Nach 6 Monaten ohne Öffnung oder Klick: Kontakt auf eine Sperrliste (Suppression) setzen, das schützt deine Zustellung",
        "Einmal im Jahr inaktive Kontakte fragen, ob sie weiter Mails wollen, und wer nicht antwortet, wird gelöscht oder gesperrt",
        "Bei Käufern ohne Newsletter-Einwilligung: nur ähnliche eigene Produkte bewerben und in jeder Mail auf das Widerspruchsrecht hinweisen (§ 7 Abs. 3 UWG)"
      ],
      "description": "Käufer die 60-90 Tage nicht mehr gekauft haben: gezielte Reaktivierung mit Discount + Curated-Empfehlung.",
      "extendedNotes": [
        "Apple Mail lädt Bilder vorab und zählt dadurch Öffnungen, die keine waren. Bewerte Inaktivität deshalb über Klicks und Käufe, nicht nur über Öffnungen.",
        "Bei Klaviyo zahlst du nach aktiven Profilen. Wer Inaktive sperrt oder löscht, senkt also direkt die Rechnung."
      ]
    },
    "deliverability": {
      "checklist": [
        "DKIM einrichten: Gmail verlangt es seit 01.02.2024 von allen, die mehr als 5.000 Mails am Tag an Gmail-Adressen schicken, Outlook seit 05.05.2025 ebenso. Richte es trotzdem von Anfang an ein",
        "SPF (Sender Policy Framework) DNS-Eintrag",
        "DMARC-Eintrag mit mindestens p=none veröffentlichen (Gmail- und Outlook-Pflicht für Massenversender), Berichte auswerten und später auf quarantine oder reject verschärfen",
        "Eigene Sender-Domain (newsletter@deinedomain.de statt notifications@klaviyo.com)",
        "AVV (Auftragsverarbeitungsvertrag, Art. 28 DSGVO) mit dem Mail-Anbieter abschließen bzw. akzeptieren und ablegen",
        "Double-Opt-In aktiv, damit du jede Einwilligung nachweisen kannst",
        "Abmelde-Link in JEDER Mail",
        "Datenschutzerklärung um den Newsletter ergänzen: Anbieter, Zweck, Öffnungs- und Klickmessung, Abmeldung",
        "Betreff ohne Großbuchstaben-Serien und Ausrufezeichen-Ketten, Text und Bild ausgewogen, keine reinen Bildmails",
        "Engagement-Hygiene: Inaktive nach 6 Monaten suppressen",
        "Gmail-Anforderungen für Massenversender: Abmeldung mit einem Klick (List-Unsubscribe-Header) und Spamrate in den Postmaster Tools unter 0,3 %, Google rät zu dauerhaft unter 0,1 %"
      ],
      "externalLinks": [
        {
          "label": "Google: Richtlinien für E-Mail-Absender",
          "url": "https://support.google.com/a/answer/81126?hl=de"
        },
        {
          "label": "Microsoft: Anforderungen an Massenversender (Outlook)",
          "url": "https://techcommunity.microsoft.com/blog/microsoftdefenderforoffice365blog/strengthening-email-ecosystem-outlook%E2%80%99s-new-requirements-for-high%E2%80%90volume-senders/4399730"
        },
        {
          "label": "Google Postmaster Tools",
          "url": "https://postmaster.google.com"
        },
        {
          "label": "Mail Tester (Spam-Check)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "MX Toolbox (DNS-Check)",
          "url": "https://mxtoolbox.com"
        }
      ],
      "warning": "Gmail nennt eine Spamrate von 0,3 % in den Postmaster Tools als Grenze, die du nicht erreichen solltest, und empfiehlt, dauerhaft unter 0,1 % zu bleiben. Outlook schiebt Massenmails ohne SPF, DKIM und DMARC seit 05.05.2025 in den Junk-Ordner und hat angekündigt, sie später ganz abzulehnen.",
      "description": "Email-Versand-Reputation, Spam-Vermeidung, DSGVO-konforme Datenverarbeitung. Wenn ignoriert: Mails landen im Spam, Bußgelder, Account-Sperre.",
      "extendedNotes": [
        "Gmail (support.google.com/a/answer/81126): Wer mehr als 5.000 Mails am Tag an Gmail-Konten schickt, braucht seit 01.02.2024 SPF, DKIM, DMARC (Richtlinie darf 'none' sein), gültige DNS-Einträge, TLS, die Abmeldung mit einem Klick und eine Spamrate unter 0,3 %.",
        "Outlook (Microsoft, April 2025): Für Domains mit mehr als 5.000 Mails am Tag müssen SPF und DKIM bestehen und DMARC mindestens p=none haben. Nach dem 05.05.2025 landen Mails, die das nicht erfüllen, im Junk-Ordner.",
        "Auch unter 5.000 Mails am Tag lohnt sich das: Die Grenze zählt pro Tag an Gmail- bzw. Outlook-Adressen, und eine Kampagne an die ganze Liste reißt sie schnell.",
        "Eine eigene Absenderdomain (z. B. news.deinedomain.de) trennt den Ruf deiner Werbemails von deinen normalen Geschäftsmails. Die meisten Tools führen dich durch die DNS-Einträge."
      ]
    },
    "sms-list-building": {
      "checklist": [
        "SMS-Anbieter: Klaviyo SMS (im Klaviyo-Konto), Brevo (SMS-Guthaben zum E-Mail-Tarif), Bird (früher MessageBird) für eigene Anbindungen per Schnittstelle, Postscript und Attentive für Shopify-Shops. Vorher prüfen, ob Versand an deutsche Nummern unterstützt wird und was eine SMS nach Deutschland kostet",
        "Einsatz von SMS: Warenkorb-Erinnerung, Versandinfo, Produktstart, Vorabzugang für Stammkunden. Wenige SMS im Monat, sonst melden sich die Leute ab",
        "SMS-Recht in Deutschland: SMS zählt als elektronische Post. Werbung nur mit vorheriger ausdrücklicher Einwilligung (§ 7 Abs. 2 Nr. 2 UWG), getrennt von der E-Mail-Einwilligung abfragen, Abmeldung per 'STOP' anbieten und protokollieren",
        "Push-Nachrichten: OneSignal oder die Push-Funktion der Shopify-Shop-App. Auch hier nur mit Zustimmung des Nutzers im Browser oder in der App",
        "Pop-up-Tools: Klaviyo-Formulare (im Tool enthalten), Privy, Justuno, Sumo. Für den Start reicht das Formular deines Mail-Tools",
        "Pop-up-Einstellung: nicht sofort beim Laden, sondern nach einigen Sekunden oder beim Verlassen der Seite, auf dem Handy eine eigene, kleinere Variante. Google rät in der Search-Central-Doku von Overlays ab, die den Inhalt verdecken, weil sie der Suchleistung schaden können",
        "Anreize für die Anmeldung: Rabatt auf die erste Bestellung, Produkt-Quiz, kostenloser Ratgeber als PDF, früher Zugang zum Sale",
        "Quiz-Tools: Octane AI und Tolstoy (Shopify-Apps mit Klaviyo-Anbindung), Typeform als allgemeines Formular-Tool. Lohnt sich ab mehreren Produkten, bei denen Kunden Beratung brauchen",
        "Quiz-Ergebnis als Eigenschaft im Profil speichern und die Folgemails danach ausrichten",
        "Segmente anlegen: Top-Kunden nach Umsatz, Mehrfachkäufer (3+ Bestellungen), Abgewanderte (60+ Tage ohne Kauf), Interessenten ohne Kauf. Jedes Segment bekommt andere Mails",
        "RFM-Analyse (Recency, Frequency, Monetary = wann zuletzt, wie oft, wie viel gekauft): bei Klaviyo eingebaut, sinnvoll ab einigen hundert Käufern",
        "Browse-Abandonment-Flow (Produkt angesehen, nicht in den Warenkorb gelegt): Erinnerung 1 bis 3 Stunden später mit Produkt und Bewertungen. Funktioniert nur bei Kontakten, die getrackt werden dürfen",
        "Testroutine: jeden Monat zwei bis drei Betreffzeilen gegeneinander testen, dazu Versandzeit und Rabatthöhe. Erst entscheiden, wenn genug Empfänger im Test waren",
        "Listenaufbau über Gewinnspiele, Partner oder Influencer nur mit eigener, klarer Einwilligung für deinen Newsletter. Gekaufte oder gemietete Adressen sind tabu",
        "Newsletter-Rhythmus: ein- bis zweimal pro Woche ist bei Shops üblich, fester Tag, feste Uhrzeit. Öfter nur, wenn die Abmelde- und Spamraten stabil bleiben",
        "Fußzeile jeder Werbemail: Abmeldelink, Impressumsangaben (§ 5 DDG) oder Link dazu, Datenschutz-Link"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo SMS",
          "url": "https://www.klaviyo.com/sms-marketing"
        },
        {
          "label": "Bird (früher MessageBird)",
          "url": "https://bird.com"
        },
        {
          "label": "Postscript (SMS für Shopify)",
          "url": "https://postscript.io"
        },
        {
          "label": "Attentive (SMS)",
          "url": "https://www.attentive.com"
        },
        {
          "label": "OneSignal (Push)",
          "url": "https://onesignal.com"
        },
        {
          "label": "Privy (Pop-ups)",
          "url": "https://www.privy.com"
        },
        {
          "label": "Justuno (Pop-ups)",
          "url": "https://www.justuno.com"
        },
        {
          "label": "Octane AI (Produkt-Quiz)",
          "url": "https://www.octaneai.com"
        },
        {
          "label": "Tolstoy (Video und Quiz)",
          "url": "https://www.gotolstoy.com"
        },
        {
          "label": "Typeform",
          "url": "https://www.typeform.com"
        },
        {
          "label": "§ 7 UWG",
          "url": "https://www.gesetze-im-internet.de/uwg_2004/__7.html"
        }
      ],
      "warning": "Werbe-SMS ohne ausdrückliche Einwilligung sind in Deutschland unzulässig (§ 7 Abs. 2 Nr. 2 UWG). Mitbewerber und Verbände mahnen das ab. Frag SMS getrennt von der E-Mail ab und speichere, wann und wo jemand zugestimmt hat.",
      "extendedNotes": [
        "Bei SMS zahlst du pro Nachricht, und die Preise für deutsche Nummern unterscheiden sich je Anbieter stark. Hol dir vor dem Start den Preis pro SMS nach Deutschland aus dem Konto oder der Preisliste und rechne mit deinem Ø-Bestellwert, ab wie vielen zusätzlichen Käufen sich eine Warenkorb-SMS lohnt.",
        "Ein Pop-up mit Rabatt sammelt in der Regel deutlich mehr Adressen als ein Formular im Footer. Miss es bei dir: Anmeldungen pro 100 Besucher vor und nach dem Pop-up.",
        "Quiz-Rechnung: Quiz-Starts × Abschlussquote × Anteil mit Mailadresse × Kaufquote. Setz deine eigenen Zahlen nach zwei Wochen ein, statt Werten aus Fallstudien der Tool-Anbieter zu glauben.",
        "Top-Kunden-Segmente haben fast immer bessere Öffnungs- und Kaufquoten als die Gesamtliste. Schick ihnen Neuheiten zuerst, nicht zwingend Rabatte.",
        "Früher gute Kunden, die seit 90+ Tagen nichts gekauft haben, sind das wertvollste Segment für eine persönliche Rückgewinnungsmail, oft ohne großen Rabatt."
      ],
      "description": "Erweiterung des Mail-Stacks: SMS für wenige, wichtige Momente, Pop-ups und Quiz für mehr Anmeldungen, Segmente für passendere Mails und eine feste Testroutine."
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
        "Meta: Business-Portfolio (früher Business Manager) mit Firmen-Mailadresse in der Meta Business Suite anlegen",
        "Pixel + Conversions API Endpoints konfigurieren (siehe nächster Step)",
        "Werbekonto unter Business Manager + Zahlungsmethode",
        "Domain-Verifizierung (Meta-Pixel benötigt)",
        "Custom Audiences + Lookalike-Audiences vorbereiten",
        "TikTok Business Center analog Setup",
        "Google Ads + GA4-Property + Search Console verlinken",
        "Pflicht: Zugriff via Business-Manager statt persönliches Profil, sonst Account-Sperre bei Personal-Profil-Issues",
        "Backup-Admin: 2 Founders mit Business-Manager-Admin-Rechten",
        "Zwei-Faktor-Anmeldung bei allen Plattformen aktivieren und für alle Admins verlangen",
        "Rechnungsdaten mit USt-IdNr. hinterlegen: Meta und Google rechnen aus Irland ab, die Umsatzsteuer schuldest du nach § 13b UStG (auch als Kleinunternehmer, dann ohne Vorsteuerabzug)"
      ],
      "externalLinks": [
        {
          "label": "Meta Business Suite",
          "url": "https://business.facebook.com"
        },
        {
          "label": "TikTok Business Center",
          "url": "https://business.tiktok.com"
        },
        {
          "label": "Google Ads",
          "url": "https://ads.google.com"
        },
        {
          "label": "Schritt für Schritt: Guide Meta Ads Setup",
          "url": "/playbook/meta-ads-setup"
        },
        {
          "label": "Schritt für Schritt: Guide TikTok Ads Setup",
          "url": "/playbook/tiktok-ads-setup"
        },
        {
          "label": "Schritt für Schritt: Guide Google Ads + Merchant Center",
          "url": "/playbook/google-ads-merchant-console-setup"
        }
      ],
      "warning": "Werbekonten gehören in dein eigenes Business-Portfolio bzw. Business Center und Google-Konto. Agenturen bekommen Partner- oder Verwaltungszugriff. Ein Konto, das im Besitz der Agentur liegt, nimmt Pixel-Daten und Zielgruppen beim Agenturwechsel mit.",
      "extendedNotes": [
        "Selbst machen oder abgeben: Ein Tracking-Setup mit Shopify-Apps schaffst du mit den drei Setup-Guides selbst. Serverseitiges Tagging, eigene Event-Logik und Attribution sind der Teil, für den sich Hilfe lohnt. Prüf im Angebot: Wem gehören Konten und Container, welche Events werden gebaut, wie wird getestet (Testkauf, Deduplizierung), wer pflegt das Setup danach, und was kostet das Hosting im Monat."
      ]
    },
    "pixel-phase1-erstellen": {
      "checklist": [
        "Meta Business Manager öffnen → 'Events Manager'",
        "'Datenquellen verbinden' → 'Web' → 'Pixel'",
        "Pixel-Name: Brand-Name (z.B. 'BrandX-Pixel')",
        "Pixel-ID (Datensatz-ID) notieren",
        "Business-Einstellungen → Markensicherheit → Domains",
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
        "Mit der Chrome-Erweiterung 'Meta Ads Data Advisor' (früher Meta Pixel Helper) prüfen, ob der Pixel feuert",
        "PageView-Event sollte auf jeder Seite feuern",
        "Pixel nur nach Zustimmung im Cookie-Banner laden (§ 25 TDDDG). Bei Shopify prüfen, ob die App die Zustimmung aus dem Shopify-Banner übernimmt"
      ],
      "externalLinks": [
        {
          "label": "Shopify Meta-App (einfachster Weg)",
          "url": "https://apps.shopify.com/facebook"
        },
        {
          "label": "Google Tag Manager",
          "url": "https://tagmanager.google.com"
        },
        {
          "label": "Meta Ads Data Advisor (Chrome)",
          "url": "https://chromewebstore.google.com/detail/fdgfkebogiimcoedlicjlajpkdmockpc"
        }
      ]
    },
    "pixel-phase3-events": {
      "checklist": [
        "Standard-Events aktivieren: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase",
        "Standard-Events bei Shopify: alle automatisch über Meta-App",
        "Custom-Events definieren: NewsletterSignUp, Subscribe, ApplicationSubmitted",
        "Messung aggregierter Events: Prüfen, ob es den Bereich im Events Manager noch gibt. In vielen Konten hat Meta die Priorisierung von acht Events abgeschafft, dann entfällt dieser Punkt",
        "Falls die Priorisierung noch angezeigt wird: Purchase zuerst, dann InitiateCheckout, AddToCart, ViewContent",
        "Value + Currency-Parameter bei Purchase setzen (EUR)",
        "Content-IDs (Produkt-SKUs) bei AddToCart + Purchase mitsenden"
      ],
      "warning": "Sende Kaufwerte immer mit Währung und einer eindeutigen Bestell-ID. Ohne Bestell-ID kann Meta doppelte Käufe aus Browser und Server nicht zusammenführen.",
      "description": "Standard-Events (PageView, ViewContent, AddToCart, InitiateCheckout, Purchase) mit Werten und Produkt-IDs, dazu eigene Events für Anmeldungen. Prüfen, ob in deinem Konto noch eine Event-Priorisierung nötig ist."
    },
    "pixel-phase4-capi": {
      "checklist": [
        "Shopify-Brands: CAPI ist über Meta-App automatisch aktiv, fertig!",
        "Ohne Shopify: serverseitiges Tagging einrichten, z. B. mit Stape (sGTM-Hosting) oder dem CAPI-Plugin deines Shopsystems",
        "GTM Web-Container + Server-Container parallel aufsetzen",
        "Conversions API Gateway in Stape konfigurieren",
        "Zugriffsschlüssel (Access Token) im Events Manager unter Einstellungen erzeugen",
        "Token in sGTM einfügen",
        "Server-Side-Tag in GTM publishen",
        "Browser-Pixel + CAPI parallel laufen lassen (Deduplication automatisch)",
        "Serverseitige Events nur für Besucher senden, die im Cookie-Banner zugestimmt haben. Die Conversions API ist kein Weg um die Einwilligung herum"
      ],
      "externalLinks": [
        {
          "label": "Stape (sGTM-Hosting)",
          "url": "https://stape.io"
        },
        {
          "label": "GründerX-Anbieterseite: Stape",
          "url": "/anbieter/stape-sgtm"
        },
        {
          "label": "Meta: Conversions API (Entwickler-Doku)",
          "url": "https://developers.facebook.com/docs/marketing-api/conversions-api"
        }
      ],
      "description": "Serverseitige Übertragung der Events über die Conversions API, zusätzlich zum Pixel. Shopify erledigt das über die Meta-App, sonst sGTM oder ein Shop-Plugin. Gilt nur für Besucher mit Einwilligung.",
      "extendedNotes": [
        "Warum CAPI: Browser-Pixel gehen durch Werbeblocker, Safari-Einschränkungen und abgebrochene Seitenaufrufe verloren. Der Server meldet den Kauf direkt aus dem Shop. Wie viel das bei dir ausmacht, siehst du im Events Manager im Vergleich Browser- zu Server-Events.",
        "Kosten Stape (Stand 12/2026 laut GründerX-Anbieterseite): gratis bis 10.000 Anfragen, Pro ab 17 $ im Monat bei Jahreszahlung. Eigenbetrieb auf Google Cloud geht auch, kostet aber Einrichtung und Wartung."
      ]
    },
    "pixel-phase5-emq": {
      "checklist": [
        "Hashed Email an CAPI senden (SHA-256, immer lowercase)",
        "Hashed Phone (international format, kein '+' oder Leerzeichen)",
        "Client-IP-Adresse + User-Agent automatisch von Server",
        "Click-ID (fbc / fbp Cookie) bei jedem Event mitsenden",
        "External-ID (Customer-ID) wenn vorhanden",
        "Events Manager → Pixel → 'Diagnose' → EMQ-Score prüfen",
        "Ziel: Meta bewertet die Match-Qualität je Event auf einer Skala bis 10 und zeigt, welche Parameter fehlen. Arbeite die Hinweise von oben nach unten ab",
        "Bei niedrigem Score: prüfen welche Parameter fehlen"
      ],
      "extendedNotes": [
        "Je mehr passende Kundendaten (gehasht) ein Event mitbringt, desto mehr Käufe kann Meta Personen zuordnen. Den Wert siehst du im Events Manager als Event Match Quality pro Event.",
        "Häufiger Fehler: E-Mail nicht kleingeschrieben und nicht von Leerzeichen befreit, bevor sie gehasht wird. Dann passt der Hash nicht."
      ],
      "description": "Event Match Quality im Events Manager verbessern: gehashte E-Mail und Telefonnummer, fbp- und fbc-Cookie, IP und User-Agent mitsenden, für Besucher mit Einwilligung."
    },
    "pixel-phase6-test": {
      "checklist": [
        "Chrome-Erweiterung 'Meta Ads Data Advisor' (früher Pixel Helper) installieren",
        "Eigene Webseite besuchen → Pixel feuert?",
        "AddToCart-Event triggern → erscheint im Helper?",
        "Events Manager → 'Test Events' → Test-Code in URL einfügen",
        "Komplette Customer-Journey: PageView → ViewContent → AddToCart → Purchase",
        "Deduplication-Check: Browser-Event + CAPI-Event mit gleicher event_id",
        "Events Manager → 'Diagnose' → keine Fehler-Warnings",
        "Event Match Quality im Events Manager angesehen und fehlende Parameter ergänzt",
        "Wenn alles grün: Test-Events deaktivieren + Live-Ads starten"
      ],
      "externalLinks": [
        {
          "label": "Meta Ads Data Advisor (Chrome)",
          "url": "https://chromewebstore.google.com/detail/fdgfkebogiimcoedlicjlajpkdmockpc"
        },
        {
          "label": "Events Manager (Test-Events)",
          "url": "https://business.facebook.com/events_manager2"
        }
      ],
      "warning": "Häufigster Fehler: Browser-Pixel UND CAPI feuern OHNE gleiche event_id → Events werden doppelt gezählt → falsche Attribution. Deduplication-Check Pflicht.",
      "description": "Vor dem Start: Testkauf, Test-Events, Deduplizierung über event_id und Diagnose im Events Manager prüfen."
    },
    "tiktok-pixel": {
      "checklist": [
        "Pixel in TikTok Business Center erstellen",
        "Pixel-Code auf alle Seiten installieren (analog Meta)",
        "Standard-Events: ViewContent, AddToCart, InitiateCheckout, Purchase (ältere Anleitungen nennen CompletePayment)",
        "Events API für Server-Side-Tracking",
        "Event Match Quality optimieren (Email + Phone hashed)",
        "Custom-Events für Funnel + Conversion-Optimization",
        "Test-Events-Tool: TikTok Events Manager",
        "Pixel und Events API nur mit Einwilligung im Cookie-Banner auslösen"
      ],
      "externalLinks": [
        {
          "label": "TikTok Pixel Setup",
          "url": "https://ads.tiktok.com/help/article/get-started-pixel"
        },
        {
          "label": "TikTok Events API",
          "url": "https://ads.tiktok.com/help/article/events-api"
        },
        {
          "label": "TikTok: Standard-Events",
          "url": "https://ads.tiktok.com/help/article/standard-events-parameters"
        }
      ],
      "description": "TikTok-Pixel im Browser plus Events API vom Server, analog zu Meta. Das Kauf-Event heißt in der aktuellen TikTok-Liste Purchase."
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
        },
        {
          "label": "GründerX-Anbieterseite: Google Analytics 4",
          "url": "/anbieter/google-analytics-4"
        },
        {
          "label": "GründerX-Anbieterseite: Plausible (ohne Cookies)",
          "url": "/anbieter/plausible-analytics"
        },
        {
          "label": "GründerX-Anbieterseite: Matomo",
          "url": "/anbieter/matomo"
        }
      ],
      "description": "GA4-Property und Datenstream anlegen. Universal Analytics verarbeitet seit 01.07.2023 keine Daten mehr, GA4 ist der Standard von Google.",
      "extendedNotes": [
        "Alternativen zu GA4: Plausible (ab 9 $ im Monat bis 10.000 Seitenaufrufe) und Matomo (selbst gehostet gratis, Cloud ab 29 € im Monat) kommen ohne Google aus. Für die Werbeplattformen brauchst du trotzdem deren Pixel, GA4 ist vor allem nötig, wenn du Google Ads mit Analytics-Zielgruppen nutzt. Preise laut GründerX-Anbieterseiten, Stand 12/2026."
      ]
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
        },
        {
          "label": "GründerX-Anbieterseite: Stape",
          "url": "/anbieter/stape-sgtm"
        }
      ],
      "description": "Server-Side Tag Manager auf eigener Subdomain: Daten gehen zuerst an deinen Server und erst von dort an Google, Meta und TikTok. Lohnt sich, wenn du mehrere Plattformen bedienst und Daten vor der Weitergabe filtern willst."
    },
    "ga4-phase5-audiences-conversions": {
      "checklist": [
        "Verwaltung → Ereignisse: purchase als Schlüsselereignis markieren (GA4 nennt Conversions heute 'Schlüsselereignisse')",
        "Weitere Schlüsselereignisse: Newsletter-Anmeldung, Kontaktformular",
        "Admin → 'Audiences' → '+ New Audience'",
        "Audience 1: 'Cart Abandoners 24h' (add_to_cart aber kein purchase < 24h)",
        "Audience 2: 'High-Value-Visitors' (3+ Sessions, > 5 min)",
        "Audience 3: 'Past Purchasers' (für Lookalike + Suppress)",
        "Cross-Domain-Tracking: bei Shopify-Checkout-Subdomain konfigurieren",
        "Admin → 'Datenstreams' → 'Konfigurieren' → 'List unwanted referrals'",
        "Shopify-Checkout-Domain als 'cross-domain' eintragen",
        "Verwaltung → Datenerfassung → Datenaufbewahrung auf 14 Monate stellen (Standard sind 2 Monate)"
      ],
      "description": "Zielgruppen für Remarketing und Schlüsselereignisse (früher Conversions) für Google Ads. Bei Shopify-Checkout auf eigener Domain: domainübergreifende Messung einrichten.",
      "externalLinks": [
        {
          "label": "Google: Schlüsselereignisse in GA4",
          "url": "https://support.google.com/analytics/answer/13965727?hl=de"
        }
      ]
    },
    "ga4-phase6-consent-test": {
      "checklist": [
        "Cookie-Banner mit Consent-Mode-Unterstützung einrichten, z. B. Usercentrics, Cookiebot, CCM19 oder Borlabs (WordPress)",
        "Banner mit 'Ablehnen' auf der ersten Ebene, gleich gut sichtbar wie 'Akzeptieren'",
        "Einwilligungsmodus v2 im Tag Manager aktivieren: ad_storage, analytics_storage, ad_user_data, ad_personalization",
        "Tags warten auf Consent-Signal vor Feuern",
        "GA4-Tag: 'Wait for Consent'-Setting aktiv",
        "DebugView in GA4 → Real-time-Events verifizieren",
        "Bei Ablehnung: im einfachen Modus lädt das Google-Tag gar nicht, im erweiterten Modus sendet es Messungen ohne Cookies. Variante bewusst wählen",
        "Mit Annahme: volle Events mit User-ID + Demographics",
        "Looker Studio Dashboard anlegen (kostenlos, Templates verfügbar)",
        "Wenn alle Tests grün: Live-Modus + täglich Real-time prüfen Woche 1"
      ],
      "externalLinks": [
        {
          "label": "Google: Einwilligungsmodus",
          "url": "https://developers.google.com/tag-platform/security/concepts/consent-mode"
        },
        {
          "label": "Google Ads: Einwilligung für EWR-Daten",
          "url": "https://support.google.com/google-ads/answer/14310715?hl=de"
        },
        {
          "label": "GründerX-Anbieterseite: Usercentrics",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "GründerX-Anbieterseite: Cookiebot",
          "url": "/anbieter/cookiebot"
        },
        {
          "label": "GründerX-Anbieterseite: CCM19",
          "url": "/anbieter/ccm19"
        },
        {
          "label": "GründerX-Anbieterseite: Borlabs Cookie",
          "url": "/anbieter/borlabs"
        }
      ],
      "warning": "Für Nutzer im EWR verlangt Google die Einwilligungssignale ad_user_data und ad_personalization. Ohne sie kannst du diese Daten nicht für personalisierte Werbung oder Kundenabgleich nutzen. Ob der erweiterte Modus mit Messungen ohne Cookies ohne Einwilligung zulässig ist, ist in Deutschland umstritten (§ 25 TDDDG), der einfache Modus ist die vorsichtige Wahl.",
      "description": "Einwilligungsmodus v2 einrichten und testen, damit Google-Tags die Entscheidung aus dem Cookie-Banner kennen.",
      "extendedNotes": [
        "Kosten für Cookie-Banner (Stand 12/2026 laut GründerX-Anbieterseiten): Usercentrics gratis bis 1.000 Sitzungen, Essential 7 € im Monat; Cookiebot gratis für 1 Domain bis 50 Unterseiten, ab 8,33 € im Monat; CCM19 gratis, Starter 7,90 € im Monat; Borlabs ab 49 € im Jahr netto für WordPress."
      ]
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
          "label": "Triple Whale",
          "url": "https://www.triplewhale.com"
        },
        {
          "label": "Northbeam",
          "url": "https://www.northbeam.io"
        },
        {
          "label": "Polar Analytics",
          "url": "https://www.polaranalytics.com"
        },
        {
          "label": "GründerX-Anbieterseite: Triple Whale",
          "url": "/anbieter/triple-whale"
        },
        {
          "label": "GründerX-Anbieterseite: Northbeam",
          "url": "/anbieter/northbeam"
        },
        {
          "label": "GründerX-Anbieterseite: Polar Analytics",
          "url": "/anbieter/polar-analytics"
        },
        {
          "label": "GründerX-Anbieterseite: Hyros",
          "url": "/anbieter/hyros"
        }
      ],
      "extendedNotes": [
        "Preise (Stand 12/2026 laut GründerX-Anbieterseiten): Northbeam Starter ab 1.500 $ im Monat; Polar Analytics und Hyros nur nach Demo bzw. abhängig vom Umsatz; bei Triple Whale waren die Preise ohne Konto nicht prüfbar. Frag im Gespräch nach Mindestlaufzeit und Preisstufen nach Umsatz.",
        "Bis zu einem mittleren sechsstelligen Monatsumsatz reichen oft die Berichte von Shopify und GA4, eine Nachkauf-Umfrage ('Wie bist du auf uns aufmerksam geworden?') und die MER (Umsatz geteilt durch gesamte Werbeausgaben).",
        "Jede Plattform rechnet sich Käufe zu, die auch andere Kanäle beanspruchen. Addierst du die Käufe aus Meta, Google und TikTok, kommst du fast immer über deine echten Bestellungen. Deshalb steuerst du das Gesamtbudget über die MER und die einzelnen Kanäle über Tests (Kanal eine Woche pausieren, Wirkung auf den Gesamtumsatz messen)."
      ],
      "description": "Kanalübergreifende Zuordnung von Käufen (Meta, TikTok, Google, Mail, organisch). Die Berichte der einzelnen Plattformen zählen Käufe doppelt, ein Attributions-Tool oder eine einfache MER-Rechnung gleicht das aus."
    },
    "reporting-cadence": {
      "checklist": [
        "Daily-KPIs: Spend per Channel, ROAS per Channel, MER total, neue Customers",
        "Weekly-KPIs: nCAC, CAC-Payback-Period, LTV/CAC-Ratio, Email-Revenue-Anteil",
        "Monthly-KPIs: MoM-Wachstum, Cohort-Retention, Channel-Mix-Optimization",
        "Looker Studio (kostenlos) mit GA4- und Shop-Daten verbinden",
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
          "label": "Influee (UGC-Plattform)",
          "url": "https://influee.co"
        },
        {
          "label": "Trend.io (UGC)",
          "url": "https://www.trend.io"
        },
        {
          "label": "Insense (UGC und Creator)",
          "url": "https://insense.pro"
        },
        {
          "label": "GründerX-Anbieterseite: Canva",
          "url": "/anbieter/canva-pro"
        },
        {
          "label": "GründerX-Anbieterseite: CapCut Pro",
          "url": "/anbieter/capcut-pro"
        }
      ],
      "extendedNotes": [
        "Wie viele neue Anzeigen du brauchst, hängt am Budget: Wenn die Frequenz (Ø-Kontakte pro Person) steigt und die Klickrate fällt, ist die Anzeige verbraucht. Diese zwei Werte zeigen dir den Zeitpunkt für neue Motive.",
        "Videos im Stil von Nutzer-Videos (UGC) funktionieren bei kalten Zielgruppen oft besser als Studio-Produktionen. Teste beides, bevor du ein großes Budget in eine Richtung steckst.",
        "Creator-Videos: Nutzungsrechte schriftlich regeln (Dauer, Kanäle, Nutzung als Anzeige, Rohdateien) und Werbung kennzeichnen lassen. Spark Ads (TikTok) und Partnership Ads (Meta) laufen über das Konto des Creators.",
        "Werkzeuge (Stand 12/2026 laut GründerX-Anbieterseiten): Canva Pro ca. 12 € im Monat, CapCut Pro 23,99 € im Monat."
      ],
      "description": "Werbung lebt von neuen Motiven. Ohne festen Ablauf für Videos und Bilder (selbst, Creator, Varianten) nutzen sich Anzeigen ab und die Kosten pro Kauf steigen."
    },
    "google-ads-search-shopping": {
      "checklist": [
        "Markenkampagne: eigener Markenname und Tippfehler mit Option 'Genau passend'",
        "Ob sich die Markenkampagne lohnt, hängt davon ab, ob Mitbewerber auf deinen Namen bieten. Im Ads Transparency Center nachsehen",
        "Non-Brand-Search-Kampagne: Top-Conversion-Keywords transaktional ('produkt kaufen', 'produkt-test')",
        "Keyword-Optionen: 'Genau passend', 'Passende Wortgruppe' und 'Weitgehend passend'. Den 'Modifizierer für weitgehend passende Keywords' gibt es nicht mehr",
        "Negative-Keyword-Liste anlegen (Junk-Begriffe ausschließen)",
        "Merchant Center anlegen + Produkt-Feed via Shopify-App oder XML",
        "Pflicht-Feed-Felder: GTIN + Brand + Price + Availability + Image",
        "Feed-Disapprovals fixen (Merchant Center zeigt Errors)",
        "Shopping-Kampagnen gibt es weiterhin neben Performance Max. Google schreibt: Shopping-Anzeigen werden über Shopping-Kampagnen oder Performance-Max-Kampagnen verwaltet",
        "Bidding für Search: 'Maximize Conversion Value' nach 30+ Conversions",
        "Microsoft Advertising (Bing) parallel testen: Google-Kampagnen lassen sich importieren, die Klickpreise vergleichst du in deinem eigenen Test"
      ],
      "externalLinks": [
        {
          "label": "Google Ads",
          "url": "https://ads.google.com"
        },
        {
          "label": "Google Merchant Center",
          "url": "https://merchants.google.com"
        },
        {
          "label": "Google: Keyword-Optionen",
          "url": "https://support.google.com/google-ads/answer/7478529?hl=de"
        },
        {
          "label": "Google: Shopping-Anzeigen",
          "url": "https://support.google.com/google-ads/answer/2454022?hl=de"
        },
        {
          "label": "Google Ads Transparency Center",
          "url": "https://adstransparency.google.com"
        },
        {
          "label": "Microsoft Advertising",
          "url": "https://ads.microsoft.com"
        }
      ],
      "description": "Suchkampagnen für Markennamen und kaufnahe Suchbegriffe plus Shopping über das Merchant Center. Danach entscheidest du, ob Performance Max oder klassische Shopping-Kampagnen besser passen."
    },
    "google-ads-pmax-grundgeruest": {
      "checklist": [
        "Google Ads → 'Neue Kampagne' → 'Performance Max' wählen",
        "Conversion-Goal: 'Käufe' priorisieren (für E-Commerce)",
        "Budget setzen: Tages-Budget × 30 = Monats-Budget (Start 30-100 €/Tag)",
        "Bidding: 'Maximize Conversion Value' (Start) → 'Target ROAS' nach 30+ Conversions",
        "Asset Group 1: Top-Bestseller-Produkte (eigener Audience-Signal + eigene Creatives)",
        "Asset Group 2: Neue Kategorie / Saison-Produkte (separate Signals)",
        "Asset Group 3: Premium-/High-AOV-Produkte (separate Targeting)",
        "Assets je Gruppe laut Google: 3 bis 15 Anzeigentitel, 1 bis 5 lange Anzeigentitel, 2 bis 5 Beschreibungen, Querformat- und Quadrat-Bilder (empfohlen je 4+), ein quadratisches Logo. Videos optional, sonst erzeugt Google welche",
        "Zielgruppensignale (Hinweise, kein festes Targeting): Kundenliste nur mit Einwilligung, Website-Besucher",
        "Audience Signals: Interest-Targets (Custom-Segments mit Brand-Konkurrenten + Themen-Keywords)",
        "Standorte: Deutschland (oder Brand-spezifische Märkte)",
        "Sprachen: die Sprachen deiner Zielgruppe, in der Regel Deutsch",
        "Final-URL-Expansion deaktivieren wenn du strikte Landing-Pages willst"
      ],
      "externalLinks": [
        {
          "label": "Google: Performance-Max-Spezifikationen",
          "url": "https://support.google.com/google-ads/answer/17091269?hl=de"
        },
        {
          "label": "Google: Über Performance Max",
          "url": "https://support.google.com/google-ads/answer/10724817?hl=de"
        },
        {
          "label": "Google: Best Practices für Asset-Gruppen",
          "url": "https://support.google.com/google-ads/answer/14528220?hl=de"
        }
      ],
      "warning": "Asset Groups NICHT mit Produkten mixen (z.B. nicht Yogamatten + Supplements in 1 Group). AI optimiert sonst gemittelt = niedrigere Performance.",
      "description": "PMax als Haupt-Channel, AI allokiert über alle Google-Inventories. Grundgerüst: Kampagne anlegen, Asset Groups strukturieren, Audience Signals geben."
    },
    "google-ads-pmax-optimierung": {
      "checklist": [
        "Markenausschlüsse setzen: In den Kampagneneinstellungen von Performance Max eine Markenliste mit deinem Namen ausschließen",
        "Ohne Ausschluss übernimmt PMax Suchen nach deinem Markennamen und rechnet sich diese Käufe zu, die Kampagne sieht dann besser aus, als sie ist",
        "Zusätzlich ausschließende Keywords auf Kontoebene für Begriffe, die nirgends ausgelöst werden sollen",
        "Search Themes definieren (PMax-Keyword-Steuerung): 5-10 Themes pro Asset Group",
        "Search Themes: konkrete Suchbegriffe die AI bevorzugen soll (z.B. 'yogamatte rutschfest', 'yogamatte naturkautschuk')",
        "Bidding-Optimierung: nach 30+ Conversions Daten → 'Target ROAS' aktivieren",
        "ROAS-Ziel realistisch: Start 200 %, nach 30 Tagen Anpassung an Account-Average",
        "Wöchentlicher Search-Term-Insight-Report: welche Begriffe konvertieren?",
        "Auto-zugewiesene Junk-Keywords als Account-Level-Negatives hinzufügen",
        "Asset-Performance prüfen: 'Low / Good / Best' Rating pro Asset, Low ersetzen",
        "Conversion-Messung: Google-Tag mit erweiterten Conversions und Einwilligungsmodus",
        "Demand Gen Kampagne parallel: Image+Carousel auf YouTube/Discover/Gmail (Mid-Funnel)",
        "YouTube-Anzeigen für Reichweite: überspringbare In-Stream- und Bumper-Anzeigen, eigenes Budget und eigene Erfolgsmessung"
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
        "Markensuchen kaufen fast immer, weil die Leute dich schon kennen. Wenn PMax diese Käufe mitzählt, wirkt der ROAS hoch, ohne dass neue Kunden dazukommen. Deshalb Markenausschluss und Markenkampagne getrennt.",
        "Suchthemen sagen Google, für welche Suchen du gefunden werden willst, Zielgruppensignale sagen, wen du suchst. Beides sind Hinweise, Google darf darüber hinausgehen.",
        "Assets mit der Bewertung 'Niedrig' austauschen, statt am Budget zu drehen.",
        "Tools: Optmyzr und Adalysis helfen bei Prüfung und Optimierung größerer Konten, Google Ads Editor (kostenlos) bei Massenänderungen."
      ],
      "description": "Nach zwei bis vier Wochen Daten: Markensuchen ausschließen, Suchthemen setzen, Gebotsstrategie schärfen und schwache Assets austauschen."
    },
    "alt-channels": {
      "checklist": [
        "Pinterest: passt zu Wohnen, Mode, Beauty, DIY, Essen. Nutzer suchen dort nach Ideen, Shopping-Pins mit Produktkatalog sind möglich",
        "Reddit: passt zu Technik, Gaming und Nischen mit eigenen Subreddits. Anzeigen lassen sich auf Communities ausrichten, die Nutzer reagieren empfindlich auf platte Werbung",
        "LinkedIn: für B2B-Angebote mit Ausrichtung nach Jobtitel, Branche und Firmengröße. Klickpreise sind deutlich höher als bei Meta, lohnt bei hohem Auftragswert",
        "Snapchat: jüngere Zielgruppe, AR-Linsen für Beauty und Mode. In Deutschland kleinere Reichweite als Instagram und TikTok",
        "X (früher Twitter): eher für Themen mit Nachrichtenbezug und Reichweite, für Shops selten der Hauptkanal",
        "Native Ads (Outbrain, Taboola): Anzeigen als Artikel-Empfehlungen auf Nachrichtenseiten, funktioniert mit längeren Texten und Ratgeber-Landingpages",
        "Connected TV und Streaming (z. B. Samsung Ads, Roku, Werbung in Streaming-Diensten): teuer pro Kontakt, eher für bekannte Marken mit großem Budget",
        "Spotify-Audio-Werbung: Audio-Spots für Nutzer der Gratis-Version, für Bekanntheit",
        "Messenger-Anzeigen (Click-to-Messenger bzw. Click-to-WhatsApp bei Meta): Anzeige öffnet einen Chat statt einer Landingpage, gut für Beratungsprodukte. Für automatische Antworten z. B. ManyChat",
        "Budget-Verteilung: Den Großteil in den Kanal, der nachweislich verkauft, einen kleinen festen Testanteil für neue Kanäle. Jeder Test mit klarem Ziel und Enddatum",
        "Abhängigkeit senken: Wenn über 80 % des Budgets auf einer Plattform liegen, trifft dich eine Kontosperre dort voll"
      ],
      "externalLinks": [
        {
          "label": "Pinterest Business",
          "url": "https://business.pinterest.com"
        },
        {
          "label": "Reddit Ads",
          "url": "https://www.business.reddit.com"
        },
        {
          "label": "LinkedIn Ads",
          "url": "https://business.linkedin.com/advertise/ads"
        },
        {
          "label": "Snapchat Ads",
          "url": "https://forbusiness.snapchat.com"
        },
        {
          "label": "X Ads",
          "url": "https://business.x.com/en/advertising"
        },
        {
          "label": "Outbrain",
          "url": "https://www.outbrain.com"
        },
        {
          "label": "Taboola",
          "url": "https://www.taboola.com"
        },
        {
          "label": "Roku Advertising",
          "url": "https://advertising.roku.com"
        },
        {
          "label": "Samsung Ads",
          "url": "https://www.samsung.com/us/business/samsungads/"
        },
        {
          "label": "Spotify Ads",
          "url": "https://ads.spotify.com"
        }
      ],
      "extendedNotes": [
        "Teste neue Kanäle mit einem festen Budget und einem festen Zeitraum, z. B. vier Wochen. Vorher festlegen, welche Kosten pro Kauf oder pro Lead du akzeptierst, sonst wird aus dem Test ein Dauerposten.",
        "LinkedIn-Rechnung: Klickpreis geteilt durch Conversion-Rate ergibt die Kosten pro Lead. Bei hohen Klickpreisen lohnt sich das nur, wenn ein Kunde viel wert ist (B2B, Software, Beratung).",
        "Reddit-Nutzer erkennen und meiden plumpe Werbung. Anzeigen, die wie ein normaler Beitrag mit echtem Nutzen aussehen, kommen besser an als Rabatt-Banner.",
        "Native Ads brauchen eine Zwischenseite (Artikel, Vergleich, Test), direkt auf die Produktseite verlinkt funktionieren sie selten."
      ],
      "description": "Kanäle neben Meta, TikTok und Google: Pinterest, Reddit, LinkedIn, Snapchat, X, Native Ads, Connected TV, Audio. Jeder mit eigenem Testbudget und Enddatum."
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
        "Mobil gut bedienbar: responsives Layout, ausreichend große Tippflächen, kein Inhalt breiter als der Bildschirm. Prüfen mit Lighthouse bzw. PageSpeed Insights (den Mobil-Bericht der Search Console gibt es seit 01.12.2023 nicht mehr)",
        "HTTPS überall (auch interne Links)",
        "URL-Struktur: kurz, lesbar, Keyword-haltig (z.B. /yogamatten-anti-rutsch statt /product-1234)",
        "XML-Sitemap (auto-generiert in Shopify) bei Search Console submitten",
        "robots.txt korrekt (admin-Pfade blocken, public-Pages erlauben)",
        "Canonical-Tags bei doppelten Inhalten setzen, vor allem bei Filter- und Sortierseiten, Varianten und Paginierung",
        "404-Pages haben echte 404-Status (nicht Soft-404)",
        "Internal Linking: 3-5 interne Links pro Page zu themen-relevanten Pages",
        "Image-SEO: alt-Tags, descriptive Filenames, WebP-Format, Lazy-Loading",
        "Breadcrumbs (Schema-Markup + visuell)",
        "JavaScript: Wichtige Inhalte (Produkttexte, Preise, Links) müssen im ausgelieferten HTML stehen oder serverseitig gerendert werden. Reine Client-Darstellung kann Google verarbeiten, verzögert aber oft die Indexierung",
        "Filternavigation (Farbe, Größe, Preis) nicht unkontrolliert indexieren lassen: Nur Filterseiten mit echter Suchnachfrage indexierbar machen, den Rest per Canonical oder noindex abfangen",
        "Ausverkaufte Produkte: Seite online lassen, wenn das Produkt wiederkommt; bei endgültig entfallenen Produkten per 301 auf das Nachfolgeprodukt oder die Kategorie weiterleiten"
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
        },
        {
          "label": "GründerX-Anbieterseite: Screaming Frog",
          "url": "/anbieter/screaming-frog"
        },
        {
          "label": "GründerX-Anbieterseite: Seobility",
          "url": "/anbieter/seobility"
        },
        {
          "label": "GründerX-Anbieterseite: Google Search Console",
          "url": "/anbieter/google-search-console"
        }
      ],
      "warning": "Häufige Probleme in Shops: tausende indexierte Filterseiten, langsame Produktbilder, Produkttexte nur per JavaScript, doppelte Produkt-URLs über mehrere Kategorien. Ein technischer Audit vor dem Start findet das, bevor Google es crawlt.",
      "extendedNotes": [
        "Selbst machen oder abgeben: Screaming Frog prüft bis 500 URLs gratis, die Lizenz kostet ca. 245 € im Jahr; Seobility hat einen Gratis-Tarif (1 Projekt, 100 Seiten), Premium 59,90 € im Monat zzgl. USt (Stand 12/2026 laut GründerX-Anbieterseiten). Ein Audit durch eine Agentur lohnt sich vor einem Relaunch oder Shopwechsel. Ein gutes Angebot nennt den Umfang (Anzahl URLs, Templates), liefert eine priorisierte Liste mit konkreten Tickets für deinen Entwickler und eine Nachkontrolle.",
        "Shopwechsel und Relaunch sind die häufigste Ursache für Traffic-Einbrüche: Vorher eine Liste aller alten URLs exportieren und jede per 301 auf die passende neue URL leiten."
      ]
    },
    "keyword-research": {
      "checklist": [
        "Seed-Keywords definieren (5-10 core terms)",
        "Keyword-Recherche mit einem Tool (Ahrefs, Semrush, Sistrix) oder kostenlos mit Google Keyword Planner, Search Console und den Suchvorschlägen",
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
          "label": "Google Keyword Planner",
          "url": "https://ads.google.com/home/tools/keyword-planner"
        },
        {
          "label": "GründerX-Anbieterseite: Ahrefs",
          "url": "/anbieter/ahrefs"
        },
        {
          "label": "GründerX-Anbieterseite: Semrush",
          "url": "/anbieter/semrush"
        },
        {
          "label": "GründerX-Anbieterseite: Sistrix",
          "url": "/anbieter/sistrix"
        },
        {
          "label": "Mangools",
          "url": "https://mangools.com"
        }
      ],
      "extendedNotes": [
        "Preise (Stand 12/2026 laut GründerX-Anbieterseiten): Ahrefs Starter 27 € im Monat, Lite 119 € (zzgl. Steuern); Semrush SEO 134 € im Monat bzw. 112,52 € bei Jahreszahlung; Sistrix Start 149 € im Monat zzgl. MwSt., monatlich kündbar, 14 Tage Test. Sistrix hat die besten Daten für den deutschen Markt.",
        "Kategorie-Seiten sind im Shop oft die stärksten Seiten für Begriffe wie 'yogamatte kaufen'. Blogartikel ranken eher für Fragen ('welche yogamatte für anfänger'). Plane beides und verlinke vom Artikel auf die Kategorie.",
        "Schwierigkeitswerte sind Schätzungen des Tool-Anbieters und unterscheiden sich je Tool. Schau dir zusätzlich die aktuellen Top-10 an: Stehen dort nur große Marken und Händler, wird es für einen neuen Shop schwer."
      ]
    },
    "schema-markup": {
      "checklist": [
        "Product-Markup auf jeder Produktseite (Name, Bild, Preis, Währung, Verfügbarkeit, GTIN, Marke, Bewertungen). Google nutzt das für Produkt-Snippets und Händlereinträge",
        "Organization-Schema im Footer (Logo, Adresse, Kontakt, SameAs für Social)",
        "Breadcrumb-Schema (auch wenn nicht visuell sichtbar)",
        "FAQ-Markup nicht mehr für Google einplanen: Google zeigt FAQ-Rich-Results seit 07.05.2026 nicht mehr an und hat die Dokumentation entfernt",
        "Bewertungs-Sterne für Produkte über Product-Markup mit echten Kundenbewertungen. Bewertungen über dein eigenes Unternehmen (Organization, LocalBusiness), die du selbst einsammelst, bekommen keine Sterne in der Suche",
        "Article-Schema bei Blog-Posts",
        "VideoObject-Schema bei eingebetteten Videos",
        "LocalBusiness-Schema wenn lokales Geschäft",
        "Validieren mit dem Rich-Results-Test von Google und dem Schema Markup Validator",
        "Häufige Fehler: invalid Price-Format, fehlende required Properties, gestapelte JSON-LD-Blocks",
        "Versand- und Rückgabe-Infos in Product-Markup bzw. Organization-Markup oder im Merchant Center hinterlegen, damit Google sie im Händlereintrag zeigen kann"
      ],
      "externalLinks": [
        {
          "label": "Google: Unterstützte strukturierte Daten",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/search-gallery"
        },
        {
          "label": "Google: Händlereinträge (Merchant listing)",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing"
        },
        {
          "label": "Google: Rezensions-Snippets",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/review-snippet"
        },
        {
          "label": "Google Rich-Results-Test",
          "url": "https://search.google.com/test/rich-results"
        },
        {
          "label": "Schema Markup Validator",
          "url": "https://validator.schema.org"
        },
        {
          "label": "Google: Änderungsprotokoll der Search-Doku",
          "url": "https://developers.google.com/search/updates"
        }
      ],
      "extendedNotes": [
        "Google listet in der Übersicht der unterstützten strukturierten Daten (gelesen 07.12.2026) u. a. Product, Breadcrumb, Organization, Article, Review snippet, Video und Local business. FAQ und HowTo stehen nicht mehr darauf.",
        "Shopify-Themes liefern Product-Markup meist mit, oft aber ohne GTIN, Marke oder Bewertungen. Apps wie 'JSON-LD for SEO' oder die Bewertungs-App (Judge.me, Okendo) ergänzen das. Prüf das Ergebnis immer im Rich-Results-Test.",
        "Strukturierte Daten sind kein Ranking-Faktor an sich. Sie entscheiden, ob Google Preis, Verfügbarkeit und Sterne neben deinem Ergebnis zeigen kann."
      ]
    },
    "content-creation": {
      "checklist": [
        "Ratgeber-Hauptseite zu einem Thema (z. B. 'Yogamatte kaufen: worauf achten'), so lang wie das Thema es verlangt, mit Links auf die passenden Kategorien",
        "Unterartikel zu Einzelfragen (z. B. 'Yogamatte für Anfänger', 'Yogamatte aus Naturkautschuk'), jeder beantwortet eine Frage gründlich",
        "Internal Linking: jeder Cluster → Pillar, Pillar → alle Cluster",
        "Frequenz: 2-4 Artikel/Mon im ersten Jahr, 4-8/Mon nach SEO-Reife",
        "KI als Hilfe für Gliederung und Entwurf nutzen, aber jeden Artikel mit eigenen Erfahrungen, eigenen Fotos und geprüften Fakten anreichern. Massenhaft erzeugte Seiten ohne Mehrwert stuft Google als Spam ein (scaled content abuse)",
        "User-Intent-Mapping: jeder Artikel hat klares 'Warum sucht User das?'",
        "Bilder und Grafiken dort einsetzen, wo sie etwas erklären (eigene Produktfotos, Größentabellen, Vergleiche)",
        "CTAs: jeder Artikel hat Conversion-CTA (Newsletter / Produkt-Empfehlung)",
        "Update-Strategie: Top-Performing Articles alle 6-12 Monate aktualisieren"
      ],
      "externalLinks": [
        {
          "label": "Google: Hilfreiche Inhalte erstellen",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        },
        {
          "label": "Google: KI-generierte Inhalte",
          "url": "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
        },
        {
          "label": "Google: Spam-Richtlinien",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        },
        {
          "label": "Surfer (Content-Optimierung)",
          "url": "https://surferseo.com"
        },
        {
          "label": "Frase (Content-Briefings)",
          "url": "https://www.frase.io"
        }
      ],
      "description": "Ratgeber-Inhalte für deinen Shop: eine Hauptseite pro Thema und Unterartikel zu Einzelfragen, untereinander und mit den passenden Kategorien verlinkt.",
      "warning": "Google definiert 'scaled content abuse' als viele Seiten, die vor allem erstellt werden, um Rankings zu manipulieren, statt Nutzern zu helfen. Das gilt unabhängig davon, ob Menschen oder KI sie schreiben."
    },
    "backlinks": {
      "checklist": [
        "Konkurrenz-Backlink-Analyse: wo bekommen Top-Wettbewerber Links?",
        "Digital-PR: spannende Studien/Reports erstellen → Journalisten zitieren",
        "Broken-Link-Building: defekte Links bei Wettbewerbern finden → eigenen Content als Replacement vorschlagen",
        "Guest-Posts in branchen-relevanten Blogs (DA > 30, traffic > 5k/Mon)",
        "Presseanfragen von Journalisten beantworten: Connectively (früher HARO, heute bei Featured.com) ist US-lastig. Für Deutschland eher eigene Pressearbeit und Fachmedien deiner Branche",
        "Resource-Page-Links: 'best of'-Listen anstreben",
        "Brand-Mentions ohne Link in Backlinks umwandeln (Outreach an Autor)",
        "Skyscraper-Strategie: viralen Content erstellen + outreachen",
        "Vermeiden: gekaufte Links, Linktausch-Netzwerke, Massen-Gastartikel, automatisierte Outreach-Mails. Google zählt 'Kauf oder Verkauf von Links für Rankingzwecke' zu Link-Spam",
        "Monitoring: Ahrefs Backlink-Profile wöchentlich checken"
      ],
      "externalLinks": [
        {
          "label": "Google: Spam-Richtlinien (Link-Spam)",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        },
        {
          "label": "Connectively (früher HARO)",
          "url": "https://www.connectively.us"
        },
        {
          "label": "Pitchbox (Outreach)",
          "url": "https://pitchbox.com"
        },
        {
          "label": "Hunter.io (E-Mail-Suche)",
          "url": "https://hunter.io"
        },
        {
          "label": "Ahrefs Backlink Checker",
          "url": "https://ahrefs.com/backlink-checker"
        }
      ],
      "warning": "Kauf oder Verkauf von Links für Rankingzwecke ist laut Google Link-Spam. Gekennzeichnete Werbelinks (rel=\"sponsored\") sind erlaubt, sie bringen dir aber kein Ranking. Bei manuellen Maßnahmen bekommst du eine Nachricht in der Search Console.",
      "description": "Links von anderen Seiten sind weiter wichtig für Rankings. Sauber bekommst du sie über Pressearbeit, eigene Daten, Hersteller- und Händlerlisten und Inhalte, die andere zitieren, nicht über Linkkauf.",
      "extendedNotes": [
        "Kalt-Mails, mit denen du für dein Angebot wirbst, brauchen auch gegenüber Unternehmen und Redaktionen eine vorherige ausdrückliche Einwilligung (§ 7 Abs. 2 Nr. 2 UWG). Eine Mail mit der Bitte, über dein Produkt zu berichten oder es zu verlinken, kann bereits als Werbung gelten. Halte Anfragen persönlich, mit klarem Bezug zum Empfänger, und lass dich im Zweifel beraten.",
        "Gute Linkquellen für Shops: Hersteller- und Händlerlisten ('Wo kaufen'), Branchenverbände, lokale Presse, Testberichte mit Musterprodukt (Kennzeichnung durch den Tester), eigene Daten oder Umfragen, die andere zitieren."
      ]
    },
    "local-international": {
      "checklist": [
        "Google Business Profile (lokal): vollständig, Öffnungszeiten, Fotos, regelmäßige Posts",
        "Einträge in Branchenverzeichnissen mit gleichem Namen, gleicher Adresse und gleicher Telefonnummer (z. B. Gelbe Seiten, Das Örtliche, branchenspezifische Portale)",
        "International-Strategie: 1) Subdirs (deinedomain.de/en/), easier für SEO, 2) Subdomains (en.deinedomain.de), 3) ccTLDs (deinedomain.com + deinedomain.fr), höchste Local-Relevance aber teuer",
        "hreflang-Tags für Multi-Sprach-/Country-Versionen",
        "Keywords pro Land neu recherchieren (DeepL für den Entwurf, Muttersprachler für die Anpassung)",
        "Country-spezifische Backlinks aufbauen (.fr-Links für FR-Version)",
        "Currency + Pricing pro Country (impacted Conversion-Rates)",
        "Pro Land und Sprache Impressum, Widerrufsbelehrung, Preise inkl. landesüblicher Umsatzsteuer und Versandkosten prüfen, bevor die Länderversion live geht"
      ],
      "description": "Local SEO bei lokalem Geschäft (Google Business Profile). International SEO bei Multi-Country: hreflang, Subdirs vs. Subdomains vs. ccTLDs.",
      "externalLinks": [
        {
          "label": "Google Unternehmensprofil",
          "url": "https://business.google.com/de/business-profile/"
        },
        {
          "label": "Google: Lokalisierte Versionen (hreflang)",
          "url": "https://developers.google.com/search/docs/specialty/international/localized-versions"
        },
        {
          "label": "GründerX-Anbieterseite: DeepL Pro",
          "url": "/anbieter/deepl-pro"
        }
      ]
    },
    "ai-seo-geo-eeat": {
      "checklist": [
        "E-E-A-T (Erfahrung, Expertise, Autorität, Vertrauen): Autorenangaben mit echter Qualifikation, Über-uns-Seite mit Gründern und Firmendaten, Impressum, nachvollziehbare Kundenbewertungen",
        "Autorenprofile: jeder Ratgeber mit Autor, Datum und Link auf ein Profil. Sinnvoll für Leser, kein Trick für Google",
        "Für KI-Antworten in Google (AI Overviews, AI Mode) gelten laut Google die normalen SEO-Grundlagen: indexierbare Seiten, hilfreiche Inhalte, gute Seitenerfahrung. Google schreibt, dass du dafür keine neuen maschinenlesbaren Dateien, KI-Textdateien oder spezielles Markup brauchst",
        "llms.txt: Google Search nutzt diese Dateien laut eigener Doku nicht, sie schaden aber auch nicht. Andere Dienste können sie lesen",
        "Sichtbarkeit in KI-Antworten messen: Google zeigt in der Search Console Daten zu AI Overviews und AI Mode. Für ChatGPT und Perplexity gibt es Tools wie Profound und Otterly",
        "Inhalte, die nur du liefern kannst: eigene Tests, Maße, Fotos, Erfahrungen aus dem Kundenservice. Google nennt 'non-commodity content' als wichtig für KI-Funktionen",
        "Programmatic SEO (viele Seiten aus einer Vorlage, z. B. 'Yogamatte für [Anwendung]'): nur, wenn jede Seite eigenen Nutzen hat. Sonst fällt das unter 'scaled content abuse'",
        "Faustregel für Programmatic SEO: Gibt es für jede Variante echte Suchnachfrage und eigene Inhalte (eigene Produkte, Daten, Bilder)? Wenn nein, lieber weniger Seiten",
        "Interne Shopsuche verbessern: Algolia, Klevu, Searchanise (Shopify). Such-Logs zeigen dir, wonach Kunden suchen und nichts finden",
        "YouTube: eigener Kanal mit Anleitungen und Produktvideos, Titel, Beschreibung und Kapitel wie Suchtexte schreiben. Tools: TubeBuddy, vidIQ",
        "Pinterest: funktioniert wie eine Suchmaschine für Ideen. Pinterest Trends zeigt, wonach gesucht wird",
        "Fragen in natürlicher Sprache als Zwischenüberschriften und direkt darunter eine kurze Antwort, das hilft Lesern und Suchmaschinen",
        "Content-Tools: Surfer, Clearscope, Frase. Sie vergleichen deinen Text mit den Top-Ergebnissen. Nützlich als Prüfliste, kein Ersatz für eigene Inhalte",
        "Google bewertet die Hilfreichkeit von Inhalten in seinen Kern-Rankingsystemen. Masseninhalte ohne eigenen Mehrwert verlieren, egal ob von Menschen oder KI geschrieben",
        "Besucher aus der Suche sind oft noch in der Recherche: Vergleiche, Größenberater, Bewertungen und klare Versand- und Rückgabe-Infos helfen mehr als ein harter Kauf-Button"
      ],
      "externalLinks": [
        {
          "label": "Google: Optimierung für KI-Funktionen (AI optimization guide)",
          "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
        },
        {
          "label": "Google: KI-Funktionen und deine Website",
          "url": "https://developers.google.com/search/docs/appearance/ai-features"
        },
        {
          "label": "Google: Hilfreiche Inhalte erstellen",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        },
        {
          "label": "Google: Spam-Richtlinien",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        },
        {
          "label": "Profound (Sichtbarkeit in KI-Antworten)",
          "url": "https://www.tryprofound.com"
        },
        {
          "label": "Otterly (Sichtbarkeit in KI-Antworten)",
          "url": "https://otterly.ai"
        },
        {
          "label": "Whalesync (Daten für Programmatic SEO)",
          "url": "https://www.whalesync.com"
        },
        {
          "label": "GründerX-Anbieterseite: Webflow",
          "url": "/anbieter/webflow-cms"
        },
        {
          "label": "Surfer",
          "url": "https://surferseo.com"
        },
        {
          "label": "Clearscope",
          "url": "https://www.clearscope.io"
        },
        {
          "label": "Algolia",
          "url": "https://www.algolia.com"
        },
        {
          "label": "Klevu",
          "url": "https://www.klevu.com"
        },
        {
          "label": "Searchanise",
          "url": "https://searchanise.io"
        },
        {
          "label": "Pinterest Trends",
          "url": "https://trends.pinterest.com"
        },
        {
          "label": "TubeBuddy",
          "url": "https://www.tubebuddy.com"
        }
      ],
      "warning": "Viele GEO- und AEO-Tipps sind Behauptungen von Tool-Anbietern. Google schreibt in seinem AI optimization guide, dass Optimierung für KI-Suche Teil normaler SEO ist und dass viele 'Hacks' nicht wirken. Investiere zuerst in Inhalte und Daten, die nur du hast.",
      "extendedNotes": [
        "Google hat am 15.05.2026 einen eigenen Leitfaden zur Optimierung für KI-Funktionen veröffentlicht. Darin räumt Google mit verbreiteten AEO-/GEO-Mythen auf: keine speziellen Dateien oder Markups nötig, kein Zerstückeln von Texten in kleine Häppchen, keine ideale Seitenlänge. Strukturierte Daten sind für KI-Funktionen nicht erforderlich, für Rich Results aber weiter nützlich.",
        "Bei Informationsfragen beantworten KI-Übersichten die Frage oft direkt in der Suche. Für Shops heißt das: Kategorie- und Produktseiten mit eigenen Daten (Maße, Material, Vergleiche, Bewertungen) werden wichtiger, generische Ratgeber verlieren eher Klicks.",
        "Programmatic SEO rechnet sich nur mit echten Daten pro Seite. Prüf vorher an 10 Beispielseiten, ob jede für sich eine Suchanfrage besser beantwortet als die aktuellen Top-Ergebnisse.",
        "Interne Suche: Werte einen Monat Such-Logs aus. Suchbegriffe ohne Treffer zeigen dir fehlende Produkte, fehlende Synonyme und Themen für neue Kategorie-Seiten.",
        "Fragen als Zwischenüberschrift plus kurze Antwort direkt darunter machen Texte leichter überfliegbar. Einen Bonus nur dafür gibt es laut Google nicht."
      ],
      "description": "Was 2026 für Suche und KI-Antworten zählt: hilfreiche Inhalte mit eigenen Daten, E-E-A-T, sauberes Messen der Sichtbarkeit in AI Overviews und ChatGPT, Programmatic SEO nur mit echtem Nutzen pro Seite."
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
        "business.facebook.com öffnen und ein Business-Portfolio anlegen (so heißt der frühere Business Manager heute, du verwaltest es in der Meta Business Suite unter Einstellungen)",
        "Name = Firmenname wie im Impressum, dazu dein Name und eine Firmen-Mailadresse",
        "Unternehmensadresse und USt-IdNr. eintragen",
        "Zeitzone Europe/Berlin und Währung EUR setzen, nachträgliche Änderungen am Werbekonto sind umständlich",
        "Zwei-Faktor-Authentifizierung für dein Facebook-Profil aktivieren und im Portfolio für alle Admins verlangen",
        "Zweiten Admin hinzufügen (Mitgründer oder eine Vertrauensperson mit eigenem Profil), damit eine Sperre deines Profils nicht das ganze Portfolio blockiert",
        "Bestätigungsmail im Postfach anklicken",
        "Optional, aber hilfreich: Unternehmensverifizierung unter Sicherheitscenter starten (Handelsregisterauszug, Gewerbeanmeldung oder Rechnung mit Firmenadresse bereithalten)"
      ],
      "externalLinks": [
        {
          "label": "Meta Business Suite",
          "url": "https://business.facebook.com"
        }
      ],
      "warning": "Leg Werbekonten immer in einem Business-Portfolio an und gib Agenturen nur Partnerzugriff auf deine Assets. Wenn eine Agentur das Konto in ihrem Portfolio anlegt, gehören ihr Pixel-Daten und Zielgruppen.",
      "extendedNotes": [
        "Meta sperrt Werbekonten automatisiert, oft wegen eines Problems am persönlichen Profil eines Admins. Zwei Admins mit gepflegten, echten Profilen und aktivierter Zwei-Faktor-Anmeldung sind die einfachste Absicherung.",
        "Selbst machen oder abgeben: Das Setup in diesem Guide schaffst du an einem Tag. Wenn du eine Agentur beauftragst, achte darauf, dass Portfolio, Werbekonto, Pixel und Zielgruppen in deinem Besitz bleiben, die Agentur nur Partnerzugriff bekommt, die Vergütung schriftlich steht (Pauschale oder Prozent vom Werbebudget) und du jederzeit Lesezugriff auf alle Zahlen hast."
      ]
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
        "Events Manager öffnen → Datenquelle verbinden → Web → Pixel (heißt dort 'Datensatz') erstellen",
        "Pixel-Name: Brand-Name + '-Pixel'",
        "Webseite-URL eingeben",
        "Shopify-Brands: 'Facebook & Instagram'-App installieren → Pixel + CAPI automatisch",
        "Non-Shopify: Pixel-Code in <head>-Tag der Webseite oder via GTM",
        "Standard-Events einrichten: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase",
        "CAPI aktivieren (Shopify automatisch, sonst sGTM via Stape)",
        "Chrome-Erweiterung 'Meta Ads Data Advisor' (früher Meta Pixel Helper) installieren und auf deiner Seite prüfen, ob die Events ankommen",
        "Pixel und Conversions API nur nach Zustimmung im Cookie-Banner auslösen: Der Pixel setzt Cookies und liest Browserdaten, dafür brauchst du eine Einwilligung (§ 25 TDDDG). Auch serverseitige Events schickst du nur für Besucher mit Einwilligung"
      ],
      "externalLinks": [
        {
          "label": "Events Manager",
          "url": "https://business.facebook.com/events_manager2"
        },
        {
          "label": "Shopify-App Facebook & Instagram",
          "url": "https://apps.shopify.com/facebook"
        },
        {
          "label": "Meta Ads Data Advisor (früher Pixel Helper)",
          "url": "https://chromewebstore.google.com/detail/fdgfkebogiimcoedlicjlajpkdmockpc"
        },
        {
          "label": "Pixel + CAPI im Detail: Guide Performance-Marketing-Stack",
          "url": "/playbook/performance-marketing-stack"
        },
        {
          "label": "GründerX-Anbieterseite: Stape (Server-Side Tagging)",
          "url": "/anbieter/stape-sgtm"
        },
        {
          "label": "GründerX-Anbieterseite: Usercentrics (Cookie-Banner)",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "§ 25 TDDDG",
          "url": "https://www.gesetze-im-internet.de/ttdsg/__25.html"
        }
      ],
      "extendedNotes": [
        "Die Chrome-Erweiterung mit der ID fdgfkebogiimcoedlicjlajpkdmockpc heißt im Chrome Web Store inzwischen 'Meta Ads Data Advisor' (geprüft 07.12.2026). Wenn du Anleitungen zum 'Pixel Helper' liest, ist diese Erweiterung gemeint.",
        "Conversions API ohne Shopify: Stape hostet serverseitiges Google Tag Manager, gratis bis 10.000 Anfragen, Pro ab 17 $ im Monat bei Jahreszahlung (Stand 12/2026 laut GründerX-Anbieterseite). Alternativ bieten viele Shop-Plugins eine direkte CAPI-Anbindung."
      ]
    },
    "phase4-domain-aem": {
      "checklist": [
        "Business-Einstellungen → Markensicherheit → Domains → Domain hinzufügen",
        "Eigene Domain (z. B. brandx.de) eingeben",
        "Bestätigungsweg wählen: DNS-TXT-Eintrag (empfohlen), Meta-Tag im <head> oder HTML-Datei",
        "Bei DNS: TXT-Eintrag bei deinem Domain-Anbieter (IONOS, Strato, Cloudflare, INWX) einfügen",
        "Auf 'Bestätigen' klicken. DNS-Änderungen sind meist nach Minuten sichtbar, manchmal erst nach Stunden",
        "Im Events Manager prüfen, ob es bei deinem Pixel noch einen Bereich 'Messung aggregierter Events' gibt. In vielen Konten hat Meta diese Einstellung entfernt, dann ist nichts zu tun",
        "Falls der Bereich noch da ist: Purchase ganz oben einordnen, dann InitiateCheckout, AddToCart, ViewContent",
        "Für Kauf-Events Wert und Währung mitsenden (value, currency), damit du später auf Umsatz statt nur auf Anzahl optimieren kannst"
      ],
      "warning": "Die Domain-Bestätigung beweist Meta, dass die Domain dir gehört. Ohne sie kannst du Link-Vorschauen deiner Seite nicht bearbeiten, und andere könnten Inhalte deiner Domain bewerben.",
      "description": "Domain im Business-Portfolio bestätigen und prüfen, ob die Event-Einstellungen für iOS-Messung bei dir noch nötig sind. Früher musstest du hier acht Events priorisieren, in vielen Konten hat Meta das abgeschafft."
    },
    "phase5-werbekonto": {
      "checklist": [
        "Business Manager → 'Konten' → 'Werbekonten' → 'Hinzufügen' → 'Neu erstellen'",
        "Werbekonto-Name: Brand-Name + Markt (z.B. 'BrandX-DE')",
        "Zeitzone: Europe/Berlin",
        "Währung: EUR",
        "Zahlungsart hinzufügen: Kreditkarte, Debitkarte, PayPal oder Lastschrift, je nachdem, was Meta deinem Konto anbietet",
        "Rechnungsadresse und USt-IdNr. eintragen. Meta rechnet aus Irland ab (Meta Platforms Ireland), die Umsatzsteuer schuldest dann du nach § 13b UStG und ziehst sie als Vorsteuer wieder ab",
        "Ausgabenlimit für das Konto setzen (Kontoausgabenlimit), z. B. das Doppelte deines geplanten Monatsbudgets"
      ],
      "description": "Werbekonto unter Business Manager. Zahlung per Kreditkarte / SEPA / PayPal. Mehrere Werbekonten möglich (z.B. 1 pro Marktplatz).",
      "externalLinks": [
        {
          "label": "§ 13b UStG (Reverse Charge)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13b.html"
        }
      ],
      "extendedNotes": [
        "Als Kleinunternehmer schuldest du die Umsatzsteuer auf Meta-Rechnungen ebenfalls (§ 13b Abs. 5 UStG gilt für Unternehmer), darfst sie aber nicht als Vorsteuer abziehen. Rechne die 19 % in dein Werbebudget ein und melde sie in der Umsatzsteuer-Voranmeldung des Monats.",
        "Meta zieht Beträge oft in Teilsummen ein, sobald ein Abrechnungsschwellenwert erreicht ist. Die Rechnungen findest du im Abrechnungs-Bereich des Werbekontos, lade sie monatlich für die Buchhaltung herunter."
      ]
    },
    "phase6-audiences": {
      "checklist": [
        "Business Manager → 'Zielgruppen' → 'Custom Audience erstellen'",
        "Custom Audience 1: 'Website-Besucher 30 Tage' (Pixel-basiert)",
        "Custom Audience 2: 'AddToCart-Visitors 30 Tage' (Cart-Abandoner-Pool)",
        "Custom Audience 3: 'Käufer 180 Tage' (Repeat-Buyer-Source)",
        "Custom Audience 4: Kundenliste hochladen (Meta hasht die Daten). Nur Kunden, die dafür eingewilligt haben, siehe Hinweis unten",
        "Custom Audience 5: Instagram- oder Facebook-Interaktionen der letzten 90 Tage",
        "Lookalike erstellen: Quelle 'Käufer 180 Tage', Land Deutschland, Größe 1 %. Ist die Quellgruppe zu klein, lehnt Meta das Erstellen ab, dann mit Website-Besuchern als Quelle arbeiten",
        "Alternativ ohne Lookalike starten: Advantage+-Zielgruppe bzw. breites Targeting, deine Custom Audiences nur als Vorschlag mitgeben"
      ],
      "description": "Custom Audiences (eigene Besucher und Käufer) und Lookalikes (ähnliche Nutzer) als Zielgruppen oder Ausschlüsse. Bei kleinen Shops oft besser: breit starten und Custom Audiences nur ausschließen.",
      "warning": "Kundenlisten an Meta zu übertragen ist datenschutzrechtlich heikel: Deutsche Aufsichtsbehörden halten dafür in der Regel eine Einwilligung der Kunden für nötig. Wenn du keine hast, lass die Liste weg und arbeite mit Pixel-Zielgruppen von Besuchern, die im Cookie-Banner zugestimmt haben.",
      "extendedNotes": [
        "Bei kleinen Shops sind die Zielgruppen oft zu klein für eigene Anzeigengruppen. Dann ist eine breite Kampagne mit Advantage+-Zielgruppe meist der bessere Start, und die Custom Audiences nutzt du als Ausschluss (z. B. Käufer der letzten 30 Tage ausschließen)."
      ]
    },
    "phase7-erste-kampagne": {
      "checklist": [
        "Werbeanzeigenmanager → Erstellen → Ziel 'Umsatz'",
        "Optimierung: 'Anzahl der Conversions maximieren' für den Start, 'Wert maximieren' erst, wenn Kaufwerte sauber ankommen",
        "Conversion-Location: Website (nicht Catalog/Shopping App)",
        "Datensatz (Pixel) und Conversion-Event 'Purchase' wählen. Bei wenigen Käufen pro Woche auf ein früheres Event (AddToCart oder InitiateCheckout) optimieren",
        "Ad-Set 1: Tagesbudget 30 €, Targeting Lookalike 1% Käufer, Optimierung Conversions",
        "Ad-Set 2: Tagesbudget 30 €, Targeting Custom Audience 'AddToCart-Abandoner', Retargeting",
        "Ad-Set 3 (optional): Tagesbudget 30 €, Targeting Broad (Open-Targeting für Algorithmus)",
        "Pro Ad-Set: 2 Creatives (1 UGC-Video + 1 Carousel oder Static Image)",
        "Headline + Primary Text + CTA pro Creative (max 5 Headlines, max 5 Texte für Dynamic Creative)",
        "Placement: Advantage+ Placements (Algorithmus optimiert über Reels/Feed/Stories)",
        "Sprache und Region: nur die Länder, in die du wirklich lieferst, und Anzeigentexte in der Sprache der Zielgruppe",
        "Prüfen, ob Meta für dein Ziel eine Advantage+-Kampagne vorschlägt: weniger Einstellungen, Meta verteilt Budget und Zielgruppe selbst. Für den ersten Test mit wenig Daten oft einfacher"
      ],
      "description": "Umsatz-Kampagne anlegen: Kampagne → Anzeigengruppe (wen) → Anzeige (was). Für den Start reichen eine Kampagne, zwei Anzeigengruppen und je zwei bis drei Anzeigen.",
      "extendedNotes": [
        "Lernphase: Der Ads Manager zeigt pro Anzeigengruppe 'Lernphase' oder 'Lernen eingeschränkt'. Eingeschränkt heißt, es kommen zu wenige Conversions zusammen. Dann Anzeigengruppen zusammenlegen, Budget bündeln oder auf ein früheres Event optimieren.",
        "Budget-Rechnung vor dem Start: Wenn dein Produkt 40 € Deckungsbeitrag bringt und ein Kauf über Werbung 30 € kostet, verdienst du 10 €. Leg dir vor dem Test fest, welche Kosten pro Kauf du höchstens zahlst.",
        "Seit 06.10.2025 liefert Meta in der EU keine Anzeigen zu politischen, Wahl- und gesellschaftlichen Themen mehr aus (Meta-Mitteilung vom Juli 2025 wegen der EU-Verordnung TTPA). Wenn deine Anzeige ein gesellschaftliches Thema berührt (z. B. Umwelt, Arbeit), kann sie deshalb abgelehnt werden."
      ]
    },
    "phase8-publish-review": {
      "checklist": [
        "Pre-Publish-Check: Pixel feuert? Domain verifiziert? Targeting korrekt? Budget plausibel?",
        "Richtlinien-Check: keine Vorher-Nachher-Bilder bei Gesundheit und Körper, keine unbelegten Heilversprechen, keine Aussagen, die persönliche Eigenschaften des Lesers unterstellen ('Bist du übergewichtig?'). Die Du-Ansprache selbst ist erlaubt",
        "Publish-Button klicken",
        "Status checken: 'In Review' → 'Active' (1-24h)",
        "Bei 'Rejected': Klick auf Ad → Review-Begründung lesen + Fix",
        "Erste 24-48h NICHT optimieren, Algorithmus braucht Learning-Phase",
        "Day-3 erste Performance-Review: ROAS, CPM, CTR, CPC",
        "Nach 7 Tagen entscheiden: Budget in Schritten erhöhen, wenn die Kosten pro Kauf unter deiner Grenze liegen, sonst Anzeigen austauschen oder pausieren"
      ],
      "warning": "Meta prüft Anzeigen meist innerhalb von 24 Stunden. Wiederholte Ablehnungen können zu Einschränkungen des Werbekontos führen. Lies die Begründung, korrigiere die Anzeige und beantrage nur dann eine erneute Prüfung, wenn du die Ablehnung für falsch hältst.",
      "description": "Vor der Freischaltung prüft Meta jede Anzeige. Häufige Ablehnungsgründe: Vorher-Nachher-Bilder, übertriebene Versprechen und Texte, die dem Leser persönliche Eigenschaften unterstellen (Gesundheit, Finanzen, Herkunft).",
      "externalLinks": [
        {
          "label": "Meta Werberichtlinien",
          "url": "https://transparency.meta.com/policies/ad-standards/"
        },
        {
          "label": "Meta: Datenschutzverstöße und persönliche Eigenschaften",
          "url": "https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/"
        },
        {
          "label": "Meta: Ende politischer Anzeigen in der EU",
          "url": "https://about.fb.com/news/2025/07/ending-political-electoral-and-social-issue-advertising-in-the-eu/"
        }
      ]
    }
  },
  "klaviyo-setup": {
    "phase1-account": {
      "checklist": [
        "klaviyo.com/de/sign-up öffnen und mit einer Firmen-Mailadresse registrieren (nicht der privaten)",
        "Firmenname, Website und Absenderadresse angeben. Die Postanschrift erscheint später in der Fußzeile jeder Mail",
        "Branche wählen, sie beeinflusst nur die vorgeschlagenen Vorlagen",
        "Tarif: Zum Einrichten reicht der Gratis-Tarif (bis 250 aktive Profile, 500 Mails im Monat, Stand 12/2026). Erst upgraden, wenn der Welcome-Flow steht",
        "Sprache und Zeitzone (Europe/Berlin) in den Kontoeinstellungen setzen, Vorlagen auf Deutsch schreiben",
        "Zwei-Faktor-Anmeldung aktivieren und einen zweiten Admin anlegen, damit du bei Verlust des Handys nicht ausgesperrt bist",
        "Auftragsverarbeitungsvertrag (Data Processing Agreement) von Klaviyo herunterladen und ablegen"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo Registrierung",
          "url": "https://www.klaviyo.com/de/sign-up"
        },
        {
          "label": "Klaviyo Preise",
          "url": "https://www.klaviyo.com/pricing"
        },
        {
          "label": "Klaviyo Data Processing Agreement",
          "url": "https://www.klaviyo.com/legal/data-processing-agreement"
        },
        {
          "label": "Data Privacy Framework: Liste zertifizierter US-Firmen",
          "url": "https://www.dataprivacyframework.gov/list"
        },
        {
          "label": "GründerX-Anbieterseite: Klaviyo",
          "url": "/anbieter/klaviyo"
        },
        {
          "label": "GründerX-Anbieterseite: Omnisend (Alternative)",
          "url": "/anbieter/omnisend"
        },
        {
          "label": "GründerX-Anbieterseite: Brevo (Alternative)",
          "url": "/anbieter/brevo"
        }
      ],
      "extendedNotes": [
        "Preise (klaviyo.com/pricing, gelesen 07.12.2026): gratis bis 250 aktive Profile und 500 Mails im Monat, E-Mail-Tarif ab 20 $ im Monat für 500 aktive Profile und 5.000 Mails. SMS und Push gibt es als Zusatz. Abgerechnet wird nach aktiven Profilen, nicht nach allen gespeicherten Kontakten.",
        "Klaviyo ist ein US-Unternehmen. Für die Datenschutzerklärung brauchst du: Name des Anbieters, Zweck, Rechtsgrundlage (Einwilligung) und die Grundlage für die Übermittlung in die USA. Ob ein Anbieter unter dem EU-US Data Privacy Framework zertifiziert ist, prüfst du in der offiziellen Liste auf dataprivacyframework.gov.",
        "Wenn dir US-Datentransfer zu heikel ist: rapidmail und CleverReach speichern in Deutschland bzw. der EU, haben aber weniger Shop-Automationen. Vergleich im Guide 'Email-Marketing-Stack'."
      ],
      "warning": "Leg das Konto auf die Firma an, nicht auf eine Agentur oder einen Freelancer. Wer das Konto besitzt, besitzt die Liste und die Einwilligungsnachweise."
    },
    "phase2-shop-integration": {
      "checklist": [
        "Klaviyo → 'Integrations' → Shop-System suchen (Shopify, WooCommerce, etc.)",
        "Shopify-Brands: Klaviyo-App im Shopify-Store installieren → API-Key wird auto-übergeben",
        "Andere Shops: API-Key generieren + in Klaviyo eintragen",
        "Daten-Sync abwarten (5-30 min für Erst-Import)",
        "Verifizieren: Klaviyo-Profile-Seite zeigt jetzt deine Shop-Kunden",
        "Onsite-Tracking (Klaviyo-Skript) einbauen: bei Shopify über die App, sonst per Code im <head>. Das Skript nur nach Zustimmung im Cookie-Banner laden (§ 25 TDDDG)",
        "Test: mit einer eigenen Adresse anmelden, ein Produkt ansehen und in den Warenkorb legen, dann im Klaviyo-Profil prüfen, ob 'Viewed Product' und 'Added to Cart' ankommen",
        "Einwilligungsstatus prüfen: Shop-Kunden ohne Marketing-Zustimmung dürfen nicht in der Newsletter-Liste landen. Klaviyo übernimmt den Status aus Shopify, kontrolliere ihn an zwei Testkunden"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo: Einstieg mit Shopify",
          "url": "https://help.klaviyo.com/hc/en-us/articles/115005080407"
        },
        {
          "label": "§ 25 TDDDG (Einwilligung für Tracking)",
          "url": "https://www.gesetze-im-internet.de/ttdsg/__25.html"
        },
        {
          "label": "GründerX-Anbieterseite: Cookie-Banner Usercentrics",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "GründerX-Anbieterseite: Cookie-Banner Cookiebot",
          "url": "/anbieter/cookiebot"
        }
      ]
    },
    "phase3-sender-domain": {
      "checklist": [
        "Klaviyo → Einstellungen → Domains: eine eigene Absenderdomain (Branded Sending Domain) anlegen, am besten eine Subdomain wie send.deinedomain.de",
        "Absenderadresse festlegen: hello@deinedomain.de oder newsletter@deinedomain.de, kein noreply@",
        "Routing wählen: 'Dynamic' heißt, du trägst NS-Einträge ein und Klaviyo pflegt die DNS-Werte selbst; 'Static' heißt, du trägst CNAME-Einträge ein. Dazu kommt bei beiden ein TXT-Eintrag zur Bestätigung",
        "Die Werte genau so aus Klaviyo kopieren, wie sie angezeigt werden, auch Unterstriche im Namen",
        "SPF musst du für Klaviyo nicht separat eintragen: Laut Klaviyo hängt der SPF-Eintrag an den NS- bzw. CNAME-Einträgen",
        "DMARC als TXT-Eintrag bei _dmarc.deinedomain.de anlegen, falls noch keiner existiert, z. B. 'v=DMARC1; p=none; rua=mailto:dmarc@deinedomain.de'. Pro Domain nur ein DMARC-Eintrag",
        "Bei Cloudflare: Proxy für die Klaviyo-Einträge ausschalten (graue Wolke), sonst schlägt die Prüfung fehl",
        "In Klaviyo auf 'Verify' klicken, danach eine Testmail an Mail-Tester schicken und das Ergebnis Punkt für Punkt abarbeiten"
      ],
      "externalLinks": [
        {
          "label": "Klaviyo: DNS- und SPF-Einrichtung",
          "url": "https://help.klaviyo.com/hc/en-us/articles/50941715515675"
        },
        {
          "label": "Klaviyo: DMARC verstehen",
          "url": "https://help.klaviyo.com/hc/en-us/articles/4402601857307"
        },
        {
          "label": "Google: Richtlinien für E-Mail-Absender",
          "url": "https://support.google.com/a/answer/81126?hl=de"
        },
        {
          "label": "Mail-Tester (Spam-Check)",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "MX Toolbox (DNS-Check)",
          "url": "https://mxtoolbox.com"
        }
      ],
      "warning": "Gmail verlangt seit 01.02.2024 von Absendern mit mehr als 5.000 Mails am Tag SPF, DKIM, DMARC und Abmeldung mit einem Klick, Outlook seit 05.05.2025 SPF, DKIM und DMARC. Ohne eigene Absenderdomain verschickt Klaviyo über eine geteilte Domain, deren Ruf du nicht steuerst.",
      "extendedNotes": [
        "DNS-Änderungen brauchen meist Minuten, manchmal einige Stunden. Wenn Klaviyo nach einem Tag noch nicht bestätigt, prüf mit MX Toolbox, ob die Einträge öffentlich sichtbar sind, und ob dein DNS-Anbieter den Domainnamen doppelt angehängt hat (send.deinedomain.de.deinedomain.de).",
        "Starte DMARC mit p=none und lies die Berichte ein paar Wochen. Wenn alle legitimen Absender (Shop, Buchhaltung, Mail-Tool, Google Workspace) bestehen, kannst du auf quarantine oder reject gehen."
      ]
    },
    "phase4-liste-opt-in": {
      "checklist": [
        "Klaviyo → 'Lists & Segments' → '+ Create List'",
        "Liste-Name: 'Newsletter' (Brand-Email-List)",
        "Double-Opt-In für die Liste aktivieren: Damit kannst du jede Einwilligung nachweisen (Art. 7 Abs. 1 DSGVO)",
        "Text der Bestätigungsmail anpassen: nur die Bitte um Bestätigung, ohne Werbung. Den Rabattcode schickt erst die Welcome-Mail",
        "Klaviyo → 'Sign-up Forms' → '+ Create Sign-up Form'",
        "Form-Typ: Pop-up, ausgelöst nach einigen Sekunden oder beim Verlassen der Seite",
        "Inhalt: ein Feld (E-Mail), klarer Satz, worum es geht ('Newsletter mit Angeboten, ca. 1× pro Woche, Abmeldung jederzeit') und der Anreiz, z. B. 10 % auf die erste Bestellung",
        "Auf dem Handy eine eigene, kleinere Variante, die den Inhalt nicht komplett verdeckt",
        "Form publishen + auf eigener Webseite testen",
        "Unter dem Formular: Link zur Datenschutzerklärung, in der Klaviyo als Dienstleister genannt ist"
      ],
      "description": "Newsletter-Liste anlegen, Double-Opt-In einschalten und ein Pop-up bauen, das sagt, wofür sich jemand anmeldet."
    },
    "phase5-welcome-flow": {
      "checklist": [
        "Klaviyo → Flows → Create Flow → Vorlage 'Welcome Series' wählen",
        "Trigger: 'List Subscription' → eigene Liste wählen",
        "Email 1 (sofort): Welcome + 10 % Discount + 3 Bestseller",
        "Mail 2 (+1 Tag): echte Bewertungen und Vertrauenssignale. Wenn du Bewertungen zeigst, sag, wie du prüfst, dass sie von Käufern stammen (§ 5b Abs. 3 UWG)",
        "Email 3 (+3 Tage): Founder-Story",
        "Mail 4 (+5 Tage): Erinnerung an den Code, nur mit dem tatsächlich eingestellten Ablaufdatum",
        "Email 5 (+14 Tage): Cross-Sell / Bundle",
        "Vorschautext (Pre-Header) bei jeder Mail ausfüllen, er steht im Posteingang direkt neben dem Betreff",
        "Discount-Code-Generator: 1-time-Use pro Kunde, 14 Tage Gültigkeit",
        "Mobile-Render-Check: jede Email in Klaviyo-Preview prüfen",
        "Filter im Flow: Wer schon gekauft hat, bekommt die Rabatt-Erinnerung nicht mehr"
      ],
      "externalLinks": [
        {
          "label": "→ Welcome-Flow Detail-Playbook (5 Phasen)",
          "url": "/playbook/email-marketing-stack"
        }
      ],
      "description": "Fünf bis sieben Mails nach der Anmeldung. Mail 1 kommt direkt nach der Bestätigung und wird meist am häufigsten geöffnet, deshalb steckst du dort die meiste Zeit rein."
    },
    "phase6-test-golive": {
      "checklist": [
        "Test-Sign-Up via Pop-Up auf eigener Webseite",
        "Confirmation-Email landet in Inbox (nicht Spam)",
        "Welcome-Flow Email 1 landet in Inbox + Discount-Code funktioniert beim Checkout",
        "Mail-Tester-Ergebnis ansehen und jede Warnung beheben (Authentifizierung, Links, Bildanteil)",
        "GlockApps (optional) für Provider-Specific-Deliverability (Gmail, Outlook, Yahoo)",
        "Flow auf 'Live' setzen (von 'Draft')",
        "Die ersten 7 Tage täglich in den Flow-Report schauen: Zustellungen, Klicks, Käufe, Abmeldungen, Spam-Beschwerden",
        "Google Postmaster Tools für deine Domain einrichten, dort siehst du die Spamrate bei Gmail"
      ],
      "externalLinks": [
        {
          "label": "Mail-Tester",
          "url": "https://www.mail-tester.com"
        },
        {
          "label": "GlockApps (Zustelltest je Anbieter)",
          "url": "https://glockapps.com"
        },
        {
          "label": "Google Postmaster Tools",
          "url": "https://postmaster.google.com"
        }
      ],
      "warning": "Teste vor dem Start. Wenn viele Empfänger die ersten Mails als Spam markieren, leidet die Zustellung aller weiteren Mails. Gmail nennt 0,3 % Spamrate als Grenze und rät, unter 0,1 % zu bleiben.",
      "description": "Vor Live: kompletter Flow-Test + Spam-Score-Check + Deliverability."
    }
  },
  "google-ads-merchant-console-setup": {
    "phase1-google-ads-account": {
      "checklist": [
        "ads.google.com → Jetzt starten → mit einem Google-Konto der Firma anmelden (nicht mit dem privaten Gmail)",
        "Den geführten Kampagnen-Assistenten überspringen: 'Zum Expertenmodus wechseln' bzw. 'Konto ohne Kampagne erstellen' wählen, sonst landest du in einer Smart-Kampagne mit wenig Kontrolle",
        "Kontoname: Firmen- oder Markenname",
        "Zeitzone Europe/Berlin und Währung EUR richtig wählen, nachträglich lässt sich das nicht einfach umstellen",
        "Rechnungsprofil: Firmenname, Adresse, USt-IdNr., Zahlungsart. Google rechnet aus Irland ab (Google Ireland), die Umsatzsteuer schuldest du nach § 13b UStG",
        "Zwei-Faktor-Anmeldung und einen zweiten Admin einrichten",
        "Bestätigung des Werbetreibenden (Advertiser Verification) erledigen, sobald Google dazu auffordert. Bis dahin können Anzeigen eingeschränkt oder das Konto pausiert werden"
      ],
      "externalLinks": [
        {
          "label": "Google Ads",
          "url": "https://ads.google.com"
        },
        {
          "label": "Google: Bestätigung von Werbetreibenden",
          "url": "https://support.google.com/adspolicy/answer/9703665?hl=de"
        },
        {
          "label": "§ 13b UStG",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13b.html"
        }
      ],
      "extendedNotes": [
        "Google bietet neuen Konten immer wieder Werbeguthaben an ('gib X aus, erhalte Y'). Die Bedingungen ändern sich, lies sie im Konto nach, bevor du Budget danach planst.",
        "Kleinunternehmer schulden die Steuer nach § 13b UStG auf Google-Rechnungen ebenfalls, können sie aber nicht als Vorsteuer abziehen. Plane 19 % zusätzlich ein.",
        "Selbst machen oder abgeben: Konto, Tag und Merchant Center richtest du mit diesem Guide selbst ein. Wenn du eine Agentur nimmst: Konto und Merchant Center bleiben in deinem Besitz, die Agentur bekommt Zugriff über ihr Verwaltungskonto (MCC), Vergütung und Kündigungsfrist stehen schriftlich, und du siehst alle Zahlen selbst."
      ]
    },
    "phase2-conversion-tracking": {
      "checklist": [
        "Google Ads → Ziele → Conversions → Neue Conversion-Aktion",
        "Source: 'Website'",
        "Conversion-Goal: 'Käufe'",
        "Conversion-Wert: 'Use different values per conversion' (für Revenue-Tracking)",
        "Tag-Setup: Shopify hat native Integration (Google-Channel-App)",
        "Ohne Shopify: Google-Tag über Google Tag Manager oder das Plugin deines Shopsystems einbauen",
        "Erweiterte Conversions aktivieren: Die gehashte E-Mail-Adresse aus dem Bestellformular verbessert die Zuordnung, wenn Cookies fehlen. Nur für Besucher mit Einwilligung",
        "Test mit Tag Assistant (tagassistant.google.com) und einem Testkauf",
        "Einwilligungsmodus (Consent Mode v2) einrichten: Dein Cookie-Banner übergibt ad_storage, analytics_storage, ad_user_data und ad_personalization an Google"
      ],
      "externalLinks": [
        {
          "label": "Google Tag Assistant",
          "url": "https://tagassistant.google.com"
        },
        {
          "label": "Google: Einwilligungsmodus (Consent Mode)",
          "url": "https://developers.google.com/tag-platform/security/concepts/consent-mode"
        },
        {
          "label": "GründerX-Anbieterseite: Usercentrics (Cookie-Banner)",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "GründerX-Anbieterseite: Cookiebot (Cookie-Banner)",
          "url": "/anbieter/cookiebot"
        },
        {
          "label": "GründerX-Anbieterseite: CCM19 (Cookie-Banner)",
          "url": "/anbieter/ccm19"
        }
      ],
      "extendedNotes": [
        "Google beschreibt zwei Varianten: Im einfachen Einwilligungsmodus lädt das Google-Tag erst nach der Zustimmung. Im erweiterten Modus lädt es sofort und sendet bei Ablehnung Messungen ohne Cookies. Ob der erweiterte Modus ohne Einwilligung mit § 25 TDDDG vereinbar ist, wird in Deutschland unterschiedlich bewertet. Der einfache Modus ist die vorsichtige Wahl.",
        "Für Nutzer im EWR verlangt Google die Signale ad_user_data und ad_personalization. Ohne diese Signale kannst du Daten aus dem EWR nicht für personalisierte Werbung und Kundenabgleich nutzen."
      ]
    },
    "phase3-merchant-center": {
      "checklist": [
        "merchants.google.com öffnen (leitet auf Google Merchant Center im Google-Business-Bereich weiter) und Konto mit dem Firmen-Google-Konto anlegen",
        "Firmendaten eintragen und Website bestätigen sowie beanspruchen (gleiche Domain wie in der Search Console)",
        "Produkte hinzufügen: über die Shop-Anbindung (Shopify-App 'Google & YouTube', Plugins für WooCommerce und Shopware) oder per Feed-Datei",
        "Land Deutschland, Sprache Deutsch",
        "Feed-Pflichtfelder füllen: id, title, description, link, image_link, availability, price, condition, dazu brand und gtin bei Markenware mit GTIN (EAN)",
        "Preis im Feed = Preis auf der Produktseite inklusive Umsatzsteuer. Abweichungen führen zur Ablehnung des Produkts",
        "Grundpreis angeben, wenn du nach Gewicht, Volumen, Länge oder Fläche verkaufst (Pflicht nach § 4 PAngV), im Feed über unit_pricing_measure und unit_pricing_base_measure",
        "Versand: Versandkosten und Lieferzeiten unter Einstellungen → Versand und Rückgabe hinterlegen",
        "Rückgaberichtlinie hinterlegen, wie sie auf deiner Website steht",
        "Shop-Pflichtseiten sichtbar verlinkt: Impressum, AGB, Widerrufsbelehrung, Versand- und Zahlungsinfos, Kontakt. Fehlen sie, sperrt Google Konten oft wegen 'falscher Darstellung'",
        "Abgelehnte Produkte einzeln öffnen, Grund lesen und im Shop oder Feed beheben"
      ],
      "externalLinks": [
        {
          "label": "Google Merchant Center",
          "url": "https://merchants.google.com"
        },
        {
          "label": "§ 4 PAngV (Grundpreis)",
          "url": "https://www.gesetze-im-internet.de/pangv_2022/__4.html"
        },
        {
          "label": "§ 5 DDG (Impressum)",
          "url": "https://www.gesetze-im-internet.de/ddg/__5.html"
        },
        {
          "label": "GründerX-Anbieterseite: Channable",
          "url": "/anbieter/channable"
        },
        {
          "label": "GründerX-Anbieterseite: Lengow",
          "url": "/anbieter/lengow"
        }
      ],
      "warning": "Kontosperren wegen 'falscher Darstellung' (Misrepresentation) treffen neue Shops häufig: fehlendes Impressum, keine Rückgabe-Infos, Preise im Feed anders als im Shop, nicht erreichbarer Kundenservice. Prüf die Pflichtseiten, bevor du den Feed einreichst.",
      "extendedNotes": [
        "Kostenlose Produkteinträge: Auch ohne Google Ads können deine Produkte im Shopping-Tab kostenlos erscheinen, wenn der Feed freigegeben ist. Das Merchant Center lohnt sich also auch ohne Werbebudget.",
        "Feed-Tools, wenn du viele Produkte oder mehrere Kanäle hast: Channable und Lengow (siehe GründerX-Anbieterseiten) bauen und korrigieren Feeds nach Regeln."
      ]
    },
    "phase4-search-console": {
      "checklist": [
        "search.google.com/search-console öffnen",
        "Property-Typ: 'Domain' (umfasst www, http/https, subdomains), empfohlen",
        "Domain eingeben + DNS-TXT-Record im Domain-Provider verifizieren",
        "Alternative: URL-Prefix-Property + HTML-Tag/Meta-Verifizierung",
        "Sitemap einreichen: '/sitemap.xml' (Shopify auto bei domain.de/sitemap.xml)",
        "Bericht 'Seitenindexierung' prüfen: welche Seiten indexiert sind und warum andere nicht",
        "Mobile Darstellung mit Lighthouse bzw. PageSpeed Insights prüfen. Den Bericht 'Nutzerfreundlichkeit auf Mobilgeräten' hat Google am 01.12.2023 aus der Search Console entfernt",
        "Bericht 'Core Web Vitals': LCP, INP und CLS sollen im grünen Bereich liegen"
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
          "label": "GründerX-Anbieterseite: Google Search Console",
          "url": "/anbieter/google-search-console"
        }
      ],
      "description": "Search Console = Free-SEO-Tool von Google. Zeigt: Search-Queries, Ranking-Positionen, Click-Through-Rate, Indexing-Issues."
    },
    "phase5-ads-merchant-link": {
      "checklist": [
        "Google Ads → Verwaltung → Verknüpfte Konten",
        "Merchant Center suchen + 'Link' klicken",
        "Im Merchant Center die Anfrage bestätigen",
        "Search Console mit Google Ads verknüpfen, dann siehst du bezahlte und organische Suchanfragen nebeneinander",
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
        "Gebotsstrategie: 'Klicks maximieren' mit Höchstgebot oder 'Ziel-Anteil an möglichen Impressionen' für den Markennamen. Bei Markensuchen geht es um Sichtbarkeit, nicht um viele neue Kunden",
        "Anzeigengruppe: 'Brand-Keywords'",
        "Keywords mit Option 'Genau passend': [deinemarke], [deine marke], [deinemarke shop], häufige Tippfehler",
        "Ausschließende Keywords: Begriffe, die nicht zu dir passen (z. B. 'gebraucht', 'kostenlos', 'job'), wenn sie im Suchbegriff-Bericht auftauchen",
        "Responsive Suchanzeige: mindestens 3 Anzeigentitel und 2 Beschreibungen, besser mehr, Finale URL deine Startseite",
        "Sitelinks (Erweiterungen): Top-Kategorien deines Shops",
        "Nach einer Woche im Bericht 'Suchbegriffe' prüfen, ob nur Markensuchen auslösen"
      ],
      "externalLinks": [
        {
          "label": "→ Detail Google Ads Search/Shopping/PMax",
          "url": "/playbook/performance-marketing-stack"
        }
      ],
      "description": "Eine Suchkampagne auf deinen Markennamen, damit oben in der Google-Suche deine Anzeige steht und nicht die eines Mitbewerbers.",
      "extendedNotes": [
        "Ob sich eine Markenkampagne lohnt, hängt davon ab, ob Mitbewerber auf deinen Namen bieten. Such deinen Markennamen bei Google und im Ads Transparency Center. Wenn dort niemand Anzeigen schaltet, kannst du auch erst einmal ohne Markenkampagne starten.",
        "Markenkampagnen haben meist niedrige Klickpreise und hohe Conversion-Raten, weil die Leute dich schon suchen. Rechne diese Käufe nicht als Erfolg deiner Werbung für Neukunden."
      ]
    },
    "phase7-pmax-publish": {
      "checklist": [
        "Google Ads → '+ Neue Kampagne' → 'Performance Max'",
        "Conversion-Goal: 'Käufe'",
        "Budget: so hoch, dass mehrere Conversions pro Woche möglich sind. Rechne mit deinen Kosten pro Kauf zurück",
        "Asset-Group 1: Top-Bestseller-Produkte",
        "Assets laut Google-Spezifikation: 3 bis 15 Anzeigentitel (empfohlen 11+), 1 bis 5 lange Anzeigentitel, 2 bis 5 Beschreibungen, Querformat- und Quadrat-Bilder (empfohlen je 4+, bis 20), mindestens ein quadratisches Logo. Videos sind optional, ohne eigenes Video erzeugt Google welche aus deinen Assets",
        "Zielgruppensignale: Kundenliste (nur mit Einwilligung), Website-Besucher, eigene Segmente aus Suchbegriffen. Signale sind Hinweise für Google, kein festes Targeting",
        "Standorte: Deutschland",
        "Finale URL-Erweiterung: ausschalten, wenn Google nur auf deine Produktseiten schicken soll",
        "Markenausschlüsse für die Kampagne setzen, damit PMax nicht deine Markensuchen übernimmt",
        "Kampagne 'Aktivieren' → Review 24h",
        "Erste 14-30 Tage: NICHT optimieren (Learning-Phase). Erst dann iterativ verbessern"
      ],
      "externalLinks": [
        {
          "label": "Google: Performance-Max-Spezifikationen",
          "url": "https://support.google.com/google-ads/answer/17091269?hl=de"
        },
        {
          "label": "Google: Über Performance Max",
          "url": "https://support.google.com/google-ads/answer/10724817?hl=de"
        },
        {
          "label": "PMax im Detail: Guide Performance-Marketing-Stack",
          "url": "/playbook/performance-marketing-stack"
        }
      ],
      "description": "Performance Max spielt Anzeigen in Shopping, Suche, YouTube, Display, Discover und Gmail aus. Du lieferst Feed, Texte, Bilder und Signale, Google verteilt das Budget.",
      "extendedNotes": [
        "Wenn dir PMax zu wenig Kontrolle gibt: Klassische Shopping-Kampagnen gibt es weiterhin. Google schreibt, dass Shopping-Anzeigen über Shopping-Kampagnen oder Performance Max verwaltet werden.",
        "Ohne eigene Videos baut Google automatisch Videos aus deinen Bildern und Texten. Wenn du das nicht willst, lade eigene Videos im Quer-, Quadrat- und Hochformat hoch."
      ]
    }
  },
  "seo-step-by-step": {
    "phase1-foundation": {
      "checklist": [
        "Google Search Console: Property anlegen + Sitemap einreichen",
        "Web-Analyse aktiv: GA4 (siehe Guide Google Ads + Merchant Center) oder eine Alternative wie Plausible oder Matomo, jeweils mit Cookie-Einwilligung, wo nötig",
        "robots.txt prüfen: nur admin-Bereich gesperrt, /sitemap.xml erlaubt",
        "Sitemap.xml verifizieren (Shopify auto unter /sitemap.xml)",
        "Indexierungs-Check: In der Search Console den Bericht 'Seitenindexierung' öffnen. Die Abfrage site:deinedomain.de in Google zeigt nur eine grobe Schätzung",
        "Für nicht indexierte Seiten den Grund im Bericht lesen ('Gecrawlt, zurzeit nicht indexiert', 'Duplikat', 'Durch noindex ausgeschlossen') und gezielt beheben",
        "Bing Webmaster Tools einrichten (Import aus der Search Console mit wenigen Klicks). Bing liefert auch Daten für Copilot und andere Suchdienste"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "Bing Webmaster Tools",
          "url": "https://www.bing.com/webmasters"
        },
        {
          "label": "GA4 einrichten: Guide Google Ads + Merchant Center",
          "url": "/playbook/google-ads-merchant-console-setup"
        },
        {
          "label": "GründerX-Anbieterseite: Google Search Console",
          "url": "/anbieter/google-search-console"
        },
        {
          "label": "GründerX-Anbieterseite: Plausible",
          "url": "/anbieter/plausible-analytics"
        },
        {
          "label": "GründerX-Anbieterseite: Matomo",
          "url": "/anbieter/matomo"
        }
      ]
    },
    "phase2-tech-seo": {
      "checklist": [
        "PageSpeed Insights: Homepage + Top-3-Kategorie + Top-3-Produkt-Pages testen",
        "Core Web Vitals: LCP < 2,5s, INP < 200ms, CLS < 0,1 → grün anstreben",
        "Bilder: WebP oder AVIF, passende Größe, Lazy-Loading unterhalb des sichtbaren Bereichs (bei Shopify z. B. über Apps wie TinyIMG oder Crush.pics)",
        "Mobil prüfen: jede Vorlage (Start, Kategorie, Produkt, Artikel) auf dem Handy durchklicken und mit Lighthouse testen. Den Mobil-Bericht der Search Console gibt es seit 01.12.2023 nicht mehr",
        "URL-Struktur: kurz + keyword-haltig (z.B. /yogamatte-anti-rutsch statt /product-1234)",
        "Internal Linking: jede Page 3-5 interne Links zu themenverwandten Pages",
        "Breadcrumbs aktiv (visuell + Schema-Markup)",
        "Screaming Frog (gratis bis 500 URLs): 404-Fehler, Weiterleitungsketten, doppelte Titel und fehlende Canonicals finden und beheben"
      ],
      "externalLinks": [
        {
          "label": "PageSpeed Insights",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "Screaming Frog (gratis bis 500 URLs)",
          "url": "https://www.screamingfrog.co.uk/seo-spider/"
        },
        {
          "label": "Sitebulb",
          "url": "https://sitebulb.com"
        },
        {
          "label": "GründerX-Anbieterseite: Screaming Frog",
          "url": "/anbieter/screaming-frog"
        },
        {
          "label": "GründerX-Anbieterseite: Seobility",
          "url": "/anbieter/seobility"
        }
      ],
      "extendedNotes": [
        "Kosten (Stand 12/2026 laut GründerX-Anbieterseiten): Screaming Frog gratis bis 500 URLs, Lizenz ca. 245 € im Jahr; Seobility gratis für 1 Projekt mit 100 Seiten, Premium 59,90 € im Monat zzgl. USt.",
        "Google rät von Overlays ab, die den Inhalt verdecken (Search-Central-Doku 'Avoid intrusive interstitials'). Cookie-Banner sind nötig, Newsletter-Pop-ups sollten auf dem Handy klein bleiben und sich leicht schließen lassen."
      ]
    },
    "phase3-keyword-research": {
      "checklist": [
        "Seed-Keywords definieren (5-10 core terms zu deinem Business)",
        "Mit einem Tool (Ahrefs, Semrush, Sistrix) Suchvolumen, Schwierigkeit und Suchabsicht je Keyword notieren. Kostenlos: Google Keyword Planner, Search Console, Suchvorschläge",
        "Money-Keywords priorisieren: 'kaufen', 'beste', 'vergleich', 'test'",
        "Längere Suchbegriffe (3 bis 6 Wörter) mit niedriger Schwierigkeit zuerst. Die Schwierigkeitswerte schätzt jedes Tool anders, prüf zusätzlich die echten Top-10",
        "Mitbewerber-Analyse: die stärksten Seiten der Mitbewerber ansehen und Themen finden, die du besser abdecken kannst (nicht kopieren)",
        "100-200 Keywords sammeln in Spreadsheet (Volume + KD + Intent + Priority)",
        "Top-20 als 'Tier-1' für 1. Quartal Content-Plan"
      ],
      "externalLinks": [
        {
          "label": "Google Keyword Planner (in Google Ads, kostenlos)",
          "url": "https://ads.google.com/home/tools/keyword-planner"
        },
        {
          "label": "GründerX-Anbieterseite: Ahrefs",
          "url": "/anbieter/ahrefs"
        },
        {
          "label": "GründerX-Anbieterseite: Semrush",
          "url": "/anbieter/semrush"
        },
        {
          "label": "GründerX-Anbieterseite: Sistrix",
          "url": "/anbieter/sistrix"
        }
      ],
      "extendedNotes": [
        "Preise (Stand 12/2026 laut GründerX-Anbieterseiten): Ahrefs Starter 27 € im Monat, Lite 119 €; Semrush SEO 134 € im Monat; Sistrix Start 149 € im Monat zzgl. MwSt., 14 Tage Test. Für einen Monat Recherche reicht oft ein Monat Abo, danach kündigen und mit der Search Console weiterarbeiten.",
        "Der Keyword Planner zeigt ohne laufende Kampagne nur grobe Volumen-Spannen. Für die Reihenfolge deiner Themen reicht das trotzdem."
      ]
    },
    "phase4-content-plan": {
      "checklist": [
        "Pillar-Themen identifizieren (3-5 Master-Topics in deinem Nischen-Bereich)",
        "Pro Pillar: 5-10 Cluster-Topics (Detail-Artikel die zum Pillar verlinken)",
        "Content-Brief pro Artikel: Target-Keyword + Search-Intent + Wettbewerb-Top-3 + Outline",
        "KI als Hilfe für Gliederung und Entwurf, aber jeder Artikel bekommt eigene Erfahrung, eigene Beispiele und geprüfte Fakten. Massenhaft erzeugte Seiten ohne Mehrwert stuft Google als Spam ein ('scaled content abuse')",
        "Hauptartikel so lang, wie das Thema es braucht. Google schreibt im AI optimization guide, dass es keine ideale Seitenlänge gibt",
        "Unterartikel: je eine Frage gründlich beantworten",
        "Internal Linking: Cluster → Pillar, Pillar → alle Cluster",
        "Bilder und Grafiken dort, wo sie etwas erklären, am besten eigene"
      ],
      "description": "Eine Hauptseite pro Thema und Unterartikel zu Einzelfragen, untereinander verlinkt. Länge folgt dem Thema, nicht einer Wortzahl.",
      "externalLinks": [
        {
          "label": "Google: Hilfreiche Inhalte erstellen",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        },
        {
          "label": "Google: KI-generierte Inhalte",
          "url": "https://developers.google.com/search/docs/fundamentals/using-gen-ai-content"
        },
        {
          "label": "Google: Spam-Richtlinien",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        }
      ],
      "extendedNotes": [
        "Selbst schreiben oder abgeben: Wenn du einen Texter beauftragst, gib ihm das Content-Briefing (Keyword, Suchabsicht, Gliederung, eigene Erfahrungen und Daten) mit. Ein gutes Angebot nennt Preis pro Artikel oder Wort, Anzahl der Korrekturschleifen, Rechteübertragung und ob Quellen und Fakten geprüft werden."
      ]
    },
    "phase5-on-page": {
      "checklist": [
        "Title-Tag: Haupt-Keyword möglichst vorne, so formuliert, dass er in der Suche zum Klicken einlädt. Google kürzt lange Titel in der Anzeige, rund 50 bis 60 Zeichen sind ein guter Richtwert",
        "Meta-Description: fasst die Seite in ein bis zwei Sätzen zusammen und macht neugierig. Sie ist kein Ranking-Faktor, Google schreibt sie oft selbst um",
        "H1: beschreibt das Thema der Seite. Jahreszahlen nur, wenn der Inhalt wirklich jedes Jahr aktualisiert wird",
        "H2/H3: Sub-Topics mit Long-Tail-Variations",
        "URL-Slug: kurz + keyword-haltig (z.B. /yogamatte-anti-rutsch)",
        "Image-Alt-Tags: descriptiv + keyword (NICHT keyword-stuffing)",
        "Image-Dateinamen: yogamatte-anti-rutsch-blau.jpg statt IMG_4567.jpg",
        "Internal Links: 3-5 zu thematisch verwandten Pages",
        "Externe Links auf Primärquellen (Gesetze, Behörden, Studien, Hersteller), wo sie dem Leser helfen"
      ],
      "description": "Title, Meta, H1, H2, URL-Slug, Schema, Image-Alt-Tags. Pro Artikel ~2-3h sauber.",
      "externalLinks": [
        {
          "label": "Google: Titellinks in der Suche",
          "url": "https://developers.google.com/search/docs/appearance/title-link"
        },
        {
          "label": "Google: Snippets und Meta-Descriptions",
          "url": "https://developers.google.com/search/docs/appearance/snippet"
        }
      ]
    },
    "phase6-schema-markup": {
      "checklist": [
        "Product-Markup auf jeder Produktseite (Name, Bild, Preis, Verfügbarkeit, GTIN, Marke, Bewertungen)",
        "Organization-Schema im Footer (Logo, Adresse, Social-Links)",
        "Breadcrumb-Schema (auch wenn nicht visuell)",
        "FAQ-Markup nicht mehr für Google einplanen: Google zeigt FAQ-Rich-Results seit 07.05.2026 nicht mehr an",
        "Article-Schema bei Blog-Posts",
        "Bewertungs-Sterne nur für Produkte mit echten Kundenbewertungen. Bewertungen über das eigene Unternehmen (Organization, LocalBusiness), die du selbst sammelst, zeigt Google nicht als Sterne",
        "Rich Results Test bei Google: jedes Schema validieren",
        "Häufige Fehler: invalid Price-Format, fehlende required Properties"
      ],
      "externalLinks": [
        {
          "label": "Google: Unterstützte strukturierte Daten",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/search-gallery"
        },
        {
          "label": "Google Rich-Results-Test",
          "url": "https://search.google.com/test/rich-results"
        },
        {
          "label": "Schema Markup Validator",
          "url": "https://validator.schema.org"
        },
        {
          "label": "Schema Markup Generator",
          "url": "https://technicalseo.com/tools/schema-markup-generator/"
        }
      ],
      "description": "Strukturierte Daten nach Schema.org, damit Google Preis, Verfügbarkeit, Sterne und Breadcrumbs zeigen kann. FAQ- und HowTo-Rich-Results gibt es bei Google nicht mehr. Für KI-Übersichten sind strukturierte Daten laut Google nicht nötig."
    },
    "phase7-backlinks": {
      "checklist": [
        "Konkurrenz-Backlinks analysieren (Ahrefs/SEMrush)",
        "Top-50 Authority-Quellen extrahieren die zu Konkurrenten verlinken",
        "Kontaktadressen von Redaktionen und Autoren sammeln (z. B. Impressum, Hunter.io)",
        "Outreach-Email-Templates: Personalisiert + Wert-Angebot (Resource, Studie, Quote)",
        "Wenige, gut passende Anfragen pro Woche statt Massenmails. Werbende Kalt-Mails brauchen auch gegenüber Unternehmen eine Einwilligung (§ 7 Abs. 2 Nr. 2 UWG), deshalb nur mit klarem Bezug und eigenem Mehrwert für den Empfänger",
        "Broken-Link-Building: kaputte Links bei Authority-Sites finden + eigenen Content als Replacement vorschlagen",
        "Journalistenanfragen: Connectively (früher HARO, heute bei Featured.com) ist US-lastig. Für Deutschland eher Fachmedien und lokale Presse direkt ansprechen",
        "Gastartikel nur auf Seiten, die thematisch passen und echte Leser haben, ohne Bezahlung für den Link"
      ],
      "externalLinks": [
        {
          "label": "Google: Spam-Richtlinien (Link-Spam)",
          "url": "https://developers.google.com/search/docs/essentials/spam-policies"
        },
        {
          "label": "Connectively (früher HARO)",
          "url": "https://www.connectively.us"
        },
        {
          "label": "Hunter.io (E-Mail-Suche)",
          "url": "https://hunter.io"
        },
        {
          "label": "Pitchbox (Outreach)",
          "url": "https://pitchbox.com"
        },
        {
          "label": "Ahrefs Backlink Checker",
          "url": "https://ahrefs.com/backlink-checker"
        }
      ],
      "warning": "Google nennt 'Kauf oder Verkauf von Links für Rankingzwecke' ausdrücklich als Link-Spam. Bezahlte Links müssen als rel=\"sponsored\" oder rel=\"nofollow\" gekennzeichnet sein und bringen dann kein Ranking.",
      "description": "Links von anderen Seiten bleiben ein wichtiges Signal. Sauber kommst du über eigene Daten, Pressearbeit, Fachmedien und kaputte Links bei anderen an, nicht über gekaufte Links."
    },
    "phase8-monitoring": {
      "checklist": [
        "Wöchentliches Search Console Review: Top-Queries + Klicks + CTR + Average Position",
        "Ahrefs/SEMrush Position-Tracker für Top-20 Target-Keywords",
        "GA4: SEO-Traffic + SEO-Conversions tracken",
        "Top-Performer-Posts identifizieren: update + erweitern",
        "Seiten mit sehr wenig Klicks nach 6+ Monaten prüfen: überarbeiten, mit einer verwandten Seite zusammenlegen (301) oder entfernen, wenn sie keinen Zweck hat",
        "Google-Updates verfolgen: Google Search Central Blog und das Änderungsprotokoll der Search-Doku",
        "Backlink-Profil: Linkprofil im Blick behalten, das Disavow-Tool nur nach einer manuellen Maßnahme oder bei bewusst gekauften Links nutzen",
        "Monatlich: 1 neuer Pillar + 3-5 neue Cluster + 5 Backlinks Outreach",
        "In der Search Console auch die Daten zu KI-Funktionen (AI Overviews, AI Mode) ansehen, wenn sie für deine Property angezeigt werden"
      ],
      "description": "Rankings + Traffic + Conversion monitoren. Top-Performer skalieren, Bottom-Performer killen oder aktualisieren.",
      "externalLinks": [
        {
          "label": "Google Search Central Blog",
          "url": "https://developers.google.com/search/blog"
        },
        {
          "label": "Google: Änderungsprotokoll der Search-Doku",
          "url": "https://developers.google.com/search/updates"
        },
        {
          "label": "Google: AI optimization guide (Messen in der Search Console)",
          "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
        }
      ]
    }
  },
  "tiktok-ads-setup": {
    "phase1-business-center": {
      "checklist": [
        "business.tiktok.com öffnen und ein Business Center anlegen",
        "Firmen-Mailadresse, Firmenname wie im Impressum und Firmenadresse angeben",
        "Zeitzone Europe/Berlin wählen",
        "Branche wählen",
        "Zwei-Faktor-Anmeldung aktivieren",
        "Zweiten Admin einladen, damit du bei einer Sperre deines Logins nicht ausgesperrt bist",
        "Eigenes TikTok-Konto der Marke als Business-Konto mit dem Business Center verbinden, damit du eigene Videos als Spark Ads nutzen kannst"
      ],
      "externalLinks": [
        {
          "label": "TikTok Business Center",
          "url": "https://business.tiktok.com"
        },
        {
          "label": "TikTok: Über das Business Center",
          "url": "https://ads.tiktok.com/help/article/about-business-center"
        }
      ],
      "warning": "Agenturen bekommen Zugriff als Partner auf dein Business Center, nicht umgekehrt. Werbekonto, Pixel und Zielgruppen sollen in deinem Besitz bleiben.",
      "extendedNotes": [
        "Selbst machen oder abgeben: Einrichtung und erste Kampagne schaffst du an einem Tag. Was TikTok-Werbung teuer macht, sind die Videos. Wenn du abgibst, lass dir im Angebot Anzahl der Videos, Nutzungsrechte (Dauer, Kanäle, Spark-Ads-Freigabe) und Anzahl der Varianten schriftlich geben."
      ]
    },
    "phase2-tiktok-pixel": {
      "checklist": [
        "Business Center → 'Assets' → 'Web Events' → '+ Create'",
        "Pixel-Name: Brand-Name + '-Pixel'",
        "Installation: 'Shopify' (auto) oder 'Manual' (Code in <head>)",
        "Shopify-Brands: TikTok-Channel-App installieren → Pixel auto eingebunden",
        "Standard-Events: ViewContent, AddToCart, InitiateCheckout, Purchase. Ältere Anleitungen nennen 'CompletePayment', in der aktuellen TikTok-Event-Liste heißt das Kauf-Event 'Purchase'",
        "Events API aktivieren (Server-Side) für höheres Match-Quality",
        "Chrome-Erweiterung 'TikTok Pixel Helper' installieren und auf deiner Seite testen",
        "Event Match Quality optimieren: Email + Phone gehashed mitsenden",
        "Pixel und Events API nur für Besucher mit Einwilligung im Cookie-Banner auslösen (§ 25 TDDDG)"
      ],
      "externalLinks": [
        {
          "label": "TikTok: Pixel einrichten",
          "url": "https://ads.tiktok.com/help/article/get-started-pixel"
        },
        {
          "label": "TikTok: Events API",
          "url": "https://ads.tiktok.com/help/article/events-api"
        },
        {
          "label": "TikTok: Standard-Events und Parameter",
          "url": "https://ads.tiktok.com/help/article/standard-events-parameters"
        },
        {
          "label": "TikTok Pixel Helper (Chrome)",
          "url": "https://chromewebstore.google.com/detail/tiktok-pixel-helper/aelgobmabdmlfmiblddjfnjodalhidnn"
        },
        {
          "label": "GründerX-Anbieterseite: Stape (Server-Side Tagging)",
          "url": "/anbieter/stape-sgtm"
        }
      ],
      "extendedNotes": [
        "Bei Shopify bindet die TikTok-App Pixel und Events API selbst ein. Bei WooCommerce oder Shopware gibt es Plugins, sonst Google Tag Manager mit der TikTok-Vorlage, serverseitig etwa über Stape (gratis bis 10.000 Anfragen, Pro ab 17 $ im Monat bei Jahreszahlung, Stand 12/2026)."
      ]
    },
    "phase3-werbekonto": {
      "checklist": [
        "Business Center → 'Accounts' → 'Ad Accounts' → '+ Create'",
        "Account-Name: Brand + Markt (z.B. 'BrandX-DE')",
        "Country: Germany · Currency: EUR · Timezone: Europe/Berlin",
        "Zahlungsart hinzufügen: Kreditkarte oder PayPal, je nachdem, was TikTok deinem Konto anbietet. Vorkasse (manuelle Aufladung) oder automatische Abbuchung wählen",
        "Rechnungsdaten mit USt-IdNr. eintragen. Steht auf der TikTok-Rechnung keine deutsche Umsatzsteuer, weil aus dem Ausland abgerechnet wird, schuldest du sie nach § 13b UStG",
        "Spending-Limit setzen (z.B. 2.000 €/Mon Cap als Schutz)",
        "Werbekonto-Prüfung abwarten: TikTok prüft neue Werbekonten, bevor Anzeigen laufen. Halte Website, Impressum und Firmendaten konsistent"
      ],
      "externalLinks": [
        {
          "label": "§ 13b UStG",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13b.html"
        }
      ],
      "extendedNotes": [
        "Kleinunternehmer schulden die Steuer nach § 13b UStG ebenfalls, dürfen sie aber nicht als Vorsteuer abziehen. Die 19 % kommen also auf dein Werbebudget drauf."
      ]
    },
    "phase4-audiences": {
      "checklist": [
        "Ads Manager → 'Audiences' → 'Create Audience'",
        "Custom Audience 1: 'Website-Visitors 30 Tage' (Pixel-basiert)",
        "Custom Audience 2: 'AddToCart-Visitors 30 Tage' (Cart-Abandoner)",
        "Custom Audience 3: 'Käufer 180 Tage'",
        "Custom Audience 4: Kundenliste hochladen nur mit Einwilligung der Kunden, deutsche Aufsichtsbehörden sehen den Upload ohne Einwilligung kritisch",
        "Custom Audience 5: 'TikTok-Account-Engager 90 Tage' (Organic-Follower-Pool)",
        "Lookalike: Quelle 'Käufer 180 Tage', Land Deutschland. Kleine Quellgruppen liefern schwache Lookalikes, dann lieber breit targeten",
        "Weitere Lookalikes 2%, 3%, 5% für Skalierung",
        "Für den Start oft besser: breites Targeting (nur Land, Alter ab 18) und die Custom Audiences als Ausschluss, z. B. Käufer der letzten 30 Tage"
      ],
      "description": "Custom Audiences = eigene Daten (Pixel-Visitors, Käufer, Email-Liste). Lookalikes auf Käufer = beste Targeting-Quality."
    },
    "phase5-creative-vorbereiten": {
      "checklist": [
        "Creative-Format: 9:16 vertikal, 15-30 Sekunden",
        "Hook in den ersten 3 Sekunden (Frage, Problem, Behauptung)",
        "Demo + Vorteile + USPs (10-15 Sek Mittelteil)",
        "Call-to-Action am Ende ('Link in Bio', 'Jetzt kaufen')",
        "Untertitel einbrennen: Viele schauen ohne Ton",
        "UGC-Style: Phone-Aufnahme, real Person, kein Studio-Look",
        "Mehrere Varianten desselben Videos erstellen (anderer Einstieg, anderer Text), damit du siehst, was wirkt",
        "Spark Ads mit Videos von Creatorn: Der Creator erstellt einen Autorisierungscode für sein Video, du legst die Dauer der Freigabe fest. Nutzungsrechte und Kennzeichnung als Werbung vorher schriftlich regeln",
        "Bei Creator-Videos: Werbung muss als Werbung erkennbar sein. Spark Ads zeigt TikTok als 'Gesponsert' an, im organischen Post braucht der Creator eine eigene Kennzeichnung"
      ],
      "externalLinks": [
        {
          "label": "TikTok: Über Spark Ads",
          "url": "https://ads.tiktok.com/help/article/spark-ads"
        },
        {
          "label": "Influee (UGC-Plattform)",
          "url": "https://influee.co"
        },
        {
          "label": "Insense (UGC und Creator)",
          "url": "https://insense.pro"
        },
        {
          "label": "GründerX-Anbieterseite: CapCut Pro (Videoschnitt)",
          "url": "/anbieter/capcut-pro"
        },
        {
          "label": "GründerX-Anbieterseite: Canva (Grafik und Video)",
          "url": "/anbieter/canva-pro"
        }
      ],
      "description": "TikTok-Ads performen BESTE wenn sie wie organischer Content aussehen. UGC > Studio-Production. 9:16 vertikal Pflicht.",
      "extendedNotes": [
        "Selbst drehen oder kaufen: Mit dem Handy und einem Ansteck-Mikrofon drehst du brauchbare Videos selbst. UGC-Plattformen vermitteln Creator, die Preise pro Video verhandelst du dort selbst. Prüf im Angebot: Wie lange darfst du das Video als Werbung nutzen, auf welchen Kanälen, mit Spark-Ads-Freigabe, und gehören dir die Rohdateien?",
        "Untertitel und Texte im Video nicht in die Ränder setzen: Oben und unten legt TikTok eigene Elemente (Profilname, Buttons, Beschreibung) über das Video."
      ]
    },
    "phase6-erste-kampagne": {
      "checklist": [
        "Ads Manager → Kampagne erstellen → Ziel 'Website-Conversions' bzw. 'Umsatz'",
        "Optimierungs-Event: 'Purchase'. Bei wenigen Käufen anfangs auf AddToCart oder InitiateCheckout optimieren",
        "Pixel auswählen + Event-Verification",
        "Anzeigengruppe 1: Tagesbudget mindestens 20 $ (bzw. Gegenwert), Zielgruppe breit oder Lookalike",
        "Anzeigengruppe 2: Retargeting auf Besucher mit Warenkorb, nur wenn die Gruppe groß genug ist",
        "Anzeigengruppe 3 (optional): breites Targeting ohne Interessen",
        "Placement: Automatic Placements (TikTok empfiehlt)",
        "Pro Ad-Group: 2-3 Creative-Variations (Spark Ads aus organischen Posts ideal)",
        "Bidding-Strategie: 'Lowest Cost' (Start) → später 'Bid Cap' für Profit-Kontrolle",
        "Mindestbudgets laut TikTok-Hilfe: Tagesbudget auf Kampagnenebene über 50 $, auf Anzeigengruppenebene über 20 $ (bzw. der Gegenwert in deiner Kontowährung)"
      ],
      "description": "Kampagne mit Ziel Umsatz, Optimierung auf Purchase, ein bis drei Anzeigengruppen über dem Mindestbudget von 20 $ pro Tag und je zwei bis drei Videos.",
      "externalLinks": [
        {
          "label": "TikTok: Budget-Regeln",
          "url": "https://ads.tiktok.com/help/article/budget"
        },
        {
          "label": "TikTok: Lernphase",
          "url": "https://ads.tiktok.com/help/article/learning-phase"
        }
      ],
      "extendedNotes": [
        "TikTok schreibt in der Hilfe zur Lernphase, dass die Schwankungen nach etwa 25 Kampagnen-Ergebnissen oder 7 Tagen nachlassen. Bewerte deshalb nicht nach dem ersten Tag.",
        "Mit dem Mindestbudget von 20 $ pro Anzeigengruppe kosten drei Gruppen mindestens rund 60 $ am Tag. Wenn das zu viel ist, starte mit einer Gruppe."
      ]
    },
    "phase7-publish-review": {
      "checklist": [
        "Pre-Publish-Check: Pixel feuert? Targeting korrekt? Budget plausibel?",
        "Richtlinien-Check: keine Vorher-Nachher-Aussagen bei Gesundheit und Körper, keine unbelegten Heil- oder Gewinnversprechen, keine Aussagen, die dem Zuschauer persönliche Eigenschaften unterstellen. Die TikTok-Werberichtlinien vorher lesen",
        "Submit-Button + 'In Review'-Status",
        "Prüfdauer abwarten, meist wenige Stunden, im Einzelfall länger",
        "Bei 'Rejected': Klick auf Ad → Reason lesen + Fix",
        "Erste 48h NICHT optimieren (Learning-Phase)",
        "Day-3 erste Review: ROAS, CPM, CTR, CPC, View-Through-Rate",
        "Nach 7 Tagen entscheiden: Budget schrittweise erhöhen, wenn die Kosten pro Kauf unter deiner Grenze liegen, sonst Videos austauschen"
      ],
      "warning": "TikTok lehnt Anzeigen mit Vorher-Nachher-Darstellungen, übertriebenen Versprechen und nicht belegten Gesundheitsaussagen ab. Dazu gelten in Deutschland das UWG und bei Nahrungsergänzung und Kosmetik die Health-Claims- bzw. Kosmetik-Regeln. Die Du-Ansprache an sich ist kein Problem.",
      "description": "TikTok prüft jede Anzeige vor dem Start. Häufige Gründe für Ablehnungen: Vorher-Nachher, übertriebene Versprechen, fehlende Belege, Landingpage passt nicht zur Anzeige.",
      "externalLinks": [
        {
          "label": "TikTok Werberichtlinien",
          "url": "https://ads.tiktok.com/help/article/tiktok-advertising-policies"
        }
      ]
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
        "Ziel klären: Visitenkarte oder Landingpage, Onlineshop, Blog mit vielen Inhalten oder Web-App mit Login. Davon hängt das Werkzeug ab",
        "Domain registrieren und auf den Verlängerungspreis achten, nicht nur auf das erste Jahr (viele Registrare locken mit Aktionspreisen im ersten Jahr)",
        "HTTPS aktivieren. Bei Baukästen und modernen Hostern ist das Zertifikat inklusive",
        "Werkzeug wählen: Baukasten (Wix, Jimdo, Squarespace, Framer, Webflow), Shopsystem (Shopify, Shopware, WooCommerce), WordPress beim Webhoster oder selbst gebaut mit KI-Werkzeugen (Lovable, Bolt, v0, Claude Code, Grok Build) plus Hosting",
        "Bei selbst gebauten Seiten: Backend nur, wenn du Login oder Datenbank brauchst (z. B. Supabase). Für eine reine Infoseite reicht statisches Hosting",
        "Sprechende URLs von Anfang an (/leistungen/steuerberatung statt /page?id=123), spätere Änderungen kosten Weiterleitungen",
        "Hosting-Bedingungen lesen: Der Gratis-Tarif Hobby von Vercel ist laut Nutzungsbedingungen nur für persönliche oder nicht kommerzielle Nutzung erlaubt. Für eine Firmenseite brauchst du dort den Pro-Tarif oder einen anderen Hoster",
        "Konto bei Baukasten, Hoster und Registrar auf die Firma und eine Firmen-Mailadresse anlegen, Zugangsdaten im Passwortmanager"
      ],
      "externalLinks": [
        {
          "label": "GründerX-Anbieterseite: Wix",
          "url": "/anbieter/wix-studio"
        },
        {
          "label": "GründerX-Anbieterseite: Jimdo",
          "url": "/anbieter/jimdo-business"
        },
        {
          "label": "GründerX-Anbieterseite: Squarespace",
          "url": "/anbieter/squarespace-commerce"
        },
        {
          "label": "GründerX-Anbieterseite: Framer",
          "url": "/anbieter/framer"
        },
        {
          "label": "GründerX-Anbieterseite: Webflow",
          "url": "/anbieter/webflow-cms"
        },
        {
          "label": "GründerX-Anbieterseite: Shopify",
          "url": "/anbieter/shopify"
        },
        {
          "label": "GründerX-Anbieterseite: WooCommerce",
          "url": "/anbieter/woocommerce"
        },
        {
          "label": "GründerX-Anbieterseite: Lovable",
          "url": "/anbieter/lovable"
        },
        {
          "label": "GründerX-Anbieterseite: Bolt",
          "url": "/anbieter/bolt-new"
        },
        {
          "label": "GründerX-Anbieterseite: Grok Build (früher Cursor)",
          "url": "/anbieter/cursor"
        },
        {
          "label": "GründerX-Anbieterseite: Claude (inkl. Claude Code)",
          "url": "/anbieter/claude"
        },
        {
          "label": "GründerX-Anbieterseite: Vercel",
          "url": "/anbieter/vercel"
        },
        {
          "label": "GründerX-Anbieterseite: Netlify",
          "url": "/anbieter/netlify"
        },
        {
          "label": "GründerX-Anbieterseite: Cloudflare Pages",
          "url": "/anbieter/cloudflare-cloud"
        },
        {
          "label": "GründerX-Anbieterseite: ALL-INKL (Webhosting)",
          "url": "/anbieter/all-inkl"
        },
        {
          "label": "GründerX-Anbieterseite: Supabase",
          "url": "/anbieter/supabase"
        },
        {
          "label": "GründerX-Anbieterseite: INWX (Domains)",
          "url": "/anbieter/inwx"
        },
        {
          "label": "GründerX-Anbieterseite: IONOS",
          "url": "/anbieter/ionos"
        },
        {
          "label": "GründerX-Anbieterseite: STRATO",
          "url": "/anbieter/strato-domains"
        },
        {
          "label": "Vercel Nutzungsbedingungen (Hobby-Plan)",
          "url": "https://vercel.com/legal/terms"
        }
      ],
      "extendedNotes": [
        "Baukästen (Stand 12/2026 laut GründerX-Anbieterseiten): Jimdo gratis mit Jimdo-Domain, Shop ab Grow 20 € im Monat; Wix Business ab ca. 20 € im Monat; Squarespace Core 18 € im Monat bei Jahreszahlung; Framer Basic 10 $ im Monat je Website; Webflow Site-Plan Basic 15 $ im Monat (Jahreszahlung). Vorteil: Hosting, Zertifikat und Updates sind dabei. Nachteil: Umzug zu einem anderen Anbieter heißt meist neu bauen.",
        "Shopsysteme: Shopify Basic ab 27 € im Monat bei Jahreszahlung (36 € monatlich), WooCommerce als WordPress-Plugin gratis plus Hosting, Shopware Community Edition gratis zum Selbsthosten. Für reinen Warenverkauf ist Shopify meist am schnellsten live.",
        "KI-Werkzeuge zum Selbstbauen (Stand 12/2026): Lovable gratis mit 5 Build-Credits am Tag, Pro ab 25 $ im Monat; Bolt gratis mit 1 Mio. Token im Monat, Pro 25 $; Grok Build (früher Cursor) im Grok-Abo ab 8 $; Claude Pro 20 $ im Monat inkl. Claude Code. Hosting dazu: Netlify gratis bzw. Personal 9 $ im Monat, Cloudflare Pages gratis, Vercel Pro 20 $ im Monat je Entwickler-Platz (Hobby nur nicht kommerziell).",
        "Domains: INWX ab 5,02 € im Jahr für .de; bei IONOS und STRATO kostet .de im ersten Jahr wenige Cent im Monat, danach 1,30 € bzw. 1 € im Monat (Stand 12/2026 laut GründerX-Anbieterseiten). Rechne immer mit dem Verlängerungspreis.",
        "Selbst machen oder abgeben: Eine Visitenkarten-Seite mit Baukasten schaffst du an einem Wochenende. Wenn du eine Agentur oder einen Freelancer beauftragst, sollte im Angebot stehen: Domain und Hosting laufen auf dich, du bekommst alle Zugänge, Texte und Bilder gehören dir, Impressum, Datenschutz und Cookie-Banner sind enthalten, Barrierefreiheit (falls du Verbrauchern online etwas verkaufst) ist berücksichtigt, Pflege und Updates sind getrennt mit Monatspreis ausgewiesen, Anzahl der Korrekturschleifen ist festgelegt."
      ],
      "warning": "Wer mit KI-Werkzeugen selbst baut, verantwortet auch Sicherheit und Datenschutz: Bei Supabase ohne Row Level Security kann jeder mit dem öffentlichen Schlüssel alle Daten lesen, und eingebundene Schriften, Karten oder Videos von Google und anderen laden oft Daten von fremden Servern, die in die Datenschutzerklärung gehören."
    },
    "technische-basis": {
      "checklist": [
        "Mobile-first: Seite muss auf dem Handy einwandfrei laufen",
        "Ladezeit und Core Web Vitals prüfen (LCP unter 2,5 s, INP unter 200 ms, CLS unter 0,1): Bilder verkleinern und als WebP/AVIF ausliefern, Skripte reduzieren",
        "HTTPS überall, keine Mixed-Content-Warnungen",
        "Eine klare Seiten-Hierarchie + interne Verlinkung",
        "Aussagekräftige, kurze URLs",
        "404-Seite + saubere Weiterleitungen (301) bei URL-Änderungen",
        "Schriften lokal einbinden statt von Google Fonts nachzuladen, das spart Ladezeit und eine Datenübertragung an Google",
        "Grundlagen der Barrierefreiheit: Alt-Texte für Bilder, ausreichende Kontraste, Bedienung mit Tastatur, beschriftete Formularfelder"
      ],
      "externalLinks": [
        {
          "label": "PageSpeed Insights / Core Web Vitals",
          "url": "https://pagespeed.web.dev"
        },
        {
          "label": "Google: Core Web Vitals",
          "url": "https://developers.google.com/search/docs/appearance/core-web-vitals"
        }
      ]
    },
    "onpage-seo": {
      "checklist": [
        "Pro Seite ein Haupt-Keyword/Thema (nicht alles auf eine Seite)",
        "Title-Tag mit Haupt-Keyword vorne, ca. 50-60 Zeichen (Google kürzt längere Titel in der Anzeige)",
        "Meta-Description (ca. 150-160 Zeichen), verkauft den Klick (kein Ranking-Faktor, aber CTR)",
        "Genau EINE H1, sinnvolle H2/H3-Struktur",
        "Hochwertiger Content, der die Suchintention WIRKLICH beantwortet (Länge folgt dem Bedarf)",
        "Bild-Alt-Texte + sprechende Dateinamen",
        "Interne Verlinkung zu thematisch passenden Unterseiten",
        "Strukturierte Daten (Schema.org) für Organisation, Produkte, Artikel und Breadcrumbs. FAQ-Markup bringt bei Google seit 07.05.2026 keine Rich Results mehr"
      ],
      "extendedNotes": [
        "Keyword-Recherche vorab: an welchen Begriffen suchen deine Kunden? Title/H1/Content darum bauen, nicht um interne Produktnamen.",
        "Für KI-Antworten in Google (AI Overviews, AI Mode) brauchst du laut Googles AI optimization guide keine Sonderdateien wie llms.txt und kein spezielles Markup. Es gelten die normalen Grundlagen: indexierbare Seite, hilfreicher Inhalt, klare Struktur."
      ],
      "externalLinks": [
        {
          "label": "Google: Titellinks",
          "url": "https://developers.google.com/search/docs/appearance/title-link"
        },
        {
          "label": "Google: Unterstützte strukturierte Daten",
          "url": "https://developers.google.com/search/docs/appearance/structured-data/search-gallery"
        },
        {
          "label": "Google: Hilfreiche Inhalte erstellen",
          "url": "https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
        }
      ]
    },
    "search-console-sitemap": {
      "checklist": [
        "Google Search Console: Property anlegen (Domain-Property = ganze Domain, am stärksten)",
        "Inhaberschaft verifizieren (DNS-TXT-Eintrag, HTML-Datei oder Meta-Tag)",
        "Sitemap.xml erzeugen (CMS/Plugin oder generieren lassen), listet alle wichtigen URLs",
        "Sitemap in der Search Console einreichen (Bereich \"Sitemaps\")",
        "robots.txt anlegen: Crawling erlauben + Sitemap-URL darin referenzieren",
        "Bing Webmaster Tools einrichten (Import aus der Search Console möglich) und IndexNow aktivieren, falls dein System es unterstützt: Bing und andere Suchmaschinen erfahren dann sofort von neuen Seiten"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "Bing Webmaster Tools",
          "url": "https://www.bing.com/webmasters"
        },
        {
          "label": "IndexNow",
          "url": "https://www.indexnow.org"
        },
        {
          "label": "GründerX-Anbieterseite: Google Search Console",
          "url": "/anbieter/google-search-console"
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
        "Konkrete Preise, eigene Vergleiche und dokumentierte Beispiele immer mit Stand-Datum und Quelle auf der Seite veröffentlichen",
        "In der Search Console den Bericht 'Seitenindexierung' lesen: Gründe wie 'Gecrawlt, zurzeit nicht indexiert' oder 'Duplikat' zeigen, was du verbessern musst"
      ],
      "externalLinks": [
        {
          "label": "Google Search Console",
          "url": "https://search.google.com/search-console"
        },
        {
          "label": "Bing Webmaster Tools",
          "url": "https://www.bing.com/webmasters"
        },
        {
          "label": "OpenAI: Crawler (OAI-SearchBot)",
          "url": "https://developers.openai.com/api/docs/bots"
        },
        {
          "label": "Google: AI optimization guide",
          "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
        }
      ],
      "description": "Eingereicht heißt noch nicht indexiert oder von KI-Antwortmaschinen zitiert. Hier prüfst du Google Search Console, OAI-SearchBot und Bing Webmaster Tools.",
      "extendedNotes": [
        "Eine neue Seite braucht oft Tage bis Wochen, bis Google sie indexiert. Mit der URL-Prüfung in der Search Console kannst du die Indexierung beantragen, eine Garantie ist das nicht.",
        "Google zeigt in der Search Console auch, wie Leute über KI-Funktionen (AI Overviews, AI Mode) auf deine Seiten kommen. Für ChatGPT und Copilot helfen dir die Logs deines Hosters (Zugriffe von OAI-SearchBot, Bingbot) und Bing Webmaster Tools."
      ]
    },
    "lokal-analytics-tools": {
      "checklist": [
        "Bei einem Online-Shop: Produkte mit Preis und Verfügbarkeit im Google Merchant Center pflegen",
        "Bei einem lokalen Geschäft: Google Unternehmensprofil (Google Maps) vollständig anlegen und pflegen",
        "Web-Analyse: Plausible oder Matomo (datensparsam, je nach Einstellung ohne Cookies) oder Google Analytics 4 mit Cookie-Einwilligung",
        "Conversion- und Event-Tracking einrichten (Käufe, Anfragen, Quiz-Abschlüsse, Newsletter)",
        "Zahlungsanbieter: Mollie, Stripe oder die Lösung deines Shopsystems (z. B. Shopify Payments). Gebühren pro Zahlung vergleichen"
      ],
      "externalLinks": [
        {
          "label": "Google Merchant Center",
          "url": "https://merchants.google.com/"
        },
        {
          "label": "Google Unternehmensprofil",
          "url": "https://business.google.com/de/business-profile/"
        },
        {
          "label": "GründerX-Anbieterseite: Plausible",
          "url": "/anbieter/plausible-analytics"
        },
        {
          "label": "GründerX-Anbieterseite: Matomo",
          "url": "/anbieter/matomo"
        },
        {
          "label": "GründerX-Anbieterseite: Mollie",
          "url": "/anbieter/mollie"
        },
        {
          "label": "GründerX-Anbieterseite: Stripe",
          "url": "/anbieter/stripe"
        }
      ],
      "extendedNotes": [
        "Für Google und KI-Antworten (ChatGPT, Google-KI, Copilot) zählen belegbare Fakten: konkrete Brutto-Preise, echte Vergleiche und ein sichtbares Stand-Datum.",
        "Preise (Stand 12/2026 laut GründerX-Anbieterseiten): Plausible ab 9 $ im Monat bis 10.000 Seitenaufrufe; Matomo selbst gehostet gratis, Cloud ab 29 € im Monat; Mollie 1,80 % + 0,25 € je EWR-Privatkarte; Stripe 1,5 % + 0,25 € je EWR-Standardkarte.",
        "Das Google Unternehmensprofil ist kostenlos. Wichtig sind gleicher Name, gleiche Adresse und Telefonnummer wie im Impressum und auf anderen Verzeichnissen, echte Fotos und Antworten auf Bewertungen."
      ],
      "description": "Shop-Sichtbarkeit im Merchant Center, lokales Unternehmensprofil, Messung und Zahlungs-Setup."
    },
    "rechtliches-pflichtseiten": {
      "checklist": [
        "Impressum anlegen: Geschäftsmäßige, in der Regel entgeltliche digitale Dienste müssen die Angaben nach § 5 DDG 'leicht erkennbar und unmittelbar erreichbar' halten. Name bzw. Firma, ladungsfähige Anschrift, E-Mail und schnelle Kontaktmöglichkeit, bei Gesellschaften Rechtsform, Vertretungsberechtigte, Register und Registernummer, USt-IdNr. falls vorhanden",
        "Impressum von jeder Seite mit einem Klick erreichbar (Link im Footer, Bezeichnung 'Impressum')",
        "Datenschutzerklärung nach Art. 13 DSGVO: alle eingesetzten Dienste namentlich (Hoster, Analyse, Schriften, Karten, Videos, Formulare, Newsletter, Zahlungsanbieter)",
        "Auftragsverarbeitungsverträge (AVV, Art. 28 DSGVO) mit Hoster, Mail-Tool und Analyse-Anbieter abschließen bzw. akzeptieren und ablegen",
        "Cookie-Banner nur, wenn du Cookies oder ähnliche Techniken einsetzt, die nicht unbedingt erforderlich sind (§ 25 TDDDG), z. B. Google Analytics, Pixel, eingebettete Videos. 'Ablehnen' genauso leicht wie 'Akzeptieren'",
        "Ohne Tracking und ohne externe Einbindungen brauchst du kein Banner. Das ist die einfachste Lösung für viele erste Webseiten",
        "Barrierefreiheit prüfen: Verkaufst du Verbrauchern online Waren oder Dienstleistungen (Shop, Buchung, Abo), gilt seit 28.06.2025 das Barrierefreiheitsstärkungsgesetz (BFSG). Kleinstunternehmen, die Dienstleistungen anbieten (unter 10 Beschäftigte und höchstens 2 Mio. € Jahresumsatz oder Bilanzsumme), sind ausgenommen (§ 3 Abs. 3 BFSG)",
        "Bei einem Shop zusätzlich: AGB, Widerrufsbelehrung mit Muster-Widerrufsformular, Versand- und Zahlungsinfos, Preise inklusive Umsatzsteuer, Grundpreise wo nötig",
        "Texte aus einem Generator nehmen oder vom Anwalt bzw. Händlerbund prüfen lassen und bei jeder Änderung an der Seite (neues Tool, neues Formular) nachziehen"
      ],
      "fields": [
        {
          "name": "impressum_url",
          "label": "URL deines Impressums"
        },
        {
          "name": "datenschutz_dienste",
          "label": "Liste aller eingebundenen Dienste (für die Datenschutzerklärung)",
          "type": "textarea"
        },
        {
          "name": "bfsg_status",
          "label": "BFSG: betroffen / Kleinstunternehmen-Ausnahme / kein Verbrauchergeschäft"
        }
      ],
      "externalLinks": [
        {
          "label": "§ 5 DDG (Impressum)",
          "url": "https://www.gesetze-im-internet.de/ddg/__5.html"
        },
        {
          "label": "§ 25 TDDDG (Cookies)",
          "url": "https://www.gesetze-im-internet.de/ttdsg/__25.html"
        },
        {
          "label": "BFSG (Barrierefreiheitsstärkungsgesetz)",
          "url": "https://www.gesetze-im-internet.de/bfsg/"
        },
        {
          "label": "Bundesfachstelle Barrierefreiheit",
          "url": "https://www.bundesfachstelle-barrierefreiheit.de/DE/Home/home_node.html"
        },
        {
          "label": "GründerX-Anbieterseite: eRecht24 (Generatoren)",
          "url": "/anbieter/erecht24"
        },
        {
          "label": "GründerX-Anbieterseite: IT-Recht Kanzlei",
          "url": "/anbieter/it-recht-kanzlei"
        },
        {
          "label": "GründerX-Anbieterseite: Händlerbund",
          "url": "/anbieter/haendlerbund"
        },
        {
          "label": "GründerX-Anbieterseite: Usercentrics",
          "url": "/anbieter/usercentrics"
        },
        {
          "label": "GründerX-Anbieterseite: Cookiebot",
          "url": "/anbieter/cookiebot"
        },
        {
          "label": "GründerX-Anbieterseite: CCM19",
          "url": "/anbieter/ccm19"
        },
        {
          "label": "GründerX-Anbieterseite: Real Cookie Banner (WordPress)",
          "url": "/anbieter/real-cookie-banner"
        }
      ],
      "warning": "Fehlendes oder unvollständiges Impressum, eine Datenschutzerklärung, die nicht zu den eingesetzten Diensten passt, und Tracking ohne Einwilligung sind typische Abmahngründe. Prüf die Pflichtseiten, bevor du die Seite bewirbst.",
      "extendedNotes": [
        "Generatoren und Rechtstexte-Dienste (Stand 12/2026 laut GründerX-Anbieterseiten): eRecht24 Impressum- und Datenschutz-Generator gratis, Premium ab 15 € im Monat (Aktion, regulär 30 €); IT-Recht Kanzlei ab 7,02 € im Monat brutto mit Update-Service. Bei Shops lohnt ein Paket mit Abmahnschutz bzw. Update-Service, weil sich Pflichtangaben ändern.",
        "Cookie-Banner (Stand 12/2026): Usercentrics gratis bis 1.000 Sitzungen, Cookiebot gratis für 1 Domain bis 50 Unterseiten, CCM19 gratis mit Basisfunktionen, Real Cookie Banner für WordPress ab 59 € im Jahr.",
        "Wer unter das BFSG fällt, muss die Seite barrierefrei gestalten und Informationen zur Barrierefreiheit der Dienstleistung bereitstellen. Die Bundesfachstelle Barrierefreiheit erklärt die Anforderungen und die Kleinstunternehmen-Ausnahme. Auch ohne Pflicht helfen Kontraste, Alt-Texte und Tastaturbedienung allen Besuchern.",
        "Eingebundene Google Fonts, YouTube-Videos oder Google Maps übertragen beim Laden die IP-Adresse der Besucher an Google. Schriften lokal hosten und Videos sowie Karten erst nach Klick laden ist der einfache Weg."
      ],
      "description": "Bevor du die Seite bewirbst: Impressum nach § 5 DDG, Datenschutzerklärung, Cookie-Banner nur bei echtem Bedarf (§ 25 TDDDG) und Prüfung, ob das Barrierefreiheitsstärkungsgesetz für dich gilt."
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
        {
          "name": "app_idea",
          "label": "App-Idee in einem Satz (Wer + Problem + Lösung)",
          "type": "textarea"
        },
        {
          "name": "top_competitors",
          "label": "Top-3-Konkurrenten + deren größte Schwäche",
          "type": "textarea"
        },
        {
          "name": "usp",
          "label": "Warum lädt jemand DEINE App statt der Konkurrenz?",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "App Store (Web-Suche zum Recherchieren)",
          "url": "https://apps.apple.com/de/charts/iphone"
        },
        {
          "label": "Google Play Charts",
          "url": "https://play.google.com/store/apps"
        },
        {
          "label": "Google Trends",
          "url": "https://trends.google.de/trends/"
        },
        {
          "label": "AppFigures (Konkurrenz-Downloads schätzen, Free-Tier)",
          "url": "https://appfigures.com/"
        },
        {
          "label": "Sensor Tower (Markt-Daten)",
          "url": "https://sensortower.com/"
        }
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
        {
          "name": "stack_choice",
          "label": "Gewählter Stack + Begründung"
        },
        {
          "name": "build_setup",
          "label": "iOS-Build-Weg (eigener Mac / Cloud-Build-Service)"
        }
      ],
      "externalLinks": [
        {
          "label": "Flutter (Google)",
          "url": "https://flutter.dev/"
        },
        {
          "label": "Expo (React Native)",
          "url": "https://expo.dev/"
        },
        {
          "label": "Capacitor (Web-App → native App)",
          "url": "https://capacitorjs.com/"
        },
        {
          "label": "FlutterFlow (No-Code mit Code-Export)",
          "url": "https://www.flutterflow.io/"
        },
        {
          "label": "Codemagic (Cloud-Builds ohne Mac)",
          "url": "https://codemagic.io/"
        },
        {
          "label": "GründerX-Anbieterseite: Lovable",
          "url": "/anbieter/lovable"
        },
        {
          "label": "GründerX-Anbieterseite: Bolt",
          "url": "/anbieter/bolt-new"
        },
        {
          "label": "GründerX-Anbieterseite: Replit",
          "url": "/anbieter/replit"
        }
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
        {
          "name": "core_flow",
          "label": "Kern-Flow in Screens (z.B. Start → Eingabe → Ergebnis)",
          "type": "textarea"
        },
        {
          "name": "v2_parkplatz",
          "label": "Gestrichene Features (Parkplatz für v2)",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "Figma (kostenloses Design-Tool)",
          "url": "https://www.figma.com/"
        },
        {
          "label": "Mobbin, 100.000+ echte App-Screens als Referenz",
          "url": "https://mobbin.com/"
        },
        {
          "label": "Apple Human Interface Guidelines",
          "url": "https://developer.apple.com/design/human-interface-guidelines/"
        },
        {
          "label": "Material Design 3 (Google)",
          "url": "https://m3.material.io/"
        },
        {
          "label": "SF Symbols (Apples Icon-Bibliothek)",
          "url": "https://developer.apple.com/sf-symbols/"
        }
      ],
      "warning": "Apps werden in den ersten 10 Sekunden gelöscht oder behalten. Wenn dein MVP 8 Features hat, die alle mittelmäßig sind, verlierst du gegen die App mit 1 Feature, das perfekt ist. Durchschnittliche Day-30-Retention liegt bei unter 5 %, dagegen designst du an.",
      "extendedNotes": [
        "Design-Abkürzung ohne Designer: Such auf Mobbin die 3 besten Apps deiner Kategorie, screenshotte deren Kern-Screens und baue deine Version davon. Layout-Konventionen zu kopieren ist legal und schlau, Nutzer haben diese Muster bereits gelernt.",
        "Onboarding-Formel die konvertiert: (1) Ein Screen Nutzenversprechen, (2) optional 2-3 Personalisierungs-Fragen, (3) sofort in die Kern-Funktion. Registrierung erst NACH dem ersten Aha-Moment verlangen, Pflicht-Registrierung vor dem ersten Mehrwert ist Retention-Killer Nr. 1.",
        "Wenn du einen Design-Freelancer buchst (300-1.500 €): verlange Figma-Datei mit allen Screens in iOS- UND Android-Auflösung, App-Icon in 1024×1024 sowie die Store-Screenshots gleich mit, das spart dir später den zweiten Auftrag."
      ]
    },
    "entwicklung": {
      "description": "Jetzt wird gebaut, und 2026 hast du drei realistische Wege. Weg 1: Selbst mit KI-Tools (Claude Code, Grok Build, früher Cursor, Lovable). Auch ohne Programmier-Hintergrund kommst du damit zu einem funktionierenden MVP; rechne mit 4-8 Wochen Lernkurve + Bauzeit. Weg 2: Freelancer (3.000-10.000 € für ein MVP via Upwork/Fiverr Pro/Malt), du briefst mit deinen Figma-Designs, zahlst nach Meilensteinen. Weg 3: Agentur (ab 15.000 €, eher 30.000 €+ in DE), nur sinnvoll, wenn Budget da ist und die App dein Kern-Business wird. Für 90 % der Gründer ist Weg 1 oder 2 richtig. Egal welcher Weg: DU besitzt den Code (GitHub-Repo auf deinen Account), sonst bist du erpressbar.",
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
        {
          "name": "dev_weg",
          "label": "Gewählter Weg (KI-selbst / Freelancer / Agentur) + Budget"
        },
        {
          "name": "meilensteine",
          "label": "Deine 4 Meilensteine mit Ziel-Daten",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "Claude Code (KI-Entwicklung im Terminal)",
          "url": "https://claude.com/product/claude-code"
        },
        {
          "label": "Grok Build (früher Cursor), Preise",
          "url": "https://grok.com/pricing"
        },
        {
          "label": "Upwork (Freelancer-Suche)",
          "url": "https://www.upwork.com/"
        },
        {
          "label": "Malt (Freelancer in DACH)",
          "url": "https://www.malt.de/"
        },
        {
          "label": "GitHub (Code-Repository)",
          "url": "https://github.com/"
        },
        {
          "label": "GründerX-Anbieterseite: Claude",
          "url": "/anbieter/claude"
        },
        {
          "label": "GründerX-Anbieterseite: Grok Build (früher Cursor)",
          "url": "/anbieter/cursor"
        },
        {
          "label": "GründerX-Anbieterseite: Devin Desktop (früher Windsurf)",
          "url": "/anbieter/windsurf-codeium"
        },
        {
          "label": "GründerX-Anbieterseite: Lovable",
          "url": "/anbieter/lovable"
        }
      ],
      "warning": "Agentur-Falle für Erstgründer: \"App ab 5.000 €\"-Angebote enden regelmäßig bei 25.000 €+ durch Change Requests, oder du bekommst ein White-Label-Template, das Apple unter Guideline 4.3 ablehnt. Und: Wer dir eine App verspricht, ohne deine Figma-Designs oder ein Lastenheft zu verlangen, plant, dich mit Nachträgen zu melken.",
      "extendedNotes": [
        "Realistischer KI-Solo-Zeitplan für ein MVP (z.B. Tracking-/Content-/Listen-App): Woche 1-2 Kern-Flow als Web-App oder Expo-Projekt, Woche 3-4 Backend + Accounts, Woche 5-6 Politur (Empty States, Dark Mode, Icons), Woche 7-8 Beta + Store-Vorbereitung. Vollzeit halbiert das, nebenberuflich verdoppelt es.",
        "Freelancer-Briefing das funktioniert: Figma-Designs + User-Stories (\"Als Nutzer will ich X, damit Y\") + explizite NICHT-Ziele (\"kein Chat, keine Web-Version\"). Fixpreis pro Meilenstein statt Stundensatz, sonst zahlst du die Lernkurve des Freelancers.",
        "Code-Qualität als Nicht-Techniker prüfen: Lass dir wöchentlich einen Build aufs eigene Handy geben (TestFlight/APK). Wenn ein Freelancer das \"noch nicht kann\", ist das ein rotes Tuch, laufende installierbare Builds sind Standard.",
        "Für Hardware-nahe Features (Bluetooth, HealthKit, Kamera-ML) vorher in den Framework-Docs prüfen, ob es ein gepflegtes Plugin gibt, 1 fehlendes natives Plugin kann den Stack-Entscheid kippen.",
        "KI-Werkzeuge (Stand 12/2026 laut GründerX-Anbieterseiten): Claude Pro 20 $ im Monat inkl. Claude Code; Grok Build (früher Cursor) im Grok-Abo, Plus 8 $ im Monat; Devin Desktop (früher Windsurf) Pro 20 $ im Monat; Lovable Pro ab 25 $ im Monat. Cursor heißt inzwischen Grok Build, cursor.com/pricing leitet auf grok.com/pricing weiter.",
        "Gutes Freelancer- oder Agentur-Angebot erkennst du an: Festpreis pro Meilenstein, Code im Repository auf deinem Konto, Übertragung aller Nutzungsrechte nach Zahlung, installierbare Test-Builds jede Woche, Store-Einreichung im Umfang, Gewährleistung für Fehler nach dem Launch (Zeitraum genannt) und ein getrenntes Angebot für Wartung."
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
        "Backups des Backends aktivieren: Supabase Pro enthält tägliche Backups, Point-in-Time-Recovery kostet als Zusatz ab 100 $ im Monat (7 Tage Aufbewahrung)"
      ],
      "fields": [
        {
          "name": "backend_choice",
          "label": "Backend + Region (z.B. Supabase Frankfurt)"
        },
        {
          "name": "datenliste",
          "label": "Liste aller erhobenen Daten + Zweck (wird deine Datenschutzerklärung)",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "Supabase (Backend, EU-Region)",
          "url": "https://supabase.com/"
        },
        {
          "label": "Supabase Preise",
          "url": "https://supabase.com/pricing"
        },
        {
          "label": "Firebase (Google Backend)",
          "url": "https://firebase.google.com/"
        },
        {
          "label": "Supabase DPA (AV-Vertrag)",
          "url": "https://supabase.com/legal/dpa"
        },
        {
          "label": "Google Cloud / Firebase Data Processing Terms",
          "url": "https://cloud.google.com/terms/data-processing-addendum"
        },
        {
          "label": "OneSignal (Push für beide Plattformen)",
          "url": "https://onesignal.com/"
        },
        {
          "label": "GründerX-Anbieterseite: Supabase",
          "url": "/anbieter/supabase"
        }
      ],
      "warning": "Row Level Security (RLS) ist bei Supabase KEIN Optional: Ohne RLS-Policies kann jeder Nutzer mit dem öffentlichen API-Key die Daten ALLER Nutzer lesen. Das ist der häufigste Sicherheits-GAU bei KI-gebauten Apps. Vor dem Launch: jede Tabelle → RLS aktiv → Policy \"Nutzer sieht nur eigene Zeilen\".",
      "extendedNotes": [
        "Faustregel Datenstandort: EU-Region kostet nichts extra und erspart dir die komplette Drittland-Transfer-Diskussion (Schrems-II-Thema) für deine Kern-Daten. Bei US-Diensten (Firebase, OneSignal) auf EU-US Data Privacy Framework-Zertifizierung des Anbieters achten und in der Datenschutzerklärung erwähnen.",
        "Kosten (supabase.com/pricing, gelesen 07.12.2026): Supabase Free mit 500 MB Datenbank, 50.000 monatlich aktiven Nutzern und 2 aktiven Projekten. Achtung: Gratis-Projekte werden nach 1 Woche ohne Aktivität pausiert, für eine Live-App im Store ist das ein Risiko. Pro kostet ab 25 $ im Monat. Firebase Spark ist ebenfalls gratis mit Kontingenten.",
        "Wenn deine App KEINE Accounts braucht (Rechner, Offline-Tool): Lass das Backend komplett weg. Lokale Speicherung + keine Datenerhebung = kürzeste Datenschutzerklärung, keine AV-Verträge, schnellster Review."
      ]
    },
    "apple-developer": {
      "description": "Ohne Apple Developer Program kein App Store: 99 $/Jahr (zzgl. USt-Behandlung, jährlich wiederkehrend). Apple nennt 99 USD pro Mitgliedsjahr, Preise können je Region abweichen und werden bei der Anmeldung in Landeswährung angezeigt. Du hast zwei Konto-Typen: Individual (läuft auf deinen Namen, im Store steht dein Klarname als Anbieter) oder Organization (läuft auf deine Firma, braucht eine D-U-N-S-Nummer und eine rechtsfähige Firma, z. B. GmbH oder UG). Einzelunternehmer melden sich laut Apple als Individual an ('individual or sole proprietor/single person business'), Handelsnamen und Zweigstellen akzeptiert Apple für Organization-Konten nicht. Die D-U-N-S-Nummer ist kostenlos, dauert aber bis zu 1-2 Wochen, früh beantragen! Die Anmeldung läuft über die Apple Developer App / developer.apple.com mit deiner Apple-ID + Zwei-Faktor. Apple verifiziert bei Organizations telefonisch, es muss jemand erreichbar sein, der zeichnungsberechtigt ist. Seit dem Digital Services Act (DSA) musst du als kommerzieller Anbieter in der EU zusätzlich deinen \"Trader Status\" hinterlegen: Adresse, Telefonnummer und E-Mail, die ÖFFENTLICH im App Store angezeigt werden, ohne Trader-Status fliegt deine App in der EU aus dem Store.",
      "checklist": [
        "Konto-Typ entscheiden: Individual (schnell, Klarname sichtbar, auch für Einzelunternehmer) vs. Organization (Firmenname, braucht D-U-N-S und eine rechtsfähige Gesellschaft wie GmbH oder UG)",
        "Bei Organization: D-U-N-S-Nummer kostenlos bei Dun & Bradstreet beantragen (Vorlauf 1-2 Wochen)",
        "Apple-ID mit Zwei-Faktor-Authentifizierung anlegen/nutzen (Pflicht)",
        "Enrollment über developer.apple.com oder die Apple Developer App durchführen, 99 $/Jahr zahlen",
        "DSA-Trader-Status in App Store Connect hinterlegen (Adresse + Telefon + E-Mail, wird öffentlich angezeigt)",
        "Bank- und Steuerdaten in App Store Connect → \"Agreements, Tax, and Banking\" ausfüllen (IBAN, W-8BEN/W-8BEN-E für US-Quellensteuer)",
        "Paid Applications Agreement akzeptieren, wenn du irgendwann Geld verlangen willst (auch für spätere IAPs jetzt schon erledigen)",
        "Team-Zugriffe: Entwickler/Freelancer als Teammitglied mit Rolle \"Developer\" einladen, NIEMALS dein Apple-ID-Passwort teilen"
      ],
      "fields": [
        {
          "name": "account_typ",
          "label": "Konto-Typ (Individual / Organization)"
        },
        {
          "name": "duns",
          "label": "D-U-N-S-Nummer (falls Organization)"
        }
      ],
      "externalLinks": [
        {
          "label": "Apple Developer Program, Enrollment",
          "url": "https://developer.apple.com/programs/enroll/"
        },
        {
          "label": "D-U-N-S-Nummer prüfen/beantragen (Apple-Tool)",
          "url": "https://developer.apple.com/enroll/duns-lookup/"
        },
        {
          "label": "App Store Connect",
          "url": "https://appstoreconnect.apple.com/"
        },
        {
          "label": "Apple: EU-Trader-Anforderungen (DSA)",
          "url": "https://developer.apple.com/help/app-store-connect/manage-compliance-information/manage-european-union-digital-services-act-trader-requirements/"
        },
        {
          "label": "Apple: Anforderungen und Fristen für Einreichungen",
          "url": "https://developer.apple.com/news/upcoming-requirements/"
        }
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
        "Zwei-Faktor-Authentifizierung auf dem Google-Konto erzwingen",
        "Ziel-API-Level einplanen: Seit 31.08.2026 müssen neue Apps und Updates bei Google Play Android 16 (API-Level 36) oder höher ansprechen"
      ],
      "fields": [
        {
          "name": "play_account_typ",
          "label": "Konto-Typ (Personal / Organization)"
        },
        {
          "name": "tester_plan",
          "label": "Bei Personal: Woher kommen deine 12+ Tester?",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "Google Play Console, Registrierung",
          "url": "https://play.google.com/console/signup"
        },
        {
          "label": "Google: Anforderungen für neue Personal Accounts (Testing)",
          "url": "https://support.google.com/googleplay/android-developer/answer/14151465"
        },
        {
          "label": "Play Console Hilfe: Kontotypen",
          "url": "https://support.google.com/googleplay/android-developer/answer/13628312"
        },
        {
          "label": "Google Play: Anforderungen an das Ziel-API-Level",
          "url": "https://support.google.com/googleplay/android-developer/answer/11926878"
        }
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
      "description": "Vier Modelle: (1) Abo, wiederkehrender Umsatz, funktioniert für Tools, Inhalte, Fitness; (2) Einmal-Kauf bzw. Lifetime-Kauf; (3) Freemium mit In-App-Käufen; (4) Werbung (AdMob), braucht sehr viele Nutzer. Die Gebühren der Stores haben sich 2026 in der EU geändert. Apple (Stand: EU-Bedingungen ab 01.10.2026): 26 % auf Käufe über Apples In-App-Kauf, 15 % für Teilnehmer am Small Business Program (bis 1 Mio. USD Erlös im Vorjahr, Teilnahme musst du beantragen) und für Abos ab dem zweiten Jahr. Google Play (für Nutzer im EWR seit 30.06.2026): auf die erste 1 Mio. USD Jahresumsatz 10 % plus 5 % Abrechnungsgebühr bei Zahlung über Google Play Billing, darüber für Abos 10 % + 5 %, für sonstige Käufe 20 % + 5 % (neue Installationen). Außerhalb dieser Märkte gilt die 15-%-Stufe nur nach Anmeldung in der Play Console. Digitale Inhalte müssen grundsätzlich über die Store-Zahlsysteme laufen (Apple Guideline 3.1.1), physische Waren und Dienstleistungen außerhalb der App dürfen andere Zahlungsanbieter nutzen. RevenueCat als Schicht über beiden Stores ist bis 2.500 USD monatlichem Umsatz gratis, darüber 1 %.",
      "checklist": [
        "Modell festlegen: Abo / Einmal-Kauf / Freemium-IAP / Ads (oder Hybrid: Abo + Lifetime-Option)",
        "Preispunkte der Top-5-Konkurrenten notieren und dich bewusst positionieren (nicht automatisch billiger!)",
        "Apple Small Business Program beantragen (15 % statt Standardsatz, in der EU ab 01.10.2026 26 %), Voraussetzung: Account Holder, aktuelle Paid Apps Agreement akzeptiert, verbundene Entwicklerkonten angegeben",
        "Bei Google: Für Nutzer im EWR gelten seit 30.06.2026 auf die erste 1 Mio. USD 10 % + 5 % Abrechnungsgebühr. Für andere Märkte die 15-%-Stufe in der Play Console beantragen (Kontogruppe anlegen, Bedingungen akzeptieren), sie gilt erst ab der Anmeldung",
        "RevenueCat (o.ä.) einbinden statt StoreKit/Play Billing direkt, Produkte in beiden Stores + RevenueCat anlegen",
        "Paywall designen: Jahres-Abo prominent (mit \"nur X €/Monat\"-Umrechnung), 3-7 Tage Trial testen",
        "Preise pro Markt prüfen: Stores rechnen automatisch um, aber runde Preispunkte (9,99 €) manuell setzen",
        "Wiederherstellen-Button (\"Käufe wiederherstellen\") einbauen, Apple-Pflicht, häufiger Review-Ablehnungsgrund",
        "Kalkulation: Netto-Erlös = Preis ÷ 1,19 (USt) × 0,85 (Store-Cut), bei 9,99 € Abo bleiben dir ~7,14 €"
      ],
      "fields": [
        {
          "name": "modell",
          "label": "Monetarisierungs-Modell + Preispunkte"
        },
        {
          "name": "kalkulation",
          "label": "Netto-Erlös pro Nutzer nach Store-Cut + USt",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "RevenueCat Preise",
          "url": "https://www.revenuecat.com/pricing/"
        },
        {
          "label": "Apple Small Business Program",
          "url": "https://developer.apple.com/app-store/small-business-program/"
        },
        {
          "label": "Apple: Apps in der EU (Gebühren)",
          "url": "https://developer.apple.com/support/dma-and-apps-in-the-eu/"
        },
        {
          "label": "Google Play: Servicegebühren",
          "url": "https://support.google.com/googleplay/android-developer/answer/112622"
        },
        {
          "label": "Google Play: Anmeldung zur 15-%-Stufe",
          "url": "https://support.google.com/googleplay/android-developer/answer/10632485"
        },
        {
          "label": "RevenueCat State of Subscription Apps (Benchmarks)",
          "url": "https://www.revenuecat.com/state-of-subscription-apps"
        },
        {
          "label": "AdMob (falls Werbung)",
          "url": "https://admob.google.com/"
        }
      ],
      "warning": "Guideline 3.1.1 ist Apples meist-durchgesetzte Regel: Digitale Güter/Features am Store-Payment vorbei zu verkaufen (Stripe-Link in der App, \"kauf auf unserer Website\"-Hinweis) führt zuverlässig zur Ablehnung. Die EU-DMA-Öffnung (alternative Zahlwege/Link-outs) existiert, ist aber mit eigenen Gebühren-Modellen und Auflagen verbunden, für dein MVP: Standard-IAP nutzen, DMA-Optimierung ist ein Later-Problem.",
      "extendedNotes": [
        "Benchmarks: RevenueCat veröffentlicht jährlich den Report 'State of Subscription Apps' mit Umwandlungsraten je Kategorie. Nimm die Werte deiner Kategorie aus dem aktuellen Report für deinen Business-Case, nicht Wunschwerte.",
        "Jahres-Abo schlägt Monats-Abo fast immer im LTV: Positioniere Jahr als Default (\"59,99 €/Jahr = 5 €/Monat\") und Monat als teure Alternative (9,99 €). Lifetime-IAP (z.B. 99,99 €) als drittes Angebot fängt Abo-Verweigerer ein.",
        "Kleinunternehmer-Hinweis: Die Store-Provision ist unabhängig von deiner USt-Stellung. Apple/Google treten dir gegenüber als Kommissionär auf und führen die USt auf den Endkundenpreis in den meisten Ländern selbst ab, Details und die korrekte Verbuchung kommen in Schritt 17.",
        "Preis-Anker: Es gibt in den Stores kaum Preis-Elastizität nach unten, eine 2,99 €-App verkauft sich selten öfter als eine 4,99 €-App. Teste höhere Preise zuerst, senken kannst du immer.",
        "Apples EU-Seite nennt für Käufe über alternative Zahlungsabwicklung in der App 20 % bzw. 10 % für Programmteilnehmer und für Links zu Angeboten außerhalb der App eine Provision von 15 % bzw. 10 % auf Käufe innerhalb von 7 Tagen nach dem Klick. Für den Start ist Apples In-App-Kauf meist der einfachste Weg."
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
        "URLs sammeln für die Store-Listings: Datenschutz-URL, Support-URL, Marketing-URL (kann dieselbe Landing sein)",
        "Barrierefreiheit prüfen: Verkaufst du in der App Verbrauchern etwas (Shop, Buchung, Abo als Vertragsabschluss), kann seit 28.06.2025 das BFSG gelten, auch für Apps auf Mobilgeräten (§ 2 Nr. 26 BFSG). Kleinstunternehmen mit Dienstleistungen (unter 10 Beschäftigte, höchstens 2 Mio. € Umsatz oder Bilanzsumme) sind ausgenommen"
      ],
      "fields": [
        {
          "name": "privacy_url",
          "label": "Datenschutzerklärungs-URL"
        },
        {
          "name": "support_url",
          "label": "Support-URL / Support-E-Mail"
        }
      ],
      "externalLinks": [
        {
          "label": "Datenschutz-Generator.de (RA Schwenke)",
          "url": "https://datenschutz-generator.de/"
        },
        {
          "label": "eRecht24 (Impressum + Datenschutz)",
          "url": "https://www.e-recht24.de/"
        },
        {
          "label": "iubenda (App-Datenschutz mehrsprachig)",
          "url": "https://www.iubenda.com/de/"
        },
        {
          "label": "Apple Standard-EULA",
          "url": "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
        },
        {
          "label": "Google UMP / Consent (AdMob)",
          "url": "https://support.google.com/admob/answer/10113207"
        },
        {
          "label": "BFSG (Barrierefreiheitsstärkungsgesetz)",
          "url": "https://www.gesetze-im-internet.de/bfsg/"
        },
        {
          "label": "§ 5 DDG (Impressum)",
          "url": "https://www.gesetze-im-internet.de/ddg/__5.html"
        },
        {
          "label": "GründerX-Anbieterseite: eRecht24",
          "url": "/anbieter/erecht24"
        },
        {
          "label": "GründerX-Anbieterseite: IT-Recht Kanzlei",
          "url": "/anbieter/it-recht-kanzlei"
        }
      ],
      "warning": "Die Datenschutzerklärung muss zur Realität passen: Apple und Google GLEICHEN deine Privacy-Labels/Data-Safety-Angaben (Schritte 10+11) mit dem tatsächlichen Netzwerkverkehr der App ab, Apps werden nachträglich gescannt. \"Wir sammeln nichts\" angeben, während Firebase Analytics mitläuft, ist der schnellste Weg zu Takedown + Strike auf dem Konto.",
      "extendedNotes": [
        "Deutsche Abmahn-Realität: Fehlendes Impressum in einer kommerziellen App ist abmahnfähig, genau wie eine Website. Der Einstellungs-Screen mit Impressum + Datenschutz + Lizenzen-Link ist Standard und in 30 Minuten eingebaut.",
        "Mehrsprachigkeit: Bietest du die App auf Deutsch UND Englisch an, sollten auch die Rechtstexte in beiden Sprachen vorliegen (iubenda kann das automatisch). Minimum: Deutsch für den DE-Store-Eintrag.",
        "ATT nur wenn nötig: Das Apple-Tracking-Popup (\"App möchte deine Aktivität tracken\") führt dazu, dass viele Nutzer ablehnen, und ist NUR Pflicht, wenn du wirklich über Apps/Websites Dritter trackst (Meta-Ads-SDK, AdMob personalisiert). First-Party-Analytics wie TelemetryDeck oder anonymisiertes Firebase brauchen kein ATT, Setup aus Schritt 16 entsprechend wählen."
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
        "Altersfreigabe-Fragebogen im neuen System beantworten (Apple hat die Altersstufen erneuert, die neuen Fragen mussten bis 31.01.2026 beantwortet sein, sonst hängen Updates) + Kategorie (Haupt + Sekundär) setzen",
        "Preis/IAPs anlegen und mit Screenshots der Paywall einreichen (Apple will IAPs im Review sehen können)",
        "Support-URL + Datenschutz-URL + Copyright eintragen"
      ],
      "fields": [
        {
          "name": "bundle_id",
          "label": "Bundle-ID (com.firma.app)"
        },
        {
          "name": "app_name_store",
          "label": "App-Name + Untertitel (je 30 Zeichen)"
        },
        {
          "name": "keywords",
          "label": "Keyword-Feld (100 Zeichen)",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "App Store Connect",
          "url": "https://appstoreconnect.apple.com/"
        },
        {
          "label": "Apple: Screenshot-Spezifikationen",
          "url": "https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications"
        },
        {
          "label": "Apple: App-Privacy-Details (Labels)",
          "url": "https://developer.apple.com/app-store/app-privacy-details/"
        },
        {
          "label": "Figma Screenshot-Templates (Community, kostenlos)",
          "url": "https://www.figma.com/community/search?resource_type=files&sort_by=relevancy&query=app%20store%20screenshots"
        },
        {
          "label": "Apple: Altersfreigabe festlegen",
          "url": "https://developer.apple.com/help/app-store-connect/manage-app-information/set-an-app-age-rating"
        }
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
        {
          "name": "play_titel",
          "label": "Titel (30 Z.) + Kurzbeschreibung (80 Z.)"
        },
        {
          "name": "data_safety_status",
          "label": "Data-Safety-Angaben konsistent mit Datenschutzerklärung? (ja/nein + offene Punkte)"
        }
      ],
      "externalLinks": [
        {
          "label": "Google Play Console",
          "url": "https://play.google.com/console"
        },
        {
          "label": "Play: Data-Safety-Sektion (Hilfe)",
          "url": "https://support.google.com/googleplay/android-developer/answer/10787469"
        },
        {
          "label": "Play: Grafik-Assets-Spezifikationen",
          "url": "https://support.google.com/googleplay/android-developer/answer/9866151"
        },
        {
          "label": "IARC Content-Rating",
          "url": "https://www.globalratings.com/"
        }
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
        {
          "name": "tester_count",
          "label": "Anzahl aktive Tester iOS / Android"
        },
        {
          "name": "top_findings",
          "label": "Top-3-Findings aus dem Beta-Test",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "TestFlight (Apple Beta-Testing)",
          "url": "https://developer.apple.com/testflight/"
        },
        {
          "label": "Play Console: Test-Tracks einrichten",
          "url": "https://support.google.com/googleplay/android-developer/answer/9845334"
        },
        {
          "label": "Tally (kostenlose Feedback-Formulare)",
          "url": "https://tally.so/"
        },
        {
          "label": "Sentry (Crash-Monitoring, Free-Tier)",
          "url": "https://sentry.io/"
        }
      ],
      "warning": "Überspringe den Beta-Test nicht, um \"schneller zu launchen\": Eine App, die in Woche 1 bei echten Nutzern crasht, sammelt 1-Stern-Bewertungen, und ein Listing mit 2,8 Sternen ist praktisch tot, Bewertungen zu reparieren dauert 10× länger als der Beta-Test gedauert hätte.",
      "extendedNotes": [
        "TestFlight-Links sind auch dein erstes Marketing: In Nischen-Communities (Reddit, Discord, Facebook-Gruppen deiner Zielgruppe) nach Beta-Testern zu fragen ist erlaubt, bringt echte Zielgruppen-Tester UND baut eine Warteliste für den Launch auf.",
        "Geräte-Matrix Android: Teste mindestens ein Gerät mit Android 10/11 (alte Mittelklasse, z.B. gebrauchtes Samsung A-Serie ~80 €), dort sterben die meisten Apps, nicht auf dem Pixel des Entwicklers.",
        "Beta-Feedback richtig gewichten: Feature-Wünsche notieren, aber NICHT vor Launch bauen. Nur Blocker (Crashes, Verständnis-Probleme im Kern-Flow) werden gefixt, alles andere ist v1.1."
      ]
    },
    "apple-review": {
      "description": "Build hochladen (aus Xcode oder deinem Cloud-Build-Service), Version in App Store Connect vervollständigen, \"Zur Prüfung einreichen\". Apple schreibt, dass mindestens 50 % der Einreichungen in unter 24 Stunden und 90 % in unter 48 Stunden geprüft werden, ein Mensch klickt sich tatsächlich durch deine App. Die häufigsten Ablehnungsgründe, und alle sind vermeidbar: Guideline 2.1 (App crasht, Bugs, Login-Demo-Zugang fehlt oder Review-Team kommt nicht durch den Flow), 2.3 (Metadaten irreführend: Screenshots zeigen Features, die es nicht gibt), 3.1.1 (digitale Käufe am IAP vorbei), 4.3 (Spam/zu ähnlich zu tausenden anderen Apps, Template-Apps!), 5.1.1 (Datenerhebung ohne Zweck/Erlaubnis, Registrierungszwang ohne Grund), fehlender \"Käufe wiederherstellen\"-Button, Sign-in-with-Apple fehlt trotz Dritt-Login. Eine Ablehnung ist KEIN Drama: Du bekommst den konkreten Grund im Resolution Center, antwortest oder lieferst einen Fix-Build, und der Re-Review ist meist schneller. Ruhig und sachlich bleiben, Diskussionen gewinnst du im Resolution Center, nicht mit Wut-Antworten.",
      "checklist": [
        "Finalen Build hochladen (Xcode / Codemagic / EAS Submit) und in App Store Connect der Version zuordnen",
        "Demo-Account für das Review-Team hinterlegen (App-Review-Informationen → Login + Passwort), falls die App Login hat",
        "Review-Notizen schreiben: Was macht die App, wie testet man den Kern-Flow, wo liegen IAPs (2-5 Sätze reichen)",
        "Vorab-Selbst-Review gegen die Top-Gründe: Crasht nichts? Alle Links funktionieren? Paywall hat Restore-Button? Preise stimmen mit Listing überein?",
        "Sign-in-with-Apple vorhanden, falls Google/Facebook-Login angeboten wird?",
        "Placeholder-Inhalte entfernt (Lorem ipsum, \"Coming soon\"-Screens = 2.1-Ablehnung)",
        "Einreichen + Release-Option wählen: \"Manuell freigeben\" statt Auto-Release (du kontrollierst den Launch-Tag)",
        "Bei Ablehnung: Grund im Resolution Center genau lesen, gezielt fixen oder sachlich antworten (bei Missverständnissen reicht oft eine Erklärung), erneut einreichen",
        "Build mit Xcode 26 oder neuer und einem SDK für iOS 26 bauen: Apple verlangt das für Uploads seit 28.04.2026"
      ],
      "fields": [
        {
          "name": "demo_account",
          "label": "Demo-Zugang fürs Review-Team hinterlegt? (Login)"
        },
        {
          "name": "review_status",
          "label": "Review-Status / Ablehnungsgrund + Fix",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "App Store Review Guidelines (Pflichtlektüre-Skim)",
          "url": "https://developer.apple.com/app-store/review/guidelines/"
        },
        {
          "label": "Häufige Ablehnungsgründe (Apple)",
          "url": "https://developer.apple.com/app-store/review/#common-app-rejections"
        },
        {
          "label": "App Store Connect: Einreichen zur Prüfung",
          "url": "https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-for-review/"
        },
        {
          "label": "Apple: App Review (Prüfzeiten)",
          "url": "https://developer.apple.com/distribute/app-review/"
        },
        {
          "label": "Apple: Anforderungen für Uploads",
          "url": "https://developer.apple.com/news/upcoming-requirements/"
        }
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
        "Bei Policy-Ablehnung: E-Mail + Konsole nennen die verletzte Policy, fixen, neu einreichen; bei Fehlentscheidung Appeal-Formular nutzen",
        "Ziel-API-Level prüfen: Neue Apps und Updates müssen seit 31.08.2026 Android 16 (API-Level 36) oder höher ansprechen, sonst lehnt die Play Console den Upload ab"
      ],
      "fields": [
        {
          "name": "rollout_stufe",
          "label": "Aktuelle Rollout-Stufe (%)"
        },
        {
          "name": "vitals",
          "label": "Crash-Rate / ANR-Rate nach 48h"
        }
      ],
      "externalLinks": [
        {
          "label": "Play Console: Releases & Staged Rollout",
          "url": "https://support.google.com/googleplay/android-developer/answer/6346149"
        },
        {
          "label": "Google Play Policy Center",
          "url": "https://play.google.com/about/developer-content-policy/"
        },
        {
          "label": "Android Vitals (Hilfe)",
          "url": "https://support.google.com/googleplay/android-developer/answer/9844486"
        },
        {
          "label": "Play: Appeal-Formular bei Ablehnungen",
          "url": "https://support.google.com/googleplay/android-developer/answer/2477981"
        }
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
        {
          "name": "launch_datum",
          "label": "Launch-Datum"
        },
        {
          "name": "keyword_rankings",
          "label": "Top-5-Keywords + aktuelle Platzierung",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "AppFigures (ASO + Rank-Tracking, Free-Tier)",
          "url": "https://appfigures.com/"
        },
        {
          "label": "App Radar (ASO-Tool)",
          "url": "https://appradar.com/"
        },
        {
          "label": "Apple Marketing-Badges & Richtlinien",
          "url": "https://developer.apple.com/app-store/marketing/guidelines/"
        },
        {
          "label": "Google Play Badge-Generator",
          "url": "https://play.google.com/intl/de_de/badges/"
        },
        {
          "label": "Product Hunt",
          "url": "https://www.producthunt.com/"
        }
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
        {
          "name": "kpis",
          "label": "Aktuelle KPIs (D7-Retention, Conversion, Crash-Free-Rate, MRR)",
          "type": "textarea"
        },
        {
          "name": "next_release",
          "label": "Nächstes Release: Datum + Inhalt"
        }
      ],
      "externalLinks": [
        {
          "label": "Firebase Crashlytics",
          "url": "https://firebase.google.com/products/crashlytics"
        },
        {
          "label": "TelemetryDeck (privacy-first Analytics, EU)",
          "url": "https://telemetrydeck.com/"
        },
        {
          "label": "PostHog (Produkt-Analytics, Free-Tier)",
          "url": "https://posthog.com/"
        },
        {
          "label": "RevenueCat Charts (Abo-KPIs)",
          "url": "https://www.revenuecat.com/docs/dashboard-and-metrics/charts"
        }
      ],
      "warning": "Analytics-Falle Nr. 1: 40 Events tracken und keins anschauen. Definiere VOR dem Einbau die eine Frage pro Event (\"Wie viele Onboarding-Starter erreichen die Kern-Aktion?\"), ein Event ohne Frage dahinter ist Datenmüll und bläht nur deine Datenschutzerklärung auf.",
      "extendedNotes": [
        "Benchmark-Orientierung (Consumer-Apps): D1-Retention ~25 %, D7 ~10 %, D30 ~4 % sind DURCHSCHNITT, liegst du deutlich drüber, hast du Product-Market-Fit-Signal und solltest auf Wachstum schalten; deutlich drunter → Onboarding/Kern-Nutzen fixen, kein Marketing-Geld verbrennen.",
        "TelemetryDeck-Vorteil für DE-Gründer: anonymisiert by design, EU-gehostet, kein Consent-Banner nötig, faire Preise, für viele Indie-Apps die sauberste Wahl gegenüber Firebase (US-Datenflüsse + ATT-Graubereich).",
        "Bewertungs-Kommentare sind deine kostenlose Produkt-Roadmap: Exportiere sie monatlich (AppFigures kann das) und cluster sie, die drei häufigsten Wünsche sind deine nächsten drei Releases."
      ]
    },
    "steuern-buchhaltung": {
      "description": "Die Abrechnung mit Apple/Google verwirrt jeden Steuerberater, der es zum ersten Mal sieht, so ist es richtig: Bei In-App-Käufen/Abos trittst nicht DU als Verkäufer gegenüber dem Endkunden auf, sondern Apple (Apple Distribution International Ltd., Irland) bzw. Google (Google Commerce Ltd., Irland) als Kommissionär/Eigenhändler. Die Stores berechnen und ABFÜHREN die Umsatzsteuer auf den Endkundenpreis in den jeweiligen Ländern selbst. DEINE Leistung ist eine sonstige Leistung an das irische Apple/Google-Unternehmen (B2B, Empfängerort-Prinzip §3a Abs. 2 UStG) → in Deutschland NICHT steuerbar, Reverse Charge: Du stellst keine USt in Rechnung, meldest die Umsätze aber in der USt-Voranmeldung (nicht steuerbare sonstige Leistungen, Kennziffer 21 / §18b) UND in der Zusammenfassenden Meldung (ZM) mit der USt-IdNr. des Stores. Ausnahme: Kleinunternehmer nach § 19 UStG geben keine ZM ab (§ 18a Abs. 4 UStG). Eine eigene USt-IdNr. ist trotzdem sinnvoll, weil Apple und Google danach fragen. Die monatlichen Auszahlungs-Reports (App Store Connect \"Payments and Financial Reports\", Play \"Umsatzberichte\") sind deine Buchungsgrundlage: Auszahlung = Endkunden-Umsatz minus Store-Provision minus ggf. einbehaltene Steuern.",
      "checklist": [
        "USt-IdNr. beim BZSt beantragen, falls noch nicht vorhanden (kostenlos). Apple und Google fragen danach, auch bei Kleinunternehmern",
        "Steuerformulare in beiden Konsolen vollständig: Apple (W-8BEN/W-8BEN-E + irische USt-Abfrage), Google Payments-Steuerinfo",
        "Monatliche Financial Reports herunterladen und archivieren (GoBD: 10 Jahre), App Store Connect + Play Console",
        "Buchungslogik mit StB festlegen: Erlöse als nicht steuerbare sonstige Leistung EU-B2B (SKR03: z.B. 8336 / SKR04: 4336, Konto mit StB abstimmen)",
        "USt-VA: Umsätze an Apple/Google in Zeile \"nicht steuerbare sonstige Leistungen §18b\" melden",
        "Zusammenfassende Meldung (ZM) monatlich bzw. quartalsweise mit den USt-IdNrn. von Apple Distribution International und Google Commerce Ltd. abgeben (nicht als Kleinunternehmer, § 18a Abs. 4 UStG)",
        "Kleinunternehmer-Check: Keine ZM (§ 18a Abs. 4 UStG), aber die Umsatzsteuer auf Leistungen aus dem EU-Ausland (z. B. Apples Jahresgebühr) schuldest du nach § 13b UStG trotzdem und kannst sie nicht als Vorsteuer abziehen. Mit dem StB klären, ob § 19 für dich sinnvoll bleibt",
        "Auszahlungs-Konten abstimmen: Auszahlung kommt 30-45 Tage versetzt (Apple: bis ~45 Tage nach Monatsende, Schwelle min. Auszahlungsbetrag beachten)",
        "Apple-/Google-Gebühren (99 $/Jahr, 25 $) als Betriebsausgabe buchen, die 99 $ von Apple kommen ebenfalls als Reverse-Charge-Leistung aus Irland (§13b: USt anmelden + als Vorsteuer ziehen)"
      ],
      "fields": [
        {
          "name": "ustid",
          "label": "Eigene USt-IdNr. vorhanden? (DE…)"
        },
        {
          "name": "stb_briefing",
          "label": "StB über Kommissionärs-Modell gebrieft? Offene Fragen",
          "type": "textarea"
        }
      ],
      "externalLinks": [
        {
          "label": "BZSt: USt-IdNr. beantragen",
          "url": "https://www.bzst.de/DE/Unternehmen/Identifikationsnummern/Umsatzsteuer-Identifikationsnummer/umsatzsteuer-identifikationsnummer_node.html"
        },
        {
          "label": "Apple: Payments and Financial Reports (Hilfe)",
          "url": "https://developer.apple.com/help/app-store-connect/getting-paid/view-payments-and-proceeds/"
        },
        {
          "label": "Apple: Tax-Übersicht für Entwickler",
          "url": "https://developer.apple.com/help/app-store-connect/manage-tax-information/tax-overview/"
        },
        {
          "label": "Google Play: Steuern & Compliance (Hilfe)",
          "url": "https://support.google.com/googleplay/android-developer/answer/10532353"
        },
        {
          "label": "BZSt: Zusammenfassende Meldung",
          "url": "https://www.bzst.de/DE/Unternehmen/Umsatzsteuer/ZusammenfassendeMeldung/zusammenfassendemeldung_node.html"
        },
        {
          "label": "§ 18a UStG (Zusammenfassende Meldung)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__18a.html"
        },
        {
          "label": "§ 13b UStG (Reverse Charge)",
          "url": "https://www.gesetze-im-internet.de/ustg_1980/__13b.html"
        }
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
