import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLang } from '../i18n/LanguageContext';
import { useMode } from '../mode/ModeContext';
import { colors, radius, space } from '../theme';

/** A small link at the bottom of Home and Visiting to switch between visitor and local mode. */
export function ModeSwitch() {
  const { mode, setMode } = useMode();
  const { lang } = useLang();
  const toVisitor = mode !== 'visitor';
  const de = lang === 'de' && !toVisitor;
  const label = toVisitor
    ? 'Visiting Naples? Switch to the visitor app'
    : de
      ? 'Sie wohnen hier? Zur App für Einheimische wechseln'
      : 'Live here? Switch to the local app';
  return (
    <View style={styles.wrap}>
      <Pressable
        style={styles.btn}
        onPress={() => {
          setMode(toVisitor ? 'visitor' : 'local');
          router.replace(toVisitor ? '/visit' : '/');
        }}
        accessibilityRole="button"
      >
        <Ionicons name={toVisitor ? 'sunny-outline' : 'home-outline'} size={18} color={colors.primary} />
        <Text style={styles.text}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: space(4), paddingTop: space(4) },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius,
    padding: space(3),
    backgroundColor: colors.card,
  },
  text: { color: colors.primary, fontWeight: '700', flex: 1 },
});
