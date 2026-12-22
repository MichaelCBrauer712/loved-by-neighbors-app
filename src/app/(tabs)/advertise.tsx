import Ionicons from '@expo/vector-icons/Ionicons';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LIST_YOUR_BUSINESS_URL } from '../../config';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

// What businesses can get. No prices or checkout links here: Google Play's
// payments policy (section 4) doesn't let an app lead people to another way to
// pay. The button goes to the free listing form; plans are sold on the website.

export default function Advertise() {
  const { directory } = useDirectory();
  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Text style={styles.h1}>Get in front of your neighbors</Text>
      <Text style={styles.sub}>
        Locals in our 22 Neighbors groups look here for businesses they can trust.
      </Text>
      {directory.plans.map((p, i) => (
        <View key={p.id} style={[styles.plan, i === directory.plans.length - 1 && styles.planTop]}>
          <View style={styles.planHead}>
            <Text style={styles.planName}>{p.name}</Text>
          </View>
          {p.perks.map((perk) => (
            <View key={perk} style={styles.perk}>
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
              <Text style={styles.perkText}>{perk}</Text>
            </View>
          ))}
        </View>
      ))}
      <Pressable style={styles.cta} onPress={() => Linking.openURL(LIST_YOUR_BUSINESS_URL)} accessibilityRole="button">
        <Text style={styles.ctaText}>Add your business free</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { color: colors.muted, marginTop: space(1), marginBottom: space(4) },
  plan: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(4),
    marginBottom: space(3),
    gap: space(2),
  },
  planTop: { borderColor: colors.sponsor, borderWidth: 2 },
  planHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  planName: { fontSize: 16, fontWeight: '700', color: colors.text },
  perk: { flexDirection: 'row', gap: space(2), alignItems: 'center' },
  perkText: { color: colors.text },
  cta: { backgroundColor: colors.accent, borderRadius: 28, paddingVertical: space(4), alignItems: 'center', marginTop: space(2) },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
