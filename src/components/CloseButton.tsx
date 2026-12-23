import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';
import { useLanguage } from '../context/LanguageContext';

/** Closes the sign-in and sign-up windows. */
export function CloseButton() {
  const router = useRouter();
  const { t } = useLanguage();
  return (
    <Pressable
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      hitSlop={12}
      style={{ width: 36, height: 36, alignItems: 'center', justifyContent: 'center' }}
      accessibilityRole="button"
      accessibilityLabel={t.common.close}
    >
      <Ionicons name="close" size={24} color={COLORS.text} />
    </Pressable>
  );
}
