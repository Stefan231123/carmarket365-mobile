import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';

/** Leaves the sign-in or sign-up screen once, however the user signed in (password, Google, Apple). */
export function useCloseWhenSignedIn() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (!isAuthenticated) return;
    if (router.canGoBack()) router.back();
    else router.replace('/');
  }, [isAuthenticated]);
}
