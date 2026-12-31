// Free content that Michael can edit on the website's private page, without
// an app update: places to stay (app_stays) and parking (app_parking).
//
// The copy bundled in the app is always the fallback. On launch the app shows
// the last good download (saved on the phone), then fetches the live rows once.
// A row that fails a check is dropped; if nothing valid comes back, the app
// keeps what it had. The public key can only read published rows.
//
// German: a row's _de text is shown when it is filled in and not marked
// de_outdated; otherwise the English text is shown.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';
import { liveGuide } from './liveGuide';
import type { ParkingGroup, ParkingSpot } from './parking';
import type { StayGroup, StayPick } from './stays';

const ID = /^[a-z0-9-]{2,60}$/;
const text = (v: unknown, min: number, max: number) =>
  typeof v === 'string' && v.trim().length >= min && v.length <= max ? v.trim() : undefined;
const optText = (v: unknown, max: number) => (v == null ? undefined : text(v, 1, max));

interface LiveList<T> {
  get(): T[] | null;
  use(): T[] | null;
  start(): void;
}

/** allowEmpty: an empty list is a real answer (no notice), not a failure. */
function liveList<T>(key: string, path: string, parse: (row: any) => T | null, allowEmpty = false): LiveList<T> {
  let items: T[] | null = null;
  let started = false;
  const listeners = new Set<() => void>();
  const parseAll = (rows: unknown): T[] | null => {
    if (!Array.isArray(rows)) return null;
    const out = rows.map((r) => {
      try {
        return r && typeof r === 'object' ? parse(r) : null;
      } catch {
        return null;
      }
    });
    const good = out.filter((x): x is T => x != null);
    return good.length || allowEmpty ? good : null;
  };
  const set = (next: T[] | null) => {
    if (!next) return;
    items = next;
    listeners.forEach((l) => l());
  };
  const start = () => {
    if (started) return;
    started = true;
    (async () => {
      const saved = await AsyncStorage.getItem(key).catch(() => null);
      if (saved) {
        try {
          set(parseAll(JSON.parse(saved)));
        } catch {}
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Accept: 'application/json',
          },
          signal: ctrl.signal,
        });
        if (!res.ok) return;
        const rows = (await res.json()) as unknown;
        const good = parseAll(rows);
        if (good) {
          set(good);
          AsyncStorage.setItem(key, JSON.stringify(rows)).catch(() => {});
        }
      } catch {
        // Offline or the database is unreachable: keep the saved or bundled copy.
      } finally {
        clearTimeout(timer);
      }
    })();
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };
  const get = () => items;
  return {
    get,
    start,
    use() {
      useEffect(start, []);
      return useSyncExternalStore(subscribe, get, get);
    },
  };
}

// ---------- places to stay ----------
const STAY_GROUP_IDS: StayGroup[] = ['gulf', 'town', 'more', 'marco', 'nearby'];
const PRICES = ['$$', '$$$', '$$$$'] as const;

export type LiveStay = StayPick & { group: StayGroup };

function parseStay(r: any): LiveStay | null {
  const name = text(r.name, 2, 80);
  const area = text(r.area, 2, 60);
  const blurb = text(r.blurb, 10, 400);
  const website = typeof r.website === 'string' && /^https:\/\/[^\s]+$/i.test(r.website) ? r.website : undefined;
  if (!ID.test(r.id ?? '') || !STAY_GROUP_IDS.includes(r.group_key) || !PRICES.includes(r.price)) return null;
  if (!name || !area || !blurb || !website) return null;
  const blurbDe = !r.de_outdated ? optText(r.blurb_de, 500) : undefined;
  return {
    id: r.id,
    group: r.group_key,
    name,
    area,
    areaSlug: typeof r.area_slug === 'string' && ID.test(r.area_slug) ? r.area_slug : undefined,
    price: r.price,
    website,
    blurb,
    blurbDe: blurbDe ?? blurb,
    beach: r.beach === true,
  };
}

export const liveStays = liveList(
  'lbn.content.stays.v1',
  'app_stays?select=id,group_key,name,area,area_slug,price,website,blurb,blurb_de,beach,de_outdated,sort&order=sort,id',
  parseStay,
);

// ---------- parking ----------
const PARKING_GROUP_IDS: ParkingGroup[] = ['downtown', 'cityBeach', 'countyBeach'];

export type LiveParkingSpot = ParkingSpot & {
  de?: Partial<Pick<ParkingSpot, 'name' | 'price' | 'text'>>;
  checkedOn?: string;
};

function parseParking(r: any): LiveParkingSpot | null {
  const name = text(r.name, 2, 100);
  const price = text(r.price, 1, 60);
  const body = text(r.text, 10, 500);
  const mapQuery = text(r.map_query, 3, 150);
  if (!ID.test(r.id ?? '') || !PARKING_GROUP_IDS.includes(r.group_key)) return null;
  if (!name || !price || !body || !mapQuery) return null;
  const de: LiveParkingSpot['de'] = {};
  if (!r.de_outdated) {
    const n = optText(r.name_de, 120);
    const p = optText(r.price_de, 80);
    const t = optText(r.text_de, 600);
    if (n) de.name = n;
    if (p) de.price = p;
    if (t) de.text = t;
  }
  return {
    id: r.id,
    group: r.group_key,
    name,
    price,
    free: r.free === true,
    text: body,
    restrooms: typeof r.restrooms === 'boolean' ? r.restrooms : undefined,
    mapQuery,
    de,
    checkedOn: typeof r.checked_on === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(r.checked_on) ? r.checked_on : undefined,
  };
}

export const liveParking = liveList(
  'lbn.content.parking.v1',
  'app_parking?select=id,group_key,name,name_de,price,price_de,free,text,text_de,restrooms,map_query,checked_on,de_outdated,sort&order=sort,id',
  parseParking,
);

// ---------- notice at the top of the app ----------
export interface Notice {
  id: string;
  title: string;
  text: string;
  level: 'info' | 'warning';
  audience: 'all' | 'visitors' | 'locals';
  link?: string;
  startsAt: string;
  endsAt?: string;
  de: { title?: string; text?: string };
}

function parseNotice(r: any): Notice | null {
  const title = text(r.title, 2, 60);
  const body = text(r.text, 10, 300);
  if (!ID.test(r.id ?? '') || !title || !body) return null;
  if (!['info', 'warning'].includes(r.level) || !['all', 'visitors', 'locals'].includes(r.audience)) return null;
  if (typeof r.starts_at !== 'string' || isNaN(Date.parse(r.starts_at))) return null;
  const endsAt = typeof r.ends_at === 'string' && !isNaN(Date.parse(r.ends_at)) ? r.ends_at : undefined;
  const link = typeof r.link === 'string' && /^https:\/\/[^\s<>"]+$/i.test(r.link) ? r.link : undefined;
  return {
    id: r.id,
    title,
    text: body,
    level: r.level,
    audience: r.audience,
    link,
    startsAt: r.starts_at,
    endsAt,
    de: r.de_outdated ? {} : { title: optText(r.title_de, 70), text: optText(r.text_de, 360) },
  };
}

export const liveNotices = liveList(
  'lbn.content.notices.v1',
  'app_notices?select=id,title,title_de,text,text_de,level,audience,link,starts_at,ends_at,de_outdated,sort&order=sort,starts_at.desc',
  parseNotice,
  true,
);

/** The notice to show now for this audience, checked against its times on the phone too. */
export function currentNotice(list: Notice[] | null, audience: 'visitors' | 'locals', now = Date.now()) {
  return (list ?? []).find(
    (n) =>
      (n.audience === 'all' || n.audience === audience) &&
      Date.parse(n.startsAt) <= now &&
      (!n.endsAt || Date.parse(n.endsAt) > now),
  );
}

// ---------- the "one thing not to miss" poll ----------
export interface PollOption {
  id: string;
  label: string;
  labelDe?: string;
  percent: number;
  checkedOn: string;
}

function parsePoll(r: any): PollOption | null {
  const label = text(r.label, 2, 60);
  if (!ID.test(r.id ?? '') || !label) return null;
  if (!Number.isInteger(r.percent) || r.percent < 0 || r.percent > 100) return null;
  if (typeof r.checked_on !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.checked_on)) return null;
  return { id: r.id, label, labelDe: optText(r.label_de, 70), percent: r.percent, checkedOn: r.checked_on };
}

export const livePoll = liveList(
  'lbn.content.poll.v1',
  'app_poll?select=id,label,label_de,percent,checked_on,sort&order=sort,id',
  parsePoll,
  true,
);

/** Starts the content downloads; called once when the app opens. */
export function startLiveContent() {
  liveStays.start();
  liveParking.start();
  liveNotices.start();
  livePoll.start();
  liveGuide.start();
}
