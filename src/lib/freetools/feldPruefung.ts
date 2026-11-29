import type { FieldDef, ToolData } from "./types";

/**
 * Fehlertext für ein sichtbares Feld oder null (FreeToolWizard.validateStep).
 * Pflichtfelder: nicht leer. Danach die optionale Feldprüfung `pruefe` (z. B. echtes Datum),
 * damit ungültige Eingaben nicht still im Ergebnis fehlen.
 */
export function feldFehler(field: FieldDef, data: ToolData): string | null {
  const v = data[field.name];
  if (field.required) {
    const empty = field.type === "checkbox" ? v !== true : !(typeof v === "string" && v.trim());
    if (empty) return `„${field.label}" wird benötigt.`;
  }
  if (field.pruefe && typeof v === "string" && v.trim()) return field.pruefe(v, data);
  return null;
}
