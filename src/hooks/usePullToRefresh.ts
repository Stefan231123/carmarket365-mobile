import { useCallback, useState } from 'react';

/**
 * Spinner state for RefreshControl. Tied to the user's own pull rather than to
 * the query's `loading`, which background polling also switches on: the list
 * would then jump down every few seconds.
 */
export function usePullToRefresh(refetch: () => Promise<unknown>) {
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch {
      // The screen shows the query's own error.
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);
  return { refreshing, onRefresh };
}
