import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { BusinessCard } from '../../components/BusinessCard';
import { GuidePhoto } from '../../components/GuidePhoto';
import { PlaceCard } from '../../components/PlaceCard';
import { LIST_YOUR_BUSINESS_URL } from '../../config';
import { sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { GUIDE_GROUPS, SECTION_ADVERTISERS } from '../../data/visitorGuide';
import { isInSection, votesFor } from '../../data/votes';
import { DE_GROUPS } from '../../i18n/de';
import { boating, fish, fishingLicense, fishingRules, places, sections, ui } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { colors, radius, space } from '../../theme';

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
  const inSection = places(lang).filter((p) => isInSection(p, meta.id));
  // Loved by Locals is one list instead, with the most neighbor votes on top.
  const isLocals = meta.id === 'locals';
  const list = isLocals
    ? [...inSection].sort((a, b) => votesFor(b.id) - votesFor(a.id))
    : [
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
          {!isLocals && item.group && item.group !== list[index - 1]?.group ? (
            <Text style={styles.h2}>{groupLabel(item.group)}</Text>
          ) : null}
          {item.group === 'Boat rentals' && list[index - 1]?.group !== item.group ? (
            <InfoBox info={boating(lang)} linkLabel={t.boatingLink} lang={lang} />
          ) : null}
          <PlaceCard place={item} />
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

function InfoBox({
  info,
  linkLabel,
  lang,
}: {
  info: { title: string; points: string[]; link: string; checked?: string };
  linkLabel: string;
  lang: 'en' | 'de';
}) {
  return (
    <View style={styles.rules}>
      <Text style={styles.rulesTitle}>{info.title}</Text>
      {info.points.map((p) => (
        <View key={p} style={styles.rulesRow}>
          <Ionicons name="information-circle-outline" size={16} color={colors.primary} />
          <Text style={styles.tipText}>{p}</Text>
        </View>
      ))}
      {info.checked ? (
        <Text style={styles.checked}>
          {(lang === 'de' ? 'Geprüft am ' : 'Checked ') +
            new Date(`${info.checked}T12:00:00`).toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
        </Text>
      ) : null}
      <Pressable onPress={() => Linking.openURL(info.link)} accessibilityRole="link">
        <Text style={styles.actionText}>{linkLabel}</Text>
      </Pressable>
    </View>
  );
}

function FishingIntro({ lang }: { lang: 'en' | 'de' }) {
  const t = ui(lang);
  return (
    <View style={{ marginBottom: space(2) }}>
      <InfoBox info={fishingLicense(lang)} linkLabel={t.licenseLink} lang={lang} />
      <InfoBox info={fishingRules(lang)} linkLabel={t.rulesLink} lang={lang} />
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

const styles = StyleSheet.create({
  checked: { fontSize: 12, color: colors.muted, marginTop: 2 },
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
  area: { color: colors.muted, fontSize: 13 },
  tipText: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },
  actionText: { color: colors.primary, fontWeight: '700' },
});
