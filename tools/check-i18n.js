// i18n consistency checker. No dependencies.
// Usage: node tools/check-i18n.js
//
// Compares i18n/ru.json and i18n/kk.json against the en.json baseline:
// missing keys, extra keys, empty values, [TODO]/[CHECK] markers, and
// data-i18n keys referenced in HTML but absent from the dictionaries.

"use strict";

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT = path.join(__dirname, "..");
const LANGS = ["en", "ru", "kk"];
const BASELINE = "en";

function load(lang) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "i18n", `${lang}.json`), "utf8"));
}

// Flatten nested objects to "a.b.c" -> string.
function flat(obj, prefix = "", out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) flat(value, full, out);
    else out[full] = value;
  }
  return out;
}

function findMarkers(dict, lang, findings) {
  for (const [key, value] of Object.entries(dict)) {
    if (typeof value !== "string") continue;
    for (const marker of ["[TODO]", "[CHECK]"]) {
      if (value.includes(marker)) {
        findings.markers.push(`${lang}:${key} -> ${marker}`);
      }
    }
  }
}

function htmlReferencedKeys(findings) {
  const keys = new Set();
  for (const file of fs.readdirSync(ROOT)) {
    if (!file.endsWith(".html")) continue;
    const html = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const match of html.matchAll(/data-i18n(?:-attr)?="([^"]+)"/g)) {
      // data-i18n-attr values look like "attr:key, attr:key"
      for (const part of match[1].split(",")) {
        const maybeKey = part.includes(":") ? part.split(":")[1].trim() : part.trim();
        if (maybeKey) keys.add(maybeKey);
      }
    }
  }
  return keys;
}

const dicts = Object.fromEntries(LANGS.map((lang) => [lang, flat(load(lang))]));
const baselineKeys = Object.keys(dicts[BASELINE]).sort();
const findings = { missing: [], extra: [], empty: [], markers: [], unreferencedOrAbsent: [] };

for (const lang of LANGS) findMarkers(dicts[lang], lang, findings);

for (const lang of LANGS.filter((l) => l !== BASELINE)) {
  const keys = Object.keys(dicts[lang]);
  for (const key of baselineKeys) {
    if (!(key in dicts[lang])) findings.missing.push(`${lang}:${key}`);
  }
  for (const key of keys) {
    if (!(key in dicts[BASELINE])) findings.extra.push(`${lang}:${key}`);
  }
}

for (const lang of LANGS) {
  for (const [key, value] of Object.entries(dicts[lang])) {
    if (typeof value === "string" && value.trim() === "") {
      findings.empty.push(`${lang}:${key}`);
    }
  }
}

const referenced = htmlReferencedKeys(findings);
for (const key of referenced) {
  if (!(key in dicts[BASELINE])) findings.unreferencedOrAbsent.push(`html -> ${key} (absent from all dictionaries)`);
}

let problems = 0;
if (findings.missing.length) {
  problems += findings.missing.length;
  console.log(`MISSING KEYS (in ${BASELINE}.json, absent elsewhere):`);
  findings.missing.forEach((m) => console.log(`  ${m}`));
}
if (findings.extra.length) {
  problems += findings.extra.length;
  console.log(`EXTRA KEYS (absent from ${BASELINE}.json):`);
  findings.extra.forEach((m) => console.log(`  ${m}`));
}
if (findings.empty.length) {
  problems += findings.empty.length;
  console.log("EMPTY VALUES:");
  findings.empty.forEach((m) => console.log(`  ${m}`));
}
if (findings.unreferencedOrAbsent.length) {
  problems += findings.unreferencedOrAbsent.length;
  console.log("KEYS USED IN HTML BUT MISSING FROM DICTIONARIES:");
  findings.unreferencedOrAbsent.forEach((m) => console.log(`  ${m}`));
}
console.log(`MARKERS (informational, left in place):`);
if (findings.markers.length) {
  findings.markers.forEach((m) => console.log(`  ${m}`));
} else {
  console.log("  none");
}

console.log(
  problems === 0
    ? `\nOK: no missing/extra/empty/unreferenced problems. ${findings.markers.length} marker(s) noted.`
    : `\n${problems} problem(s) found.`
);
