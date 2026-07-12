-- CreatorAI Supabase SQL for Settings-related tables
-- Safe to run in the Supabase SQL Editor
-- Does not modify existing project tables

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  default_tone text default 'Professional',
  default_platform text default 'Instagram',
  default_length text default 'Medium',
  created_at timestamptz default now()
);

create table if not exists public.user_appearance (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text default 'dark',
  accent_color text default 'blue',
  glass_ui boolean default true,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.user_appearance enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;
drop policy if exists "profiles_delete_own" on public.profiles;

drop policy if exists "user_preferences_select_own" on public.user_preferences;
drop policy if exists "user_preferences_insert_own" on public.user_preferences;
drop policy if exists "user_preferences_update_own" on public.user_preferences;
drop policy if exists "user_preferences_delete_own" on public.user_preferences;

drop policy if exists "user_appearance_select_own" on public.user_appearance;
drop policy if exists "user_appearance_insert_own" on public.user_appearance;
drop policy if exists "user_appearance_update_own" on public.user_appearance;
drop policy if exists "user_appearance_delete_own" on public.user_appearance;

create policy "profiles_select_own"
  on public.profiles
  for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles
  for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "profiles_delete_own"
  on public.profiles
  for delete
  using (auth.uid() = id);

create policy "user_preferences_select_own"
  on public.user_preferences
  for select
  using (auth.uid() = user_id);

create policy "user_preferences_insert_own"
  on public.user_preferences
  for insert
  with check (auth.uid() = user_id);

create policy "user_preferences_update_own"
  on public.user_preferences
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_preferences_delete_own"
  on public.user_preferences
  for delete
  using (auth.uid() = user_id);

create policy "user_appearance_select_own"
  on public.user_appearance
  for select
  using (auth.uid() = user_id);

create policy "user_appearance_insert_own"
  on public.user_appearance
  for insert
  with check (auth.uid() = user_id);

create policy "user_appearance_update_own"
  on public.user_appearance
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_appearance_delete_own"
  on public.user_appearance
  for delete
  using (auth.uid() = user_id);
