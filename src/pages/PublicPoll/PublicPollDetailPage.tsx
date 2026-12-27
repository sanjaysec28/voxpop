import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Send,
  Users,
} from 'lucide-react';
import type { PublicPollItem } from '../../types/explore';
import { computePublicOptionShares } from '../../utils/explorePollsHelpers';
import { CategoryBadge } from '../../components/explore/CategoryBadge';
import { PollTopicIllustration } from '../../components/explore/PollTopicIllustration';

export interface PublicPollDetailPageProps {
  poll: PublicPollItem;
  votedOptionId: string | null;
  onSubmitVote: (pollId: string, optionId: string) => void;
  onBackToExplore: () => void;
}

export function PublicPollDetailPage({
  poll,
  votedOptionId,
  onSubmitVote,
  onBackToExplore,
}: PublicPollDetailPageProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    votedOptionId,
  );
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const hasVoted = Boolean(votedOptionId);
  const optionShares = useMemo(
    () => computePublicOptionShares(poll.options),
    [poll.options],
  );

  const shareUrl = useMemo(() => {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://voxpop.live';
    return `${origin}/poll/${poll.shareSlug}`;
  }, [poll.shareSlug]);

  const handleCopyShareUrl = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleVoteSubmit = () => {
    if (hasVoted || poll.status === 'Closed') return;
    if (!selectedOptionId) {
      setValidationError('Please select an answer option before submitting your vote.');
      return;
    }
    setValidationError(null);
    onSubmitVote(poll.id, selectedOptionId);
  };

  return (
    <section
      aria-label="Public poll voting detail"
      className="rounded-[24px] border border-[#EDE3DC] bg-white p-5 sm:p-8 shadow-[0_14px_34px_-16px_rgba(23,23,23,0.08)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToExplore}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#EDE3DC] bg-[#FAF7F2] px-4 text-xs sm:text-sm font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F04400] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Explore Polls</span>
        </button>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#EDE3DC] bg-white px-4 text-xs font-semibold text-[#171717] hover:border-[#FF5A0A] hover:text-[#FF5A0A] transition-colors cursor-pointer"
        >
          {copiedLink ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Public Link</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <CategoryBadge variant={poll.badge} />
            <span className="rounded-full border border-[#EDE3DC] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#5F5A56]">
              {poll.category}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                poll.isUrgentEnding ? 'text-[#DC2626]' : 'text-[#5F5A56]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{poll.endsInLabel}</span>
            </span>
          </div>

          <h1 className="mt-3 text-2xl sm:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#171717]">
            {poll.question}
          </h1>

          <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#5F5A56]">
            {poll.description}
          </p>

          <div
            role="radiogroup"
            aria-label="Poll answer options"
            className="mt-6 space-y-3"
          >
            {optionShares.map((option) => {
              const isSelected = selectedOptionId === option.id;
              const isVotedChoice = votedOptionId === option.id;

              if (hasVoted || poll.status === 'Closed') {
                return (
                  <div
                    key={option.id}
                    className={`relative overflow-hidden rounded-2xl border px-4 py-3.5 transition-all ${
                      isVotedChoice
                        ? 'border-[#FF5A0A] bg-[#FFF8F3]'
                        : 'border-[#EDE3DC] bg-[#FAF7F2]/60'
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 bg-[#FFE3D0]/55 transition-all duration-500"
                      style={{ width: `${option.percentage}%` }}
                      aria-hidden="true"
                    />
                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-[#171717]">
                        {isVotedChoice ? (
                          <CheckCircle2
                            className="h-4.5 w-4.5 text-[#FF5A0A] shrink-0"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{option.text}</span>
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-[#171717] tabular-nums">
                        {option.percentage}%{' '}
                        <span className="font-medium text-[#5F5A56]">
                          ({option.votes.toLocaleString()})
                        </span>
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setSelectedOptionId(option.id);
                    setValidationError(null);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#FF5A0A] bg-[#FFF4EC] ring-2 ring-[#FFE3D0]'
                      : 'border-[#EDE3DC] bg-[#FAF7F2]/70 hover:border-[#F5CBB5] hover:bg-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected
                          ? 'border-[#FF5A0A]'
                          : 'border-[#9CA3AF]'
                      }`}
                    >
                      {isSelected ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A0A]" />
                      ) : null}
                    </span>
                    <span className="text-sm font-bold text-[#171717]">
                      {option.text}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {validationError ? (
            <p role="alert" className="mt-2.5 text-xs font-semibold text-[#DC2626]">
              {validationError}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2E5DC] pt-5">
            <div className="flex items-center gap-4 text-xs sm:text-sm font-semibold text-[#5F5A56]">
              <span className="inline-flex items-center gap-1.5 text-[#171717] font-bold tabular-nums">
                <Users className="h-4 w-4 text-[#FF5A0A]" aria-hidden="true" />
                <span>{poll.votesCount.toLocaleString()} total votes</span>
              </span>
              <span>Status: {poll.status}</span>
            </div>

            {hasVoted ? (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7E5] px-4 py-2 text-xs font-bold text-[#16A34A]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Vote recorded for this browser</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleVoteSubmit}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F04400] px-6 text-sm font-bold text-white cursor-pointer shadow-[0_10px_22px_-6px_rgba(240,68,0,0.48)] hover:brightness-105"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Vote</span>
              </button>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 rounded-[20px] border border-[#FFE3D0] bg-gradient-to-br from-[#FFF9F4] to-[#FFE8D8] p-5 space-y-4">
          <div className="flex items-center justify-center py-2">
            <PollTopicIllustration kind={poll.illustration} />
          </div>

          <div className="rounded-2xl bg-white/85 p-4 border border-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#77716D]">
              Poll Creator
            </p>
            <p className="mt-1 text-sm font-extrabold text-[#171717]">
              {poll.creatorName}
            </p>
            <p className="text-xs font-medium text-[#5F5A56]">{poll.creatorRole}</p>
          </div>

          <div className="rounded-2xl bg-white/85 p-4 border border-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#77716D]">
              Public Share Link
            </p>
            <p className="mt-1 truncate text-xs font-semibold text-[#171717]">
              {shareUrl}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
