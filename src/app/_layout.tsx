import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { BrandSplash } from '../components/BrandSplash';
import { DirectoryProvider } from '../data/DirectoryContext';
import { startLiveContent } from '../data/liveContent';
import { LanguageProvider } from '../i18n/LanguageContext';
import { ModeProvider } from '../mode/ModeContext';
import { SavedProvider } from '../saved/SavedContext';
import { VisitorPassProvider } from '../pass/VisitorPassProvider';
import { colors } from '../theme';

export default function RootLayout() {
  const [splash, setSplash] = useState(true);
  const done = useCallback(() => setSplash(false), []);
  useEffect(startLiveContent, []);
  return (
    <View style={{ flex: 1 }}>
    <DirectoryProvider>
      <LanguageProvider>
      <ModeProvider>
      <SavedProvider>
      <VisitorPassProvider>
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
        <Stack.Screen name="guide/[section]" options={{ title: '' }} />
        <Stack.Screen name="tour/[id]" options={{ title: '' }} />
        <Stack.Screen name="sample" options={{ title: '' }} />
        <Stack.Screen name="history" options={{ title: '' }} />
        <Stack.Screen name="tips" options={{ title: '' }} />
        <Stack.Screen name="map" options={{ title: '' }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
        <Stack.Screen name="itinerary/[id]" options={{ title: '' }} />
        <Stack.Screen name="saved" options={{ title: '' }} />
        <Stack.Screen name="search" options={{ title: '' }} />
        <Stack.Screen name="events" options={{ title: '' }} />
        <Stack.Screen name="deals" options={{ title: '' }} />
        <Stack.Screen name="lingo" options={{ title: '' }} />
        <Stack.Screen name="parking" options={{ title: '' }} />
        <Stack.Screen name="stays" options={{ title: '' }} />
        <Stack.Screen name="pinmap" options={{ title: '' }} />
        <Stack.Screen name="famous" options={{ title: '' }} />
        <Stack.Screen name="tourmap/[id]" options={{ title: '' }} />
      </Stack>
      </VisitorPassProvider>
      </SavedProvider>
      </ModeProvider>
      </LanguageProvider>
    </DirectoryProvider>
      {splash ? <BrandSplash onDone={done} /> : null}
    </View>
  );
}
