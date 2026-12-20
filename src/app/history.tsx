import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { GuidePhoto } from '../components/GuidePhoto';
import { HISTORY_SOURCES } from '../data/history';
import { DE_HISTORY_SOURCES_NOTE } from '../i18n/de';
import { history, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

export default function History() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  if (!pass.active) return <Redirect href="/visit" />;
  const { intro, entries } = history(lang);

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: t.historyTitle }} />
      <Text style={styles.intro}>{intro}</Text>
      {entries.map((h) => (
        <View key={h.id} style={[styles.item, h.story && styles.storyItem]}>
          <GuidePhoto id={h.id} />
          <Text style={styles.when}>{h.when}</Text>
          {h.story ? (
            <View style={styles.badge}>
              <Ionicons name="chatbubbles-outline" size={11} color={colors.primary} />
              <Text style={styles.badgeText}>{t.localStory}</Text>
            </View>
          ) : null}
          <Text style={styles.title}>{h.title}</Text>
          <Text style={styles.text}>{h.text}</Text>
        </View>
      ))}
      <Text style={styles.sourcesTitle}>{t.sources}</Text>
      {lang === 'de' ? <Text style={styles.source}>{DE_HISTORY_SOURCES_NOTE}</Text> : null}
      {HISTORY_SOURCES.map((s) => (
        <Text key={s} style={styles.source}>
          • {s}
        </Text>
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
  storyItem: { borderLeftColor: colors.accent },
  when: { color: colors.muted, fontWeight: '700', fontSize: 12, textTransform: 'uppercase' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: colors.tint,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: { fontSize: 11, fontWeight: '700', color: colors.primary },
  title: { fontSize: 17, fontWeight: '800', color: colors.text },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
  sourcesTitle: { fontSize: 14, fontWeight: '800', color: colors.muted, marginTop: space(3), marginBottom: space(1) },
  source: { fontSize: 12, color: colors.muted, lineHeight: 18 },
});
