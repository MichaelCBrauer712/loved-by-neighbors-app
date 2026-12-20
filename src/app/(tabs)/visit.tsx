import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LIST_YOUR_BUSINESS_URL } from '../../config';
import { BusinessCard } from '../../components/BusinessCard';
import { sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

// For tourists: tours, rentals and waterfront dining, recommended by locals.
export default function Visit() {
  const { directory } = useDirectory();
  const used = new Set(directory.businesses.map((b) => b.categoryId));
  const visitorCats = directory.categories.filter((c) => c.forVisitors && used.has(c.id));
  const [cat, setCat] = useState(visitorCats[0]?.id);
  const list = sortBusinesses(directory.businesses.filter((b) => b.categoryId === cat));

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: space(6) }}>
      <View style={styles.hero}>
        <Ionicons name="sunny" size={32} color="#FFD166" />
        <Text style={styles.title}>Visiting Naples?</Text>
        <Text style={styles.sub}>Skip the tourist traps. These are the spots locals in our Neighbors groups recommend.</Text>
      </View>
      <View style={styles.tabs}>
        {visitorCats.map((c) => (
          <Pressable key={c.id} onPress={() => setCat(c.id)} style={[styles.tab, cat === c.id && styles.tabActive]}>
            <Ionicons name={c.icon as never} size={20} color={cat === c.id ? '#fff' : colors.primary} />
            <Text style={[styles.tabText, cat === c.id && { color: '#fff' }]}>{c.name}</Text>
          </Pressable>
        ))}
      </View>
      <View style={{ paddingHorizontal: space(4) }}>
        {list.length ? (
          list.map((b) => <BusinessCard key={b.id} business={b} />)
        ) : (
          <Text style={styles.empty}>No listings here yet.</Text>
        )}
        <Pressable style={styles.cta} onPress={() => Linking.openURL(LIST_YOUR_BUSINESS_URL)}>
          <Text style={styles.ctaTitle}>Run tours, charters or rentals?</Text>
          <Text style={styles.ctaText}>Get in front of visitors looking for a local favorite. List your business.</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primaryDark, padding: space(5), gap: space(1) },
  title: { color: '#fff', fontSize: 22, fontWeight: '800' },
  sub: { color: '#E6D9BF', fontSize: 14 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2), padding: space(4) },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(3),
    paddingVertical: space(2),
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: colors.card,
  },
  tabActive: { backgroundColor: colors.primary },
  tabText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: space(6) },
  cta: { marginTop: space(4), padding: space(4), borderRadius: radius, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.primary },
  ctaTitle: { fontWeight: '800', color: colors.primary, fontSize: 15 },
  ctaText: { color: colors.text, marginTop: space(1) },
});
