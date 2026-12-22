import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { useVisitorPass } from '../pass/context';
import { colors, space } from '../theme';

/** Lets Google Play's reviewers open the paid guide, since they can't buy the pass. */
export function ReviewAccess() {
  const { lang } = useLang();
  const t = ui(lang);
  const { redeemReviewCode } = useVisitorPass();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [bad, setBad] = useState(false);

  // On success the pass turns active and the guide tab removes this box.
  const submit = async () => setBad(!(await redeemReviewCode(code).catch(() => false)));

  if (!open)
    return (
      <Pressable style={styles.link} onPress={() => setOpen(true)} accessibilityRole="button">
        <Text style={styles.linkText}>{t.reviewLink}</Text>
      </Pressable>
    );

  return (
    <View style={styles.box}>
      <View style={styles.row}>
        <TextInput
          value={code}
          onChangeText={(v) => {
            setCode(v);
            setBad(false);
          }}
          placeholder={t.reviewPlaceholder}
          placeholderTextColor={colors.muted}
          autoCapitalize="characters"
          autoCorrect={false}
          autoFocus
          style={styles.input}
          onSubmitEditing={submit}
        />
        <Pressable style={styles.btn} onPress={submit} accessibilityRole="button">
          <Text style={styles.btnText}>{t.reviewButton}</Text>
        </Pressable>
      </View>
      {bad ? <Text style={styles.err}>{t.reviewBad}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  link: { alignSelf: 'center', paddingHorizontal: space(4), paddingVertical: space(2) },
  linkText: { color: colors.muted, fontSize: 12 },
  box: { marginHorizontal: space(4), marginTop: space(2), gap: space(2) },
  row: { flexDirection: 'row', gap: space(2) },
  input: { flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingHorizontal: space(3), paddingVertical: space(2), color: colors.text },
  btn: { backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: space(4), justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  err: { color: colors.accent, fontSize: 13 },
});
