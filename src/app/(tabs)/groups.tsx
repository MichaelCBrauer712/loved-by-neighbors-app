import Ionicons from '@expo/vector-icons/Ionicons';
import { FlatList, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../../data/DirectoryContext';
import { colors, radius, space } from '../../theme';

export default function Groups() {
  const { directory, areaId } = useDirectory();
  // Put the user's chosen area first.
  const groups = [...directory.groups].sort(
    (a, b) => Number(b.areaId === areaId) - Number(a.areaId === areaId) || a.name.localeCompare(b.name),
  );

  return (
    <FlatList
      data={groups}
      keyExtractor={(g) => g.id}
      contentContainerStyle={{ padding: space(4) }}
      ListHeaderComponent={
        <Text style={styles.intro}>
          Join the conversation. Ask for recommendations, share local news and meet your neighbors.
        </Text>
      }
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}
          onPress={() => Linking.openURL(item.url)}
          accessibilityRole="link"
        >
          <View style={styles.fb}>
            <Ionicons name="logo-facebook" size={26} color={colors.facebook} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            {item.members ? <Text style={styles.meta}>{item.members.toLocaleString()} members</Text> : null}
          </View>
          <Text style={styles.join}>Join</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  intro: { color: colors.muted, marginBottom: space(4), fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(3),
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space(3),
    marginBottom: space(2),
  },
  fb: { width: 40, alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '700', color: colors.text },
  meta: { fontSize: 13, color: colors.muted },
  join: { color: colors.facebook, fontWeight: '700' },
});
