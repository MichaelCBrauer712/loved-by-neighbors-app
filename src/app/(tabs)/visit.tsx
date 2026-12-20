import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TOURS } from '../../data/tours';
import { GUIDE_PLACES, GUIDE_SECTIONS } from '../../data/visitorGuide';
import { useVisitorPass } from '../../pass/context';
import { PASS_DAYS } from '../../pass/passStore';
import { colors, radius, space } from '../../theme';

// Visiting Naples: a paid tourist guide. Fully locked until the visitor buys
// the 30-day Naples Visitor Pass.
export default function Visit() {
  const pass = useVisitorPass();
  const count = (id: string) => GUIDE_PLACES.filter((p) => p.section === id).length;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: space(8) }}>
      <View style={styles.hero}>
        <Ionicons name="sunny" size={32} color={colors.sponsor} />
        <Text style={styles.title}>The Naples Visitor Guide</Text>
        <Text style={styles.sub}>
          Beaches, sunsets, fine dining and the places locals actually go, from the people who run Naples&apos; 22
          Neighbors groups.
        </Text>
      </View>

      {pass.active ? (
        <Text style={styles.status}>
          {pass.preview
            ? 'Preview build: guide unlocked for testing.'
            : `Your pass is active until ${new Date(pass.expiresAt!).toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
              })}.`}
        </Text>
      ) : null}

      <Text style={styles.h2}>Tours &amp; history</Text>
      <View style={[styles.list, { paddingTop: 0, paddingBottom: space(2) }]}>
        <Pressable
          disabled={!pass.active}
          onPress={() => router.push('/history')}
          style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !pass.active }}
        >
          <View style={styles.icon}>
            <Ionicons name="book-outline" size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>A Short History of Naples</Text>
            <Text style={styles.sectionSub}>From the Calusa to the Paradise Coast</Text>
          </View>
          <Ionicons
            name={pass.active ? 'chevron-forward' : 'lock-closed'}
            size={18}
            color={pass.active ? colors.muted : colors.sponsor}
          />
        </Pressable>
      </View>
      <View style={[styles.list, { paddingTop: 0 }]}>
        {TOURS.map((t) => (
          <Pressable
            key={t.id}
            disabled={!pass.active}
            onPress={() => router.push({ pathname: '/tour/[id]', params: { id: t.id } })}
            style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityState={{ disabled: !pass.active }}
          >
            <View style={styles.icon}>
              <Ionicons name={t.kind === 'walk' ? 'walk-outline' : 'car-outline'} size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>{t.title}</Text>
              <Text style={styles.sectionSub}>
                {t.kind === 'walk' ? 'Walking tour' : 'Driving tour'} · {t.stops.length} stops · {t.length}
              </Text>
            </View>
            <Ionicons
              name={pass.active ? 'chevron-forward' : 'lock-closed'}
              size={18}
              color={pass.active ? colors.muted : colors.sponsor}
            />
          </Pressable>
        ))}
      </View>

      <Text style={styles.h2}>The guide</Text>
      <View style={[styles.list, { paddingTop: 0 }]}>
        {GUIDE_SECTIONS.map((s) => (
          <Pressable
            key={s.id}
            disabled={!pass.active}
            onPress={() => router.push({ pathname: '/guide/[section]', params: { section: s.id } })}
            style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityState={{ disabled: !pass.active }}
          >
            <View style={styles.icon}>
              <Ionicons name={s.icon as never} size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>{s.title}</Text>
              <Text style={styles.sectionSub}>
                {s.subtitle} · {count(s.id)} picks
              </Text>
            </View>
            <Ionicons
              name={pass.active ? 'chevron-forward' : 'lock-closed'}
              size={18}
              color={pass.active ? colors.muted : colors.sponsor}
            />
          </Pressable>
        ))}
      </View>

      {!pass.active ? (
        <View style={styles.paywall}>
          <Text style={styles.payTitle}>Naples Visitor Pass</Text>
          <Text style={styles.payPrice}>
            {pass.price} <Text style={styles.payPeriod}>for {PASS_DAYS} days</Text>
          </Text>
          {[
            `${GUIDE_PLACES.length} hand-picked places with insider tips`,
            'Two self-guided tours and a short history of Naples',
            'Day trips to Sanibel, Fort Myers, the Everglades and more',
            'Loved by Locals picks voted by our Neighbors groups',
            'One tap for maps, calls and websites',
            'One-time purchase, no subscription. Buy again on your next trip.',
          ].map((t) => (
            <View key={t} style={styles.perk}>
              <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
              <Text style={styles.perkText}>{t}</Text>
            </View>
          ))}
          <Pressable
            style={[styles.buy, (pass.buying || !pass.ready) && { opacity: 0.6 }]}
            onPress={pass.buy}
            disabled={pass.buying}
            accessibilityRole="button"
          >
            {pass.buying ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buyText}>Unlock for {pass.price}</Text>
            )}
          </Pressable>
          {pass.error ? <Text style={styles.error}>{pass.error}</Text> : null}
          <Text style={styles.fine}>
            Paid through Google Play. Unlocks this guide on this phone for {PASS_DAYS} days from purchase.
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, padding: space(5), gap: space(1) },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  sub: { color: '#E6D9BF', fontSize: 14 },
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginHorizontal: space(4), marginTop: space(4), marginBottom: space(2) },
  status: { margin: space(4), marginBottom: 0, color: colors.primary, fontWeight: '700' },
  list: { padding: space(4), gap: space(2) },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.tint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  sectionSub: { fontSize: 13, color: colors.muted, marginTop: 2 },
  paywall: {
    marginHorizontal: space(4),
    padding: space(5),
    borderRadius: radius,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.sponsor,
    gap: space(2),
  },
  payTitle: { fontSize: 18, fontWeight: '800', color: colors.text },
  payPrice: { fontSize: 28, fontWeight: '800', color: colors.primary },
  payPeriod: { fontSize: 15, fontWeight: '400', color: colors.muted },
  perk: { flexDirection: 'row', gap: space(2), alignItems: 'flex-start' },
  perkText: { flex: 1, color: colors.text },
  buy: {
    backgroundColor: colors.accent,
    borderRadius: 28,
    paddingVertical: space(4),
    alignItems: 'center',
    marginTop: space(2),
  },
  buyText: { color: '#fff', fontSize: 17, fontWeight: '800' },
  error: { color: colors.accent, textAlign: 'center' },
  fine: { color: colors.muted, fontSize: 12, textAlign: 'center' },
});
