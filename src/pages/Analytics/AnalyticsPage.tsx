import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { fetchAnalyticsSnapshot, getAnalyticsSnapshot } from '../../services/analyticsService';
import type {
  AnalyticsChartMetric,
  AnalyticsDateRange,
  AnalyticsPollPerformanceItem,
  AnalyticsSnapshot,
} from '../../types/analytics';
import { filterPollPerformanceByQuery } from '../../utils/analyticsHelpers';
import { AnalyticsHeader } from '../../components/analytics/AnalyticsHeader';
import { AnalyticsStatsGrid } from '../../components/analytics/AnalyticsStatsGrid';
import { EngagementRateChart } from '../../components/analytics/EngagementRateChart';
import { KeyInsightsCard } from '../../components/analytics/KeyInsightsCard';
import { PollAnalyticsDetailDialog } from '../../components/analytics/PollAnalyticsDetailDialog';
import { PollPerformanceCard } from '../../components/analytics/PollPerformanceCard';
import { VotesByStatusChart } from '../../components/analytics/VotesByStatusChart';
import { VotesOverTimeChart } from '../../components/analytics/VotesOverTimeChart';

export interface AnalyticsPageProps {
  searchQuery: string;
  onClearSearch: () => void;
  onViewAllPolls: () => void;
  initialFocusedPollId?: string | null;
}

export function AnalyticsPage({
  searchQuery,
  onClearSearch,
  onViewAllPolls,
  initialFocusedPollId = null,
}: AnalyticsPageProps) {
  const [dateRange, setDateRange] = useState<AnalyticsDateRange>('7d');
  const [metric, setMetric] = useState<AnalyticsChartMetric>('votes');
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(() =>
    getAnalyticsSnapshot('7d'),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectedPoll, setSelectedPoll] =
    useState<AnalyticsPollPerformanceItem | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setLoadError(null);

    fetchAnalyticsSnapshot(dateRange)
      .then((nextSnapshot) => {
        if (!active) return;
        setSnapshot(nextSnapshot);
        setIsLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setLoadError('Unable to load analytics metrics right now.');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dateRange]);

  useEffect(() => {
    if (!initialFocusedPollId) return;
    const match = snapshot.pollPerformance.find(
      (item) => item.id === initialFocusedPollId,
    );
    if (match) {
      setSelectedPoll(match);
    }
  }, [initialFocusedPollId, snapshot.pollPerformance]);

  const filteredPollPerformance = useMemo(
    () => filterPollPerformanceByQuery(snapshot.pollPerformance, searchQuery),
    [snapshot.pollPerformance, searchQuery],
  );

  const handleRetryLoad = () => {
    setLoadError(null);
    setSnapshot(getAnalyticsSnapshot(dateRange));
  };

  return (
    <div aria-label="Poll Analytics workspace" className="space-y-4">
      <AnalyticsHeader
        dateRange={dateRange}
        onChangeDateRange={(nextRange) => {
          setDateRange(nextRange);
          setSelectedPoll(null);
        }}
      />

      {loadError ? (
        <section
          role="alert"
          className="flex flex-col items-center justify-center rounded-[22px] border border-[#FECACA] bg-white px-6 py-12 text-center shadow-[0_10px_28px_-14px_rgba(23,23,23,0.06)]"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEE2E2] text-[#DC2626]">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-base font-bold text-[#171717]">
            Analytics Temporarily Unavailable
          </h2>
          <p className="mt-1 text-sm text-[#5F5A56]">{loadError}</p>
          <button
            type="button"
            onClick={handleRetryLoad}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
        </section>
      ) : (
        <div
          className={`space-y-4 transition-opacity duration-150 ${
            isLoading ? 'opacity-75' : 'opacity-100'
          }`}
        >
          <AnalyticsStatsGrid stats={snapshot.kpis} />

          {/* Middle row: ~58% Votes Over Time + ~42% Poll Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] gap-4 items-stretch">
            <VotesOverTimeChart
              data={snapshot.votesOverTime}
              metric={metric}
              onChangeMetric={setMetric}
            />

            <PollPerformanceCard
              items={filteredPollPerformance}
              selectedPollId={selectedPoll?.id ?? null}
              onSelectPoll={setSelectedPoll}
              onViewAll={onViewAllPolls}
              onClearSearch={onClearSearch}
            />
          </div>

          {/* Bottom row: 3 equal-height summary cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            <VotesByStatusChart
              totalPollsCount={snapshot.totalPollsCount}
              slices={snapshot.statusDistribution}
            />

            <EngagementRateChart data={snapshot.engagementRateSeries} />

            <KeyInsightsCard insights={snapshot.insights} />
          </div>
        </div>
      )}

      <PollAnalyticsDetailDialog
        poll={selectedPoll}
        onClose={() => setSelectedPoll(null)}
        onOpenMyPolls={() => {
          setSelectedPoll(null);
          onViewAllPolls();
        }}
      />
    </div>
  );
}
