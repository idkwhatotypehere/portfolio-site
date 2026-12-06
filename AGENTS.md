# AGENTS.md

Scope, conventions and acceptance criteria for this project.

## Scope

Static multi-language personal portfolio for Valeriya Demchenko (KBTU student,
Software and Computer Systems). Six pages plus a trilingual 404 page, retro
CRT terminal / man page aesthetic, fully client-side.

## Folder map

- `index.html` … `contact.html` — the six pages; each uses `data-page` on
  `<body>` and placeholder divs `#site-header` / `#site-footer` filled by JS.
- `css/style.css` — the entire theme; mobile-first, `8px` spacing scale.
- `js/` — ES modules, no bundler:
  - `main.js` — entry point; wires i18n, layout, boot, terminal.
  - `i18n.js` — dictionary loading, `data-i18n` / `data-i18n-attr` application,
    `<html lang>` and `<title>`/meta description updates.
  - `layout.js` — header (logo, menu toggle, KK|RU|EN switcher, nav) and
    footer builders.
  - `boot.js` — boot sequence overlay; sessionStorage once-per-session,
    skipped with reduced motion.
  - `terminal.js` — prompt command handling; output uses `textContent` only.
  - `storage.js` — try/catch-wrapped storage helpers.
- `i18n/en.json`, `i18n/ru.json`, `i18n/kk.json` — identical key sets.
- `404.html` — trilingual error page with its own switcher; reads (never
  writes) the saved language.
- `js/error-page.js` — CSP-compatible language switcher for `404.html`.
- `.htaccess` — InfinityFree HTTPS redirect, UTF-8, security headers,
  directory protection and custom 404 mapping.
- `assets/` — self-hosted SVG logo. No other external assets.
- `tools/check-i18n.js` — zero-dependency translation consistency checker
  (`node tools/check-i18n.js`).
- `docs/TESTING.md` — manual test plan (25 tests).

## Conventions

- No frameworks, no build step, no npm runtime dependencies, no PHP.
  (Vite in `package.json` is dev-server tooling for the preview only; the
  deployed site is the plain files themselves.)
- No external network requests: fonts are the system monospace stack, no CDNs,
  no external meta references. The HTTPS URL in `.htaccess` is only a redirect
  target, not a runtime asset request.
- Semantic HTML: header/nav/main/section/footer, exactly one `<h1>` per page.
- All user-visible text through `data-i18n` keys, including terminal output,
  alt texts, `<title>`, meta description, validation and error messages.
- Unknown content uses the literal marker `[TODO]`; unsure translations use
  `[CHECK]`.
- Accessibility: WCAG 2.1 AA contrast, visible focus outlines,
  skip-to-content link, full keyboard operation, `aria-live` for terminal
  output, translated alt text, `prefers-reduced-motion` respected, no
  flashing > 3 times/second.
- Security: no inline event handlers, no `eval`, user input rendered with
  `textContent` only, `rel="noopener noreferrer"` on external links, no
  private data (phone, address, exact birth date, grades, documents), no
  secrets or API keys.
- Responsive: mobile-first, 320 px–1920 px; mobile menu button and nav links
  have ≥ 44×44 px touch targets; terminal input usable with phone keyboards.

## Commands

- Local preview: `npm run dev` (Vite), or `python3 -m http.server 8080`
  (any static server).
- Translation check: `node tools/check-i18n.js`.
- Production build (verification only, not needed for deployment):
  `npm run build`.

## Changelog

See the end of this file. Most recent first.

## Acceptance criteria

1. All three languages (kk, ru, en) are complete: every key in `en.json`
   exists in `ru.json` and `kk.json`, and every UI string comes from them.
2. WCAG 2.1 AA: contrast, focus visibility, keyboard operability, reduced
   motion, screen-reader labels.
3. Responsive from 320 px to 1920 px with collapsible mobile navigation.
4. No private data anywhere: no phone, address, exact birth date, grades or
   documents.
5. No external requests: fonts self-hosted/system, no CDN scripts, no
   trackers, no inline handlers, no `eval`.
6. Works by uploading the folder contents to InfinityFree `htdocs` with no
   server-side requirements beyond the host's supported `.htaccess` rules.

---

## Changelog

### 2026-12-06 — InfinityFree deployment preparation

- Added root `.htaccess` with HTTPS redirect, UTF-8, `nosniff`, Referrer-Policy,
  same-origin CSP, directory listing protection and custom 404 mapping.
- Moved the 404 language switcher to `js/error-page.js` so the CSP can allow
  only same-origin scripts.
- Added a root base path to `404.html` so assets and links work for nested
  missing URLs.
- Expanded README with File Manager upload and post-deployment checklists.

### 2026-12-06 — cleanup pass

- Removed leftover external og/twitter meta references from `index.html`
  (NFR-03 now fully met: zero external references).
- Removed unused `dict` parameter from `runBoot` (`js/boot.js`) and its
  call site (`js/main.js`).
- Replaced duplicated key-lookup logic in `js/main.js` with the shared
  `lookup()` from `js/i18n.js`.
- Removed unused `h3` selector from `css/style.css` (no h3 exists).
- `404.html`: per-language variants folded into single wrappers so hidden
  languages no longer leave empty paragraphs.
- Docs updated: README structure (404.html, tools/, docs/TESTING.md) and
  InfinityFree `.htaccess` step; AGENTS folder map, commands, dev-tooling note.

### Earlier

- Built the six-page site, i18n (96 keys × 3 languages), boot sequence,
  terminal with history/autocomplete; added trilingual 404 page, translation
  checker, test plan; fixed top-level await, boot-overlay inert focus trap,
  menu Escape/outside-click close, home heading order, terminal border
  contrast, missing `activities.interestsList` key.
