# נושמים

אפליקציית תמיכה נפשית לנוער — מקום רגוע לנשום, לכתוב, ולמצוא עזרה אמיתית
כשצריך. React + Tailwind, ממשק RTL, mobile-first.

**▶ נסו כאן:** https://hadas8.github.io/noshmim/

מסכים: בית, שיחה, יומן, פינת הרגעה (מדריך נשימה), אנשי מקצוע, ומצוקה —
עם קווי הסיוע ער"ן (1201), סה"ר, מוקד 105, ומשטרה/מד"א (100 · 101).

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5183
```

```bash
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle
```

## Structure

- `src/App.jsx` — the whole app in one file (~1,170 lines): design tokens,
  content, screens and components, plus the "breathing flower" motif.
- `src/main.jsx` — React entry point.
- `src/index.css` — Tailwind directives.
- `index.html` — host page. The app sets `dir="rtl"` on its own root element,
  so the document only sets `lang="he"`.

## Notes

- **Tailwind.** Unlike the other apps in this collection, this one is written in
  Tailwind utility classes, so it needs a real Tailwind build — `tailwind.config.js`
  scans `src/**/*.{js,jsx}`. Tailwind v3 is pinned deliberately: v4 renames the
  shadow scale and drops the bare `backdrop-blur` utility, which would quietly
  change the card shadows and flatten the frosted bottom nav.
- **Fonts.** `App.jsx` pulls Rubik and Heebo from Google Fonts via an `@import`
  inside its own `<style>` block, so the page needs network access for the
  intended typography and falls back to a system sans-serif offline.
- **No persistence.** Journal entries and conversations live in React state
  only, so they reset on reload. Nothing is sent anywhere.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site
and publishes `dist/` to GitHub Pages. `vite.config.js` sets `base` to
`/noshmim/` for production builds so assets resolve on Pages.
