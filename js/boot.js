// Boot sequence overlay: shown once per session, skippable, respects
// prefers-reduced-motion. Skipped entirely on non-home pages.

import { safeGet, safeSet, prefersReducedMotion } from "./storage.js";

export function runBoot(lines, onDone) {
  const skip = prefersReducedMotion()
    || safeGet(window.sessionStorage, "bootShown") === "1";
  if (skip) {
    onDone();
    return;
  }

  const overlay = document.createElement("div");
  overlay.className = "boot-screen";

  const log = document.createElement("div");
  log.className = "boot-log";
  log.setAttribute("role", "status");
  log.setAttribute("aria-live", "polite");

  const skipBtn = document.createElement("button");
  skipBtn.type = "button";
  skipBtn.className = "boot-skip";
  skipBtn.dataset.i18n = "a11y.skipBoot";
  skipBtn.textContent = "Skip intro";

  overlay.append(log, skipBtn);
  document.body.appendChild(overlay);

  // Keep keyboard focus inside the overlay: make the page behind it inert.
  const pageNodes = [
    document.getElementById("site-header"),
    document.getElementById("main"),
    document.getElementById("site-footer"),
  ].filter(Boolean);
  pageNodes.forEach((n) => n.setAttribute("inert", ""));

  let finished = false;
  let timer = null;

  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(timer);
    document.removeEventListener("keydown", onKey);
    safeSet(window.sessionStorage, "bootShown", "1");
    pageNodes.forEach((n) => n.removeAttribute("inert"));
    overlay.remove();
    onDone();
  };

  const onKey = (e) => {
    if (e.key !== undefined) finish();
  };

  skipBtn.addEventListener("click", finish);
  document.addEventListener("keydown", onKey);

  // Type lines in sequence, ~600 ms each, about 3 s total.
  lines.forEach((line, i) => {
    setTimeout(() => {
      log.textContent += line + "\n";
    }, i * 600);
  });
  timer = setTimeout(finish, lines.length * 600 + 400);
}

export function bootLines(dict) {
  const keys = ["boot.line1", "boot.line2", "boot.line3", "boot.line4", "boot.line5"];
  return keys.map((k) => {
    let node = dict;
    for (const part of k.split(".")) node = node?.[part];
    return typeof node === "string" ? node : "";
  });
}
