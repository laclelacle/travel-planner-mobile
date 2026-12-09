import { Tabs } from 'expo-router';
import { Text } from 'react-native';

const icon = (value: string, color: unknown) => <Text style={{ color: String(color ?? '#7A8FA3'), fontSize: 18 }}>{value}</Text>;
export default function TabLayout() {
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#326EAA', tabBarInactiveTintColor: '#7A8FA3', tabBarLabelStyle: { fontSize: 10, fontWeight: '800' }, tabBarStyle: { height: 72, paddingTop: 7, paddingBottom: 8, borderTopColor: '#D3E1EC', backgroundColor: '#FFF' } }}>
    <Tabs.Screen name="index" options={{ title: '한눈에', tabBarIcon: ({ color }) => icon('⌂', color) }} />
    <Tabs.Screen name="plans" options={{ title: '일정', tabBarIcon: ({ color }) => icon('▣', color) }} />
    <Tabs.Screen name="budget" options={{ title: '예산', tabBarIcon: ({ color }) => icon('₩', color) }} />
    <Tabs.Screen name="tickets" options={{ title: '입장권', tabBarIcon: ({ color }) => icon('🎫', color) }} />
    <Tabs.Screen name="packing" options={{ title: '짐 싸기', tabBarIcon: ({ color }) => icon('✓', color) }} />
    <Tabs.Screen name="history" options={{ title: '여행 기록', tabBarIcon: ({ color }) => icon('◷', color) }} />
  </Tabs>;
}
