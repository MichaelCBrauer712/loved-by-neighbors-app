import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AreaPicker } from '../../components/AreaPicker';
import { BusinessCard } from '../../components/BusinessCard';
import { sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, space } from '../../theme';

export default function Browse() {
  const params = useLocalSearchParams<{ category?: string }>();
  const { directory, areaId } = useDirectory();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(params.category ?? null);

  useEffect(() => {
    if (params.category) setCategory(params.category);
  }, [params.category]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortBusinesses(
      directory.businesses.filter(
        (b) =>
          (!areaId || b.areaIds.includes(areaId)) &&
          (!category || b.categoryId === category) &&
          (!q || b.name.toLowerCase().includes(q) || b.description.toLowerCase().includes(q)),
      ),
    );
  }, [directory, areaId, category, query]);

  return (
    <FlatList
      data={results}
      keyExtractor={(b) => b.id}
      contentContainerStyle={{ paddingBottom: space(6) }}
      ListHeaderComponent={
        <View>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search plumbers, pizza, realtors..."
            placeholderTextColor={colors.muted}
            style={styles.search}
            returnKeyType="search"
          />
          <AreaPicker />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cats}>
            {[{ id: null as string | null, name: 'All categories' }, ...directory.categories].map((c) => {
              const active = c.id === category;
              return (
                <Pressable key={c.id ?? 'all'} onPress={() => setCategory(c.id)} style={[styles.cat, active && styles.catActive]}>
                  <Text style={[styles.catText, active && { color: colors.primary }]}>{c.name}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
          <Text style={styles.count}>
            {results.length} {results.length === 1 ? 'business' : 'businesses'}
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={{ paddingHorizontal: space(4) }}>
          <BusinessCard business={item} />
        </View>
      )}
      ListEmptyComponent={<Text style={styles.empty}>Nothing matches yet. Try another area or category.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  search: {
    margin: space(4),
    marginBottom: 0,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    paddingHorizontal: space(4),
    paddingVertical: space(3),
    fontSize: 16,
    color: colors.text,
  },
  cats: { gap: space(4), paddingHorizontal: space(4), paddingBottom: space(2) },
  cat: { paddingVertical: space(1), borderBottomWidth: 2, borderColor: 'transparent' },
  catActive: { borderColor: colors.primary },
  catText: { fontWeight: '600', color: colors.muted },
  count: { paddingHorizontal: space(4), paddingVertical: space(2), color: colors.muted, fontSize: 13 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space(8), paddingHorizontal: space(6) },
});
