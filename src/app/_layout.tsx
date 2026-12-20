import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { DirectoryProvider } from '../data/DirectoryContext';
import { colors } from '../theme';

export default function RootLayout() {
  return (
    <DirectoryProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.primary },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="business/[id]" options={{ title: '' }} />
      </Stack>
    </DirectoryProvider>
  );
}
