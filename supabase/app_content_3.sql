-- Free: the "one thing not to miss" poll shown on the Visit screen.
-- Update percent and checked_on to change the app without a new release.
create table if not exists public.app_poll (
  id text primary key check (id ~ '^[a-z0-9-]{2,60}$'),
  label text not null check (char_length(label) between 2 and 60),
  label_de text check (label_de is null or char_length(label_de) <= 70),
  percent integer not null check (percent between 0 and 100),
  checked_on date not null,
  sort integer not null default 0,
  published boolean not null default true
);
alter table public.app_poll enable row level security;
revoke all on public.app_poll from anon, authenticated;
grant select on public.app_poll to anon, authenticated;
create policy app_poll_read on public.app_poll for select to anon, authenticated using (published);
