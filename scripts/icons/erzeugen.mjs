#!/usr/bin/env node
// Erzeugt die Icon-Dateien der Oberfläche aus den installierten Phosphor-Definitionen (@phosphor-icons/react, MIT).
//   node scripts/icons/erzeugen.mjs
// Je Phosphor-Icon und Strichart entsteht eine kleine Datei unter src/components/icons/gx/ (nur die eine Strichart,
// nicht alle sechs wie im Paket), dazu das Sammelmodul src/components/icons/gx.ts mit den Namen, die der Code importiert.
// Einzeldateien, damit der Build jedes Icon nur in die Seiten packt, die es zeigen.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { AUCH_GEFUELLT, ZUORDNUNG } from "./zuordnung.mjs";

const wurzel = join(dirname(fileURLToPath(import.meta.url)), "../..");
const defs = join(wurzel, "node_modules/@phosphor-icons/react/dist/defs");
const ziel = join(wurzel, "src/components/icons/gx");
const STRICH = { d: "duotone", b: "bold", f: "fill", r: "regular" };

async function pfade(name, strich) {
  const karte = (await import(pathToFileURL(join(defs, `${name}.es.js`)).href)).default;
  const el = karte.get(strich);
  if (!el) throw new Error(`${name}: Strichart ${strich} fehlt`);
  return [].concat(el.props.children).map((k) => {
    const { d, opacity, ...rest } = k.props;
    if (k.type !== "path" || !d || Object.keys(rest).length) throw new Error(`${name}/${strich}: unerwartetes Element`);
    return opacity ? [d, Number(opacity)] : d;
  });
}

mkdirSync(ziel, { recursive: true });
for (const f of readdirSync(ziel)) if (f !== "_basis.tsx") rmSync(join(ziel, f));

const kopf = "// ERZEUGT von scripts/icons/erzeugen.mjs aus Phosphor Icons (MIT) – nicht von Hand ändern.\n";
const module = new Map(); // "Name_d" → true
const zeilen = [];
for (const [alt, wert] of Object.entries(ZUORDNUNG).sort(([a], [b]) => a.localeCompare(b))) {
  const [ph, k = "d"] = wert.split(":");
  const voll = AUCH_GEFUELLT.includes(alt) && k !== "f";
  const datei = `${ph}_${k}${voll ? "v" : ""}`;
  if (!module.has(datei)) {
    const p = await pfade(ph, STRICH[k]);
    let v = "";
    if (voll) {
      const pv = await pfade(ph, "fill");
      if (pv.length !== 1 || typeof pv[0] !== "string") throw new Error(`${ph}: gefüllte Fassung hat mehr als einen Pfad`);
      v = `, ${JSON.stringify(pv[0])}`;
    }
    writeFileSync(join(ziel, `${datei}.ts`), `${kopf}import { icon } from "./_basis";\nexport default /*#__PURE__*/ icon(${JSON.stringify(ph)}, ${JSON.stringify(p)}${v});\n`);
    module.set(datei, true);
  }
  zeilen.push(`export { default as ${alt} } from "./gx/${datei}";`);
}
writeFileSync(
  join(wurzel, "src/components/icons/gx.ts"),
  `${kopf}// Die Icons der Oberfläche: Phosphor, zweifarbig (duotone); Pfeile, Haken und Kreuze kräftig (bold).\n// Zuordnung und Strichart je Name: scripts/icons/zuordnung.mjs.\nexport type { GxIcon, GxIcon as LucideIcon, GxIconProps } from "./gx/_basis";\n${zeilen.join("\n")}\n`,
);
console.log(`${zeilen.length} Namen, ${module.size} Icon-Dateien`);
