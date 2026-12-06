// Entry point: load language, build shared layout, boot sequence, terminal.

import "../css/style.css";
import { currentLang, loadLang, applyI18n, applyDocMeta, lookup } from "./i18n.js";
import { buildHeader, buildFooter } from "./layout.js";
import { runBoot, bootLines } from "./boot.js";
import { createTerminal } from "./terminal.js";

const page = document.body.dataset.page || "home";
let dict = null;
let lang = currentLang();

const t = (key) => lookup(dict, key) ?? key;

function renderShell() {
  const headerHost = document.getElementById("site-header");
  const footerHost = document.getElementById("site-footer");
  headerHost.replaceChildren(buildHeader(page, dict, lang));
  footerHost.replaceChildren(buildFooter(dict));

  headerHost.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
}

function applyAll() {
  applyI18n(dict);
  applyDocMeta(dict, page);
}

async function setLang(next) {
  lang = next;
  dict = await loadLang(next);
  renderShell();
  applyAll();
}

async function init() {
  dict = await loadLang(lang);
  renderShell();
  applyAll();

  // Blinking cursor on the h1.
  const h1 = document.querySelector("main h1");
  if (h1) h1.classList.add("blink-cursor");

  if (page === "home") {
    runBoot(bootLines(dict), () => {});
    createTerminal(setLang, t);
  }
}

init();
