import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { PackingFilter, PackingItem } from '../types/packing';
import { PackingItemRow } from './PackingItemRow';

const FILTERS: PackingFilter[] = ['전체', '기내', '위탁'];

type Props = {
  items: PackingItem[];
  activeFilter: PackingFilter;
  counts: Record<PackingFilter, number>;
  progress: number;
  onFilterChange: (filter: PackingFilter) => void;
  onToggle: (id: string | number) => void;
  onDelete: (id: string | number) => void;
};

export function PackingChecklist(props: Props) {
  const percentage = Math.round(props.progress * 100);

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={props.items}
      keyExtractor={(item) => String(item.id)}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <>
          <View style={styles.progressCard}>
            <View style={styles.progressCopy}>
              <Text style={styles.progressLabel}>준비 진행률</Text>
              <Text style={styles.progressValue}>{percentage}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${percentage}%` }]} />
            </View>
          </View>

          <View style={styles.filterRow}>
            {FILTERS.map((filter) => {
              const isActive = filter === props.activeFilter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => props.onFilterChange(filter)}
                  style={[styles.filterButton, isActive && styles.filterButtonActive]}
                >
                  <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                    {filter} {props.counts[filter]}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </>
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>이 구분에는 준비물이 없어요.</Text>
          <Text style={styles.emptyBody}>아래 입력창에서 새 준비물을 추가해 보세요.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <PackingItemRow item={item} onDelete={props.onDelete} onToggle={props.onToggle} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingBottom: 190 },
  progressCard: { backgroundColor: '#DFEDF8', borderRadius: 20, padding: 16, marginBottom: 14 },
  progressCopy: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10,
  },
  progressLabel: { color: '#466884', fontSize: 13, fontWeight: '700' },
  progressValue: { color: '#245F91', fontSize: 18, fontWeight: '900' },
  progressTrack: {
    height: 9, backgroundColor: '#FFFFFF', borderRadius: 999, overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#4F8FC7', borderRadius: 999 },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  filterButton: {
    flex: 1, alignItems: 'center', borderColor: '#C5D7E6', borderWidth: 1,
    borderRadius: 13, paddingVertical: 10, backgroundColor: '#FFFFFF',
  },
  filterButtonActive: { backgroundColor: '#4F8FC7', borderColor: '#4F8FC7' },
  filterText: { color: '#5D7891', fontSize: 13, fontWeight: '800' },
  filterTextActive: { color: '#FFFFFF' },
  empty: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 28 },
  emptyTitle: { color: '#142A44', fontSize: 15, fontWeight: '800' },
  emptyBody: { color: '#71869D', fontSize: 12, marginTop: 6 },
});
