import type {
  AnalyticsChartMetric,
  AnalyticsPollPerformanceItem,
} from '../types/analytics';

export function formatVotesAxisTick(value: number): string {
  if (value === 0) return '0';
  if (value >= 1000) {
    const thousands = value / 1000;
    return Number.isInteger(thousands)
      ? `${thousands}K`
      : `${thousands.toFixed(1)}K`;
  }
  return String(value);
}

export function formatEngagementAxisTick(value: number): string {
  return `${value}%`;
}

export function getVotesOverTimeYAxisTicks(
  metric: AnalyticsChartMetric,
  maxVotesValue: number,
): number[] {
  if (metric === 'engagement') {
    return [0, 25, 50, 75, 100];
  }
  if (maxVotesValue <= 2000) {
    return [0, 500, 1000, 1500, 2000];
  }
  if (maxVotesValue <= 10000) {
    return [0, 2500, 5000, 7500, 10000];
  }
  if (maxVotesValue <= 36000) {
    return [0, 10000, 20000, 30000, 40000];
  }
  return [0, 15000, 30000, 45000, 60000];
}

export function filterPollPerformanceByQuery(
  items: AnalyticsPollPerformanceItem[],
  query: string,
): AnalyticsPollPerformanceItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;
  return items.filter(
    (item) =>
      item.question.toLowerCase().includes(normalized) ||
      item.status.toLowerCase().includes(normalized),
  );
}
