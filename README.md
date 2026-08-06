# 🕌 Bandarbani Jama Masjid — Website
## বান্দরবানি জামে মসজিদ — ওয়েবসাইট

A lightweight bilingual (Bengali + English) website for the masjid — prayer times, notices, donation info, and contact. Built as a static site: free to host, fast on mobile, easy to update.

---

## ✏️ How to update the website (for the committee)

**You only need to edit ONE file:** [`assets/data/content.js`](assets/data/content.js)

Open it in any text editor (Notepad works). Inside you can change:

| What | Where in the file |
|------|-------------------|
| Prayer times (auto ↔ manual, location) | `MASJID_CONFIG` |
| Jumu'ah time | `MASJID_CONFIG.jumuah` |
| Notices / announcements | `MASJID_NOTICES` |
| Any text, names, phone, donation numbers | `MASJID_I18N` |

**Rules:** only change the text inside the quotes `" "`. Keep every comma `,` and brace `{ }` exactly as-is. Every item has a `bn` (Bengali) and `en` (English) version — update both.

### Switch prayer times to manual
In `MASJID_CONFIG`, set:
```js
prayerMode: "manual",
```
Then edit the fixed times under `manualTimes`.

### Set your real location (for automatic times)
In `MASJID_CONFIG.location`, put your masjid's `latitude` and `longitude` (get them from Google Maps → right-click the spot → click the coordinates to copy).

---

## 👀 Preview locally before publishing

You need Node.js installed. From this folder run:
```bash
npx serve .
```
Then open the URL it prints (e.g. `http://localhost:3000`).

> Opening `index.html` by double-click will **not** run the prayer/language scripts — it must be served, or published online.

---

## 🚀 Publishing / updating the live site

This is a static site — it works on any free static host:
- **Netlify** (drag-and-drop or Git) — https://app.netlify.com/drop
- **GitHub Pages** — push this folder to a GitHub repo, enable Pages
- **Cloudflare Pages** — connect the repo

After the first deploy, updating is just: edit `content.js` → re-upload / push.

---

## 📁 Project structure
```
index.html                 Home page (all sections)
assets/
  css/style.css            Traditional Islamic theme
  js/app.js                Language toggle + rendering
  js/prayer.js             Prayer-time calculator
  data/content.js          ← EDIT THIS for all content
```

---

*May Allah accept the worship of all who visit. Ameen.*
