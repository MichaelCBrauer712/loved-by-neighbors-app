import { Redirect, Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Polygon, Rect } from 'react-native-svg';
import { PlaceCard } from '../components/PlaceCard';
import { ZONE_OF, ZONES, type ZoneId } from '../data/zones';
import { places, sections, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

// Michael's illustrated map of the area. The tap outlines in src/data/zones.ts
// are traced on this picture, in its own pixels.
const MAP = require('../../assets/area-map.jpg');
const MAP_W = 1091;
const MAP_H = 1441;

// A map of Collier County and its neighbors. Tap an area to list every guide
// place in it.
export default function AreaMap() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  const [zone, setZone] = useState<ZoneId>('downtown');
  if (!pass.active) return <Redirect href="/visit" />;

  const de = lang === 'de';
  const current = ZONES.find((z) => z.id === zone)!;
  const sectionList = sections(lang);
  const sectionTitle = (id: string) => sectionList.find((s) => s.id === id)?.title ?? '';
  const order = (id: string) => sectionList.findIndex((s) => s.id === id);
  const list = places(lang)
    .filter((p) => ZONE_OF[p.id] === zone)
    .sort((a, b) => order(a.section) - order(b.section));

  return (
    <FlatList
      data={list}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}
      ListHeaderComponent={
        <>
          <Stack.Screen options={{ title: t.mapTitle }} />
          <Text style={styles.sub}>{t.mapSub}</Text>
          <View style={styles.mapWrap}>
            <Image source={MAP} style={styles.fill} resizeMode="cover" accessible={false} />
            <Svg
              style={styles.fill}
              width="100%"
              height="100%"
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              preserveAspectRatio="none"
            >
              {ZONES.map((z) => {
                const on = z.id === zone;
                return (
                  <G key={z.id}>
                    {z.shapes.map((shape, i) => (
                      <Polygon
                        key={i}
                        onPress={() => setZone(z.id)}
                        points={shape.map((pt) => pt.join(',')).join(' ')}
                        fill={on ? colors.sponsor : '#000'}
                        fillOpacity={on ? 0.45 : 0.001}
                        stroke={on ? colors.sponsor : 'none'}
                        strokeWidth={on ? 8 : 0}
                        strokeLinejoin="round"
                      />
                    ))}
                    {(z.taps ?? []).map(([x1, y1, x2, y2], i) => (
                      <Rect
                        key={`t${i}`}
                        onPress={() => setZone(z.id)}
                        x={x1}
                        y={y1}
                        width={x2 - x1}
                        height={y2 - y1}
                        fill="#000"
                        fillOpacity={0.001}
                      />
                    ))}
                  </G>
                );
              })}
            </Svg>
          </View>
          {/* The same areas as real buttons, for screen readers and small labels */}
          <View style={styles.chips} accessibilityRole="radiogroup">
            {ZONES.map((z) => (
              <Pressable
                key={z.id}
                onPress={() => setZone(z.id)}
                style={[styles.chip, z.id === zone && styles.chipOn]}
                accessibilityRole="radio"
                accessibilityState={{ checked: z.id === zone }}
              >
                <Text style={[styles.chipText, z.id === zone && styles.chipTextOn]}>{de ? z.chipDe : z.chip}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.h2}>{de ? current.nameDe : current.name}</Text>
          <Text style={styles.sub}>
            {de ? current.subDe : current.sub} · {t.mapPlaces(list.length)}
          </Text>
        </>
      }
      renderItem={({ item }) => <PlaceCard place={item} showSection={sectionTitle(item.section)} />}
    />
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2), marginBottom: space(2) },
  chip: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 999,
    paddingVertical: space(1),
    paddingHorizontal: space(3),
  },
  chipOn: { backgroundColor: colors.primary },
  chipText: { color: colors.primary, fontWeight: '700' },
  chipTextOn: { color: '#fff' },
  fill: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  sub: { color: colors.muted, marginBottom: space(3) },
  h2: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: space(2), marginBottom: space(1) },
  mapWrap: {
    width: '100%',
    aspectRatio: MAP_W / MAP_H,
    maxWidth: 520,
    alignSelf: 'center',
    borderRadius: radius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: space(2),
  },
});
