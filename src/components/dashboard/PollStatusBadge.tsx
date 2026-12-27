import type { PollStatus } from '../../types/dashboard';

export interface PollStatusBadgeProps {
  status: PollStatus;
}

export function PollStatusBadge({ status }: PollStatusBadgeProps) {
  if (status === 'Live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEE2E2] px-2.5 py-1 text-[11px] font-bold text-[#DC2626] whitespace-nowrap shrink-0">
        <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
        <span>Live</span>
      </span>
    );
  }

  if (status === 'Active') {
    return (
      <span className="inline-flex items-center rounded-full bg-[#E9F9EE] px-2.5 py-1 text-[11px] font-bold text-[#15803D] whitespace-nowrap shrink-0">
        Active
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-full bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-bold text-[#171717]/80 whitespace-nowrap shrink-0">
      Closed
    </span>
  );
}
