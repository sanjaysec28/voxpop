import type { AnalyticsPollPerformanceItem } from '../../types/analytics';
import { PollThumbnail } from '../polls/PollThumbnail';

export interface PollPerformanceRowProps {
  item: AnalyticsPollPerformanceItem;
  isSelected: boolean;
  onSelect: (item: AnalyticsPollPerformanceItem) => void;
}

export function PollPerformanceRow({
  item,
  isSelected,
  onSelect,
}: PollPerformanceRowProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-pressed={isSelected}
      className={`flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors cursor-pointer ${
        isSelected
          ? 'bg-[#FFF5EE] ring-1 ring-[#FFE1D2]'
          : 'hover:bg-[#FAF7F2]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <PollThumbnail
          type={item.thumbnail}
          className="h-[44px] w-[66px] shrink-0"
        />

        <div className="min-w-0">
          <p className="truncate text-[13.5px] font-bold text-[#171717]">
            {item.question}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#5F5A56] tabular-nums">
            {item.votesLabel}
          </p>
        </div>
      </div>

      <span className="inline-flex h-6.5 shrink-0 items-center justify-center rounded-full bg-[#EAF7E5] px-2.5 text-xs font-bold text-[#16A34A] tabular-nums">
        {item.engagementRate}%
      </span>
    </button>
  );
}
