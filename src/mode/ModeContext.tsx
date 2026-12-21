import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

/** Whether this person is visiting Naples or lives here. Chosen on first launch. */
export type Mode = 'visitor' | 'local';
const KEY = 'lbn.mode';

/** Visitors land on the guide once per app start, unless they already chose a mode this session. */
export const startup = { sentToGuide: false };

type ModeState = { mode: Mode | null; loaded: boolean; setMode: (m: Mode) => void };
const Ctx = createContext<ModeState>({ mode: null, loaded: false, setMode: () => {} });

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode | null>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => (v === 'visitor' || v === 'local') && setModeState(v))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);
  const setMode = (m: Mode) => {
    startup.sentToGuide = true;
    setModeState(m);
    AsyncStorage.setItem(KEY, m).catch(() => {});
  };
  return <Ctx.Provider value={{ mode, loaded, setMode }}>{children}</Ctx.Provider>;
}

export const useMode = () => useContext(Ctx);
