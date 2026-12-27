import type { AnalyticsKpiStat } from '../../types/analytics';
import { AnalyticsStatCard } from './AnalyticsStatCard';

export interface AnalyticsStatsGridProps {
  stats: AnalyticsKpiStat[];
}

export function AnalyticsStatsGrid({ stats }: AnalyticsStatsGridProps) {
  return (
    <section
      aria-label="Analytics key metrics"
      className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4"
    >
      {stats.map((stat) => (
        <AnalyticsStatCard key={stat.id} stat={stat} />
      ))}
    </section>
  );
}
