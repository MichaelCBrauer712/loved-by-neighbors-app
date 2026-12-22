import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { narrationFor } from '../data/narration';
import type { TourStop } from '../data/tours';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';
import { GuidePhoto } from './GuidePhoto';
import { openMap } from './PlaceCard';
import { StopNarration } from './StopNarration';

/** One numbered stop of a self-guided tour. */
export function TourStopCard({ stop, number, photoId, showNext = true }: { stop: TourStop; number: number; photoId: string; showNext?: boolean }) {
  const { lang } = useLang();
  const t = ui(lang);
  const narration = narrationFor(photoId, lang);
  const next = showNext ? stop.next : undefined;
  return (
    <View>
      <View style={styles.stop}>
        <View style={styles.num}>
          <Text style={styles.numText}>{number}</Text>
        </View>
        <View style={{ flex: 1, gap: space(1) }}>
          <GuidePhoto id={photoId} />
          <Text style={styles.name}>{stop.name}</Text>
          <Text style={styles.what}>{stop.what}</Text>
          {narration ? <StopNarration key={`${photoId}-${lang}`} narration={narration} stopName={stop.name} /> : null}
          {stop.tip ? (
            <View style={styles.tip}>
              <Ionicons name="bulb-outline" size={16} color={colors.primary} />
              <Text style={styles.tipText}>{stop.tip}</Text>
            </View>
          ) : null}
          <Pressable style={styles.map} onPress={() => openMap(stop.mapQuery)} accessibilityRole="button">
            <Ionicons name="navigate" size={16} color={colors.primary} />
            <Text style={styles.mapText}>{t.directions}</Text>
          </Pressable>
        </View>
      </View>
      {next ? (
        <Text style={styles.next}>
          <Ionicons name="arrow-down" size={12} color={colors.muted} /> {next}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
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
