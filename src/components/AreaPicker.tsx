import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useDirectory } from '../data/DirectoryContext';
import { colors, space } from '../theme';

/** Horizontal chips: "All areas", "Naples", "Fort Myers"... */
export function AreaPicker() {
  const { directory, areaId, setAreaId } = useDirectory();
  const chips = [{ id: null as string | null, name: 'All areas' }, ...directory.areas];
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {chips.map((a) => {
        const active = a.id === areaId;
        return (
          <Pressable
            key={a.id ?? 'all'}
            onPress={() => setAreaId(a.id)}
            style={[styles.chip, active && styles.active]}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
          >
            <Text style={[styles.text, active && styles.activeText]}>{a.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: space(2), paddingHorizontal: space(4), paddingVertical: space(2) },
  chip: {
    paddingHorizontal: space(3),
    paddingVertical: space(2),
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  active: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { color: colors.text, fontWeight: '600' },
  activeText: { color: '#fff' },
});
