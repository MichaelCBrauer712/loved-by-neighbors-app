import { StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../data/DirectoryContext';
import { space } from '../theme';

/** Makes it obvious when the app is not yet showing real listings. */
export function OfflineBanner() {
  const { source } = useDirectory();
  if (source === 'live') return null;
  return (
    <View style={styles.box}>
      <Text style={styles.text}>
        {source === 'cache'
          ? 'Offline: showing the listings saved on this phone.'
          : 'Offline: showing listings built into the app. Pull down to refresh.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: '#FFF4D6', padding: space(2), paddingHorizontal: space(4) },
  text: { fontSize: 12, color: '#6B5200', textAlign: 'center' },
});
