import { supabase } from '../lib/supabase';
import type { CloudTravelData } from '../types/cloudTravelData';

export async function loadCloudTravelData(userId: string): Promise<CloudTravelData | null> {
  const { data, error } = await supabase
    .from('travel_data')
    .select('data')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return (data?.data as CloudTravelData | undefined) ?? null;
}

export async function saveCloudTravelData(userId: string, cloud: CloudTravelData) {
  const { error } = await supabase
    .from('travel_data')
    .update({ data: cloud })
    .eq('user_id', userId);

  if (error) throw error;
}
