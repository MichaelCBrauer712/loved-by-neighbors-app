import Ionicons from '@expo/vector-icons/Ionicons';
import { type AudioPlayer, setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Narration } from '../data/narration';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

// Only one story plays at a time, so starting one pauses the last.
let current: AudioPlayer | null = null;

/** True while a recorded story is playing. */
export const narrationPlaying = (): boolean => !!current?.playing;
/** Pause whatever story is playing. */
export const stopNarration = () => current?.pause();

const clock = (seconds: number) => {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/** Play button for a stop's spoken story. Shows the words once it is started. */
export function StopNarration({
  narration,
  stopName,
  autoPlay = false,
}: {
  narration: Narration;
  stopName: string;
  /** Start playing as soon as the clip is ready (live tour map, on arrival). */
  autoPlay?: boolean;
}) {
  const { lang } = useLang();
  const t = ui(lang);
  const player = useAudioPlayer(narration.audio, { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [started, setStarted] = useState(false);

  useEffect(
    () => () => {
      if (current === player) current = null;
    },
    [player],
  );

  const toggle = async () => {
    if (status.playing) {
      player.pause();
      return;
    }
    if (current && current !== player) current.pause();
    Speech.stop();
    current = player;
    setStarted(true);
    // Visitors often have the ringer off; a tap on play should still be heard.
    await setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    if (status.duration > 0 && status.currentTime >= status.duration - 0.25) await player.seekTo(0);
    // Another story may have been started while we waited.
    if (current === player) player.play();
  };

  const auto = useRef(autoPlay);
  useEffect(() => {
    if (auto.current && status.isLoaded) {
      auto.current = false;
      toggle();
    }
  });

  const label = status.playing ? t.pause : t.listen;
  return (
    <View style={styles.box}>
      <Pressable style={styles.button} onPress={toggle} accessibilityRole="button" accessibilityLabel={`${label}: ${stopName}`}>
        <Ionicons name={status.playing ? 'pause-circle' : 'play-circle'} size={34} color={colors.primary} />
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.note}>
            {status.duration > 0 ? `${started ? `${clock(status.currentTime)} / ` : ''}${clock(status.duration)} · ` : ''}
            {t.computerVoice}
          </Text>
        </View>
      </Pressable>
      {started ? <Text style={styles.text}>{narration.text}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: colors.bg, borderRadius: radius, padding: space(3), gap: space(2) },
  button: { flexDirection: 'row', alignItems: 'center', gap: space(2) },
  label: { color: colors.primary, fontWeight: '800', fontSize: 15 },
  note: { color: colors.muted, fontSize: 13 },
  text: { color: colors.text, fontSize: 15, lineHeight: 22 },
});
