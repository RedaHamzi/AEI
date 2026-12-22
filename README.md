# AEI Awards — Algeria Excellence & Innovation Awards

Official bilingual (French / English) platform for the **Algeria Excellence & Innovation Awards**: a public website presenting the awards, categories, vision, partners, news, and application form, plus a protected admin panel for managing content, applications, and messages.

## Overview

The repository is a single-page application built with **React 18 + Vite**, backed by **[Supabase](https://supabase.com/)** (authentication, PostgreSQL, and Row Level Security) and **[Cloudinary](https://cloudinary.com/)** (unsigned client-side image uploads).

It contains two independent parts:

1. **Main application** (`src/`, repo root) — the production Vite app with public homepage and `/admin` panel. This is the primary codebase.
2. **`AEI_NEW_DESIGN/`** — a separate browser-native design prototype (CDN React, no build step, mock data). See the section below.

## Features

### Public website (`/`)

- **Hero** — title, subtitle, and calls to action read from `site_settings` in Supabase.
- **Award categories** — grid of cards with a detail modal, order and "featured" flag managed from the admin panel, FR/EN fields and Cloudinary icon.
- **Vision** — multilingual vision text and image.
- **Partners & sponsors** — grid of active partners with logos and links.
- **Latest news** — published articles with multi-image galleries and a modal reader.
- **Application form** — React Hook Form + Zod validation (including a minimum message length), drag-and-drop upload of up to several files with a 5 MB per-file limit via Cloudinary (`aei-awards/applications`), insertion into `applications` with status `pending`, and a best-effort confirmation email through the `send-application-confirmation` Edge Function.
- **Contact section** — form saved to `contact_messages` plus a best-effort `send-contact-notification` Edge Function call; contact details come from `site_settings`.
- **Bilingual FR/EN** — interface strings loaded at runtime with `i18next-http-backend` from `public/locales/{fr,en}/common.json` (default `fr`, fallback `en`); dynamic content uses `_fr` / `_en` columns in Supabase.
- **Design** — Tailwind CSS with Radix/shadcn-style primitives, Framer Motion animations, Embla carousel, React Hot Toast notifications, and the slate/gold visual identity.

### Admin panel (`/admin`)

Authentication uses Supabase Auth (`signInWithPassword`) followed by a check that the user's UUID exists in `admin_users`. `ProtectedRoute` redirects unauthenticated users to `/admin` and shows a 403 page for authenticated non-admins; unknown paths redirect to `/`.

| Route | Capabilities |
| --- | --- |
| `/admin/dashboard` | Overview statistics and recent applications |
| `/admin/categories` | Categories CRUD, featured toggle, icon upload to Cloudinary (`aei-awards/categories`) |
| `/admin/jury` | Jury members CRUD with photo upload (`aei-awards/jury`) |
| `/admin/partners` | Partners CRUD, active toggle, logo upload (`aei-awards/partners`) |
| `/admin/news` | News CRUD with multiple images (`aei-awards/news` and `news_images`) |
| `/admin/applications` | Application list with status filter (`pending`, `reviewed`, `accepted`, `rejected`), detail view with uploaded files, status change, and admin notes |
| `/admin/messages` | Contact messages list, detail view, mark read, delete |
| `/admin/settings` | Key/value site settings: hero titles/subtitles FR/EN, contact email, phone, address FR/EN |
| `/admin/vision` | Multilingual vision content and image |

### Database (`supabase_schema.sql`)

Run the complete SQL file in your Supabase project to create the schema:

- **Tables:** `award_categories`, `jury_members`, `partners`, `applications`, `news`, `news_images`, `contact_messages`, `admin_users`, `site_settings`, `vision_content`.
- **Triggers:** `updated_at` maintenance triggers.
- **Row Level Security:** enabled on all tables. Public read access is limited to published/active content tables; anonymous users may insert into `applications` and `contact_messages`; admin users (matched against `admin_users`) have full access, with an `is_admin()` SQL helper.
- **Seed data:** default site settings and vision content are inserted by the script.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 18.3, Vite 6, Tailwind CSS 3.4, Radix UI primitives (`src/components/ui`), Framer Motion 11, `lucide-react`, Embla Carousel |
| State & routing | Zustand 5, React Router 6 |
| Forms & validation | React Hook Form, Zod (`@hookform/resolvers`), React Hot Toast |
| Internationalization | i18next, react-i18next, i18next-http-backend |
| Backend | Supabase (`@supabase/supabase-js` 2.x): Auth, PostgreSQL, RLS |
| Media | Cloudinary unsigned uploads (`src/lib/cloudinary.js`) |

## Project structure

```text
AEI/
|-- src/
|   |-- main.jsx / App.jsx        # entry point and route definitions
|   |-- index.css
|   |-- components/
|   |   |-- ui/                   # Radix-based UI primitives
|   |   |-- layout/               # Navbar, Footer
|   |   |-- sections/             # Hero, Categories, Vision, Partners, News, Apply, Contact
|   |   `-- admin/                # AdminLayout, ProtectedRoute
|   |-- pages/
|   |   |-- HomePage.jsx
|   |   `-- admin/                # AdminLogin, Dashboard, AdminCategories, AdminJury, AdminPartners,
|   |                             # AdminNews, AdminApplications, AdminMessages, AdminSettings, AdminVision
|   |-- lib/                      # supabaseClient.js, cloudinary.js, i18n.js, animations.js, utils.js
|   `-- stores/                   # authStore.js (Supabase auth + admin flag), appStore.js (language/notifications)
|-- public/
|   |-- locales/{fr,en}/common.json
|   |-- logo.svg
|   `-- _redirects               # SPA fallback for Netlify-style hosting
|-- supabase_schema.sql           # database schema, RLS policies, triggers, seed data
|-- AEI_NEW_DESIGN/               # independent browser-native prototype (see below)
|-- index.html
|-- vite.config.js                # `@` alias -> ./src
|-- tailwind.config.js / postcss.config.js / eslint.config.js
|-- ecosystem.config.cjs          # PM2 config running `vite preview` on port 3000
|-- CLAUDE.md
`-- package.json
```

## Getting started

### Prerequisites

- Node.js 18+ and npm
- A Supabase project and a Cloudinary account

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the repository root:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=your-unsigned-upload-preset
```

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` configure the Supabase client in `src/lib/supabaseClient.js`.
- `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` configure unsigned uploads in `src/lib/cloudinary.js` (the preset must be an **unsigned** preset).
- Vite exposes these values to the client at build time; never put a Supabase service-role key or other server secret in this file. The Supabase anon key is a public client credential — access control relies on the RLS policies in `supabase_schema.sql`.

### 3. Set up the database

1. Open your Supabase project's **SQL Editor**.
2. Run the entire contents of [`supabase_schema.sql`](supabase_schema.sql). This creates the tables, triggers, RLS policies, the `is_admin()` helper, and seed data.

### 4. Create an admin user

1. In the Supabase dashboard, go to **Authentication → Users** and create (or invite) a user.
2. Copy that user's UUID from the **Users** table.
3. Run the following in the SQL Editor:

```sql
INSERT INTO admin_users (user_id) VALUES ('YOUR-USER-UUID');
```

Without a matching `admin_users` row, a signed-in user can authenticate at `/admin` but is not granted admin access or write permissions.

### 5. Configure Cloudinary

Create an **unsigned** upload preset in Cloudinary and set its name and your cloud name in `.env`. The admin pages upload to folders under `aei-awards/` (`categories`, `jury`, `partners`, `news`, `vision`, and `applications`).

### 6. Run locally

```bash
npm run dev        # Vite dev server with HMR
npm run build      # production build in dist/
npm run preview    # preview the production build
npm run lint       # ESLint with --max-warnings 0
```

- Public site: `http://localhost:5173/` (default Vite port)
- Admin panel: `http://localhost:5173/admin`

For a self-hosted Node deployment, `ecosystem.config.cjs` runs `vite preview --port 3000 --host 0.0.0.0` under PM2. `public/_redirects` provides the SPA catch-all rule for static hosts such as Netlify.

### About email notifications (Edge Functions)

The application calls two Supabase Edge Functions on a best-effort basis:

- `send-application-confirmation` after an application is inserted
- `send-contact-notification` after a contact message is inserted

These function implementations are **not included in this repository** (there is no `supabase/functions/` directory), and the calls are wrapped in `try/catch`, so the forms still save to Supabase if the functions are not deployed. Deploy your own functions with those names in your Supabase project if you want email notifications.

## `AEI_NEW_DESIGN/` — browser-native design prototype

`AEI_NEW_DESIGN/` is an independent prototype kept alongside the main app; it shares no imports or build output with `src/`.

- **Run:** open `AEI_NEW_DESIGN/AEI Awards.html` directly in a browser. React 18.3.1, ReactDOM, and Babel standalone 7.29.0 are loaded from CDN with integrity hashes, and JSX components in `src/` are transpiled in the browser. No install or build step is needed.
- **Variants:** `AEI Awards.html` (standard, loads `src/` via relative paths), `AEI Awards (source).html` (commented development variant), `AEI Awards (standalone).html` (single self-contained file with all sources inlined).
- **Data:** all content and FR/EN strings come from mock data in `src/data.js`; `src/services.js` is a mocked service layer intended as the swap point for real Supabase/Cloudinary services. `src/store.js` is a small Zustand-style store; `src/store/authStore.js` provides demo-only local admin authentication, not real security.
- **Sections:** Hero, Stats band, Categories, Vision, Partners, News, Jury, Apply band, application form, and contact form, plus a prototype admin area (dashboard, categories, jury, partners, news, applications, messages, settings, vision).
- **Notes:** the prototype's `package.json`, `vite.config.js`, `index.html`, and `src/main.jsx` are a partial Vite scaffold; the supported way to view the prototype is the standalone HTML entry point above. Prototype screenshots are in `AEI_NEW_DESIGN/scraps/`, and design notes are in `AEI_NEW_DESIGN/CLAUDE.md` and `AEI_NEW_DESIGN/docs/project_describtion.md`.

## Contributing

This is a collaborative project. Before committing, make sure `.env` is not tracked (it is ignored by `.gitignore`) and do not place real credentials, service-role keys, or private user data in source files, seed data, or documentation.

## License

No `LICENSE` file is included in this repository. It is a collaborative project; copyright in the code belongs to its respective contributors. Contact the maintainers before reusing or redistributing the code or assets.
