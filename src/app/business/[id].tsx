import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { PlacementBadge } from '../../components/BusinessCard';
import { businessPageUrl, CONTACT_URL, RECOMMEND_URL } from '../../config';
import { useDirectory } from '../../data/DirectoryContext';
import { groupHref } from '../../data/groups';
import { countTap, type TapAction } from '../../data/taps';
import { colors, radius, space } from '../../theme';

type IconName = keyof typeof Ionicons.glyphMap;

export default function BusinessDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { directory } = useDirectory();
  const b = directory.businesses.find((x) => x.id === id);

  if (!b) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.muted }}>This business is no longer listed.</Text>
      </View>
    );
  }

  const category = directory.categories.find((c) => c.id === b.categoryId);
  const areas = b.areaIds.map((a) => directory.areas.find((x) => x.id === a)?.name).filter(Boolean);
  const group = directory.groups.find((g) => b.areaIds.includes(g.areaId));
  const pageUrl = businessPageUrl(b.slug);

  const openCounted = (action: TapAction, url: string) => {
    countTap(`business:${b.id}`, action);
    Linking.openURL(url);
  };

  const actions: { icon: IconName; label: string; onPress: () => void }[] = [];
  if (b.bookingUrl) actions.push({ icon: 'calendar', label: 'Book now', onPress: () => openCounted('booking', b.bookingUrl!) });
  if (b.phone) actions.push({ icon: 'call', label: 'Call', onPress: () => openCounted('call', `tel:${b.phone!.replace(/[^\d+]/g, '')}`) });
  if (b.website) actions.push({ icon: 'globe-outline', label: 'Website', onPress: () => openCounted('website', b.website!) });
  actions.push({
    icon: 'share-social',
    label: 'Share',
    onPress: () => Share.share({ message: `${b.name}, recommended by neighbors: ${pageUrl}` }),
  });

  const facts: { icon: IconName; text: string; color?: string }[] = [];
  if (b.recommendations > 0)
    facts.push({
      icon: 'heart',
      color: colors.accent,
      text: `${b.recommendations} ${b.recommendations === 1 ? 'neighbor recommends' : 'neighbors recommend'} them`,
    });
  if (b.googleRating)
    facts.push({
      icon: 'star',
      color: colors.sponsor,
      text: `${b.googleRating.toFixed(1)} on Google${b.googleReviewCount ? ` (${b.googleReviewCount} reviews)` : ''}`,
    });
  if (b.cuisines.length) facts.push({ icon: 'restaurant-outline', text: b.cuisines.join(', ') });
  if (b.licenseVerified) facts.push({ icon: 'shield-checkmark', text: 'License verified' });
  if (b.yearsInBusiness) facts.push({ icon: 'time-outline', text: `${b.yearsInBusiness} years in business` });

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: b.name }} />
      <View style={styles.header}>
        <PlacementBadge business={b} />
        <Text style={styles.name}>{b.name}</Text>
        <Text style={styles.meta}>
          {category?.name}
          {areas.length ? ` · ${areas.join(', ')}` : ''}
        </Text>
      </View>

      <View style={styles.actions}>
        {actions.map((a) => (
          <Pressable key={a.label} style={styles.action} onPress={a.onPress} accessibilityRole="button">
            <Ionicons name={a.icon} size={22} color={colors.primary} />
            <Text style={styles.actionText}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      {facts.length || b.tags.length ? (
        <View style={styles.body}>
          {facts.map((f) => (
            <View key={f.text} style={styles.fact}>
              <Ionicons name={f.icon} size={18} color={f.color ?? colors.primary} />
              <Text style={styles.factText}>{f.text}</Text>
            </View>
          ))}
          {b.tags.length ? (
            <View style={styles.tags}>
              {b.tags.map((t) => (
                <Text key={t} style={styles.tag}>
                  {t}
                </Text>
              ))}
            </View>
          ) : null}
        </View>
      ) : null}

      <View style={styles.links}>
        {group ? (
          <Row icon="logo-facebook" iconColor={colors.facebook} text={`Ask about them in ${group.name}`} url={groupHref(group)} />
        ) : null}
        <Row icon="open-outline" text="See full listing and reviews" url={pageUrl} />
        <Row icon="thumbs-up-outline" text="Recommend another business" url={RECOMMEND_URL} />
        <Row icon="storefront-outline" text="Is this your business? Contact us to claim it" url={CONTACT_URL} />
      </View>
    </ScrollView>
  );
}

function Row({ icon, iconColor, text, url }: { icon: IconName; iconColor?: string; text: string; url: string }) {
  return (
    <Pressable style={styles.row} onPress={() => Linking.openURL(url)} accessibilityRole="link">
      <Ionicons name={icon} size={20} color={iconColor ?? colors.primary} />
      <Text style={styles.rowText}>{text}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { backgroundColor: colors.card, padding: space(5), gap: space(1), alignItems: 'flex-start' },
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, fontSize: 14 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingVertical: space(3),
  },
  action: { alignItems: 'center', gap: space(1), minWidth: 64 },
  actionText: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  body: { padding: space(5), gap: space(3) },
  fact: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  factText: { fontSize: 15, color: colors.text },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  tag: {
    backgroundColor: colors.tint,
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: space(2),
    paddingVertical: space(1),
    borderRadius: 8,
    overflow: 'hidden',
  },
  links: { marginHorizontal: space(4), marginTop: space(3), gap: space(2) },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    padding: space(4),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  rowText: { flex: 1, fontWeight: '600', color: colors.text },
});
