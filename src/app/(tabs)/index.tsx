import Ionicons from '@expo/vector-icons/Ionicons';
import { Link } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AreaPicker } from '../../components/AreaPicker';
import { BusinessCard } from '../../components/BusinessCard';
import { SampleDataBanner } from '../../components/SampleDataBanner';
import { effectivePlacement, sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

export default function Home() {
  const { directory, areaId, loading, refresh } = useDirectory();

  const inArea = useMemo(
    () => directory.businesses.filter((b) => !areaId || b.areaIds.includes(areaId)),
    [directory, areaId],
  );
  const sponsor = sortBusinesses(inArea.filter((b) => effectivePlacement(b) === 'sponsor'))[0];
  const featured = sortBusinesses(inArea.filter((b) => effectivePlacement(b) === 'featured')).slice(0, 5);
  const areaName = directory.areas.find((a) => a.id === areaId)?.name;

  return (
    <ScrollView refreshControl={<RefreshControl refreshing={loading} onRefresh={refresh} />}>
      <SampleDataBanner />
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Businesses your neighbors trust</Text>
        <Text style={styles.heroSub}>Recommended in our Neighbors groups across Collier and Lee County.</Text>
      </View>
      <AreaPicker />

      {sponsor ? (
        <View style={styles.section}>
          <Text style={styles.label}>{areaName ? `${areaName} sponsor` : 'Area sponsor'}</Text>
          <BusinessCard business={sponsor} />
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.h2}>Browse by category</Text>
        <View style={styles.grid}>
          {directory.categories
            .filter((c) => !c.forVisitors || c.id === 'restaurants')
            .map((c) => (
              <Link key={c.id} href={{ pathname: '/browse', params: { category: c.id } }} asChild>
                <Pressable style={styles.tile}>
                  <Ionicons name={c.icon as never} size={26} color={colors.primary} />
                  <Text style={styles.tileText}>{c.name}</Text>
                </Pressable>
              </Link>
            ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.h2}>Featured{areaName ? ` in ${areaName}` : ''}</Text>
        {featured.length ? (
          featured.map((b) => <BusinessCard key={b.id} business={b} />)
        ) : (
          <Text style={styles.empty}>No featured businesses here yet.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, padding: space(5), paddingTop: space(4) },
  heroTitle: { color: '#fff', fontSize: 22, fontWeight: '800' },
  heroSub: { color: '#D6EEF0', fontSize: 14, marginTop: space(1) },
  section: { paddingHorizontal: space(4), marginTop: space(3) },
  label: { fontSize: 12, fontWeight: '700', color: colors.sponsor, textTransform: 'uppercase', marginBottom: space(2) },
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
    gap: space(2),
  },
  tileText: { fontSize: 13, fontWeight: '600', color: colors.text, textAlign: 'center' },
  empty: { color: colors.muted, marginBottom: space(6) },
});
