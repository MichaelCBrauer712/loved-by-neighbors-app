// Events and deals live in the website's Supabase tables (public.events, public.deals).
// Only published rows come back (row level security), and deals only while current.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';

const headers = { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` };

export type EventKind = 'music' | 'theater' | 'food' | 'family' | 'festival' | 'market' | 'sports' | 'arts' | 'community';

export interface LbnEvent {
  id: number;
  title: string;
  startsAt: string;
  endsAt?: string;
  allDay: boolean;
  venue?: string;
  address?: string;
  areaId?: string;
  kind: EventKind;
  description?: string;
  url?: string;
  ticketUrl?: string;
  priceText?: string;
  businessId?: string;
  forVisitors: boolean;
}

export interface Deal {
  id: number;
  businessId: string;
  title: string;
  details?: string;
  promoCode?: string;
  url?: string;
  endsOn?: string;
  forVisitors: boolean;
  forLocals: boolean;
}

const https = (u: any) => (typeof u === 'string' && /^https:\/\//i.test(u) ? u : undefined);
const str = (v: any) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);

function mapEvent(r: any): LbnEvent {
  return {
    id: r.id,
    title: r.title,
    startsAt: r.starts_at,
    endsAt: r.ends_at ?? undefined,
    allDay: !!r.all_day,
    venue: str(r.venue),
    address: str(r.address),
    areaId: r.area_id == null ? undefined : String(r.area_id),
    kind: r.kind,
    description: str(r.description),
    url: https(r.url),
    ticketUrl: https(r.ticket_url),
    priceText: str(r.price_text),
    businessId: r.business_id == null ? undefined : String(r.business_id),
    forVisitors: r.for_visitors !== false,
  };
}

function mapDeal(r: any): Deal {
  return {
    id: r.id,
    businessId: String(r.business_id),
    title: r.title,
    details: str(r.details),
    promoCode: str(r.promo_code),
    url: https(r.url),
    endsOn: r.ends_on ?? undefined,
    forVisitors: r.for_visitors !== false,
    forLocals: r.for_locals !== false,
  };
}

async function cached<T>(key: string, path: string, map: (r: unknown) => T): Promise<T[]> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: { ...headers, Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    const rows = (await res.json()) as unknown[];
    AsyncStorage.setItem(key, JSON.stringify(rows)).catch(() => {});
    return rows.map(map);
  } catch {
    const saved = await AsyncStorage.getItem(key).catch(() => null);
    return saved ? (JSON.parse(saved) as unknown[]).map(map) : [];
  }
}

function useRemote<T>(load: () => Promise<T[]>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let live = true;
    load().then((x) => {
      if (live) {
        setItems(x);
        setLoading(false);
      }
    });
    return () => {
      live = false;
    };
  }, [load]);
  return { items, loading };
}

const loadEvents = () => {
  // From the start of today, Naples time is close enough to the phone's day.
  const since = new Date();
  since.setHours(0, 0, 0, 0);
  return cached(
    'lbn.events.v1',
    `events?select=*&or=(ends_at.gte.${since.toISOString()},and(ends_at.is.null,starts_at.gte.${since.toISOString()}))&order=starts_at&limit=300`,
    mapEvent,
  ).then((list) => list.filter((e) => new Date(e.endsAt ?? e.startsAt) >= since));
};
const loadDeals = () => cached('lbn.deals.v1', 'deals?select=*&order=created_at.desc&limit=200', mapDeal);

export const useEvents = () => useRemote(loadEvents);
export const useDeals = () => useRemote(loadDeals);

/** Adds an email to the website's subscribers table. Returns false if it didn't go through. */
export async function subscribe(email: string, source: string): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/subscribers`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ email: email.trim().toLowerCase(), source }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export const looksLikeEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
