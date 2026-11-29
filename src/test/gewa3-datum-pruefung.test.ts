import { describe, expect, it } from "vitest";
import { gewerbeAbmeldenConfig } from "@/lib/freetools/gewerbe-abmelden";
import { feldFehler } from "@/lib/freetools/feldPruefung";
import { gewa3Felder } from "@/lib/gewa3";

// Code-Wächter 29.11.2026: Das Pflichtfeld „Datum der Aufgabe“ war Freitext und wurde nur auf
// „nicht leer“ geprüft. „31.02.2026“ oder „1.1.26“ liefen durch; Feld 20 im GewA 3 und die
// Fristzeilen im Fahrplan fehlten danach still (datumLesen → null).
const datumFeld = gewerbeAbmeldenConfig.steps.flatMap((s) => s.fields).find((f) => f.name === "datum")!;
const basis = { anlass: "aufgabe" };

describe("GewA 3: Datum der Aufgabe wird vor dem Weiter geprüft", () => {
  it.each(["31.02.2026", "1.1.26", "morgen", "2026-13-01"])("lehnt %s ab", (wert) => {
    expect(feldFehler(datumFeld, { ...basis, datum: wert })).toMatch(/gültiges Datum/);
  });

  it.each(["31.01.2026", "1.2.2026", "2026-03-15"])("nimmt %s an und füllt Feld 20", (wert) => {
    expect(feldFehler(datumFeld, { ...basis, datum: wert })).toBeNull();
    expect(gewa3Felder({ ...basis, datum: wert }).text.f20_datum_aufgabe).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
  });

  it("leeres Pflichtfeld meldet weiter „wird benötigt“", () => {
    expect(feldFehler(datumFeld, { ...basis, datum: "  " })).toMatch(/wird benötigt/);
  });
});
