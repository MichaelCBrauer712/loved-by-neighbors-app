import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';
import type { ColorValue } from 'react-native';
import { colors } from '../../theme';

type IconName = keyof typeof Ionicons.glyphMap;
function icon(name: IconName) {
  const TabIcon = ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={name} color={color as string} size={size} />
  );
  return TabIcon;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Loved by Neighbors', tabBarLabel: 'Home', tabBarIcon: icon('home') }} />
      <Tabs.Screen name="browse" options={{ title: 'Find a Business', tabBarLabel: 'Browse', tabBarIcon: icon('search') }} />
      <Tabs.Screen name="visit" options={{ title: 'Visiting Naples', tabBarLabel: 'Visiting', tabBarIcon: icon('sunny') }} />
      <Tabs.Screen name="groups" options={{ title: 'Neighbors Groups', tabBarLabel: 'Groups', tabBarIcon: icon('people') }} />
      <Tabs.Screen name="advertise" options={{ title: 'Get Featured', tabBarLabel: 'Advertise', tabBarIcon: icon('megaphone') }} />
    </Tabs>
  );
}
