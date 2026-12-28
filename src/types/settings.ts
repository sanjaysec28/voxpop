import type { PollDurationOption } from './poll';

export type SettingsCategoryId =
  | 'account'
  | 'profile-preferences'
  | 'poll-defaults'
  | 'privacy-security'
  | 'notifications'
  | 'appearance'
  | 'sharing'
  | 'danger-zone';

export type DefaultPollVisibilitySetting =
  | 'Real-time Results'
  | 'After Poll Ends'
  | 'Creator Only';

export type DefaultPollPrivacySetting =
  | 'Public'
  | 'Anyone with Link'
  | 'Private';

export type DisplayDensitySetting = 'comfortable' | 'compact';
export type AnimationPreferenceSetting = 'subtle' | 'reduced';

export interface AccountSettingsData {
  fullName: string;
  email: string;
  emailVerified: boolean;
  registrationNumber: string;
  role: string;
  accountCreated: string;
  accountStatus: 'active' | 'deactivated';
}

export interface ProfilePreferencesData {
  publicCreatorProfile: boolean;
  showCreatorStatistics: boolean;
  displayBioOnPublicProfile: boolean;
  showSkillsAndInterests: boolean;
}

export interface PollDefaultSettingsData {
  defaultDuration: PollDurationOption;
  defaultResultVisibility: DefaultPollVisibilitySetting;
  defaultPrivacy: DefaultPollPrivacySetting;
  allowMultipleSelections: boolean;
  allowAnonymousVoting: boolean;
  showVoteCount: boolean;
  defaultMaxOptions: 2 | 4 | 6 | 8 | 10;
}

export interface ActiveSessionItem {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface SecurityPreferencesData {
  twoStepVerification: boolean;
  loginNotifications: boolean;
  suspiciousActivityAlerts: boolean;
  sessions: ActiveSessionItem[];
}

export interface NotificationPreferencesData {
  pollActivity: {
    newVotesReceived: boolean;
    pollReaches100Votes: boolean;
    pollReachesDeadline: boolean;
    pollResultsAvailable: boolean;
  };
  accountActivity: {
    newLoginDetected: boolean;
    securityAlerts: boolean;
    accountChanges: boolean;
  };
  productUpdates: {
    newFeatures: boolean;
    platformAnnouncements: boolean;
    productUpdates: boolean;
  };
  delivery: {
    inApp: boolean;
    email: boolean;
  };
}

export interface AppearanceSettingsData {
  theme: 'voxpop-light';
  accentColor: 'voxpop-orange';
  density: DisplayDensitySetting;
  animation: AnimationPreferenceSetting;
}

export interface SharingAudienceSettingsData {
  allowPublicDiscovery: boolean;
  allowLinkSharing: boolean;
  enablePublicVotingByDefault: boolean;
  displayLiveResultsToVoters: boolean;
  allowAnonymousParticipation: boolean;
}

export interface WorkspaceSettingsState {
  account: AccountSettingsData;
  profilePreferences: ProfilePreferencesData;
  pollDefaults: PollDefaultSettingsData;
  security: SecurityPreferencesData;
  notifications: NotificationPreferencesData;
  appearance: AppearanceSettingsData;
  sharing: SharingAudienceSettingsData;
}

export interface PasswordChangePayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export type PasswordStrengthLevel = 'Empty' | 'Weak' | 'Fair' | 'Good' | 'Strong';
