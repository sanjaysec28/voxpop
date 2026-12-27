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

export interface PollRowProps {
  poll: PollItem;
  onShare: (poll: PollItem) => void;
  onAnalytics: (poll: PollItem) => void;
  onMoreAction: (poll: PollItem, action: PollMoreAction) => void;
}

export function PollRow({
  poll,
  onShare,
  onAnalytics,
  onMoreAction,
}: PollRowProps) {
  return (
    <article className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 rounded-2xl border border-[#EDE3DC] bg-white px-4 py-3.5 transition-all duration-150 hover:border-[#FFD4B8] hover:bg-[#FFFBF8]">
      {/* Left: Thumbnail + Title & Created Timestamp */}
      <div className="flex items-center gap-4 min-w-0 flex-1 basis-[260px]">
        <PollThumbnail type={poll.thumbnail} className="h-[54px] w-[82px]" />

        <div className="min-w-0">
          <h3 className="text-[15px] font-bold text-[#171717] tracking-[-0.01em] truncate">
            {poll.title}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#5F5A56] whitespace-nowrap">
            <Calendar className="h-3.5 w-3.5 text-[#F15A24] shrink-0" aria-hidden="true" />
            <span>{poll.createdAtLabel}</span>
          </p>
        </div>
      </div>

      {/* Middle-Right Columns: Status + Votes + Engagement + Action Icon Buttons */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-4 xl:gap-7 w-full lg:w-auto shrink-0">
        {/* Status Pill Column */}
        <div className="w-[82px] flex items-center">
          <PollStatusBadge status={poll.status} />
        </div>

        {/* Votes Column */}
        <div className="w-[118px] flex items-center gap-2 shrink-0">
          <Users className="h-[18px] w-[18px] text-[#F15A24] shrink-0" aria-hidden="true" />
          <span className="text-[13.5px] font-semibold text-[#171717] tabular-nums whitespace-nowrap">
            {poll.votesLabel}
          </span>
        </div>

        {/* Engagement Column */}
        <div className="w-[108px] flex items-center gap-2 shrink-0">
          <ChartNoAxesColumnIncreasing
            className="h-[18px] w-[18px] text-[#F15A24] shrink-0"
            aria-hidden="true"
          />
          <div className="leading-tight">
            <p className="text-[13.5px] font-bold text-[#171717] tabular-nums">
              {poll.engagementRate}%
            </p>
            <p className="text-[11px] font-medium text-[#5F5A56]">Engagement</p>
          </div>
        </div>

        {/* Action Icon Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onShare(poll)}
            aria-label={`Share ${poll.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:border-[#FFD4B8] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <Share2 className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onAnalytics(poll)}
            aria-label={`View analytics for ${poll.title}`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:border-[#FFD4B8] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <ChartNoAxesColumnIncreasing className="h-4 w-4" aria-hidden="true" />
          </button>

          <PollActionMenu poll={poll} onAction={onMoreAction} />
        </div>
      </div>
    </article>
  );
}
