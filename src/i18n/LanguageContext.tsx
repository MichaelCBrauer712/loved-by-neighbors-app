import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { liveParking, liveStays } from '../data/liveContent';
import { liveGuide } from '../data/liveGuide';

export type Lang = 'en' | 'de';
const KEY = 'lbn.lang';

function deviceLang(): Lang {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith('de') ? 'de' : 'en';
  } catch {
    return 'en';
  }
}

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });

/** Visitor guide language. Starts from the phone's language and remembers the visitor's choice. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(deviceLang);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => (v === 'en' || v === 'de') && setLangState(v))
      .catch(() => {});
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    AsyncStorage.setItem(KEY, l).catch(() => {});
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

/**
 * The current language. Also re-renders the caller when downloaded content
 * (stays, parking, the guide file) arrives, since every screen that shows
 * that content reads the language through this hook.
 */
export const useLang = () => {
  liveStays.use();
  liveParking.use();
  liveGuide.use();
  return useContext(Ctx);
};
