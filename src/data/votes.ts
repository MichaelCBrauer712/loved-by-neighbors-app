// Neighbor votes for local picks, tallied from the vote post in the
// Neighbors Facebook groups. Place id (see visitorGuide.ts) -> number of
// different neighbors who named it.
//
// Only enter counts that were really tallied. A place without an entry shows
// no number, and the pass only advertises vote counts once there are some.
export const NEIGHBOR_VOTES: Record<string, number> = {};

export const votesFor = (placeId: string): number => NEIGHBOR_VOTES[placeId] ?? 0;

/** Loved by Locals also lists voted-for places that live in another section. */
export const isInSection = (place: { id: string; section: string }, sectionId: string): boolean =>
  place.section === sectionId || (sectionId === 'locals' && votesFor(place.id) > 0);

export const hasVotes = Object.values(NEIGHBOR_VOTES).some((n) => n > 0);
