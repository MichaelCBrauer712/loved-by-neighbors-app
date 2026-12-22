import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

// Where the visitor left the car. They tap the lot or type the spot, so the app
// never asks for the phone's location, as the privacy policy says. Phone only.
const KEY = 'lbn.car';

export interface ParkedCar {
  /** A ParkingSpot id. Missing when they parked somewhere else. */
  spotId?: string;
  note: string;
  at: number;
}

function read(v: string | null): ParkedCar | null {
  const c = v ? JSON.parse(v) : null;
  if (typeof c?.at !== 'number') return null;
  return { spotId: typeof c.spotId === 'string' ? c.spotId : undefined, note: typeof c.note === 'string' ? c.note : '', at: c.at };
}

export function useParkedCar() {
  const [car, setCar] = useState<ParkedCar | null>(null);
  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => setCar(read(v)))
      .catch(() => {});
  }, []);
  const update = (next: ParkedCar | null) => {
    setCar(next);
    (next ? AsyncStorage.setItem(KEY, JSON.stringify(next)) : AsyncStorage.removeItem(KEY)).catch(() => {});
  };
  return {
    car,
    park: (spotId?: string) => update({ spotId, note: '', at: Date.now() }),
    setNote: (note: string) => car && update({ ...car, note }),
    clear: () => update(null),
  };
}
