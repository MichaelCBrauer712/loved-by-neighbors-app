import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { bundledDirectory, loadDirectory, type DataSource } from './api';
import type { Directory } from './types';

type AreaId = string;

const AREA_KEY = 'lbn.area';

interface Value {
  directory: Directory;
  source: DataSource;
  loading: boolean;
  refresh: () => Promise<void>;
  /** null means "All areas" */
  areaId: AreaId | null;
  setAreaId: (id: AreaId | null) => void;
}

const Ctx = createContext<Value | null>(null);

export function DirectoryProvider({ children }: { children: ReactNode }) {
  const [directory, setDirectory] = useState<Directory>(bundledDirectory);
  const [source, setSource] = useState<DataSource>('snapshot');
  const [loading, setLoading] = useState(true);
  const [areaId, setAreaIdState] = useState<AreaId | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const r = await loadDirectory();
    setDirectory(r.data);
    setSource(r.source);
    setLoading(false);
  }, []);

  useEffect(() => {
    let live = true;
    loadDirectory().then((r) => {
      if (!live) return;
      setDirectory(r.data);
      setSource(r.source);
      setLoading(false);
    });
    AsyncStorage.getItem(AREA_KEY).then((v) => v && setAreaIdState(v)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const setAreaId = useCallback((id: AreaId | null) => {
    setAreaIdState(id);
    if (id) AsyncStorage.setItem(AREA_KEY, id);
    else AsyncStorage.removeItem(AREA_KEY);
  }, []);

  return (
    <Ctx.Provider value={{ directory, source, loading, refresh, areaId, setAreaId }}>
      {children}
    </Ctx.Provider>
  );
}

export function useDirectory() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useDirectory must be used inside DirectoryProvider');
  return v;
}
