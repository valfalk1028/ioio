-- TEYVAT FILM PROJECT: initial schema foundation
-- Review and apply in Supabase SQL Editor only after creating a project.
-- RLS is enabled by default on every application table.
-- Admin write policies must be added only after the admin identity is chosen.

create extension if not exists pgcrypto;

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text,
  description text,
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  display_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contests (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  edition text,
  description text,
  rules_markdown text,
  submission_starts_at timestamptz,
  submission_ends_at timestamptz,
  voting_starts_at timestamptz,
  voting_ends_at timestamptz,
  results_published_at timestamptz,
  allowed_formats text[] not null default array['image','video'],
  max_entries_per_email integer not null default 1,
  entrant_vote_count integer not null default 2,
  organizer_vote_count integer not null default 3,
  public_vote_count integer not null default 1,
  self_voting_allowed boolean not null default true,
  status text not null default 'draft' check (status in ('draft','submission','review','voting','closed','archived')),
  results_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  contest_id uuid not null references public.contests(id) on delete cascade,
  slug text not null,
  entrant_email_normalized text not null,
  author_name text,
  uid text,
  title text not null,
  description text not null,
  format text not null check (format in ('image','video')),
  image_url text,
  image_public_id text,
  youtube_url text,
  review_status text not null default 'pending' check (review_status in ('pending','approved','rejected')),
  is_public boolean not null default false,
  is_manual_entry boolean not null default false,
  created_at timestamptz not null default now(),
  unique (contest_id, slug)
);

create table if not exists public.contest_voter_eligibility (
  id uuid primary key default gen_random_uuid(),
  contest_id uuid not null references public.contests(id) on delete cascade,
  email_normalized text not null,
  voter_type text not null check (voter_type in ('entrant','organizer','public')),
  vote_limit integer not null check (vote_limit > 0),
  token_hash text,
  token_expires_at timestamptz,
  created_at timestamptz not null default now(),
  unique (contest_id, email_normalized)
);

create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  contest_id uuid not null references public.contests(id) on delete cascade,
  entry_id uuid not null references public.entries(id) on delete cascade,
  voter_eligibility_id uuid not null references public.contest_voter_eligibility(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (voter_eligibility_id, entry_id)
);

create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text,
  excerpt text,
  body text not null default '',
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  author text,
  category text,
  excerpt text,
  body text not null default '',
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.video_works (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  category text,
  creator text,
  youtube_url text not null,
  thumbnail_url text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
alter table public.projects enable row level security;
alter table public.contests enable row level security;
alter table public.entries enable row level security;
alter table public.contest_voter_eligibility enable row level security;
alter table public.votes enable row level security;
alter table public.news_posts enable row level security;
alter table public.blog_posts enable row level security;
alter table public.video_works enable row level security;

-- Public read-only policies for published content.
create policy "Public can read published projects" on public.projects
for select using (status = 'published');

create policy "Public can read public contests" on public.contests
for select using (status in ('submission','review','voting','closed','archived'));

create policy "Public can read approved public entries" on public.entries
for select using (is_public = true and review_status = 'approved');

create policy "Public can read published news" on public.news_posts
for select using (status = 'published');

create policy "Public can read published blog posts" on public.blog_posts
for select using (status = 'published');

create policy "Public can read published video works" on public.video_works
for select using (status = 'published');

-- Intentionally no public policies for voter eligibility, votes, or site settings.
-- Admin-only write policies and secure RPC voting functions must be added
-- after the admin account and server-side authorization approach are finalized.
