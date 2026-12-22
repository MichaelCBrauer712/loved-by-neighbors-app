import { Stack } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Linking, StyleSheet, Text, View } from 'react-native';
import { AreaPicker } from '../components/AreaPicker';
import { BusinessCard } from '../components/BusinessCard';
import { LIST_YOUR_BUSINESS_URL } from '../config';
import { sortBusinesses } from '../data/api';
import { useDirectory } from '../data/DirectoryContext';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, space } from '../theme';

// Places to stay: the "Places to stay" categories in the shared database.
// Featured and sponsor hotels sort first and get a Book now button.
export default function Stays() {
  const { lang } = useLang();
  const t = ui(lang);
  const { directory, areaId } = useDirectory();
  const list = useMemo(() => {
    const cats = new Set(directory.categories.filter((c) => c.group === 'Places to stay').map((c) => c.id));
    return sortBusinesses(directory.businesses.filter((b) => cats.has(b.categoryId) && (!areaId || b.areaIds.includes(areaId))));
  }, [directory, areaId]);

  return (
    <>
      <Stack.Screen options={{ title: t.staysTitle }} />
      <FlatList
        data={list}
        keyExtractor={(b) => b.id}
        contentContainerStyle={{ paddingBottom: space(8) }}
        ListHeaderComponent={
          <View>
            <Text style={styles.sub}>{t.staysSub}</Text>
            <AreaPicker />
          </View>
        }
        renderItem={({ item }) => (
          <View style={{ paddingHorizontal: space(4) }}>
            <BusinessCard business={item} />
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty} onPress={() => Linking.openURL(LIST_YOUR_BUSINESS_URL)}>
            {t.staysEmpty}
          </Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, padding: space(4), paddingBottom: 0 },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space(8), paddingHorizontal: space(6) },
});
