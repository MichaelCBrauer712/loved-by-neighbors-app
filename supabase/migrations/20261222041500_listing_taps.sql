-- Daily tap totals per listing, so businesses can be shown what the app sends
-- them. Totals only: no phone id, account, IP address or time of day is saved.
--
-- listing is 'business:<businesses.id>' or 'place:<id in visitorGuide.ts>'.

create table public.listing_taps (
  day date not null,
  listing text not null check (listing ~ '^(business:[0-9]{1,9}|place:[a-z0-9-]{1,60})$'),
  action text not null check (action in ('call', 'website', 'directions', 'booking', 'deal')),
  taps integer not null default 1 check (taps > 0),
  primary key (day, listing, action)
);

-- No policies and no grants: the public key can't read or write this table.
alter table public.listing_taps enable row level security;
revoke all on public.listing_taps from public, anon, authenticated;

-- The one thing the app may do: add 1 to today's total. It runs as its owner
-- (security definer) because the app itself has no access to the table.
create function public.record_tap(p_listing text, p_action text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  today date := (now() at time zone 'America/New_York')::date;
begin
  if p_listing is null or p_action is null
    or p_listing !~ '^(business:[0-9]{1,9}|place:[a-z0-9-]{1,60})$'
    or p_action not in ('call', 'website', 'directions', 'booking', 'deal') then
    return;
  end if;

  if p_listing like 'business:%' then
    if not exists (
      select 1 from public.businesses b
      where b.id = split_part(p_listing, ':', 2)::integer and b.published
    ) then
      return;
    end if;
  elsif not exists (
    select 1 from public.listing_taps t
    where t.day = today and t.listing = p_listing and t.action = p_action
  ) and (
    -- Guide places aren't in the database, so made-up names can't be told
    -- apart. This keeps them from filling the table. The guide has about 220.
    select count(*) from public.listing_taps t where t.day = today and t.listing like 'place:%'
  ) >= 1000 then
    return;
  end if;

  insert into public.listing_taps as t (day, listing, action)
  values (today, p_listing, p_action)
  on conflict (day, listing, action) do update set taps = t.taps + 1;
end;
$$;

revoke all on function public.record_tap(text, text) from public;
grant execute on function public.record_tap(text, text) to anon, authenticated;

-- Monthly totals with business names, for the owner in the Supabase dashboard.
create view public.listing_taps_monthly with (security_invoker = true) as
select
  date_trunc('month', t.day)::date as month,
  t.listing,
  coalesce(b.name, replace(split_part(t.listing, ':', 2), '-', ' ')) as name,
  coalesce(sum(t.taps) filter (where t.action = 'call'), 0) as calls,
  coalesce(sum(t.taps) filter (where t.action = 'website'), 0) as website,
  coalesce(sum(t.taps) filter (where t.action = 'directions'), 0) as directions,
  coalesce(sum(t.taps) filter (where t.action = 'booking'), 0) as booking,
  coalesce(sum(t.taps) filter (where t.action = 'deal'), 0) as deals,
  sum(t.taps) as total
from public.listing_taps t
left join public.businesses b on t.listing = 'business:' || b.id
group by 1, 2, 3;

revoke all on public.listing_taps_monthly from public, anon, authenticated;
