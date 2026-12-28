import type { ProfilePreferencesData } from '../../types/settings';
import { SettingsCard } from './SettingsCard';
import { SettingsRow } from './SettingsRow';
import { SettingsToggle } from './SettingsToggle';

export interface ProfilePreferencesProps {
  preferences: ProfilePreferencesData;
  onChange: (next: ProfilePreferencesData) => void;
}

export function ProfilePreferences({
  preferences,
  onChange,
}: ProfilePreferencesProps) {
  const updateField = <K extends keyof ProfilePreferencesData>(
    key: K,
    value: ProfilePreferencesData[K],
  ) => {
    onChange({ ...preferences, [key]: value });
  };

  return (
    <SettingsCard
      title="Profile Preferences"
      description="Control which creator details are visible when participants open your public VOXPOP profile."
    >
      <div className="divide-y divide-[#F5EAE2]">
        <SettingsRow
          htmlFor="pref-public-profile"
          title="Public Creator Profile"
          description="Allow voters and community members to preview your public creator card."
          control={
            <SettingsToggle
              id="pref-public-profile"
              label="Public Creator Profile"
              checked={preferences.publicCreatorProfile}
              onChange={(val) => updateField('publicCreatorProfile', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="pref-show-stats"
          title="Show Creator Statistics"
          description="Display total polls created, vote volume, and average engagement on your public view."
          control={
            <SettingsToggle
              id="pref-show-stats"
              label="Show Creator Statistics"
              checked={preferences.showCreatorStatistics}
              onChange={(val) => updateField('showCreatorStatistics', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="pref-show-bio"
          title="Display Bio on Public Profile"
          description="Show your short creator introduction to community visitors."
          control={
            <SettingsToggle
              id="pref-show-bio"
              label="Display Bio on Public Profile"
              checked={preferences.displayBioOnPublicProfile}
              onChange={(val) => updateField('displayBioOnPublicProfile', val)}
            />
          }
        />

        <SettingsRow
          htmlFor="pref-show-skills"
          title="Show Skills and Interests"
          description="Highlight your topic tags and interests alongside your published polls."
          control={
            <SettingsToggle
              id="pref-show-skills"
              label="Show Skills and Interests"
              checked={preferences.showSkillsAndInterests}
              onChange={(val) => updateField('showSkillsAndInterests', val)}
            />
          }
        />
      </div>
    </SettingsCard>
  );
}
