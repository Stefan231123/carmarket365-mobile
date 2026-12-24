import { MobileTranslations } from '../i18n/types';

/**
 * Format price — matches website exactly (German locale, EUR, no decimals)
 * e.g., 15000 → "€15.000"
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Format mileage with locale-aware number formatting
 * e.g., 125000 → "125.000 км" (mk), "125.000 km" (sq) or "125,000 km" (en)
 */
export function formatMileage(mileage: number, locale: string = 'de-DE'): string {
  return `${new Intl.NumberFormat(locale).format(mileage)} ${locale.startsWith('mk') ? 'км' : 'km'}`;
}

/**
 * Format relative time with translations
 */
export function formatTimeAgo(dateString: string, fmt: MobileTranslations['formatters'], locale: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return fmt.justNow;
  if (seconds < 3600) return fmt.minutesAgo.replace('{count}', String(Math.floor(seconds / 60)));
  if (seconds < 86400) return fmt.hoursAgo.replace('{count}', String(Math.floor(seconds / 3600)));
  if (seconds < 2592000) return fmt.daysAgo.replace('{count}', String(Math.floor(seconds / 86400)));
  return date.toLocaleDateString(locale);
}

/**
 * Format engine size, stored in cc
 * e.g., 1998 → "2.0 L"
 */
export function formatEngineSize(cc: number, unit: string = 'L'): string {
  return `${(cc / 1000).toFixed(1)} ${unit}`;
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Format enum value for display (fallback when no translations available)
 * e.g., "PLUGIN_HYBRID" → "Plugin Hybrid"
 */
export function formatEnum(value: string): string {
  return value
    .split('_')
    .map((word) => capitalize(word))
    .join(' ');
}

/**
 * Translate an enum value using the translations object.
 * Falls back to formatEnum() if no translation found.
 */
export function translateEnum(
  category: 'fuelTypes' | 'transmissions' | 'bodyTypes' | 'drivetrains' | 'conditions' | 'vehicleTypes' | 'colors',
  value: string,
  enums: MobileTranslations['enums'],
): string {
  // Normalize: PLUGIN_HYBRID -> pluginHybrid, FWD -> fwd, FOUR_WD -> fourwd
  const normalized = value
    .toLowerCase()
    .replace(/_([a-z])/g, (_, c) => c.toUpperCase());

  const categoryMap = enums[category];
  if (categoryMap) {
    if (categoryMap[normalized]) return categoryMap[normalized];
    if (categoryMap[value]) return categoryMap[value];
    if (categoryMap[value.toLowerCase()]) return categoryMap[value.toLowerCase()];
  }

  return formatEnum(value);
}

/** "1 резултат" / "2 резултати". Macedonian also uses the singular for 21, 31, 101… but not 11. */
export function formatCount(count: number, one: string, many: string, locale: string): string {
  const singular = locale === 'mk' ? count % 10 === 1 && count % 100 !== 11 : count === 1;
  return (singular ? one : many).replace('{count}', String(count));
}

/** Time for today's messages, day and month for older ones. */
export function formatMessageTime(iso: string | null | undefined, locale: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  return date.toDateString() === new Date().toDateString()
    ? date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
    : date.toLocaleDateString(locale, { day: '2-digit', month: 'short' });
}
