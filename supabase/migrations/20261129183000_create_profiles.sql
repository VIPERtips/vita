-- Career profiles for signed-in Vita users.
-- Each row is keyed by the Clerk user id in the session token subject claim.
-- Clerk must be a Supabase third-party auth provider or these policies reject the app.

create table public.profiles (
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
