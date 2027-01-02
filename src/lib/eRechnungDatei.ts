// Datei → gelesene E-Rechnung, im Browser und ohne Upload.
// Nimmt XML (XRechnung, CII/UBL) und PDF mit eingebetteter XML (ZUGFeRD/Factur-X).
// Entschieden wird am Inhalt, nicht an der Endung: Mailprogramme benennen Anhänge gern um.

import { ErFehler, leseERechnung, type ErRechnung } from "@/lib/eRechnungLesen";
import { profilAus } from "@/lib/pdfRechnungLesen";
import type { PdfInhalt } from "@/lib/pdfText";

export type ErAnhang = { name: string; beschreibung: string; inhalt: Uint8Array };
export type GeleseneDatei = {
  r: ErRechnung;
  /** Gesetzt, wenn die XML aus einem PDF stammt. */
  ausPdf?: { profil: string; eRechnung: boolean };
  anhaenge: ErAnhang[];
};

/** PDF ohne lesbare Rechnungs-XML: die Seite bietet dafür den Umwandler an. */
export class KeineXmlImPdf extends ErFehler {}

const istPdf = (b: Uint8Array) => new TextDecoder("latin1").decode(b.subarray(0, 1024)).includes("%PDF-");

/** XML-Bytes in Text: BOM zuerst, dann die Angabe im XML-Kopf, sonst UTF-8. */
export function xmlText(b: Uint8Array): string {
  if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b);
  if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b);
  const kopf = new TextDecoder("latin1").decode(b.subarray(0, 200));
  const name = /^\s*<\?xml[^>]*encoding=["']([\w.-]+)["']/i.exec(kopf)?.[1] ?? "utf-8";
  try {
    return new TextDecoder(name).decode(b);
  } catch {
    return new TextDecoder().decode(b);
  }
}

/** Anlagen in der XML, z. B. Stundennachweise (BG-24): CII AttachmentBinaryObject, UBL EmbeddedDocumentBinaryObject. */
export function anhaengeAusXml(xml: string): ErAnhang[] {
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const liste: ErAnhang[] = [];
  for (const el of Array.from(doc.getElementsByTagName("*"))) {
    if (el.localName !== "AttachmentBinaryObject" && el.localName !== "EmbeddedDocumentBinaryObject") continue;
    try {
      const roh = atob((el.textContent ?? "").replace(/\s/g, ""));
      if (!roh) continue;
      const beleg = el.localName === "AttachmentBinaryObject" ? el.parentElement : el.parentElement?.parentElement;
      const beschreibung = Array.from(beleg?.children ?? []).find((c) => c.localName === "Name" || c.localName === "DocumentDescription");
      liste.push({
        name: (el.getAttribute("filename") || `anhang-${liste.length + 1}`).replace(/[^\w.\-äöüÄÖÜß ]+/g, "_"),
        beschreibung: (beschreibung?.textContent ?? "").trim(),
        inhalt: Uint8Array.from(roh, (z) => z.charCodeAt(0)),
      });
    } catch {
      // Ein beschädigter Anhang darf die Rechnung nicht unlesbar machen.
      liste.push({ name: el.getAttribute("filename") || "Anhang", beschreibung: "beschädigt, nicht lesbar", inhalt: new Uint8Array() });
    }
  }
  return liste;
}

const lese = (xml: string): ErRechnung => {
  if (/<(?:\w+:)?CrossIndustryDocument[\s>]/.test(xml)) {
    throw new ErFehler("Das ist ZUGFeRD 1.0. Dieses alte Format liest das Tool nicht; als E-Rechnung zählt ZUGFeRD erst ab Version 2.0.1. Bitte den Absender um eine aktuelle Fassung.");
  }
  return leseERechnung(xml);
};

/** Standardnamen zuerst (ZUGFeRD/Factur-X), danach jede andere XML im PDF. */
const RANG = ["factur-x.xml", "xrechnung.xml", "zugferd-invoice.xml"];
const rang = (name: string) => {
  const i = RANG.indexOf(name.toLowerCase());
  return i < 0 ? RANG.length : i;
};

export async function leseDatei(daten: ArrayBuffer, pdfLesen: (d: ArrayBuffer) => Promise<PdfInhalt>): Promise<GeleseneDatei> {
  const bytes = new Uint8Array(daten);
  if (!istPdf(bytes)) {
    const xml = xmlText(bytes);
    return { r: lese(xml), anhaenge: anhaengeAusXml(xml) };
  }
  let pdf: PdfInhalt;
  try {
    pdf = await pdfLesen(daten.slice(0));
  } catch {
    throw new ErFehler("Die PDF-Datei ließ sich nicht öffnen. Ist sie mit einem Passwort geschützt oder beschädigt?");
  }
  const xmls = pdf.anhaenge.filter((a) => /\.xml$/i.test(a.name)).sort((a, b) => rang(a.name) - rang(b.name));
  let fehler: unknown;
  for (const a of xmls) {
    try {
      const xml = xmlText(a.inhalt);
      const r = lese(xml);
      const p = profilAus(r.spezifikation);
      return { r, ausPdf: { profil: p.name, eRechnung: p.eRechnung }, anhaenge: anhaengeAusXml(xml) };
    } catch (e) {
      fehler ??= e;
    }
  }
  if (fehler instanceof ErFehler) throw fehler;
  throw new KeineXmlImPdf("In diesem PDF steckt keine Rechnungs-XML. Es ist also keine E-Rechnung; du kannst es ganz normal als PDF lesen.");
}
