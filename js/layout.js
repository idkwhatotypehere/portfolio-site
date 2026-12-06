// Reusable header and footer, injected into placeholder divs on every page.

const NAV_KEYS = [
  ["index.html", "nav.home", "home"],
  ["education.html", "nav.education", "education"],
  ["activities.html", "nav.activities", "activities"],
  ["projects.html", "nav.projects", "projects"],
  ["plans.html", "nav.plans", "plans"],
  ["contact.html", "nav.contact", "contact"],
];

function navLink(href, key, page, current) {
  const a = document.createElement("a");
  a.href = href;
  a.dataset.i18n = key;
  if (current === page) a.setAttribute("aria-current", "page");
  return a;
}

export function buildHeader(page, dict, currentLangValue) {
  const header = document.createElement("header");
  header.className = "site-header";

  const row = document.createElement("div");
  row.className = "header-row";

  const logo = document.createElement("a");
  logo.className = "logo";
  logo.href = "index.html";
  const img = document.createElement("img");
  img.src = "assets/pencil.svg";
  img.alt = "";
  img.width = 28;
  img.height = 28;
  const logoText = document.createElement("span");
  logoText.textContent = "valeriya@kbtu";
  logo.append(img, logoText);

  const menuBtn = document.createElement("button");
  menuBtn.className = "menu-toggle";
  menuBtn.type = "button";
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-controls", "site-nav");
  menuBtn.setAttribute("data-i18n-attr", "aria-label:a11y.menuOpen");
  menuBtn.setAttribute("aria-label", "Open menu");
  menuBtn.textContent = "\u2261";

  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.id = "site-nav";
  nav.setAttribute("aria-label", "Main");
  const ul = document.createElement("ul");
  for (const [href, key, pageId] of NAV_KEYS) {
    const li = document.createElement("li");
    li.appendChild(navLink(href, key, pageId, page));
    ul.appendChild(li);
  }
  nav.appendChild(ul);

  // Close the mobile menu on Escape (returning focus to the toggle) or
  // outside click, and after following a nav link.
  const closeMenu = (refocus = false) => {
    if (!nav.classList.contains("open")) return;
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    if (refocus) menuBtn.focus();
  };

  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  menuBtn.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu(true);
  });
  nav.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu(true);
  });
  nav.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("a")) closeMenu();
  });
  document.addEventListener("click", (e) => {
    if (e.target instanceof Element && !header.contains(e.target)) closeMenu();
  });

  const langSwitch = document.createElement("div");
  langSwitch.className = "lang-switch";
  langSwitch.setAttribute("role", "group");
  langSwitch.setAttribute("data-i18n-attr", "aria-label:a11y.langSwitcherLabel");
  for (const code of ["kk", "ru", "en"]) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = code.toUpperCase();
    btn.dataset.lang = code;
    btn.setAttribute("aria-pressed", String(code === currentLangValue));
    langSwitch.appendChild(btn);
  }

  row.append(logo, menuBtn, langSwitch);
  header.append(row, nav);
  return header;
}

export function buildFooter(dict) {
  const footer = document.createElement("footer");
  footer.className = "site-footer";

  const link = document.createElement("a");
  link.href = "contact.html#privacy-title";
  link.dataset.i18n = "footer.privacyLink";

  const note = document.createElement("span");
  note.dataset.i18n = "footer.note";

  footer.append(link, document.createElement("br"), note);
  return footer;
}
