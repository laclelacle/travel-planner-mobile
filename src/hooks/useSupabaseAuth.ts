import { useEffect, useState } from 'react';
import * as WebBrowser from 'expo-web-browser';
import type { Session } from '@supabase/supabase-js';

import { supabase } from '../lib/supabase';

const REDIRECT_TO = 'travelpieces://google-auth';
const ALLOWED_EMAIL = 'rkdms7071@gmail.com';

WebBrowser.maybeCompleteAuthSession();

function readTokens(url: string) {
  const parsed = new URL(url);
  const params = new URLSearchParams(parsed.hash.replace(/^#/, ''));
  return {
    accessToken: params.get('access_token'),
    refreshToken: params.get('refresh_token'),
  };
}

export function useSupabaseAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setIsReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setIsReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signInWithGoogle() {
    setIsSigningIn(true);
    setErrorMessage(null);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: REDIRECT_TO,
          queryParams: { prompt: 'consent' },
          skipBrowserRedirect: true,
        },
      });
      if (error) throw error;
      if (!data.url) throw new Error('Google 로그인 주소를 만들지 못했습니다.');

      const result = await WebBrowser.openAuthSessionAsync(data.url, REDIRECT_TO);
      if (result.type !== 'success') return;

      const { accessToken, refreshToken } = readTokens(result.url);
      if (!accessToken || !refreshToken) throw new Error('로그인 토큰을 받지 못했습니다.');

      const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      if (sessionError) throw sessionError;
      if (sessionData.user?.email !== ALLOWED_EMAIL) {
        await supabase.auth.signOut();
        throw new Error('등록된 개인 계정만 사용할 수 있습니다.');
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Google 로그인에 실패했습니다.');
    } finally {
      setIsSigningIn(false);
    }
  }

  async function signOut() {
    await supabase.auth.signOut();
  }

  return {
    errorMessage,
    isReady,
    isSigningIn,
    session,
    signInWithGoogle,
    signOut,
  };
}
