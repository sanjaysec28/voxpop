import type { ManagedPollStatus } from '../../types/poll';

export interface PollStatusBadgeProps {
  status: ManagedPollStatus;
}

export function PollStatusBadge({ status }: PollStatusBadgeProps) {
  if (status === 'Live') {
    return (
      <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#EF4444] px-3 text-xs font-bold text-white whitespace-nowrap shrink-0">
        <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
        <span>Live</span>
      </span>
    );
  }

  if (status === 'Active') {
    return (
      <span className="inline-flex h-7 items-center rounded-full bg-[#E6F7EC] px-3 text-xs font-bold text-[#15803D] whitespace-nowrap shrink-0">
        Active
      </span>
    );
  }

  if (status === 'Draft') {
    return (
      <span className="inline-flex h-7 items-center rounded-full bg-[#FEF3C7] px-3 text-xs font-bold text-[#B45309] whitespace-nowrap shrink-0">
        Draft
      </span>
    );
  }

  return (
    <span className="inline-flex h-7 items-center rounded-full bg-[#EFEFF2] px-3 text-xs font-bold text-[#4B5563] whitespace-nowrap shrink-0">
      Closed
    </span>
  );
}
