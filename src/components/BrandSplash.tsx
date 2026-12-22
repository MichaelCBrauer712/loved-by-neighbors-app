import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { Animated, Image, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

// Keep the system splash up until this screen is drawn, so there is no flash.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Opening screen shown right after the system splash. Android 12+ only lets the
// system splash show a small round-cropped icon, so the name and web address
// go here: same cream background and same logo size and spot, then the name
// fades in under it and the whole screen fades away.
export function BrandSplash({ onDone }: { onDone: () => void }) {
  const [text] = useState(() => new Animated.Value(0));
  const [screen] = useState(() => new Animated.Value(1));
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!shown) return;
    SplashScreen.hideAsync().catch(() => {});
    Animated.sequence([
      Animated.timing(text, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.delay(1100),
      Animated.timing(screen, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => onDone());
  }, [shown, text, screen, onDone]);

  return (
    <Animated.View style={[styles.wrap, { opacity: screen }]} onLayout={() => setShown(true)} pointerEvents="none">
      <Image source={require('../../assets/splash-icon.png')} style={styles.logo} resizeMode="contain" />
      <Animated.View style={[styles.textBox, { opacity: text }]}>
        <Text style={styles.name}>Loved by Neighbors</Text>
        <Text style={styles.url}>lovedbyneighbors.com</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#FBF6EC',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  logo: { width: 200, height: 200 },
  // Absolutely placed so the logo stays exactly centered, like the system splash.
  textBox: { position: 'absolute', top: '50%', marginTop: 112, alignItems: 'center' },
  name: { fontSize: 28, fontWeight: '800', color: colors.primary, letterSpacing: 0.3 },
  url: { fontSize: 15, color: colors.muted, marginTop: 4 },
});
