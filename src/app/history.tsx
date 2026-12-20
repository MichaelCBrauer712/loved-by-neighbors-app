import { Redirect } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { HISTORY, HISTORY_INTRO } from '../data/history';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

export default function History() {
  const pass = useVisitorPass();
  if (!pass.active) return <Redirect href="/visit" />;
  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Text style={styles.intro}>{HISTORY_INTRO}</Text>
      {HISTORY.map((h) => (
        <View key={h.title} style={styles.item}>
          <Text style={styles.when}>{h.when}</Text>
          <Text style={styles.title}>{h.title}</Text>
          <Text style={styles.text}>{h.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, lineHeight: 22, color: colors.text, marginBottom: space(4) },
  item: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderLeftWidth: 4,
    borderLeftColor: colors.sponsor,
    padding: space(4),
    marginBottom: space(3),
    gap: space(1),
  },
  when: { color: colors.muted, fontWeight: '700', fontSize: 12, textTransform: 'uppercase' },
  title: { fontSize: 17, fontWeight: '800', color: colors.text },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
});
