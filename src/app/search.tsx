import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router, Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { PlaceCard } from '../components/PlaceCard';
import { boating, fishingLicense, itineraries, lingo, parking, places, sections, tips, tours, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

type Hit =
  | { kind: 'place'; id: string; place: ReturnType<typeof places>[number] }
  | { kind: 'link'; id: string; title: string; sub: string; icon: string; go: () => void };

// Letters only, no accents, so "cafe" finds "Café" and "Ubersee" finds "Übersee".
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export default function Search() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  const [q, setQ] = useState('');

  const hits = useMemo<Hit[]>(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const match = (...fields: (string | undefined)[]) => {
      const text = norm(fields.filter(Boolean).join(' '));
      return words.every((w) => text.includes(w));
    };
    const sectionList = sections(lang);
    const out: Hit[] = [];
    sectionList.forEach((s) => {
      if (match(s.title, s.subtitle))
        out.push({
          kind: 'link',
          id: `s-${s.id}`,
          title: s.title,
          sub: s.subtitle,
          icon: s.icon,
          go: () => router.push({ pathname: '/guide/[section]', params: { section: s.id } }),
        });
    });
    itineraries(lang).forEach((it) => {
      if (match(it.title, it.intro, ...it.steps.map((x) => x.text)))
        out.push({
          kind: 'link',
          id: `i-${it.id}`,
          title: it.title,
          sub: it.length,
          icon: 'calendar-outline',
          go: () => router.push({ pathname: '/itinerary/[id]', params: { id: it.id } }),
        });
    });
    tours(lang).forEach((tour) => {
      if (match(tour.title, tour.intro, ...tour.stops.map((s) => `${s.name} ${s.what}`)))
        out.push({
          kind: 'link',
          id: `t-${tour.id}`,
          title: tour.title,
          sub: tour.length,
          icon: tour.kind === 'walk' ? 'walk-outline' : 'car-outline',
          go: () => router.push({ pathname: '/tour/[id]', params: { id: tour.id } }),
        });
    });
    tips(lang).forEach((tip) => {
      if (match(tip.title, tip.text))
        out.push({ kind: 'link', id: `k-${tip.id}`, title: tip.title, sub: t.tipsTitle, icon: tip.icon, go: () => router.push('/tips') });
    });
    lingo(lang).forEach((l) => {
      if (match(l.term, l.text))
        out.push({ kind: 'link', id: `l-${l.id}`, title: l.term, sub: t.lingoTitle, icon: 'chatbubbles-outline', go: () => router.push('/lingo') });
    });
    if (match(t.parkingTitle, ...parking(lang).map((p) => p.name)))
      out.push({ kind: 'link', id: 'parking', title: t.parkingTitle, sub: t.parkingSub, icon: 'car-outline', go: () => router.push('/parking') });
    const guides = [
      { info: fishingLicense(lang), section: 'fishing', icon: 'fish-outline' },
      { info: boating(lang), section: 'on-water', icon: 'boat-outline' },
    ];
    guides.forEach(({ info, section, icon }) => {
      if (match(info.title, ...info.points))
        out.push({
          kind: 'link',
          id: `g-${section}`,
          title: info.title,
          sub: sectionList.find((s) => s.id === section)?.title ?? '',
          icon,
          go: () => router.push({ pathname: '/guide/[section]', params: { section } }),
        });
    });
    places(lang).forEach((p) => {
      const sec = sectionList.find((s) => s.id === p.section);
      if (match(p.name, p.area, p.blurb, p.tip, sec?.title, p.group)) out.push({ kind: 'place', id: p.id, place: p });
    });
    return out;
  }, [q, lang, t]);

  if (!pass.active) return <Redirect href="/visit" />;
  const sectionTitle = (id: string) => sections(lang).find((s) => s.id === id)?.title;

  return (
    <FlatList
      data={hits}
      keyExtractor={(h) => h.id}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}
      ListHeaderComponent={
        <>
          <Stack.Screen options={{ title: t.searchTitle }} />
          <View style={styles.box}>
            <Ionicons name="search" size={18} color={colors.muted} />
            <TextInput
              value={q}
              onChangeText={setQ}
              placeholder={t.searchPlaceholder}
              placeholderTextColor={colors.muted}
              style={styles.input}
              autoFocus
              autoCorrect={false}
              returnKeyType="search"
              accessibilityLabel={t.searchTitle}
            />
          </View>
          {q.trim() && !hits.length ? <Text style={styles.none}>{t.searchNone}</Text> : null}
        </>
      }
      renderItem={({ item }) =>
        item.kind === 'place' ? (
          <PlaceCard place={item.place} showSection={sectionTitle(item.place.section)} />
        ) : (
          <Pressable style={styles.link} onPress={item.go} accessibilityRole="button">
            <Ionicons name={item.icon as never} size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={styles.linkTitle}>{item.title}</Text>
              <Text style={styles.linkSub}>{item.sub}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </Pressable>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    paddingHorizontal: space(3),
    marginBottom: space(3),
  },
  input: { flex: 1, paddingVertical: space(3), fontSize: 16, color: colors.text },
  none: { color: colors.muted, textAlign: 'center', marginTop: space(4) },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    padding: space(3),
    marginBottom: space(2),
  },
  linkTitle: { fontWeight: '800', color: colors.text, fontSize: 15 },
  linkSub: { color: colors.muted, fontSize: 13 },
});
