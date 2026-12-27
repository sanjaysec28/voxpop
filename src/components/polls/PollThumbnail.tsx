import type { PollThumbnailKind } from '../../types/poll';
import { PollThumbnail as DashboardPollThumbnail } from '../dashboard/PollRow';

export interface PollThumbnailProps {
  type: PollThumbnailKind;
  className?: string;
}

export function PollThumbnail({
  type,
  className = 'h-[54px] w-[82px]',
}: PollThumbnailProps) {
  return (
    <DashboardPollThumbnail
      type={type}
      className={`${className} rounded-xl bg-[#FFF0E7] border-[#FFE1D2]/80`}
    />
  );
}
