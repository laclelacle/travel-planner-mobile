import type { PackingItem } from './packing';

export type TripInfo = { title: string; destination: string; startDate: string; endDate: string };
export type Plan = { id: number; date: string; time: string; title: string; place: string; cost: number; costKrw?: number; costJpy?: number; memo?: string; dateExact?: boolean };
export type Expense = { id: number; date: string; category: string; item: string; expected: number; actual: number; currency?: 'KRW' | 'JPY'; paymentSource?: 'KB_PAY_FX' | 'CASH_JPY' | 'KRW'; cashTenderedJpy?: number; memo?: string };
export type Ticket = { id: number; date: string; name: string; theme?: string; place: string; bookingNo: string; price: number; currency: 'KRW' | 'JPY'; priceKrw?: number; priceJpy?: number; paymentSource?: 'OTHER' | 'KB_PAY_FX' | 'KRW_PREPAID' | 'LOCAL_CARD'; status: '예정' | '예약완료' | '사용완료'; pdfPath?: string; pdfName?: string };
export type PastActivity = { area: string; activity: string; details: string; commonJpy: number; commonKrw: number; personalJpy: number; personalKrw: number; note: string };
export type PastDay = { day: string; date: string; activities: PastActivity[] };
export type PastTrip = TripInfo & { id: number; totalExpected: number; note: string; days: PastDay[] };

export type CloudAppData = {
  trip: TripInfo; plans: Plan[]; packs: PackingItem[]; expenses: Expense[]; tickets: Ticket[];
  history: PastTrip[]; memos: { id: number; text: string; checked: boolean }[];
  budgetLimit?: number; fxWallet?: Record<string, unknown>; [key: string]: unknown;
};

export type CloudTripRecord = {
  id: number;
  savedAt: string;
  data: CloudAppData;
};

export type VersionedCloudTravelData = {
  version: 2;
  activeTripId: number;
  trips: CloudTripRecord[];
};

export type CloudTravelData = CloudAppData | VersionedCloudTravelData;

export function isVersionedCloudData(cloud: CloudTravelData): cloud is VersionedCloudTravelData {
  const candidate = cloud as Partial<VersionedCloudTravelData>;
  return candidate.version === 2 && Array.isArray(candidate.trips);
}

export function getActiveAppData(cloud: CloudTravelData): CloudAppData | null {
  if (isVersionedCloudData(cloud)) {
    return cloud.trips.find((trip) => trip.id === cloud.activeTripId)?.data ?? cloud.trips[0]?.data ?? null;
  }
  return cloud;
}

export function replaceActiveAppData(cloud: CloudTravelData, data: CloudAppData): CloudTravelData {
  if (isVersionedCloudData(cloud)) {
    const activeId = cloud.trips.some((trip) => trip.id === cloud.activeTripId) ? cloud.activeTripId : cloud.trips[0]?.id;
    return {
      ...cloud,
      trips: cloud.trips.map((trip) =>
        trip.id === activeId
          ? { ...trip, savedAt: new Date().toISOString(), data: { ...trip.data, ...data } }
          : trip,
      ),
    };
  }
  return { ...cloud, ...data };
}
