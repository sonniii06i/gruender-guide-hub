/**
 * Gewerbeanmeldung je Bundesland (AEO-Konzept 08.12.2026). Jede Angabe wurde am 08.12.2026 live an der
 * genannten amtlichen Seite bzw. Gebührenvorschrift gelesen (Rohtexte und Prüfprotokoll im HQ-Recherche-
 * ordner aeo). Was nicht amtlich belegt war, steht in `luecke` und wird auf der Seite offen genannt –
 * nie geschätzt. Bot-Prüfungen der Landesportale (Niedersachsen, Thüringen, Zuständigkeitsfinder SH)
 * wurden nicht umgangen; dort dient eine andere amtliche Seite als Beleg.
 */
export interface Beleg {
  titel: string;
  url: string;
  von: string;
}

export interface GewerbeLand {
  slug: string;
  land: string;
  /** Kurzform für Tabelle und Antwortsatz, z. B. „26 €“ oder „25 bis 100 €“. */
  gebuehrKurz: string;
  /** Satz für die Antwort oben, wenn „Die Gebühr beträgt …“ nicht passt. */
  gebuehrSatz?: string;
  gebuehr: string;
  /** Rechtsgrundlage mit Tarifstelle, wie gelesen. */
  norm: string;
  normUrl?: string;
  beispiel?: { text: string; url: string; von: string };
  online: { art: "landesweit" | "kommunal"; text: string; url?: string; von?: string };
  zustaendig: string;
  info: Beleg;
  besonderheiten: string[];
  luecke?: string;
}

export const GEWERBE_STAND = { iso: "2026-12-08", text: "8. Dezember 2026" };

export const GEWERBE_LAENDER: GewerbeLand[] = [
  {
    slug: "baden-wuerttemberg",
    land: "Baden-Württemberg",
    gebuehrKurz: "je Gemeinde (Stuttgart 62 €)",
    gebuehrSatz: "Die Gebühr legt jede Gemeinde selbst fest, in Stuttgart sind es 62 €.",
    gebuehr: "Die Gebühr legt jede Gemeinde in ihrer Gebührensatzung fest; eine landesweite Tarifstelle gibt es nicht. Stuttgart verlangt 62 €, Karlsruhe 53 €.",
    norm: "Kommunale Gebührensatzung, z. B. § 2 Verwaltungsgebührensatzung Stuttgart i. V. m. Ziffer 13.1.1 des Gebührenverzeichnisses",
    beispiel: { text: "Stuttgart: 62 €", url: "https://www.stuttgart.de/organigramm/leistungen/gewerbe-anmelden", von: "Landeshauptstadt Stuttgart" },
    online: {
      art: "kommunal",
      text: "Online über den Dienst des Serviceportals service-bw mit Servicekonto; Stuttgart und Karlsruhe leiten dorthin weiter. Ob jede Gemeinde angeschlossen ist, steht auf keiner amtlichen Seite.",
      url: "https://www.service-bw.de/",
      von: "Land Baden-Württemberg",
    },
    zustaendig: "Gemeinde- oder Stadtverwaltung des Betriebsorts; in Stuttgart das Amt für öffentliche Ordnung.",
    info: { titel: "Gewerbe anmelden – Leistungsbeschreibung service-bw (über Heidelberg)", url: "https://www.heidelberg.de/-/Verfahrensbeschreibung/gewerbe-anmelden/vbid496", von: "Stadt Heidelberg / service-bw" },
    besonderheiten: [
      "Handwerk: Stuttgart verlangt den Nachweis der Eintragung bei der Handwerkskammer.",
      "Gaststätten: seit 1.1.2026 gilt das neue Landesgaststättengesetz.",
    ],
    luecke: "service-bw.de selbst ist ohne JavaScript nicht lesbar; die Leistungsbeschreibung stammt aus der identischen Fassung auf heidelberg.de.",
  },
  {
    slug: "bayern",
    land: "Bayern",
    gebuehrKurz: "25 bis 100 €",
    gebuehr: "Rahmengebühr 25 bis 100 €; den Betrag setzt die Gemeinde innerhalb des Rahmens fest. München verlangt 50 bis 60 €, je nach Rechtsform.",
    norm: "Kostenverzeichnis zum Kostengesetz, Tarif-Nr. 5.III.5/2",
    normUrl: "https://www.gesetze-bayern.de/Content/Document/BayKVzKG-ANL_1",
    beispiel: { text: "München: 50 bis 60 €", url: "https://stadt.muenchen.de/service/info/gewerbeamt/10164604/", von: "Landeshauptstadt München" },
    online: {
      art: "kommunal",
      text: "Kein landesweites Online-Verfahren: Das Formular im BayernPortal erzeugt nur ein PDF. Gemeinden wie München bieten eine eigene Online-Anmeldung mit BayernID.",
      url: "https://stadt.muenchen.de/service/info/gewerbeamt/10164604/",
      von: "Landeshauptstadt München",
    },
    zustaendig: "Gemeinde des Betriebsorts; laut BayernPortal nehmen auch IHK oder Handwerkskammer die Anzeige entgegen.",
    info: { titel: "Gewerbeanzeige; Gewerbeanmeldung – BayernPortal", url: "https://www.bayernportal.de/dokumente/leistung/5777574439", von: "Freistaat Bayern" },
    besonderheiten: [
      "Erlaubnispflichtige Gewerbe (z. B. Immobilienmakler, Gastgewerbe) und Handwerk brauchen zusätzlich Erlaubnis bzw. Eintragung in die Handwerksrolle.",
      "Überwachungsbedürftige Gewerbe (§ 38 GewO): Führungszeugnis und Auszug aus dem Gewerbezentralregister.",
    ],
  },
  {
    slug: "berlin",
    land: "Berlin",
    gebuehrKurz: "26 € (online 15 €)",
    gebuehr: "26 € je Einzelgewerbe bzw. je Gesellschafter einer Personengesellschaft, 31 € für eine juristische Person mit einem gesetzlichen Vertreter, 13 € je weiterem Vertreter. Über das Online-Verfahren 15 €, zahlbar per Kreditkarte.",
    norm: "Verwaltungsgebührenordnung (VGebO) Berlin",
    normUrl: "https://gesetze.berlin.de/bsbe/document/jlr-VwGebOBE2009rahmen",
    online: {
      art: "landesweit",
      text: "Landesweit über den Einheitlichen Ansprechpartner Berlin; mit BundID für Einzelunternehmen, e. K., GbR natürlicher Personen, GmbH und UG.",
      url: "https://gewerbemeldung.berlin.de/emeldung/emeldung/?op=emeldung-start-meldeart",
      von: "Land Berlin",
    },
    zustaendig: "Ordnungsamt des Bezirks, in dem der Betriebssitz liegt.",
    info: { titel: "Gewerbe anmelden – Service-Portal Berlin", url: "https://service.berlin.de/dienstleistung/121921/", von: "Land Berlin" },
    besonderheiten: [
      "Mit BundID kommt die Bestätigung ins BundID-Postfach, sonst per Post.",
      "Bei Umzug aus einem anderen Bundesland nennt service.berlin.de noch eine Abmeldung am alten Ort. Nach § 14 Abs. 1 GewO in der heutigen Fassung meldest du die Aufgabe bei Verlegung nur noch bei der neuen Behörde.",
    ],
    luecke: "Die Tarifstelle der VGebO war nur per JavaScript lesbar; die Beträge stammen von der amtlichen Leistungsseite.",
  },
  {
    slug: "brandenburg",
    land: "Brandenburg",
    gebuehrKurz: "ab 36,60 €",
    gebuehr: "Natürliche Person nach Zeitaufwand, mindestens 36,60 €; juristische Person mindestens 66 €, je weiterem Vertreter mindestens 18 €. Ummeldung 30 €, Abmeldung 12 €.",
    norm: "MWEKEGebO, Anlage Tarifstelle 2.1.1.1 (geändert durch VO vom 17.09.2026)",
    normUrl: "https://bravors.brandenburg.de/verordnungen/mwegebo",
    online: {
      art: "landesweit",
      text: "Landesweit über den Online-Assistenten des Einheitlichen Ansprechpartners Brandenburg; einige Städte wie Potsdam haben zusätzlich eigene Verfahren.",
      url: "https://eap.brandenburg.de/eap/de/wirtschaftsleben/antragsassistenten-wirtschaft/gewerbemeldungen-direkt/",
      von: "Einheitlicher Ansprechpartner Brandenburg",
    },
    zustaendig: "Örtliche Ordnungsbehörde: Gewerbeamt der kreisfreien Stadt, des Amts oder der amtsfreien Gemeinde.",
    info: { titel: "Gewerbe anmelden – Verwaltungsportal Brandenburg", url: "https://verwaltung.brandenburg.de/verwalt/de/detail/?bus_id=100036813&bus_type=pst&bus_lng=de_DE", von: "Land Brandenburg" },
    besonderheiten: [
      "Die Empfangsbescheinigung berechtigt nicht zum Start eines erlaubnispflichtigen Gewerbes oder eines Handwerks ohne Eintragung.",
      "Gaststätten: Anzeige vier Wochen vor Eröffnung.",
    ],
  },
  {
    slug: "bremen",
    land: "Bremen",
    gebuehrKurz: "38 €",
    gebuehr: "38 € für die Anmeldung, 21 € für Ummeldung oder Berichtigung, Abmeldung gebührenfrei. Bremerhaven nennt dieselben Beträge.",
    norm: "Kostenverordnung der Wirtschaftsverwaltung (WKostV), Kostenverzeichnis Nr. 150.03 (Fassung ab 1.1.2026)",
    normUrl: "https://www.transparenz.bremen.de/metainformationen/kostenverordnung-der-wirtschaftsverwaltung-wkostv-vom-4-september-2002-307703?asl=bremen203_tpgesetz.c.55340.de&template=20_gp_ifg_meta_detail_d",
    beispiel: { text: "Bremerhaven: 38 €", url: "https://www.bremerhaven.de/de/verwaltung-politik-sicherheit/buergerservice/dienstleistungen/gewerbe-an-um-oder-abmeldung-eines-gewerbes.35661.html", von: "Stadt Bremerhaven" },
    online: {
      art: "landesweit",
      text: "Beide Städte des Landes bieten die Online-Anzeige an: Bremen über die Online-Gewerbeanzeige, Bremerhaven über einen eigenen Dienst.",
      url: "https://gewerbe.buergerdienste-online.de/webclient/app/m/4011000/gewerbeanzeige",
      von: "Freie Hansestadt Bremen",
    },
    zustaendig: "Stadt Bremen: Gewerbemeldestelle bei der Senatorin für Wirtschaft, Häfen und Transformation. Bremerhaven: Bürger- und Ordnungsamt.",
    info: { titel: "Gewerbe anmelden – Serviceportal Bremen", url: "https://www.service.bremen.de/dienstleistungen/gewerbe-anmelden-202109", von: "Freie Hansestadt Bremen" },
    besonderheiten: [
      "Persönliche Anmeldung in Bremen nur mit Termin.",
      "Personengesellschaften: eine Anmeldung je persönlich haftendem Gesellschafter.",
    ],
  },
  {
    slug: "hamburg",
    land: "Hamburg",
    gebuehrKurz: "25 € (online)",
    gebuehr: "Über den Online-Dienst 25 €, bei Personengesellschaften je Person; die Bescheinigung ist enthalten. Zweitschrift 15 €.",
    norm: "Gebührenordnung für die Wirtschaftsverwaltung (WiVwGebO HA)",
    normUrl: "https://www.landesrecht-hamburg.de/bsha/document/jlr-WiVwGebOHA1991rahmen",
    online: {
      art: "landesweit",
      text: "Online-Dienst „Gewerbeanzeige“ im HamburgService für An-, Um- und Abmeldung, ohne Registrierung.",
      url: "https://serviceportal.hamburg.de/HamburgGateway/Service/Entry/GWR",
      von: "Freie und Hansestadt Hamburg",
    },
    zustaendig: "Bezirksamt des Betriebssitzes; auch Handwerkskammer und Handelskammer Hamburg nehmen Anmeldungen entgegen.",
    info: { titel: "Gewerbe anmelden – Hamburg Service", url: "https://www.hamburg.de/service/info/11258072/n0/", von: "Freie und Hansestadt Hamburg" },
    besonderheiten: [
      "Minderjährige: Ermächtigung der gesetzlichen Vertreter und Genehmigung des Amtsgerichts (Familiensachen) vor der Anmeldung.",
      "Die Anmeldung geht unter anderem an Finanzamt, Kammer und Berufsgenossenschaft.",
    ],
    luecke: "Die Leistungsseite nennt für die Anmeldung vor Ort bei Einzelunternehmen keinen Betrag; die 25 € sind für den Online-Dienst belegt. Die Tarifstelle war nur per JavaScript lesbar.",
  },
  {
    slug: "hessen",
    land: "Hessen",
    gebuehrKurz: "31 € (+ 9 € Bescheinigung)",
    gebuehr: "31 € für die Entgegennahme der Anzeige, dazu 9 €, wenn eine Empfangsbescheinigung ausgestellt wird. Bis 18.10.2026 waren es 28 € und 8 €.",
    norm: "VwKostO-MWVW, Verwaltungskostenverzeichnis Nr. 2131 und 2132 (Fassung ab 1.12.2026)",
    normUrl: "https://www.rv.hessenrecht.hessen.de/bshe/document/jlr-NNLHE0000517DNN00000000070",
    beispiel: { text: "Wiesbaden: 31 € + 9 €", url: "https://www.wiesbaden.de/vv/produkte/34/anmeldung-eines-gewerbes", von: "Landeshauptstadt Wiesbaden" },
    online: {
      art: "kommunal",
      text: "Je nach Ort: Das Verwaltungsportal Hessen zeigt nach Eingabe von Ort oder PLZ, ob die Gemeinde einen Online-Dienst hat (z. B. Wiesbaden, Bad Homburg, Bad Vilbel).",
      url: "https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8957937",
      von: "Land Hessen",
    },
    zustaendig: "Gewerbeamt bzw. Stadt- oder Gemeindeverwaltung am Betriebssitz.",
    info: { titel: "Gewerbeanmeldung – Verwaltungsportal Hessen", url: "https://verwaltungsportal.hessen.de/leistung?leistung_id=L100001_8957937", von: "Land Hessen" },
    besonderheiten: ["Bei Verlegung in eine andere Gemeinde meldest du am neuen Ort an, der alte Standort wird automatisch abgemeldet."],
  },
  {
    slug: "mecklenburg-vorpommern",
    land: "Mecklenburg-Vorpommern",
    gebuehrKurz: "32 €",
    gebuehr: "32 € für die Anmeldung, 27 € für die Ummeldung, Abmeldung gebührenfrei, Zweitschrift 11 €.",
    norm: "Gewerbekostenverordnung (GewKostVO M-V), Tarifstelle 100.1",
    normUrl: "https://www.landesrecht-mv.de/bsmv/document/jlr-NNLMV0000721F",
    beispiel: { text: "Schwerin: 32 €", url: "https://www.mv-serviceportal.de/leistung/9521667/gebiet/4378", von: "MV-Serviceportal" },
    online: {
      art: "kommunal",
      text: "Das MV-Serviceportal zeigt je Ort, ob online angemeldet werden kann; für Schwerin ist das bestätigt.",
      url: "https://www.mv-serviceportal.de/leistung/9521667",
      von: "Land Mecklenburg-Vorpommern",
    },
    zustaendig: "Gewerbebehörde der Gemeinde oder des Amts am Betriebssitz.",
    info: { titel: "Gewerbe anmelden – MV-Serviceportal", url: "https://www.mv-serviceportal.de/leistung/9521667", von: "Land Mecklenburg-Vorpommern" },
    besonderheiten: [],
  },
  {
    slug: "niedersachsen",
    land: "Niedersachsen",
    gebuehrKurz: "nach Zeitaufwand",
    gebuehrSatz: "Die Gebühr richtet sich nach dem Zeitaufwand der Behörde (AllGO Nr. 40.1.2.1), einen festen Landesbetrag gibt es nicht.",
    gebuehr: "Kein fester Betrag: Die Gebühr richtet sich nach dem Zeitaufwand, abgerechnet je angefangene Viertelstunde (z. B. 13,25 €, 16,25 € oder 20,00 € je nach Laufbahngruppe des Bearbeiters).",
    norm: "Allgemeine Gebührenordnung (AllGO), Kostentarif Nr. 40.1.2.1, § 1 Abs. 4 (Lesefassung des Finanzministeriums, Stand Änderung 16.12.2025)",
    normUrl: "https://www.mf.niedersachsen.de/download/1822/Allgemeine_Gebuehrenordnung_AllGO_.pdf",
    online: {
      art: "kommunal",
      text: "Nur je Gemeinde belegt, z. B. Hannover über das städtische e-Government.",
      url: "https://e-government.hannover-stadt.de/navigaweb/emeldung",
      von: "Landeshauptstadt Hannover",
    },
    zustaendig: "Gewerbeamt der Gemeinde des Betriebssitzes; in Hannover der Fachbereich Öffentliche Ordnung.",
    info: { titel: "Gewerbemeldungen und -erlaubnisse – Landeshauptstadt Hannover", url: "https://www.hannover.de/Leben-in-der-Region-Hannover/Verwaltungen-Kommunen/Die-Verwaltung-der-Landeshauptstadt-Hannover/Dezernate-und-Fachbereiche-der-LHH/Finanzen%2C-Ordnung-und-Feuerwehr/Fachbereich-%C3%96ffentliche-Ordnung/Gewerbe-und-Veterin%C3%A4rangelegen%C2%ADheiten/Gewerbeangelegen%C2%ADheiten-und-Verbraucherschutz/Gewerbemeldungen-und-erlaubnisse", von: "Landeshauptstadt Hannover" },
    besonderheiten: ["Hannover: Vorsprache nur mit Termin."],
    luecke: "Das Serviceportal Niedersachsen hat eine Bot-Prüfung und wurde nicht gelesen; Info-Seite ist deshalb Hannover. Einen Euro-Betrag nennt keine gelesene amtliche Seite.",
  },
  {
    slug: "nordrhein-westfalen",
    land: "Nordrhein-Westfalen",
    gebuehrKurz: "26 €",
    gebuehr: "26 € für natürliche Personen und je Gesellschafter einer Personengesellschaft, 33 € für juristische Personen, 13 € je weiterem gesetzlichen Vertreter. Zweitschrift 15 €.",
    norm: "Allgemeine Verwaltungsgebührenordnung NRW, Tarifstelle 10.1.1.1.3 (Fassung ab 25.04.2026)",
    normUrl: "https://recht.nrw.de/system/files/2026-04/agt_tarifstelle-10_stand-25.04.2026.pdf",
    beispiel: { text: "Dortmund: 26 €", url: "https://www.dortmund.de/services/gewerbeanmeldung.html", von: "Stadt Dortmund" },
    online: {
      art: "landesweit",
      text: "Landesweit über das Wirtschafts-Service-Portal.NRW mit BundID oder Mein Unternehmenskonto; die Empfangsbescheinigung liegt danach als PDF im Konto.",
      url: "https://service.wirtschaft.nrw/unternehmensgruendung/gewerbe-anmelden-online/",
      von: "Land Nordrhein-Westfalen",
    },
    zustaendig: "Ordnungsbehörde der Gemeinde des Betriebssitzes (Bürger-, Ordnungs- oder Gewerbeamt).",
    info: { titel: "Gewerbe online anmelden – Wirtschafts-Service-Portal.NRW", url: "https://service.wirtschaft.nrw/unternehmensgruendung/gewerbe-anmelden-online/", von: "Land Nordrhein-Westfalen" },
    besonderheiten: [
      "Minderjährige brauchen laut Landesportal die Zustimmung der Eltern und des Familiengerichts.",
      "Bei Verlegung in eine andere Gemeinde nur Anmeldung am neuen Standort.",
    ],
  },
  {
    slug: "rheinland-pfalz",
    land: "Rheinland-Pfalz",
    gebuehrKurz: "40 €",
    gebuehr: "Festgebühr 40 € für die Anmeldung, ebenfalls 40 € für Ummeldung und Abmeldung.",
    norm: "Besonderes Gebührenverzeichnis der Wirtschaftsverwaltung, Nr. 2.3.1 (Anlage gültig ab 19.12.2025)",
    normUrl: "https://landesrecht.rlp.de/bsrp/document/jlr-NNLRP00005B2CNN00000000031",
    beispiel: { text: "Mainz: 40 €", url: "https://www.mainz.de/vv/produkte/rechtundordnungsamt/gewerbe-anmelden", von: "Landeshauptstadt Mainz" },
    online: {
      art: "kommunal",
      text: "Nicht landesweit belegt. Mainz bietet den Online-Antrag „Gewerbemeldung“ über das kommunale Antragsportal des Landes.",
      url: "https://antrag-kommunal.service.rlp.de/civ.public/start.html?oe=00.00.MZ.01.30.03.01.03&mode=cc&cc_key=Gewerbemeldung",
      von: "Landeshauptstadt Mainz",
    },
    zustaendig: "Gewerbebehörde am Betriebssitz; in Mainz die Gewerbemeldestelle im Standes-, Rechts- und Ordnungsamt.",
    info: { titel: "Gewerbe anmelden – Leistungsbeschreibung Rheinland-Pfalz", url: "https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99050012104000/herausgeber/RP-8938634/region/073150000000", von: "Land Rheinland-Pfalz (Bundesportal)" },
    besonderheiten: ["Bei Verlegung in eine andere Gemeinde wird der alte Standort automatisch abgemeldet."],
    luecke: "Das in der Landesbeschreibung genannte Starterzentrum-Portal war beim Abruf nicht erreichbar.",
  },
  {
    slug: "saarland",
    land: "Saarland",
    gebuehrKurz: "15 bis 80 €",
    gebuehr: "Rahmengebühr 15 bis 80 €; die Behörde setzt den Betrag fest. Saarbrücken verlangt 55 € (bei GbR und OHG je Gesellschafter), Ummeldung 45 €, Abmeldung 35 €.",
    norm: "Allgemeines Gebührenverzeichnis Nr. 385 Ziff. 1 (Anlage gültig ab 23.11.2026)",
    normUrl: "https://recht.saarland.de/bssl/document/jlr-NNLSL00009E89NN00000000056",
    beispiel: { text: "Saarbrücken: 55 €", url: "https://www.saarbruecken.de/rathaus/buergerservice/gewerbeangelegenheiten", von: "Landeshauptstadt Saarbrücken" },
    online: {
      art: "kommunal",
      text: "Nicht landesweit belegt. Saarbrücken bietet ein Online-Formular zum An-, Um- und Abmelden.",
      url: "https://fms.ego-saar.de/jfs/findform?shortname=gewerbe_anumab&formtecid=3&areashortname=10041100",
      von: "Landeshauptstadt Saarbrücken",
    },
    zustaendig: "Gemeinde des Betriebssitzes; in Saarbrücken die Gewerbemeldestelle im Stadtsteueramt.",
    info: { titel: "Gewerbe anmelden – Leistungsbeschreibung Saarland", url: "https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99050012104000/herausgeber/SL-100824195/region/100410100000", von: "Saarland (Bundesportal)" },
    besonderheiten: [],
  },
  {
    slug: "sachsen",
    land: "Sachsen",
    gebuehrKurz: "22 bis 112 €",
    gebuehr: "Rahmengebühr 22 bis 112 € für die Empfangsbescheinigung; den Betrag setzt die Gemeinde fest.",
    norm: "10. Sächsisches Kostenverzeichnis, Anlage 1 lfd. Nr. 46 Tarifstelle 2",
    normUrl: "https://www.revosax.sachsen.de/vorschrift/19330-10-SaechsKVZ",
    online: {
      art: "kommunal",
      text: "Amt24 zeigt den Online-Antrag erst nach Eingabe des Orts; seit 4.5.2026 nur mit BundID oder Mein Unternehmenskonto. Dresden bietet die Online-Anzeige, bearbeitet wird erst nach Zahlung.",
      url: "https://amt24.sachsen.de/zufi/leistungen/6000176",
      von: "Freistaat Sachsen",
    },
    zustaendig: "Gewerbebehörde der Gemeinde- oder Stadtverwaltung; in Dresden die Abteilung Gewerbeangelegenheiten.",
    info: { titel: "Gewerbe anmelden – Amt24", url: "https://amt24.sachsen.de/zufi/leistungen/6000176", von: "Freistaat Sachsen" },
    besonderheiten: ["Erlaubnis- und überwachungsbedürftige Gewerbe: Führungszeugnis und Gewerbezentralregisterauszug, nicht älter als drei Monate."],
    luecke: "Dresden nennt auf seiner Seite keinen Betrag.",
  },
  {
    slug: "sachsen-anhalt",
    land: "Sachsen-Anhalt",
    gebuehrKurz: "15 bis 60 €",
    gebuehr: "Rahmengebühr 15 bis 60 € einschließlich Eintrag ins Gewerberegister und Empfangsbescheinigung; die Höhe richtet sich nach dem Verwaltungsaufwand.",
    norm: "Allgemeine Gebührenordnung (AllGO LSA), Kostentarif lfd. Nr. 69 Tarifstelle 1 (Anlage gültig ab 21.05.2026)",
    normUrl: "https://www.landesrecht.sachsen-anhalt.de/bsst/document/jlr-NNLST00004112NN00000000049",
    online: {
      art: "kommunal",
      text: "Laut Landesbeschreibung persönlich, schriftlich oder elektronisch, auch über den Einheitlichen Ansprechpartner. Ein landesweites Online-Portal haben wir nicht belegt gefunden.",
    },
    zustaendig: "Gewerbe- oder Ordnungsamt der Gemeinde oder Stadt.",
    info: { titel: "Gewerbe anmelden – Leistungsbeschreibung Sachsen-Anhalt", url: "https://verwaltung.bund.de/leistungsverzeichnis/DE/leistung/99050012104000/herausgeber/ST-183751/region/150030000000", von: "Land Sachsen-Anhalt (Bundesportal)" },
    besonderheiten: [],
    luecke: "Für Magdeburg fanden wir keinen amtlichen Betrag; Zahlen von Drittseiten haben wir nicht übernommen.",
  },
  {
    slug: "schleswig-holstein",
    land: "Schleswig-Holstein",
    gebuehrKurz: "30 €",
    gebuehr: "30 € für An- oder Ummeldung, bei erhöhtem Aufwand nach Zeitaufwand; Zweitschrift 12 €. Kiel nennt ebenfalls 30 €.",
    norm: "Verwaltungsgebührenverordnung, Allgemeiner Gebührentarif Tarifstelle 11.1.1 a) (Anlage gültig ab 01.11.2026)",
    normUrl: "https://www.gesetze-rechtsprechung.sh.juris.de/bssh/document/jlr-NNLSH00002A7DNN00000000118",
    beispiel: { text: "Kiel: 30 €", url: "https://www.kiel.de/de/politik_verwaltung/service/_leistung.php?id=8938634", von: "Landeshauptstadt Kiel" },
    online: {
      art: "landesweit",
      text: "Landesweiter Online-Dienst eGewerbe des Einheitlichen Ansprechpartners mit Servicekonto Schleswig-Holstein. Ob jede Kommune angeschlossen ist, steht auf keiner gelesenen Seite.",
      url: "https://am.schleswig-holstein.de/intelliform/forms/SH/standard/eGewerbe/eGewerbeAnmeldung/index",
      von: "Einheitlicher Ansprechpartner Schleswig-Holstein",
    },
    zustaendig: "Ordnungsamt bzw. Gewerbemeldestelle der Kommune des Betriebssitzes.",
    info: { titel: "Gewerbe anmelden – Einheitlicher Ansprechpartner Schleswig-Holstein", url: "https://itvsh.de/eash/gruendung/gewerbe-anmelden", von: "IT-Verbund Schleswig-Holstein" },
    besonderheiten: ["Empfangsbescheinigung bei Vorsprache sofort, schriftlich oder online innerhalb von drei Tagen."],
    luecke: "Die Seite des Einheitlichen Ansprechpartners schreibt, die Gebühr könne je Kommune variieren; die Landesverordnung nennt 30 €. Der Zuständigkeitsfinder SH hat eine Bot-Prüfung und wurde nicht gelesen.",
  },
  {
    slug: "thueringen",
    land: "Thüringen",
    gebuehrKurz: "25 €",
    gebuehr: "25 € für die Anmeldung, 15 € für die Ummeldung, 10 € für die Abmeldung. Erfurt nennt dieselben Beträge.",
    norm: "ThürVwKostOMWWDG, Verwaltungskostenverzeichnis Tarifstelle 1.1.1",
    normUrl: "https://landesrecht.thueringen.de/bsth/document/jlr-NNLTH00003EC7",
    beispiel: { text: "Erfurt: 25 €", url: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1105.htmc", von: "Landeshauptstadt Erfurt" },
    online: {
      art: "kommunal",
      text: "Laut IHK Erfurt gibt es eine Online-Plattform des Landes mit BundID; in einigen Kommunen geht das Formular auch per E-Mail. Die direkte Portal-Adresse des Landes konnten wir nicht belegen.",
      url: "https://www.ihk.de/erfurt/service/existenzgruendung/tipps-rund-um-die-gruendung/online-gewerbeanmeldung-3523042",
      von: "IHK Erfurt",
    },
    zustaendig: "Gewerbebehörde der Gemeinde oder Stadt; in Erfurt das Bürgeramt, Abteilung Gefahrenabwehr.",
    info: { titel: "Gewerbe anmelden – Landeshauptstadt Erfurt", url: "https://www.erfurt.de/ef/de/rathaus/bservice/leistungen/leistung-1105.htmc", von: "Landeshauptstadt Erfurt" },
    besonderheiten: ["Gaststätten brauchen in Thüringen keine Erlaubnis, die Anzeige muss aber spätestens vier Wochen vor Eröffnung kommen (Erfurt)."],
    luecke: "Der Zuständigkeitsfinder Thüringen hat eine Bot-Prüfung und wurde nicht gelesen; Info-Seite ist deshalb Erfurt.",
  },
];

export const gewerbeLand = (slug: string) => GEWERBE_LAENDER.find((l) => l.slug === slug);

/** Bundesrecht, das in jedem Land gilt (am 08.12.2026 auf gesetze-im-internet.de gelesen). */
export const GEWERBE_BUNDESRECHT: Beleg[] = [
  { titel: "§ 14 GewO – Anzeigepflicht", url: "https://www.gesetze-im-internet.de/gewo/__14.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 15 GewO – Empfangsbescheinigung", url: "https://www.gesetze-im-internet.de/gewo/__15.html", von: "Bundesministerium der Justiz" },
  { titel: "§ 146 GewO – Bußgeldvorschriften", url: "https://www.gesetze-im-internet.de/gewo/__146.html", von: "Bundesministerium der Justiz" },
];
