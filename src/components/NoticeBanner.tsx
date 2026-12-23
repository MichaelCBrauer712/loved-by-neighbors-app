import Ionicons from '@expo/vector-icons/Ionicons';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { currentNotice, liveNotices } from '../data/liveContent';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// A short notice Michael posts from the editing page (a beach closure, a storm,
// red tide). Shows nothing when there is none or it has ended.
export function NoticeBanner({ audience }: { audience: 'visitors' | 'locals' }) {
  const { lang } = useLang();
  const notice = currentNotice(liveNotices.use(), audience);
  if (!notice) return null;
  const de = lang === 'de';
  const title = (de && notice.de.title) || notice.title;
  const body = (de && notice.de.text) || notice.text;
  const warn = notice.level === 'warning';
  const content = (
    <View style={[styles.box, warn && styles.warn]} accessibilityRole={warn ? 'alert' : undefined}>
      <Ionicons
        name={warn ? 'warning' : 'information-circle'}
        size={20}
        color={warn ? colors.accent : colors.primary}
        style={{ marginTop: 1 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{body}</Text>
        {notice.link ? <Text style={styles.more}>{de ? 'Mehr erfahren' : 'Learn more'}</Text> : null}
      </View>
    </View>
  );
  return notice.link ? (
    <Pressable onPress={() => Linking.openURL(notice.link!)} accessibilityRole="link">
      {content}
    </Pressable>
  ) : (
    content
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    gap: space(2),
    margin: space(4),
    marginBottom: 0,
    padding: space(3),
    borderRadius: radius,
    backgroundColor: colors.tint,
    borderWidth: 1,
    borderColor: colors.border,
  },
  warn: { backgroundColor: '#FDECEA', borderColor: '#F5C6C0' },
  title: { fontSize: 15, fontWeight: '800', color: colors.text },
  text: { fontSize: 14, lineHeight: 20, color: colors.text, marginTop: 2 },
  more: { fontSize: 14, color: colors.primary, textDecorationLine: 'underline', marginTop: 4 },
});
