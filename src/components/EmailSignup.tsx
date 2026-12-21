import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { looksLikeEmail, subscribe } from '../data/extras';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Visitor email list. Saves to the website's subscribers table with a source tag.
export function EmailSignup({ source }: { source: string }) {
  const { lang } = useLang();
  const t = ui(lang);
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'bad' | 'fail'>('idle');

  const send = async () => {
    if (!looksLikeEmail(email)) return setState('bad');
    setState('sending');
    setState((await subscribe(email, `${source}-${lang}`)) ? 'done' : 'fail');
  };

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{t.signupTitle}</Text>
      {state === 'done' ? (
        <Text style={styles.done}>{t.signupDone}</Text>
      ) : (
        <>
          <Text style={styles.sub}>{t.signupSub}</Text>
          <View style={styles.row}>
            <TextInput
              value={email}
              onChangeText={(v) => {
                setEmail(v);
                if (state !== 'sending') setState('idle');
              }}
              placeholder={t.signupPlaceholder}
              placeholderTextColor={colors.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              style={styles.input}
              onSubmitEditing={send}
            />
            <Pressable style={styles.btn} onPress={send} disabled={state === 'sending'} accessibilityRole="button">
              {state === 'sending' ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>{t.signupButton}</Text>}
            </Pressable>
          </View>
          {state === 'bad' ? <Text style={styles.err}>{t.signupBad}</Text> : null}
          {state === 'fail' ? <Text style={styles.err}>{t.signupFail}</Text> : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { margin: space(4), padding: space(4), backgroundColor: colors.tint, borderRadius: radius, gap: space(2) },
  title: { fontSize: 16, fontWeight: '800', color: colors.primary },
  sub: { color: colors.muted, fontSize: 13 },
  row: { flexDirection: 'row', gap: space(2) },
  input: { flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingHorizontal: space(3), paddingVertical: space(2), color: colors.text },
  btn: { backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: space(4), justifyContent: 'center', minWidth: 84, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  done: { color: colors.primary, fontWeight: '600' },
  err: { color: colors.accent, fontSize: 13 },
});
