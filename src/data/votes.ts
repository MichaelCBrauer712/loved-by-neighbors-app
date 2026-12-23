import { liveGuide } from './liveGuide';

// Neighbor votes for local picks, tallied from the vote post in the
// Neighbors Facebook groups. Place id (see visitorGuide.ts) -> number of
// different neighbors who named it.
//
// Only enter counts that were really tallied. A place without an entry shows
// no number, and the pass only advertises vote counts once there are some.
export const NEIGHBOR_VOTES: Record<string, number> = {};

/** The tallied count: from the published guide file when it has any, else the list above. */
export const votesFor = (placeId: string): number => {
  const live = liveGuide.get();
  if (live?.places.some((p) => p.votes)) return live.places.find((p) => p.id === placeId)?.votes ?? 0;
  return NEIGHBOR_VOTES[placeId] ?? 0;
};

/** Loved by Locals also lists voted-for places that live in another section. */
/** Places 10+ years old (by opening year) also show up in Local Staples. */
export const STAPLE_YEARS = 10;
export const isStaple = (since?: number): boolean => !!since && new Date().getFullYear() - since >= STAPLE_YEARS;

export const isInSection = (
  place: { id: string; section: string; also?: string[]; since?: number },
  sectionId: string,
): boolean =>
  place.section === sectionId ||
  !!place.also?.includes(sectionId) ||
  (sectionId === 'staples' && isStaple(place.since)) ||
  (sectionId === 'locals' && votesFor(place.id) > 0);

export const hasVotes = (): boolean =>
  !!liveGuide.get()?.places.some((p) => p.votes) || Object.values(NEIGHBOR_VOTES).some((n) => n > 0);
