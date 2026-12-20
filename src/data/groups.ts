import type { Area, FacebookGroup } from './types';

// One Neighbors Facebook group per area. Paste each group's link here,
// keyed by the area's slug. Groups without a link open a Facebook search.
export const GROUP_LINKS: Record<string, string> = {
  // 'north-naples': 'https://www.facebook.com/groups/XXXXXXXX',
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
