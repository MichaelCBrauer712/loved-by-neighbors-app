import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useDeals } from '../data/extras';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Free shortcuts shown on Home and the guide: events, deals, parking, places to stay.
// The Deals tile only shows while at least one deal is published.
export function QuickLinks({ stays = true }: { stays?: boolean }) {
  const { lang } = useLang();
  const t = ui(lang);
  const deals = useDeals();
  const links: { icon: string; label: string; href: Href }[] = [
    { icon: 'calendar-outline', label: t.eventsTitle, href: '/events' },
    { icon: 'car-outline', label: t.parkingTitle, href: '/parking' },
  ];
  if (deals.items.length) links.splice(1, 0, { icon: 'pricetag-outline', label: t.dealsTitle, href: '/deals' });
  if (stays) links.push({ icon: 'bed-outline', label: t.staysTitle, href: '/stays' });
  return (
    <View style={styles.row}>
      {links.map((l) => (
        <Pressable
          key={l.label}
          style={[styles.tile, links.length > 3 && styles.half]}
          onPress={() => router.push(l.href)}
          accessibilityRole="button"
        >
          <Ionicons name={l.icon as never} size={22} color={colors.primary} />
          <Text style={styles.text} numberOfLines={1}>
            {l.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2), paddingHorizontal: space(4), paddingTop: space(3) },
  tile: {
    flex: 1,
    alignItems: 'center',
    gap: space(1),
    paddingVertical: space(3),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  // Four labels don't fit side by side on a phone, so they go two by two.
  half: { flexBasis: '45%' },
  text: { fontWeight: '700', color: colors.text, fontSize: 13 },
});
