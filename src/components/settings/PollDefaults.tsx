import {
  DEFAULT_MAX_OPTIONS_CHOICES,
  DEFAULT_POLL_DURATION_OPTIONS,
  DEFAULT_POLL_PRIVACY_OPTIONS,
  DEFAULT_RESULT_VISIBILITY_OPTIONS,
} from '../../data/settingsData';
import type { PollDefaultSettingsData } from '../../types/settings';
import { SettingsCard } from './SettingsCard';
import { SettingsRow } from './SettingsRow';
import { SettingsSelect } from './SettingsSelect';
import { SettingsToggle } from './SettingsToggle';

export interface PollDefaultsProps {
  defaults: PollDefaultSettingsData;
  onChange: (next: PollDefaultSettingsData) => void;
}

export function PollDefaults({ defaults, onChange }: PollDefaultsProps) {
  const updateField = <K extends keyof PollDefaultSettingsData>(
    key: K,
    value: PollDefaultSettingsData[K],
  ) => {
    onChange({ ...defaults, [key]: value });
  };

  return (
    <SettingsCard
      title="Default Poll Preferences"
      description="Configure the default behaviour for newly created polls."
    >
      <div className="divide-y divide-[#F5EAE2]">
        <SettingsRow
          htmlFor="poll-default-duration"
          title="Default Poll Duration"
          description="Pre-selected active voting window when starting a new poll."
          control={
            <SettingsSelect
              id="poll-default-duration"
              label="Default Poll Duration"
              value={defaults.defaultDuration}
              options={DEFAULT_POLL_DURATION_OPTIONS.map((opt) => ({
                label: opt,
                value: opt,
              }))}
              onChange={(val) => updateField('defaultDuration', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-default-visibility"
          title="Default Result Visibility"
          description="Choose when voters can inspect live vote percentages."
          control={
            <SettingsSelect
              id="poll-default-visibility"
              label="Default Result Visibility"
              value={defaults.defaultResultVisibility}
              options={DEFAULT_RESULT_VISIBILITY_OPTIONS.map((opt) => ({
                label: opt,
                value: opt,
              }))}
              onChange={(val) => updateField('defaultResultVisibility', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-default-privacy"
          title="Default Poll Privacy"
          description="Set default access level for audience participation."
          control={
            <SettingsSelect
              id="poll-default-privacy"
              label="Default Poll Privacy"
              value={defaults.defaultPrivacy}
              options={DEFAULT_POLL_PRIVACY_OPTIONS.map((opt) => ({
                label: opt,
                value: opt,
              }))}
              onChange={(val) => updateField('defaultPrivacy', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-default-max-options"
          title="Default Maximum Options"
          description="Default number of option slots pre-configured on Create Poll."
          control={
            <SettingsSelect
              id="poll-default-max-options"
              label="Default Maximum Options"
              value={defaults.defaultMaxOptions}
              options={DEFAULT_MAX_OPTIONS_CHOICES.map((num) => ({
                label: `${num} Options`,
                value: num,
              }))}
              onChange={(val) => updateField('defaultMaxOptions', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-allow-multi"
          title="Allow Multiple Selections"
          description="Let voters select more than one option by default when enabled."
          control={
            <SettingsToggle
              id="poll-allow-multi"
              label="Allow Multiple Selections"
              checked={defaults.allowMultipleSelections}
              onChange={(val) => updateField('allowMultipleSelections', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-allow-anon"
          title="Allow Anonymous Voting"
          description="Allow participants to vote without exposing their personal profile identity."
          control={
            <SettingsToggle
              id="poll-allow-anon"
              label="Allow Anonymous Voting"
              checked={defaults.allowAnonymousVoting}
              onChange={(val) => updateField('allowAnonymousVoting', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="poll-show-count"
          title="Show Vote Count"
          description="Display total votes cast beneath poll options."
          control={
            <SettingsToggle
              id="poll-show-count"
              label="Show Vote Count"
              checked={defaults.showVoteCount}
              onChange={(val) => updateField('showVoteCount', val)}
            />
          }
        />
      </div>
    </SettingsCard>
  );
}
