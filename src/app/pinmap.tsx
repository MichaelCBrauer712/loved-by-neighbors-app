import { Redirect, router, Stack } from 'expo-router';
import { createElement, useEffect, useMemo, useState, type ComponentType } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { WebView as RNWebView } from 'react-native-webview';
import { PlaceCard } from '../components/PlaceCard';
import { pinMapHtml, type Pin } from '../components/pinMapHtml';
import { COORDS } from '../data/coords';
import { useDirectory } from '../data/DirectoryContext';
import { places, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

// The package's class types don't line up with React 19's; describe the props we use.
const WebView = RNWebView as unknown as ComponentType<{
  originWhitelist: string[];
  source: { html: string; baseUrl: string };
  onMessage: (e: { nativeEvent: { data: string } }) => void;
  style: object;
}>;

type Kind = 'water' | 'food' | 'sights' | 'nature' | 'kids' | 'shops' | 'golf' | 'biz';

const KIND_OF: Record<string, Kind> = {
  beaches: 'water', 'on-water': 'water',
  'fine-dining': 'food', waterfront: 'food', dinner: 'food', lunch: 'food', desserts: 'food', locals: 'food', staples: 'food', 'florida-food': 'food',
  'must-see': 'sights', arts: 'sights', events: 'sights', sports: 'sights', 'rainy-day': 'sights',
  'day-trips': 'nature', nearby: 'nature', fishing: 'nature',
  kids: 'kids', shopping: 'shops', spas: 'shops', golf: 'golf', nightlife: 'golf',
};

const KINDS: { id: Kind; color: string; en: string; de: string }[] = [
  { id: 'water', color: '#2E86AB', en: 'Beaches & water', de: 'Strände & Wasser' },
  { id: 'food', color: '#C0392B', en: 'Food', de: 'Essen' },
  { id: 'sights', color: '#1F4D3A', en: 'Sights & arts', de: 'Sehenswertes & Kunst' },
  { id: 'nature', color: '#7A5C2E', en: 'Day trips & nature', de: 'Ausflüge & Natur' },
  { id: 'kids', color: '#E8772E', en: 'Kids', de: 'Kinder' },
  { id: 'shops', color: '#8E44AD', en: 'Shopping & spas', de: 'Shopping & Spas' },
  { id: 'golf', color: '#B8860B', en: 'Golf & nightlife', de: 'Golf & Nachtleben' },
  { id: 'biz', color: '#555555', en: 'Local businesses', de: 'Lokale Geschäfte' },
];
const COLOR = Object.fromEntries(KINDS.map((k) => [k.id, k.color])) as Record<Kind, string>;

// Every guide place on a real map (OpenStreetMap). Part of the paid guide.
export default function PinMap() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  const de = lang === 'de';
  const { directory } = useDirectory();
  const [kind, setKind] = useState<Kind | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const all = places(lang);
  const pins = useMemo(() => {
    const out: Pin[] = [];
    for (const p of all) {
      const c = COORDS[p.id];
      const k = KIND_OF[p.section] ?? 'sights';
      if (c && (!kind || kind === k)) out.push({ id: `place:${p.id}`, lat: c[0], lng: c[1], color: COLOR[k], label: p.name });
    }
    // Businesses show once they have a storefront location in the shared database.
    if (!kind || kind === 'biz')
      for (const b of directory.businesses)
        if (b.latitude != null && b.longitude != null)
          out.push({ id: `biz:${b.id}`, lat: b.latitude, lng: b.longitude, color: COLOR.biz, label: b.name });
    return out;
  }, [all, kind, directory]);

  const html = useMemo(() => pinMapHtml(pins, '&copy; OpenStreetMap contributors'), [pins]);

  // Web preview: the map runs in an iframe and posts taps to this window.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const on = (e: MessageEvent) => {
      try {
        const id = JSON.parse(String(e.data)).id;
        if (typeof id === 'string') setSelected(id);
      } catch {}
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);

  if (!pass.active) return <Redirect href="/visit" />;

  const place = selected?.startsWith('place:') ? all.find((p) => `place:${p.id}` === selected) : undefined;
  const biz = selected?.startsWith('biz:') ? directory.businesses.find((b) => `biz:${b.id}` === selected) : undefined;
  const kindsShown = KINDS.filter((k) => k.id !== 'biz' || directory.businesses.some((b) => b.latitude != null));

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: de ? 'Karte mit allen Orten' : 'Map of every place' }} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsBar} contentContainerStyle={styles.chips}>
        <Chip label={de ? 'Alle' : 'All'} color={colors.text} on={!kind} onPress={() => setKind(null)} />
        {kindsShown.map((k) => (
          <Chip key={k.id} label={de ? k.de : k.en} color={k.color} on={kind === k.id} onPress={() => setKind(kind === k.id ? null : k.id)} />
        ))}
      </ScrollView>
      <View style={{ flex: 1 }}>
        {Platform.OS === 'web' ? (
          createElement('iframe', { srcDoc: html, style: { border: 0, width: '100%', height: '100%' }, title: 'map' })
        ) : (
          <WebView
            originWhitelist={['*']}
            source={{ html, baseUrl: 'https://lovedbyneighbors.com/' }}
            onMessage={(e) => {
              try {
                const id = JSON.parse(e.nativeEvent.data).id;
                if (typeof id === 'string') setSelected(id);
              } catch {}
            }}
            style={{ flex: 1 }}
          />
        )}
      </View>
      {place ? (
        <View style={styles.sheet}>
          <Pressable onPress={() => setSelected(null)} style={styles.close} accessibilityLabel={de ? 'Schließen' : 'Close'}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>
          <PlaceCard place={place} />
        </View>
      ) : biz ? (
        <View style={styles.sheet}>
          <Pressable onPress={() => router.push({ pathname: '/business/[id]', params: { id: biz.id } })} style={styles.bizRow}>
            <Text style={styles.bizName}>{biz.name}</Text>
            <Text style={styles.bizMore}>{de ? 'Details ansehen' : 'See details'} ›</Text>
          </Pressable>
        </View>
      ) : (
        <Text style={styles.hint}>{de ? `${pins.length} Orte. Tippen Sie auf einen Punkt.` : `${pins.length} places. Tap a dot to see it.`}</Text>
      )}
      <Text style={styles.sub} onPress={() => router.push('/map')}>
        {t.mapTitle} ›
      </Text>
    </View>
  );
}

function Chip({ label, color, on, onPress }: { label: string; color: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, on && { backgroundColor: color, borderColor: color }]}>
      <View style={[styles.dot, { backgroundColor: on ? '#fff' : color }]} />
      <Text style={[styles.chipText, on && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chipsBar: { flexGrow: 0, backgroundColor: colors.bg },
  chips: { gap: space(2), padding: space(3) },
  chip: { flexDirection: 'row', alignItems: 'center', gap: space(1), paddingHorizontal: space(3), paddingVertical: space(1), borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  dot: { width: 10, height: 10, borderRadius: 5 },
  chipText: { fontWeight: '600', fontSize: 13, color: colors.text },
  sheet: { padding: space(3), paddingBottom: 0, backgroundColor: colors.bg, borderTopWidth: 1, borderColor: colors.border },
  close: { position: 'absolute', right: space(4), top: space(1), zIndex: 2, padding: space(1) },
  closeText: { fontSize: 22, color: colors.muted },
  bizRow: { backgroundColor: colors.card, borderRadius: radius, padding: space(4), marginBottom: space(3) },
  bizName: { fontWeight: '700', fontSize: 16, color: colors.text },
  bizMore: { color: colors.primary, fontWeight: '600', marginTop: space(1) },
  hint: { textAlign: 'center', color: colors.muted, padding: space(3) },
  sub: { textAlign: 'center', color: colors.primary, fontWeight: '600', paddingBottom: space(3) },
});
