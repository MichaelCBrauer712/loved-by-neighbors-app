import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BusinessCard } from '../../components/BusinessCard';
import { GuidePhoto } from '../../components/GuidePhoto';
import { LIST_YOUR_BUSINESS_URL } from '../../config';
import { sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { GUIDE_GROUPS, SECTION_ADVERTISERS, type GuidePlace } from '../../data/visitorGuide';
import { DE_GROUPS } from '../../i18n/de';
import { fish, fishingRules, places, sections, ui } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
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
  const { lang } = useLang();
  const { directory } = useDirectory();
  const t = ui(lang);
  const meta = sections(lang).find((s) => s.id === section);

  // The guide is paid content: send anyone without a pass back to the paywall.
  if (!pass.active || !meta) return <Redirect href="/visit" />;

  // Places without a subheading first, then each subheading in order.
  const inSection = places(lang).filter((p) => p.section === meta.id);
  const list = [
    ...inSection.filter((p) => !p.group),
    ...GUIDE_GROUPS.flatMap((g) => inSection.filter((p) => p.group === g)),
  ];
  const groupLabel = (g: string) => (lang === 'de' ? (DE_GROUPS[g] ?? g) : g);

  // Paying businesses (featured or sponsor plan) from the website's directory.
  const adCategories = SECTION_ADVERTISERS[meta.id] ?? [];
  const adCategoryIds = new Set(directory.categories.filter((c) => adCategories.includes(c.name)).map((c) => c.id));
  const advertisers = sortBusinesses(
    directory.businesses.filter((b) => adCategoryIds.has(b.categoryId) && b.placement !== 'standard'),
  );

  return (
    <FlatList
      data={list}
      keyExtractor={(p) => p.id}
      contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}
      ListHeaderComponent={
        <>
          <Stack.Screen options={{ title: meta.title }} />
          <GuidePhoto id={`section-${meta.id}`} />
          <Text style={styles.sub}>{meta.subtitle}</Text>
          {meta.id === 'fishing' ? <FishingIntro lang={lang} /> : null}
          {advertisers.length ? (
            <View style={{ marginBottom: space(2) }}>
              <Text style={styles.h2}>{t.bookLocal}</Text>
              <Text style={styles.sub}>{t.bookLocalSub}</Text>
              {advertisers.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </View>
          ) : null}
        </>
      }
      renderItem={({ item, index }) => (
        <>
          {item.group && item.group !== list[index - 1]?.group ? (
            <Text style={styles.h2}>{groupLabel(item.group)}</Text>
          ) : null}
          <PlaceCard place={item} t={t} />
        </>
      )}
      ListFooterComponent={
        adCategories.length ? (
          <Pressable
            style={styles.listYours}
            onPress={() => Linking.openURL(LIST_YOUR_BUSINESS_URL)}
            accessibilityRole="link"
          >
            <Ionicons name="megaphone-outline" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.listYoursText}>{t.listYours}</Text>
              <Text style={styles.actionText}>{t.listYoursCta}</Text>
            </View>
          </Pressable>
        ) : undefined
      }
    />
  );
}

function FishingIntro({ lang }: { lang: 'en' | 'de' }) {
  const t = ui(lang);
  const rules = fishingRules(lang);
  return (
    <View style={{ marginBottom: space(2) }}>
      <View style={styles.rules}>
        <Text style={styles.rulesTitle}>{rules.title}</Text>
        {rules.points.map((r) => (
          <View key={r} style={styles.rulesRow}>
            <Ionicons name="information-circle-outline" size={16} color={colors.primary} />
            <Text style={styles.tipText}>{r}</Text>
          </View>
        ))}
        <Pressable onPress={() => Linking.openURL(rules.link)} accessibilityRole="link">
          <Text style={styles.actionText}>{t.rulesLink}</Text>
        </Pressable>
      </View>
      <Text style={styles.h2}>{t.localFish}</Text>
      {fish(lang).map((f) => (
        <View key={f.id} style={styles.fish}>
          <GuidePhoto id={`fish-${f.id}`} />
          <Text style={styles.fishName}>{f.name}</Text>
          <Text style={styles.area}>{f.season}</Text>
          <Text style={styles.tipText}>{f.text}</Text>
        </View>
      ))}
      <Text style={styles.h2}>{t.whereToFish}</Text>
    </View>
  );
}

function PlaceCard({ place, t }: { place: GuidePlace; t: ReturnType<typeof ui> }) {
  return (
    <View style={styles.card}>
      <GuidePhoto id={place.id} />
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
          <Text style={[styles.badgeText, { color: colors.primary }]}>{t.lovedByLocals}</Text>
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
      <View style={styles.actions}>
        <Pressable style={styles.action} onPress={() => openMap(place.mapQuery)} accessibilityRole="button">
          <Ionicons name="navigate" size={16} color={colors.primary} />
          <Text style={styles.actionText}>{t.map}</Text>
        </Pressable>
        {place.website ? (
          <Pressable style={styles.action} onPress={() => Linking.openURL(place.website!)} accessibilityRole="link">
            <Ionicons name="globe-outline" size={16} color={colors.primary} />
            <Text style={styles.actionText}>{t.website}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, marginBottom: space(3) },
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: space(2), marginBottom: space(2) },
  rules: { backgroundColor: colors.tint, borderRadius: radius, padding: space(4), gap: space(2), marginBottom: space(2) },
  rulesTitle: { fontSize: 16, fontWeight: '800', color: colors.primary },
  rulesRow: { flexDirection: 'row', gap: space(2) },
  fish: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
    marginBottom: space(2),
    gap: 2,
  },
  fishName: { fontSize: 16, fontWeight: '800', color: colors.text },
  listYours: {
    flexDirection: 'row',
    gap: space(3),
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.primary,
    borderRadius: radius,
    padding: space(4),
    marginTop: space(2),
  },
  listYoursText: { color: colors.text, marginBottom: space(1) },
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
