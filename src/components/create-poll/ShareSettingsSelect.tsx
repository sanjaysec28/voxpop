import { ChevronDown, Link2 } from 'lucide-react';
import { POLL_SHARE_AUDIENCE_OPTIONS } from '../../data/pollDefaults';
import type { PollShareAudience } from '../../types/poll';
import { PollSettingRow } from './PollSettingRow';

export interface ShareSettingsSelectProps {
  value: PollShareAudience;
  onChange: (value: PollShareAudience) => void;
}

export function ShareSettingsSelect({
  value,
  onChange,
}: ShareSettingsSelectProps) {
  const selectId = 'share-settings-select';

  return (
    <PollSettingRow
      icon={Link2}
      title="Share Settings"
      description="Who can vote on this poll?"
      htmlFor={selectId}
      control={
        <div className="relative">
          <select
            id={selectId}
            value={value}
            onChange={(e) => onChange(e.target.value as PollShareAudience)}
            className="h-9.5 w-full sm:w-[196px] appearance-none rounded-xl border border-[#E5DBD3] bg-white pl-3.5 pr-9 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#D9C9BD] focus:border-[#F15A24] focus:outline-none focus:ring-2 focus:ring-[#FFE1D2] cursor-pointer"
          >
            {POLL_SHARE_AUDIENCE_OPTIONS.map((option) => (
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
