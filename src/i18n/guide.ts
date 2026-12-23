// Picks the visitor guide's text in the chosen language, falling back to English.
import { BOATING } from '../data/boating';
import { FISH, FISHING_LICENSE, FISHING_RULES } from '../data/fishing';
import { HISTORY, HISTORY_INTRO } from '../data/history';
import { ITINERARIES } from '../data/itineraries';
import { COORDS } from '../data/coords';
import { FAMOUS, type FamousNeighbor } from '../data/famous';
import { LINGO, type LingoTerm } from '../data/lingo';
import { liveGuide } from '../data/liveGuide';
import { liveParking } from '../data/liveContent';
import { PARKING, PARKING_CHECKED, type ParkingSpot } from '../data/parking';
import { LOT_OF, NOTE_OF, PARKING_NOTES } from '../data/placeParking';
import { TIPS, type Tip } from '../data/tips';
import { TOURS } from '../data/tours';
import { GUIDE_PLACES, GUIDE_SECTIONS, type GuidePlace } from '../data/visitorGuide';
import { ZONE_OF, type ZoneId } from '../data/zones';
import {
  DE_BOATING,
  DE_FISH,
  DE_FISHING_LICENSE,
  DE_FISHING_RULES,
  DE_HISTORY,
  DE_HISTORY_INTRO,
  DE_ITINERARIES,
  DE_LINGO,
  DE_PARKING,
  DE_PARKING_NOTES,
  DE_PLACES,
  DE_SECTIONS,
  DE_TIPS,
  DE_TOURS,
  DE_UI,
} from './de';
import { EN_UI } from './en';
import type { Lang } from './LanguageContext';

export const ui = (lang: Lang) => (lang === 'de' ? DE_UI : EN_UI);

export const sections = (lang: Lang) =>
  GUIDE_SECTIONS.map((s) => (lang === 'de' && DE_SECTIONS[s.id] ? { ...s, ...DE_SECTIONS[s.id] } : s));

/** Guide places: the latest published guide file when there is one, else the bundled list. */
export const places = (lang: Lang): GuidePlace[] => {
  const live = liveGuide.get();
  if (live) return live.places.map(({ de, zone, at, ...p }) => (lang === 'de' ? { ...p, ...de } : p));
  return GUIDE_PLACES.map((p) => (lang === 'de' && DE_PLACES[p.id] ? { ...p, ...DE_PLACES[p.id] } : p));
};

/** Which map area a place is in. */
export const zoneOf = (id: string): ZoneId | undefined => {
  const live = liveGuide.get();
  return live ? live.places.find((p) => p.id === id)?.zone : ZONE_OF[id];
};

/** A place's map pin, as [lat, lng]. */
export const coordsOf = (id: string): [number, number] | undefined => {
  const live = liveGuide.get();
  return live ? live.places.find((p) => p.id === id)?.at : COORDS[id];
};

/** Famous Neighbors, newest published list first, else the bundled one. */
export const famous = (): FamousNeighbor[] => liveGuide.get()?.famous ?? FAMOUS;

export const tours = (lang: Lang) =>
  TOURS.map((t) => {
    const de = lang === 'de' ? DE_TOURS[t.id] : undefined;
    if (!de) return t;
    return {
      ...t,
      title: de.title,
      length: de.length,
      bestTime: de.bestTime,
      intro: de.intro,
      stops: t.stops.map((s, i) => ({ ...s, ...(de.stops[i] ?? {}) })),
    };
  });

export const history = (lang: Lang) => ({
  intro: lang === 'de' ? DE_HISTORY_INTRO : HISTORY_INTRO,
  entries: HISTORY.map((h) => (lang === 'de' && DE_HISTORY[h.id] ? { ...h, ...DE_HISTORY[h.id] } : h)),
});

export const fish = (lang: Lang) => FISH.map((f) => (lang === 'de' && DE_FISH[f.id] ? { ...f, ...DE_FISH[f.id] } : f));

export const fishingRules = (lang: Lang) =>
  lang === 'de' ? { ...FISHING_RULES, ...DE_FISHING_RULES } : FISHING_RULES;

/** Parking spots: the live list from the database when there is one, else the bundled list. */
export const parking = (lang: Lang): ParkingSpot[] => {
  const live = liveParking.get();
  if (live) return live.map(({ de, checkedOn, ...p }) => (lang === 'de' && de ? { ...p, ...de } : p));
  return PARKING.map((p) => (lang === 'de' && DE_PARKING[p.id] ? { ...p, ...DE_PARKING[p.id] } : p));
};

/** The date parking prices were last checked (the newest row in the live list). */
export const parkingChecked = () => {
  const dates = (liveParking.get() ?? []).map((p) => p.checkedOn).filter((d): d is string => !!d);
  return dates.length ? dates.sort().at(-1)! : PARKING_CHECKED;
};

/** What we checked about parking at a guide place, or null when we have nothing solid. */
export function placeParking(lang: Lang, place: { id: string; mapQuery: string }) {
  const lot = parking(lang).find((p) => p.id === LOT_OF[place.id]);
  if (lot) return { text: `${lot.name}: ${lot.price}`, mapQuery: lot.mapQuery };
  const id = NOTE_OF[place.id];
  if (!id) return null;
  const note = PARKING_NOTES[id];
  return { text: lang === 'de' ? DE_PARKING_NOTES[id] : note.text, mapQuery: note.mapQuery ?? place.mapQuery };
}

export const lingo = (lang: Lang): LingoTerm[] => {
  const live = liveGuide.get();
  if (live) return live.lingo.map(({ textDe, ...l }) => (lang === 'de' && textDe ? { ...l, text: textDe } : l));
  return LINGO.map((l) => (lang === 'de' && DE_LINGO[l.id] ? { ...l, text: DE_LINGO[l.id] } : l));
};

export const boating = (lang: Lang) => (lang === 'de' ? { ...BOATING, ...DE_BOATING } : BOATING);

export const fishingLicense = (lang: Lang) => (lang === 'de' ? { ...FISHING_LICENSE, ...DE_FISHING_LICENSE } : FISHING_LICENSE);

export const tips = (lang: Lang): Tip[] => {
  const live = liveGuide.get();
  if (live) return live.tips.map(({ de, ...t }) => (lang === 'de' ? { ...t, ...de } : t));
  return TIPS.map((t) => (lang === 'de' && DE_TIPS[t.id] ? { ...t, ...DE_TIPS[t.id] } : t));
};

export const itineraries = (lang: Lang) =>
  ITINERARIES.map((it) => {
    const de = lang === 'de' ? DE_ITINERARIES[it.id] : undefined;
    if (!de) return it;
    return { ...it, title: de.title, length: de.length, intro: de.intro, steps: it.steps.map((s, i) => ({ ...s, ...(de.steps[i] ?? {}) })) };
  });
