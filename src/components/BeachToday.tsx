import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { beachScore, describe, fetchBeachWeather, type BeachWeather } from '../data/weather';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Official places to check red tide and beach conditions, plus live webcams.
const LINKS = {
  conditions: 'https://visitbeaches.org/',
  redTide: 'https://myfwc.com/research/redtide/statewide/',
  webcams: 'https://www.paradisecoast.com/Beaches/Beach-Conditions/Web-Cams',
};

/** "Beach today": weather, sunset, water, a beach score and a 5-day forecast. Free for everyone. */
export function BeachToday() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [w, setW] = useState<BeachWeather | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetchBeachWeather()
      .then((x) => live && setW(x))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const time = (iso: string) =>
    new Date(iso).toLocaleTimeString(de ? 'de-DE' : 'en-US', { hour: 'numeric', minute: '2-digit' });
  const day = (date: string, i: number) =>
    i === 0
      ? de
        ? 'Heute'
        : 'Today'
      : new Date(`${date}T12:00:00`).toLocaleDateString(de ? 'de-DE' : 'en-US', { weekday: 'short' });

  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <Ionicons name="umbrella-outline" size={18} color={colors.primary} />
        <Text style={styles.title}>{de ? 'Strand heute' : 'Beach today'}</Text>
        {w ? (
          <Text style={styles.score}>
            {de ? 'Strandwetter' : 'Beach score'} {beachScore(w)}/10
          </Text>
        ) : null}
      </View>

      {!w && !failed ? <ActivityIndicator color={colors.primary} style={{ marginVertical: space(3) }} /> : null}
      {failed ? (
        <Text style={styles.muted}>{de ? 'Wetter gerade nicht verfügbar.' : 'Weather is not available right now.'}</Text>
      ) : null}

      {w ? (
        <>
          <View style={styles.nowRow}>
            <Ionicons name={describe(w.code, de).icon as never} size={36} color={colors.sponsor} />
            <Text style={styles.temp}>{w.temp}°</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.now}>{describe(w.code, de).text}</Text>
              <Text style={styles.muted}>
                {de ? 'Wind' : 'Wind'} {w.wind} mph{w.uv != null ? ` · UV ${Math.round(w.uv)}` : ''}
              </Text>
            </View>
          </View>
          <View style={styles.facts}>
            <Fact icon="partly-sunny-outline" label={de ? 'Sonnenuntergang' : 'Sunset'} value={time(w.sunset)} />
            {w.waterTemp != null ? <Fact icon="thermometer-outline" label={de ? 'Wasser' : 'Water'} value={`${w.waterTemp}°`} /> : null}
            {w.waves != null ? <Fact icon="water-outline" label={de ? 'Wellen' : 'Waves'} value={`${w.waves} ft`} /> : null}
          </View>
          <View style={styles.days}>
            {w.days.map((d, i) => (
              <View key={d.date} style={styles.day}>
                <Text style={styles.dayName}>{day(d.date, i)}</Text>
                <Ionicons name={describe(d.code, de).icon as never} size={20} color={colors.primary} />
                <Text style={styles.dayTemp}>
                  {d.high}° <Text style={styles.muted}>{d.low}°</Text>
                </Text>
                {d.rainChance != null ? <Text style={styles.rain}>{d.rainChance}%</Text> : null}
              </View>
            ))}
          </View>
        </>
      ) : null}

      <View style={styles.links}>
        <LinkBtn icon="flag-outline" text={de ? 'Strandbedingungen & Rote Flut' : 'Beach conditions & red tide'} url={LINKS.conditions} />
        <LinkBtn icon="analytics-outline" text={de ? 'Rote-Flut-Karte (FWC)' : 'Red tide map (FWC)'} url={LINKS.redTide} />
        <LinkBtn icon="videocam-outline" text={de ? 'Live-Strandkameras' : 'Live beach webcams'} url={LINKS.webcams} />
      </View>
    </View>
  );
}

function Fact({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <Ionicons name={icon as never} size={16} color={colors.primary} />
      <Text style={styles.muted}>{label}</Text>
      <Text style={styles.factValue}>{value}</Text>
    </View>
  );
}

function LinkBtn({ icon, text, url }: { icon: string; text: string; url: string }) {
  return (
    <Pressable style={styles.link} onPress={() => Linking.openURL(url)} accessibilityRole="link">
      <Ionicons name={icon as never} size={16} color={colors.primary} />
      <Text style={styles.linkText}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
    marginHorizontal: space(4),
    marginTop: space(3),
    gap: space(2),
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  title: { fontSize: 17, fontWeight: '800', color: colors.text, flex: 1 },
  score: {
    backgroundColor: colors.tint,
    color: colors.primary,
    fontWeight: '800',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    fontSize: 12,
    overflow: 'hidden',
  },
  nowRow: { flexDirection: 'row', alignItems: 'center', gap: space(3) },
  temp: { fontSize: 34, fontWeight: '800', color: colors.text },
  now: { fontSize: 16, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted, fontSize: 13 },
  facts: { flexDirection: 'row', flexWrap: 'wrap', gap: space(4) },
  fact: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  factValue: { fontWeight: '800', color: colors.text },
  days: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderColor: colors.border, paddingTop: space(2) },
  day: { alignItems: 'center', gap: 2, flex: 1 },
  dayName: { fontSize: 12, fontWeight: '700', color: colors.text },
  dayTemp: { fontSize: 13, fontWeight: '700', color: colors.text },
  rain: { fontSize: 11, color: '#3A7CA5' },
  links: { gap: space(1), borderTopWidth: 1, borderColor: colors.border, paddingTop: space(2) },
  link: { flexDirection: 'row', alignItems: 'center', gap: space(2), paddingVertical: 4 },
  linkText: { color: colors.primary, fontWeight: '700' },
});
