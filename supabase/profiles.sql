-- Same schema as supabase/migrations/20261129183000_create_profiles.sql.
-- Apply the migration. This file is the readable copy.
-- Then add Clerk as a third-party auth provider in Supabase, using your Clerk Frontend API URL.
-- The app sends the Clerk session token. Policies allow each person to read and write only their own row.
-- Put the project URL and the anon key in .env. Never put the service role key in this app.

create table if not exists public.profiles (
  user_id text primary key,
  first_name text not null default '',
  last_name text not null default '',
  email text not null default '',
  situation text not null default '',
  target_role text not null default '',
  location text not null default '',
  summary text not null default '',
  avatar_url text not null default '',
  onboarded boolean not null default false,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;

create policy profiles_select_own
  on public.profiles
  for select
  to authenticated
  using ((select auth.jwt() ->> 'sub') = user_id);

create policy profiles_insert_own
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.jwt() ->> 'sub') = user_id);

create policy profiles_update_own
  on public.profiles
  for update
  to authenticated
  using ((select auth.jwt() ->> 'sub') = user_id)
  with check ((select auth.jwt() ->> 'sub') = user_id);
