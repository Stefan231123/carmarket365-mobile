import type { MobileTranslations } from '../i18n/types';

/** Server messages are English; returns what to show in the user's language. */
export function describeError(error: unknown, t: MobileTranslations): string {
  const message = String((error as { message?: unknown })?.message ?? '');
  if (/invalid credentials/i.test(message)) return t.auth.invalidCredentials;
  if (/current password/i.test(message)) return t.auth.wrongCurrentPassword;
  if (/too many/i.test(message)) return t.auth.tooManyAttempts;
  if (/suspended/i.test(message)) return t.auth.accountSuspended;
  if (/network|failed to fetch/i.test(message)) return t.auth.offline;
  return t.auth.somethingWentWrong;
}
