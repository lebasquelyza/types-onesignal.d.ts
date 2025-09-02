
create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid unique,
  email text unique,
  first_name text,
  first_free_session_used boolean default false,
  current_plan text,
  addons jsonb default '[]'::jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade,
  title text,
  notes text,
  happened_at timestamp with time zone default now()
);

create table if not exists progress_entries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade,
  date date,
  distance_km numeric,
  time_min numeric,
  pr_name text,
  pr_value numeric
);

create table if not exists motivation_preferences (
  user_id uuid primary key references profiles(id) on delete cascade,
  frequency text check (frequency in ('daily','weekly')) default 'daily',
  hour int default 9
);

create table if not exists purchases (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id),
  kind text,
  amount numeric,
  currency text,
  created_at timestamp with time zone default now()
);

alter table profiles enable row level security;
create policy "read own profile" on profiles for select using (auth.uid() = auth_user_id);
create policy "update own profile" on profiles for update using (auth.uid() = auth_user_id);
create policy "insert own profile" on profiles for insert with check (auth.uid() = auth_user_id);
