import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { PackingItem } from '../types/packing';

type Props = {
  item: PackingItem;
  onToggle: (id: string | number) => void;
  onDelete: (id: string | number) => void;
};

export function PackingItemRow({ item, onToggle, onDelete }: Props) {
  function confirmDelete() {
    Alert.alert('준비물 삭제', `“${item.item}”을 목록에서 삭제할까요?`, [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => onDelete(item.id) },
    ]);
  }

  return (
    <View style={styles.row}>
      <Pressable
        accessibilityLabel={`${item.item} ${item.checked ? '체크 해제' : '체크'}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.checked }}
        hitSlop={8}
        onPress={() => onToggle(item.id)}
        style={[styles.checkbox, item.checked && styles.checkboxChecked]}
      >
        {item.checked ? <Text style={styles.checkmark}>✓</Text> : null}
      </Pressable>

      <Pressable onPress={() => onToggle(item.id)} style={styles.copy}>
        <View style={styles.itemTopLine}>
          <Text style={[styles.itemName, item.checked && styles.itemNameChecked]}>
            {item.item}
          </Text>
          <View style={[styles.bagBadge, item.bag === '기내' ? styles.carryOn : styles.checkedBag]}>
            <Text style={styles.bagBadgeText}>{item.bag}</Text>
          </View>
        </View>
        <Text style={styles.meta}>{item.category} · {item.pouch}</Text>
        {item.note ? <Text style={styles.note}>{item.note}</Text> : null}
      </Pressable>

      <Pressable
        accessibilityLabel={`${item.item} 삭제`}
        hitSlop={10}
        onPress={confirmDelete}
        style={styles.deleteButton}
      >
        <Text style={styles.deleteText}>삭제</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#FFFFFF',
    borderColor: '#D7E4EF', borderWidth: 1, borderRadius: 18, padding: 15,
    marginBottom: 10,
  },
  checkbox: {
    width: 26, height: 26, borderRadius: 8, borderColor: '#AFC5D8', borderWidth: 2,
    alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 1,
  },
  checkboxChecked: { backgroundColor: '#4F8FC7', borderColor: '#4F8FC7' },
  checkmark: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  copy: { flex: 1 },
  itemTopLine: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  itemName: { color: '#142A44', fontSize: 16, fontWeight: '800' },
  itemNameChecked: { color: '#8FA1B3', textDecorationLine: 'line-through' },
  bagBadge: { borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  carryOn: { backgroundColor: '#E7F2FC' },
  checkedBag: { backgroundColor: '#F1ECFA' },
  bagBadgeText: { color: '#466884', fontSize: 11, fontWeight: '800' },
  meta: { color: '#71869D', fontSize: 13, marginTop: 5 },
  note: { color: '#9A7540', fontSize: 12, marginTop: 5 },
  deleteButton: { paddingLeft: 10, paddingVertical: 4 },
  deleteText: { color: '#BE5961', fontSize: 12, fontWeight: '700' },
});
