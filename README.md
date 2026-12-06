# valeriya-portfolio

Static personal portfolio site for Valeriya Demchenko, student of Software and
Computer Systems at KBTU (Almaty). Retro 1978 CRT terminal / Unix man page look.

## Purpose

A multi-page personal portfolio in three languages (Kazakh, Russian, English)
with a terminal-style boot sequence and an interactive prompt on the home page.
No frameworks, no build step, no backend.

## Structure

```
/               site root (upload contents to InfinityFree htdocs)
├── index.html          home / about (man page + terminal)
├── education.html      university and school
├── activities.html     interests, extracurriculars, achievements
├── projects.html       completed subjects and projects
├── plans.html          future plans
├── contact.html        contacts + privacy statement
├── 404.html            error page (trilingual, self-contained)
├── css/style.css       all styles (mobile-first, CRT theme)
├── js/                 ES modules, no dependencies
│   ├── main.js         entry point
│   ├── i18n.js         language loading and application
│   ├── layout.js       shared header/footer
│   ├── boot.js         boot sequence overlay
│   ├── terminal.js     interactive prompt
│   └── storage.js      safe localStorage/sessionStorage helpers
├── i18n/               en.json, ru.json, kk.json (identical keys)
├── assets/pencil.svg   pixel-art pencil logo
├── tools/check-i18n.js translation consistency checker (node tools/check-i18n.js)
└── docs/               TESTING.md (manual test plan)
```

## Run locally

```
npm run dev
```

(Vite serves the site and opens a local address; the site itself has no
runtime dependencies — Vite is development tooling only.)

Alternatively, any static file server works, for example:

```
python3 -m http.server 8080
```

then open http://localhost:8080. Opening `index.html` directly from disk also
works in most browsers, but a local server is recommended (ES modules need
http:// in some configurations).

## Deploy to InfinityFree

The project includes `.htaccess`. It redirects HTTP to HTTPS, sets UTF-8,
adds the same-origin security headers, disables directory listing, and maps
missing pages to `404.html`. The site uses only relative or domain-root paths;
there are no hardcoded project-directory or external asset paths.

### File Manager upload checklist

1. Confirm your InfinityFree account has an active HTTPS certificate before
   enabling the HTTPS redirect.
2. Log in to the InfinityFree control panel and open **File Manager**.
3. Open the account's `htdocs` directory.
4. If the default `index2.html` file is present, remove that default file only.
   Do not remove `index.html` or any project file.
5. Upload the **contents** of this project into `htdocs`, not the project folder
   itself. `index.html` must be directly inside `htdocs`.
6. Upload all folders and files while preserving their names and structure:
   `assets`, `css`, `docs`, `i18n`, `js`, `tools`, `.htaccess`, the six primary
   HTML pages, and `404.html`.
7. If File Manager hides dotfiles, enable hidden-file display and confirm that
   `.htaccess` is present in `htdocs`.
8. Open the HTTPS domain root in a private/incognito window. Do not use the
   Vite preview URL as the deployed-site URL.
9. If the host does not accept the included `.htaccess`, check its error log
   and ask InfinityFree support about supported Apache directives. Do not add
   paid hosting features; the site needs none.

### Post-deployment checklist

Test each page below in all three language states: default English, click `RU`,
and click `KK` (then return to `EN`). The URL should remain on the same page.

| Page | English | Russian | Kazakh |
|------|---------|---------|--------|
| Home/about (`index.html`) | [ ] | [ ] | [ ] |
| Education (`education.html`) | [ ] | [ ] | [ ] |
| Activities (`activities.html`) | [ ] | [ ] | [ ] |
| Projects (`projects.html`) | [ ] | [ ] | [ ] |
| Plans (`plans.html`) | [ ] | [ ] | [ ] |
| Contact/privacy (`contact.html`) | [ ] | [ ] | [ ] |

Also verify:

- [ ] The HTTP domain redirects once to HTTPS and the HTTPS lock is valid.
- [ ] The home page boot screen can be skipped with Escape and the button.
- [ ] The terminal commands, history, Tab completion and `lang ru` work.
- [ ] The footer privacy link and every header link open the correct page.
- [ ] A nonexistent URL shows the trilingual styled 404 page and its Home link
      works. If the host needs a manual rule, use `ErrorDocument 404 /404.html`.
- [ ] Browser developer tools show no console errors and no requests to an
      external domain.
- [ ] At 320px, 375px, 768px, 1280px and 1920px there is no horizontal scroll.
- [ ] The language choice persists after closing and reopening the tab.
- [ ] The browser response includes `nosniff`, the Referrer-Policy and the
      same-origin Content-Security-Policy headers.

## Notes

- Language: default English. Override with the switcher (KK | RU | EN in the
  header) or `?lang=kk|ru|en` in the URL. The choice is stored in
  localStorage (guarded with try/catch).
- The boot sequence runs once per session (sessionStorage) and is skipped
  entirely when the OS requests reduced motion.
- No cookies, trackers, external requests, inline event handlers, or secrets.
