import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { GUIDE_PLACES, GUIDE_SECTIONS, type GuidePlace } from '../../data/visitorGuide';
import { useVisitorPass } from '../../pass/context';
import { colors, radius, space } from '../../theme';

const openMap = (q: string) =>
  Linking.openURL(
    Platform.OS === 'android'
      ? `geo:0,0?q=${encodeURIComponent(q)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  );

export default function GuideSection() {
  const { section } = useLocalSearchParams<{ section: string }>();
  const pass = useVisitorPass();
  const meta = GUIDE_SECTIONS.find((s) => s.id === section);

  // The guide is paid content: send anyone without a pass back to the paywall.
  if (!pass.active || !meta) return <Redirect href="/visit" />;

  const places = GUIDE_PLACES.filter((p) => p.section === meta.id);

  return (
    <FlatList
      data={places}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}
      ListHeaderComponent={
        <>
          <Stack.Screen options={{ title: meta.title }} />
          <Text style={styles.sub}>{meta.subtitle}</Text>
        </>
      }
      renderItem={({ item }) => <PlaceCard place={item} />}
    />
  );
}

function PlaceCard({ place }: { place: GuidePlace }) {
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.name}>{place.name}</Text>
        {place.price ? <Text style={styles.price}>{place.price}</Text> : null}
      </View>
      <Text style={styles.area}>{place.area}</Text>
      {place.badge ? (
        <View style={styles.badge}>
          <Ionicons name="star" size={11} color={colors.text} />
          <Text style={styles.badgeText}>{place.badge}</Text>
        </View>
      ) : null}
      {place.section === 'locals' ? (
        <View style={[styles.badge, { backgroundColor: colors.tint }]}>
          <Ionicons name="heart" size={11} color={colors.accent} />
          <Text style={[styles.badgeText, { color: colors.primary }]}>Loved by Naples locals</Text>
        </View>
      ) : null}
      <Text style={styles.blurb}>{place.blurb}</Text>
      <View style={styles.tip}>
        <Ionicons name="bulb-outline" size={16} color={colors.primary} />
        <Text style={styles.tipText}>{place.tip}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.action} onPress={() => openMap(place.mapQuery)} accessibilityRole="button">
          <Ionicons name="navigate" size={16} color={colors.primary} />
          <Text style={styles.actionText}>Map</Text>
        </Pressable>
        {place.website ? (
          <Pressable style={styles.action} onPress={() => Linking.openURL(place.website!)} accessibilityRole="link">
            <Ionicons name="globe-outline" size={16} color={colors.primary} />
            <Text style={styles.actionText}>Website</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, marginBottom: space(3) },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
    marginBottom: space(3),
    gap: space(1),
  },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: space(2) },
  name: { fontSize: 17, fontWeight: '800', color: colors.text, flex: 1 },
  price: { color: colors.muted, fontWeight: '700' },
  area: { color: colors.muted, fontSize: 13 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: colors.sponsor,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: space(1),
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: colors.text },
  blurb: { fontSize: 15, color: colors.text, marginTop: space(1), lineHeight: 21 },
  tip: {
    flexDirection: 'row',
    gap: space(2),
    backgroundColor: colors.bg,
    borderRadius: 8,
    padding: space(3),
    marginTop: space(2),
  },
  tipText: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: space(5), marginTop: space(2) },
  action: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  actionText: { color: colors.primary, fontWeight: '700' },
});
