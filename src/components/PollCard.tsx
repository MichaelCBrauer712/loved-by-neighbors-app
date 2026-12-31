import { StyleSheet, Text, View } from 'react-native';
import { livePoll, type PollOption } from '../data/liveContent';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Vote shares from the Facebook poll, the same numbers as the website. The live
// numbers come from app_poll; this copy shows until they have downloaded once.
// Unpublishing every row hides the card.
const BUNDLED: PollOption[] = (
  [
    ['clam-pass-boardwalk', 'Clam Pass boardwalk', 'Holzsteg am Clam Pass', 41],
    ['everglades-airboat', 'Everglades airboat ride', 'Airboat Fahrt in den Everglades', 28],
    ['naples-zoo', 'Naples Zoo', 'Naples Zoo', 12],
    ['pier-sunset', 'Sunset at the Naples Pier', 'Sonnenuntergang am Naples Pier', 12],
    ['loop-road', 'Loop Road drive', 'Fahrt über die Loop Road', 5],
    ['third-street-market', 'Third Street South Farmers Market', 'Bauernmarkt Third Street South', 2],
  ] as const
).map(([id, label, labelDe, percent]) => ({ id, label, labelDe, percent, checkedOn: '2026-12-29' }));

export function PollCard() {
  const { lang } = useLang();
  const options = livePoll.use() ?? BUNDLED;
  if (!options.length) return null;
  const de = lang === 'de';
  const checked = options.map((o) => o.checkedOn).sort().pop()!;
  const date = new Date(`${checked}T12:00:00`).toLocaleDateString(de ? 'de-DE' : 'en-US', { month: 'long', day: 'numeric' });
  return (
    <View style={styles.card}>
      <Text style={styles.title} accessibilityRole="header">
        {de ? 'Das sollten Sie nicht verpassen' : 'The one thing not to miss'}
      </Text>
      <Text style={styles.sub}>
        {de ? `Umfrage unter Nachbarn auf Facebook, Stand ${date}` : `Neighbors voted on Facebook, as of ${date}`}
      </Text>
      {options.map((o) => (
        <View key={o.id} style={styles.row} accessible>
          <View style={styles.line}>
            <Text style={styles.label}>{(de && o.labelDe) || o.label}</Text>
            <Text style={styles.percent}>{de ? `${o.percent} %` : `${o.percent}%`}</Text>
          </View>
          <View style={styles.track}>
            <View style={[styles.bar, { width: `${o.percent}%` }]} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: space(4),
    marginBottom: 0,
    padding: space(4),
    borderRadius: radius,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: space(2),
  },
  title: { fontSize: 17, fontWeight: '800', color: colors.text },
  sub: { fontSize: 13, color: colors.muted },
  row: { gap: 4 },
  line: { flexDirection: 'row', justifyContent: 'space-between', gap: space(2) },
  label: { flex: 1, fontSize: 14, color: colors.text },
  percent: { fontSize: 14, fontWeight: '700', color: colors.text },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.tint, overflow: 'hidden' },
  bar: { height: 8, borderRadius: 4, backgroundColor: colors.primary },
});
