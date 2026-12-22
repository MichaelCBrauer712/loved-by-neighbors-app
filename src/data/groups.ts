import type { Area, FacebookGroup } from './types';

// One Neighbors Facebook group per area, keyed by the area's slug.
// An area without a link here opens a Facebook search for its group name.
export const GROUP_LINKS: Record<string, string> = {
  'golden-gate-estates': 'https://www.facebook.com/groups/832378635091083',
  'lely': 'https://www.facebook.com/groups/1909846657090819',
  'naples-manor': 'https://www.facebook.com/groups/1866841917840354',
  'ave-maria': 'https://www.facebook.com/groups/1658830989225984',
  'east-naples': 'https://www.facebook.com/groups/2375428096196517',
  'central-naples': 'https://www.facebook.com/groups/2331963870976646',
  'south-naples': 'https://www.facebook.com/groups/4646173882292816',
  'north-naples': 'https://www.facebook.com/groups/1327293072801805',
  'orange-blossom-ranch': 'https://www.facebook.com/groups/1016158188215910',
  'naples-park': 'https://www.facebook.com/groups/29110921935185215',
  'golden-gate-city': 'https://www.facebook.com/groups/1328165452724028',
  'bonita-springs': 'https://www.facebook.com/groups/1896974851747650',
  'everglades-city': 'https://www.facebook.com/groups/1517323900453591',
  'isles-of-capri': 'https://www.facebook.com/groups/1089548090577214',
  'marco-island': 'https://www.facebook.com/groups/1124394007102842',
  'immokalee': 'https://www.facebook.com/groups/1428666872261780',
  'pine-ridge': 'https://www.facebook.com/groups/2992994654384993',
  'pelican-bay': 'https://www.facebook.com/groups/1808339350377960',
  'orangetree': 'https://www.facebook.com/groups/983467470985993',
  'vineyards': 'https://www.facebook.com/groups/1462701042474514',
  'berkshire-lakes': 'https://www.facebook.com/groups/1107274675641109',
  'vanderbilt-beach': 'https://www.facebook.com/groups/1777104181089783',
};

export function groupsForAreas(areas: Area[]): FacebookGroup[] {
  return areas.map((a) => ({
    id: `g-${a.slug}`,
    name: `${a.name} Neighbors`,
    areaId: a.id,
    url: GROUP_LINKS[a.slug] ?? null,
  }));
}

export function groupHref(g: FacebookGroup) {
  return g.url ?? `https://www.facebook.com/search/groups/?q=${encodeURIComponent(g.name)}`;
}
