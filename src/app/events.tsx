import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, SectionList, StyleSheet, Text, View } from 'react-native';
import { useDirectory } from '../data/DirectoryContext';
import { useEvents, type LbnEvent } from '../data/extras';
import { ui } from '../i18n/guide';
import { useLang } from '../i18n/LanguageContext';
import { colors, radius, space } from '../theme';

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

// Events calendar, shared with the website (public.events). Free for everyone.
export default function Events() {
  const { lang } = useLang();
  const t = ui(lang);
  const { items, loading } = useEvents();
  const { directory, areaId } = useDirectory();
  const [kind, setKind] = useState<string | null>(null);
  const locale = lang === 'de' ? 'de-DE' : 'en-US';

  const sections = useMemo(() => {
    const now = new Date();
    const today = dayKey(now);
    // Weekend = the coming Friday to Sunday (or the current one).
    const dow = now.getDay();
    const fri = new Date(now);
    fri.setHours(0, 0, 0, 0);
    fri.setDate(fri.getDate() + (dow === 0 ? -2 : dow === 6 ? -1 : 5 - dow));
    const monAfter = new Date(fri);
    monAfter.setDate(fri.getDate() + 3);
    const weekEnd = new Date(now);
    weekEnd.setHours(0, 0, 0, 0);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const list = items.filter((e) => (!kind || e.kind === kind) && (!areaId || !e.areaId || e.areaId === areaId));
    const buckets: Record<string, LbnEvent[]> = { today: [], weekend: [], week: [], later: [] };
    for (const e of list) {
      const s = new Date(e.startsAt);
      const ongoing = s <= now && new Date(e.endsAt ?? e.startsAt) >= now;
      if (dayKey(s) === today || ongoing) buckets.today.push(e);
      else if (s >= fri && s < monAfter) buckets.weekend.push(e);
      else if (s < weekEnd) buckets.week.push(e);
      else buckets.later.push(e);
    }
    return [
      { title: t.eventsToday, data: buckets.today },
      { title: t.eventsWeekend, data: buckets.weekend },
      { title: t.eventsWeek, data: buckets.week },
      { title: t.eventsLater, data: buckets.later },
    ].filter((s) => s.data.length);
  }, [items, kind, areaId, t]);

  const kinds = useMemo(() => [...new Set(items.map((e) => e.kind))], [items]);

  const when = (e: LbnEvent) => {
    const s = new Date(e.startsAt);
    const date = s.toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric' });
    let out = date;
    if (e.endsAt && dayKey(new Date(e.endsAt)) !== dayKey(s)) {
      out += ` – ${new Date(e.endsAt).toLocaleDateString(locale, { month: 'short', day: 'numeric' })}`;
    }
    if (!e.allDay) out += ` · ${s.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' })}`;
    return out;
  };

  const chip = (label: string, active: boolean, onPress: () => void) => (
    <Pressable key={label} onPress={onPress} style={[styles.chip, active && styles.chipOn]}>
      <Text style={[styles.chipText, active && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ title: t.eventsTitle }} />
      <SectionList
        sections={sections}
        keyExtractor={(e) => String(e.id)}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingBottom: space(8) }}
        ListHeaderComponent={
          <View>
            <Text style={styles.sub}>{t.eventsSub}</Text>
            {kinds.length > 1 ? (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
                {chip(t.eventsAll, !kind, () => setKind(null))}
                {kinds.map((k) => chip(t.kinds[k] ?? k, kind === k, () => setKind(k)))}
              </ScrollView>
            ) : null}
          </View>
        }
        renderSectionHeader={({ section }) => <Text style={styles.h2}>{section.title}</Text>}
        renderItem={({ item: e }) => {
          const area = e.areaId ? directory.areas.find((a) => a.id === e.areaId)?.name : undefined;
          return (
            <View style={styles.card}>
              <Text style={styles.kind}>{t.kinds[e.kind] ?? e.kind}</Text>
              <Text style={styles.title}>{e.title}</Text>
              <Text style={styles.when}>
                <Ionicons name="calendar-outline" size={13} color={colors.primary} /> {when(e)}
              </Text>
              {e.venue || area ? (
                <Text style={styles.meta}>
                  <Ionicons name="location-outline" size={13} color={colors.muted} /> {[e.venue, area].filter(Boolean).join(' · ')}
                </Text>
              ) : null}
              {e.description ? <Text style={styles.desc}>{e.description}</Text> : null}
              {e.priceText ? <Text style={styles.meta}>{e.priceText}</Text> : null}
              {e.ticketUrl || e.url ? (
                <View style={styles.btnRow}>
                  {e.ticketUrl ? (
                    <Pressable style={[styles.btn, styles.btnMain]} onPress={() => Linking.openURL(e.ticketUrl!)}>
                      <Ionicons name="ticket-outline" size={16} color="#fff" />
                      <Text style={[styles.btnText, { color: '#fff' }]}>{t.eventTickets}</Text>
                    </Pressable>
                  ) : null}
                  {e.url ? (
                    <Pressable style={styles.btn} onPress={() => Linking.openURL(e.url!)}>
                      <Text style={styles.btnText}>{t.eventInfo}</Text>
                    </Pressable>
                  ) : null}
                </View>
              ) : null}
            </View>
          );
        }}
        ListEmptyComponent={
          loading ? <ActivityIndicator style={{ marginTop: space(8) }} color={colors.primary} /> : <Text style={styles.empty}>{t.eventsEmpty}</Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  sub: { color: colors.muted, padding: space(4), paddingBottom: space(2) },
  chips: { gap: space(2), paddingHorizontal: space(4), paddingBottom: space(2) },
  chip: { paddingHorizontal: space(3), paddingVertical: space(1), borderRadius: 16, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.card },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontWeight: '600', color: colors.text, fontSize: 13 },
  h2: { fontSize: 17, fontWeight: '800', color: colors.text, paddingHorizontal: space(4), paddingTop: space(4), paddingBottom: space(2) },
  card: { backgroundColor: colors.card, borderRadius: radius, borderWidth: 1, borderColor: colors.border, padding: space(4), marginHorizontal: space(4), marginBottom: space(3), gap: space(1) },
  kind: { color: colors.accent, fontWeight: '700', fontSize: 12, textTransform: 'uppercase' },
  title: { fontSize: 16, fontWeight: '700', color: colors.text },
  when: { color: colors.primary, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 13 },
  desc: { color: colors.text, fontSize: 14, marginTop: space(1) },
  btnRow: { flexDirection: 'row', gap: space(2), marginTop: space(2) },
  btn: { flexDirection: 'row', alignItems: 'center', gap: space(1), paddingHorizontal: space(3), paddingVertical: space(2), borderRadius: 8, borderWidth: 1, borderColor: colors.primary },
  btnMain: { backgroundColor: colors.primary },
  btnText: { color: colors.primary, fontWeight: '700' },
  empty: { textAlign: 'center', color: colors.muted, marginTop: space(8), paddingHorizontal: space(6) },
});
