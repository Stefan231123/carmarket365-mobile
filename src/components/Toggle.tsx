import { StyleSheet, View } from 'react-native';
import { COLORS } from '../constants/theme';

/** The app's on/off switch. Put it in a pressable row that has the "switch" role. */
export function Toggle({ value }: { value: boolean }) {
  return (
    <View style={[styles.track, value && styles.trackOn]}>
      <View style={[styles.thumb, value && styles.thumbOn]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { width: 44, height: 24, borderRadius: 12, backgroundColor: COLORS.zinc300, justifyContent: 'center', paddingHorizontal: 2 },
  trackOn: { backgroundColor: COLORS.primary },
  thumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: COLORS.white },
  thumbOn: { alignSelf: 'flex-end' },
});
