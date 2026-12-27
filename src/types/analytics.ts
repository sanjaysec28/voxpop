import type { PollThumbnailKind } from './poll';

export type AnalyticsDateRange = '24h' | '7d' | '30d' | '90d' | 'all';

export type AnalyticsChartMetric = 'votes' | 'engagement';

export interface AnalyticsDateRangeOption {
  value: AnalyticsDateRange;
  label: string;
}

export interface AnalyticsKpiStat {
  id: 'total-votes' | 'total-polls' | 'live-polls' | 'avg-engagement';
  label: string;
  value: string;
  growth?: string;
  iconKey: 'users' | 'layers' | 'zap' | 'chart';
}

export interface AnalyticsTimePoint {
  label: string;
  votes: number;
  engagement: number;
}

export interface AnalyticsPollPerformanceOptionBreakdown {
  id: string;
  label: string;
  votes: number;
  percentage: number;
}

export interface AnalyticsPollPerformanceItem {
  id: string;
  question: string;
  votesCount: number;
  votesLabel: string;
  engagementRate: number;
  thumbnail: PollThumbnailKind;
  status: 'Live' | 'Active' | 'Closed' | 'Draft';
  optionBreakdown: AnalyticsPollPerformanceOptionBreakdown[];
}

export interface AnalyticsStatusSlice {
  id: 'live' | 'active' | 'closed' | 'drafts';
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface AnalyticsEngagementBarPoint {
  label: string;
  rate: number;
}

export interface AnalyticsInsightItem {
  id: string;
  badge?: string;
  text: string;
  kind: 'growth' | 'highlight';
}

export interface AnalyticsSnapshot {
  dateRange: AnalyticsDateRange;
  kpis: AnalyticsKpiStat[];
  votesOverTime: AnalyticsTimePoint[];
  pollPerformance: AnalyticsPollPerformanceItem[];
  totalPollsCount: number;
  statusDistribution: AnalyticsStatusSlice[];
  engagementRateSeries: AnalyticsEngagementBarPoint[];
  insights: AnalyticsInsightItem[];
}
