## What is this project?
We are building the official website for the AEI Awards (Algeria Excellence & Innovation Awards). This is a high‑end, professional website that will present the awards to the world, allow people to apply online, and showcase the partners, jury members, and latest news.

---



## 🛠️ Technologies Used (As requested)

| Technology | Purpose |
|------------|---------|
| **React** (with Vite or Next.js) | Frontend framework |
| **Tailwind CSS** | Utility-first styling |
| **Zustand** | State management (auth, UI) |
| **Framer Motion** | Animations (page transitions, hover effects, scroll reveals) |
| **shadcn/ui** | Accessible, customizable component library (buttons, dialogs, tables, forms) |
| **Supabase** | Backend-as-a-Service (Auth, PostgreSQL, RLS, Edge Functions) |
| **Cloudinary** | File storage & upload (unsigned preset, frontend direct upload) |
| **i18n-http** | Internationalization (FR/EN) |
| **React Hook Form** | Form handling + validation |
| **Zod** | Schema validation (optional but recommended) |


---

## 🗄️ Database Schema (PostgreSQL) – REVISED

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================
-- 1. AWARD CATEGORIES (multilingual)
-- =====================
CREATE TABLE award_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  icon_url TEXT, -- optional Cloudinary icon
  "order" INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 2. JURY MEMBERS (multilingual)
-- =====================
CREATE TABLE jury_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  title_fr TEXT,
  title_en TEXT,
  bio_fr TEXT,
  bio_en TEXT,
  photo_url TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 3. PARTNERS / SPONSORS
-- =====================
CREATE TABLE partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  website_url TEXT,
  type TEXT CHECK (type IN ('partner', 'sponsor')) DEFAULT 'partner',
  "order" INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 4. APPLICATIONS (candidatures)
-- =====================
CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  user_phone TEXT,
  company_name TEXT,
  category_id UUID REFERENCES award_categories(id) ON DELETE SET NULL,
  message TEXT,
  file_urls TEXT[] DEFAULT '{}', -- array of Cloudinary URLs
  status TEXT CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected')) DEFAULT 'pending',
  admin_notes TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 5. NEWS (multilingual, multiple images)
-- =====================
CREATE TABLE news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  content_fr TEXT,
  content_en TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Separate table for news images (one-to-many)
CREATE TABLE news_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  news_id UUID REFERENCES news(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption_fr TEXT,
  caption_en TEXT,
  "order" INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 6. CONTACT MESSAGES
-- =====================
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 7. ADMIN USERS (link to Supabase Auth)
-- =====================
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 8. SITE SETTINGS (key-value)
-- =====================
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default settings
INSERT INTO site_settings (key, value) VALUES
  ('hero_title_fr', 'AEI Awards - Algérie Excellence & Innovation'),
  ('hero_title_en', 'AEI Awards - Algeria Excellence & Innovation'),
  ('hero_subtitle_fr', 'Célébrons l''excellence et l''innovation algérienne'),
  ('hero_subtitle_en', 'Celebrating Algerian excellence and innovation'),
  ('contact_email', 'contact@aeiawards.dz'),
  ('phone', '+213 123 456 789'),
  ('address_fr', 'Alger, Algérie'),
  ('address_en', 'Algiers, Algeria');

-- =====================
-- 9. VISION CONTENT (multilingual)
-- =====================
CREATE TABLE vision_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  content_fr TEXT NOT NULL,
  content_en TEXT NOT NULL,
  image_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default vision content
INSERT INTO vision_content (title_fr, title_en, content_fr, content_en) VALUES
  ('Notre Vision', 'Our Vision', 
   'Faire de l''Algérie un hub régional d''excellence et d''innovation technologique...',
   'Making Algeria a regional hub for excellence and technological innovation...');

-- =====================
-- TRIGGERS: auto update updated_at
-- =====================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_award_categories_updated_at BEFORE UPDATE ON award_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_jury_members_updated_at BEFORE UPDATE ON jury_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_partners_updated_at BEFORE UPDATE ON partners FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON news FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_vision_content_updated_at BEFORE UPDATE ON vision_content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================
-- ROW LEVEL SECURITY (RLS)
-- =====================

-- Enable RLS on all tables
ALTER TABLE award_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE jury_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE vision_content ENABLE ROW LEVEL SECURITY;

-- 1. Public read access for visible content
CREATE POLICY "Public can view award_categories" ON award_categories FOR SELECT USING (true);
CREATE POLICY "Public can view jury_members" ON jury_members FOR SELECT USING (true);
CREATE POLICY "Public can view active partners" ON partners FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view published news" ON news FOR SELECT USING (published_at <= NOW());
CREATE POLICY "Public can view news_images" ON news_images FOR SELECT USING (true);
CREATE POLICY "Public can view site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public can view vision_content" ON vision_content FOR SELECT USING (true);

-- 2. Public INSERT (applications, contact messages)
CREATE POLICY "Anyone can submit application" ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can send contact message" ON contact_messages FOR INSERT WITH CHECK (true);

-- 3. Admin full access (only if user_id in admin_users)
CREATE POLICY "Admin full access on award_categories" ON award_categories FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on jury_members" ON jury_members FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on partners" ON partners FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on applications" ON applications FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on news" ON news FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on news_images" ON news_images FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on contact_messages" ON contact_messages FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on site_settings" ON site_settings FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on vision_content" ON vision_content FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid());
END;

$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE POLICY "Admin can view own row" ON admin_users
  FOR SELECT USING (auth.uid() = user_id);
```







## 🧩 Detailed UI Explanation (Matching Revisions)

### General Layout
- **Header**: Logo (left), nav links (Home, Apply, Contact – Categories, Vision, Sponsors are SECTIONS on home, so no separate menu items for them), language switcher (FR/EN). No admin button.
- **Footer**: dynamic contact info from `site_settings`, social icons, copyright.
- there is no hover or select effect except input fileds,all click effects are pop effect

### Homepage Sections (all in one scrollable page)

#### Section 1: Hero
- Dynamic tagline from `site_settings` keys: `hero_title_fr/en`, `hero_subtitle_fr/en`.
- Animated background (tech particles or abstract lines).
- CTA: “Submit Your Application” → scrolls to Apply section (or navigates to `/apply`).

#### Section 2: Award Categories
- Fetch from `award_categories` (order by `order`, optionally `is_featured` first).
- Grid display (responsive: 1/2/3 columns). Each card: icon (Cloudinary), name (FR/EN), short description.
- Clicking a card shows a modal with full description.
- Framer Motion stagger children.

#### Section 3: Vision
- Fetch from `vision_content` table (single row, multilingual).
- Layout: left side text (title + content), right side image (if available) or abstract illustration.
- Animate with fade-in.

#### Section 4: Partners & Sponsors
- Fetch from `partners` where `is_active = true`.
- Two rows: “Sponsors” (type='sponsor'), “Partners” (type='partner').
- Logos in a marquee/slider or responsive grid (grayscale on hover becomes color).

#### Section 5: Latest News
- Fetch last 3 news from `news` (with their images from `news_images`).
- Horizontal scroll on mobile, grid on desktop.
- Each news card: first image + title (FR/EN) + excerpt.

#### Section 6: Apply / Candidatures (form)
- Form fields (name, email, phone, company, category dropdown from `award_categories`, message, file upload multiple).
- Cloudinary upload logic in frontend (unsigned preset). Show previews, remove files.
- Submit: insert into `applications`, send email (Edge Function).
- Success toast notification.

#### Section 7: Contact
- Form (name, email, phone, message) + contact info from `site_settings` (address, phone, email).
- Submit: insert into `contact_messages` + email notification.

### Admin Panel (`/admin`) – No public link
- **Login** via Supabase Auth. After login, check `admin_users` table. If not admin, 403.
- **Dashboard** (sidebar + main content):
  - Manage Award Categories (CRUD, reorder, toggle featured)
  - Manage Jury Members (CRUD)
  - Manage Partners/Sponsors (CRUD, toggle active)
  - Manage News (CRUD + multiple images upload via Cloudinary, reorder images)
  - Manage Applications (list with filters by status, view details, update status, admin notes)
  - Contact Messages (list, mark read, delete)
  - Site Settings (edit hero text, contact info, etc.)
  - Vision Content (edit title, content, upload image)
- Use shadcn DataTable for lists, Dialog for forms, Toast for notifications.

### Zustand Store
- `useAuthStore`: user, session, isAdmin, login, logout.
- `useAppStore`: loading state, notifications, language (though i18n handles locale, store can sync).

### i18n-http Setup
- Translation files in `/public/locales/{fr,en}/common.json` for static UI (buttons, labels, nav).
- Dynamic content from DB uses `_fr` or `_en` fields based on current language.

### Email Sender
- from the front end

.env:
VITE_CLOUDINARY_CLOUD_NAME=dft9epk7d
VITE_CLOUDINARY_UPLOAD_PRESET=aei_preset
SUPABASE_URL=https://mwsnzbbspyzyupntbawb.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13c256YmJzcHl6eXVwbnRiYXdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODg0MzMsImV4cCI6MjA5NDg2NDQzM30.0q_4hklxyR7GQpJjrOiwjqRqhS3SVb-BfoBXTuN_a8A


