import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AreaPicker } from '../../components/AreaPicker';
import { BusinessCard } from '../../components/BusinessCard';
import { matchesQuery, sortBusinesses } from '../../data/api';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, space } from '../../theme';

export default function Browse() {
  const params = useLocalSearchParams<{ group?: string }>();
  const { directory, areaId } = useDirectory();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<string | null>(params.group ?? null);
  const [category, setCategory] = useState<string | null>(null);

  // When Home opens Browse with a group, switch to it.
  const [lastParam, setLastParam] = useState(params.group);
  if (params.group !== lastParam) {
    setLastParam(params.group);
    if (params.group) {
      setGroup(params.group);
      setCategory(null);
    }
  }

  const catById = useMemo(() => new Map(directory.categories.map((c) => [c.id, c])), [directory]);
  const groups = useMemo(() => [...new Set(directory.categories.map((c) => c.group))], [directory]);

  // Only offer categories that have listings (in this group and area).
  const cats = useMemo(() => {
    const used = new Set(
      directory.businesses.filter((b) => !areaId || b.areaIds.includes(areaId)).map((b) => b.categoryId),
    );
    return directory.categories.filter((c) => used.has(c.id) && (!group || c.group === group));
  }, [directory, areaId, group]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortBusinesses(
      directory.businesses.filter((b) => {
        const c = catById.get(b.categoryId);
        return (
          (!areaId || b.areaIds.includes(areaId)) &&
          (!group || c?.group === group) &&
          (!category || b.categoryId === category) &&
          matchesQuery(b, c, q)
        );
      }),
    );
  }, [directory, catById, areaId, group, category, query]);

  const chip = (label: string, active: boolean, onPress: () => void) => (
    <Pressable key={label} onPress={onPress} style={[styles.cat, active && styles.catActive]}>
      <Text style={[styles.catText, active && { color: colors.primary }]}>{label}</Text>
    </Pressable>
  );

  return (
    <FlatList
      data={results}
      keyExtractor={(b) => b.id}
      contentContainerStyle={{ paddingBottom: space(6) }}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search plumbers, roofers, dentists..."
            placeholderTextColor={colors.muted}
            style={styles.search}
            returnKeyType="search"
          />
          <AreaPicker />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cats}>
            {chip('All', !group, () => {
              setGroup(null);
              setCategory(null);
            })}
            {groups.map((g) =>
              chip(g, group === g, () => {
                setGroup(g);
                setCategory(null);
              }),
            )}
          </ScrollView>
          {group ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cats}>
              {chip('Any', !category, () => setCategory(null))}
              {cats.map((c) => chip(c.name, category === c.id, () => setCategory(c.id)))}
            </ScrollView>
          ) : null}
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
