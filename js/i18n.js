// i18n: load JSON dictionaries, resolve dotted keys, apply to data-i18n nodes.

import { safeGet, safeSet } from "./storage.js";

export const SUPPORTED_LANGS = ["kk", "ru", "en"];
export const DEFAULT_LANG = "en";

const dicts = new Map();

function setHtmlLang(lang) {
  document.documentElement.lang = lang;
}

export function currentLang() {
  // 1. ?lang= URL parameter, 2. saved preference, 3. default.
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang && SUPPORTED_LANGS.includes(urlLang)) return urlLang;
  const saved = safeGet(window.localStorage, "lang");
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
  return DEFAULT_LANG;
}

export async function loadLang(lang) {
  if (!dicts.has(lang)) {
    const res = await fetch(`i18n/${lang}.json`);
    if (!res.ok) {
      throw new Error(`i18n/${lang}.json not loaded (${res.status})`);
    }
    dicts.set(lang, await res.json());
  }
  setHtmlLang(lang);
  safeSet(window.localStorage, "lang", lang);
  return dicts.get(lang);
}

// Look up "a.b.c" in the dictionary; returns undefined when missing.
// Values may be strings (text nodes) or arrays (list items).
export function lookup(dict, key) {
  let node = dict;
  for (const part of key.split(".")) {
    if (node == null || typeof node !== "object") return undefined;
    node = node[part];
  }
  return typeof node === "string" || Array.isArray(node) ? node : undefined;
}

// Apply every data-i18n / data-i18n-attr on the page with the given dict.
export function applyI18n(dict) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = lookup(dict, el.dataset.i18n);
    if (value === undefined) return;
    if (Array.isArray(value)) {
      el.replaceChildren(
        ...value.map((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        })
      );
    } else {
      el.textContent = value;
    }
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    // data-i18n-attr="attrName:i18n.key"
    for (const pair of el.dataset.i18nAttr.split(",")) {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      const value = lookup(dict, key);
      if (attr && value !== undefined) el.setAttribute(attr, value);
    }
  });
}

// Update <title> and meta description from the dictionary (translated too).
export function applyDocMeta(dict, page) {
  const title = lookup(dict, `meta.${page}.title`);
  if (title !== undefined) document.title = title;
  const desc = lookup(dict, `meta.${page}.description`);
  const metaDesc = document.querySelector('meta[name="description"]');
  if (desc !== undefined && metaDesc) metaDesc.setAttribute("content", desc);
}
