import { Linking, Pressable, StyleSheet, Text } from 'react-native';
import { PRIVACY_URL } from '../config';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, space } from '../theme';

/** Google Play requires a privacy policy link inside the app, not only in the store listing. */
export function PrivacyLink() {
  const { lang } = useLang();
  return (
    <Pressable style={styles.link} onPress={() => Linking.openURL(PRIVACY_URL)} accessibilityRole="link">
      <Text style={styles.text}>{ui(lang).privacyPolicy}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'center', paddingHorizontal: space(4), paddingVertical: space(3), marginTop: space(2) },
  text: { color: colors.muted, fontSize: 13, textDecorationLine: 'underline' },
});
