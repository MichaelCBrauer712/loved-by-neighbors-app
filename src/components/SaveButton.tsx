import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';
import { useSaved } from '../saved/SavedContext';
import { colors } from '../theme';

/** Heart toggle for a guide place ("place:<id>") or a business ("biz:<id>"). */
export function SaveButton({ saveKey, label }: { saveKey: string; label: string }) {
  const { isSaved, toggle } = useSaved();
  const on = isSaved(saveKey);
  return (
    <Pressable
      onPress={() => toggle(saveKey)}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: on }}
    >
      <Ionicons name={on ? 'heart' : 'heart-outline'} size={22} color={on ? colors.accent : colors.muted} />
    </Pressable>
  );
}
