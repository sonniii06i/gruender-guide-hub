import { describe, expect, it } from "vitest";
import { PLAYBOOKS } from "@/data/playbooks";
import {
  GUIDE_FREISCHALTUNG,
  GRUENDUNGS_SLUGS,
  freischaltungUebersicht,
  guideRegelFuer,
  neuFreigeschaltetNach,
  pruefeGuideFreischaltung,
  type FreischaltungKontext,
} from "@/lib/guideFreischaltung";

const PLAYBOOK_SLUGS = new Set(PLAYBOOKS.map((p) => p.slug));

describe("Guide-Freischaltung: Vollständigkeit & DAG-Integrität", () => {
  it("jedes Playbook in PLAYBOOKS hat genau eine Freischalt-Regel und keine verwaisten Einträge", () => {
    for (const pb of PLAYBOOKS) {
      expect(GUIDE_FREISCHALTUNG[pb.slug], `Regel fehlt für ${pb.slug}`).toBeDefined();
    }
    for (const slug of Object.keys(GUIDE_FREISCHALTUNG)) {
      expect(PLAYBOOK_SLUGS.has(slug), `Unbekannter Slug in GUIDE_FREISCHALTUNG: ${slug}`).toBe(true);
    }
    expect(Object.keys(GUIDE_FREISCHALTUNG).length).toBe(PLAYBOOKS.length);
  });

  it("alle in Voraussetzungen genannten Slugs existieren in PLAYBOOKS", () => {
    for (const slug of GRUENDUNGS_SLUGS) {
      expect(PLAYBOOK_SLUGS.has(slug), `Gründungs-Slug ${slug}`).toBe(true);
    }
    for (const [slug, regel] of Object.entries(GUIDE_FREISCHALTUNG)) {
      for (const v of regel.voraussetzungen) {
        if (v.art === "guide") {
          expect(PLAYBOOK_SLUGS.has(v.slug), `Unbekannte Voraussetzung ${v.slug} bei ${slug}`).toBe(true);
          expect(v.slug, `Selbst-Abhängigkeit bei ${slug}`).not.toBe(slug);
        } else if (v.art === "einer_von") {
          expect(v.slugs.length, `Leere Auswahl bei ${slug}`).toBeGreaterThan(0);
          for (const s of v.slugs) {
            expect(PLAYBOOK_SLUGS.has(s), `Unbekannte Auswahl ${s} bei ${slug}`).toBe(true);
            expect(s, `Selbst-Abhängigkeit bei ${slug}`).not.toBe(slug);
          }
        }
      }
    }
  });

  it("alle 81 Guides sind ohne Zyklen schrittweise ab Stufe 1 freischaltbar", () => {
    const erledigt = new Set<string>();
    const kontext = (): FreischaltungKontext => ({
      profil: { founder_stage: "idea", legal_form: "unsure", business_model: "amazon_fba" },
      erledigteGuides: erledigt,
    });

    // Fixpunkt-Iteration: jede Runde schließen wir alle aktuell freigeschalteten Guides ab.
    for (let runde = 0; runde < 10; runde++) {
      let neu = 0;
      for (const pb of PLAYBOOKS) {
        if (erledigt.has(pb.slug)) continue;
        if (pruefeGuideFreischaltung(pb.slug, kontext()).freigeschaltet) {
          erledigt.add(pb.slug);
          neu++;
        }
      }
      if (neu === 0) break;
    }

    const unerreichbar = PLAYBOOKS.filter((p) => !erledigt.has(p.slug)).map((p) => p.slug);
    expect(unerreichbar, "Alle Guides müssen erreichbar sein").toEqual([]);
  });

  it("jeder gesperrte Guide liefert immer einen tatsächlich freien Einstiegs-Guide", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "amazon_fba" },
      erledigteGuides: [],
    };
    for (const pb of PLAYBOOKS) {
      const st = pruefeGuideFreischaltung(pb.slug, kontext);
      if (!st.freigeschaltet) {
        expect(st.naechsterFreierGuide, `Kein freier Einstieg für ${pb.slug}`).not.toBeNull();
        const einstiegStatus = pruefeGuideFreischaltung(st.naechsterFreierGuide!.slug, kontext);
        expect(
          einstiegStatus.freigeschaltet,
          `Empfohlener Einstieg ${st.naechsterFreierGuide!.slug} für ${pb.slug} muss frei sein`,
        ).toBe(true);
      }
    }
  });
});

describe("Guide-Freischaltung: Reihenfolge & Onboarding-Status", () => {
  it("Neugründer (Einzelunternehmen + Amazon FBA): Gründung frei, Amazon-Konto & FBA gesperrt", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "amazon_fba" },
      erledigteGuides: [],
    };

    expect(pruefeGuideFreischaltung("einzelunternehmen-gruendung", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("foerderung-stipendium", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("kleinunternehmer", kontext).freigeschaltet).toBe(true);

    const amazonKonto = pruefeGuideFreischaltung("amazon-verkaeuferkonto-setup", kontext);
    expect(amazonKonto.freigeschaltet).toBe(false);
    expect(amazonKonto.statusAnpassbar).toBe(true);
    expect(amazonKonto.naechsterFreierGuide?.slug).toBe("einzelunternehmen-gruendung");
    expect(amazonKonto.kurzGrund).toContain("Einzelunternehmen gründen");

    // Pan-EU FBA (Stufe 5) verweist direkt auf den ersten freien Schritt (Einzelunternehmen gründen).
    const panEu = pruefeGuideFreischaltung("pan-eu-fba", kontext);
    expect(panEu.freigeschaltet).toBe(false);
    expect(panEu.stufe).toBe(5);
    expect(panEu.naechsterFreierGuide?.slug).toBe("einzelunternehmen-gruendung");
  });

  it("Amazon-Kette schaltet sauber Schritt für Schritt frei", () => {
    const profil = { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "amazon_fba" };

    // 1. Nach Abschluss von Einzelunternehmen gründen: Amazon-Konto, Marke & Buchhaltung frei; FBA/Produkt/Brand-Registry noch gesperrt
    const nachGruendung: FreischaltungKontext = {
      profil,
      erledigteGuides: ["einzelunternehmen-gruendung"],
    };
    expect(pruefeGuideFreischaltung("amazon-verkaeuferkonto-setup", nachGruendung).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("marke-anmelden", nachGruendung).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("buchhaltung-setup", nachGruendung).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("amazon-fba-launch", nachGruendung).freigeschaltet).toBe(false);
    expect(pruefeGuideFreischaltung("amazon-produkt-anlegen", nachGruendung).freigeschaltet).toBe(false);
    expect(pruefeGuideFreischaltung("amazon-brand-registry", nachGruendung).freigeschaltet).toBe(false);
    expect(
      pruefeGuideFreischaltung("amazon-fba-launch", nachGruendung).naechsterFreierGuide?.slug,
    ).toBe("amazon-verkaeuferkonto-setup");

    // 2. Nach Abschluss von Amazon-Verkäuferkonto: FBA-Launch, Produkt anlegen, Reseller, OSS, GPSR frei; Brand-Registry braucht noch Marke
    const nachKonto: FreischaltungKontext = {
      profil,
      erledigteGuides: ["einzelunternehmen-gruendung", "amazon-verkaeuferkonto-setup"],
    };
    expect(pruefeGuideFreischaltung("amazon-fba-launch", nachKonto).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("amazon-produkt-anlegen", nachKonto).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("reseller-marketplace-setup", nachKonto).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("oss-anmeldung", nachKonto).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("amazon-brand-registry", nachKonto).freigeschaltet).toBe(false);
    expect(
      pruefeGuideFreischaltung("amazon-brand-registry", nachKonto).naechsterFreierGuide?.slug,
    ).toBe("marke-anmelden");

    // 3. Nach Marke anmelden: Brand Registry frei, Transparency noch gesperrt
    const nachMarke: FreischaltungKontext = {
      profil,
      erledigteGuides: ["einzelunternehmen-gruendung", "amazon-verkaeuferkonto-setup", "marke-anmelden"],
    };
    expect(pruefeGuideFreischaltung("amazon-brand-registry", nachMarke).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("amazon-transparency", nachMarke).freigeschaltet).toBe(false);

    // 4. Nach Brand Registry + FBA + OSS: Transparency & Pan-EU frei
    const nachSkalierung: FreischaltungKontext = {
      profil,
      erledigteGuides: [
        "einzelunternehmen-gruendung",
        "amazon-verkaeuferkonto-setup",
        "marke-anmelden",
        "amazon-brand-registry",
        "amazon-fba-launch",
        "oss-anmeldung",
      ],
    };
    expect(pruefeGuideFreischaltung("amazon-transparency", nachSkalierung).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("pan-eu-fba", nachSkalierung).freigeschaltet).toBe(true);
  });

  it("bestehender Einzelunternehmer (running): Stufe 2 direkt frei, Kapitalgesellschaft & Stufe 3+ gesperrt", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "running", legal_form: "einzelunternehmen", business_model: "amazon_fba" },
      erledigteGuides: [],
    };

    // Stufe 2 sofort offen ohne Gründungs-Guide
    expect(pruefeGuideFreischaltung("amazon-verkaeuferkonto-setup", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("buchhaltung-setup", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("shopify-launch", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("marke-anmelden", kontext).freigeschaltet).toBe(true);

    // Kapitalgesellschafts-Guides bleiben für Einzelunternehmer gesperrt
    const holding = pruefeGuideFreischaltung("holding", kontext);
    expect(holding.freigeschaltet).toBe(false);
    expect(holding.naechsterFreierGuide?.slug).toBe("gmbh-gruendung");
    expect(pruefeGuideFreischaltung("wegzugsbesteuerung", kontext).freigeschaltet).toBe(false);

    // Aufeinanderfolgende Kurse (Stufe 3+) bleiben auch bei running gesperrt
    expect(pruefeGuideFreischaltung("amazon-fba-launch", kontext).freigeschaltet).toBe(false);
    expect(pruefeGuideFreischaltung("cashflow-forecasting", kontext).freigeschaltet).toBe(false);
    expect(pruefeGuideFreischaltung("hiring-festanstellung", kontext).freigeschaltet).toBe(false);
  });

  it("bestehender GmbH-Gründer (running + gmbh): Holding & Wegzug sofort frei, VC & Exit erst nach Cashflow", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "running", legal_form: "gmbh", business_model: "saas" },
      erledigteGuides: [],
    };

    expect(pruefeGuideFreischaltung("holding", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("immobilien-gmbh", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("wegzugsbesteuerung", kontext).freigeschaltet).toBe(true);
    expect(pruefeGuideFreischaltung("b2b-saas-spezifika", kontext).freigeschaltet).toBe(true);

    const vc = pruefeGuideFreischaltung("vc-pitch-deck", kontext);
    expect(vc.freigeschaltet).toBe(false);
    expect(vc.naechsterFreierGuide?.slug).toBe("buchhaltung-setup");
  });

  it("bestehender US-LLC-Gründer (running + us_llc): US-Accounts sofort frei", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "running", legal_form: "us_llc", business_model: "saas" },
      erledigteGuides: [],
    };
    expect(pruefeGuideFreischaltung("us-accounts-deutscher", kontext).freigeschaltet).toBe(true);
  });

  it("Bestandsschutz: bereits gestartete Guides bleiben immer offen", () => {
    const kontext: FreischaltungKontext = {
      profil: { founder_stage: "idea", legal_form: "einzelunternehmen" },
      erledigteGuides: [],
      gestarteteGuides: ["amazon-fba-launch"],
    };
    const st = pruefeGuideFreischaltung("amazon-fba-launch", kontext);
    expect(st.freigeschaltet).toBe(true);
    expect(st.bestandsschutz).toBe(true);
  });

  it("neuFreigeschaltetNach priorisiert Folgekurse nach Onboarding-Geschäftsmodell", () => {
    const amazonNeu = neuFreigeschaltetNach("einzelunternehmen-gruendung", {
      profil: { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "amazon_fba" },
      erledigteGuides: ["einzelunternehmen-gruendung"],
    });
    expect(amazonNeu[0]?.slug).toBe("amazon-verkaeuferkonto-setup");

    const shopifyNeu = neuFreigeschaltetNach("einzelunternehmen-gruendung", {
      profil: { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "shopify" },
      erledigteGuides: ["einzelunternehmen-gruendung"],
    });
    expect(shopifyNeu[0]?.slug).toBe("shopify-launch");

    const creatorNeu = neuFreigeschaltetNach("einzelunternehmen-gruendung", {
      profil: { founder_stage: "ready", legal_form: "einzelunternehmen", business_model: "creator" },
      erledigteGuides: ["einzelunternehmen-gruendung"],
    });
    expect(creatorNeu[0]?.slug).toBe("creator-setup");
  });

  it("Übersicht zählt konsistent gesamt = freigeschaltet + gesperrt", () => {
    const neu = freischaltungUebersicht({
      profil: { founder_stage: "idea", legal_form: "unsure" },
      erledigteGuides: [],
    });
    const aktiv = freischaltungUebersicht({
      profil: { founder_stage: "running", legal_form: "einzelunternehmen" },
      erledigteGuides: [],
    });
    expect(neu.gesamt).toBe(PLAYBOOKS.length);
    expect(neu.freigeschaltet + neu.gesperrt).toBe(neu.gesamt);
    expect(neu.gesperrt).toBeGreaterThan(50);
    expect(aktiv.freigeschaltet).toBeGreaterThan(neu.freigeschaltet);
    expect(aktiv.gesperrt).toBeGreaterThan(30);
    expect(guideRegelFuer("amazon-verkaeuferkonto-setup").stufe).toBe(2);
  });
});
