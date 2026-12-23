import { useEffect, useState, useCallback } from 'react';
import { Alert } from 'react-native';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '';
const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || undefined;

// iOS has no GoogleService-Info.plist (we don't use Firebase), so it needs
// its own client ID explicitly -- without it, iOS can't identify itself to
// Google and sign-in fails silently. Android doesn't need this: it's looked
// up automatically from the app's package name + signing certificate.
GoogleSignin.configure({ webClientId, iosClientId });

export function useGoogleAuth() {
  const { socialLogin } = useAuth();
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
      .then(() => setIsReady(true))
      .catch(() => setIsReady(true)); // still let the user try; signIn() will surface the real error
  }, []);

  const promptAsync = useCallback(async () => {
    if (isLoading) return;
    setIsLoading(true);
    let idToken: string | undefined;
    let email: string | undefined;
    let name: string | undefined;
    try {
      const response = await GoogleSignin.signIn();
      if (!isSuccessResponse(response)) { // user cancelled
        setIsLoading(false);
        return;
      }

      idToken = response.data.idToken ?? undefined;
      email = response.data.user.email;
      name = response.data.user.name ?? undefined;
      if (!idToken) {
        Alert.alert(t.common.error, t.auth.signInFailed);
        setIsLoading(false);
        return;
      }
    } catch {
      Alert.alert(t.common.error, t.auth.signInFailed);
      setIsLoading(false);
      return;
    }

    try {
      await socialLogin('google', idToken, email, name);
    } catch (err: any) {
      // Include the server's reason so a failed sign-in can be diagnosed from a screenshot.
      const reason = typeof err?.message === 'string' && err.message ? `\n\n${err.message}` : '';
      Alert.alert(t.common.error, `${t.auth.signInFailed}${reason}`);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, socialLogin, t]);

  return {
    promptAsync,
    isLoading,
    isReady,
  };
}
