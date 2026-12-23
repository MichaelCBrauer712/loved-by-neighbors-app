import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { liveGuide } from '../data/liveGuide';
import { PHOTOS } from '../data/photos';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius } from '../theme';

/** Shows the photo for a history entry or guide place, if one has been added. */
export function GuidePhoto({ id }: { id: string }) {
  const { lang } = useLang();
  // A downloaded photo that fails to load (offline, removed) falls back to the
  // bundled one with its own credit, or hides the frame if there is none.
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const live = liveGuide.get()?.photos?.[id];
  const useLive = live && live.url !== failedUrl;
  const photo = useLive
    ? { source: { uri: live.url }, credit: lang === 'de' && live.creditDe ? live.creditDe : live.credit, fit: undefined }
    : PHOTOS[id];
  if (!photo) return null;
  return (
    <View style={styles.wrap}>
      <Image
        key={useLive ? live.url : 'bundled'}
        source={photo.source}
        style={[styles.image, photo.fit === 'contain' && styles.contain]}
        resizeMode={photo.fit ?? 'cover'}
        onError={useLive ? () => setFailedUrl(live.url) : undefined}
        accessibilityIgnoresInvertColors
      />
      {photo.credit ? <Text style={styles.credit}>{photo.credit}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 6 },
  image: { width: '100%', height: 210, borderRadius: radius, backgroundColor: colors.tint },
  contain: { height: 150, backgroundColor: '#FFFFFF' },
  credit: { fontSize: 11, color: colors.muted, marginTop: 4 },
});
