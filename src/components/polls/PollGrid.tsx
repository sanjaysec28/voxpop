import {
  Calendar,
  ChartNoAxesColumnIncreasing,
  Share2,
  Users,
} from 'lucide-react';
import type { PollItem } from '../../types/poll';
import { PollThumbnail } from './PollThumbnail';
import { PollStatusBadge } from './PollStatusBadge';
import { PollActionMenu, type PollMoreAction } from './PollActionMenu';

export interface PollGridProps {
  polls: PollItem[];
  onResetFilters: () => void;
  onShare: (poll: PollItem) => void;
  onAnalytics: (poll: PollItem) => void;
  onMoreAction: (poll: PollItem, action: PollMoreAction) => void;
}

export function PollGrid({
  polls,
  onResetFilters,
  onShare,
  onAnalytics,
  onMoreAction,
}: PollGridProps) {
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {polls.map((poll) => (
        <article
          key={poll.id}
          className="flex flex-col justify-between rounded-2xl border border-[#EDE3DC] bg-white p-4 transition-all duration-150 hover:border-[#FFD4B8] hover:bg-[#FFFBF8] hover:shadow-[0_10px_24px_-12px_rgba(241,90,36,0.16)]"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <PollThumbnail type={poll.thumbnail} className="h-[52px] w-[76px]" />
              <PollStatusBadge status={poll.status} />
            </div>

            <h3 className="mt-3.5 text-[15px] font-bold text-[#171717] leading-snug">
              {poll.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5F5A56]">
              <Calendar className="h-3.5 w-3.5 text-[#F15A24] shrink-0" aria-hidden="true" />
              <span>{poll.createdAtLabel}</span>
            </p>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#EDE3DC] flex items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] tabular-nums">
                <Users className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                <span>{poll.votesLabel}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#171717] tabular-nums">
                <ChartNoAxesColumnIncreasing
                  className="h-4 w-4 text-[#F15A24]"
                  aria-hidden="true"
                />
                <span>{poll.engagementRate}%</span>
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onShare(poll)}
                aria-label={`Share ${poll.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onAnalytics(poll)}
                aria-label={`View analytics for ${poll.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer"
              >
                <ChartNoAxesColumnIncreasing className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <PollActionMenu poll={poll} onAction={onMoreAction} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
