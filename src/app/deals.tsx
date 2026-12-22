import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack } from 'expo-router';
import { useMemo } from 'react';
import { ActivityIndicator, FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../data/DirectoryContext';
import { useDeals } from '../data/extras';
import { countTap } from '../data/taps';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useMode } from '../mode/ModeContext';
import { colors, radius, space } from '../theme';

// Deals and promo codes that businesses post (public.deals). Free for everyone.
export default function Deals() {
  const { lang } = useLang();
  const t = ui(lang);
  const { mode } = useMode();
  const { items, loading } = useDeals();
  const { directory, areaId } = useDirectory();
  const locale = lang === 'de' ? 'de-DE' : 'en-US';

  const deals = useMemo(
    () =>
      items
        .map((d) => ({ d, b: directory.businesses.find((b) => b.id === d.businessId) }))
        .filter(({ d, b }) => b && (mode === 'local' ? d.forLocals : d.forVisitors) && (!areaId || b.areaIds.includes(areaId))),
    [items, directory, mode, areaId],
  );

  return (
    <>
      <Stack.Screen options={{ title: t.dealsTitle }} />
      <FlatList
        data={deals}
        keyExtractor={({ d }) => String(d.id)}
        contentContainerStyle={{ paddingBottom: space(8) }}
        ListHeaderComponent={<Text style={styles.sub}>{t.dealsSub}</Text>}
        renderItem={({ item: { d, b } }) => (
          <View style={styles.card}>
            <Pressable onPress={() => router.push({ pathname: '/business/[id]', params: { id: b!.id } })}>
              <Text style={styles.biz}>{b!.name}</Text>
            </Pressable>
            <Text style={styles.title}>{d.title}</Text>
            {d.details ? <Text style={styles.desc}>{d.details}</Text> : null}
            <View style={styles.row}>
              {d.promoCode ? (
                <View style={styles.code}>
                  <Text style={styles.codeLabel}>{t.dealCode}</Text>
                  <Text style={styles.codeText} selectable>
                    {d.promoCode}
                  </Text>
                </View>
              ) : null}
              {d.endsOn ? (
                <Text style={styles.meta}>
                  {t.dealUntil(new Date(`${d.endsOn}T12:00:00`).toLocaleDateString(locale, { month: 'short', day: 'numeric' }))}
                </Text>
              ) : null}
            </View>
            {d.url ? (
              <Pressable
                style={styles.btn}
                onPress={() => {
                  countTap(`business:${d.businessId}`, 'deal');
                  Linking.openURL(d.url!);
                }}
              >
                <Text style={styles.btnText}>{t.dealSee}</Text>
                <Ionicons name="open-outline" size={15} color={colors.primary} />
              </Pressable>
            ) : null}
          </View>
        )}
        ListEmptyComponent={
          loading ? <ActivityIndicator style={{ marginTop: space(8) }} color={colors.primary} /> : <Text style={styles.empty}>{t.dealsEmpty}</Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, padding: space(4) },
  card: { backgroundColor: colors.card, borderRadius: radius, borderWidth: 1, borderColor: colors.border, padding: space(4), marginHorizontal: space(4), marginBottom: space(3), gap: space(1) },
  biz: { color: colors.primary, fontWeight: '700' },
  title: { fontSize: 17, fontWeight: '800', color: colors.text },
  desc: { color: colors.text },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(3), marginTop: space(1) },
  code: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: colors.accent, borderRadius: 8, overflow: 'hidden' },
  codeLabel: { backgroundColor: colors.accent, color: '#fff', fontWeight: '700', fontSize: 12, paddingHorizontal: space(2), paddingVertical: space(1) },
  codeText: { fontWeight: '800', color: colors.accent, paddingHorizontal: space(2), letterSpacing: 1 },
  meta: { color: colors.muted, fontSize: 13 },
  btn: { flexDirection: 'row', alignItems: 'center', gap: space(1), marginTop: space(2) },
  btnText: { color: colors.primary, fontWeight: '700' },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space(8), paddingHorizontal: space(6) },
});
