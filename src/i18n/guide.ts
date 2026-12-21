// Picks the visitor guide's text in the chosen language, falling back to English.
import { FISH, FISHING_RULES } from '../data/fishing';
import { HISTORY, HISTORY_INTRO } from '../data/history';
import { ITINERARIES } from '../data/itineraries';
import { TIPS } from '../data/tips';
import { TOURS } from '../data/tours';
import { GUIDE_PLACES, GUIDE_SECTIONS } from '../data/visitorGuide';
import {
  DE_FISH,
  DE_FISHING_RULES,
  DE_HISTORY,
  DE_HISTORY_INTRO,
  DE_ITINERARIES,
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

export const places = (lang: Lang) =>
  GUIDE_PLACES.map((p) => (lang === 'de' && DE_PLACES[p.id] ? { ...p, ...DE_PLACES[p.id] } : p));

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

export const tips = (lang: Lang) => TIPS.map((t) => (lang === 'de' && DE_TIPS[t.id] ? { ...t, ...DE_TIPS[t.id] } : t));

export const itineraries = (lang: Lang) =>
  ITINERARIES.map((it) => {
    const de = lang === 'de' ? DE_ITINERARIES[it.id] : undefined;
    if (!de) return it;
    return { ...it, title: de.title, length: de.length, intro: de.intro, steps: it.steps.map((s, i) => ({ ...s, ...(de.steps[i] ?? {}) })) };
  });
