import { ClipboardList, Plus } from 'lucide-react';

export interface MyPollsHeaderProps {
  onCreatePoll: () => void;
}

export function MyPollsHeader({ onCreatePoll }: MyPollsHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-start sm:items-center gap-4 min-w-0">
        <span className="flex h-12 w-12 sm:h-[54px] sm:w-[54px] items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE1D2]/80 text-[#F15A24] shrink-0">
          <ClipboardList className="h-6 w-6" aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h1 className="text-[1.6rem] sm:text-[1.875rem] font-extrabold tracking-[-0.03em] leading-tight text-[#171717]">
            My Polls
          </h1>
          <p className="mt-0.5 text-[13px] sm:text-[14px] text-[#5F5A56] leading-snug">
            Manage drafts, active live sessions, and archived audience polls in one organized workspace.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onCreatePoll}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 text-sm font-bold text-white whitespace-nowrap shrink-0 cursor-pointer shadow-[0_10px_22px_-6px_rgba(241,90,36,0.48)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24] self-start sm:self-auto"
      >
        <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
        <span>Create New Poll</span>
      </button>
    </div>
  );
}
