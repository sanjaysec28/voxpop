import { ChartNoAxesColumnIncreasing, ChevronDown } from 'lucide-react';
import { POLL_RESULT_VISIBILITY_OPTIONS } from '../../data/pollDefaults';
import type { PollResultVisibility } from '../../types/poll';
import { PollSettingRow } from './PollSettingRow';

export interface ResultVisibilitySelectProps {
  value: PollResultVisibility;
  onChange: (value: PollResultVisibility) => void;
}

export function ResultVisibilitySelect({
  value,
  onChange,
}: ResultVisibilitySelectProps) {
  const selectId = 'result-visibility-select';

  return (
    <PollSettingRow
      icon={ChartNoAxesColumnIncreasing}
      title="Result Visibility"
      description="When should results be shown?"
      htmlFor={selectId}
      control={
        <div className="relative">
          <select
            id={selectId}
            value={value}
            onChange={(e) => onChange(e.target.value as PollResultVisibility)}
            className="h-9.5 w-full sm:w-[196px] appearance-none rounded-xl border border-[#E5DBD3] bg-white pl-3.5 pr-9 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#D9C9BD] focus:border-[#F15A24] focus:outline-none focus:ring-2 focus:ring-[#FFE1D2] cursor-pointer"
          >
            {POLL_RESULT_VISIBILITY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F5A56]"
            aria-hidden="true"
          />
        </div>
      }
    />
  );
}
