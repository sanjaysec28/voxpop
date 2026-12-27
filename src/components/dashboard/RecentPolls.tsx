import { ArrowRight, Clock } from 'lucide-react';
import type { RecentPollItem } from '../../types/dashboard';
import { PollRow } from './PollRow';

export interface RecentPollsProps {
  polls: RecentPollItem[];
  searchQuery: string;
  onClearSearch: () => void;
  onViewAll: () => void;
  onPollAction: (pollId: string, action: 'results' | 'copy' | 'toggle-status') => void;
}

export function RecentPolls({
  polls,
  searchQuery,
  onClearSearch,
  onViewAll,
  onPollAction,
}: RecentPollsProps) {
  return (
    <section
      aria-label="Recent Polls"
      className="flex h-full flex-col rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(23,23,23,0.06)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EDE3DC]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0E7] text-[#F15A24]">
            <Clock className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="text-base sm:text-[17px] font-extrabold text-[#171717] tracking-[-0.015em]">
            Recent Polls
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#F15A24] hover:text-[#DF4B16] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Poll Rows or Filtered Empty State */}
      {polls.length > 0 ? (
        <div className="mt-2 divide-y divide-[#EDE3DC]">
          {polls.map((poll) => (
            <PollRow key={poll.id} poll={poll} onAction={onPollAction} />
          ))}
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          <p className="text-sm font-bold text-[#171717]">
            No polls match &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-xs text-[#5F5A56]">
            Try searching another topic, title, or status.
          </p>
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 rounded-full border border-[#EDE3DC] bg-[#FAF7F2] px-4 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer"
          >
            Reset search
          </button>
        </div>
      )}
    </section>
  );
}
