import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  email?: string;
  isSigningIn: boolean;
  syncStatus: string;
  errorMessage: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
};

export function CloudAccountBar(props: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.copy}>
        <Text style={styles.label}>{props.email ? 'SUPABASE 연결됨' : '로컬 데모 모드'}</Text>
        <Text numberOfLines={1} style={styles.status}>
          {props.email ?? props.syncStatus}
        </Text>
        {props.errorMessage ? <Text style={styles.error}>{props.errorMessage}</Text> : null}
      </View>
      {props.email ? (
        <Pressable onPress={props.onSignOut} style={styles.secondaryButton}>
          <Text style={styles.secondaryText}>로그아웃</Text>
        </Pressable>
      ) : (
        <Pressable disabled={props.isSigningIn} onPress={props.onSignIn} style={styles.loginButton}>
          {props.isSigningIn ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <Text style={styles.loginText}>Google 로그인</Text>
          )}
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginBottom: 12,
    padding: 12, borderRadius: 16, backgroundColor: '#FFFFFF', borderColor: '#D7E4EF',
    borderWidth: 1,
  },
  copy: { flex: 1, marginRight: 10 },
  label: { color: '#4F8FC7', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  status: { color: '#506A82', fontSize: 12, marginTop: 2 },
  error: { color: '#B84F57', fontSize: 11, marginTop: 3 },
  loginButton: {
    minWidth: 108, minHeight: 40, alignItems: 'center', justifyContent: 'center',
    borderRadius: 12, backgroundColor: '#4F8FC7', paddingHorizontal: 12,
  },
  loginText: { color: '#FFFFFF', fontSize: 12, fontWeight: '900' },
  secondaryButton: { paddingHorizontal: 10, paddingVertical: 8 },
  secondaryText: { color: '#71869D', fontSize: 12, fontWeight: '700' },
});
