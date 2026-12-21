import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GuidePhoto } from '../../components/GuidePhoto';
import { tours, ui } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { colors, radius, space } from '../../theme';

const openMap = (q: string) =>
  Linking.openURL(
    Platform.OS === 'android'
      ? `geo:0,0?q=${encodeURIComponent(q)}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  );

export default function TourScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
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
        <View key={s.mapQuery}>
          <View style={styles.stop}>
            <View style={styles.num}>
              <Text style={styles.numText}>{i + 1}</Text>
            </View>
            <View style={{ flex: 1, gap: space(1) }}>
              <GuidePhoto id={`${tour.id}-${i + 1}`} />
              <Text style={styles.name}>{s.name}</Text>
              <Text style={styles.what}>{s.what}</Text>
              {s.tip ? (
                <View style={styles.tip}>
                  <Ionicons name="bulb-outline" size={16} color={colors.primary} />
                  <Text style={styles.tipText}>{s.tip}</Text>
                </View>
              ) : null}
              <Pressable style={styles.map} onPress={() => openMap(s.mapQuery)} accessibilityRole="button">
                <Ionicons name="navigate" size={16} color={colors.primary} />
                <Text style={styles.mapText}>{t.directions}</Text>
              </Pressable>
            </View>
          </View>
          {s.next ? (
            <Text style={styles.next}>
              <Ionicons name="arrow-down" size={12} color={colors.muted} /> {s.next}
            </Text>
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  meta: { gap: space(1), marginBottom: space(3) },
  metaText: { color: colors.primary, fontWeight: '600' },
  intro: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: space(4) },
  stop: {
    flexDirection: 'row',
    gap: space(3),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
  },
  num: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numText: { color: '#fff', fontWeight: '800' },
  name: { fontSize: 17, fontWeight: '800', color: colors.text },
  what: { fontSize: 15, lineHeight: 21, color: colors.text },
  tip: { flexDirection: 'row', gap: space(2), backgroundColor: colors.bg, borderRadius: 8, padding: space(3) },
  tipText: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },
  map: { flexDirection: 'row', alignItems: 'center', gap: space(1), marginTop: space(1) },
  mapText: { color: colors.primary, fontWeight: '700' },
  next: { color: colors.muted, fontSize: 13, textAlign: 'center', paddingVertical: space(2) },
});
