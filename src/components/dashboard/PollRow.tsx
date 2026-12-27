import { useEffect, useRef, useState } from 'react';
import { MoreHorizontal } from 'lucide-react';
import type { PollThumbnailType, RecentPollItem } from '../../types/dashboard';
import { PollStatusBadge } from './PollStatusBadge';

export function PollThumbnail({
  type,
  className = 'h-11 w-[62px]',
}: {
  type: PollThumbnailType;
  className?: string;
}) {
  if (type === 'laptop') {
    return (
      <div className={`flex ${className} items-center justify-center rounded-xl bg-[#FAF0E7] border border-[#EDE3DC] shrink-0`}>
        <svg className="h-7 w-9 sm:h-8 sm:w-10" viewBox="0 0 44 32" fill="none" aria-hidden="true">
          {/* Laptop screen with purple UI */}
          <rect x="7" y="4" width="30" height="18" rx="2.5" fill="#D6D3D1" />
          <rect x="9" y="6" width="26" height="14" rx="1.5" fill="#7C3AED" />
          <path d="M13 11H24" stroke="#DDD6FE" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13 14.5H29" stroke="#C4B5FD" strokeWidth="1.6" strokeLinecap="round" />
          {/* Base */}
          <path d="M4 22.5H40L37 26.5H7L4 22.5Z" fill="#A8A29E" />
        </svg>
      </div>
    );
  }

  if (type === 'calendar') {
    return (
      <div className={`flex ${className} items-center justify-center rounded-xl bg-[#FAF0E7] border border-[#EDE3DC] shrink-0`}>
        <svg className="h-7 w-8 sm:h-8 sm:w-9" viewBox="0 0 36 32" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="24" height="21" rx="3.5" fill="#FFFFFF" stroke="#F15A24" strokeWidth="1.8" />
          <path d="M6 12H30" stroke="#F15A24" strokeWidth="1.8" />
          <rect x="11" y="3.5" width="2.5" height="5" rx="1.2" fill="#F15A24" />
          <rect x="22.5" y="3.5" width="2.5" height="5" rx="1.2" fill="#F15A24" />
          <circle cx="13" cy="17" r="1.4" fill="#FF6A1A" />
          <circle cx="18" cy="17" r="1.4" fill="#FF6A1A" />
          <circle cx="23" cy="17" r="1.4" fill="#FFE1D2" />
          <circle cx="13" cy="22" r="1.4" fill="#FFE1D2" />
          <circle cx="18" cy="22" r="1.4" fill="#FF6A1A" />
        </svg>
      </div>
    );
  }

  if (type === 'rocket') {
    return (
      <div className={`flex ${className} items-center justify-center rounded-xl bg-[#FAF0E7] border border-[#EDE3DC] shrink-0`}>
        <svg className="h-7 w-8 sm:h-8 sm:w-9" viewBox="0 0 36 32" fill="none" aria-hidden="true">
          <path
            d="M23.5 6.5C19 7 15 10.5 13 15L18.5 20.5C23 18.5 26.5 14.5 27 10L23.5 6.5Z"
            fill="#FF7D3B"
          />
          <path d="M13 15L9 16.5L11.5 19.5L13 15Z" fill="#F15A24" />
          <path d="M18.5 20.5L17 24.5L14 22L18.5 20.5Z" fill="#F15A24" />
          <circle cx="20.5" cy="13" r="2.2" fill="#FFFFFF" />
          <path d="M9.5 22.5L12.5 19.5" stroke="#FF9B54" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`flex ${className} items-center justify-center rounded-xl bg-[#FAF0E7] border border-[#EDE3DC] shrink-0`}>
      <svg className="h-7 w-8 sm:h-8 sm:w-9" viewBox="0 0 36 32" fill="none" aria-hidden="true">
        <path d="M10 11H24V19C24 22.8 20.9 26 17 26C13.1 26 10 22.8 10 19V11Z" fill="#EA7B3C" />
        <path
          d="M24 13.5H26.2C27.7 13.5 28.8 14.6 28.8 16.1C28.8 17.6 27.7 18.7 26.2 18.7H24"
          stroke="#EA7B3C"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <ellipse cx="17" cy="11" rx="7" ry="2.2" fill="#7C2D12" opacity="0.7" />
        <path d="M14 7.5C14 6.5 15 6 15 5" stroke="#F15A24" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 7.5C19 6.5 20 6 20 5" stroke="#F15A24" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export interface PollRowProps {
  poll: RecentPollItem;
  onAction: (pollId: string, action: 'results' | 'copy' | 'toggle-status') => void;
}

export function PollRow({ poll, onAction }: PollRowProps) {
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
    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 py-3.5 first:pt-2 last:pb-1">
      {/* Left: Thumbnail + Title & Timestamp */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <PollThumbnail type={poll.thumbnail} />
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#171717] truncate">{poll.title}</p>
          <p className="mt-0.5 text-xs font-medium text-[#5F5A56] truncate">
            {poll.createdAtLabel}
          </p>
        </div>
      </div>

      {/* Right: Status Badge + Votes + Three-dot Menu */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0 ml-auto">
        <PollStatusBadge status={poll.status} />

        <span className="w-[82px] text-right text-xs sm:text-[13px] font-semibold text-[#171717] tabular-nums whitespace-nowrap">
          {poll.votesLabel}
        </span>

        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={`Actions for ${poll.title}`}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#5F5A56] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          {menuOpen ? (
            <div
              role="menu"
              className="absolute right-0 mt-1.5 w-44 rounded-xl border border-[#EDE3DC] bg-white p-1 shadow-[0_14px_30px_-8px_rgba(23,23,23,0.14)] z-40"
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
