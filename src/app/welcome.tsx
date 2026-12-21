import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLang, type Lang } from '../i18n/LanguageContext';
import { useMode, type Mode } from '../mode/ModeContext';
import { colors, radius, space } from '../theme';

// First-launch question: visiting or local? The answer decides which tabs
// come first. It can be changed later from the bottom of Home or Visiting.
export default function Welcome() {
  const { setMode } = useMode();
  const { lang, setLang } = useLang();
  const de = lang === 'de';

  const choose = (m: Mode) => {
    setMode(m);
    router.replace(m === 'visitor' ? '/visit' : '/');
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ headerShown: false }} />
      <Image source={require('../../assets/icon.png')} style={styles.logo} accessibilityIgnoresInvertColors />
      <Text style={styles.title}>{de ? 'Willkommen in Naples' : 'Welcome to Naples'}</Text>
      <Text style={styles.sub}>{de ? 'Sind Sie zu Besuch oder wohnen Sie hier?' : 'Are you visiting, or do you live here?'}</Text>

      <Pressable
        style={({ pressed }) => [styles.choice, pressed && { opacity: 0.85 }]}
        onPress={() => choose('visitor')}
        accessibilityRole="button"
      >
        <View style={[styles.icon, { backgroundColor: colors.sponsor }]}>
          <Ionicons name="sunny" size={28} color={colors.text} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.choiceTitle}>{de ? 'Ich bin zu Besuch' : 'Just visiting'}</Text>
          <Text style={styles.choiceSub}>
            {de
              ? 'Strände, Sonnenuntergänge, Restaurants, Touren und Insider-Tipps von Einheimischen'
              : 'Beaches, sunsets, restaurants, tours and insider tips from locals'}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.choice, pressed && { opacity: 0.85 }]}
        onPress={() => choose('local')}
        accessibilityRole="button"
      >
        <View style={[styles.icon, { backgroundColor: colors.tint }]}>
          <Ionicons name="home" size={26} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.choiceTitle}>{de ? 'Ich wohne hier' : 'I live here'}</Text>
          <Text style={styles.choiceSub}>
            {de
              ? 'Firmen, denen Ihre Nachbarn vertrauen, und Ihre Neighbors-Gruppe'
              : 'Businesses your neighbors trust, and your Neighbors group'}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.muted} />
      </Pressable>

      <View style={styles.langRow} accessibilityRole="radiogroup">
        {(['en', 'de'] as Lang[]).map((l) => (
          <Pressable
            key={l}
            onPress={() => setLang(l)}
            style={[styles.langPill, lang === l && styles.langPillOn]}
            accessibilityRole="radio"
            accessibilityState={{ checked: lang === l }}
          >
            <Text style={[styles.langText, lang === l && styles.langTextOn]}>{l === 'en' ? 'English' : 'Deutsch'}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.note}>
        {de
          ? 'Sie können das später jederzeit unten im Reiseführer oder auf der Startseite ändern.'
          : 'You can change this any time at the bottom of the Guide or Home screen.'}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, justifyContent: 'center', padding: space(6), gap: space(3), backgroundColor: colors.bg },
  logo: { width: 96, height: 96, borderRadius: 20, alignSelf: 'center', marginBottom: space(2) },
  title: { fontSize: 28, fontWeight: '800', color: colors.primary, textAlign: 'center' },
  sub: { fontSize: 17, color: colors.text, textAlign: 'center', marginBottom: space(3) },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
  },
  icon: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  choiceTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  choiceSub: { color: colors.muted, marginTop: 2, lineHeight: 19 },
  langRow: { flexDirection: 'row', gap: space(2), justifyContent: 'center', marginTop: space(3) },
  langPill: { borderWidth: 1, borderColor: colors.primary, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6 },
  langPillOn: { backgroundColor: colors.primary },
  langText: { color: colors.primary, fontWeight: '700' },
  langTextOn: { color: '#fff' },
  note: { color: colors.muted, textAlign: 'center', fontSize: 13 },
});
