// The paid guide's editable parts (places, tips, lingo, famous neighbors),
// published by the publish-guide edge function as one encrypted file.
//
// Every phone makes the same plain request for the same public file, with no
// pass status, purchase details, device id, language or location. The file is
// decrypted on the phone. It is checked item by item; if anything is wrong the
// app keeps its last good copy (saved on the phone), and otherwise the copy
// bundled in the app. The pass lock is unchanged: these lists only replace the
// bundled text behind it.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { aesDecryptAsync, AESEncryptionKey, AESSealedData } from 'expo-crypto';
import { useSyncExternalStore } from 'react';
import { SUPABASE_URL } from '../config';
import type { FamousNeighbor } from './famous';
import type { LingoGroup, LingoTerm } from './lingo';
import type { Tip } from './tips';
import type { GuidePlace, GuideSectionId } from './visitorGuide';
import type { ZoneId } from './zones';

/** AES-256 key for the guide file. It ships in the app by design (see above). */
const GUIDE_KEY = 'UA1lUZXEg/fohLRNiefIcJ+j+lS8hWj7DnC+UgoFtSs=';
const FILE_URL = `${SUPABASE_URL}/storage/v1/object/public/app-content/guide/v1/current.bin`;
const CACHE_KEY = 'lbn.content.guide.v1';
const FORMAT = 1;

export type LivePlace = GuidePlace & {
  /** Neighbors who named it in the vote post. Missing means not tallied. */
  votes?: number;
  zone?: ZoneId;
  at?: [number, number];
  de: Partial<Pick<GuidePlace, 'name' | 'area' | 'blurb' | 'tip' | 'badge'>>;
};
export type LiveTip = Tip & { de: Partial<Pick<Tip, 'title' | 'text'>> };
export type LiveLingo = LingoTerm & { textDe?: string };

export interface LiveFish {
  id: string;
  name: string;
  season: string;
  text: string;
  de: { name?: string; season?: string; text?: string };
}
export interface LiveFishingPoint {
  id: string;
  box: 'rules' | 'license';
  text: string;
  textDe?: string;
  source: string;
  checkedOn: string;
}
export interface LiveItinerary {
  id: string;
  title: string;
  icon: string;
  length: string;
  intro: string;
  de: { title?: string; length?: string; intro?: string };
  steps: { time: string; text: string; placeId?: string; de: { time?: string; text?: string } }[];
}
export interface LivePhoto {
  url: string;
  credit: string;
  creditDe?: string;
  w: number;
  h: number;
}

export interface LiveGuide {
  version: number;
  publishedAt: string;
  places: LivePlace[];
  tips: LiveTip[];
  lingo: LiveLingo[];
  famous: FamousNeighbor[];
  // Added after launch. Optional: version 9 files have none, and a bad one is
  // dropped on its own (the bundled copy is used for that part).
  fish?: LiveFish[];
  fishingPoints?: LiveFishingPoint[];
  itineraries?: LiveItinerary[];
  photos?: Record<string, LivePhoto>;
}

const SECTIONS: GuideSectionId[] = [
  'beaches',
  'on-water',
  'must-see',
  'arts',
  'fine-dining',
  'waterfront',
  'dinner',
  'lunch',
  'desserts',
  'locals',
  'staples',
  'florida-food',
  'sports',
  'shopping',
  'day-trips',
  'nearby',
  'golf',
  'nightlife',
  'kids',
  'spas',
  'events',
  'fishing',
  'rainy-day',
];
const ZONES: ZoneId[] = ['lee', 'bonita', 'north', 'midtown', 'downtown', 'east', 'marco', 'everglades', 'inland'];
const LINGO_GROUPS: LingoGroup[] = ['people', 'season', 'places', 'nature', 'beach', 'food'];
const PRICES = ['$', '$$', '$$$', '$$$$'];
const ID = /^[a-z0-9-]{2,60}$/;

class Bad extends Error {}
const must = (ok: unknown, what: string) => {
  if (!ok) throw new Bad(what);
};
const str = (v: unknown, min: number, max: number) =>
  typeof v === 'string' && v.trim().length >= min && v.length <= max;
const optStr = (v: unknown, max: number) => v === undefined || str(v, 1, max);
const optHttps = (v: unknown) => v === undefined || (typeof v === 'string' && /^https:\/\/[^\s<>"]+$/i.test(v));
const obj = (v: unknown): v is Record<string, any> => !!v && typeof v === 'object' && !Array.isArray(v);
const list = (v: unknown) => (Array.isArray(v) ? v : []);

/** Checks the whole file. Throws on the first problem, so a bad file is never used. */
export function checkGuide(g: any): LiveGuide {
  must(obj(g) && g.v === FORMAT && typeof g.version === 'number', 'format');
  for (const k of ['places', 'tips', 'lingo', 'famous']) must(Array.isArray(g[k]) && g[k].length > 0, k);
  for (const p of g.places) {
    must(obj(p) && ID.test(p.id) && SECTIONS.includes(p.section), 'place id/section');
    must(str(p.name, 2, 80) && str(p.area, 2, 60) && str(p.blurb, 10, 500) && str(p.mapQuery, 3, 150), 'place text');
    must(typeof p.tip === 'string' && p.tip.length <= 500, 'place tip');
    must(
      optHttps(p.website) && (p.price === undefined || PRICES.includes(p.price)) && optStr(p.badge, 40),
      'place extras',
    );
    must(p.since === undefined || Number.isInteger(p.since), 'place since');
    must(
      list(p.also).every((s) => SECTIONS.includes(s)),
      'place also',
    );
    must(p.zone === undefined || ZONES.includes(p.zone), 'place zone');
    must(
      p.at === undefined ||
        (Array.isArray(p.at) && p.at.length === 2 && p.at.every((n: unknown) => typeof n === 'number' && isFinite(n))),
      'place at',
    );
    must(obj(p.de) && optStr(p.de.name, 80) && optStr(p.de.area, 60) && optStr(p.de.blurb, 600), 'place de');
    must(optStr(p.de.tip, 600) && optStr(p.de.badge, 50), 'place de');
  }
  for (const t of g.tips) {
    must(obj(t) && ID.test(t.id) && /^[a-z0-9-]{2,40}$/.test(t.icon), 'tip id');
    must(str(t.title, 2, 60) && str(t.text, 10, 900) && obj(t.de), 'tip text');
    must(optStr(t.de.title, 70) && optStr(t.de.text, 1000), 'tip de');
  }
  for (const l of g.lingo) {
    must(obj(l) && ID.test(l.id) && LINGO_GROUPS.includes(l.group), 'lingo id');
    must(str(l.term, 1, 40) && optStr(l.say, 40) && str(l.text, 5, 400) && optStr(l.textDe, 500), 'lingo text');
  }
  for (const f of g.famous) {
    must(obj(f) && ID.test(f.id) && str(f.name, 2, 60) && str(f.who, 2, 60) && str(f.whoDe, 2, 70), 'famous');
    must(str(f.bio, 10, 400) && str(f.bioDe, 10, 500) && ['Naples', 'Marco Island'].includes(f.town), 'famous text');
    must(
      list(f.sources).every((s) => s === 'pc' || s === 'ndn'),
      'famous sources',
    );
    must(
      f.source === undefined || (obj(f.source) && str(f.source.name, 2, 100) && optHttps(f.source.url)),
      'famous src',
    );
    must(list(f.sources).length > 0 || f.source, 'famous needs a source');
  }
  must(p0votes(g.places), 'place votes');
  for (const k of ['fish', 'fishingPoints', 'itineraries', 'photos'] as const) {
    if (g[k] === undefined) continue;
    try {
      OPTIONAL[k](g[k]);
    } catch {
      delete g[k];
    }
  }
  return g as LiveGuide;
}

const p0votes = (places: any[]) =>
  places.every((p) => p.votes === undefined || (Number.isInteger(p.votes) && p.votes >= 1 && p.votes <= 100000));
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const PHOTO_BASE = `${SUPABASE_URL}/storage/v1/object/public/app-content/photos/`;
/** Photos may only come from our own bucket. */
const photoUrlOk = (u: unknown) =>
  typeof u === 'string' && u.startsWith(PHOTO_BASE) && /^[a-z0-9-]{2,80}\.jpg$/.test(u.slice(PHOTO_BASE.length));

const OPTIONAL = {
  fish(v: any) {
    must(Array.isArray(v) && v.length > 0, 'fish');
    for (const f of v) {
      must(obj(f) && ID.test(f.id) && str(f.name, 2, 40) && str(f.season, 2, 60) && str(f.text, 10, 400), 'fish');
      must(obj(f.de) && optStr(f.de.name, 50) && optStr(f.de.season, 70) && optStr(f.de.text, 480), 'fish de');
    }
  },
  fishingPoints(v: any) {
    must(Array.isArray(v), 'points');
    for (const box of ['rules', 'license'])
      must(
        v.some((p: any) => p?.box === box),
        'points box',
      );
    for (const p of v) {
      must(obj(p) && ID.test(p.id) && (p.box === 'rules' || p.box === 'license'), 'point');
      must(
        str(p.text, 10, 400) && optStr(p.textDe, 480) && optHttps(p.source) && p.source && DATE.test(p.checkedOn),
        'point',
      );
    }
  },
  itineraries(v: any) {
    must(Array.isArray(v) && v.length > 0, 'itineraries');
    for (const it of v) {
      must(obj(it) && ID.test(it.id) && /^[a-z0-9-]{2,40}$/.test(it.icon), 'itinerary');
      must(str(it.title, 2, 60) && str(it.length, 2, 40) && str(it.intro, 10, 300) && obj(it.de), 'itinerary');
      must(optStr(it.de.title, 70) && optStr(it.de.length, 50) && optStr(it.de.intro, 360), 'itinerary de');
      must(Array.isArray(it.steps) && it.steps.length > 0, 'itinerary steps');
      for (const st of it.steps) {
        must(obj(st) && str(st.time, 1, 30) && str(st.text, 5, 300), 'step');
        must(st.placeId === undefined || ID.test(st.placeId), 'step place');
        must(obj(st.de) && optStr(st.de.time, 40) && optStr(st.de.text, 360), 'step de');
      }
    }
  },
  photos(v: any) {
    must(obj(v), 'photos');
    for (const [k, ph] of Object.entries(v) as [string, any][]) {
      must(/^[a-z0-9-]{2,70}$/.test(k) && obj(ph) && photoUrlOk(ph.url), 'photo');
      must(str(ph.credit, 2, 120) && optStr(ph.creditDe, 140), 'photo credit');
      must(Number.isInteger(ph.w) && Number.isInteger(ph.h) && ph.w >= 200 && ph.h >= 150, 'photo size');
    }
  },
};

function utf8(bytes: Uint8Array) {
  if (typeof TextDecoder !== 'undefined') return new TextDecoder().decode(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i++];
    let cp = b;
    if (b >= 0xf0) cp = ((b & 7) << 18) | ((bytes[i++] & 63) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
    else if (b >= 0xe0) cp = ((b & 15) << 12) | ((bytes[i++] & 63) << 6) | (bytes[i++] & 63);
    else if (b >= 0xc0) cp = ((b & 31) << 6) | (bytes[i++] & 63);
    out += String.fromCodePoint(cp);
  }
  return out;
}

/** Decrypts and checks one downloaded file (base64 of iv | ciphertext | tag). */
export async function openGuide(file: string): Promise<LiveGuide> {
  const key = await AESEncryptionKey.import(GUIDE_KEY, 'base64');
  const sealed = AESSealedData.fromCombined(file.trim());
  const plain = await aesDecryptAsync(sealed, key, { output: 'bytes' });
  return checkGuide(JSON.parse(utf8(plain)));
}

let current: LiveGuide | null = null;
let started = false;
const listeners = new Set<() => void>();
const set = (g: LiveGuide) => {
  current = g;
  listeners.forEach((l) => l());
};

export const liveGuide = {
  get: () => current,
  use() {
    return useSyncExternalStore(
      (l) => {
        listeners.add(l);
        return () => listeners.delete(l);
      },
      () => current,
      () => current,
    );
  },
  start() {
    if (started) return;
    started = true;
    (async () => {
      const saved = await AsyncStorage.getItem(CACHE_KEY).catch(() => null);
      if (saved) {
        try {
          set(await openGuide(saved));
        } catch {}
      }
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(FILE_URL, { signal: ctrl.signal });
        if (!res.ok) return;
        const file = await res.text();
        if (file === saved) return;
        const g = await openGuide(file);
        set(g);
        AsyncStorage.setItem(CACHE_KEY, file).catch(() => {});
      } catch {
        // Offline, not published yet, or a bad file: keep the saved or bundled copy.
      } finally {
        clearTimeout(timer);
      }
    })();
  },
};
