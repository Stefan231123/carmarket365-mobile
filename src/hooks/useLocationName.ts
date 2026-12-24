import { useCallback, useMemo } from 'react';
import { MUNICIPALITIES_MK, getLocationName } from '../constants/locations';
import { useLanguage } from '../context/LanguageContext';
import type { PickerOption } from '../components/PickerSheet';

/** Shows a stored location ("City of Skopje") in the reader's language ("Скопје"). */
export function useLocationName() {
  const { language } = useLanguage();
  return useCallback((value: string | null | undefined) => getLocationName(value, language), [language]);
}

/** Cities for a picker: named in the reader's language, findable in any of them. */
export function useLocationOptions(): PickerOption[] {
  const { language } = useLanguage();
  return useMemo(
    () => MUNICIPALITIES_MK.map((loc) => ({
      value: loc.value,
      label: getLocationName(loc.value, language),
      // Not the stored value: "City of Skopje" would turn up under "c".
      keywords: [loc.label, loc.mk, loc.sq ?? ''],
    })),
    [language],
  );
}
