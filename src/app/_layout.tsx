import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TravelDataProvider } from '../context/TravelDataContext';

export default function RootLayout() {
  return <SafeAreaProvider><TravelDataProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }} /></TravelDataProvider></SafeAreaProvider>;
}
