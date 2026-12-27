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

export function createInitialPollFormState(): CreatePollFormState {
  return {
    question: '',
    options: [
      { id: 'opt-1', text: '' },
      { id: 'opt-2', text: '' },
    ],
    settings: {
      duration: '24 Hours',
      resultVisibility: 'Real-time (Live)',
      shareAudience: 'Anyone with the link',
    },
  };
}
