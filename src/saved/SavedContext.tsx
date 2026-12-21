import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

// Places and businesses the person hearted. Kept on the phone only, no account.
// Keys look like "place:<guide id>" or "biz:<business id>".
const KEY = 'lbn.saved';

type SavedState = { saved: string[]; isSaved: (k: string) => boolean; toggle: (k: string) => void };
const Ctx = createContext<SavedState>({ saved: [], isSaved: () => false, toggle: () => {} });

export function SavedProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => {
        const list = v ? JSON.parse(v) : [];
        if (Array.isArray(list)) setSaved(list.filter((x) => typeof x === 'string'));
      })
      .catch(() => {});
  }, []);
  const toggle = (k: string) =>
    setSaved((prev) => {
      const next = prev.includes(k) ? prev.filter((x) => x !== k) : [k, ...prev];
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  return <Ctx.Provider value={{ saved, isSaved: (k) => saved.includes(k), toggle }}>{children}</Ctx.Provider>;
}

export const useSaved = () => useContext(Ctx);
