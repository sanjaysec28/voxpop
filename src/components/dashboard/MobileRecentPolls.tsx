import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, MoreHorizontal } from 'lucide-react';
import type { RecentPollItem } from '../../types/dashboard';
import { PollStatusBadge } from './PollStatusBadge';
import { PollThumbnail } from './PollRow';

export interface MobileRecentPollsProps {
  polls: RecentPollItem[];
  onViewAll: () => void;
  onPollAction: (pollId: string, action: 'results' | 'copy' | 'toggle-status') => void;
}

function MobilePollRowItem({
  poll,
  onAction,
}: {
  poll: RecentPollItem;
  onAction: (pollId: string, action: 'results' | 'copy' | 'toggle-status') => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  return (
    <div className="flex items-center justify-between gap-2.5 py-3 first:pt-2.5 last:pb-1">
      {/* Left: Compact Thumbnail + Full Readable Title & Created Timestamp */}
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <PollThumbnail type={poll.thumbnail} className="h-10 w-[44px] min-[390px]:w-[48px]" />
        <div className="min-w-0 flex-1">
          <p className="text-[12.5px] min-[390px]:text-[13px] font-bold leading-[1.3] text-[#171717]">
            {poll.title}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-[#5F5A56] whitespace-nowrap">
            {poll.createdAtLabel}
          </p>
        </div>
      </div>

      {/* Right: Stacked Status Badge + Vote Count + 3-dot Menu */}
      <div className="flex items-center gap-1 min-[390px]:gap-1.5 shrink-0">
        <div className="flex flex-col items-end gap-1">
          <PollStatusBadge status={poll.status} />
          <span className="text-[11px] min-[390px]:text-[11.5px] font-semibold text-[#171717] tabular-nums whitespace-nowrap">
            {poll.votesLabel}
          </span>
        </div>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={`Actions for ${poll.title}`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex h-8 w-7 items-center justify-center rounded-lg text-[#5F5A56] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          {menuOpen ? (
            <div
              role="menu"
              className="absolute right-0 mt-1.5 w-44 rounded-xl border border-[#EDE3DC] bg-white p-1 shadow-[0_14px_30px_-8px_rgba(23,23,23,0.16)] z-40"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onAction(poll.id, 'results');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer text-left"
              >
                View Live Results
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onAction(poll.id, 'copy');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer text-left"
              >
                Copy Share Link
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onAction(poll.id, 'toggle-status');
                  setMenuOpen(false);
                }}
                className="flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-[#5F5A56] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer text-left"
              >
                {poll.status === 'Closed' ? 'Reopen Poll' : 'Close Poll'}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function MobileRecentPolls({
  polls,
  onViewAll,
  onPollAction,
}: MobileRecentPollsProps) {
  return (
    <section
      aria-label="Mobile recent polls"
      className="rounded-[20px] border border-[#EDE3DC] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(23,23,23,0.06)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EDE3DC]">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF0E7] text-[#F15A24]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <h2 className="text-[15px] font-extrabold text-[#171717] tracking-[-0.015em]">
            Recent Polls
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F15A24] hover:text-[#DF4B16] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Poll Rows */}
      <div className="divide-y divide-[#EDE3DC]">
        {polls.map((poll) => (
          <MobilePollRowItem key={poll.id} poll={poll} onAction={onPollAction} />
        ))}
      </div>
    </section>
  );
}
