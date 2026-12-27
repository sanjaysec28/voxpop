import { ANALYTICS_SNAPSHOTS_BY_RANGE } from '../data/analyticsData';
import type { AnalyticsDateRange, AnalyticsSnapshot } from '../types/analytics';

/**
 * Client-side analytics service abstraction ready for Go + Gin REST API
 * (GET /api/analytics?range=7d) and live WebSocket vote updates.
 */
export function getAnalyticsSnapshot(
  dateRange: AnalyticsDateRange,
): AnalyticsSnapshot {
  return ANALYTICS_SNAPSHOTS_BY_RANGE[dateRange];
}

export async function fetchAnalyticsSnapshot(
  dateRange: AnalyticsDateRange,
  options?: { simulateError?: boolean },
): Promise<AnalyticsSnapshot> {
  if (options?.simulateError) {
    throw new Error('Unable to reach live analytics endpoint.');
  }
  return ANALYTICS_SNAPSHOTS_BY_RANGE[dateRange];
}
