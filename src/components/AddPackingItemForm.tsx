import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { BAG_TYPES, BagType, NewPackingItem } from '../types/packing';

type Props = { onAdd: (item: NewPackingItem) => void };

export function AddPackingItemForm({ onAdd }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [item, setItem] = useState('');
  const [bag, setBag] = useState<BagType>('기내');
  const [category, setCategory] = useState('기타');
  const [pouch, setPouch] = useState('미지정');
  const [note, setNote] = useState('');
  const canSubmit = item.trim().length > 0;

  function submit() {
    if (!canSubmit) return;
    onAdd({
      item: item.trim(), bag, category: category.trim() || '기타',
      pouch: pouch.trim() || '미지정', note: note.trim() || undefined,
    });
    setItem(''); setCategory('기타'); setPouch('미지정'); setNote(''); setIsExpanded(false);
  }

  if (!isExpanded) {
    return (
      <View style={styles.collapsedWrap}>
        <Pressable onPress={() => setIsExpanded(true)} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>＋ 준비물 추가</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.panel}>
      <View style={styles.panelHeader}>
        <Text style={styles.panelTitle}>새 준비물</Text>
        <Pressable onPress={() => setIsExpanded(false)}><Text style={styles.cancelText}>닫기</Text></Pressable>
      </View>
      <TextInput
        autoFocus onChangeText={setItem} onSubmitEditing={submit}
        placeholder="준비물 이름 (필수)" returnKeyType="done" style={styles.input} value={item}
      />
      <View style={styles.bagRow}>
        {BAG_TYPES.map((bagType) => (
          <Pressable
            key={bagType} onPress={() => setBag(bagType)}
            style={[styles.bagButton, bag === bagType && styles.bagButtonActive]}
          >
            <Text style={[styles.bagButtonText, bag === bagType && styles.bagButtonTextActive]}>
              {bagType} 수하물
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.twoColumns}>
        <TextInput onChangeText={setCategory} placeholder="분류" style={[styles.input, styles.halfInput]} value={category} />
        <TextInput onChangeText={setPouch} placeholder="파우치/가방" style={[styles.input, styles.halfInput]} value={pouch} />
      </View>
      <TextInput onChangeText={setNote} placeholder="비고 (선택)" style={styles.input} value={note} />
      <Pressable
        disabled={!canSubmit} onPress={submit}
        style={[styles.primaryButton, !canSubmit && styles.primaryButtonDisabled]}
      >
        <Text style={styles.primaryButtonText}>목록에 추가</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  collapsedWrap: { position: 'absolute', left: 20, right: 20, bottom: 18 },
  panel: {
    position: 'absolute', left: 12, right: 12, bottom: 10, backgroundColor: '#FFFFFF',
    borderColor: '#C8D9E7', borderWidth: 1, borderRadius: 22, padding: 16,
    shadowColor: '#173957', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.14,
    shadowRadius: 14, elevation: 8,
  },
  panelHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10,
  },
  panelTitle: { color: '#142A44', fontSize: 17, fontWeight: '900' },
  cancelText: { color: '#71869D', fontSize: 13, fontWeight: '700' },
  input: {
    minHeight: 44, backgroundColor: '#F7FAFD', borderColor: '#D7E4EF', borderWidth: 1,
    borderRadius: 12, color: '#142A44', fontSize: 14, paddingHorizontal: 13, marginBottom: 9,
  },
  bagRow: { flexDirection: 'row', gap: 8, marginBottom: 9 },
  bagButton: {
    flex: 1, alignItems: 'center', borderColor: '#C8D9E7', borderWidth: 1,
    borderRadius: 12, paddingVertical: 10,
  },
  bagButtonActive: { backgroundColor: '#E4F0FA', borderColor: '#4F8FC7' },
  bagButtonText: { color: '#71869D', fontSize: 13, fontWeight: '700' },
  bagButtonTextActive: { color: '#245F91' },
  twoColumns: { flexDirection: 'row', gap: 8 },
  halfInput: { flex: 1 },
  primaryButton: {
    minHeight: 52, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#4F8FC7', borderRadius: 16,
  },
  primaryButtonDisabled: { backgroundColor: '#B8CAD9' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
});
