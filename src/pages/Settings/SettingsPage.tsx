import { useMemo, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { settingsService } from '../../services/settingsService';
import type {
  SettingsCategoryId,
  WorkspaceSettingsState,
} from '../../types/settings';
import { areSettingsEqual } from '../../utils/settingsHelpers';
import { AccountSettings } from '../../components/settings/AccountSettings';
import { AppearanceSettings } from '../../components/settings/AppearanceSettings';
import { DangerZone } from '../../components/settings/DangerZone';
import { NotificationSettings } from '../../components/settings/NotificationSettings';
import { PollDefaults } from '../../components/settings/PollDefaults';
import { PrivacySecurity } from '../../components/settings/PrivacySecurity';
import { ProfilePreferences } from '../../components/settings/ProfilePreferences';
import { SettingsHeader } from '../../components/settings/SettingsHeader';
import { SettingsSaveBar } from '../../components/settings/SettingsSaveBar';
import { SettingsSidebar } from '../../components/settings/SettingsSidebar';
import { SharingSettings } from '../../components/settings/SharingSettings';

export interface SettingsPageProps {
  onSignOut: () => void;
  onNotifyFeedback?: (message: string) => void;
}

export function SettingsPage({
  onSignOut,
  onNotifyFeedback,
}: SettingsPageProps) {
  const [savedSettings, setSavedSettings] = useState<WorkspaceSettingsState>(() =>
    settingsService.loadSettings(),
  );
  const [draftSettings, setDraftSettings] = useState<WorkspaceSettingsState>(() =>
    settingsService.loadSettings(),
  );
  const [activeCategory, setActiveCategory] =
    useState<SettingsCategoryId>('account');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const hasUnsavedChanges = useMemo(
    () => !areSettingsEqual(savedSettings, draftSettings),
    [savedSettings, draftSettings],
  );

  const handleSaveChanges = async () => {
    setSaveError(null);
    setIsSaving(true);
    try {
      const persisted = await settingsService.saveSettings(draftSettings);
      setSavedSettings(persisted);
      setDraftSettings(persisted);
      onNotifyFeedback?.('Workspace settings saved successfully.');
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'Failed to save workspace settings. Please retry.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleResetChanges = () => {
    setDraftSettings(savedSettings);
    setSaveError(null);
    onNotifyFeedback?.('Reverted unsaved settings changes.');
  };

  const handleToggleDeactivate = async () => {
    const nextStatus =
      draftSettings.account.accountStatus === 'active'
        ? ('deactivated' as const)
        : ('active' as const);
    const updated: WorkspaceSettingsState = {
      ...draftSettings,
      account: {
        ...draftSettings.account,
        accountStatus: nextStatus,
      },
    };
    setDraftSettings(updated);
    const persisted = await settingsService.saveSettings(updated);
    setSavedSettings(persisted);
    onNotifyFeedback?.(
      nextStatus === 'deactivated'
        ? 'Account has been deactivated.'
        : 'Account reactivated successfully.',
    );
  };

  const handleDeleteAccount = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('voxpop_workspace_settings_v1');
      window.localStorage.removeItem('voxpop_creator_profile_v1');
    }
    onNotifyFeedback?.('Account data cleared from this session.');
    onSignOut();
  };

  return (
    <div className="space-y-5">
      <SettingsHeader accountStatus={draftSettings.account.accountStatus} />

      {saveError ? (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-xs sm:text-sm font-semibold text-[#B91C1C]"
        >
          <span className="inline-flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{saveError}</span>
          </span>
          <button
            type="button"
            onClick={() => setSaveError(null)}
            className="text-xs font-semibold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] gap-5 items-start">
        <div className="lg:sticky lg:top-24 min-w-0">
          <SettingsSidebar
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />
        </div>

        <div className="min-w-0 space-y-5">
          {activeCategory === 'account' ? (
            <AccountSettings
              account={draftSettings.account}
              onUpdateAccount={(account) =>
                setDraftSettings((prev) => ({ ...prev, account }))
              }
              onNotify={onNotifyFeedback}
            />
          ) : activeCategory === 'profile-preferences' ? (
            <ProfilePreferences
              preferences={draftSettings.profilePreferences}
              onChange={(profilePreferences) =>
                setDraftSettings((prev) => ({ ...prev, profilePreferences }))
              }
            />
          ) : activeCategory === 'poll-defaults' ? (
            <PollDefaults
              defaults={draftSettings.pollDefaults}
              onChange={(pollDefaults) =>
                setDraftSettings((prev) => ({ ...prev, pollDefaults }))
              }
            />
          ) : activeCategory === 'privacy-security' ? (
            <PrivacySecurity
              security={draftSettings.security}
              onChange={(security) =>
                setDraftSettings((prev) => ({ ...prev, security }))
              }
              onNotify={onNotifyFeedback}
            />
          ) : activeCategory === 'notifications' ? (
            <NotificationSettings
              notifications={draftSettings.notifications}
              onChange={(notifications) =>
                setDraftSettings((prev) => ({ ...prev, notifications }))
              }
            />
          ) : activeCategory === 'appearance' ? (
            <AppearanceSettings
              appearance={draftSettings.appearance}
              onChange={(appearance) =>
                setDraftSettings((prev) => ({ ...prev, appearance }))
              }
            />
          ) : activeCategory === 'sharing' ? (
            <SharingSettings
              sharing={draftSettings.sharing}
              onChange={(sharing) =>
                setDraftSettings((prev) => ({ ...prev, sharing }))
              }
            />
          ) : (
            <DangerZone
              accountStatus={draftSettings.account.accountStatus}
              onSignOut={onSignOut}
              onToggleDeactivate={handleToggleDeactivate}
              onDeleteAccount={handleDeleteAccount}
            />
          )}

          {activeCategory !== 'danger-zone' ? (
            <SettingsSaveBar
              hasUnsavedChanges={hasUnsavedChanges}
              isSaving={isSaving}
              onSave={handleSaveChanges}
              onReset={handleResetChanges}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
