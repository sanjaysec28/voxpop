import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, FileText, X } from 'lucide-react';
import type { CreatePollPayload } from '../../types/poll';

export interface PollSuccessDialogProps {
  submission: CreatePollPayload | null;
  onClose: () => void;
  onViewMyPolls: () => void;
  onCreateAnother: () => void;
}

export function PollSuccessDialog({
  submission,
  onClose,
  onViewMyPolls,
  onCreateAnother,
}: PollSuccessDialogProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [submission]);

  useEffect(() => {
    if (!submission) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [submission, onClose]);

  if (!submission) return null;

  const isDraft = submission.status === 'Draft';

  const handleCopyShareUrl = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(submission.shareUrl).catch(() => {});
    }
    setCopied(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poll-success-dialog-title"
    >
      <div className="w-full max-w-md rounded-[24px] border border-[#EDE3DC] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(23,23,23,0.28)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E7] text-[#F15A24]">
              {isDraft ? (
                <FileText className="h-5 w-5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2
                id="poll-success-dialog-title"
                className="text-lg font-extrabold text-[#171717]"
              >
                {isDraft ? 'Draft Saved!' : 'Poll Published!'}
              </h2>
              <p className="text-xs font-medium text-[#5F5A56]">
                {isDraft
                  ? 'Your draft is stored in My Polls so you can finish it anytime.'
                  : 'Your live poll is ready to collect real-time audience votes.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation dialog"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5F5A56] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#EDE3DC] bg-[#FAF7F2] p-3.5">
          <p className="text-sm font-bold text-[#171717] break-words">
            {submission.question}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[11.5px] font-semibold text-[#5F5A56]">
            <span className="rounded-full bg-white px-2.5 py-0.5 border border-[#EDE3DC]">
              {submission.options.length} options
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 border border-[#EDE3DC]">
              {submission.settings.duration}
            </span>
            <span className="rounded-full bg-white px-2.5 py-0.5 border border-[#EDE3DC]">
              {submission.settings.resultVisibility}
            </span>
          </div>
        </div>

        {!isDraft ? (
          <div className="mt-4">
            <label
              htmlFor="generated-share-link-input"
              className="block text-xs font-bold text-[#5F5A56]"
            >
              Shareable Poll Link
            </label>
            <div className="mt-1.5 flex items-center gap-2">
              <input
                id="generated-share-link-input"
                type="text"
                readOnly
                value={submission.shareUrl}
                className="h-10 min-w-0 flex-1 rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-3 text-xs font-semibold text-[#171717]"
              />
              <button
                type="button"
                onClick={handleCopyShareUrl}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-3.5 text-xs font-bold text-white cursor-pointer hover:brightness-105"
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
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCreateAnother}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-4 text-xs sm:text-sm font-semibold text-[#171717] hover:bg-[#FAF7F2] cursor-pointer"
          >
            Create Another
          </button>
          <button
            type="button"
            onClick={onViewMyPolls}
            className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-5 text-xs sm:text-sm font-semibold text-white cursor-pointer shadow-[0_8px_18px_-6px_rgba(241,90,36,0.45)] hover:brightness-105"
          >
            View in My Polls
          </button>
        </div>
      </div>
    </div>
  );
}
