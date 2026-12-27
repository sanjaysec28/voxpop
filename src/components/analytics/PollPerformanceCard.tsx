import { ArrowRight, Trophy } from 'lucide-react';
import type { AnalyticsPollPerformanceItem } from '../../types/analytics';
import { PollPerformanceRow } from './PollPerformanceRow';

export interface PollPerformanceCardProps {
  items: AnalyticsPollPerformanceItem[];
  selectedPollId: string | null;
  onSelectPoll: (item: AnalyticsPollPerformanceItem) => void;
  onViewAll: () => void;
  onClearSearch?: () => void;
}

export function PollPerformanceCard({
  items,
  selectedPollId,
  onSelectPoll,
  onViewAll,
  onClearSearch,
}: PollPerformanceCardProps) {
  return (
    <section
      aria-label="Poll Performance"
      className="flex h-full flex-col rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(23,23,23,0.06)]"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="h-4.5 w-4.5 text-[#F15A24]" aria-hidden="true" />
          <h2 className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
            Poll Performance
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#F15A24] hover:text-[#D94A16] transition-colors cursor-pointer"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#EDE3DC] bg-[#FAF7F2] px-4 py-8 text-center">
          <p className="text-sm font-semibold text-[#171717]">
            No matching polls found
          </p>
          <p className="mt-1 text-xs text-[#5F5A56]">
            Try adjusting your topbar search query.
          </p>
          {onClearSearch ? (
            <button
              type="button"
              onClick={onClearSearch}
              className="mt-3 rounded-full bg-[#FFE4D3] px-4 py-1.5 text-xs font-semibold text-[#F15A24] hover:bg-[#FFD8C0] cursor-pointer"
            >
              Clear Search
            </button>
          ) : null}
        </div>
      ) : (
        <div className="mt-3 flex-1 divide-y divide-[#EDE3DC]/70">
          {items.map((item) => (
            <div key={item.id} className="py-1 first:pt-0 last:pb-0">
              <PollPerformanceRow
                item={item}
                isSelected={selectedPollId === item.id}
                onSelect={onSelectPoll}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
