import { Settings } from 'lucide-react';
import type { CreatePollSettings } from '../../types/poll';
import { PollDurationSelect } from './PollDurationSelect';
import { ResultVisibilitySelect } from './ResultVisibilitySelect';
import { ShareSettingsSelect } from './ShareSettingsSelect';

export interface PollSettingsProps {
  settings: CreatePollSettings;
  onChange: (nextSettings: CreatePollSettings) => void;
}

export function PollSettings({ settings, onChange }: PollSettingsProps) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <Settings className="h-4.5 w-4.5 text-[#F15A24]" aria-hidden="true" />
        <h2 className="text-[15px] font-bold text-[#171717]">Poll Settings</h2>
      </div>

      <div className="mt-2.5 divide-y divide-[#EDE3DC] rounded-2xl border border-[#EDE3DC] bg-[#FCFAF8]">
        <PollDurationSelect
          value={settings.duration}
          onChange={(duration) => onChange({ ...settings, duration })}
        />
        <ResultVisibilitySelect
          value={settings.resultVisibility}
          onChange={(resultVisibility) =>
            onChange({ ...settings, resultVisibility })
          }
        />
        <ShareSettingsSelect
          value={settings.shareAudience}
          onChange={(shareAudience) => onChange({ ...settings, shareAudience })}
        />
      </div>
    </div>
  );
}
