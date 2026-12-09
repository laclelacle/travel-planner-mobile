import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppScreen, ui } from '../../components/AppScreen';
import { useTravelData } from '../../context/TravelDataContext';
import type { Plan } from '../../types/cloudTravelData';

export default function PlansScreen() {
  const { data, updateData } = useTravelData();
  const [date, setDate] = useState(data.trip.startDate); const [time, setTime] = useState('09:00'); const [title, setTitle] = useState(''); const [place, setPlace] = useState(''); const [memo, setMemo] = useState('');
  const groups = useMemo(() => Object.entries(data.plans.slice().sort((a,b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).reduce<Record<string, Plan[]>>((acc, p) => { (acc[p.date] ||= []).push(p); return acc; }, {})), [data.plans]);
  const add = () => { if (!title.trim()) return; updateData(d => ({ ...d, plans: [...d.plans, { id: Date.now(), date, time, title: title.trim(), place: place.trim(), memo: memo.trim(), cost: 0 }] })); setTitle(''); setPlace(''); setMemo(''); };
  return <AppScreen title="일정" eyebrow="ITINERARY">
    <View style={ui.card}><Text style={ui.cardTitle}>일정 추가</Text><View style={ui.row}><TextInput value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" style={[ui.input, styles.flex]} /><TextInput value={time} onChangeText={setTime} placeholder="09:00" style={[ui.input, styles.time]} /></View><TextInput value={title} onChangeText={setTitle} placeholder="일정 이름" style={ui.input} /><TextInput value={place} onChangeText={setPlace} placeholder="장소" style={ui.input} /><TextInput value={memo} onChangeText={setMemo} placeholder="메모" style={ui.input} /><Pressable onPress={add} style={ui.button}><Text style={ui.buttonText}>＋ 추가</Text></Pressable></View>
    {groups.map(([day, plans]) => <View key={day} style={ui.card}><Text style={ui.cardTitle}>{day}</Text>{plans.map((plan, index) => <View key={plan.id}><View style={styles.plan}><Text style={styles.timeText}>{plan.time}</Text><View style={styles.planCopy}><Text style={styles.planTitle}>{plan.title}</Text><Text style={ui.muted}>{plan.place}{plan.memo ? ` · ${plan.memo}` : ''}</Text></View><Pressable onPress={() => updateData(d => ({ ...d, plans: d.plans.filter(p => p.id !== plan.id) }))}><Text style={ui.delete}>삭제</Text></Pressable></View>{index < plans.length - 1 && <View style={ui.divider} />}</View>)}</View>)}
  </AppScreen>;
}
const styles = StyleSheet.create({ flex: { flex: 1 }, time: { width: 86 }, plan: { flexDirection: 'row', alignItems: 'center' }, timeText: { color: '#326EAA', fontWeight: '900', width: 52 }, planCopy: { flex: 1 }, planTitle: { color: '#142A44', fontWeight: '800', fontSize: 15, marginBottom: 3 } });
