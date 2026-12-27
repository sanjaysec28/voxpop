import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Copy,
  MoreHorizontal,
  Pencil,
  Power,
  Trash2,
} from 'lucide-react';
import type { PollItem } from '../../types/poll';

export type PollMoreAction =
  | 'edit'
  | 'copy'
  | 'results'
  | 'toggle-status'
  | 'delete';

export interface PollActionMenuProps {
  poll: PollItem;
  onAction: (poll: PollItem, action: PollMoreAction) => void;
}

export function PollActionMenu({ poll, onAction }: PollActionMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`More options for ${poll.title}`}
        aria-expanded={open}
        aria-haspopup="menu"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:border-[#FFD4B8] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 w-48 rounded-xl border border-[#EDE3DC] bg-white p-1.5 shadow-[0_16px_34px_-10px_rgba(23,23,23,0.16)] z-40"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onAction(poll, 'edit');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer text-left"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Poll</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onAction(poll, 'copy');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer text-left"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onAction(poll, 'results');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer text-left"
          >
            <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Results</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onAction(poll, 'toggle-status');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#5F5A56] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer text-left"
          >
            <Power className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {poll.status === 'Closed'
                ? 'Reopen Poll'
                : poll.status === 'Draft'
                  ? 'Publish Poll'
                  : 'Close Poll'}
            </span>
          </button>

          <div className="my-1 border-t border-[#EDE3DC]" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onAction(poll, 'delete');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2]/70 cursor-pointer text-left"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Delete Poll</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
