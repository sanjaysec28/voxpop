import { Compass } from 'lucide-react';
import type { PublicPollItem } from '../../types/explore';
import { PollCard } from './PollCard';

export interface PollGridProps {
  polls: PublicPollItem[];
  bookmarkedIds: string[];
  onToggleBookmark: (pollId: string) => void;
  onOpenPoll: (poll: PublicPollItem) => void;
  onResetFilters: () => void;
}

export function PollGrid({
  polls,
  bookmarkedIds,
  onToggleBookmark,
  onOpenPoll,
  onResetFilters,
}: PollGridProps) {
  if (polls.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[22px] border border-dashed border-[#EDE3DC] bg-white px-6 py-12 text-center shadow-[0_8px_24px_-12px_rgba(23,23,23,0.05)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E7] text-[#FF5A0A]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-3.5 text-base font-bold text-[#171717]">
          No public polls match these filters
        </h3>
        <p className="mt-1 max-w-sm text-sm text-[#5F5A56]">
          Try switching discovery chips, selecting All Categories, or clearing your search query.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F04400] px-5 text-xs font-bold text-white cursor-pointer hover:brightness-105"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div
      data-testid="explore-polls-grid"
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4.5"
    >
      {polls.map((poll) => (
        <PollCard
          key={poll.id}
          poll={poll}
          bookmarked={bookmarkedIds.includes(poll.id)}
          onToggleBookmark={onToggleBookmark}
          onOpenPoll={onOpenPoll}
        />
      ))}
    </div>
  );
}
