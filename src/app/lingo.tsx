import { Redirect, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LINGO_GROUPS } from '../data/lingo';
import { lingo, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

export default function Lingo() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  if (!pass.active) return <Redirect href="/visit" />;
  const terms = lingo(lang);

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: t.lingoTitle }} />
      <Text style={styles.sub}>{t.lingoSub}</Text>
      {LINGO_GROUPS.map((g) => (
        <View key={g}>
          <Text style={styles.group} accessibilityRole="header">
            {t.lingoGroups[g]}
          </Text>
          {terms
            .filter((l) => l.group === g)
            .map((l) => (
              <View key={l.id} style={styles.card}>
                <Text style={styles.term}>
                  {l.term}
                  {l.say ? <Text style={styles.say}>{`  ${l.say}`}</Text> : null}
                </Text>
                <Text style={styles.text}>{l.text}</Text>
              </View>
            ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted },
  group: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: space(4), marginBottom: space(2) },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
    marginBottom: space(2),
    gap: space(1),
  },
  term: { fontSize: 17, fontWeight: '800', color: colors.primary },
  say: { fontSize: 14, fontWeight: '400', fontStyle: 'italic', color: colors.muted },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
});
