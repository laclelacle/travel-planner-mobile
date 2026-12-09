import { useEffect, useMemo, useState } from 'react';

import { SAMPLE_PACKING_ITEMS } from '../data/samplePackingItems';
import { loadPackingItems, savePackingItems } from '../storage/packingStorage';
import { NewPackingItem, PackingFilter, PackingItem } from '../types/packing';

const makeItemId = () => Date.now();

export function usePackingList() {
  const [items, setItems] = useState<PackingItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<PackingFilter>('전체');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function hydrate() {
      try {
        const storedItems = await loadPackingItems();
        if (isMounted) setItems(storedItems ?? SAMPLE_PACKING_ITEMS);
      } catch (error) {
        console.warn('체크리스트를 불러오지 못해 샘플 목록으로 시작합니다.', error);
        if (isMounted) setItems(SAMPLE_PACKING_ITEMS);
      } finally {
        if (isMounted) setIsReady(true);
      }
    }
    void hydrate();
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (!isReady) return;
    void savePackingItems(items).catch((error) => {
      console.warn('체크리스트를 저장하지 못했습니다.', error);
    });
  }, [isReady, items]);

  const filteredItems = useMemo(
    () => items.filter((item) => activeFilter === '전체' || item.bag === activeFilter),
    [activeFilter, items],
  );
  const counts = useMemo(() => ({
    전체: items.length,
    기내: items.filter((item) => item.bag === '기내').length,
    위탁: items.filter((item) => item.bag === '위탁').length,
  }), [items]);
  const checkedCount = items.filter((item) => item.checked).length;
  const progress = items.length === 0 ? 0 : checkedCount / items.length;

  function addItem(input: NewPackingItem) {
    setItems((current) => [...current, { ...input, id: makeItemId(), checked: false }]);
  }
  function toggleItem(id: string | number) {
    setItems((current) => current.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    ));
  }
  function deleteItem(id: string | number) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return {
    activeFilter, addItem, counts, deleteItem, filteredItems, isReady, items, progress,
    replaceItems: setItems, setActiveFilter, toggleItem,
  };
}
