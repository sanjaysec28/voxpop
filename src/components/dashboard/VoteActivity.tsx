import { useEffect, useRef, useState } from 'react';
import { Activity, ArrowUp, ChevronDown } from 'lucide-react';
import { VOTE_ACTIVITY_BY_RANGE } from '../../data/dashboardData';
import type { ActivityTimeRange } from '../../types/dashboard';
import { VoteActivityChart } from './VoteActivityChart';

const RANGE_OPTIONS: { value: ActivityTimeRange; label: string }[] = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '14d', label: 'Last 14 Days' },
  { value: '30d', label: 'Last 30 Days' },
];

export function VoteActivity() {
  const [range, setRange] = useState<ActivityTimeRange>('7d');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const series = VOTE_ACTIVITY_BY_RANGE[range];

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  return (
    <section
      aria-label="Vote Activity"
      className="flex h-full flex-col justify-between rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(23,23,23,0.06)]"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EDE3DC]">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#F15A24]" aria-hidden="true" />
            <h2 className="text-base sm:text-[17px] font-extrabold text-[#171717] tracking-[-0.015em]">
              Vote Activity
            </h2>
          </div>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EDE3DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{series.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#5F5A56] transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen ? (
              <div
                role="listbox"
                className="absolute right-0 mt-1.5 w-36 rounded-xl border border-[#EDE3DC] bg-white p-1 shadow-[0_14px_30px_-8px_rgba(23,23,23,0.14)] z-40"
              >
                {RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={opt.value === range}
                    onClick={() => {
                      setRange(opt.value);
                      setDropdownOpen(false);
                    }}
                    className={[
                      'flex w-full items-center rounded-lg px-2.5 py-1.5 text-xs font-semibold text-left cursor-pointer',
                      opt.value === range
                        ? 'bg-[#FFF0E7] text-[#F15A24]'
                        : 'text-[#171717] hover:bg-[#FAF7F2]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Big Metric Row */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[1.875rem] sm:text-[2.125rem] font-extrabold text-[#171717] tracking-[-0.03em] leading-none tabular-nums">
              {series.totalVotesLabel}
            </p>
            <p className="mt-1 text-xs font-medium text-[#5F5A56]">Total Votes</p>
          </div>

          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E9F9EE] px-2.5 py-1 text-[11px] font-bold text-[#15803D] tabular-nums">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
            <span>{series.growthLabel}</span>
          </span>
        </div>
      </div>

      {/* Line/Area Chart */}
      <div className="mt-4">
        <VoteActivityChart points={series.points} />
      </div>
    </section>
  );
}
