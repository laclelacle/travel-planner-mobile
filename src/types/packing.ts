export const BAG_TYPES = ['기내', '위탁'] as const;

export type BagType = (typeof BAG_TYPES)[number];
export type PackingFilter = '전체' | BagType;

export type PackingItem = {
  id: string | number;
  bag: BagType;
  category: string;
  item: string;
  pouch: string;
  note?: string;
  checked: boolean;
};

export type NewPackingItem = Omit<PackingItem, 'id' | 'checked'>;
