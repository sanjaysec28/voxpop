import { useEffect, useState } from 'react';
import { Check, Copy, Link2, Trash2, X } from 'lucide-react';
import type { PollItem } from '../../types/poll';
import { buildPollShareUrl } from '../../utils/pollsHelpers';

export interface SharePollDialogProps {
  poll: PollItem | null;
  onClose: () => void;
}

export function SharePollDialog({ poll, onClose }: SharePollDialogProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!poll) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [poll, onClose]);

  if (!poll) return null;

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://voxpop.live';
  const shareUrl = buildPollShareUrl(origin, poll);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopied(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-poll-dialog-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171717]/25 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#EDE3DC] bg-white p-6 shadow-[0_24px_48px_-12px_rgba(23,23,23,0.18)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E7] text-[#F15A24] shrink-0">
              <Link2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="share-poll-dialog-title"
                className="text-lg font-extrabold text-[#171717] tracking-[-0.02em]"
              >
                Share Poll
              </h2>
              <p className="text-xs font-medium text-[#5F5A56] truncate max-w-[260px]">
                {poll.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <label
            htmlFor="share-poll-url"
            className="block text-xs font-semibold text-[#5F5A56]"
          >
            Public Poll Link
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              id="share-poll-url"
              type="text"
              readOnly
              value={shareUrl}
              className="h-11 flex-1 rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-3.5 text-xs font-medium text-[#171717] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-4 text-xs font-bold text-white cursor-pointer shadow-[0_8px_18px_-6px_rgba(241,90,36,0.45)] hover:brightness-105 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface DeletePollDialogProps {
  poll: PollItem | null;
  onCancel: () => void;
  onConfirm: (pollId: string) => void;
}

export function DeletePollDialog({
  poll,
  onCancel,
  onConfirm,
}: DeletePollDialogProps) {
  useEffect(() => {
    if (!poll) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [poll, onCancel]);

  if (!poll) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-poll-dialog-title"
    >
      <div
        onClick={onCancel}
        className="fixed inset-0 bg-[#171717]/25 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#EDE3DC] bg-white p-6 shadow-[0_24px_48px_-12px_rgba(23,23,23,0.18)]">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEE2E2] text-[#DC2626] shrink-0">
            <Trash2 className="h-5 w-5" aria-hidden="true" />
          </span>

          <div>
            <h2
              id="delete-poll-dialog-title"
              className="text-lg font-extrabold text-[#171717] tracking-[-0.02em]"
            >
              Delete Poll?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5F5A56]">
              Remove &ldquo;{poll.title}&rdquo; from your workspace? This removes it from your current list view.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-5 text-xs font-semibold text-[#171717] hover:bg-[#FAF7F2] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(poll.id)}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#DC2626] px-5 text-xs font-bold text-white hover:bg-[#B91C1C] cursor-pointer"
          >
            Delete Poll
          </button>
        </div>
      </div>
    </div>
  );
}
