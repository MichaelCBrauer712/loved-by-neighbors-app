import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GuidePhoto } from '../../components/GuidePhoto';
import { TourStopCard } from '../../components/TourStopCard';
import { tours } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { colors, space } from '../../theme';

export default function TourScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pass = useVisitorPass();
  const { lang } = useLang();
  const tour = tours(lang).find((x) => x.id === id);
  if (!pass.active || !tour) return <Redirect href="/visit" />;

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: tour.title }} />
      <GuidePhoto id={tour.id} />
      <View style={styles.meta}>
        <Text style={styles.metaText}>
          <Ionicons name={tour.kind === 'walk' ? 'walk' : 'car'} size={14} color={colors.primary} /> {tour.length}
        </Text>
        <Text style={styles.metaText}>
          <Ionicons name="time-outline" size={14} color={colors.primary} /> {tour.bestTime}
        </Text>
      </View>
      <Text style={styles.intro}>{tour.intro}</Text>
      <Pressable
        style={styles.live}
        onPress={() => router.push({ pathname: '/tourmap/[id]', params: { id: tour.id } })}
        accessibilityRole="button"
      >
        <Ionicons name="map" size={20} color="#fff" />
        <View style={{ flex: 1 }}>
          <Text style={styles.liveTitle}>{lang === 'de' ? 'Live-Tourkarte' : 'Live tour map'}</Text>
          <Text style={styles.liveSub}>
            {lang === 'de'
              ? 'Alle Stationen auf der Karte, Ihr Standort und die Geschichte bei Ankunft'
              : 'Every stop on a map, your position, and the story when you arrive'}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#fff" />
      </Pressable>

      {tour.stops.map((s, i) => (
        <TourStopCard key={s.mapQuery} stop={s} number={i + 1} photoId={`${tour.id}-${i + 1}`} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  meta: { gap: space(1), marginBottom: space(3) },
  metaText: { color: colors.primary, fontWeight: '600' },
  intro: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: space(4) },
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: space(4),
    marginBottom: space(4),
  },
  liveTitle: { color: '#fff', fontWeight: '800', fontSize: 16 },
  liveSub: { color: '#fff', opacity: 0.85, fontSize: 13, marginTop: 2 },
});
