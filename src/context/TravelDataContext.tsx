import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FALLBACK_TRAVEL_DATA } from '../data/fallbackTravelData';
import { useSupabaseAuth } from '../hooks/useSupabaseAuth';
import { loadCloudTravelData, saveCloudTravelData } from '../storage/cloudTravelStorage';
import type { CloudAppData, CloudTravelData } from '../types/cloudTravelData';
import { getActiveAppData, replaceActiveAppData } from '../types/cloudTravelData';

type Value = { data: CloudAppData; isLoading: boolean; syncStatus: string; auth: ReturnType<typeof useSupabaseAuth>; updateData: (fn: (current: CloudAppData) => CloudAppData) => void };
const Context = createContext<Value | null>(null);

export function TravelDataProvider({ children }: { children: React.ReactNode }) {
  const auth = useSupabaseAuth();
  const [data, setData] = useState(FALLBACK_TRAVEL_DATA);
  const [cloud, setCloud] = useState<CloudTravelData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState('Google 로그인 후 웹 데이터와 연결됩니다.');
  const hydratedUser = useRef<string | null>(null);
  const savedSnapshot = useRef('');

  useEffect(() => {
    const userId = auth.session?.user.id;
    if (!userId) { hydratedUser.current = null; return; }
    let cancelled = false;
    loadCloudTravelData(userId).then((loaded) => {
      if (cancelled) return;
      const active = loaded && getActiveAppData(loaded);
      if (!loaded || !active) { setSyncStatus('저장된 여행 데이터가 없습니다.'); return; }
      const merged = { ...FALLBACK_TRAVEL_DATA, ...active };
      savedSnapshot.current = JSON.stringify(merged);
      setCloud(loaded); setData(merged);
      hydratedUser.current = userId; setSyncStatus('웹과 동기화됨');
    }).catch((error) => setSyncStatus(`불러오기 오류: ${error.message ?? '실패'}`))
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [auth.session?.user.id]);

  useEffect(() => {
    const userId = auth.session?.user.id;
    if (!userId || !cloud || hydratedUser.current !== userId) return;
    const snapshot = JSON.stringify(data);
    if (snapshot === savedSnapshot.current) return;
    const nextCloud = replaceActiveAppData(cloud, data);
    const timer = setTimeout(() => {
      setSyncStatus('저장 중...');
      saveCloudTravelData(userId, nextCloud).then(() => {
        savedSnapshot.current = snapshot;
        setCloud(nextCloud); setSyncStatus('웹과 동기화됨');
      }).catch((error) => setSyncStatus(`저장 오류: ${error.message ?? '실패'}`));
    }, 700);
    return () => clearTimeout(timer);
  }, [auth.session?.user.id, cloud, data]);

  const updateData = useCallback((fn: (current: CloudAppData) => CloudAppData) => setData(fn), []);
  const value = useMemo(() => ({ data, isLoading, syncStatus, auth, updateData }), [data, isLoading, syncStatus, auth, updateData]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useTravelData() {
  const value = useContext(Context);
  if (!value) throw new Error('TravelDataProvider가 필요합니다.');
  return value;
}
