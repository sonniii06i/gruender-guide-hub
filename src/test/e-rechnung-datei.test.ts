import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";
import { KeineXmlImPdf, anhaengeAusXml, leseDatei, xmlText } from "@/lib/eRechnungDatei";
import { ErFehler, einheitName } from "@/lib/eRechnungLesen";
import type { PdfInhalt } from "@/lib/pdfText";

const fix = (f: string) => readFileSync(join(__dirname, "fixtures/xrechnung", f));
const puffer = (b: Uint8Array | string): ArrayBuffer => {
  const u = typeof b === "string" ? new TextEncoder().encode(b) : b;
  return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;
};
const pdf = (anhaenge: PdfInhalt["anhaenge"]) => async (): Promise<PdfInhalt> => ({ teile: [], seitenBreite: 595, seiten: 1, anhaenge });
const nie = async (): Promise<PdfInhalt> => { throw new Error("PDF-Leser darf hier nicht laufen"); };
const PDF = puffer("%PDF-1.7\n");
const cii = new Uint8Array(fix("01.01a-INVOICE_uncefact.xml"));

describe("leseDatei", () => {
  it("liest XML in CII und UBL ohne den PDF-Leser", async () => {
    for (const f of ["01.01a-INVOICE_uncefact.xml", "01.01a-INVOICE_ubl.xml"]) {
      const g = await leseDatei(puffer(new Uint8Array(fix(f))), nie);
      expect(g.r.nummer).not.toBe("");
      expect(g.ausPdf).toBeUndefined();
    }
  });
  it("liest die XML aus einem ZUGFeRD-PDF und nimmt den Standardnamen zuerst", async () => {
    const g = await leseDatei(PDF, pdf([{ name: "a.xml", inhalt: new TextEncoder().encode("<x/>") }, { name: "factur-x.xml", inhalt: cii }]));
    expect(g.r.summen.brutto).toBeGreaterThan(0);
    expect(g.ausPdf?.eRechnung).toBe(true);
  });
  it("kennzeichnet das Profil MINIMUM als keine E-Rechnung", async () => {
    const min = xmlText(cii).replace(/urn:cen\.eu:en16931[^<]*/, "urn:factur-x.eu:1p0:minimum");
    const g = await leseDatei(PDF, pdf([{ name: "factur-x.xml", inhalt: new TextEncoder().encode(min) }]));
    expect(g.ausPdf).toEqual({ profil: "ZUGFeRD MINIMUM", eRechnung: false });
  });
  it("benennt PDF ohne XML, geschütztes PDF und ZUGFeRD 1.0 getrennt", async () => {
    await expect(leseDatei(PDF, pdf([]))).rejects.toBeInstanceOf(KeineXmlImPdf);
    const zu = leseDatei(PDF, nie);
    await expect(zu).rejects.toThrow(/Passwort/);
    await expect(zu).rejects.not.toBeInstanceOf(KeineXmlImPdf);
    await expect(leseDatei(puffer('<rsm:CrossIndustryDocument xmlns:rsm="x"/>'), nie)).rejects.toThrow(/ZUGFeRD 1\.0/);
    await expect(leseDatei(puffer("kein xml"), nie)).rejects.toBeInstanceOf(ErFehler);
  });
});

describe("Zeichensatz, Anhänge, Einheiten", () => {
  it("beachtet die Zeichensatz-Angabe im XML-Kopf", () => {
    const t = '<?xml version="1.0" encoding="ISO-8859-1"?><a>Müller</a>';
    expect(xmlText(Uint8Array.from(t, (z) => z.charCodeAt(0)))).toContain("Müller");
  });
  it("findet Anhänge in CII und UBL, auch beschädigte", () => {
    const c = anhaengeAusXml('<d xmlns:r="r"><r:AdditionalReferencedDocument><r:Name>Stunden</r:Name><r:AttachmentBinaryObject mimeCode="text/csv" filename="../st<>.csv">SGFsbG8=</r:AttachmentBinaryObject></r:AdditionalReferencedDocument></d>'.replace("<>", ""));
    expect(c).toHaveLength(1);
    expect(c[0].name).not.toContain("/");
    expect(c[0].beschreibung).toBe("Stunden");
    expect(new TextDecoder().decode(c[0].inhalt)).toBe("Hallo");
    const u = anhaengeAusXml('<d><Ref><DocumentDescription>Plan</DocumentDescription><Attachment><EmbeddedDocumentBinaryObject filename="p.pdf">@@</EmbeddedDocumentBinaryObject></Attachment></Ref></d>');
    expect(u[0].beschreibung).toContain("beschädigt");
  });
  it("übersetzt Einheitencodes und lässt unbekannte stehen", () => {
    expect(einheitName("HUR")).toBe("Std.");
    expect(einheitName("XYZ")).toBe("XYZ");
  });
});
