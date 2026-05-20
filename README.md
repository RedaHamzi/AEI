# AEI Awards - Official Website

**Algeria Excellence & Innovation Awards** – Official platform to present the awards, accept applications, showcase partners, jury members, and latest news.

---

## Live URLs
- **Development Preview**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 + Vite | Frontend framework |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations (page transitions, scroll reveals, hover effects) |
| shadcn/ui (Radix) | Accessible, customizable components |
| Zustand | State management (auth, UI, language) |
| Supabase | Backend: Auth, PostgreSQL, RLS, Edge Functions |
| Cloudinary | File upload (unsigned preset – direct from frontend) |
| i18next-http | Internationalization (FR/EN) |
| React Hook Form + Zod | Forms with schema validation |
| React Hot Toast | Notifications |

---

## Completed Features

### Public Website (Homepage)
- **Hero Section** – Dynamic title/subtitle from `site_settings`, animated geometric background with gold accents, CTAs
- **Award Categories** – Grid of cards with modal detail view, Framer Motion stagger animations
- **Vision Section** – Multilingual text + Cloudinary image, animated
- **Partners & Sponsors** – Responsive grid / marquee with grayscale-to-color hover effect
- **Latest News** – Last 3 articles with images, horizontal scroll on mobile
- **Apply Form** – Full Cloudinary multi-file upload, Zod validation, Supabase insert, email via Edge Function
- **Contact Section** – Form + dynamic contact info from `site_settings`

### Admin Panel (`/admin`)
- Login via Supabase Auth with admin verification
- Protected routes (403 if not admin)
- Sidebar layout with responsive mobile drawer
- **Dashboard** – Stats overview + recent applications table
- **Manage Categories** – CRUD, reorder, toggle featured, Cloudinary icon upload
- **Manage Jury** – CRUD, photo upload
- **Manage Partners/Sponsors** – CRUD, toggle active, logo upload
- **Manage News** – CRUD with multiple image uploads, existing image management
- **Manage Applications** – List with status filters, detail view, status updates, admin notes
- **Contact Messages** – List, view, mark read, delete
- **Site Settings** – Edit hero texts, contact info
- **Vision Content** – Edit multilingual content + image upload

### Design System
- **Colors**: Slate 900 (#0F172A), Gold (#D4AF37), Background (#F8FAFC)
- **Typography**: Inter (body), Poppins (headings), Playfair Display (italic accents)
- **Components**: Glassmorphism cards, gold CTAs, rounded-full inputs
- **Animations**: Framer Motion scroll reveals, hover lifts, page transitions

---

## Setup Instructions

### 1. Clone and Install
```bash
git clone <repo>
cd aei-awards
npm install
```

### 2. Environment Variables
Create `.env` file:
```env
VITE_SUPABASE_URL=https://mwsnzbbspyzyupntbawb.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_CLOUDINARY_CLOUD_NAME=dft9epk7d
VITE_CLOUDINARY_UPLOAD_PRESET=aei_preset
```

### 3. Supabase Database Setup
1. Go to your Supabase project → SQL Editor
2. Run the entire contents of `supabase_schema.sql`
3. This creates all tables, RLS policies, triggers, and default data

### 4. Create an Admin User
1. Go to Supabase Dashboard → Authentication → Users → Invite User
2. Sign in with the new user
3. Get the user UUID from Auth > Users table
4. Run in SQL Editor:
   ```sql
   INSERT INTO admin_users (user_id) VALUES ('YOUR-USER-UUID');
   ```

### 5. Cloudinary Setup
1. Create a Cloudinary account at cloudinary.com
2. Go to Settings → Upload → Upload presets
3. Create an unsigned preset named `aei_preset`
4. Update `VITE_CLOUDINARY_CLOUD_NAME` with your cloud name

### 6. Run Development Server
```bash
npm run dev          # Vite dev server (HMR)
# OR
npm run build && npm run preview  # Production preview
```

---

## Supabase Edge Functions (Email)

Deploy these functions from the `supabase/functions/` directory:

### `send-application-confirmation`
Sends a confirmation email to the applicant after submitting.

### `send-contact-notification`
Sends a notification email to the admin when a contact message is received.

---

## Data Architecture

| Table | Purpose |
|---|---|
| `award_categories` | Award categories (multilingual, with Cloudinary icons) |
| `jury_members` | Jury members (multilingual bio, Cloudinary photo) |
| `partners` | Partners/sponsors (Cloudinary logo, active toggle) |
| `applications` | Candidature submissions with file URLs array |
| `news` | News articles (multilingual) |
| `news_images` | One-to-many images for news articles |
| `contact_messages` | Contact form submissions |
| `admin_users` | Links Supabase Auth users to admin role |
| `site_settings` | Key-value store for dynamic content |
| `vision_content` | Vision section content (multilingual) |

---

## Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn/Radix UI primitives (Button, Input, Dialog, etc.)
│   ├── layout/      # Navbar, Footer
│   ├── sections/    # Homepage sections (Hero, Categories, Vision, etc.)
│   └── admin/       # Admin layout, ProtectedRoute
├── pages/
│   ├── HomePage.jsx
│   └── admin/       # All admin pages (Dashboard, Categories, etc.)
├── lib/
│   ├── supabaseClient.js
│   ├── cloudinary.js
│   ├── i18n.js
│   └── utils.js
├── stores/
│   ├── authStore.js   # Zustand auth store
│   └── appStore.js    # Zustand app store (language, notifications)
└── App.jsx

public/
├── locales/
│   ├── fr/common.json
│   └── en/common.json
└── logo.svg
```

---

## Deployment Status
- **Platform**: Vite build (can deploy to Vercel, Netlify, or Cloudflare Pages)
- **Status**: Development Ready
- **Last Updated**: 2025-05-20
