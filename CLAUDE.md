# Bandarbani Jama Masjid — Website

Bilingual (Bengali + English) static website for a village masjid: prayer times, notices, about, donation info, gallery, contact.

## Read first

- [PRD.md](PRD.md) — requirements, goals/non-goals, design direction, roadmap, content checklist. Read it before adding features or pages.
- [README.md](README.md) — the committee's editing guide, local preview, and publishing steps. Keep it accurate when behavior changes.
- `PRD.html` and `blueprint.html` are HTML views of the planning docs, not part of the live site.

## How the site works

Static HTML + CSS + vanilla JS. No build step, no framework, no backend.

```
index.html               Single page, all sections (hero, prayer, about, notices, donate, gallery, contact)
assets/css/style.css     Traditional Islamic theme
assets/js/app.js         Language toggle + rendering content into the page
assets/js/prayer.js      Client-side prayer-time calculator (Karachi method, Hanafi Asr)
assets/data/content.js   ALL content: MASJID_CONFIG, MASJID_NOTICES, MASJID_I18N
```

Note: the PRD mentions separate JSON files (`translations.json`, `prayer-times.json`, `notices.json`). The build uses one `assets/data/content.js` instead, so it works without a fetch. The code is the source of truth.

## Rules

- **Bilingual always.** Every user-facing string needs both `bn` and `en` in `MASJID_I18N` (or the notice). Never add text in only one language. Default language is Bengali; the choice is remembered in localStorage.
- **Content lives in `content.js`.** Don't hard-code text, times, or numbers in `index.html` or JS. Non-technical committee members edit only this file, so keep its structure simple and its comments clear.
- **Prayer times:** `MASJID_CONFIG.prayerMode` is `"auto"` (calculated from `location` lat/lng) or `"manual"` (`manualTimes`). Both must keep working. Times show in Bengali digits when the language is Bengali.
- **Lightweight.** Target < 3s first load on 3G, 320px → 1440px+ responsive. No heavy libraries or frameworks; vanilla JS only.
- **Design:** primary green `#0B6E4F`, dark green `#08553C`, gold `#C9A227`, cream `#FAF7F0`; dome/arch motifs; Noto Sans Bengali for Bengali text.
- **Out of scope for v1:** payment gateway, logins/accounts, CMS/admin backend, live streaming, push notifications.
- **Placeholders:** name details, location (currently Dhaka placeholder coords), donation numbers, phone, committee names, and photos are still placeholders until the committee provides real data (PRD §12). Don't invent real-looking donation or phone numbers.

## Preview and test

JS only runs when served over HTTP — opening `index.html` directly (file://) won't run the prayer/language scripts.

```
npx serve .
```

Check both languages, the next-prayer highlight, and a phone-width viewport after changes.

## Publishing

Live on GitHub Pages: https://mirzasaifulbeg0-art.github.io/bandarbani-masjid/ (repo `mirzasaifulbeg0-art/bandarbani-masjid`, branch `main`). Pushing to `main` redeploys in ~1–2 minutes. Commit or push only when asked. This repo is public — never commit secrets or `.env` files.
