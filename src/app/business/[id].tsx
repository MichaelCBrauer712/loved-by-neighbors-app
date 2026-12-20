import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Linking, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { PlacementBadge } from '../../components/BusinessCard';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

type IconName = keyof typeof Ionicons.glyphMap;

export default function BusinessDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { directory } = useDirectory();
  const b = directory.businesses.find((x) => x.id === id);

  if (!b) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.muted }}>This business is no longer listed.</Text>
      </View>
    );
  }

  const category = directory.categories.find((c) => c.id === b.categoryId);
  const areas = b.areaIds.map((a) => directory.areas.find((x) => x.id === a)?.name).filter(Boolean);
  const group = directory.groups.find((g) => b.areaIds.includes(g.areaId));

  const actions: { icon: IconName; label: string; onPress: () => void }[] = [];
  if (b.phone) actions.push({ icon: 'call', label: 'Call', onPress: () => Linking.openURL(`tel:${b.phone}`) });
  if (b.website) actions.push({ icon: 'globe-outline', label: 'Website', onPress: () => Linking.openURL(b.website!) });
  if (b.address) {
    const q = encodeURIComponent(b.address);
    actions.push({
      icon: 'navigate',
      label: 'Directions',
      onPress: () => Linking.openURL(Platform.OS === 'android' ? `geo:0,0?q=${q}` : `https://maps.google.com/?q=${q}`),
    });
  }
  actions.push({
    icon: 'share-social',
    label: 'Share',
    onPress: () =>
      Share.share({ message: `${b.name}, recommended on Loved by Neighbors${b.website ? `: ${b.website}` : ''}` }),
  });

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: space(8) }}>
      <Stack.Screen options={{ title: b.name }} />
      <View style={styles.header}>
        <PlacementBadge business={b} />
        <Text style={styles.name}>{b.name}</Text>
        <Text style={styles.meta}>
          {category?.name} · {areas.join(', ')}
        </Text>
        {b.neighborRecommendations ? (
          <Text style={styles.recs}>
            <Ionicons name="heart" size={14} color={colors.accent} /> Recommended by {b.neighborRecommendations} neighbors
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        {actions.map((a) => (
          <Pressable key={a.label} style={styles.action} onPress={a.onPress} accessibilityRole="button">
            <Ionicons name={a.icon} size={22} color={colors.primary} />
            <Text style={styles.actionText}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.body}>
        <Text style={styles.desc}>{b.description}</Text>
        {b.address ? <Text style={styles.address}>{b.address}</Text> : null}
      </View>

      {group ? (
        <Pressable style={styles.group} onPress={() => Linking.openURL(group.url)}>
          <Ionicons name="logo-facebook" size={22} color={colors.facebook} />
          <Text style={styles.groupText}>Ask about them in {group.name}</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { backgroundColor: colors.card, padding: space(5), gap: space(1), alignItems: 'flex-start' },
  name: { fontSize: 24, fontWeight: '800', color: colors.text },
  meta: { color: colors.muted, fontSize: 14 },
  recs: { color: colors.text, fontSize: 14, marginTop: space(1) },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    paddingVertical: space(3),
  },
  action: { alignItems: 'center', gap: space(1), minWidth: 64 },
  actionText: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  body: { padding: space(5), gap: space(3) },
  desc: { fontSize: 16, lineHeight: 23, color: colors.text },
  address: { color: colors.muted },
  group: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    marginHorizontal: space(4),
    padding: space(4),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
  },
  groupText: { flex: 1, fontWeight: '600', color: colors.text },
});
