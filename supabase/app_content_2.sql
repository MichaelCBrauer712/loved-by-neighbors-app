-- After-launch content (design: /mnt/project-files/lbn-app/content-tables-2.md).
-- Additive only. Version 9 of the app never reads these tables.

-- ---------- free: notice at the top of the app ----------
create table if not exists public.app_notices (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  title text not null check (char_length(title) between 2 and 60),
  title_de text check (title_de is null or char_length(title_de) <= 70),
  text text not null check (char_length(text) between 10 and 300),
  text_de text check (text_de is null or char_length(text_de) <= 360),
  level text not null default 'info' check (level in ('info','warning')),
  audience text not null default 'all' check (audience in ('all','visitors','locals')),
  link text check (link is null or (link ~ '^https://' and char_length(link) <= 300)),
  starts_at timestamptz not null default now(),
  ends_at timestamptz check (ends_at is null or ends_at > starts_at),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------- paid ----------
alter table public.guide_places add column if not exists neighbor_votes integer
  check (neighbor_votes is null or neighbor_votes between 1 and 100000);

create table if not exists public.guide_fish (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  name text not null check (char_length(name) between 2 and 40),
  name_de text check (name_de is null or char_length(name_de) <= 50),
  season text not null check (char_length(season) between 2 and 60),
  season_de text check (season_de is null or char_length(season_de) <= 70),
  text text not null check (char_length(text) between 10 and 400),
  text_de text check (text_de is null or char_length(text_de) <= 480),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_fishing_points (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  box text not null check (box in ('rules','license')),
  text text not null check (char_length(text) between 10 and 400),
  text_de text check (text_de is null or char_length(text_de) <= 480),
  source_url text not null check (source_url ~ '^https://' and char_length(source_url) <= 300),
  checked_on date not null default current_date,
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_itineraries (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  title text not null check (char_length(title) between 2 and 60),
  title_de text check (title_de is null or char_length(title_de) <= 70),
  icon text not null check (icon ~ '^[a-z0-9-]{2,40}$'),
  length text not null check (char_length(length) between 2 and 40),
  length_de text check (length_de is null or char_length(length_de) <= 50),
  intro text not null check (char_length(intro) between 10 and 300),
  intro_de text check (intro_de is null or char_length(intro_de) <= 360),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_itinerary_stops (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  itinerary_id text not null references public.guide_itineraries(id) on delete cascade,
  time text not null check (char_length(time) between 1 and 30),
  time_de text check (time_de is null or char_length(time_de) <= 40),
  text text not null check (char_length(text) between 5 and 300),
  text_de text check (text_de is null or char_length(text_de) <= 360),
  place_id text check (place_id is null or place_id ~ '^[a-z0-9-]{2,60}$'),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);
create index if not exists guide_itinerary_stops_itin on public.guide_itinerary_stops (itinerary_id, sort);

create table if not exists public.guide_photos (
  id text primary key check (id ~ '^[a-z0-9-]{2,70}$'),
  path text not null check (path ~ '^photos/[a-z0-9-]{2,80}\.jpg$'),
  width integer not null check (width between 200 and 2000),
  height integer not null check (height between 150 and 2000),
  credit text not null check (char_length(credit) between 2 and 120),
  credit_de text check (credit_de is null or char_length(credit_de) <= 140),
  rights text not null check (rights in ('own','permission','license')),
  rights_note text check (rights_note is null or char_length(rights_note) <= 200),
  check (rights <> 'permission' or char_length(coalesce(rights_note, '')) >= 5),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['app_notices','guide_fish','guide_fishing_points','guide_itineraries','guide_itinerary_stops','guide_photos'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop trigger if exists %I on public.%I', t || '_touch', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.app_content_touch()', t || '_touch', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

grant select on public.app_notices to anon, authenticated;
drop policy if exists app_notices_public_read on public.app_notices;
create policy app_notices_public_read on public.app_notices for select to anon, authenticated
  using (published and removed_at is null and starts_at <= now() and (ends_at is null or ends_at > now()));
-- guide_*: RLS on, no policies, no grants: service role only.
