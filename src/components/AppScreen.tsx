import type { ReactNode } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CloudAccountBar } from './CloudAccountBar';
import { useTravelData } from '../context/TravelDataContext';

export function AppScreen({ title, eyebrow, children, scroll = true }: { title: string; eyebrow?: string; children: ReactNode; scroll?: boolean }) {
  const { auth, data, isLoading, syncStatus } = useTravelData();
  const body = isLoading ? <View style={styles.loading}><ActivityIndicator color="#4F8FC7" /><Text>웹 데이터를 불러오는 중...</Text></View> : children;
  return <SafeAreaView edges={['top']} style={styles.safe}>
    <View style={styles.header}><View style={styles.logo}><Text style={styles.logoText}>✈</Text></View><View style={styles.headerCopy}><Text style={styles.brand}>여행의 조각</Text><Text style={styles.trip} numberOfLines={1}>{data.trip.title}</Text></View></View>
    <CloudAccountBar email={auth.session?.user.email} errorMessage={auth.errorMessage} isSigningIn={auth.isSigningIn} syncStatus={syncStatus} onSignIn={() => void auth.signInWithGoogle()} onSignOut={() => void auth.signOut()} />
    <View style={styles.titleWrap}>{!!eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}<Text style={styles.title}>{title}</Text><Text style={styles.meta}>{data.trip.destination} · {data.trip.startDate} — {data.trip.endDate}</Text></View>
    {scroll ? <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{body}</ScrollView> : body}
  </SafeAreaView>;
}

export const ui = StyleSheet.create({
  card: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#D3E1EC', borderRadius: 20, padding: 16, marginBottom: 12 },
  cardTitle: { color: '#142A44', fontSize: 17, fontWeight: '900', marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { backgroundColor: '#F7FAFD', borderColor: '#D3E1EC', borderWidth: 1, borderRadius: 12, minHeight: 44, paddingHorizontal: 12, color: '#142A44', marginBottom: 8 },
  button: { backgroundColor: '#4F8FC7', minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 15 },
  buttonText: { color: '#FFF', fontWeight: '900' }, muted: { color: '#71869D', fontSize: 12 }, value: { color: '#142A44', fontSize: 20, fontWeight: '900' },
  divider: { height: 1, backgroundColor: '#E2EBF2', marginVertical: 12 }, delete: { color: '#C65342', fontWeight: '800', padding: 8 },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F3F8FC' }, header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingTop: 8, paddingBottom: 8 },
  logo: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#6596C8', alignItems: 'center', justifyContent: 'center' }, logoText: { color: '#FFF', fontSize: 20 },
  headerCopy: { marginLeft: 11, flex: 1 }, brand: { color: '#142A44', fontSize: 16, fontWeight: '900' }, trip: { color: '#71869D', fontSize: 12, marginTop: 2 },
  titleWrap: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 14 }, eyebrow: { color: '#4F8FC7', fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginBottom: 3 },
  title: { color: '#142A44', fontSize: 28, fontWeight: '900' }, meta: { color: '#71869D', fontSize: 12, marginTop: 5 }, content: { paddingHorizontal: 16, paddingBottom: 32 },
  loading: { flex: 1, minHeight: 220, alignItems: 'center', justifyContent: 'center', gap: 10 },
});
