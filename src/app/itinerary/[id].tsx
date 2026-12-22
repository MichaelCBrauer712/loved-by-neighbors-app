import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GuidePhoto } from '../../components/GuidePhoto';
import { openPlaceMap } from '../../components/PlaceCard';
import { SaveButton } from '../../components/SaveButton';
import { itineraries, places, ui } from '../../i18n/guide';
import { useLang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { colors, radius, space } from '../../theme';

export default function ItineraryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  const it = itineraries(lang).find((x) => x.id === id);
  if (!pass.active || !it) return <Redirect href="/visit" />;
  const allPlaces = places(lang);

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: it.title }} />
      <Text style={styles.length}>{it.length}</Text>
      <Text style={styles.intro}>{it.intro}</Text>
      {it.steps.map((step, i) => {
        const place = step.placeId ? allPlaces.find((p) => p.id === step.placeId) : undefined;
        return (
          <View key={i} style={styles.step}>
            <View style={styles.rail}>
              <View style={styles.dot} />
              {i < it.steps.length - 1 ? <View style={styles.line} /> : null}
            </View>
            <View style={styles.body}>
              <Text style={styles.time}>{step.time}</Text>
              <Text style={styles.text}>{step.text}</Text>
              {place ? (
                <View style={styles.place}>
                  <GuidePhoto id={place.id} />
                  <View style={styles.placeHead}>
                    <Text style={styles.placeName}>{place.name}</Text>
                    <SaveButton saveKey={`place:${place.id}`} label={`${t.save} ${place.name}`} />
                  </View>
                  <Text style={styles.area}>{place.area}</Text>
                  <Pressable style={styles.action} onPress={() => openPlaceMap(place)} accessibilityRole="button">
                    <Ionicons name="navigate" size={16} color={colors.primary} />
                    <Text style={styles.actionText}>{t.map}</Text>
                  </Pressable>
                </View>
              ) : null}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  length: { color: colors.primary, fontWeight: '800', marginBottom: space(1) },
  intro: { color: colors.text, fontSize: 15, lineHeight: 21, marginBottom: space(4) },
  step: { flexDirection: 'row', gap: space(3) },
  rail: { alignItems: 'center', width: 14 },
  dot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.sponsor, marginTop: 4 },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 2 },
  body: { flex: 1, paddingBottom: space(4) },
  time: { fontWeight: '800', color: colors.primary, marginBottom: 2 },
  text: { color: colors.text, fontSize: 15, lineHeight: 21 },
  place: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    padding: space(3),
    marginTop: space(2),
    gap: 2,
  },
  placeHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space(2) },
  placeName: { fontWeight: '800', color: colors.text, fontSize: 15, flex: 1 },
  area: { color: colors.muted, fontSize: 13 },
  action: { flexDirection: 'row', alignItems: 'center', gap: space(1), marginTop: space(1) },
  actionText: { color: colors.primary, fontWeight: '700' },
});
