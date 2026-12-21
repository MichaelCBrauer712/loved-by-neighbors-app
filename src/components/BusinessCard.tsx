import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../data/DirectoryContext';
import type { Business } from '../data/types';
import { SaveButton } from './SaveButton';
import { colors, radius, space } from '../theme';

export function PlacementBadge({ business }: { business: Business }) {
  const p = business.placement;
  if (p === 'standard') return null;
  const sponsor = p === 'sponsor';
  return (
    <View style={[styles.badge, { backgroundColor: sponsor ? colors.sponsor : colors.accent }]}>
      <Ionicons name={sponsor ? 'ribbon' : 'star'} size={11} color={sponsor ? colors.text : '#fff'} />
      <Text style={[styles.badgeText, sponsor && { color: colors.text }]}>{sponsor ? 'Sponsor' : 'Featured'}</Text>
    </View>
  );
}

export function BusinessCard({ business }: { business: Business }) {
  const { directory } = useDirectory();
  const category = directory.categories.find((c) => c.id === business.categoryId);
  const areas = business.areaIds
    .map((id) => directory.areas.find((a) => a.id === id)?.name)
    .filter(Boolean)
    .join(', ');

  return (
    <Pressable
      onPress={() => router.push({ pathname: '/business/[id]', params: { id: business.id } })}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
    >
        <View style={styles.row}>
          <View style={styles.icon}>
            <Ionicons name={(category?.icon ?? 'storefront-outline') as never} size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <Text style={styles.name} numberOfLines={1}>
                {business.name}
              </Text>
              <PlacementBadge business={business} />
              <SaveButton saveKey={`biz:${business.id}`} label={`Save ${business.name}`} />
            </View>
            <Text style={styles.meta} numberOfLines={1}>
              {category?.name} · {areas}
            </Text>
            <View style={styles.facts}>
              {business.recommendations > 0 ? (
                <Text style={styles.recs}>
                  <Ionicons name="heart" size={12} color={colors.accent} /> {business.recommendations}{' '}
                  {business.recommendations === 1 ? 'neighbor recommends' : 'neighbors recommend'}
                </Text>
              ) : null}
              {business.googleRating ? (
                <Text style={styles.recs}>
                  <Ionicons name="star" size={12} color={colors.sponsor} /> {business.googleRating.toFixed(1)}
                  {business.googleReviewCount ? ` (${business.googleReviewCount})` : ''}
                </Text>
              ) : null}
              {business.licenseVerified ? (
                <Text style={styles.recs}>
                  <Ionicons name="shield-checkmark" size={12} color={colors.primary} /> Licensed
                </Text>
              ) : null}
            </View>
          </View>
        </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    padding: space(3),
    marginBottom: space(3),
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: { flexDirection: 'row', gap: space(3) },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  name: { fontSize: 16, fontWeight: '700', color: colors.text, flexShrink: 1 },
  meta: { fontSize: 13, color: colors.muted, marginTop: 2 },
  facts: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space(3), marginTop: space(1) },
  recs: { fontSize: 12, color: colors.muted },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '700' },
});
