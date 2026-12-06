# Architecture

## Overview

This is a static, multi-page portfolio for Valeriya Demchenko. The deployed
site is plain HTML, CSS, SVG and vanilla JavaScript. Vite exists only to make
the static files easy to preview in Bolt; it is not a runtime dependency and
no generated build directory is required for InfinityFree deployment.

The four editable Mermaid sources in this folder describe the intended page
map, user actions, language-switch sequence and browser-side modules:

- `sitemap.mmd`
- `usecase.mmd`
- `sequence-language-switch.mmd`
- `components.mmd`

## Page structure

There are six primary pages and one error page:

- `index.html` — home/about page, man-page sections and terminal enhancement.
- `education.html` — KBTU, Software and Computer Systems, and the gymnasium
  in Ust-Kamenogorsk.
- `activities.html` — interests, the KBTU drawing club Shade, mentorship and
  achievements.
- `projects.html` — completed subjects and projects.
- `plans.html` — future plans.
- `contact.html` — email and GitHub contact links plus the privacy statement.
- `404.html` — a self-contained trilingual not-found page.

Each primary page uses semantic `header`, `nav`, `main`, `section` and `footer`
landmarks. The shared header and footer are inserted into placeholders by
`js/layout.js`. The 404 page is intentionally self-contained so it can still
show a useful error screen if the main application files are unavailable.

## Navigation

The header navigation is built from one `NAV_KEYS` list in `js/layout.js`. It
links to all six primary pages and marks the current page with
`aria-current="page"`. The home page also provides section-level links to the
detail pages, so the terminal is optional rather than a required route.

On small screens the navigation is collapsed behind a button. The button has
an `aria-expanded` state and `aria-controls="site-nav"`. Escape, an outside
click, and following a navigation link close the menu; Escape returns focus
to the menu button.

The footer links to the privacy section on the Contact page. The deployed
server should map missing URLs to `404.html` with:

```apache
ErrorDocument 404 /404.html
```

## Language switching

English is the default language. The header creates KK, RU and EN buttons on
every primary page. A button calls `setLang()` in `js/main.js`, which:

1. Loads the selected JSON dictionary through `js/i18n.js`.
2. Updates the document language with `<html lang="kk|ru|en">`.
3. Applies all `[data-i18n]` text nodes and `[data-i18n-attr]` attributes.
4. Updates the page title and meta description from the dictionary.
5. Re-renders the shared header and footer in the selected language.

The `lang kk|ru|en` terminal command uses the same `setLang()` function and
switches the current page without a reload. The URL parameter `?lang=...`
selects the initial language before the saved preference is considered.

The JSON files live in `i18n/en.json`, `i18n/ru.json` and `i18n/kk.json`. Their
keys are checked with `node tools/check-i18n.js`; intentional `[TODO]`,
`[CHECK]` and empty `terminal.cleared` values are reported for review.

## Storage approach

Persistent browser storage is deliberately limited to one preference:

- `localStorage.lang` stores the visitor's selected language.

All localStorage access is wrapped in `try/catch` because browser privacy
settings can disable storage. No account data, contact data, tracking IDs or
secrets are stored.

The boot animation has one separate, temporary session flag:

- `sessionStorage.bootShown` prevents the boot sequence from repeating during
  the current browser session.

The site does not use cookies, analytics storage or a database.

## Runtime modules

- `js/main.js` coordinates initialization and language changes.
- `js/i18n.js` loads dictionaries, resolves dotted keys, applies translations
  and updates document metadata.
- `js/layout.js` constructs the shared header, navigation and footer with DOM
  methods.
- `js/boot.js` controls the once-per-session boot overlay, reduced-motion
  behavior and inert background content.
- `js/terminal.js` handles commands, history, Tab completion and translated
  output. User-entered text is written with `textContent` only.
- `js/storage.js` contains guarded storage helpers and reduced-motion detection.

## Design decisions and trade-offs

### 1. Client-side JSON i18n vs. separate `/kk`, `/ru`, `/en` page copies

The project uses JSON dictionaries with one shared set of HTML pages. This
means one set of pages is easier to maintain, while all three languages keep
the same structure and key coverage. The trade-off is that the title and meta
description are set by JavaScript, which is weaker for search engines than
having fully translated HTML metadata in the initial response; it also needs a
no-JavaScript fallback.

Separate language folders would provide true per-language HTML and stronger
initial metadata, but would triple the page files and increase the risk of
content and structure drifting between languages.

### 2. Terminal as an enhancement vs. terminal as the only interface

The terminal is an optional enhancement on the home page. Normal navigation,
section links and ordinary page content remain available for visitors who do
not use a command prompt. This supports keyboard-free use, screen readers and
mobile visitors, but it means some navigation logic exists in both the normal
links and terminal commands.

A terminal-only site would be more faithful to the retro reference, but would
make the portfolio less accessible and less usable on touch devices.
