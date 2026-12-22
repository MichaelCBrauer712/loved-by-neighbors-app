-- Private editing page for app content (WordPress plugin website/lbn-editor,
-- edge function app-content-admin). Neither table can be read or written with
-- the public key: row level security is on and there are no policies or grants.

-- The website signs its requests; only its public key is kept here.
create table public.app_admin_keys (
  id bigint generated always as identity primary key,
  public_key text not null unique check (public_key ~ '^[A-Za-z0-9+/]{43}=$'),
  label text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.app_admin_keys enable row level security;
revoke all on public.app_admin_keys from public, anon, authenticated;

-- Every change made on the page, with the row before and after, so it can be undone.
create table public.app_content_history (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  type text not null,
  row_id text not null,
  title text not null default '',
  action text not null check (action in ('added', 'changed', 'published', 'hidden', 'removed')),
  before jsonb,
  after jsonb,
  undone_at timestamptz
);
create index app_content_history_at on public.app_content_history (at desc);
create index app_content_history_row on public.app_content_history (type, row_id, id desc);
alter table public.app_content_history enable row level security;
revoke all on public.app_content_history from public, anon, authenticated;
