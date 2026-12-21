# XA — اقتباس اليوم · Quote of the Day

[![CI](https://github.com/bashmohandes-ahmed/XA/actions/workflows/ci.yml/badge.svg)](https://github.com/bashmohandes-ahmed/XA/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-orange.svg)
![No dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)

A bilingual (Arabic RTL ⇄ English LTR) **quote of the day** with the world's
great landmarks — pure HTML/CSS/JS, **zero dependencies, zero backend,
works fully offline** on GitHub Pages.

> **Why the rebuild?** The original XA was a single `index.html` that fetched
> its quote from `/api/quote`. GitHub Pages has no backend, so the page sat
> forever on «جارٍ التحميل...». This version keeps the exact idea — Arabic
> quote card, orange identity, the six tourist landmarks (Eiffel Tower,
> Pyramids of Giza, Statue of Liberty, Leaning Tower of Pisa, Great Wall,
> Taj Mahal) and the «اقتباس جديد» button — and makes it actually work,
> everywhere, offline.

## ✨ Features

- **Deterministic quote of the day** — same quote for everyone all day
  (FNV-1a hash of the date), a new one tomorrow. No server, no API.
- **36 curated quotes** in Arabic + English across travel, wisdom, success,
  life and courage — from Ibn Battuta and Al-Mutanabbi to Mark Twain and
  Marie Curie.
- **Interactive landmarks** — click any of the six landmarks for its story
  and quotes tied to it.
- **Favourites, history, viewed counter** — persisted in `localStorage`.
- **Copy / share / download** — clipboard, Web Share API, WhatsApp & X
  links, and a rendered **1200×630 PNG quote card** (canvas).
- **Search + category filters** over the full collection; click any card
  to load it.
- **Arabic ⇄ English toggle** with full RTL/LTR flip, **dark/light theme**
  (respects `prefers-color-scheme`), both remembered.
- **Keyboard shortcuts** — `Space` new quote · `F` favourite · `C` copy ·
  `←/→` history.
- **Accessible & responsive** — skip link, `aria-live` quote, visible
  focus, `prefers-reduced-motion`, mobile-first layout, PWA manifest.

## 🚀 Run it

Static site — any static host works (GitHub Pages ready, `.nojekyll` included):

```bash
npm run serve        # python3 -m http.server 8000 → http://localhost:8000
```

> ES modules require http(s); opening `index.html` via `file://` will not
> load the scripts. Use the command above or GitHub Pages.

## 🧪 Test & validate

```bash
npm run check        # node --test tests/quotes.test.mjs  +  static validation
```

Tests cover the quote data integrity, deterministic daily selection,
filtering/search in both languages, and no-repeat random selection.
`scripts/validate.mjs` checks that every referenced asset and DOM id
exists and that the broken `/api` dependency never comes back.
CI (`.github/workflows/ci.yml`) runs both on every push/PR.

## 🗂 Structure

```
index.html                  semantic page shell (Arabic RTL first)
404.html                    friendly not-found page
manifest.webmanifest        PWA manifest
assets/css/styles.css       design system: themes, RTL/LTR, responsive
assets/js/quotes.js         data (36 quotes, 6 landmarks) + pure logic
assets/js/app.js            UI wiring: state, favourites, share, PNG card
assets/favicon.svg
tests/quotes.test.mjs       node:test suite
scripts/validate.mjs        static validation
.github/workflows/ci.yml    CI: tests + validation
```

## 👤 Author

**Ahmed Farag** — [@bashmohandes-ahmed](https://github.com/bashmohandes-ahmed)

## 📄 License

[MIT](LICENSE)
