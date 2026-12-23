import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { AreaPicker } from '../components/AreaPicker';
import { BusinessCard } from '../components/BusinessCard';
import { openMap } from '../components/PlaceCard';
import { LIST_YOUR_BUSINESS_URL } from '../config';
import { sortBusinesses } from '../data/api';
import { useDirectory } from '../data/DirectoryContext';
import { liveStays } from '../data/liveContent';
import { STAY_GROUPS, STAY_PICKS } from '../data/stays';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Places to stay: hotels that list themselves in the shared database come
// first (featured and sponsor ones get a Book now button), then our own picks
// from src/data/stays.ts, grouped by area.
export default function Stays() {
  const { lang } = useLang();
  const de = lang === 'de';
  const t = ui(lang);
  const { directory, areaId } = useDirectory();
  const list = useMemo(() => {
    const cats = new Set(directory.categories.filter((c) => c.group === 'Places to stay').map((c) => c.id));
    return sortBusinesses(
      directory.businesses.filter((b) => cats.has(b.categoryId) && (!areaId || b.areaIds.includes(areaId))),
    );
  }, [directory, areaId]);
  const slug = areaId ? directory.areas.find((a) => a.id === areaId)?.slug : null;
  const stays = liveStays.use() ?? STAY_PICKS;
  const picks = stays.filter((p) => !slug || p.areaSlug === slug);

  const footer = (
    <View style={{ paddingHorizontal: space(4) }}>
      {picks.length ? (
        <>
          <Text style={styles.h2}>{de ? 'Unsere Auswahl' : 'Our picks'}</Text>
          <Text style={styles.note}>
            {de
              ? 'Von uns ausgewählt, keine bezahlten Einträge. Preise und Buchung auf der Website des Hotels.'
              : 'Chosen by us, not paid listings. Prices and booking are on each hotel’s own website.'}
          </Text>
        </>
      ) : null}
      {STAY_GROUPS.map((g) => {
        const items = picks.filter((p) => p.group === g.id);
        if (!items.length) return null;
        return (
          <View key={g.id}>
            <Text style={styles.group}>{de ? g.de : g.en}</Text>
            {items.map((p) => (
              <View key={p.id} style={styles.card}>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.meta}>
                  {p.area} · {p.price}
                  {p.beach ? (de ? ' · Am Strand' : ' · On the beach') : ''}
                </Text>
                <Text style={styles.blurb}>{de ? p.blurbDe : p.blurb}</Text>
                <View style={styles.row}>
                  <Pressable onPress={() => Linking.openURL(p.website)} style={styles.link} accessibilityRole="link">
                    <Ionicons name="globe-outline" size={18} color={colors.primary} />
                    <Text style={styles.linkText}>{de ? 'Website' : 'Website'}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => openMap(`${p.name} ${p.area} FL`)}
                    style={styles.link}
                    accessibilityRole="button"
                  >
                    <Ionicons name="map-outline" size={18} color={colors.primary} />
                    <Text style={styles.linkText}>{de ? 'Karte' : 'Map'}</Text>
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        );
      })}
      <Text style={styles.empty} onPress={() => Linking.openURL(LIST_YOUR_BUSINESS_URL)}>
        {de
          ? 'Sie vermieten ein Hotel oder eine Ferienwohnung? Tragen Sie sich auf lovedbyneighbors.com ein.'
          : 'Run a hotel or vacation rental? List it on lovedbyneighbors.com.'}
      </Text>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: t.staysTitle }} />
      <FlatList
        data={list}
        keyExtractor={(b) => b.id}
        contentContainerStyle={{ paddingBottom: space(8) }}
        ListHeaderComponent={
          <View>
            <Text style={styles.sub}>{t.staysSub}</Text>
            <AreaPicker />
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: space(4) }}>
            <BusinessCard business={item} />
          </View>
        )}
        ListFooterComponent={footer}
      />
    </>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, padding: space(4), paddingBottom: 0 },
  h2: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: space(4) },
  note: { color: colors.muted, marginTop: space(1) },
  group: { fontSize: 15, fontWeight: '800', color: colors.primary, marginTop: space(4), marginBottom: space(2) },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
    marginBottom: space(2),
    gap: space(1),
  },
  name: { fontSize: 16, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, fontSize: 13 },
  blurb: { color: colors.text, fontSize: 15, lineHeight: 21 },
  row: { flexDirection: 'row', gap: space(4), marginTop: space(1) },
  link: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  linkText: { color: colors.primary, fontWeight: '700' },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space(6), paddingHorizontal: space(4) },
});
