import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FAMOUS_SOURCES, type FamousNeighbor } from '../data/famous';
import { liveGuide } from '../data/liveGuide';
import { famous } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

// Famous Neighbors: part of the paid guide. Town only, never where they live.
export default function Famous() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const de = lang === 'de';
  liveGuide.use();
  if (!pass.active) return <Redirect href="/visit" />;

  const all = famous();
  const now = all.filter((f) => !f.past);
  const past = all.filter((f) => f.past);
  const used = new Set(all.flatMap((f) => f.sources));
  const sources = [
    ...(Object.keys(FAMOUS_SOURCES) as (keyof typeof FAMOUS_SOURCES)[])
      .filter((k) => used.has(k))
      .map((k) => FAMOUS_SOURCES[k]),
    ...all.flatMap((f) => (f.source ? [f.source] : [])),
  ].filter((s, i, a) => a.findIndex((x) => x.name === s.name) === i);

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: de ? 'Berühmte Nachbarn' : 'Famous Neighbors' }} />
      <Text style={styles.intro}>
        {de
          ? 'Bekannte Menschen, die Naples oder Marco Island ihr Zuhause nennen, ganz oder einen Teil des Jahres, laut Tourismusbüro und Lokalpresse. Bitte respektieren Sie ihre Privatsphäre.'
          : 'Well-known people who call Naples or Marco Island home, full- or part-time, as reported by the tourism office and local press. Please respect their privacy.'}
      </Text>
      {now.map((f) => (
        <Person key={f.id ?? f.name} f={f} de={de} />
      ))}
      <Text style={styles.h2}>{de ? 'Frühere Nachbarn' : 'Past neighbors'}</Text>
      {past.map((f) => (
        <Person key={f.id ?? f.name} f={f} de={de} />
      ))}
      <Text style={styles.h2}>{de ? 'Quellen' : 'Sources'}</Text>
      {sources.map((s) =>
        s.url ? (
          <Pressable key={s.name} onPress={() => Linking.openURL(s.url!)} accessibilityRole="link">
            <Text style={styles.link}>{s.name}</Text>
          </Pressable>
        ) : (
          <Text key={s.name} style={styles.town}>
            {s.name}
          </Text>
        ),
      )}
    </ScrollView>
  );
}

function Person({ f, de }: { f: FamousNeighbor; de: boolean }) {
  const when = f.partTime ? (de ? ' · Teil des Jahres' : ' · part-time') : '';
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Ionicons name="star-outline" size={18} color={colors.primary} />
        <Text style={styles.name}>{f.name}</Text>
      </View>
      <Text style={styles.who}>{de ? f.whoDe : f.who}</Text>
      <Text style={styles.bio}>{de ? f.bioDe : f.bio}</Text>
      <Text style={styles.town}>
        {f.town}
        {when}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: space(3) },
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: space(3), marginBottom: space(2) },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
    marginBottom: space(2),
    gap: 2,
  },
  head: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  name: { fontSize: 16, fontWeight: '800', color: colors.text, flex: 1 },
  who: { fontSize: 14, color: colors.text },
  bio: { fontSize: 14, lineHeight: 20, color: colors.muted, marginTop: 4 },
  town: { fontSize: 13, color: colors.muted },
  link: { fontSize: 14, color: colors.primary, textDecorationLine: 'underline', marginBottom: space(2) },
});
