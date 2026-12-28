import type {
  CreatePollFormState,
  PollDurationOption,
  PollResultVisibility,
  PollShareAudience,
} from '../types/poll';

export const POLL_QUESTION_MAX_LENGTH = 200;
export const POLL_MIN_OPTIONS = 2;
export const POLL_MAX_OPTIONS = 10;

export const POLL_DURATION_OPTIONS: PollDurationOption[] = [
  '1 Hour',
  '6 Hours',
  '12 Hours',
  '24 Hours',
  '3 Days',
  '7 Days',
];

export const POLL_RESULT_VISIBILITY_OPTIONS: PollResultVisibility[] = [
  'Real-time (Live)',
  'After Voting',
  'After Poll Ends',
];

export const POLL_SHARE_AUDIENCE_OPTIONS: PollShareAudience[] = [
  'Anyone with the link',
  'Logged-in users only',
];

import type { PollDefaultSettingsData } from '../types/settings';
import {
  mapDefaultPrivacyToCreatePoll,
  mapDefaultVisibilityToCreatePoll,
} from '../utils/settingsHelpers';

export function createInitialPollFormState(
  pollDefaults?: PollDefaultSettingsData,
): CreatePollFormState {
  const initialOptionCount = pollDefaults
    ? Math.max(2, Math.min(4, pollDefaults.defaultMaxOptions))
    : 2;
  const options = Array.from({ length: initialOptionCount }, (_, idx) => ({
    id: `opt-${idx + 1}`,
    text: '',
  }));

  return {
    question: '',
    options,
    settings: {
      duration: pollDefaults?.defaultDuration ?? '24 Hours',
      resultVisibility: pollDefaults
        ? mapDefaultVisibilityToCreatePoll(pollDefaults.defaultResultVisibility)
        : 'Real-time (Live)',
      shareAudience: pollDefaults
        ? mapDefaultPrivacyToCreatePoll(pollDefaults.defaultPrivacy)
        : 'Anyone with the link',
    },
  };
}
