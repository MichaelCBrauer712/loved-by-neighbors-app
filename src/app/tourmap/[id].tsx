import Ionicons from '@expo/vector-icons/Ionicons';
import * as Location from 'expo-location';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import { createElement, useCallback, useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { AppState, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { WebView as RNWebView } from 'react-native-webview';
import { openMap } from '../../components/PlaceCard';
import { StopNarration } from '../../components/StopNarration';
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
  const announced = useRef<Set<number>>(new Set());

  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  const [tracking, setTracking] = useState(false);
  const [denied, setDenied] = useState(false);
  const [selected, setSelected] = useState(1);
  const [arrived, setArrived] = useState<number | null>(null);
  const [readAloud, setReadAloud] = useState(tour?.kind === 'drive');

  const readAloudRef = useRef(readAloud);
  useEffect(() => {
    readAloudRef.current = readAloud;
  }, [readAloud]);

  const pins = useMemo(
    () => (tour ? tour.stops.map((s, i) => ({ n: i + 1, lat: s.at[0], lng: s.at[1], label: s.name })) : []),
    [tour],
  );
  const html = useMemo(() => tourMapHtml(pins, '&copy; OpenStreetMap contributors'), [pins]);

  const toMap = useCallback((msg: object) => {
    const json = JSON.stringify(msg);
    if (Platform.OS === 'web') frame?.contentWindow?.postMessage(json, '*');
    else web.current?.injectJavaScript(`window.dispatchEvent(new MessageEvent('message',{data:${JSON.stringify(json)}}));true;`);
  }, [frame]);

  const stop = useCallback(() => {
    watch.current?.remove();
    watch.current = null;
    setTracking(false);
  }, []);

  // Stop location and any speech when the visitor leaves the map.
  useEffect(
    () => () => {
      watch.current?.remove();
      watch.current = null;
      Speech.stop();
    },
    [],
  );

  // Location is for while the map is on screen only: stop if the app goes to the background.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (st) => {
      if (st !== 'active') stop();
    });
    return () => sub.remove();
  }, [stop]);

  useEffect(() => {
    toMap({ select: selected });
  }, [selected, toMap]);

  const speak = useCallback(
    (n: number) => {
      if (!tour) return;
      const s = tour.stops[n - 1];
      const story = narrationFor(`${tour.id}-${n}`, lang)?.text ?? s.what;
      Speech.stop();
      Speech.speak(`${s.name}. ${story}`, { language: de ? 'de-DE' : 'en-US' });
    },
    [tour, lang, de],
  );

  const onPosition = useCallback(
    (pos: Location.LocationObject) => {
      if (!tour) return;
      const here: [number, number] = [pos.coords.latitude, pos.coords.longitude];
      toMap({ me: [here[0], here[1], pos.coords.accuracy ?? 30] });
      // Approximate location is too rough to say which stop they're at.
      if ((pos.coords.accuracy ?? 0) > 300) return;
      const near = tour.kind === 'walk' ? 60 : 700;
      for (let i = 0; i < tour.stops.length; i++) {
        const n = i + 1;
        if (announced.current.has(n)) continue;
        if (meters(here, tour.stops[i].at) <= near + Math.min(pos.coords.accuracy ?? 0, 100)) {
          announced.current.add(n);
          setArrived(n);
          setSelected(n);
          if (readAloudRef.current) speak(n);
          break;
        }
      }
    },
    [tour, toMap, speak],
  );

  const start = useCallback(async () => {
    setDenied(false);
    const perm = await Location.requestForegroundPermissionsAsync().catch(() => null);
    if (!perm || perm.status !== 'granted') {
      setDenied(true);
      return;
    }
    watch.current?.remove();
    watch.current = await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.Balanced,
        distanceInterval: tour?.kind === 'walk' ? 10 : 50,
        timeInterval: 5000,
      },
      onPosition,
    ).catch(() => null);
    setTracking(!!watch.current);
  }, [onPosition, tour]);

  // Web preview: taps on the map come back as messages.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const on = (e: MessageEvent) => {
      try {
        const n = JSON.parse(String(e.data)).stop;
        if (typeof n === 'number') setSelected(n);
      } catch {}
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);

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
                if (typeof n === 'number') setSelected(n);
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
            <Pressable onPress={stop} accessibilityRole="button" style={styles.linkBtn}>
              <Text style={styles.link}>{de ? 'Aus' : 'Turn off'}</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable onPress={start} style={styles.primary} accessibilityRole="button">
            <Ionicons name="locate" size={18} color="#fff" />
            <Text style={styles.primaryText}>{de ? 'Meinen Standort zeigen' : 'Show where I am'}</Text>
          </Pressable>
        )}
        {denied ? (
          <Text style={styles.small}>
            {de
              ? 'Ohne Standort funktioniert die Tour genauso. Tippen Sie einfach auf die Nummern.'
              : 'No problem. The tour works the same without your location. Just tap the numbers.'}
          </Text>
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
          {arrived === selected ? (
            <Text style={styles.arrived}>{de ? 'Sie sind da!' : 'You’ve arrived!'}</Text>
          ) : null}
          <Text style={styles.stopName}>
            {selected}. {current.name}
          </Text>
          <Text style={styles.what}>{current.what}</Text>
          {narration ? (
            <StopNarration key={`${tour.id}-${selected}-${lang}`} narration={narration} stopName={current.name} />
          ) : (
            <Pressable onPress={() => speak(selected)} style={styles.row} accessibilityRole="button">
              <Ionicons name="volume-high" size={20} color={colors.primary} />
              <Text style={styles.link}>{de ? 'Vorlesen' : 'Read it to me'}</Text>
            </Pressable>
          )}
          <View style={styles.row}>
            <Pressable
              onPress={() => setSelected(Math.max(1, selected - 1))}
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
              onPress={() => setSelected(Math.min(tour.stops.length, selected + 1))}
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
  sheet: { maxHeight: '50%', flexGrow: 0, borderTopWidth: 1, borderColor: colors.border },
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
  link: { color: colors.primary, fontWeight: '700', flexShrink: 1 },
  card: { backgroundColor: colors.card, borderRadius: radius, borderWidth: 1, borderColor: colors.border, padding: space(3), gap: space(2) },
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
