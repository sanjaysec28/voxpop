import type {
  DefaultPollPrivacySetting,
  DefaultPollVisibilitySetting,
  SettingsCategoryId,
  WorkspaceSettingsState,
} from '../types/settings';
import type { PollDurationOption } from '../types/poll';
import { INITIAL_CREATOR_PROFILE } from './profileData';

export interface SettingsCategoryMeta {
  id: SettingsCategoryId;
  label: string;
  description: string;
}

export const SETTINGS_CATEGORIES: SettingsCategoryMeta[] = [
  {
    id: 'account',
    label: 'Account',
    description: 'Manage your creator identity and institutional profile details.',
  },
  {
    id: 'profile-preferences',
    label: 'Profile Preferences',
    description: 'Control what voters see on your public creator page.',
  },
  {
    id: 'poll-defaults',
    label: 'Poll Defaults',
    description: 'Set default durations, privacy, and visibility for new polls.',
  },
  {
    id: 'privacy-security',
    label: 'Privacy & Security',
    description: 'Manage password updates, active sessions, and alerts.',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    description: 'Choose poll, account, and product notifications.',
  },
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Configure VOXPOP density and subtle motion preferences.',
  },
  {
    id: 'sharing',
    label: 'Sharing & Audience',
    description: 'Configure public voting access and link discovery rules.',
  },
  {
    id: 'danger-zone',
    label: 'Danger Zone',
    description: 'Sign out, deactivate, or permanently delete your account.',
  },
];

export const DEFAULT_POLL_DURATION_OPTIONS: PollDurationOption[] = [
  '1 Hour',
  '6 Hours',
  '12 Hours',
  '24 Hours',
  '3 Days',
  '7 Days',
];

export const DEFAULT_RESULT_VISIBILITY_OPTIONS: DefaultPollVisibilitySetting[] = [
  'Real-time Results',
  'After Poll Ends',
  'Creator Only',
];

export const DEFAULT_POLL_PRIVACY_OPTIONS: DefaultPollPrivacySetting[] = [
  'Public',
  'Anyone with Link',
  'Private',
];

export const DEFAULT_MAX_OPTIONS_CHOICES: Array<2 | 4 | 6 | 8 | 10> = [
  2, 4, 6, 8, 10,
];

export const INITIAL_WORKSPACE_SETTINGS: WorkspaceSettingsState = {
  account: {
    fullName: INITIAL_CREATOR_PROFILE.fullName,
    email: INITIAL_CREATOR_PROFILE.basicInfo.email,
    emailVerified: INITIAL_CREATOR_PROFILE.emailVerified,
    registrationNumber: INITIAL_CREATOR_PROFILE.basicInfo.registrationNumber,
    role: INITIAL_CREATOR_PROFILE.role,
    accountCreated: 'September 14, 2024',
    accountStatus: 'active',
  },
  profilePreferences: {
    publicCreatorProfile: true,
    showCreatorStatistics: true,
    displayBioOnPublicProfile: true,
    showSkillsAndInterests: true,
  },
  pollDefaults: {
    defaultDuration: '24 Hours',
    defaultResultVisibility: 'Real-time Results',
    defaultPrivacy: 'Anyone with Link',
    allowMultipleSelections: false,
    allowAnonymousVoting: true,
    showVoteCount: true,
    defaultMaxOptions: 4,
  },
  security: {
    twoStepVerification: false,
    loginNotifications: true,
    suspiciousActivityAlerts: true,
    sessions: [
      {
        id: 'sess-current',
        device: 'Desktop Workstation',
        browser: 'Chrome 132 • Linux',
        location: 'Chennai, IN',
        lastActive: 'Active now',
        current: true,
      },
      {
        id: 'sess-mobile',
        device: 'Pixel 8 Pro',
        browser: 'Chrome Mobile • Android',
        location: 'Chennai, IN',
        lastActive: '2 hours ago',
        current: false,
      },
    ],
  },
  notifications: {
    pollActivity: {
      newVotesReceived: true,
      pollReaches100Votes: true,
      pollReachesDeadline: true,
      pollResultsAvailable: false,
    },
    accountActivity: {
      newLoginDetected: true,
      securityAlerts: true,
      accountChanges: true,
    },
    productUpdates: {
      newFeatures: false,
      platformAnnouncements: true,
      productUpdates: false,
    },
    delivery: {
      inApp: true,
      email: false,
    },
  },
  appearance: {
    theme: 'voxpop-light',
    accentColor: 'voxpop-orange',
    density: 'comfortable',
    animation: 'subtle',
  },
  sharing: {
    allowPublicDiscovery: true,
    allowLinkSharing: true,
    enablePublicVotingByDefault: true,
    displayLiveResultsToVoters: true,
    allowAnonymousParticipation: true,
  },
};
