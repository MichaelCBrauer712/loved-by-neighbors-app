import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from 'expo-router';
import { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type ScrollViewInstance } from 'react-native';
import { openMap } from '../components/PlaceCard';
import { liveParking } from '../data/liveContent';
import { PARKING_GROUPS } from '../data/parking';
import { parking, parkingChecked, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useParkedCar } from '../saved/parkedCar';
import { colors, radius, space } from '../theme';

// Beach lots and downtown garages, with a "where's my car" note. Free for everyone.
export default function Parking() {
  const { lang } = useLang();
  const t = ui(lang);
  const locale = lang === 'de' ? 'de-DE' : 'en-US';
  const scroll = useRef<ScrollViewInstance>(null);
  const { car, park, setNote, clear } = useParkedCar();
  liveParking.use();
  const spots = parking(lang);
  const carSpot = car && spots.find((s) => s.id === car.spotId);
  const carQuery = carSpot ? carSpot.mapQuery : car?.note.trim() ? `${car.note.trim()}, Naples, FL` : null;

  const parkAt = (spotId?: string) => {
    park(spotId);
    scroll.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <ScrollView
      ref={scroll}
      contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen options={{ title: t.parkingTitle }} />

      {car ? (
        <View style={[styles.card, styles.car]}>
          <View style={styles.head}>
            <Ionicons name="car" size={20} color={colors.primary} />
            <Text style={styles.name}>{carSpot ? carSpot.name : t.parkingYourCar}</Text>
          </View>
          <Text style={styles.muted}>
            {t.parkingSince(
              new Date(car.at).toLocaleString(locale, { weekday: 'short', hour: 'numeric', minute: '2-digit' }),
            )}
          </Text>
          <TextInput
            style={styles.input}
            value={car.note}
            onChangeText={setNote}
            placeholder={carSpot ? t.parkingNoteLot : t.parkingNoteStreet}
            placeholderTextColor={colors.muted}
            accessibilityLabel={carSpot ? t.parkingNoteLot : t.parkingNoteStreet}
            maxLength={80}
          />
          <View style={styles.actions}>
            {carQuery ? (
              <Pressable style={styles.action} onPress={() => openMap(carQuery)} accessibilityRole="button">
                <Ionicons name="navigate" size={16} color={colors.primary} />
                <Text style={styles.actionText}>{t.parkingFindCar}</Text>
              </Pressable>
            ) : null}
            <Pressable style={styles.action} onPress={clear} accessibilityRole="button">
              <Ionicons name="close" size={16} color={colors.primary} />
              <Text style={styles.actionText}>{t.parkingClear}</Text>
            </Pressable>
          </View>
          <Text style={styles.muted}>{t.parkingPrivate}</Text>
        </View>
      ) : (
        <Pressable style={styles.save} onPress={() => parkAt()} accessibilityRole="button">
          <Ionicons name="car-outline" size={20} color="#fff" />
          <Text style={styles.saveText}>{t.parkingSaveStreet}</Text>
        </Pressable>
      )}

      <View style={[styles.card, styles.warn]}>
        <View style={styles.head}>
          <Ionicons name="alert-circle" size={20} color={colors.accent} />
          <Text style={styles.name}>{t.parkingPermitTitle}</Text>
        </View>
        <Text style={styles.text}>{t.parkingPermitText}</Text>
      </View>

      {PARKING_GROUPS.map((g) => (
        <View key={g}>
          <Text style={styles.group} accessibilityRole="header">
            {t.parkingGroups[g].title}
          </Text>
          <Text style={styles.groupSub}>{t.parkingGroups[g].sub}</Text>
          {spots
            .filter((s) => s.group === g)
            .map((s) => (
              <View key={s.id} style={styles.card}>
                <View style={styles.head}>
                  <Text style={styles.name}>{s.name}</Text>
                  <Text style={[styles.price, s.free && styles.priceFree]}>{s.price}</Text>
                </View>
                <Text style={styles.text}>{s.text}</Text>
                {s.restrooms ? (
                  <View style={styles.wc}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                    <Text style={styles.muted}>{t.parkingRestrooms}</Text>
                  </View>
                ) : null}
                <View style={styles.actions}>
                  <Pressable
                    style={styles.action}
                    onPress={() => openMap(s.mapQuery)}
                    accessibilityRole="button"
                    accessibilityLabel={`${t.parkingDirections}: ${s.name}`}
                  >
                    <Ionicons name="navigate" size={16} color={colors.primary} />
                    <Text style={styles.actionText}>{t.parkingDirections}</Text>
                  </Pressable>
                  <Pressable
                    style={styles.action}
                    onPress={() => parkAt(s.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`${t.parkingHere}: ${s.name}`}
                  >
                    <Ionicons name="car-outline" size={16} color={colors.primary} />
                    <Text style={styles.actionText}>{t.parkingHere}</Text>
                  </Pressable>
                </View>
              </View>
            ))}
        </View>
      ))}

      <Text style={styles.foot}>
        {t.parkingChecked(
          new Date(`${parkingChecked()}T12:00:00`).toLocaleDateString(locale, { month: 'long', day: 'numeric', year: 'numeric' }),
        )}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
    marginBottom: space(3),
    gap: space(2),
  },
  car: { borderColor: colors.primary, borderWidth: 2 },
  warn: { borderColor: colors.accent },
  head: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  name: { fontSize: 16, fontWeight: '800', color: colors.text, flex: 1 },
  price: { fontSize: 14, fontWeight: '800', color: colors.text },
  priceFree: { color: colors.primary },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
  muted: { fontSize: 13, color: colors.muted },
  wc: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2) },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(3),
    paddingVertical: space(2),
    borderRadius: 999,
    backgroundColor: colors.tint,
  },
  actionText: { color: colors.primary, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    paddingHorizontal: space(3),
    paddingVertical: space(2),
    fontSize: 15,
    color: colors.text,
  },
  save: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: space(2),
    backgroundColor: colors.primary,
    borderRadius: radius,
    padding: space(3),
    marginBottom: space(3),
  },
  saveText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  group: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: space(3) },
  groupSub: { fontSize: 14, color: colors.muted, marginTop: space(1), marginBottom: space(3) },
  foot: { fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: space(2) },
});
