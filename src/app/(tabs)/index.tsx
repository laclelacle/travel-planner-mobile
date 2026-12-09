import { StyleSheet, Text, View } from 'react-native';
import { AppScreen, ui } from '../../components/AppScreen';
import { useTravelData } from '../../context/TravelDataContext';

const won = (n: number) => `₩${Math.round(n).toLocaleString('ko-KR')}`;
export default function OverviewScreen() {
  const { data } = useTravelData();
  const expenseKrw = data.expenses.reduce((sum, e) => sum + (e.currency === 'JPY' ? 0 : Number(e.actual || 0)), 0);
  const ticketsKrw = data.tickets.reduce((sum, t) => sum + Number(t.priceKrw ?? (t.currency === 'KRW' ? t.price : 0)), 0);
  const checked = data.packs.filter((item) => item.checked).length;
  return <AppScreen title={data.trip.title} eyebrow="NEXT TRIP">
    <View style={styles.grid}>
      <View style={ui.card}><Text style={styles.label}>여행 기간</Text><Text style={ui.value}>{daysBetween(data.trip.startDate, data.trip.endDate)}일</Text><Text style={ui.muted}>{data.trip.startDate} — {data.trip.endDate}</Text></View>
      <View style={ui.card}><Text style={styles.label}>총 실제 지출</Text><Text style={ui.value}>{won(expenseKrw + ticketsKrw)}</Text><Text style={ui.muted}>지출 + 입장권 원화</Text></View>
      <View style={ui.card}><Text style={styles.label}>일정</Text><Text style={ui.value}>{data.plans.length}개</Text><Text style={ui.muted}>날짜·시간순으로 표시</Text></View>
      <View style={ui.card}><Text style={styles.label}>짐 준비</Text><Text style={ui.value}>{checked}/{data.packs.length}</Text><Text style={ui.muted}>체크 완료</Text></View>
    </View>
    <View style={ui.card}><Text style={ui.cardTitle}>여행 요약</Text><Text style={styles.summary}>{data.trip.destination}</Text><Text style={ui.muted}>예산 {won(Number(data.budgetLimit || 0))} · 입장권 {data.tickets.length}개 · 지난 여행 {data.history.length}개</Text></View>
  </AppScreen>;
}
function daysBetween(start: string, end: string) { const a = new Date(`${start}T00:00:00`); const b = new Date(`${end}T00:00:00`); return Math.max(1, Math.round((b.getTime() - a.getTime()) / 86400000) + 1); }
const styles = StyleSheet.create({ grid: { gap: 0 }, label: { color: '#5E7890', fontWeight: '800', marginBottom: 7 }, summary: { color: '#142A44', fontSize: 16, fontWeight: '800', marginBottom: 6 } });
