import { ChartNoAxesColumnIncreasing } from 'lucide-react';
import type { AnalyticsDateRange } from '../../types/analytics';
import { DateRangeSelect } from './DateRangeSelect';

export interface AnalyticsHeaderProps {
  dateRange: AnalyticsDateRange;
  onChangeDateRange: (nextRange: AnalyticsDateRange) => void;
}

export function AnalyticsHeader({
  dateRange,
  onChangeDateRange,
}: AnalyticsHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 rounded-[20px] border border-[#EDE3DC] bg-white px-5 py-4 sm:px-6 shadow-[0_8px_24px_-12px_rgba(23,23,23,0.06)]">
      <div className="flex items-start sm:items-center gap-3.5 min-w-0">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE1D2]/70 text-[#F15A24]"
          aria-hidden="true"
        >
          <ChartNoAxesColumnIncreasing className="h-5.5 w-5.5" />
        </div>

        <div className="min-w-0">
          <h1 className="text-[22px] sm:text-[26px] font-extrabold leading-tight tracking-[-0.025em] text-[#171717]">
            Poll Analytics
          </h1>
          <p className="mt-0.5 text-[13px] leading-snug text-[#5F5A56]">
            Inspect live vote velocity, option breakdowns, and audience participation trends across campaigns.
          </p>
        </div>
      </div>

      <DateRangeSelect value={dateRange} onChange={onChangeDateRange} />
    </header>
  );
}
