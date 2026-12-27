import { Calendar, ChevronDown } from 'lucide-react';
import { ANALYTICS_DATE_RANGE_OPTIONS } from '../../data/analyticsData';
import type { AnalyticsDateRange } from '../../types/analytics';

export interface DateRangeSelectProps {
  value: AnalyticsDateRange;
  onChange: (nextRange: AnalyticsDateRange) => void;
}

export function DateRangeSelect({ value, onChange }: DateRangeSelectProps) {
  return (
    <div className="relative inline-flex items-center shrink-0">
      <Calendar
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#171717]"
        aria-hidden="true"
      />
      <select
        aria-label="Analytics date range"
        value={value}
        onChange={(e) => onChange(e.target.value as AnalyticsDateRange)}
        className="h-10 min-w-[162px] appearance-none rounded-xl border border-[#E5DBD3] bg-white pl-9.5 pr-9 text-[13px] font-semibold text-[#171717] shadow-[0_2px_8px_-4px_rgba(23,23,23,0.08)] transition-colors hover:border-[#D9C9BD] focus:border-[#F15A24] focus:outline-none focus:ring-2 focus:ring-[#FFE1D2] cursor-pointer"
      >
        {ANALYTICS_DATE_RANGE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 h-4 w-4 text-[#5F5A56]"
        aria-hidden="true"
      />
    </div>
  );
}
