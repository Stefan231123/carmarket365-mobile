import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

/**
 * On Android a full-page Modal is drawn edge to edge, so its content would sit
 * under the clock and the gesture bar. iOS shows the same Modal as a sheet that
 * already stays clear of both.
 */
export function ModalInset({ edge }: { edge: 'top' | 'bottom' }) {
  const insets = useSafeAreaInsets();
  if (Platform.OS !== 'android') return null;
  return <View style={{ height: insets[edge], backgroundColor: edge === 'top' ? COLORS.bar : COLORS.white }} />;
}
