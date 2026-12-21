import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Free shortcuts shown on Home and the guide: events, deals, places to stay.
export function QuickLinks({ stays = true }: { stays?: boolean }) {
  const { lang } = useLang();
  const t = ui(lang);
  const links: { icon: string; label: string; href: Href }[] = [
    { icon: 'calendar-outline', label: t.eventsTitle, href: '/events' },
    { icon: 'pricetag-outline', label: t.dealsTitle, href: '/deals' },
  ];
  if (stays) links.push({ icon: 'bed-outline', label: t.staysTitle, href: '/stays' });
  return (
    <View style={styles.row}>
      {links.map((l) => (
        <Pressable key={l.label} style={styles.tile} onPress={() => router.push(l.href)} accessibilityRole="button">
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
  row: { flexDirection: 'row', gap: space(2), paddingHorizontal: space(4), paddingTop: space(3) },
  tile: { flex: 1, alignItems: 'center', gap: space(1), paddingVertical: space(3), backgroundColor: colors.card, borderRadius: radius, borderWidth: 1, borderColor: colors.border },
  text: { fontWeight: '700', color: colors.text, fontSize: 13 },
});
