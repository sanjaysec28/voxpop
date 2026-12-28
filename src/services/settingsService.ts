import { INITIAL_WORKSPACE_SETTINGS } from '../data/settingsData';
import type {
  PasswordChangePayload,
  WorkspaceSettingsState,
} from '../types/settings';
import { profileService } from './profileService';

const SETTINGS_STORAGE_KEY = 'voxpop_workspace_settings_v1';

/**
 * Authenticated settings service prepared for future Go + Gin REST integration:
 * - GET /api/v1/settings
 * - PATCH /api/v1/settings
 * - GET /api/v1/users/me
 * - PATCH /api/v1/users/me
 * - POST /api/v1/auth/change-password
 */
export const settingsService = {
  loadSettings(): WorkspaceSettingsState {
    if (typeof window === 'undefined') {
      return INITIAL_WORKSPACE_SETTINGS;
    }
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      const savedProfile = profileService.loadProfile();
      const base: WorkspaceSettingsState = {
        ...INITIAL_WORKSPACE_SETTINGS,
        account: {
          ...INITIAL_WORKSPACE_SETTINGS.account,
          fullName: savedProfile.fullName,
          email: savedProfile.basicInfo.email,
          role: savedProfile.role,
          emailVerified: savedProfile.emailVerified,
          registrationNumber: savedProfile.basicInfo.registrationNumber,
        },
      };
      if (!raw) return base;
      const parsed = JSON.parse(raw) as Partial<WorkspaceSettingsState>;
      return {
        ...base,
        ...parsed,
        account: {
          ...base.account,
          ...(parsed.account ?? {}),
          registrationNumber: base.account.registrationNumber,
          accountCreated: INITIAL_WORKSPACE_SETTINGS.account.accountCreated,
        },
        profilePreferences: {
          ...base.profilePreferences,
          ...(parsed.profilePreferences ?? {}),
        },
        pollDefaults: {
          ...base.pollDefaults,
          ...(parsed.pollDefaults ?? {}),
        },
        security: {
          ...base.security,
          ...(parsed.security ?? {}),
          sessions: Array.isArray(parsed.security?.sessions)
            ? parsed.security.sessions
            : base.security.sessions,
        },
        notifications: {
          pollActivity: {
            ...base.notifications.pollActivity,
            ...(parsed.notifications?.pollActivity ?? {}),
          },
          accountActivity: {
            ...base.notifications.accountActivity,
            ...(parsed.notifications?.accountActivity ?? {}),
          },
          productUpdates: {
            ...base.notifications.productUpdates,
            ...(parsed.notifications?.productUpdates ?? {}),
          },
          delivery: {
            ...base.notifications.delivery,
            ...(parsed.notifications?.delivery ?? {}),
          },
        },
        appearance: {
          ...base.appearance,
          ...(parsed.appearance ?? {}),
          theme: 'voxpop-light',
          accentColor: 'voxpop-orange',
        },
        sharing: {
          ...base.sharing,
          ...(parsed.sharing ?? {}),
        },
      };
    } catch {
      return INITIAL_WORKSPACE_SETTINGS;
    }
  },

  async saveSettings(
    nextSettings: WorkspaceSettingsState,
  ): Promise<WorkspaceSettingsState> {
    // Brief async delay mirrors authenticated PATCH /api/v1/settings call
    await new Promise((resolve) => window.setTimeout(resolve, 260));
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(
          SETTINGS_STORAGE_KEY,
          JSON.stringify(nextSettings),
        );
        const currentProfile = profileService.loadProfile();
        profileService.saveProfile({
          ...currentProfile,
          fullName: nextSettings.account.fullName,
          role: nextSettings.account.role,
          basicInfo: {
            ...currentProfile.basicInfo,
            email: nextSettings.account.email,
          },
        });
      } catch {
        throw new Error('Unable to save settings in local browser storage.');
      }
    }
    return nextSettings;
  },

  async changePassword(_payload: PasswordChangePayload): Promise<void> {
    // Mirrors authenticated POST /api/v1/auth/change-password
    await new Promise((resolve) => window.setTimeout(resolve, 280));
  },
};
