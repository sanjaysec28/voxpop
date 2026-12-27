import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Clock,
} from 'lucide-react';
import type { ExploreCardTheme, PublicPollItem } from '../../types/explore';
import { BookmarkButton } from './BookmarkButton';
import { CategoryBadge } from './CategoryBadge';
import { PollTopicIllustration } from './PollTopicIllustration';

export interface PollCardProps {
  poll: PublicPollItem;
  bookmarked: boolean;
  onToggleBookmark: (pollId: string) => void;
  onOpenPoll: (poll: PublicPollItem) => void;
}

const CARD_PASTEL_SURFACE: Record<ExploreCardTheme, string> = {
  lavender: 'from-[#F9F6FF] via-[#F3ECFF] to-[#EAE0FF]',
  peach: 'from-[#FFF9F4] via-[#FFF0E4] to-[#FFE1CE]',
  'light-purple': 'from-[#FBF7FF] via-[#F3EBFF] to-[#E8DEFF]',
  'warm-cream': 'from-[#FFFDF7] via-[#FFF6E5] to-[#FFECCB]',
  'pastel-blue': 'from-[#F6FAFF] via-[#EAF3FF] to-[#DCEBFF]',
  'lavender-pink': 'from-[#FDF7FF] via-[#F6EBFF] to-[#EEDDFF]',
};

export function PollCard({
  poll,
  bookmarked,
  onToggleBookmark,
  onOpenPoll,
}: PollCardProps) {
  const pastelGradient = CARD_PASTEL_SURFACE[poll.theme];

  return (
    <article
      className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#EDE3DC] bg-white shadow-[0_10px_28px_-14px_rgba(23,23,23,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_rgba(255,90,10,0.18)]"
    >
      {/* Top pastel showcase region */}
      <div
        onClick={() => onOpenPoll(poll)}
        className={`relative cursor-pointer bg-gradient-to-br ${pastelGradient} px-4.5 pt-4 pb-3.5 sm:px-5 sm:pt-4.5`}
      >
        <div className="flex items-center justify-between gap-2">
          <CategoryBadge variant={poll.badge} />
          <BookmarkButton
            bookmarked={bookmarked}
            pollQuestion={poll.question}
            onToggle={() => onToggleBookmark(poll.id)}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 min-h-[96px]">
          <h3 className="flex-1 min-w-0 text-[16.5px] sm:text-[17.5px] font-extrabold leading-[1.26] tracking-[-0.015em] text-[#171717]">
            {poll.question}
          </h3>

          <div className="shrink-0 transition-transform duration-200 group-hover:scale-105">
            <PollTopicIllustration kind={poll.illustration} />
          </div>
        </div>
      </div>

      {/* Bottom white metadata & Vote Now action */}
      <div className="flex flex-col bg-white px-4.5 py-3.5 sm:px-5">
        <div className="flex items-center gap-4 text-[12.5px] font-bold text-[#171717]">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <ChartNoAxesColumnIncreasing
              className="h-4 w-4 text-[#FF5A0A]"
              aria-hidden="true"
            />
            <span>{poll.votesCount.toLocaleString()} votes</span>
          </span>

          <span className="inline-flex items-center gap-1.5 text-[#5F5A56] font-semibold">
            <ClipboardList className="h-4 w-4 text-[#77716D]" aria-hidden="true" />
            <span>{poll.optionsCount} options</span>
          </span>
        </div>

        <div className="my-3 border-t border-[#F2E5DC]" role="separator" />

        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              poll.isUrgentEnding ? 'text-[#DC2626]' : 'text-[#5F5A56]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{poll.endsInLabel}</span>
          </span>

          <button
            type="button"
            onClick={() => onOpenPoll(poll)}
            aria-label={`Vote Now on ${poll.question}`}
            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F04400] px-4 text-xs font-bold text-white whitespace-nowrap cursor-pointer shadow-[0_8px_16px_-6px_rgba(240,68,0,0.48)] transition-all hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A0A]"
          >
            <span>Vote Now</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
