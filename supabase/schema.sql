-- Sunshine Properties — run once in Supabase SQL Editor
-- Dashboard → SQL → New query → paste → Run

-- 1. Properties table
create table if not exists public.properties (
  id text primary key,
  name text not null,
  zone_id text not null,
  road text,
  segment text not null check (segment in ('commercial', 'residential')),
  deals text[] not null default array['lease', 'sale'],
  description text default '',
  image_url text,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists properties_updated_at on public.properties;
create trigger properties_updated_at
  before update on public.properties
  for each row execute function public.set_updated_at();

-- 3. Row Level Security
alter table public.properties enable row level security;

-- Public can read visible properties only
drop policy if exists "Public read visible properties" on public.properties;
create policy "Public read visible properties"
  on public.properties for select
  using (visible = true);

-- 4. Storage bucket for property photos (public read)
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do update set public = true;

-- Anyone can view photos
drop policy if exists "Public read property images" on storage.objects;
create policy "Public read property images"
  on storage.objects for select
  using (bucket_id = 'property-images');

-- Service role uploads via API (bypasses RLS) — no extra insert policy needed for admin API
