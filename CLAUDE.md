# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AEI Awards (Algeria Excellence & Innovation Awards) — official bilingual (FR/EN) website with a public homepage and a protected admin panel. Built with React 18 + Vite, backed by Supabase (auth + PostgreSQL) and Cloudinary (file uploads).

There is also a `AEI_NEW_DESIGN/` subdirectory containing a separate, browser-native prototype (no build step, CDN-loaded React). It has its own `CLAUDE.md`. The two projects are independent — the main Vite app in `src/` is the production codebase.

## Commands

```bash
npm run dev        # Start Vite dev server with HMR
npm run build      # Production build
npm run preview    # Preview production build locally
npm run lint       # ESLint (max-warnings 0)
```

## Environment Variables

Create `.env` at the repo root:

```env
VITE_SUPABASE_URL=https://mwsnzbbspyzyupntbawb.supabase.co
VITE_SUPABASE_ANON_KEY=<anon-key>
VITE_CLOUDINARY_CLOUD_NAME=dft9epk7d
VITE_CLOUDINARY_UPLOAD_PRESET=aei_preset
```

## Architecture

### Routing (`src/App.jsx`)

Two route trees share the same `BrowserRouter`:
- **Public** (`/`) — `Navbar` + `HomePage` + `Footer`
- **Admin** (`/admin/*`) — `ProtectedRoute` wrapping `AdminLayout` (sidebar) with nested pages. `/admin` itself renders `AdminLogin` (no sidebar).

All unknown paths redirect to `/`.

### State Management (`src/stores/`)

Two Zustand stores:
- `useAuthStore` — user, session, `isAdmin` flag, login/logout/checkAuth. Persisted to `localStorage` under key `aei-auth`. Verifies admin status by querying the `admin_users` Supabase table on every login and session check.
- `useAppStore` — language, global loading flag, in-memory notification queue. Language is also persisted to `localStorage` under `aei_language` and synced to i18next.

### Internationalisation (`src/lib/i18n.js`)

i18next-http-backend loads `/public/locales/{fr,en}/common.json` at runtime. Default language is `'fr'`. Dynamic content (categories, jury, news, settings) uses `_fr` / `_en` column suffixes fetched directly from Supabase.

### Backend Services

| Lib | File | Purpose |
|-----|------|---------|
| Supabase | `src/lib/supabaseClient.js` | Single exported `supabase` client (anon key, RLS enforced) |
| Cloudinary | `src/lib/cloudinary.js` | `uploadToCloudinary`, `uploadMultipleToCloudinary`, `getOptimizedUrl` — unsigned direct uploads from the browser |

All Supabase mutations go directly from React components (no server layer). Email notifications are sent via Supabase Edge Functions called from the frontend.

### Component Layers

```
src/
├── components/
│   ├── ui/          # Radix/shadcn primitives (Button, Input, Dialog, etc.)
│   ├── layout/      # Navbar, Footer
│   ├── sections/    # Homepage sections (Hero, Categories, Vision, Partners, News, Apply, Contact)
│   └── admin/       # AdminLayout (sidebar), ProtectedRoute
├── pages/
│   ├── HomePage.jsx        # Composes all homepage sections
│   └── admin/              # One file per admin page (Dashboard, AdminCategories, …)
├── lib/
└── stores/
```

### Design Tokens

- **Primary dark**: Slate 900 `#0F172A`
- **Gold accent**: `#D4AF37`
- **Background**: `#F8FAFC`
- **Fonts**: Inter (body), Poppins (headings), Playfair Display (italic accents)
- Animations via Framer Motion (scroll reveals, stagger, hover lifts). All interactive click feedback uses a "pop" press effect — no hover/select highlight effects except on input fields.

### Path Alias

`@` maps to `src/` (configured in `vite.config.js`).

## Database

`supabase_schema.sql` contains the full schema — run it once in the Supabase SQL Editor to bootstrap a new project. Key tables: `award_categories`, `jury_members`, `partners`, `applications`, `news`, `news_images`, `contact_messages`, `admin_users` (links Supabase Auth UIDs to admin role), `site_settings` (key-value store), `vision_content`.

RLS is enabled on all tables. Public reads are open for content tables; writes require admin role (checked via `auth.uid() IN (SELECT user_id FROM admin_users)`).

## Deployment

- SPA deployed on Netlify; `public/_redirects` contains the catch-all rule for client-side routing.
- `ecosystem.config.cjs` is a PM2 config for self-hosted Node environments (alternative to Netlify).
