import { NoticeBanner } from '../../components/NoticeBanner';
import { PollCard } from '../../components/PollCard';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { isInSection } from '../../data/votes';
import { itineraries, places, sections, tours, ui } from '../../i18n/guide';
import { useLang, type Lang } from '../../i18n/LanguageContext';
import { useVisitorPass } from '../../pass/context';
import { PASS_DAYS } from '../../pass/passStore';
import { colors, radius, space } from '../../theme';
import { BeachToday } from '../../components/BeachToday';
import { ModeSwitch } from '../../components/ModeSwitch';
import { PrivacyLink } from '../../components/PrivacyLink';
import { ReviewAccess } from '../../components/ReviewAccess';
import { QuickLinks } from '../../components/QuickLinks';
import { EmailSignup } from '../../components/EmailSignup';
import { WelcomeVideo } from '../../components/WelcomeVideo';

// Visiting Naples: a paid tourist guide. Locked until the visitor buys
// the 30-day Naples Visitor Pass, except the free sample (src/data/sample.ts).
export default function Visit() {
  const pass = useVisitorPass();
  const { lang, setLang } = useLang();
  const t = ui(lang);
  const allPlaces = places(lang);
  const count = (id: string) => allPlaces.filter((p) => isInSection(p, id)).length;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: space(8) }} keyboardShouldPersistTaps="handled">
      <NoticeBanner audience="visitors" />
      <View style={styles.hero}>
        <Ionicons name="sunny" size={32} color={colors.sponsor} />
        <Text style={styles.title}>{t.guideTitle}</Text>
        <Text style={styles.sub}>{t.guideSub}</Text>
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
      </View>

      {!pass.active || pass.preview ? <WelcomeVideo /> : null}
      <BeachToday />
      <PollCard />
      <QuickLinks />

      {pass.active ? (
        <Text style={styles.status}>
          {pass.preview
            ? t.previewActive
            : t.passActiveUntil(
                new Date(pass.expiresAt!).toLocaleDateString(lang === 'de' ? 'de-DE' : undefined, {
                  month: 'long',
                  day: 'numeric',
                }),
              )}
        </Text>
      ) : null}

      <View style={[styles.list, { paddingBottom: 0 }]}>
        {!pass.active || pass.preview ? (
          <Row icon="gift-outline" title={t.sampleTitle} sub={t.sampleSub} locked={false} onPress={() => router.push('/sample')} />
        ) : null}
        <Row icon="search" title={t.searchTitle} sub={t.searchSub} locked={!pass.active} onPress={() => router.push('/search')} />
        <Row icon="heart-outline" title={t.savedTitle} sub={t.savedSub} locked={false} onPress={() => router.push('/saved')} />
        <Row
          icon="location-outline"
          title={lang === 'de' ? 'Karte mit allen Orten' : 'Map of every place'}
          sub={lang === 'de' ? 'Jeder Ort im Reiseführer als Punkt auf der Karte' : 'Every place in the guide as a pin on a real map'}
          locked={!pass.active}
          onPress={() => router.push('/pinmap')}
        />
        <Row
          icon="star-outline"
          title={lang === 'de' ? 'Berühmte Nachbarn' : 'Famous Neighbors'}
          sub={lang === 'de' ? 'Prominente, die in Naples und auf Marco Island leben' : 'Celebrities who call Naples and Marco Island home'}
          locked={!pass.active}
          onPress={() => router.push('/famous')}
        />
      </View>

      <Text style={styles.h2}>{t.toursHeading2}</Text>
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
            <Text style={styles.sectionTitle}>{t.historyTitle}</Text>
            <Text style={styles.sectionSub}>{t.historySub}</Text>
          </View>
          <Ionicons
            name={pass.active ? 'chevron-forward' : 'lock-closed'}
            size={18}
            color={pass.active ? colors.muted : colors.sponsor}
          />
        </Pressable>
      </View>
      <View style={[styles.list, { paddingTop: 0, paddingBottom: space(2) }]}>
        <Pressable
          disabled={!pass.active}
          onPress={() => router.push('/tips')}
          style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !pass.active }}
        >
          <View style={styles.icon}>
            <Ionicons name="information-circle-outline" size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>{t.tipsTitle}</Text>
            <Text style={styles.sectionSub}>{t.tipsSub}</Text>
          </View>
          <Ionicons
            name={pass.active ? 'chevron-forward' : 'lock-closed'}
            size={18}
            color={pass.active ? colors.muted : colors.sponsor}
          />
        </Pressable>
      </View>
      <View style={[styles.list, { paddingTop: 0, paddingBottom: space(2) }]}>
        <Pressable
          disabled={!pass.active}
          onPress={() => router.push('/lingo')}
          style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !pass.active }}
        >
          <View style={styles.icon}>
            <Ionicons name="chatbubbles-outline" size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>{t.lingoTitle}</Text>
            <Text style={styles.sectionSub}>{t.lingoSub}</Text>
          </View>
          <Ionicons
            name={pass.active ? 'chevron-forward' : 'lock-closed'}
            size={18}
            color={pass.active ? colors.muted : colors.sponsor}
          />
        </Pressable>
      </View>
      <View style={[styles.list, { paddingTop: 0, paddingBottom: space(2) }]}>
        <Pressable
          disabled={!pass.active}
          onPress={() => router.push('/map')}
          style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !pass.active }}
        >
          <View style={styles.icon}>
            <Ionicons name="map-outline" size={22} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>{t.mapTitle}</Text>
            <Text style={styles.sectionSub}>{t.mapSub}</Text>
          </View>
          <Ionicons
            name={pass.active ? 'chevron-forward' : 'lock-closed'}
            size={18}
            color={pass.active ? colors.muted : colors.sponsor}
          />
        </Pressable>
      </View>
      <View style={[styles.list, { paddingTop: 0 }]}>
        {tours(lang).map((tour) => (
          <Pressable
            key={tour.id}
            disabled={!pass.active}
            onPress={() => router.push({ pathname: '/tour/[id]', params: { id: tour.id } })}
            style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
            accessibilityRole="button"
            accessibilityState={{ disabled: !pass.active }}
          >
            <View style={styles.icon}>
              <Ionicons name={tour.kind === 'walk' ? 'walk-outline' : 'car-outline'} size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.sectionTitle}>{tour.title}</Text>
              <Text style={styles.sectionSub}>
                {tour.kind === 'walk' ? t.walkingTour : t.drivingTour} · {tour.stops.length} {t.stops} · {tour.length}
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

      <Text style={styles.h2}>{t.itinerariesHeading}</Text>
      <View style={[styles.list, { paddingTop: 0 }]}>
        {itineraries(lang).map((it) => (
          <Row
            key={it.id}
            icon={it.icon}
            title={it.title}
            sub={`${it.length} · ${it.steps.length} ${t.stops}`}
            locked={!pass.active}
            onPress={() => router.push({ pathname: '/itinerary/[id]', params: { id: it.id } })}
          />
        ))}
      </View>

      <Text style={styles.h2}>{t.guideHeading}</Text>
      <View style={[styles.list, { paddingTop: 0 }]}>
        {sections(lang).map((s) => (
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
                {s.subtitle} · {count(s.id)} {t.picks}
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
          <Text style={styles.payTitle}>{t.passTitle}</Text>
          <Text style={styles.payPrice}>
            {pass.price} <Text style={styles.payPeriod}>{t.forDays(PASS_DAYS)}</Text>
          </Text>
          {t.perks(allPlaces.length).map((perk) => (
            <View key={perk} style={styles.perk}>
              <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
              <Text style={styles.perkText}>{perk}</Text>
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
              <Text style={styles.buyText}>{t.unlockFor(pass.price)}</Text>
            )}
          </Pressable>
          {pass.error ? <Text style={styles.error}>{pass.error}</Text> : null}
          <Text style={styles.fine}>{t.fine(PASS_DAYS)}</Text>
        </View>
      ) : null}
      <EmailSignup source="app-visitor" />
      <ModeSwitch />
      <PrivacyLink />
      {!pass.active ? <ReviewAccess /> : null}
    </ScrollView>
  );
}

function Row({ icon, title, sub, locked, onPress }: { icon: string; title: string; sub: string; locked: boolean; onPress: () => void }) {
  return (
    <Pressable
      disabled={locked}
      onPress={onPress}
      style={({ pressed }) => [styles.section, pressed && { opacity: 0.85 }]}
      accessibilityRole="button"
      accessibilityState={{ disabled: locked }}
    >
      <View style={styles.icon}>
        <Ionicons name={icon as never} size={22} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.sectionSub}>{sub}</Text>
      </View>
      <Ionicons name={locked ? 'lock-closed' : 'chevron-forward'} size={18} color={locked ? colors.sponsor : colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, padding: space(5), gap: space(1) },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  sub: { color: '#E6D9BF', fontSize: 14 },
  langRow: { flexDirection: 'row', gap: space(2), marginTop: space(3) },
  langPill: { borderWidth: 1, borderColor: '#E6D9BF', borderRadius: 16, paddingHorizontal: space(3), paddingVertical: 6 },
  langPillOn: { backgroundColor: colors.sponsor, borderColor: colors.sponsor },
  langText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  langTextOn: { color: colors.text },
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
