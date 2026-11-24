-- Adimire Ent Enterprise 2.0 — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Run in Supabase SQL Editor or via `supabase db push`

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enumerated Role & Status Types
DO $$ BEGIN
  CREATE TYPE app_role AS ENUM ('ADMIN', 'EDITOR', 'CLIENT');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE project_type AS ENUM ('INTERNAL_PROTOTYPE', 'CONCEPT_PLATFORM', 'REFERENCE_ARCHITECTURE', 'CLIENT_WORK');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE inquiry_status AS ENUM ('NEW', 'CONTACTED', 'IN_DISCUSSION', 'PROPOSAL_SENT', 'WON', 'CLOSED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  job_title TEXT,
  bio TEXT,
  avatar_url TEXT,
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 2. user_roles (Isolated from profiles so users cannot self-escalate role)
CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'CLIENT',
  assigned_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_user_roles_role ON public.user_roles(role);
DROP TRIGGER IF EXISTS trg_user_roles_updated_at ON public.user_roles;
CREATE TRIGGER trg_user_roles_updated_at BEFORE UPDATE ON public.user_roles FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- Helper function for RLS role enforcement
CREATE OR REPLACE FUNCTION public.has_role(target_roles app_role[])
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = ANY(target_roles)
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Automatic profile & default CLIENT role provisioning on signup
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, email_verified)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email_confirmed_at IS NOT NULL
  ) ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'CLIENT')
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. services
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT,
  category TEXT NOT NULL,
  short_desc TEXT NOT NULL,
  full_desc TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'Sparkles',
  layout_variant TEXT NOT NULL DEFAULT 'standard',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  business_problems JSONB NOT NULL DEFAULT '[]'::jsonb,
  approach_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  process_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  use_cases JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_services_slug ON public.services(slug);
DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at BEFORE UPDATE ON public.services FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 4. portfolio_projects
CREATE TABLE IF NOT EXISTS public.portfolio_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  client_label TEXT NOT NULL DEFAULT 'Adimire Ent — Internal Prototype',
  project_type project_type NOT NULL DEFAULT 'INTERNAL_PROTOTYPE',
  status TEXT NOT NULL DEFAULT 'PROTOTYPE',
  category TEXT NOT NULL,
  industry TEXT NOT NULL,
  description TEXT NOT NULL,
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  tech_stack JSONB NOT NULL DEFAULT '[]'::jsonb,
  screenshots JSONB NOT NULL DEFAULT '[]'::jsonb,
  live_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_portfolio_slug ON public.portfolio_projects(slug);
DROP TRIGGER IF EXISTS trg_portfolio_updated_at ON public.portfolio_projects;
CREATE TRIGGER trg_portfolio_updated_at BEFORE UPDATE ON public.portfolio_projects FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 5. inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT NOT NULL,
  budget TEXT,
  message TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'contact_form',
  status inquiry_status NOT NULL DEFAULT 'NEW',
  assigned_to TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_inquiries_user ON public.inquiries(user_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_email ON public.inquiries(email);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(status);
DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON public.inquiries;
CREATE TRIGGER trg_inquiries_updated_at BEFORE UPDATE ON public.inquiries FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. blog_posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT,
  author TEXT NOT NULL DEFAULT 'Adimire Engineering Team',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  category TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_blog_slug ON public.blog_posts(slug);
DROP TRIGGER IF EXISTS trg_blog_updated_at ON public.blog_posts;
CREATE TRIGGER trg_blog_updated_at BEFORE UPDATE ON public.blog_posts FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 7. job_openings
CREATE TABLE IF NOT EXISTS public.job_openings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Narhe, Pune / Hybrid',
  employment_type TEXT NOT NULL DEFAULT 'FULL_TIME',
  experience TEXT NOT NULL,
  description TEXT NOT NULL,
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  perks JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_jobs_slug ON public.job_openings(slug);
DROP TRIGGER IF EXISTS trg_jobs_updated_at ON public.job_openings;
CREATE TRIGGER trg_jobs_updated_at BEFORE UPDATE ON public.job_openings FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 8. job_applications
CREATE TABLE IF NOT EXISTS public.job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.job_openings(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  portfolio_url TEXT,
  resume_text TEXT,
  resume_storage_path TEXT,
  resume_file_name TEXT,
  resume_mime_type TEXT,
  resume_size_bytes INTEGER,
  cover_letter TEXT,
  status TEXT NOT NULL DEFAULT 'PENDING',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_apps_job ON public.job_applications(job_id);
CREATE INDEX IF NOT EXISTS idx_apps_status ON public.job_applications(status);
DROP TRIGGER IF EXISTS trg_apps_updated_at ON public.job_applications;
CREATE TRIGGER trg_apps_updated_at BEFORE UPDATE ON public.job_applications FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 9. project_updates
CREATE TABLE IF NOT EXISTS public.project_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  project_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'IN_PROGRESS',
  milestone TEXT NOT NULL,
  summary TEXT NOT NULL,
  updated_by TEXT NOT NULL DEFAULT 'Admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_project_updates_user ON public.project_updates(user_id);
DROP TRIGGER IF EXISTS trg_project_updates_updated_at ON public.project_updates;
CREATE TRIGGER trg_project_updates_updated_at BEFORE UPDATE ON public.project_updates FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_openings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_updates ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES
CREATE POLICY "Users read own profile or admin reads all" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Users update own profile without escalating" ON public.profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE POLICY "Users read own role or admin reads all" ON public.user_roles FOR SELECT USING (auth.uid() = user_id OR public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Only ADMIN modifies roles" ON public.user_roles FOR ALL USING (public.has_role(ARRAY['ADMIN']::app_role[]));

CREATE POLICY "Public reads services" ON public.services FOR SELECT USING (TRUE);
CREATE POLICY "ADMIN and EDITOR manage services" ON public.services FOR ALL USING (public.has_role(ARRAY['ADMIN', 'EDITOR']::app_role[]));

CREATE POLICY "Public reads portfolio" ON public.portfolio_projects FOR SELECT USING (TRUE);
CREATE POLICY "ADMIN and EDITOR manage portfolio" ON public.portfolio_projects FOR ALL USING (public.has_role(ARRAY['ADMIN', 'EDITOR']::app_role[]));

CREATE POLICY "Public reads published blog posts" ON public.blog_posts FOR SELECT USING (is_published = TRUE OR public.has_role(ARRAY['ADMIN', 'EDITOR']::app_role[]));
CREATE POLICY "ADMIN and EDITOR manage blog posts" ON public.blog_posts FOR ALL USING (public.has_role(ARRAY['ADMIN', 'EDITOR']::app_role[]));

CREATE POLICY "Public reads active job openings" ON public.job_openings FOR SELECT USING (is_active = TRUE OR public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Only ADMIN manages job openings" ON public.job_openings FOR ALL USING (public.has_role(ARRAY['ADMIN']::app_role[]));

CREATE POLICY "Public submits inquiry" ON public.inquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Clients read own inquiries or admin reads all" ON public.inquiries FOR SELECT USING (user_id = auth.uid() OR public.has_role(ARRAY['ADMIN', 'EDITOR']::app_role[]));
CREATE POLICY "Only ADMIN updates or deletes inquiries" ON public.inquiries FOR UPDATE USING (public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Only ADMIN deletes inquiries" ON public.inquiries FOR DELETE USING (public.has_role(ARRAY['ADMIN']::app_role[]));

CREATE POLICY "Public submits job application" ON public.job_applications FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Only ADMIN reads or manages applications" ON public.job_applications FOR SELECT USING (public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Only ADMIN updates applications" ON public.job_applications FOR UPDATE USING (public.has_role(ARRAY['ADMIN']::app_role[]));

CREATE POLICY "Clients read own project updates or admin reads all" ON public.project_updates FOR SELECT USING (user_id = auth.uid() OR public.has_role(ARRAY['ADMIN']::app_role[]));
CREATE POLICY "Only ADMIN manages project updates" ON public.project_updates FOR ALL USING (public.has_role(ARRAY['ADMIN']::app_role[]));
