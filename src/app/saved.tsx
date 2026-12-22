import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BusinessCard } from '../components/BusinessCard';
import { PlaceCard } from '../components/PlaceCard';
import { useDirectory } from '../data/DirectoryContext';
import { SAMPLE_PLACE_IDS } from '../data/sample';
import { places, sections, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { useSaved } from '../saved/SavedContext';
import { colors, space } from '../theme';

// Everything the person hearted: guide places (without a pass, only sample ones) and local businesses.
export default function Saved() {
  const { saved } = useSaved();
  const { lang } = useLang();
  const t = ui(lang);
  const pass = useVisitorPass();
  const { directory } = useDirectory();
  const allPlaces = places(lang);
  const sectionList = sections(lang);

  const openPlaces = pass.active ? allPlaces : allPlaces.filter((p) => SAMPLE_PLACE_IDS.includes(p.id));
  const savedPlaces = saved.flatMap((k) => openPlaces.filter((p) => `place:${p.id}` === k));
  const savedBiz = saved.flatMap((k) =>
    k.startsWith('biz:') ? directory.businesses.filter((b) => `biz:${b.id}` === k) : [],
  );

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: t.savedTitle }} />
      {!savedPlaces.length && !savedBiz.length ? <Text style={styles.empty}>{t.savedEmpty}</Text> : null}
      {savedPlaces.length ? (
        <View>
          <Text style={styles.h2}>{t.guideHeading}</Text>
          {savedPlaces.map((p) => (
            <PlaceCard key={p.id} place={p} showSection={sectionList.find((s) => s.id === p.section)?.title} />
          ))}
        </View>
      ) : null}
      {savedBiz.length ? (
        <View>
          <Text style={styles.h2}>{lang === 'de' ? 'Firmen' : 'Local businesses'}</Text>
          {savedBiz.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: space(2), marginBottom: space(2) },
  empty: { color: colors.muted, fontSize: 15, textAlign: 'center', marginTop: space(8), lineHeight: 22 },
});
