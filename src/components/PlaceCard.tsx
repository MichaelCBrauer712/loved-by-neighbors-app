import Ionicons from '@expo/vector-icons/Ionicons';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { NO_PARKING_INFO } from '../data/placeParking';
import { countTap } from '../data/taps';
import type { GuidePlace } from '../data/visitorGuide';
import { isStaple, votesFor } from '../data/votes';
import { placeParking, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';
import { GuidePhoto } from './GuidePhoto';
import { SaveButton } from './SaveButton';

export const openMap = (q: string) =>
  Linking.openURL(
    Platform.OS === 'android'
      ? `geo:0,0?q=${encodeURIComponent(q)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  );

/** Opens the map for a guide place and counts the tap. */
export const openPlaceMap = (place: GuidePlace) => {
  countTap(`place:${place.id}`, 'directions');
  openMap(place.mapQuery);
};

export function PlaceCard({ place, showSection }: { place: GuidePlace; showSection?: string }) {
  const { lang } = useLang();
  const t = ui(lang);
  const votes = votesFor(place.id);
  const parking = placeParking(lang, place);
  return (
    <View style={styles.card}>
      <GuidePhoto id={place.id} />
      <View style={styles.head}>
        <Text style={styles.name}>{place.name}</Text>
        {place.price ? <Text style={styles.price}>{place.price}</Text> : null}
        <SaveButton saveKey={`place:${place.id}`} label={`${t.save} ${place.name}`} />
      </View>
      <Text style={styles.area}>{showSection ? `${showSection} · ${place.area}` : place.area}</Text>
      {place.badge ? (
        <View style={styles.badge}>
          <Ionicons name="star" size={11} color={colors.text} />
          <Text style={styles.badgeText}>{place.badge}</Text>
        </View>
      ) : null}
      {isStaple(place.since) ? (
        <View style={[styles.badge, { backgroundColor: colors.tint }]}>
          <Ionicons name="ribbon" size={11} color={colors.primary} />
          <Text style={[styles.badgeText, { color: colors.primary }]}>{t.stapleSince(place.since!)}</Text>
        </View>
      ) : null}
      {votes > 0 || place.section === 'locals' ? (
        <View style={[styles.badge, { backgroundColor: colors.tint }]}>
          <Ionicons name="heart" size={11} color={colors.accent} />
          <Text style={[styles.badgeText, { color: colors.primary }]}>{votes > 0 ? t.pickedBy(votes) : t.lovedByLocals}</Text>
        </View>
      ) : null}
      {place.waterfront ? (
        <View style={[styles.badge, { backgroundColor: colors.tint }]}>
          <Ionicons name="water" size={11} color={colors.primary} />
          <Text style={[styles.badgeText, { color: colors.primary }]}>{t.onTheWater}</Text>
        </View>
      ) : null}
      <Text style={styles.blurb}>{place.blurb}</Text>
      {place.tip ? (
        <View style={styles.tip}>
          <Ionicons name="bulb-outline" size={16} color={colors.primary} />
          <Text style={styles.tipText}>{place.tip}</Text>
        </View>
      ) : null}
      {parking ? (
        <View style={styles.parking}>
          <Ionicons name="car-outline" size={16} color={colors.muted} accessibilityLabel={t.parkingTitle} />
          <Text style={styles.parkingText}>{parking.text}</Text>
        </View>
      ) : null}
      <View style={styles.actions}>
        <Pressable style={styles.action} onPress={() => openPlaceMap(place)} accessibilityRole="button">
          <Ionicons name="navigate" size={16} color={colors.primary} />
          <Text style={styles.actionText}>{t.map}</Text>
        </Pressable>
        {NO_PARKING_INFO.has(place.id) ? null : (
          <Pressable
            style={styles.action}
            onPress={() => openMap(parking ? parking.mapQuery : `parking near ${place.mapQuery}`)}
            accessibilityRole="button"
            accessibilityLabel={`${parking ? t.parkingTitle : t.parkingFind}: ${place.name}`}
          >
            <Ionicons name="car-outline" size={16} color={colors.primary} />
            <Text style={styles.actionText}>{parking ? t.parkingTitle : t.parkingFind}</Text>
          </Pressable>
        )}
        {place.website ? (
          <Pressable
            style={styles.action}
            onPress={() => {
              countTap(`place:${place.id}`, 'website');
              Linking.openURL(place.website!);
            }}
            accessibilityRole="link"
          >
            <Ionicons name="globe-outline" size={16} color={colors.primary} />
            <Text style={styles.actionText}>{t.website}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  parking: { flexDirection: 'row', gap: space(2), marginTop: space(2) },
  parkingText: { flex: 1, color: colors.muted, fontSize: 14, lineHeight: 20 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space(5), rowGap: space(2), marginTop: space(2) },
  action: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  actionText: { color: colors.primary, fontWeight: '700' },
});
