import Ionicons from '@expo/vector-icons/Ionicons';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

// Where businesses sign up. Payments stay on the website's existing checkout.
// Confirm against Google Play's payments policy before launch.
const SIGNUP_URL = 'https://lovedbyneighbors.com';

export default function Advertise() {
  const { directory } = useDirectory();
  return (
    <ScrollView contentContainerStyle={{ padding: space(4), paddingBottom: space(8) }}>
      <Text style={styles.h1}>Get in front of your neighbors</Text>
      <Text style={styles.sub}>
        Thousands of locals in our Neighbors groups look here for businesses they can trust.
      </Text>
      {directory.plans.map((p, i) => (
        <View key={p.id} style={[styles.plan, i === directory.plans.length - 1 && styles.planTop]}>
          <View style={styles.planHead}>
            <Text style={styles.planName}>{p.name}</Text>
            <Text style={styles.price}>
              {p.price}
              <Text style={styles.period}> {p.period}</Text>
            </Text>
          </View>
          {p.perks.map((perk) => (
            <View key={perk} style={styles.perk}>
              <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
              <Text style={styles.perkText}>{perk}</Text>
            </View>
          ))}
        </View>
      ))}
      <Pressable style={styles.cta} onPress={() => Linking.openURL(SIGNUP_URL)}>
        <Text style={styles.ctaText}>Get featured</Text>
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
  price: { fontSize: 22, fontWeight: '800', color: colors.primary },
  period: { fontSize: 13, fontWeight: '400', color: colors.muted },
  perk: { flexDirection: 'row', gap: space(2), alignItems: 'center' },
  perkText: { color: colors.text },
  cta: { backgroundColor: colors.accent, borderRadius: 28, paddingVertical: space(4), alignItems: 'center', marginTop: space(2) },
  ctaText: { color: '#fff', fontSize: 17, fontWeight: '800' },
});
