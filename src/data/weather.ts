// Beach weather for Naples from Open-Meteo (free, no API key).
// https://open-meteo.com/en/docs and https://open-meteo.com/en/docs/marine-weather-api

const LAT = 26.14; // Naples Beach, by the pier
const LON = -81.8;

export interface DayForecast {
  date: string; // YYYY-MM-DD
  code: number;
  high: number;
  low: number;
  rainChance: number | null;
}

export interface BeachWeather {
  temp: number;
  code: number;
  wind: number; // mph
  uv: number | null;
  sunset: string; // ISO local time
  waterTemp: number | null; // °F
  waves: number | null; // feet
  days: DayForecast[];
}

export async function fetchBeachWeather(): Promise<BeachWeather> {
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
    '&current=temperature_2m,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset,uv_index_max' +
    '&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=America%2FNew_York&forecast_days=5';
  const marineUrl =
    `https://marine-api.open-meteo.com/v1/marine?latitude=${LAT}&longitude=${LON - 0.05}` +
    '&current=sea_surface_temperature,wave_height&timezone=America%2FNew_York';

  const [f, m] = await Promise.all([
    fetch(forecastUrl).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`weather ${r.status}`)))),
    // The marine numbers are a bonus: the card still works without them.
    fetch(marineUrl)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);

  const d = f.daily;
  const sst = m?.current?.sea_surface_temperature;
  const wave = m?.current?.wave_height;
  return {
    temp: Math.round(f.current.temperature_2m),
    code: f.current.weather_code,
    wind: Math.round(f.current.wind_speed_10m),
    uv: d.uv_index_max?.[0] ?? null,
    sunset: d.sunset[0],
    waterTemp: typeof sst === 'number' ? Math.round((sst * 9) / 5 + 32) : null,
    waves: typeof wave === 'number' ? Math.round(wave * 3.281 * 10) / 10 : null,
    days: d.time.map((date: string, i: number) => ({
      date,
      code: d.weather_code[i],
      high: Math.round(d.temperature_2m_max[i]),
      low: Math.round(d.temperature_2m_min[i]),
      rainChance: d.precipitation_probability_max?.[i] ?? null,
    })),
  };
}

/** WMO weather code to an icon and short words. */
export function describe(code: number, de: boolean): { icon: string; text: string } {
  if (code === 0) return { icon: 'sunny', text: de ? 'Sonnig' : 'Sunny' };
  if (code <= 2) return { icon: 'partly-sunny', text: de ? 'Teils sonnig' : 'Partly sunny' };
  if (code === 3) return { icon: 'cloudy', text: de ? 'Bewölkt' : 'Cloudy' };
  if (code <= 48) return { icon: 'cloudy', text: de ? 'Nebel' : 'Fog' };
  if (code <= 67 || (code >= 80 && code <= 82)) return { icon: 'rainy', text: de ? 'Regen' : 'Rain' };
  if (code >= 95) return { icon: 'thunderstorm', text: de ? 'Gewitter' : 'Storms' };
  return { icon: 'cloudy', text: de ? 'Wechselhaft' : 'Mixed' };
}

/** A simple 1-10 beach score from sky, wind, rain chance and temperature. */
export function beachScore(w: BeachWeather): number {
  let s = 10;
  if (w.code >= 95) s -= 6;
  else if (w.code >= 51) s -= 4;
  else if (w.code === 3 || (w.code > 3 && w.code <= 48)) s -= 2;
  else if (w.code >= 1) s -= 1;
  if (w.wind > 20) s -= 3;
  else if (w.wind > 14) s -= 1;
  const rain = w.days[0]?.rainChance ?? 0;
  if (rain > 60) s -= 2;
  else if (rain > 30) s -= 1;
  if (w.temp < 65) s -= 2;
  else if (w.temp < 72) s -= 1;
  return Math.max(1, Math.min(10, s));
}
