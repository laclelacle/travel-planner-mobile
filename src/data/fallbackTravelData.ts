import type { CloudAppData } from '../types/cloudTravelData';
import { SAMPLE_PACKING_ITEMS } from './samplePackingItems';

export const FALLBACK_TRAVEL_DATA: CloudAppData = {
  trip: { title: '도쿄 여행', destination: '일본 도쿄', startDate: '2026-09-06', endDate: '2026-09-09' },
  plans: [], packs: SAMPLE_PACKING_ITEMS, expenses: [], tickets: [], history: [], memos: [], budgetLimit: 0,
};
