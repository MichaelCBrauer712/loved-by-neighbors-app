import AsyncStorage from '@react-native-async-storage/async-storage';
import { sampleDirectory } from './sampleData';
import type { Business, Directory } from './types';

// The app and the website share one database. Set EXPO_PUBLIC_API_URL (see
// .env.example) to the endpoint that serves it, and adapt `mapResponse` to
// that endpoint's format. Until then the app uses the sample listings.
const API_URL = process.env.EXPO_PUBLIC_API_URL;
const CACHE_KEY = 'lbn.directory.v1';

export type DataSource = 'live' | 'cache' | 'sample';

function mapResponse(json: unknown): Directory {
  // TODO: map the website's real format here once we know it.
  // For now we accept a payload already in the app's Directory shape.
  const d = json as Directory;
  if (!d || !Array.isArray(d.businesses)) throw new Error('Unexpected API format');
  return d;
}

export async function loadDirectory(): Promise<{ data: Directory; source: DataSource }> {
  if (API_URL) {
    try {
      const res = await fetch(API_URL, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = mapResponse(await res.json());
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(data));
      return { data, source: 'live' };
    } catch {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) return { data: JSON.parse(cached) as Directory, source: 'cache' };
    }
  }
  return { data: sampleDirectory, source: 'sample' };
}

/** A paid placement counts only until it ends. */
export function effectivePlacement(b: Business, now = new Date()): Business['placement'] {
  if (b.placement !== 'standard' && b.placementEndsAt && new Date(b.placementEndsAt) < now) {
    return 'standard';
  }
  return b.placement;
}

const RANK = { sponsor: 0, featured: 1, standard: 2 } as const;

/** Sponsors first, then featured, then by neighbor recommendations. */
export function sortBusinesses(list: Business[]): Business[] {
  return [...list].sort(
    (a, b) =>
      RANK[effectivePlacement(a)] - RANK[effectivePlacement(b)] ||
      (b.neighborRecommendations ?? 0) - (a.neighborRecommendations ?? 0) ||
      a.name.localeCompare(b.name),
  );
}
