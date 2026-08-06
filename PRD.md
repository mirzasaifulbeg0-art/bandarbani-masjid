# Product Requirements Document (PRD)
## Bandarbani Jama Masjid — Bilingual Website
### বান্দরবানি জামে মসজিদ — দ্বিভাষিক ওয়েবসাইট

| | |
|---|---|
| **Product** | Bandarbani Jama Masjid Website |
| **Version** | 1.0 (Draft) |
| **Owner** | Masjid Committee |
| **Author** | Prepared with Claude |
| **Date** | August 2026 |
| **Status** | Approved for build (pending "go") |

---

## 1. Overview

A lightweight, fast, fully bilingual (Bengali + English) website for Bandarbani Jama Masjid. It gives the local community and travellers one reliable place to check prayer times, read notices, learn about the masjid, and donate. Built as a static site so it is free to host, loads instantly on slow mobile networks, and is simple to maintain.

### 1.1 Problem Statement
Village community members currently have no single, trusted online source for:
- Accurate daily prayer and Jumu'ah times
- Ramadan, Eid, and event announcements
- Donation / contribution information
- Basic information about the masjid and its committee

Information spreads by word of mouth, which is inconsistent and hard to reach for people outside the village.

### 1.2 Solution
A mobile-first bilingual website that centralizes all masjid information, updates prayer times automatically (with manual override), and can be updated by editing simple content files — no technical background required.

---

## 2. Goals & Non-Goals

### 2.1 Goals
- Provide **accurate prayer times** (auto-calculated + manual override).
- Offer a **seamless Bengali ⇄ English** experience with one-click switching.
- Load fast on **2G/3G mobile** connections common in the village.
- Keep **hosting free** and maintenance simple.
- Present a warm, **traditional Islamic** visual identity.

### 2.2 Non-Goals (Out of Scope for v1)
- Online payment processing / payment gateway (display numbers only).
- User accounts, login, or member portal.
- Live streaming of prayers / khutbah.
- Admin dashboard / CMS backend (content edited via JSON files in v1).
- Push notifications or a mobile app.

---

## 3. Target Users

| Persona | Description | Primary Need |
|---|---|---|
| **Local worshipper** | Village resident, mobile user, Bengali-first | Today's prayer times, notices |
| **Traveller / visitor** | Passing through, may prefer English | Location, Jumu'ah time |
| **Donor / well-wisher** | Wants to contribute | Donation numbers, trust info |
| **Committee member** | Maintains the site | Easy content updates |

---

## 4. User Stories

1. As a **worshipper**, I want to see today's five prayer times on the home page so I know when to come.
2. As a **worshipper**, I want the site in Bengali so I can read it comfortably.
3. As a **visitor**, I want to switch to English and find the masjid on a map.
4. As a **visitor**, I want to know the Jumu'ah time before Friday.
5. As a **donor**, I want to see the bKash/Nagad/bank details to contribute.
6. As a **community member**, I want to read Ramadan and Eid announcements.
7. As a **committee member**, I want to update prayer times and notices without coding.

---

## 5. Functional Requirements

### 5.1 Language / Bilingual (Must Have)
- FR-1: A visible **language toggle** (বাংলা | EN) available on every page.
- FR-2: Switching language updates **all** text instantly without page reload.
- FR-3: The chosen language is **remembered** across visits (localStorage).
- FR-4: Bengali text renders with a proper Bengali web font (Noto Sans Bengali).
- FR-5: Default language on first visit = **Bengali**.

### 5.2 Prayer Times (Must Have)
- FR-6: Display **5 daily prayers** (Fajr, Dhuhr, Asr, Maghrib, Isha) + **Jumu'ah**.
- FR-7: Support **auto mode** — calculate times from the masjid's coordinates daily.
- FR-8: Support **manual mode** — committee sets exact fixed times.
- FR-9: A single config switch (`mode: auto | manual`) chooses the source.
- FR-10: Highlight the **next upcoming prayer**.

### 5.3 Content Pages (Must Have)
- FR-11: **Home** — hero, welcome, today's times, latest notice, quick links.
- FR-12: **About** — masjid history, imam & committee (bilingual).
- FR-13: **Notices** — list of announcements (Ramadan, Eid, events), newest first.
- FR-14: **Donation** — bKash / Nagad / bank details with clear labels.
- FR-15: **Gallery** — photos of the masjid.
- FR-16: **Contact** — phone number + embedded location map.

### 5.4 Content Management (Should Have)
- FR-17: All text stored in `translations.json` (BN + EN pairs).
- FR-18: Prayer config in `prayer-times.json`.
- FR-19: Announcements in `notices.json` (date, title, body in both languages).

---

## 6. Non-Functional Requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-1 | **Performance** — first load on 3G | < 3 seconds |
| NFR-2 | **Responsive** — works on phones, tablets, desktop | 320px → 1440px+ |
| NFR-3 | **Accessibility** — readable contrast, scalable text | WCAG AA aim |
| NFR-4 | **Hosting cost** | $0 (static host) |
| NFR-5 | **Offline-friendly** | Manual times work without internet APIs |
| NFR-6 | **Browser support** | Chrome, Firefox, Safari, Edge (last 2 versions) |
| NFR-7 | **Maintainability** | Content edits via JSON, no code changes |

---

## 7. Technical Approach

| Layer | Choice |
|---|---|
| Frontend | Static HTML + CSS + vanilla JavaScript |
| Data | JSON files (`translations`, `prayer-times`, `notices`) |
| Prayer calc | Client-side solar formula (e.g. Karachi method) |
| Fonts | Noto Sans Bengali (BN), Poppins/Inter (EN) |
| Hosting | GitHub Pages / Netlify / Cloudflare Pages (free) |
| Domain | Optional custom domain (~$10/year) |

**Why static:** free, extremely fast, secure (no server to hack), and easy to hand off to the committee.

---

## 8. Information Architecture

```
Home
├── Prayer Times
├── About
│   ├── History
│   └── Committee / Imam
├── Notices
├── Donation
├── Gallery
└── Contact (map + phone)
```

Global elements on every page: header with logo + nav, language toggle, footer with contact.

---

## 9. Design Direction

- **Style:** Traditional Islamic.
- **Colors:** Primary green `#0B6E4F`, dark green `#08553C`, gold `#C9A227`, cream `#FAF7F0`.
- **Motifs:** dome silhouette, arched dividers, geometric gold borders.
- **Tone:** warm, respectful, welcoming.

---

## 10. Success Metrics

- ✅ Prayer times are accurate and match the masjid's actual schedule.
- ✅ Committee can update a notice in under 5 minutes.
- ✅ Page loads in under 3 seconds on mobile.
- ✅ Positive feedback from community on readability of Bengali.
- ✅ Visitors can find location + Jumu'ah time without help.

---

## 11. Milestones / Roadmap

| Phase | Deliverable | Status |
|---|---|---|
| 1 | Foundation: structure, theme, mobile layout, Bengali font | Planned |
| 2 | Bilingual toggle (translations wired) | Planned |
| 3 | Prayer times (auto + manual) | Planned |
| 4 | Content: about, notices, donation, gallery, contact | Planned |
| 5 | Launch on free hosting | Planned |

---

## 12. Content Checklist (Needed from Committee)

- [ ] Masjid full name (Bengali + English spelling)
- [ ] Masjid location / coordinates (for auto prayer times)
- [ ] Any fixed manual prayer & Jumu'ah times
- [ ] Donation numbers — bKash / Nagad / bank
- [ ] Masjid history / short description
- [ ] Imam & committee names
- [ ] Contact phone number
- [ ] Photos of the masjid

---

## 13. Risks & Assumptions

| Risk / Assumption | Mitigation |
|---|---|
| Auto prayer times may differ slightly from masjid schedule | Manual override mode available |
| Committee may be non-technical | JSON files documented; simple edits only |
| Slow village internet | Static site + offline-friendly manual times |
| Content may become outdated | Clear update guide in README |

---

## 14. Future Enhancements (v2+)

- Simple admin panel / CMS for non-technical editing.
- Prayer time notifications / reminders.
- Donation via payment gateway.
- Event calendar view.
- Photo gallery expansion + Islamic resources section.

---

*End of PRD — Bandarbani Jama Masjid Website v1.0*
