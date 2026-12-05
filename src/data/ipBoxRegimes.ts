// IP-Box / Patent-Box Regimes 2026 — DE-Sicht
// Datenquellen: nationale Steuergesetze + OECD BEPS Action 5 Nexus Approach + Stand Q2 2026
// Alle Regimes sind OECD-Nexus-konform (R&D-Substanz vor Ort Pflicht)

export type IPBoxRegime = {
  slug: string;
  country: string;
  flag: string;
  regimeName: string;
  // Headline-Steuersatz (KSt-Standard)
  standardKSt: number;
  // Effektive Steuer auf qualifizierte IP-Einkünfte (in %)
  effectiveRate: number;
  // Befreiungs-/Abzugs-Mechanismus
  mechanism: string;
  // Qualifizierende Einkommen
  qualifyingIncome: string[];
  // Nexus-Anforderung (BEPS-konform)
  nexusRequirement: string;
  // Substanz vor Ort minimum
  substanceRequirement: string[];
  // R&D-Beleg-Pflichten
  rdDocumentation: string[];
  // Wesentliche Vorteile
  pros: string[];
  // Wesentliche Nachteile / Stolperfallen
  cons: string[];
  // DBA-Deutschland-Hinweis
  dbaNote: string;
  // CFC / Hinzurechnungsbesteuerungs-Risiko aus DE-Sicht
  cfcRisk: "Niedrig" | "Mittel" | "Hoch";
  // Setup-Aufwand grob
  setupComplexity: "Einfach" | "Mittel" | "Komplex";
  // Mindest-IP-Royalties damit Setup wirtschaftlich
  minRoyaltiesEur: number;
  // Geschätzte Setup + jährliche Compliance
  setupCostEur: string;
  runningCostEur: string;
  // Eignung für DE-Gründer
  fitForGermans: "Sehr gut" | "Gut" | "Mittel" | "Schwierig";
  // Offizieller Link
  officialUrl: string;
};

export const IP_BOX_REGIMES: IPBoxRegime[] = [
  {
    slug: "cyprus",
    country: "Zypern",
    flag: "🇨🇾",
    regimeName: "Cyprus IP-Box (Section 9(1)(l)) — Modified Nexus Approach",
    standardKSt: 15,
    effectiveRate: 3.0,
    mechanism: "80 %-Befreiung qualifizierter Netto-Einkünfte → 15 % × 20 % = 3,0 % effektiv (KSt-Reform 2026, vorher 12,5 % → 2,5 %)",
    qualifyingIncome: [
      "Patent-Lizenzgebühren",
      "Software / Computerprogramme",
      "Utility Models",
      "Pflanzenzucht-Sortenrechte",
      "Orphan Drugs",
      "Forschungs- und Entwicklungsergebnisse mit Patentschutz",
    ],
    nexusRequirement:
      "BEPS-konformer Nexus: nur der Anteil qualifizierender F&E-Ausgaben in Zypern (vs. Gesamt-F&E) profitiert vom Box-Satz. Outsourced-R&D an unverbundene Dritte zählt mit.",
    substanceRequirement: [
      "Mind. 1 wirtschaftlich aktive lokale Mitarbeiter (Director Salary marktüblich)",
      "Lokales Büro (kein Mailbox-Setup) mit Mietvertrag",
      "Bankkonto in Zypern",
      "Bord-Sitzungen physisch in Zypern dokumentiert",
      "Effective Place of Management (EPoM) in Zypern",
    ],
    rdDocumentation: [
      "Tracking aller F&E-Ausgaben pro IP-Asset (qualifying vs. non-qualifying)",
      "Nexus-Ratio jährlich berechnen + dokumentieren",
      "Bei Patenten: Registrierung beim zyprischen Patentamt",
      "Outsourced R&D-Verträge dokumentieren (related vs. non-related parties)",
      "Audit jährlich Pflicht",
    ],
    pros: [
      "Einer der niedrigsten effektiven Steuersätze in der EU (3,0 % ab 2026; vor der KSt-Reform 2,5 %)",
      "Auch Software einbezogen — nicht nur Patente",
      "Gut etabliertes Big-4-CPA-Ökosystem",
      "DBA-Deutschland mit 0 % Quellensteuer auf Royalties (wenn Beneficial Owner)",
      "EU-Mitglied → Mutter-Tochter-RL für Dividenden",
    ],
    cons: [
      "Substanz-Anforderung wirklich Pflicht — Audits seit 2018 verschärft",
      "Nexus-Dokumentation pro Software-Asset nötig",
      "Setup 8.000-15.000 € + jährlich 5.000-12.000 € Compliance",
      "GeSi-Risiko bei Mailbox-Setup hoch (DE-FA prüft genau)",
      "EU-Listenüberwachung (Black-/Grey-List) — Reputationsrisiko",
    ],
    dbaNote:
      "DBA-DE seit 2011, 0 % Quellensteuer auf Royalties bei Beneficial Owner. AStG §§ 7-13 Hinzurechnung greift bei < 15 % Steuer + passiver Einkunft (Niedrigsteuergrenze § 8 Abs. 5 AStG seit 2024 = 15 %). Aktive Lizenzierung eigener IP = aktiv (Befreiung möglich).",
    cfcRisk: "Mittel",
    setupComplexity: "Mittel",
    minRoyaltiesEur: 200000,
    setupCostEur: "8.000-15.000 € Anwalt + Patentkosten",
    runningCostEur: "5.000-12.000 €/Jahr (CPA + Sub. + Audit)",
    fitForGermans: "Gut",
    officialUrl: "https://www.mof.gov.cy/mof/tax/taxdep.nsf",
  },
  {
    slug: "malta",
    country: "Malta",
    flag: "🇲🇹",
    regimeName: "Malta Patent Box Regime — Modified Nexus",
    standardKSt: 35,
    effectiveRate: 1.75,
    mechanism:
      "95 %-Befreiung der qualifizierten Netto-IP-Einkünfte → effektiv 1,75 %. Alternativ Imputation-System mit 5/7-Refund auf Distributionen (oft niedriger).",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Pflanzenzucht-Sortenrechte",
      "Software (urheberrechtlich geschützte Computer-Programme — auch ohne Patent)",
      "Utility Models",
      "Orphan Drug Designations",
    ],
    nexusRequirement:
      "Nexus-Approach mit Qualifying Expenditure / Total Expenditure × IP-Income. Outsourced R&D an unverbundene Dritte: zählt. An verbundene: zählt nicht.",
    substanceRequirement: [
      "Lokale Mitarbeiter (mind. Direktor mit Substanz-Aktivität)",
      "Lokales Büro mit Mietvertrag",
      "Maltesisches Bankkonto",
      "Effective Management in Malta",
      "F&E-Aktivität ganz oder teilweise in Malta",
    ],
    rdDocumentation: [
      "F&E-Tracking pro IP-Asset",
      "Nexus-Ratio dokumentieren",
      "IP-Registrierung beim Industrial Property Registrations Directorate (Malta)",
      "Audited Accounts jährlich",
    ],
    pros: [
      "Sehr niedriger effektiver Satz (1,75 %)",
      "Software auch ohne Patent qualifiziert",
      "Imputation-System als Alternative",
      "EU-Mitglied + Englisch-sprachig",
      "Patent-Box seit 2017 BEPS-konform",
    ],
    cons: [
      "EU-Liste-Black-Risiko (Malta historisch öfter kritisch betrachtet)",
      "Hohe nominale KSt 35 % außerhalb des Boxes",
      "Substanz-Anforderung scharf seit 2019",
      "Setup ~10.000 € + jährlich 6.000-15.000 €",
      "Komplexes Imputation-Refund-System (Liquiditäts-Lag)",
    ],
    dbaNote:
      "DBA-DE 1995, 0 % Quellensteuer auf Royalties (mit Eigentümer-Klausel). AStG-Risiko bei Holding-Setup ohne Substanz hoch.",
    cfcRisk: "Mittel",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 250000,
    setupCostEur: "10.000-18.000 €",
    runningCostEur: "6.000-15.000 €/Jahr",
    fitForGermans: "Mittel",
    officialUrl: "https://cfr.gov.mt",
  },
  {
    slug: "niederlande",
    country: "Niederlande",
    flag: "🇳🇱",
    regimeName: "Innovation Box (Innovatiebox) — BEPS-konform",
    standardKSt: 25.8,
    effectiveRate: 9,
    mechanism: "Spezial-Steuersatz 9 % auf qualifizierte Innovations-Einkünfte (Standard-KSt 25,8 % bei > 200k €)",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Software-Entwicklung (S&O-Erklärung WBSO Pflicht)",
      "Pflanzenzucht-Rechte",
      "Utility Models",
      "Orphan Drug Designations",
    ],
    nexusRequirement:
      "Nexus-Ratio nach BEPS Action 5. WBSO-Erklärung (Speur- en Ontwikkelingswerk) für jeden qualifizierten Asset Pflicht. Track separat pro IP-Asset.",
    substanceRequirement: [
      "Echte F&E-Tätigkeit in NL mit lokalen Mitarbeitern",
      "WBSO-Antrag bei Rijksdienst voor Ondernemend Nederland (RVO)",
      "Mind. 1 R&D-Mitarbeiter mit qualifizierter Tätigkeit",
      "Lokales Büro / R&D-Standort",
      "Buchhaltung trennt Innovation-Income vom Standard-Income",
    ],
    rdDocumentation: [
      "WBSO-Erklärung jährlich beantragen (RVO)",
      "S&O-Stunden-Tracking pro Mitarbeiter",
      "F&E-Tagebuch pro Innovation-Project",
      "Nexus-Berechnung pro Innovations-Asset",
      "Steuer-Ruling mit niederländischem FA empfohlen (für Rechtssicherheit)",
    ],
    pros: [
      "Sehr seriöses und stabiles Regime seit 2007",
      "Software ohne Patent qualifiziert (mit WBSO-Erklärung)",
      "Steuer-Ruling-System gibt Vorab-Sicherheit",
      "DBA-DE 2012 mit 0 % Quellensteuer",
      "Hohe Compliance-Reputation in EU",
    ],
    cons: [
      "Höher als CY/MT/PL/HU (9 % vs. 1,75-5 %)",
      "WBSO-Erklärung aufwendig (jährlich, Hours-Tracking)",
      "Setup 15.000-30.000 € (Anwalt + Steuer-Ruling)",
      "R&D-Substanz wirklich Pflicht — kein 'Mailbox' möglich",
      "Standard-KSt 25,8 % auf nicht-Innovation-Einkünfte hoch",
    ],
    dbaNote:
      "DBA-DE 2012, 0 % Quellensteuer Royalties bei Beneficial Owner. AStG-Risiko mittel: aktive Lizenzierung mit Substanz = aktiv. Nur passive Holding ohne R&D-Substanz = Hinzurechnung möglich.",
    cfcRisk: "Niedrig",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 500000,
    setupCostEur: "15.000-30.000 €",
    runningCostEur: "10.000-25.000 €/Jahr",
    fitForGermans: "Sehr gut",
    officialUrl: "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/vennootschapsbelasting/innovatiebox/innovatiebox",
  },
  {
    slug: "irland",
    country: "Irland",
    flag: "🇮🇪",
    regimeName: "Knowledge Development Box (KDB) — BEPS-konform",
    standardKSt: 12.5,
    effectiveRate: 10,
    mechanism:
      "Abzug von 20 % der qualifizierten Netto-Einkünfte (zuvor 50 %) → effektiv 10 % (Finance Act 2022, wirksam für Geschäftsjahre ab 1.10.2023; angehoben zur Anpassung an OECD Pillar Two). Die KDB gilt für Geschäftsjahre mit Beginn vor dem 1.1.2027; der Finance (No. 2) Bill 2026 sieht eine Verlängerung auf Geschäftsjahre mit Beginn vor dem 1.1.2032 vor (Stand 22.11.2026, noch nicht verabschiedet).",
    qualifyingIncome: [
      "Patente + Patentanmeldungen (registriert)",
      "Software-Copyrights",
      "Pflanzenzucht-Rechte",
      "Lizenz-Einkünfte aus diesen Assets",
    ],
    nexusRequirement:
      "Modifizierter Nexus-Approach. Qualifying Expenditure / Total Expenditure × IP-Income. Auftrags-F&E an unverbundene Dritte zählt weltweit mit, Konzern-Outsourcing nur über den Uplift.",
    substanceRequirement: [
      "Eigene F&E der Gesellschaft (im EWR zulässig, nicht nur in Irland)",
      "Auftrags-F&E an fremde Dritte weltweit, Konzern-Outsourcing nur über den Uplift",
      "Revenue kann Nachweise je IP-Asset anfordern (s. 769L TCA)",
    ],
    rdDocumentation: [
      "KDB-Election im Steuer-Return jährlich",
      "Detail-Tracking R&D-Spend pro IP-Asset",
      "Patent-/Copyright-Registrierung dokumentieren",
      "Nexus-Berechnung",
    ],
    pros: [
      "Niedriger effektiver Satz (10 % seit GJ ab 1.10.2023; zuvor 6,25 %) bei sehr seriöser Jurisdiktion",
      "Englisch-sprachig + Big-Tech-Hub (US-Steuerberater verfügbar)",
      "EU-Mitglied + 0 % Royalty-Quellensteuer per DBA-DE",
      "Stabile Politik + KDB seit 2016",
    ],
    cons: [
      "KDB gilt nur für Geschäftsjahre mit Beginn vor dem 1.1.2027; Verlängerung bis 2032 liegt als Gesetzentwurf vor (Stand 22.11.2026)",
      "Pillar-2-Mindeststeuer 15 % betrifft KDB-Vorteil bei Konzernen > 750M €",
      "Setup 20.000-40.000 € (premium Jurisdiktion)",
      "Standard-KSt 12,5 % außerhalb KDB",
      "Eigene F&E der Gesellschaft Pflicht",
    ],
    dbaNote:
      "DBA-DE 2011, 0 % Quellensteuer auf Royalties. AStG-Risiko: 12,5 % nominal liegt unter der 15 %-Niedrigsteuergrenze (§ 8 Abs. 5 AStG seit 2024) → Hinzurechnung möglich, auch der KDB-Satz von 10 % liegt darunter. Lizenzeinkünfte sind nur aktiv, wenn die irische Gesellschaft eigene F&E verwertet, die ohne Mitwirkung des deutschen Gesellschafters oder ihm nahestehender Personen entstanden ist (§ 8 Abs. 1 Nr. 6 a AStG). Sonst hilft nur der Substanznachweis mit eigenem Personal und eigener Ausstattung in Irland (§ 8 Abs. 2 AStG).",
    cfcRisk: "Mittel",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 750000,
    setupCostEur: "20.000-40.000 €",
    runningCostEur: "15.000-30.000 €/Jahr",
    fitForGermans: "Gut",
    officialUrl: "https://www.revenue.ie/en/companies-and-charities/reliefs-and-exemptions/knowledge-development-box-kdb/index.aspx",
  },
  {
    slug: "ungarn",
    country: "Ungarn",
    flag: "🇭🇺",
    regimeName: "Ungarisches IP-Regime — 50 % Befreiung",
    standardKSt: 9,
    effectiveRate: 4.5,
    mechanism: "50 %-Befreiung der qualifizierten Royalties + Veräußerungsgewinne → 9 % × 50 % = 4,5 % effektiv",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Utility Models",
      "Topographien Halbleiter",
      "Pflanzenzucht-Rechte",
      "Urheberrechtlich geschützte Software (keine Registrierung nötig)",
    ],
    nexusRequirement:
      "Nexus-Ratio gemäß BEPS. Qualifying R&D Expenditure / Total Expenditure × IP Income. Eigene + an unverbundene Dritte outsourced R&D zählt.",
    substanceRequirement: [
      "Lokale Mitarbeiter mit R&D-Aktivität",
      "Lokales Büro",
      "Buchhaltung trennt IP-Income vom Standard-Income",
    ],
    rdDocumentation: [
      "Detail-R&D-Tracking pro IP-Asset",
      "IP-Registrierung beim Hungarian Intellectual Property Office (HIPO)",
      "Audited Accounts",
    ],
    pros: [
      "Gesamt-KSt 9 % ist EU-niedrigster — auch ohne IP-Box günstig",
      "IP-Box reduziert weiter auf 4,5 %",
      "Niedrige Setup-Kosten (~5.000-10.000 €)",
      "EU-Mitglied",
      "DBA-DE mit 0 % Royalty-Quellensteuer",
    ],
    cons: [
      "Lokale Sprache (Ungarisch) für Behördengänge",
      "R&D-Tracking scharf geprüft",
      "Politische Volatilität in Ungarn (EU-Konflikte, Sanktions-Risiken)",
      "Geringe deutschsprachige Anwalts-/Steuerberater-Verfügbarkeit",
      "AStG-Risiko mittel — niedriger Satz triggert FA-Aufmerksamkeit",
    ],
    dbaNote:
      "DBA-DE 2011, 0 % Quellensteuer auf Royalties bei Beneficial Owner. AStG-Risiko bei Mailbox-Setup hoch. Aktive R&D-Aktivität nötig für Befreiung.",
    cfcRisk: "Mittel",
    setupComplexity: "Mittel",
    minRoyaltiesEur: 100000,
    setupCostEur: "5.000-10.000 €",
    runningCostEur: "3.000-8.000 €/Jahr",
    fitForGermans: "Mittel",
    officialUrl: "https://nav.gov.hu",
  },
  {
    slug: "polen",
    country: "Polen",
    flag: "🇵🇱",
    regimeName: "IP-Box Polen — 5 % Steuersatz",
    standardKSt: 19,
    effectiveRate: 5,
    mechanism:
      "Spezial-Steuersatz 5 % auf qualifizierte IP-Einkünfte (statt 19 % Standard-KSt bzw. 9 % Small-Company-KSt)",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Utility Models",
      "Urheberrecht am Computerprogramm (keine Registrierung nötig)",
      "Pflanzenzucht-Rechte",
      "Topographien Halbleiter",
      "Orphan Drug Designations",
    ],
    nexusRequirement:
      "Modifizierter Nexus seit 2019. Qualifying-R&D-Expenses / Total × IP-Income. Eigene Aktivität + outsourced an Dritte zählt.",
    substanceRequirement: [
      "F&E-Aktivität in Polen Pflicht",
      "Lokale Mitarbeiter (mindestens 1 R&D-relevant)",
      "Polnische Buchhaltung",
      "IP-Box-Election im Steuer-Return Pflicht",
    ],
    rdDocumentation: [
      "Detail-R&D-Tracking pro IP-Asset (B+R-Records)",
      "Nachweis der eigenen Entwicklung des Programms im Rahmen der B+R-Tätigkeit",
      "Hours-Tracking pro Software-Entwickler",
      "B+R-Tax-Relief parallel nutzen für extra Abzug",
    ],
    pros: [
      "5 % effektiver Satz für Software (auch ohne Patent — Urheberrecht am Programm reicht)",
      "Software-Industry-Hub (DE-Nähe)",
      "Lower Setup-Kosten als CY/MT (~5.000-10.000 €)",
      "B+R-Steuer-Relief PARALLEL nutzbar (zusätzlich Abzug)",
      "EU-Mitglied + DBA-DE mit 5 % Quellensteuer Royalties",
    ],
    cons: [
      "Sprache Polnisch für FA-Kommunikation",
      "DBA-DE: 5 % Quellensteuer Royalties (anders als CY/IE/HU mit 0 %)",
      "Substanz-Test seit 2022 verschärft",
      "Software-Copyright-Registrierung bürokratisch",
      "AStG-Risiko mittel",
    ],
    dbaNote:
      "DBA-DE 2003, 5 % Quellensteuer auf Royalties (höher als andere EU-Boxes). AStG-Risiko bei reinem Mailbox-Setup. Mit echter R&D-Aktivität in Polen: aktiv.",
    cfcRisk: "Mittel",
    setupComplexity: "Mittel",
    minRoyaltiesEur: 100000,
    setupCostEur: "5.000-10.000 €",
    runningCostEur: "3.000-7.000 €/Jahr",
    fitForGermans: "Gut",
    officialUrl: "https://www.podatki.gov.pl",
  },
  {
    slug: "luxemburg",
    country: "Luxemburg",
    flag: "🇱🇺",
    regimeName: "Luxemburg IP-Regime (Art. 50ter LIR)",
    standardKSt: 23.87,
    effectiveRate: 4.77,
    mechanism:
      "80 % der qualifizierten Netto-IP-Einkünfte sind befreit → effektiv ~4,77 % (23,87 % × 20 %). Inkl. kombinierter Gewerbesteuer Luxembourg-City",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Utility Models",
      "Software (urheberrechtlich geschützt)",
      "Orphan Drug Designations",
      "Pflanzenzucht-Rechte",
    ],
    nexusRequirement:
      "Modifizierter Nexus-Approach seit 2018 (post-BEPS, ersetzte altes Patent-Box-Regime). Qualifying-Spend / Total × IP-Income.",
    substanceRequirement: [
      "Substanz-Test scharf seit 2018",
      "Lokale R&D-Mitarbeiter",
      "Effektive Geschäftsleitung in LU",
      "Audited Accounts",
    ],
    rdDocumentation: [
      "Detail-Tracking pro IP-Asset",
      "Audit-Pflicht jährlich",
      "Spend-Allocation Documentation",
      "Patent-Registrierung dokumentieren",
    ],
    pros: [
      "Sehr seriöse Jurisdiktion (Big-4-CPAs, deutschsprachige Berater)",
      "EU-Mitglied + DBA-DE (Royalty-Quellensteuer höchstens 5 %, 0 % nach § 50g EStG)",
      "Mutter-Tochter-RL für Holdings",
      "Stabile Politik + Reputations-Vorteil",
      "Software auch ohne Patent qualifiziert",
    ],
    cons: [
      "Höherer effektiver Satz (4,77 %) als CY/MT/HU/BE",
      "Setup-Kosten 25.000-50.000 € (Premium-Jurisdiktion)",
      "Hohe lokale Substanz-Anforderung",
      "Pillar-2-Anwendung bei Großkonzernen",
      "Compliance-Costs jährlich 15.000-30.000 €",
    ],
    dbaNote:
      "DBA-DE 2012: Quellensteuer auf Royalties höchstens 5 % (Art. 12 Abs. 2), 0 % nur zwischen verbundenen Unternehmen auf Antrag (§ 50g EStG). AStG-Risiko niedrig bei aktiver IP-Lizenzierung mit Substanz.",
    cfcRisk: "Niedrig",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 1000000,
    setupCostEur: "25.000-50.000 €",
    runningCostEur: "15.000-30.000 €/Jahr",
    fitForGermans: "Gut",
    officialUrl: "https://impotsdirects.public.lu",
  },
  {
    slug: "schweiz",
    country: "Schweiz",
    flag: "🇨🇭",
    regimeName: "CH Patent Box (kantonal, post-STAF 2020)",
    // Federal CIT 8,5 %, Kantonale/kommunale Steuern kommen oben drauf. Patent-Box senkt die
    // Kantonal-Bemessung um bis zu 90 %, aber Federal bleibt voll. Realistisch effektiv ~10–13 %
    // (ZG ~9–10 %, ZH ~11–12 %, GE höher). Wert spiegelt den Mittelwert.
    standardKSt: 14.6,
    effectiveRate: 11,
    mechanism:
      "Bis zu 90 % Befreiung der qualifizierten Patent-Einkünfte auf KANTONALER Ebene (Federal CIT 8,5 % bleibt voll). Effektive Sätze: grob 9–13 % je nach Kanton + Gemeinde (Schätzung, eine amtliche Übersicht der Patentbox-Sätze gibt es nicht).",
    qualifyingIncome: [
      "Patente + Patentanmeldungen",
      "Vergleichbare Schutzrechte (Software-Patente, Sortenrechte)",
      "Mit Patent verbundene Lizenzeinnahmen + Veräußerungsgewinne",
    ],
    nexusRequirement:
      "BEPS-konformer Nexus. Qualifying-Spend in CH / Total × IP-Income. Anteil F&E in CH muss substantiell sein.",
    substanceRequirement: [
      "F&E-Aktivität in der Schweiz (mind. signifikanter Anteil)",
      "Lokale R&D-Mitarbeiter",
      "Schweizer Buchhaltung (Audit-Pflicht ab gewisser Grösse)",
      "Effective Place of Management in CH",
    ],
    rdDocumentation: [
      "Detail-Tracking R&D-Spend pro Patent",
      "Patent-Registrierung beim IGE (Eidgenössisches Institut für Geistiges Eigentum)",
      "Spend-Allocation für Nexus-Berechnung",
      "Tax-Ruling mit Kanton empfohlen",
    ],
    pros: [
      "Sehr seriöse Jurisdiktion + Reputations-Vorteil",
      "Politische Stabilität + niedrige Risiken",
      "Pillar 2 gilt auch in der Schweiz (Ergänzungssteuer seit 2024, nur Gruppen ab 750 Mio. € Umsatz)",
      "Tax-Ruling-System gibt Vorab-Sicherheit",
      "Hohe Lebensqualität + Standort-Attraktivität",
    ],
    cons: [
      "Höchster effektiver Satz unter Top-IP-Boxes (grob 9-13 % je nach Kanton, Schätzung — Federal 8,5 % bleibt voll, Patent-Box wirkt nur kantonal)",
      "Setup laut Schätzung 30.000-60.000 € + sehr hohe Compliance-Kosten",
      "Nicht-EU → keine Mutter-Tochter-RL (Lizenzgebühren zwischen DE und CH sind aber nach Art. 12 DBA DE–CH quellensteuerfrei)",
      "Substanz-Anforderung sehr scharf",
      "Lokale Anwälte teurer als EU",
    ],
    dbaNote:
      "DBA-DE 2010 (Update 2023), 0 % Quellensteuer auf Royalties bei Beneficial Owner + ggf. Limitation-on-Benefits-Klausel. Wegzugsbesteuerung §6 AStG bei Wegzug aus DE: Steuer auf Antrag in sieben Jahresraten, in der Regel gegen Sicherheitsleistung (§ 6 Abs. 4 AStG), unabhängig vom Zielstaat. AStG: Liegt die Belastung mit Patentbox unter 15 % (§ 8 Abs. 5 AStG), werden passive Lizenzeinkünfte einer von Deutschland aus beherrschten CH-Gesellschaft hinzugerechnet. Den Substanznachweis nach § 8 Abs. 2 AStG gibt es nur für EU/EWR-Gesellschaften, für die Schweiz nicht (§ 8 Abs. 3 AStG).",
    cfcRisk: "Hoch",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 1500000,
    setupCostEur: "30.000-60.000 € (Schätzung)",
    runningCostEur: "20.000-40.000 €/Jahr (Schätzung)",
    fitForGermans: "Gut",
    officialUrl: "https://www.estv.admin.ch",
  },
  {
    slug: "belgien",
    country: "Belgien",
    flag: "🇧🇪",
    regimeName: "Innovation Income Deduction (IID)",
    standardKSt: 25,
    effectiveRate: 3.75,
    mechanism: "85 %-Abzug der qualifizierten Innovations-Einkünfte → 25 % × 15 % = 3,75 % effektiv",
    qualifyingIncome: [
      "Patente + ergänzende Schutzzertifikate",
      "Software-Copyrights (registriert)",
      "Orphan Drug Designations",
      "Pflanzenzucht-Rechte",
      "Daten- und Marktexklusivitäts-Rechte",
    ],
    nexusRequirement:
      "BEPS-konformer Nexus seit 2017. Qualifying-Spend in Belgien / Total × IP-Income. Outsourced R&D an unverbundene Dritte zählt.",
    substanceRequirement: [
      "F&E in Belgien Pflicht",
      "Lokale R&D-Mitarbeiter",
      "Buchhaltung trennt Innovation-Income",
      "BELSPO-/IRPI-Registrierung empfohlen",
    ],
    rdDocumentation: [
      "Detail-Tracking R&D-Spend pro IP-Asset",
      "Software-Copyright-Registrierung",
      "BELSPO-Forschungsförderungs-Anträge unterstützen Dokumentation",
      "Nexus-Berechnung jährlich",
    ],
    pros: [
      "Niedriger effektiver Satz (3,75 %)",
      "Software ohne Patent qualifiziert",
      "EU-Mitglied + Mutter-Tochter-RL",
      "DBA-DE mit 0 % Royalty-Quellensteuer",
      "Nicht-genutztes IID kann unbegrenzt vorgetragen werden",
    ],
    cons: [
      "Substanz scharf geprüft seit 2018",
      "Setup 15.000-30.000 €",
      "Französische/Niederländische Sprache für lokale Behörden",
      "Bürokratie höher als CY/PL",
      "Compliance-Costs 10.000-20.000 €/Jahr",
    ],
    dbaNote:
      "DBA-DE vom 11.04.1967 (Zusatzabkommen 2002), 0 % Quellensteuer auf Royalties (Art. 12 Abs. 1). AStG-Risiko niedrig bei aktiver R&D-Substanz.",
    cfcRisk: "Niedrig",
    setupComplexity: "Komplex",
    minRoyaltiesEur: 500000,
    setupCostEur: "15.000-30.000 €",
    runningCostEur: "10.000-20.000 €/Jahr",
    fitForGermans: "Mittel",
    officialUrl: "https://finance.belgium.be",
  },
];
