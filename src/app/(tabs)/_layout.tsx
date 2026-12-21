import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, router } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import { Pressable, type ColorValue } from 'react-native';
import { useMode } from '../../mode/ModeContext';
import { colors } from '../../theme';

type IconName = keyof typeof Ionicons.glyphMap;
function icon(name: IconName) {
  const TabIcon = ({ color, size }: { color: ColorValue; size: number }) => (
    <Ionicons name={name} color={color as string} size={size} />
  );
  return TabIcon;
}

export default function TabsLayout() {
  const { mode, loaded } = useMode();
  if (!loaded) return null;
  if (!mode) return <Redirect href="/welcome" />;
  const visitor = mode === 'visitor';

  // Visitors see the guide first and no Advertise tab; locals see the directory first.
  const home = (
    <Tabs.Screen
      key="index"
      name="index"
      options={{
        title: 'Loved by Neighbors',
        tabBarLabel: visitor ? 'Local finds' : 'Home',
        tabBarIcon: icon(visitor ? 'storefront' : 'home'),
      }}
    />
  );
  const visit = (
    <Tabs.Screen
      key="visit"
      name="visit"
      options={{ title: 'Visiting Naples', tabBarLabel: visitor ? 'Guide' : 'Visiting', tabBarIcon: icon('sunny') }}
    />
  );
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        headerRight: () => (
          <Pressable onPress={() => router.push('/saved')} hitSlop={10} style={{ marginRight: 16 }} accessibilityLabel="Saved">
            <Ionicons name="heart-outline" size={22} color="#fff" />
          </Pressable>
        ),
      }}
    >
      {visitor ? visit : home}
      {visitor ? home : null}
      <Tabs.Screen name="browse" options={{ title: 'Find a Business', tabBarLabel: 'Browse', tabBarIcon: icon('search') }} />
      {visitor ? null : visit}
      <Tabs.Screen name="groups" options={{ title: 'Neighbors Groups', tabBarLabel: 'Groups', tabBarIcon: icon('people') }} />
      <Tabs.Screen
        name="advertise"
        options={{
          title: 'Get Featured',
          tabBarLabel: 'Advertise',
          tabBarIcon: icon('megaphone'),
          href: visitor ? null : undefined,
        }}
      />
    </Tabs>
  );
}
