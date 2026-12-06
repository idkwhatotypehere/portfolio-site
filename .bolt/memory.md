# Project memory

## Product intent & audience

- Personal portfolio website for Valeriya Demchenko, a 20-year-old Software and Computer Systems student at KBTU (Almaty, Kazakhstan).
- Audience: potential employers, mentors, peers; site must be fully trilingual (Kazakh, Russian, English — default English) for local reach.
- Missing personal data uses literal `[TODO]` markers; unsure translations use `[CHECK]`. No facts may be invented.
- Requirements verified via FR-01–FR-08 / NFR-01–NFR-06 audit; a review-only pass (no code changes) was completed earlier.

## Brand personality & voice

- Retro 1978 CRT terminal + Unix man page persona: technical, playful, geeky.
- Original wording only (no copied text); boot lines and terminal responses written originally.
- Twist: drawing identity — pixel-art ASCII "pencil" logo and amber "sketchbook" accent on phosphor-green theme.

## Visual design & UX direction

- Dark background, phosphor-green monospace text, subtle scanlines + glow, blinking cursor.
- Home shows a ~3s boot sequence ("KBTU TERMINAL MODEL 05 ... OK" style), skippable via button/keypress (including Escape), once per session (sessionStorage, try/catch), skipped if prefers-reduced-motion.
- Content styled as a man page: "VALERIYA(1)" title bar; sections NAME, SYNOPSIS, DESCRIPTION, EDUCATION, INTERESTS, ACTIVITIES, PROJECTS, PLANS, CONTACT.
- Interactive prompt `valeriya@kbtu:~$` with commands: help, about, education, interests, activities, projects, plans, contact, lang, clear. Everything also reachable via normal links — terminal is enhancement only.
- Terminal UX (`js/terminal.js`): command history via ArrowUp/ArrowDown (preserves partially typed text, dedupes); Tab autocomplete for commands and `lang` arguments; unknown commands print a translated hint. Output uses `textContent` exclusively; input is a real `<input>` with visually hidden label; output in `role="log"` + `aria-live="polite"`.
- Accessibility baselines verified by audit: measured contrast (body green 17.2:1, dim green 5.69:1, amber 11.1:1), skip link, touch targets ≥44px, no horizontal scroll at 320px, rem/em sizing (200% zoom safe), prefers-reduced-motion disables boot/blink/transitions.
- Mobile-first, 320–1920 px; single column below 768 px; `main` capped at 46em, centered; terminal box `max-height: 18em` with internal scroll.

## Decisions, constraints & rationale

- Runtime site: plain HTML5/CSS3/vanilla ES modules; no frameworks, backend, or runtime deps; deployable by uploading files to InfinityFree `htdocs` (`.htaccess` step serves the trilingual 404 page). Dev-only Vite config for Bolt preview; production build ~10 KB gzipped; entry script loads asynchronously.
- Zero external requests at runtime, now fully clean: external og/twitter meta refs removed from `index.html` (closes the NFR-03 gap); system monospace stack, no CDNs/trackers, no cookies/private data.
- i18n via `/i18n/{en,ru,kk}.json` (96 keys each), `data-i18n` attributes; switcher (KK | RU | EN) in header on every page (`js/layout.js` via `js/main.js`), persists to localStorage, supports `?lang=`; `lang <code>` terminal command switches in place (updates `<html lang>`, `<title>`, meta description), confirms only after load.
  - Design decision (documented in `docs/ARCHITECTURE.md`): client-side JSON i18n chosen over separate `/kk /ru /en` page copies — one page set and easier maintenance, at the cost of JS-set metadata (weaker SEO, no-JS fallback needed); the folder-per-language alternative would triple files and risk inconsistency.
  - Design decision: terminal-as-enhancement (normal links kept) over terminal-only interface — accessible and mobile-usable, at the cost of some duplicated logic; a terminal-only site would exclude keyboard-free, screen-reader, and mobile users.
- i18n checker at `tools/check-i18n.js` (Node, zero deps): missing/extra/empty keys, `[TODO]`/`[CHECK]` markers, cross-checks `data-i18n` refs. Baseline: `terminal.cleared` empty by design; 9 keys ×3 languages intentional `[TODO]`; `home.synopsis` carries `[CHECK]`. Rule: never change existing translation wording. Checker's "3 problems" are those intentional values.
- Semantic HTML, one `<h1>` per page (NAME section is a styled paragraph, not a heading). No inline handlers, no eval, `textContent` for user input, `rel="noopener noreferrer"` on external links.
- Structure: six pages (index, education, activities, projects, plans, contact) + `404.html`, shared header/footer/nav component; folders `/css /js /i18n /assets /docs /tools`.
- Docs added (user-requested): four Mermaid diagram sources under `docs/` — `sitemap.mmd`, `usecase.mmd`, `sequence-language-switch.mmd`, `components.mmd` — reconstructed from rendered diagram images (raw Mermaid text was not provided), plus `docs/ARCHITECTURE.md` covering page structure, navigation, language switching, storage behavior, runtime modules, and the two design-decision trade-offs. Build verified passing after docs addition.
- Cleanup pass (user-requested): unused `dict` parameter removed from boot function (R-07); entry script now uses shared i18n helper instead of duplicated lookup (R-08); unused `h3` selector removed; 404 empty-paragraph spacing fixed. Verified clean: no unused CSS classes, no `console.log` in browser code, no unused deps, no placeholder text beyond intentional markers, no unverifiable claims in docs.
- Accessibility fixes applied after audit: boot overlay sets `inert` on header/main/footer while open (`js/boot.js`); mobile menu closes on Escape (focus returned to toggle), outside click, and link click (`js/layout.js`); terminal border upgraded to `--green-dim` (5.69:1).
- README and AGENTS.md updated to match reality: README lists 404 page, tools folder, test plan, `.htaccess` deployment step; AGENTS.md has folder map, commands, Vite-is-preview-only note, appended changelog.

## Open questions & assumptions

- `[TODO]` content still pending: completed subjects, achievements, projects, future plans, contact email, GitHub.
- Contact "links" render as plain text until real email/GitHub values exist.
- FR-02 (untranslated noscript note `index.html:103`) still partly met — awaiting user go-ahead.
- Accessibility fixes (inert overlay, menu Escape/outside-click, border contrast) not yet visually verified by the user; a Tab-through during boot was recommended.
- Lang-switcher sits between logo and menu button in tab order — accepted as reasonable.
- Boot Skip button's 600 ms-per-line timing is announced politely to screen readers rather than instantly — intentional.
- `/docs/` now contains the test plan plus the four Mermaid sources and `ARCHITECTURE.md`; Mermaid sources were reconstructed from image renders and may need user review against the originals.
- Kazakh translations (incl. `home.synopsis` quip in all languages) flagged `[CHECK]` need native review.