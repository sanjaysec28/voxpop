import { useEffect } from 'react';
import { BarChart3, Users, X } from 'lucide-react';
import type { AnalyticsPollPerformanceItem } from '../../types/analytics';
import { PollStatusBadge } from '../polls/PollStatusBadge';
import { PollThumbnail } from '../polls/PollThumbnail';

export interface PollAnalyticsDetailDialogProps {
  poll: AnalyticsPollPerformanceItem | null;
  onClose: () => void;
  onOpenMyPolls: () => void;
}

export function PollAnalyticsDetailDialog({
  poll,
  onClose,
  onOpenMyPolls,
}: PollAnalyticsDetailDialogProps) {
  useEffect(() => {
    if (!poll) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [poll, onClose]);

  if (!poll) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poll-analytics-detail-title"
    >
      <div className="w-full max-w-lg rounded-[24px] border border-[#EDE3DC] bg-white p-6 shadow-[0_24px_60px_-16px_rgba(23,23,23,0.28)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <PollThumbnail
              type={poll.thumbnail}
              className="h-12 w-[72px] shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <PollStatusBadge status={poll.status} />
                <span className="text-xs font-semibold text-[#5F5A56] tabular-nums">
                  {poll.votesLabel}
                </span>
              </div>
              <h2
                id="poll-analytics-detail-title"
                className="mt-1.5 text-base sm:text-lg font-extrabold text-[#171717] break-words"
              >
                {poll.question}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close poll breakdown"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#5F5A56] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-3 rounded-2xl border border-[#EDE3DC] bg-[#FAF7F2]/75 p-4">
          <div className="flex items-center justify-between text-xs font-bold text-[#5F5A56]">
            <span>Option Vote Breakdown</span>
            <span className="inline-flex items-center gap-1 text-[#16A34A]">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{poll.engagementRate}% Engagement</span>
            </span>
          </div>

          {poll.optionBreakdown.map((option) => (
            <div key={option.id} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold text-[#171717]">
                <span>{option.label}</span>
                <span className="tabular-nums text-[#5F5A56]">
                  {option.votes.toLocaleString()} votes ({option.percentage}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFE6DF]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24]"
                  style={{ width: `${option.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F5A56]">
            <Users className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
            <span>Real-time breakdown preview</span>
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenMyPolls}
              className="inline-flex min-h-[38px] items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-4 text-xs font-semibold text-[#171717] hover:bg-[#FAF7F2] cursor-pointer"
            >
              Manage in My Polls
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[38px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-5 text-xs font-semibold text-white cursor-pointer hover:brightness-105"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
