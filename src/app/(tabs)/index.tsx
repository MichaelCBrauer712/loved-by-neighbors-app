import { NoticeBanner } from '../../components/NoticeBanner';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AreaPicker } from '../../components/AreaPicker';
import { BeachToday } from '../../components/BeachToday';
import { BusinessCard } from '../../components/BusinessCard';
import { OfflineBanner } from '../../components/OfflineBanner';
import { sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';
import { ModeSwitch } from '../../components/ModeSwitch';
import { PrivacyLink } from '../../components/PrivacyLink';
import { QuickLinks } from '../../components/QuickLinks';
import { startup, useMode } from '../../mode/ModeContext';

export default function Home() {
  const { mode } = useMode();
  // Visitors land on the guide when the app opens; after that, Home works as a normal tab.
  useEffect(() => {
    if (mode === 'visitor' && !startup.sentToGuide) {
      startup.sentToGuide = true;
      router.replace('/visit');
    }
  }, [mode]);
  const { directory, areaId, loading, refresh } = useDirectory();

  const inArea = useMemo(
    () => directory.businesses.filter((b) => !areaId || b.areaIds.includes(areaId)),
    [directory, areaId],
  );
  const sponsor = sortBusinesses(inArea.filter((b) => b.placement === 'sponsor'))[0];
  const featured = sortBusinesses(inArea.filter((b) => b.placement === 'featured')).slice(0, 5);
  const top = sortBusinesses(inArea.filter((b) => b.placement === 'standard' && b.recommendations > 0)).slice(0, 5);
  const areaName = directory.areas.find((a) => a.id === areaId)?.name;

  // One tile per category group ("Home services", "Auto"...), with its icon.
  const groups = useMemo(() => {
    const seen = new Map<string, string>();
    directory.categories.forEach((c) => !seen.has(c.group) && seen.set(c.group, c.icon));
    return [...seen.entries()].map(([name, icon]) => ({ name, icon }));
  }, [directory]);

  return (
    <ScrollView
      refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}
      contentContainerStyle={{ paddingBottom: space(6) }}
    >
      <OfflineBanner />
      <NoticeBanner audience="locals" />
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Businesses your neighbors trust</Text>
        <Text style={styles.heroSub}>
          {directory.businesses.length} local businesses recommended in our Neighbors groups.
        </Text>
      </View>
      <AreaPicker />
      <BeachToday />
      <QuickLinks stays={false} />

      {sponsor ? (
        <View style={styles.section}>
          <Text style={styles.label}>{areaName ? `${areaName} sponsor` : 'Area sponsor'}</Text>
          <BusinessCard business={sponsor} />
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.h2}>Browse by category</Text>
        <View style={styles.grid}>
          {groups.map((g) => (
            <Link key={g.name} href={{ pathname: '/browse', params: { group: g.name } }} asChild>
              <Pressable style={styles.tile}>
                <Ionicons name={g.icon as never} size={26} color={colors.primary} />
                <Text style={styles.tileText}>{g.name}</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </View>

      {featured.length ? (
        <View style={styles.section}>
          <Text style={styles.h2}>Featured{areaName ? ` in ${areaName}` : ''}</Text>
          {featured.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.h2}>Most recommended{areaName ? ` in ${areaName}` : ''}</Text>
        {top.length ? (
          top.map((b) => <BusinessCard key={b.id} business={b} />)
        ) : (
          <Text style={styles.empty}>No recommendations here yet.</Text>
        )}
      </View>
      <ModeSwitch />
      <PrivacyLink />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, padding: space(5), paddingTop: space(4) },
  heroTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  heroSub: { color: '#E6D9BF', fontSize: 14, marginTop: space(1) },
  section: { paddingHorizontal: space(4), marginTop: space(3) },
  label: { fontSize: 12, fontWeight: '800', color: colors.muted, textTransform: 'uppercase', marginBottom: space(2) },
  h2: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: space(3) },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space(3) },
  tile: {
    width: '31%',
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    paddingVertical: space(4),
    paddingHorizontal: space(1),
    gap: space(2),
  },
  tileText: { fontSize: 13, fontWeight: '600', color: colors.text, textAlign: 'center' },
  empty: { color: colors.muted },
});
