import { ChartNoAxesColumnIncreasing, Users } from 'lucide-react';
import type { CreatePollOption } from '../../types/poll';

export interface PollPreviewCardProps {
  question: string;
  options: CreatePollOption[];
}

export function PollPreviewCard({ question, options }: PollPreviewCardProps) {
  const displayQuestion = question.trim() || 'Your Question Will Appear Here?';

  return (
    <div
      data-testid="live-preview-card"
      className="relative z-10 rounded-[18px] border border-[#F5E6DC] bg-white p-4 sm:p-5 shadow-[0_14px_30px_-16px_rgba(241,90,36,0.22)]"
    >
      <div>
        <span className="inline-flex h-6.5 items-center gap-1.5 rounded-full bg-[#FEE2E2] px-2.5 text-xs font-bold text-[#DC2626] whitespace-nowrap">
          <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" aria-hidden="true" />
          <span>Live</span>
        </span>
      </div>

      <h3 className="mt-2.5 text-[17px] sm:text-[18px] font-extrabold leading-snug text-[#171717] break-words">
        {displayQuestion}
      </h3>

      <ul className="mt-3 space-y-2 max-h-[240px] overflow-y-auto pr-0.5">
        {options.map((option, index) => (
          <li
            key={option.id}
            className="flex items-center gap-2.5 rounded-xl bg-[#F3EFEF]/85 px-3.5 py-2.5 text-[13.5px] font-semibold text-[#171717]"
          >
            <span
              className="h-4 w-4 shrink-0 rounded-full border-2 border-[#6B645E]"
              aria-hidden="true"
            />
            <span className="min-w-0 break-words">
              {option.text.trim() || `Option ${index + 1}`}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between gap-2 text-xs font-semibold text-[#171717]">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-4 w-4 text-[#F15A24]" aria-hidden="true" />
          <span>0 votes</span>
        </span>
        <span className="inline-flex items-center gap-1.5 tabular-nums">
          <ChartNoAxesColumnIncreasing
            className="h-4 w-4 text-[#F15A24]"
            aria-hidden="true"
          />
          <span>0%</span>
        </span>
      </div>
    </div>
  );
}
