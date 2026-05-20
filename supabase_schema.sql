-- ============================================================
-- AEI AWARDS - Complete Supabase PostgreSQL Schema
-- Run this in your Supabase SQL editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================
-- 1. AWARD CATEGORIES (multilingual)
-- =====================
CREATE TABLE IF NOT EXISTS award_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name_fr TEXT NOT NULL,
  name_en TEXT NOT NULL,
  description_fr TEXT,
  description_en TEXT,
  icon_url TEXT,
  "order" INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 2. JURY MEMBERS (multilingual)
-- =====================
CREATE TABLE IF NOT EXISTS jury_members (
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
CREATE TABLE IF NOT EXISTS partners (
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
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  user_phone TEXT,
  company_name TEXT,
  category_id UUID REFERENCES award_categories(id) ON DELETE SET NULL,
  message TEXT,
  file_urls TEXT[] DEFAULT '{}',
  status TEXT CHECK (status IN ('pending', 'reviewed', 'accepted', 'rejected')) DEFAULT 'pending',
  admin_notes TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 5. NEWS (multilingual, multiple images)
-- =====================
CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  content_fr TEXT,
  content_en TEXT,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS news_images (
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
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 7. ADMIN USERS
-- =====================
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  role TEXT DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================
-- 8. SITE SETTINGS
-- =====================
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (key, value) VALUES
  ('hero_title_fr', 'AEI Awards - Algérie Excellence & Innovation'),
  ('hero_title_en', 'AEI Awards - Algeria Excellence & Innovation'),
  ('hero_subtitle_fr', 'Célébrons l''excellence et l''innovation algérienne'),
  ('hero_subtitle_en', 'Celebrating Algerian excellence and innovation'),
  ('contact_email', 'contact@aeiawards.dz'),
  ('phone', '+213 123 456 789'),
  ('address_fr', 'Alger, Algérie'),
  ('address_en', 'Algiers, Algeria')
ON CONFLICT (key) DO NOTHING;

-- =====================
-- 9. VISION CONTENT
-- =====================
CREATE TABLE IF NOT EXISTS vision_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  content_fr TEXT NOT NULL,
  content_en TEXT NOT NULL,
  image_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO vision_content (title_fr, title_en, content_fr, content_en) VALUES
  ('Notre Vision', 'Our Vision', 
   'Faire de l''Algérie un hub régional d''excellence et d''innovation technologique, en récompensant les acteurs qui façonnent l''avenir du pays.',
   'Making Algeria a regional hub for excellence and technological innovation, by rewarding the actors who shape the future of the country.')
ON CONFLICT DO NOTHING;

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

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_award_categories_updated_at') THEN
    CREATE TRIGGER update_award_categories_updated_at BEFORE UPDATE ON award_categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_jury_members_updated_at') THEN
    CREATE TRIGGER update_jury_members_updated_at BEFORE UPDATE ON jury_members FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_partners_updated_at') THEN
    CREATE TRIGGER update_partners_updated_at BEFORE UPDATE ON partners FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_applications_updated_at') THEN
    CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_news_updated_at') THEN
    CREATE TRIGGER update_news_updated_at BEFORE UPDATE ON news FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_site_settings_updated_at') THEN
    CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END$$;

-- =====================
-- ROW LEVEL SECURITY (RLS)
-- =====================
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

-- Public read policies
CREATE POLICY "Public can view award_categories" ON award_categories FOR SELECT USING (true);
CREATE POLICY "Public can view jury_members" ON jury_members FOR SELECT USING (true);
CREATE POLICY "Public can view active partners" ON partners FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view published news" ON news FOR SELECT USING (published_at <= NOW());
CREATE POLICY "Public can view news_images" ON news_images FOR SELECT USING (true);
CREATE POLICY "Public can view site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public can view vision_content" ON vision_content FOR SELECT USING (true);

-- Public INSERT
CREATE POLICY "Anyone can submit application" ON applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can send contact message" ON contact_messages FOR INSERT WITH CHECK (true);

-- Admin full access
CREATE POLICY "Admin full access on award_categories" ON award_categories FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on jury_members" ON jury_members FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on partners" ON partners FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on applications" ON applications FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on news" ON news FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on news_images" ON news_images FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on contact_messages" ON contact_messages FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on site_settings" ON site_settings FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin full access on vision_content" ON vision_content FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- Admin users can view their own row
CREATE POLICY "Admin can view own row" ON admin_users FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admin full access on admin_users" ON admin_users FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- Helper function
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid());
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================
-- HOW TO CREATE AN ADMIN USER:
-- 1. Sign up via Supabase Auth (https://app.supabase.com → Authentication)
-- 2. Get the user UUID from auth.users
-- 3. Run: INSERT INTO admin_users (user_id) VALUES ('YOUR-USER-UUID-HERE');
-- =====================
