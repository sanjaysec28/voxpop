import type { PollItem } from '../../types/poll';
import type { PollMoreAction } from './PollActionMenu';
import { PollRow } from './PollRow';

export interface PollListProps {
  polls: PollItem[];
  totalMatchingCount: number;
  showingAll: boolean;
  onToggleShowAll: () => void;
  onResetFilters: () => void;
  onShare: (poll: PollItem) => void;
  onAnalytics: (poll: PollItem) => void;
  onMoreAction: (poll: PollItem, action: PollMoreAction) => void;
}

export function PollList({
  polls,
  totalMatchingCount,
  showingAll,
  onToggleShowAll,
  onResetFilters,
  onShare,
  onAnalytics,
  onMoreAction,
}: PollListProps) {
  if (polls.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#EDE3DC] bg-[#FAF7F2]/60 py-14 px-6 text-center">
        <p className="text-base font-bold text-[#171717]">No polls found</p>
        <p className="mt-1 text-sm text-[#5F5A56] max-w-sm">
          Try clearing your search query or switching to another status filter tab.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-5 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-3">
        {polls.map((poll) => (
          <PollRow
            key={poll.id}
            poll={poll}
            onShare={onShare}
            onAnalytics={onAnalytics}
            onMoreAction={onMoreAction}
          />
        ))}
      </div>

      {totalMatchingCount > 4 ? (
        <div className="mt-3 flex items-center justify-between px-1">
          <p className="text-xs font-medium text-[#9CA3AF] tabular-nums">
            Showing {polls.length} of {totalMatchingCount} polls
          </p>
          <button
            type="button"
            onClick={onToggleShowAll}
            className="text-xs font-semibold text-[#F15A24] hover:text-[#DF4B16] hover:underline cursor-pointer"
          >
            {showingAll ? 'Show top 4' : `Show all ${totalMatchingCount} polls`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
