import AsyncStorage from '@react-native-async-storage/async-storage';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';
import { groupsForAreas } from './groups';
import { PLANS } from './plans';
import snapshot from './snapshot.json';
import type { Business, Category, Directory } from './types';

// Raw rows, exactly as the website's Supabase tables return them.
interface RawArea { id: number; slug: string; name: string }
interface RawCategory { id: number; name: string; group_name: string | null }
interface RawBusiness {
  id: number;
  slug: string;
  name: string;
  category_id: number | null;
  phone: string | null;
  website: string | null;
  recommendation_count: number | null;
  google_rating: number | string | null;
  google_review_count: number | null;
  plan: 'featured' | 'sponsor' | null;
  tags: string[] | null;
  years_in_business: number | null;
  license_verified: boolean | null;
  booking_url?: string | null;
  cuisines?: string[] | null;
  latitude?: number | null;
  longitude?: number | null;
  business_areas: { area_id: number }[];
}
export interface RawDirectory {
  areas: RawArea[];
  categories: RawCategory[];
  businesses: RawBusiness[];
  fetchedAt: string;
}

const CACHE_KEY = 'lbn.directory.raw.v4';
export type DataSource = 'live' | 'cache' | 'snapshot';

const GROUP_ICONS: Record<string, string> = {
  Auto: 'car-outline',
  'Home services': 'hammer-outline',
  Outdoors: 'leaf-outline',
  Professional: 'briefcase-outline',
  Pets: 'paw-outline',
  'Personal care': 'heart-outline',
  'Food and shopping': 'restaurant-outline',
  Community: 'people-outline',
  'Tours and activities': 'boat-outline',
  'Places to stay': 'bed-outline',
};

// Categories visitors care about. The guide shows paying businesses from the
// tour, charter and rental categories (see SECTION_ADVERTISERS).
const VISITOR_CATEGORIES = new Set([
  'Restaurants and food',
  'Bakery and desserts',
  'Fishing charters',
  'Boat and eco tours',
  'Boat and water rentals',
  'Hotels and resorts',
  'Vacation rentals',
]);

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${path.split('?')[0]}`);
  return (await res.json()) as T;
}

async function fetchRaw(): Promise<RawDirectory> {
  const [areas, categories, businesses] = await Promise.all([
    get<RawArea[]>('areas?select=id,slug,name&order=name'),
    get<RawCategory[]>('categories?select=id,name,group_name&order=name'),
    get<RawBusiness[]>(
      'businesses?select=id,slug,name,category_id,phone,website,recommendation_count,google_rating,' +
        'google_review_count,plan,tags,years_in_business,license_verified,booking_url,cuisines,latitude,longitude,business_areas(area_id)' +
        '&published=eq.true&limit=2000',
    ),
  ]);
  return { areas, categories, businesses, fetchedAt: new Date().toISOString() };
}

const clean = (s: string | null | undefined) => (s && s.trim() ? s.trim() : undefined);

export function mapDirectory(raw: RawDirectory): Directory {
  const categories: Category[] = raw.categories.map((c) => ({
    id: String(c.id),
    name: c.name,
    group: c.group_name ?? 'Other',
    icon: GROUP_ICONS[c.group_name ?? ''] ?? 'storefront-outline',
    forVisitors: VISITOR_CATEGORIES.has(c.name),
  }));
  const areas = raw.areas.map((a) => ({ id: String(a.id), slug: a.slug, name: a.name }));
  const businesses: Business[] = raw.businesses.map((b) => {
    const rating = b.google_rating == null ? undefined : Number(b.google_rating);
    let website = clean(b.website);
    if (website && !/^https?:\/\//i.test(website)) website = `https://${website}`;
    return {
      id: String(b.id),
      slug: b.slug,
      name: b.name,
      categoryId: String(b.category_id ?? ''),
      areaIds: (b.business_areas ?? []).map((x) => String(x.area_id)),
      phone: clean(b.phone),
      website,
      placement: b.plan ?? 'standard',
      recommendations: b.recommendation_count ?? 0,
      googleRating: Number.isFinite(rating) ? rating : undefined,
      googleReviewCount: b.google_review_count ?? undefined,
      tags: b.tags ?? [],
      yearsInBusiness: b.years_in_business ?? undefined,
      licenseVerified: !!b.license_verified,
      // Book now is a paid-listing perk: only featured and sponsor plans show it.
      bookingUrl: b.plan && b.booking_url && /^https:\/\//i.test(b.booking_url) ? b.booking_url : undefined,
      cuisines: b.cuisines ?? [],
      latitude: b.latitude ?? undefined,
      longitude: b.longitude ?? undefined,
    };
  });
  return { areas, categories, businesses, groups: groupsForAreas(areas), plans: PLANS, fetchedAt: raw.fetchedAt };
}

/** Live data first; then the last copy saved on the phone; then the copy built into the app. */
export async function loadDirectory(): Promise<{ data: Directory; source: DataSource }> {
  try {
    const raw = await fetchRaw();
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(raw));
    return { data: mapDirectory(raw), source: 'live' };
  } catch {
    const cached = await AsyncStorage.getItem(CACHE_KEY).catch(() => null);
    if (cached) return { data: mapDirectory(JSON.parse(cached) as RawDirectory), source: 'cache' };
    return { data: mapDirectory(snapshot as unknown as RawDirectory), source: 'snapshot' };
  }
}

export const bundledDirectory = () => mapDirectory(snapshot as unknown as RawDirectory);

const RANK = { sponsor: 0, featured: 1, standard: 2 } as const;

/** Sponsors first, then featured, then by neighbor recommendations and Google rating. */
export function sortBusinesses(list: Business[]): Business[] {
  return [...list].sort(
    (a, b) =>
      RANK[a.placement] - RANK[b.placement] ||
      b.recommendations - a.recommendations ||
      (b.googleRating ?? 0) - (a.googleRating ?? 0) ||
      a.name.localeCompare(b.name),
  );
}

export function matchesQuery(b: Business, c: Category | undefined, q: string) {
  if (!q) return true;
  const hay = [b.name, c?.name, c?.group, ...b.tags, ...b.cuisines].join(' ').toLowerCase();
  return q.split(/\s+/).every((w) => hay.includes(w));
}
