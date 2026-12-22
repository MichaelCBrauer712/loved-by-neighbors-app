import { router, Stack } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PlaceCard } from '../components/PlaceCard';
import { TourStopCard } from '../components/TourStopCard';
import { SAMPLE_PLACE_IDS, SAMPLE_STOPS, SAMPLE_TOUR_ID } from '../data/sample';
import { places, tours, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { PASS_DAYS } from '../pass/passStore';
import { colors, radius, space } from '../theme';

// A small free taste of the guide. Only what src/data/sample.ts lists is
// shown here; every other guide screen still requires the pass.
export default function Sample() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  const allPlaces = places(lang);
  const picks = SAMPLE_PLACE_IDS.flatMap((id) => allPlaces.filter((p) => p.id === id));
  const tour = tours(lang).find((x) => x.id === SAMPLE_TOUR_ID);
  const stops = tour?.stops.slice(0, SAMPLE_STOPS) ?? [];

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: t.sampleTitle }} />
      <Text style={styles.intro}>{t.sampleIntro}</Text>

      {tour ? (
        <>
          <Text style={styles.h2}>{tour.title}</Text>
          <Text style={styles.sub}>{t.sampleStops(stops.length, tour.stops.length)}</Text>
          {stops.map((s, i) => (
            <TourStopCard
              key={s.mapQuery}
              stop={s}
              number={i + 1}
              photoId={`${tour.id}-${i + 1}`}
              showNext={i < stops.length - 1}
            />
          ))}
        </>
      ) : null}

      <Text style={[styles.h2, { marginTop: space(6) }]}>{t.samplePicks}</Text>
      {picks.map((p) => (
        <PlaceCard key={p.id} place={p} />
      ))}

      <View style={styles.more}>
        <Text style={styles.moreTitle}>{t.sampleMoreTitle}</Text>
        <Text style={styles.moreText}>{t.sampleMore(allPlaces.length)}</Text>
        {pass.active ? (
          <Pressable style={styles.buy} onPress={() => router.replace('/visit')} accessibilityRole="button">
            <Text style={styles.buyText}>{t.sampleOpenGuide}</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              style={[styles.buy, (pass.buying || !pass.ready) && { opacity: 0.6 }]}
              onPress={pass.buy}
              disabled={pass.buying}
              accessibilityRole="button"
            >
              {pass.buying ? <ActivityIndicator color="#fff" /> : <Text style={styles.buyText}>{t.unlockFor(pass.price)}</Text>}
            </Pressable>
            {pass.error ? <Text style={styles.error}>{pass.error}</Text> : null}
            <Text style={styles.fine}>{t.fine(PASS_DAYS)}</Text>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: space(4) },
  h2: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: space(1) },
  sub: { color: colors.muted, marginBottom: space(3) },
  more: { backgroundColor: colors.tint, borderRadius: radius, padding: space(4), gap: space(2), marginTop: space(3) },
  moreTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  moreText: { fontSize: 15, lineHeight: 22, color: colors.text },
  buy: { backgroundColor: colors.accent, borderRadius: 28, paddingVertical: space(4), alignItems: 'center', marginTop: space(1) },
  buyText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  error: { color: colors.accent, textAlign: 'center' },
  fine: { color: colors.muted, fontSize: 12, textAlign: 'center' },
});
