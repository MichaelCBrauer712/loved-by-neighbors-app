import { Redirect, Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import Svg, { G, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { PlaceCard } from '../components/PlaceCard';
import { ZONE_OF, ZONES, type ZoneId } from '../data/zones';
import { places, sections, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

const WATER = '#D6E9EE';
const LAND = '#F1E6CF';

// A simple drawn map of Collier County and its neighbors. Tap an area to list
// every guide place in it.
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
            <Svg width="100%" height="100%" viewBox="0 0 300 460">
              <Rect x={0} y={0} width={300} height={460} fill={WATER} />
              {/* Sanibel and Captiva, tappable as part of the Lee County area */}
              <Path
                d="M18,52 C30,40 60,36 80,44 C70,50 44,56 22,62 Z M40,30 C44,20 50,12 56,6 L60,8 C54,16 48,26 44,34 Z"
                fill={zone === 'lee' ? colors.sponsor : LAND}
                stroke={colors.border}
                onPress={() => setZone('lee')}
              />
              {ZONES.map((z) => {
                const on = z.id === zone;
                return (
                  <G key={z.id} onPress={() => setZone(z.id)}>
                    <Polygon
                      points={z.points}
                      fill={on ? colors.sponsor : LAND}
                      stroke={colors.primary}
                      strokeWidth={on ? 2 : 0.8}
                    />
                    <SvgText
                      x={z.label[0]}
                      y={z.label[1]}
                      fontSize={z.id === 'downtown' ? 8.5 : 10}
                      fontWeight="700"
                      fill={colors.text}
                      textAnchor="middle"
                    >
                      {shortName(z.id)}
                    </SvgText>
                  </G>
                );
              })}
              <SvgText x={40} y={250} fontSize={11} fill="#5A8A99" textAnchor="middle" fontStyle="italic">
                {de ? 'Golf' : 'Gulf'}
              </SvgText>
            </Svg>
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

function shortName(id: ZoneId) {
  switch (id) {
    case 'lee':
      return 'Fort Myers & Estero';
    case 'bonita':
      return 'Bonita Springs';
    case 'north':
      return 'North Naples';
    case 'midtown':
      return 'Midtown';
    case 'downtown':
      return 'Downtown';
    case 'east':
      return 'East Naples';
    case 'marco':
      return 'Marco';
    case 'everglades':
      return 'Everglades';
    case 'inland':
      return 'Immokalee';
  }
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, marginBottom: space(3) },
  h2: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: space(2), marginBottom: space(1) },
  mapWrap: {
    width: '100%',
    aspectRatio: 300 / 460,
    maxHeight: 520,
    alignSelf: 'center',
    borderRadius: radius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: space(2),
  },
});
