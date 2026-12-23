-- App content the website's private page can edit. Additive only.
-- Free tables (app_stays, app_parking): the public key reads live rows only.
-- Paid tables (guide_*): no public access at all. The app gets them only as one
-- encrypted file that the publish-guide edge function writes to Storage.

create or replace function public.app_content_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;

-- ---------- free ----------
create table if not exists public.app_stays (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  group_key text not null check (group_key in ('gulf','town','more','marco','nearby')),
  name text not null check (char_length(name) between 2 and 80),
  area text not null check (char_length(area) between 2 and 60),
  area_slug text check (area_slug is null or area_slug ~ '^[a-z0-9-]{2,60}$'),
  price text not null check (price in ('$$','$$$','$$$$')),
  website text not null check (website ~ '^https://' and char_length(website) <= 300),
  blurb text not null check (char_length(blurb) between 10 and 400),
  blurb_de text check (blurb_de is null or char_length(blurb_de) <= 500),
  beach boolean not null default false,
  lat double precision check (lat is null or lat between 25.6 and 26.9),
  lng double precision check (lng is null or lng between -82.4 and -80.8),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.app_parking (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  group_key text not null check (group_key in ('downtown','cityBeach','countyBeach')),
  name text not null check (char_length(name) between 2 and 100),
  name_de text check (name_de is null or char_length(name_de) <= 120),
  price text not null check (char_length(price) between 1 and 60),
  price_de text check (price_de is null or char_length(price_de) <= 80),
  free boolean not null default false,
  text text not null check (char_length(text) between 10 and 500),
  text_de text check (text_de is null or char_length(text_de) <= 600),
  restrooms boolean,
  map_query text not null check (char_length(map_query) between 3 and 150),
  checked_on date not null default current_date,
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

-- ---------- paid (never readable with the public key) ----------
create table if not exists public.guide_places (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  section text not null check (section in ('beaches','on-water','must-see','arts','fine-dining','waterfront','dinner','lunch','desserts','locals','staples','florida-food','sports','shopping','day-trips','nearby','golf','nightlife','kids','spas','events','fishing','rainy-day')),
  name text not null check (char_length(name) between 2 and 80),
  name_de text check (name_de is null or char_length(name_de) <= 80),
  area text not null check (char_length(area) between 2 and 60),
  area_de text check (area_de is null or char_length(area_de) <= 60),
  blurb text not null check (char_length(blurb) between 10 and 500),
  blurb_de text check (blurb_de is null or char_length(blurb_de) <= 600),
  tip text not null check (char_length(tip) <= 500),
  tip_de text check (tip_de is null or char_length(tip_de) <= 600),
  map_query text not null check (char_length(map_query) between 3 and 150),
  website text check (website is null or (website ~ '^https://' and char_length(website) <= 300)),
  price text check (price is null or price in ('$','$$','$$$','$$$$')),
  badge text check (badge is null or char_length(badge) <= 40),
  badge_de text check (badge_de is null or char_length(badge_de) <= 50),
  since integer check (since is null or since between 1850 and 2100),
  also text[] not null default '{}' check (also <@ array['beaches','on-water','must-see','arts','fine-dining','waterfront','dinner','lunch','desserts','locals','staples','florida-food','sports','shopping','day-trips','nearby','golf','nightlife','kids','spas','events','fishing','rainy-day']),
  waterfront boolean not null default false,
  group_name text check (group_name is null or group_name in ('The big three','More places to shop','Clothing','Jewelry & watches','Shoes','Boat rentals','Marco Island','Sanibel & Captiva','Everglades City')),
  zone text check (zone is null or zone in ('lee','bonita','north','midtown','downtown','east','marco','everglades','inland')),
  lat double precision check (lat is null or lat between 24.4 and 27.5),
  lng double precision check (lng is null or lng between -83 and -80),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_tips (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  icon text not null check (icon ~ '^[a-z0-9-]{2,40}$'),
  title text not null check (char_length(title) between 2 and 60),
  title_de text check (title_de is null or char_length(title_de) <= 70),
  text text not null check (char_length(text) between 10 and 900),
  text_de text check (text_de is null or char_length(text_de) <= 1000),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_lingo (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  group_key text not null check (group_key in ('people','season','places','nature','beach','food')),
  term text not null check (char_length(term) between 1 and 40),
  say text check (say is null or char_length(say) <= 40),
  text text not null check (char_length(text) between 5 and 400),
  text_de text check (text_de is null or char_length(text_de) <= 500),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.guide_famous (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  name text not null check (char_length(name) between 2 and 60),
  who text not null check (char_length(who) between 2 and 60),
  who_de text check (who_de is null or char_length(who_de) <= 70),
  bio text not null check (char_length(bio) between 10 and 400),
  bio_de text check (bio_de is null or char_length(bio_de) <= 500),
  town text not null check (town in ('Naples','Marco Island')),
  past boolean not null default false,
  part_time boolean not null default false,
  sources text[] not null default '{}' check (sources <@ array['pc','ndn']),
  source_name text check (source_name is null or char_length(source_name) <= 100),
  source_url text check (source_url is null or (source_url ~ '^https://' and char_length(source_url) <= 300)),
  check (cardinality(sources) > 0 or source_url is not null),
  sort integer not null default 0,
  published boolean not null default true,
  removed_at timestamptz,
  de_outdated boolean not null default false,
  updated_at timestamptz not null default now()
);

do $$ declare t text; begin
  foreach t in array array['app_stays','app_parking','guide_places','guide_tips','guide_lingo','guide_famous'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop trigger if exists %I on public.%I', t || '_touch', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.app_content_touch()', t || '_touch', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

grant select on public.app_stays, public.app_parking to anon, authenticated;
drop policy if exists app_stays_public_read on public.app_stays;
create policy app_stays_public_read on public.app_stays for select to anon, authenticated using (published and removed_at is null);
drop policy if exists app_parking_public_read on public.app_parking;
create policy app_parking_public_read on public.app_parking for select to anon, authenticated using (published and removed_at is null);
-- guide_*: RLS on, no policies, no grants: only the service role (edge functions) can read or write.

-- ---------- paid guide file ----------
create schema if not exists private;
revoke all on schema private from anon, authenticated;
create table if not exists private.app_keys (name text primary key, value text not null);
-- The AES-256 key row ('guide_aes_256') was inserted by hand; it is not kept in this file.
create or replace function public.guide_publish_key() returns text language sql security definer set search_path = '' as $$
  select value from private.app_keys where name = 'guide_aes_256'
$$;
revoke all on function public.guide_publish_key() from public, anon, authenticated;
grant execute on function public.guide_publish_key() to service_role;

insert into storage.buckets (id, name, public) values ('app-content', 'app-content', true) on conflict (id) do nothing;

-- Second way to call publish-guide: a random token in private.app_keys
-- ('publish_token', inserted with gen_random_bytes, not kept here), so a
-- publish can be started from SQL with pg_net.
create or replace function public.guide_publish_token() returns text language sql security definer set search_path = '' as $$
  select value from private.app_keys where name = 'publish_token'
$$;
revoke all on function public.guide_publish_token() from public, anon, authenticated;
grant execute on function public.guide_publish_token() to service_role;
