import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { GuidePhoto } from '../components/GuidePhoto';
import { tips, ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, radius, space } from '../theme';

export default function Tips() {
  const pass = useVisitorPass();
  const { lang } = useLang();
  const t = ui(lang);
  if (!pass.active) return <Redirect href="/visit" />;

  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: t.tipsTitle }} />
      {tips(lang).map((tip) => (
        <View key={tip.id} style={styles.card}>
          <GuidePhoto id={`tip-${tip.id}`} />
          <View style={styles.head}>
            <Ionicons name={tip.icon as never} size={20} color={colors.primary} />
            <Text style={styles.title}>{tip.title}</Text>
          </View>
          <Text style={styles.text}>{tip.text}</Text>
        </View>
      ))}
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
  head: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  title: { fontSize: 17, fontWeight: '800', color: colors.text, flex: 1 },
  text: { fontSize: 15, lineHeight: 22, color: colors.text },
});
