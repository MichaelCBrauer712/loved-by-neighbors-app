import Ionicons from '@expo/vector-icons/Ionicons';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';
import { stopNarration } from './StopNarration';

// A short welcome from a fisherman presenter (an AI avatar Michael made in HeyGen), shown
// at the top of the guide to visitors who haven't bought the pass yet.
// The file ships inside the app, so playing it sends nothing over the network.
const VIDEO = require('../../assets/video/welcome.mp4');

const SCRIPT = {
  en: [
    'Welcome to Naples. Glad you made it.',
    "I'm going to let you in on something. The best parts of this town aren't on the postcards.",
    "They're in this guide. The beaches. The fishing. The places locals really eat. And the stories behind it all.",
    "Start with the Old Naples Stroll. Eight stops, about two miles. I'd go mid-afternoon and finish around sunset.",
    "Tap a stop, and you'll hear its story. Open the map, and you'll see where to go next.",
    'The first three stops are free, so go ahead and try them.',
    "Like what you hear? Unlock the full guide, and it's all yours for thirty days.",
    'Now put your walking shoes on. Naples is right outside.',
  ],
  de: [
    'Willkommen in Naples. Schön, dass Sie da sind.',
    'Ich verrate Ihnen etwas: Das Beste an dieser Stadt finden Sie nicht auf den Postkarten.',
    'Sie finden es in diesem Guide. Die Strände. Das Angeln. Die Lokale, in denen die Einheimischen wirklich essen. Und die Geschichten dahinter.',
    'Fangen Sie mit dem Old Naples Stroll an. Acht Stationen, rund drei Kilometer. Am besten am Nachmittag losgehen und zum Sonnenuntergang ankommen.',
    'Tippen Sie auf eine Station, und Sie hören ihre Geschichte. Öffnen Sie die Karte, und Sie sehen, wohin es weitergeht.',
    'Die ersten drei Stationen sind kostenlos. Probieren Sie es einfach aus.',
    'Gefällt es Ihnen? Schalten Sie den ganzen Guide frei, dann gehört er 30 Tage lang Ihnen.',
    'Und jetzt die Wanderschuhe an. Naples wartet direkt vor der Tür.',
  ],
};

export function WelcomeVideo() {
  const { lang } = useLang();
  const de = lang === 'de';
  const [showText, setShowText] = useState(false);
  const player = useVideoPlayer(VIDEO, (p) => {
    p.loop = false;
  });

  // Tabs stay mounted, so stop talking when the visitor leaves the Guide tab.
  useFocusEffect(
    useCallback(() => {
      return () => player.pause();
    }, [player]),
  );

  // Don't talk over a tour story that's already playing.
  useEffect(() => {
    const sub = player.addListener('playingChange', ({ isPlaying }) => {
      if (isPlaying) stopNarration();
    });
    return () => sub.remove();
  }, [player]);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{de ? 'Willkommen in Naples' : 'Welcome to Naples'}</Text>
      <Text style={styles.sub}>
        {de
          ? '48 Sekunden, auf Englisch: wo Sie anfangen und was Sie kostenlos ausprobieren können. Den Text auf Deutsch finden Sie darunter.'
          : '48 seconds on where to start, and what you can try for free.'}
      </Text>
      <VideoView
        player={player}
        style={styles.video}
        contentFit="contain"
        nativeControls
        fullscreenOptions={{ enable: true }}
        accessibilityLabel={de ? 'Begrüßungsvideo' : 'Welcome video'}
      />
      <Text style={styles.ai}>{de ? 'Sprecher mit KI erstellt' : 'Presenter made with AI'}</Text>
      <Pressable
        onPress={() => setShowText((s) => !s)}
        style={styles.toggle}
        accessibilityRole="button"
        accessibilityState={{ expanded: showText }}
      >
        <Ionicons name={showText ? 'chevron-up' : 'document-text-outline'} size={18} color={colors.primary} />
        <Text style={styles.toggleText}>
          {showText ? (de ? 'Text ausblenden' : 'Hide the words') : de ? 'Text auf Deutsch lesen' : 'Read the words'}
        </Text>
      </Pressable>
      {showText ? <Text style={styles.script}>{SCRIPT[de ? 'de' : 'en'].join(' ')}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: space(4),
    marginTop: space(3),
    padding: space(3),
    gap: space(2),
  },
  title: { color: colors.text, fontWeight: '800', fontSize: 17 },
  sub: { color: colors.muted, fontSize: 14 },
  video: { width: '100%', height: 300, backgroundColor: '#000', borderRadius: radius },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  toggleText: { color: colors.primary, fontWeight: '700' },
  ai: { color: colors.muted, fontSize: 12 },
  script: { color: colors.text, fontSize: 15, lineHeight: 22 },
});
