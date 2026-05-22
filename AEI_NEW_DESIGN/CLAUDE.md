# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AEI Awards (Algeria Excellence & Innovation Awards — Edition 2026) is a browser-native React prototype. There is no build toolchain — React 18.3.1 and Babel 7.29.0 are loaded from CDN, and JSX is transpiled at runtime in the browser.

## Running the Project

Open `AEI Awards.html` directly in a browser. No install or build step required.

Three HTML variants exist:
- `AEI Awards.html` — standard version (loads src/ files via relative paths)
- `AEI Awards (source).html` — development version with full comments
- `AEI Awards (standalone).html` — self-contained single file (all src inlined)

When editing `src/` files, refresh `AEI Awards.html` in the browser to see changes.

## Architecture

### Module boundaries (src/)

| File | Role |
|------|------|
| `app.jsx` | React root; orchestrates data loading, meta tags, language sync |
| `store.js` | Global state (language, menu, dialogs, toasts) via custom Zustand-style store with `subscribe`/`set` |
| `services.js` | Service layer with mock API (`getCategories`, `getJury`, `getNews`, etc.); designed as a stable contract for future Supabase/Cloudinary swap |
| `data.js` | All mock data (award categories, jury, partners, news, settings) plus bilingual i18n strings (French/English) |
| `sections.jsx` | Page sections: Hero, Stats, Categories, Vision, Partners, News, Jury, ApplyBand |
| `forms.jsx` | Application and Contact forms; file upload with progress; hand-rolled validation |
| `header-footer.jsx` | Navigation, language switcher, scroll progress bar, footer |
| `ui.jsx` | Shared primitives (`Reveal`, `StarMark`, `ArrowGlyph`) and hooks (`useT`, `useLang`, `useLocalized`) |
| `illustrations.jsx` | SVG components: `Medallion` (rotating text + star), `HeroLines`, `VisionIllustration` |
| `styles.css` | Design tokens (CSS variables), global styles, press-pop interactions |

### Global namespace

Because there is no bundler, modules expose themselves as browser globals and are consumed via `window.*`:
- `window.AEI_DATA` — from `data.js`
- `window.AEI_SERVICES` — from `services.js`
- `window.AEI_STORE` — from `store.js`

### State management pattern

`store.js` implements a minimal Zustand-compatible store. Consumers call `useStore(selector)` inside React components or `store.subscribe(listener)` outside React.

### i18n

Language is `'fr'` (default) or `'en'`, persisted to `localStorage`. All UI strings live in `data.js` under a `strings` map keyed by language. The `useT()` hook from `ui.jsx` retrieves translated strings; `useLocalized(obj)` picks the correct language field from a data object (`obj.fr` / `obj.en`).

### Planned migration path

The service layer and store are designed for migration to a Vite + TypeScript app with:
- Real Supabase backend (applications & contact submissions)
- Cloudinary for file uploads
- `zustand` npm package replacing the custom store
- `/i18n/{fr,en}.json` replacing inline strings
