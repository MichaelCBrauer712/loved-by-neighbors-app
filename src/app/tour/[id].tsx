import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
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
});
