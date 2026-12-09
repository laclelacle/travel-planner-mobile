import AsyncStorage from '@react-native-async-storage/async-storage';

import { PackingItem } from '../types/packing';

const PACKING_STORAGE_KEY = '@travel-pieces/packing-items/v1';

export async function loadPackingItems(): Promise<PackingItem[] | null> {
  const storedValue = await AsyncStorage.getItem(PACKING_STORAGE_KEY);
  if (storedValue === null) return null;

  const parsedValue: unknown = JSON.parse(storedValue);
  if (!Array.isArray(parsedValue)) {
    throw new Error('저장된 체크리스트 형식이 올바르지 않습니다.');
  }
  return parsedValue as PackingItem[];
}

export async function savePackingItems(items: PackingItem[]): Promise<void> {
  await AsyncStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(items));
}
