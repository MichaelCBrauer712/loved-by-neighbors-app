import Ionicons from '@expo/vector-icons/Ionicons';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Location from 'expo-location';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { createElement, useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { AppState, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { WebView as RNWebView } from 'react-native-webview';
import { openMap } from '../../components/PlaceCard';
import { narrationPlaying, StopNarration, stopNarration } from '../../components/StopNarration';
import { tourMapHtml } from '../../components/tourMapHtml';
import { narrationFor } from '../../data/narration';
import { tours } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { colors, radius, space } from '../../theme';

const WebView = RNWebView as unknown as ComponentType<{
  ref?: unknown;
  originWhitelist: string[];
  source: { html: string; baseUrl: string };
  onMessage: (e: { nativeEvent: { data: string } }) => void;
  style: object;
}>;
type WebViewHandle = { injectJavaScript: (js: string) => void };

/** Meters between two points. */
function meters(a: [number, number], b: [number, number]) {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Live tour map. Location is used only on this screen, only after the visitor
// turns it on, and only while the screen is open (no background location).
// The position stays in memory on the phone: it is never logged, saved or sent,
// and the map never recenters on it, so map tiles don't reveal it either.
export default function TourMap() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pass = useVisitorPass();
  const { lang } = useLang();
  const de = lang === 'de';
  const tour = tours(lang).find((x) => x.id === id);

  const web = useRef<WebViewHandle | null>(null);
  const watch = useRef<Location.LocationSubscription | null>(null);
  // Bumped on every start and stop, so a start that finishes late can tell it
  // is stale and drop its watcher instead of tracking a closed tour.
  const run = useRef(0);
  const mounted = useRef(true);
  const resume = useRef(false);
  const asking = useRef(false);
  const speaking = useRef(false);
  const announced = useRef<Set<number>>(new Set());

  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [tracking, setTracking] = useState(false);
  const [notice, setNotice] = useState<'denied' | 'off' | null>(null);
  const [selected, setSelected] = useState(1);
  const [arrived, setArrived] = useState<number | null>(null);
  /** Arrived at a stop while another story was still playing. */
  const [waiting, setWaiting] = useState<number | null>(null);
  const [autoPlay, setAutoPlay] = useState<number | null>(null);
  const [readAloud, setReadAloud] = useState(tour?.kind === 'drive');

  const readAloudRef = useRef(readAloud);
  useEffect(() => {
    readAloudRef.current = readAloud;
  }, [readAloud]);

  /** The visitor picked a stop themselves: show it without auto-playing. */
  const shown = useRef(1);
  useEffect(() => {
    shown.current = selected;
  }, [selected]);
  const choose = useCallback((n: number) => {
    // Tapping the stop already on screen leaves its story playing.
    if (n === shown.current) return;
    setAutoPlay(null);
    setSelected(n);
  }, []);

  const pins = useMemo(
    () =>
      tour
        ? tour.stops.map((s, i) => ({
            n: i + 1,
            lat: s.at[0],
            lng: s.at[1],
            label: s.name,
          }))
        : [],
    [tour],
  );
  const html = useMemo(() => tourMapHtml(pins, '&copy; OpenStreetMap contributors'), [pins]);

  // How close counts as "here" for each stop: under half the gap to the
  // nearest other stop, so two close stops (Tin City and the depot) never overlap.
  const radii = useMemo(() => {
    if (!tour) return [];
    const max = tour.kind === 'walk' ? 70 : 500;
    return tour.stops.map((s, i) => {
      let gap = Infinity;
      tour.stops.forEach((o, j) => {
        if (j !== i) gap = Math.min(gap, meters(s.at, o.at));
      });
      return Math.max(25, Math.min(max, gap * 0.4));
    });
  }, [tour]);

  const toMap = useCallback(
    (msg: object) => {
      const json = JSON.stringify(msg);
      if (Platform.OS === 'web') frame?.contentWindow?.postMessage(json, '*');
      else
        web.current?.injectJavaScript(
          `window.dispatchEvent(new MessageEvent('message',{data:${JSON.stringify(json)}}));true;`,
        );
    },
    [frame],
  );

  const stop = useCallback(() => {
    run.current++;
    watch.current?.remove();
    watch.current = null;
    setTracking(false);
  }, []);

  const quiet = useCallback(() => {
    Speech.stop();
    speaking.current = false;
    stopNarration();
  }, []);

  // Stop location and any speech when the visitor leaves the map.
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      // eslint-disable-next-line react-hooks/exhaustive-deps -- a counter, not a DOM node
      run.current++;
      watch.current?.remove();
      watch.current = null;
      Speech.stop();
      stopNarration();
    };
  }, []);

  // Keep the screen on while tracking, so a sleeping phone doesn't miss stops.
  useEffect(() => {
    if (!tracking || Platform.OS === 'web') return;
    activateKeepAwakeAsync('tourmap').catch(() => {});
    return () => {
      deactivateKeepAwake('tourmap');
    };
  }, [tracking]);

  useEffect(() => {
    toMap({ select: selected });
  }, [selected, toMap]);

  const speak = useCallback(
    (n: number) => {
      if (!tour) return;
      const s = tour.stops[n - 1];
      const story = narrationFor(`${tour.id}-${n}`, lang)?.text ?? s.what;
      stopNarration();
      Speech.stop();
      speaking.current = true;
      const done = () => {
        speaking.current = false;
      };
      Speech.speak(`${s.name}. ${story}`, {
        language: de ? 'de-DE' : 'en-US',
        onDone: done,
        onStopped: done,
        onError: done,
      });
    },
    [tour, lang, de],
  );

  /** Open a stop's card and, if read-aloud is on, start its story. */
  const present = useCallback(
    (n: number) => {
      if (!tour) return;
      setWaiting(null);
      setArrived(n);
      setSelected(n);
      if (!readAloudRef.current) return;
      if (narrationFor(`${tour.id}-${n}`, lang)) setAutoPlay(n);
      else speak(n);
    },
    [tour, lang, speak],
  );

  const onPosition = useCallback(
    (pos: Location.LocationObject) => {
      if (!tour || !mounted.current) return;
      const here: [number, number] = [pos.coords.latitude, pos.coords.longitude];
      const acc = pos.coords.accuracy ?? 30;
      toMap({ me: [here[0], here[1], acc] });
      // Approximate location is too rough to say which stop they're at.
      if (acc > 300) return;
      // The nearest stop they haven't been told about yet, if they're inside its radius.
      let best = -1;
      let bestD = Infinity;
      tour.stops.forEach((s, i) => {
        if (announced.current.has(i + 1)) return;
        const d = meters(here, s.at);
        if (d <= radii[i] + Math.min(acc, 50) && d < bestD) {
          best = i;
          bestD = d;
        }
      });
      if (best < 0) return;
      const n = best + 1;
      announced.current.add(n);
      // Never cut off a story that's playing: offer the new stop instead.
      if (speaking.current || narrationPlaying()) setWaiting(n);
      else present(n);
    },
    [tour, toMap, radii, present],
  );

  const start = useCallback(async () => {
    const token = ++run.current;
    const gone = () => token !== run.current || !mounted.current;
    const stale = () => gone() || AppState.currentState !== 'active';
    setNotice(null);
    watch.current?.remove();
    watch.current = null;
    // Android's permission dialog briefly sends the app to the background.
    // While it's up, the AppState listener must not treat that as leaving.
    asking.current = true;
    const perm = await Location.requestForegroundPermissionsAsync().catch(() => null);
    asking.current = false;
    if (gone()) return;
    if (!perm || perm.status !== 'granted') {
      setNotice('denied');
      return;
    }
    // Granted, but the app hasn't come back to the foreground yet:
    // the "active" event will start tracking.
    if (AppState.currentState !== 'active') {
      resume.current = true;
      return;
    }
    const on = await Location.hasServicesEnabledAsync().catch(() => true);
    if (stale()) return;
    if (!on) {
      setNotice('off');
      return;
    }
    const sub = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        distanceInterval: tour?.kind === 'walk' ? 5 : 25,
        timeInterval: 3000,
        // Skip Google's Location Accuracy dialog: it would pause the app and stop tracking.
        mayShowUserSettingsDialog: false,
      },
      onPosition,
    ).catch(() => null);
    if (stale()) {
      sub?.remove();
      return;
    }
    if (!sub) {
      setNotice('off');
      return;
    }
    watch.current = sub;
    setTracking(true);
  }, [onPosition, tour]);

  // Location is for while the map is on screen only. When the app leaves the
  // foreground (Google Maps for directions, the lock button), stop tracking
  // and speech, and pick tracking back up when they come back to the tour.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'active') {
        if (resume.current) {
          resume.current = false;
          start();
        }
        return;
      }
      // The permission dialog itself; nothing is being tracked yet.
      if (asking.current) return;
      if (watch.current) resume.current = true;
      stop();
      quiet();
    });
    return () => sub.remove();
  }, [stop, quiet, start]);

  // Web preview: taps on the map come back as messages.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const on = (e: MessageEvent) => {
      try {
        const n = JSON.parse(String(e.data)).stop;
        if (typeof n === 'number') choose(n);
      } catch {}
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, [choose]);

  if (!pass.active || !tour) return <Redirect href="/visit" />;

  const current = tour.stops[selected - 1];
  const narration = narrationFor(`${tour.id}-${selected}`, lang);
  const nextStop = tour.stops[selected];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Stack.Screen options={{ title: tour.title }} />
      <View style={{ flex: 1 }}>
        {Platform.OS === 'web' ? (
          createElement('iframe', {
            ref: setFrame,
            srcDoc: html,
            style: { border: 0, width: '100%', height: '100%' },
            title: 'map',
          })
        ) : (
          <WebView
            ref={web}
            originWhitelist={['*']}
            source={{ html, baseUrl: 'https://lovedbyneighbors.com/' }}
            onMessage={(e) => {
              try {
                const n = JSON.parse(e.nativeEvent.data).stop;
                if (typeof n === 'number') choose(n);
              } catch {}
            }}
            style={{ flex: 1 }}
          />
        )}
      </View>

      <ScrollView style={styles.sheet} contentContainerStyle={{ padding: space(3), gap: space(2) }}>
        {tracking ? (
          <View style={styles.row}>
            <Ionicons name="navigate-circle" size={20} color="#1a73e8" />
            <Text style={styles.small}>
              {de
                ? 'Ihr Standort wird nur hier auf der Karte gezeigt und nirgends gespeichert.'
                : 'Your location is only shown here on the map and never saved.'}
            </Text>
            <Pressable
              onPress={() => {
                resume.current = false;
                stop();
              }}
              accessibilityRole="button"
              style={styles.linkBtn}
            >
              <Text style={styles.link}>{de ? 'Aus' : 'Turn off'}</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={start} style={styles.primary} accessibilityRole="button">
            <Ionicons name="locate" size={18} color="#fff" />
            <Text style={styles.primaryText}>{de ? 'Meinen Standort zeigen' : 'Show where I am'}</Text>
          </Pressable>
        )}
        {notice === 'denied' ? (
          <Text style={styles.small}>
            {de
              ? 'Ohne Standort funktioniert die Tour genauso. Tippen Sie einfach auf die Nummern.'
              : 'No problem. The tour works the same without your location. Just tap the numbers.'}
          </Text>
        ) : null}
        {notice === 'off' ? (
          <Text style={styles.small}>
            {de
              ? 'Die Standortdienste Ihres Handys sind aus. Schalten Sie sie in den Einstellungen ein und tippen Sie erneut, oder tippen Sie einfach auf die Nummern.'
              : 'Your phone\u2019s location is switched off. Turn it on in Settings and tap again, or just tap the numbers.'}
          </Text>
        ) : null}
        {waiting ? (
          <Pressable
            onPress={() => {
              quiet();
              present(waiting);
            }}
            style={styles.waiting}
            accessibilityRole="button"
          >
            <Ionicons name="flag" size={18} color="#2A1B10" />
            <Text style={[styles.link, { color: '#2A1B10' }]}>
              {de
                ? `Sie sind bei ${waiting}. ${tour.stops[waiting - 1].name}. Antippen für die Geschichte`
                : `You\u2019re at ${waiting}. ${tour.stops[waiting - 1].name}. Tap for its story`}
            </Text>
          </Pressable>
        ) : null}
        <View style={styles.row}>
          <Text style={[styles.small, { flex: 1 }]}>
            {de ? 'Bei Ankunft automatisch vorlesen' : 'Read each stop aloud when I arrive'}
          </Text>
          <Switch value={readAloud} onValueChange={setReadAloud} />
        </View>
        {tour.kind === 'drive' ? (
          <Text style={styles.warn}>
            {de
              ? 'Beim Fahren nicht aufs Handy schauen. Überlassen Sie die Karte dem Beifahrer.'
              : 'Driving? Keep your eyes on the road and let a passenger handle the phone.'}
          </Text>
        ) : null}

        <View style={styles.card}>
          {arrived === selected ? <Text style={styles.arrived}>{de ? 'Sie sind da!' : 'You’ve arrived!'}</Text> : null}
          <Text style={styles.stopName}>
            {selected}. {current.name}
          </Text>
          <Text style={styles.what}>{current.what}</Text>
          {narration ? (
            <StopNarration
              key={`${tour.id}-${selected}-${lang}-${autoPlay === selected ? 'auto' : 'tap'}`}
              narration={narration}
              stopName={current.name}
              autoPlay={autoPlay === selected}
            />
          ) : (
            <Pressable onPress={() => speak(selected)} style={styles.row} accessibilityRole="button">
              <Ionicons name="volume-high" size={20} color={colors.primary} />
              <Text style={styles.link}>{de ? 'Vorlesen' : 'Read it to me'}</Text>
            </Pressable>
          )}
          <View style={styles.row}>
            <Pressable
              onPress={() => choose(Math.max(1, selected - 1))}
              disabled={selected === 1}
              style={[styles.step, selected === 1 && { opacity: 0.4 }]}
              accessibilityRole="button"
              accessibilityLabel={de ? 'Vorherige Station' : 'Previous stop'}
            >
              <Ionicons name="chevron-back" size={18} color={colors.primary} />
            </Pressable>
            <Pressable
              onPress={() => openMap(nextStop ? nextStop.mapQuery : current.mapQuery)}
              style={[styles.step, { flex: 1 }]}
              accessibilityRole="button"
            >
              <Ionicons name="navigate" size={16} color={colors.primary} />
              <Text style={styles.link}>
                {nextStop
                  ? de
                    ? `Weg zu ${selected + 1}. ${nextStop.name}`
                    : `Directions to ${selected + 1}. ${nextStop.name}`
                  : de
                    ? 'Wegbeschreibung'
                    : 'Directions'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => choose(Math.min(tour.stops.length, selected + 1))}
              disabled={selected === tour.stops.length}
              style={[styles.step, selected === tour.stops.length && { opacity: 0.4 }]}
              accessibilityRole="button"
              accessibilityLabel={de ? 'Nächste Station' : 'Next stop'}
            >
              <Ionicons name="chevron-forward" size={18} color={colors.primary} />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    maxHeight: '50%',
    flexGrow: 0,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  small: { fontSize: 13, color: colors.muted, flexShrink: 1 },
  warn: { fontSize: 13, color: colors.text, fontWeight: '600' },
  primary: {
    flexDirection: 'row',
    gap: space(2),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius,
    paddingVertical: space(3),
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  linkBtn: { padding: space(1) },
  waiting: {
    flexDirection: 'row',
    gap: space(2),
    alignItems: 'center',
    backgroundColor: '#F2B544',
    borderRadius: radius,
    padding: space(3),
  },
  link: { color: colors.primary, fontWeight: '700', flexShrink: 1 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
    gap: space(2),
  },
  arrived: { color: colors.accent, fontWeight: '800' },
  stopName: { fontSize: 17, fontWeight: '800', color: colors.text },
  what: { fontSize: 15, lineHeight: 21, color: colors.text },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    padding: space(2),
  },
});
