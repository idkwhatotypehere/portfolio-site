# Testing — manual test plan

Run each test in the preview (dev server) and again on the deployed site.
Fill in the "Actual result" column as you go.

Requirement references: FR-01–FR-08, NFR-01–NFR-06 from AGENTS.md.

| ID | Requirement | Steps | Expected result | Actual result / pass–fail |
|----|-------------|-------|-----------------|---------------------------|
| T-01 | FR-05, FR-01 | Open each of the 6 pages (Home, Education, Activities, Projects, Plans, Contact) by clicking through the top menu. | Every page loads with its own `<h1>`, header, menu, footer; the current page is highlighted in the menu. | |
| T-02 | FR-01 | From every page, click each language button (KK, RU, EN) in the header. | Text changes to Kazakh / Russian / English instantly, without reloading; the URL stays on the same page; `<html lang>` updates (check in dev tools). | |
| T-03 | FR-01 | Append `?lang=kk`, then `?lang=ru`, then `?lang=en` to the address of any page and reload. | Each URL parameter switches the page to that language. | |
| T-04 | FR-01 | Switch to RU, close the tab, reopen the site. Repeat for KK and EN. | The site opens in the last chosen language (stored in the browser). | |
| T-05 | NFR-01 | Open the home page at browser widths 320, 375, 768, 1280 and 1920 px (dev-tools responsive mode). | No horizontal scrollbar at any width; below 768 px the menu collapses to a button; content is centered and capped at a readable width on large screens. | |
| T-06 | FR-05 | On the home page, click every link in the menu, every "more" link in each section, and the footer privacy link. | All links go to existing pages; the footer link lands on the privacy section of the Contact page. | |
| T-07 | FR-03 | Open the home page in a fresh tab (or after clearing session storage). | Boot sequence plays (~3 s), then the page is shown; it does not play again on reload in the same tab. | |
| T-08 | FR-03 | Replay the boot (fresh tab). First press Escape; repeat and click "Skip intro". | Both the Escape key and the Skip button dismiss the boot instantly; nothing on the page is clickable/keyboard-focusable behind the overlay while it is open. | |
| T-09 | FR-03 | In the OS/browser, enable "Reduce motion", then open the home page in a fresh tab. | The boot sequence is skipped entirely; the blinking cursor after the heading does not animate. | |
| T-10 | FR-04 | In the terminal type each command: help, about, education, interests, activities, projects, plans, contact, clear. | Each prints its text; `clear` empties the output. | |
| T-11 | FR-04 | Type `lang ru`, then `lang kk`, then `lang en`. | The whole page switches language each time without reload; the confirmation line appears in the new language. | |
| T-12 | FR-04 | Type `xyzzy` (or any unknown word) and press Enter. | A friendly translated error appears; the page does not break. | |
| T-13 | FR-04 | Press ArrowUp twice, ArrowDown once; then press Tab twice on an empty input and after typing `pla`. | ArrowUp/Down recalls earlier commands (and returns to the draft); Tab completes command names and shows options when ambiguous; `pla` + Tab completes to `plans `. | |
| T-14 | NFR-02 | Using only the keyboard: Tab through a page, use Enter on links, type in the terminal, use the menu button on mobile width. | A visible amber outline appears on every focused element; skip link appears first and jumps to content; everything is reachable without a mouse. | |
| T-15 | NFR-02 | Run a contrast checker (or dev tools) on: body text, dim-green labels, amber accents, terminal output, active-language button. | All ratios ≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI borders (measured at audit: 17.2, 5.7, 11.1, 14.8, 6.9). | |
| T-16 | FR-06, FR-07, FR-08 | Read the Education, Activities and Contact pages in all 3 languages. | Education shows KBTU + major + gymnasium; Activities shows the Shade club and mentorship role; Contact shows a working email link and the privacy statement. | |
| T-17 | NFR-05 | Read the privacy statement; check browser storage (dev tools → Application). | Statement matches behavior: no cookies/trackers; only `lang` (and `bootShown` for the session) exist in storage. | |
| T-18 | NFR-03 | Open dev tools → Network while browsing all pages. | No requests to any external domain (only the site's own files). | |
| T-19 | NFR-06 | Open the site in Chrome, Firefox, Safari (or Edge), including one mobile device. | Layout, terminal, language switching and boot behave the same everywhere; no browser-specific breakage. | |
| T-20 | NFR-02 | Open dev tools console on every page and exercise the terminal. | No errors or warnings. | |
| T-21 | FR-02 | Switch to KK and RU and check the ugliest letters: ә ғ қ ң ө ұ ү һ і. | All Kazakh/Cyrillic characters render correctly, no boxes or garbled text (UTF-8 working). | |
| T-22 | FR-02 | With JavaScript disabled (dev tools → settings), load any page. | A translated noscript note is shown explaining the site needs JavaScript for the interface. | |
| T-23 | NFR-04 | On the deployed site, load the home page with dev-tools network throttling "Slow 3G" (or WebPageTest). | Page is interactive in under 2 s (total weight ~30 KB, well under 500 KB). | |
| T-24 | NFR-01 | Visit the deployed HTTPS URL of the site. | Site loads over HTTPS, all pages work as in the preview, lock icon shows a valid certificate. | |
| T-25 | FR-05 | Visit a non-existent address on the deployed site, e.g. `/no-such-page`. | The styled 404 page appears with the CRT theme, in the visitor's language, with a working link home. | |

## Deployed-site note (404 page)

InfinityFree uses PHP-side error documents: to make `404.html` work, add this
line to the `.htaccess` file in `htdocs` (the file can be created if missing):

```
ErrorDocument 404 /404.html
```

## How to run the automated i18n check

```
node tools/check-i18n.js
```

Exits non-zero on missing/extra/empty/unreferenced keys; `[TODO]`/`[CHECK]`
markers are listed as informational.
