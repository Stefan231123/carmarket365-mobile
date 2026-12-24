import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';

/** Opens a page of the website inside the app, in the language the app is using. */
export function useWebPage() {
  const router = useRouter();
  const { language } = useLanguage();
  return useCallback(
    (path: string, title: string) => router.push({
      pathname: '/webview',
      params: { url: `https://www.carmarket365.com${path}?lang=${language}`, title },
    }),
    [router, language],
  );
}
