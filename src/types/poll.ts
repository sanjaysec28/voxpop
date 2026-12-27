export type ManagedPollStatus = 'Live' | 'Active' | 'Closed' | 'Draft';

export type PollFilterTabId = 'all' | 'live' | 'active' | 'closed' | 'drafts';

export type PollSortOption = 'recent' | 'oldest' | 'votes' | 'engagement';

export type PollViewMode = 'list' | 'grid';

export type PollThumbnailKind = 'laptop' | 'calendar' | 'rocket' | 'coffee';

export interface PollItem {
  id: string;
  title: string;
  createdAtLabel: string;
  createdOrderHoursAgo: number;
  status: ManagedPollStatus;
  votesCount: number;
  votesLabel: string;
  engagementRate: number;
  thumbnail: PollThumbnailKind;
  topic: string;
  shareSlug: string;
}

export interface PollFilterCountMap {
  all: number;
  live: number;
  active: number;
  closed: number;
  drafts: number;
}

export type PollDurationOption =
  | '1 Hour'
  | '6 Hours'
  | '12 Hours'
  | '24 Hours'
  | '3 Days'
  | '7 Days';

export type PollResultVisibility =
  | 'Real-time (Live)'
  | 'After Voting'
  | 'After Poll Ends';

export type PollShareAudience =
  | 'Anyone with the link'
  | 'Logged-in users only';

export interface CreatePollOption {
  id: string;
  text: string;
}

export interface CreatePollSettings {
  duration: PollDurationOption;
  resultVisibility: PollResultVisibility;
  shareAudience: PollShareAudience;
}

export interface CreatePollFormState {
  question: string;
  options: CreatePollOption[];
  settings: CreatePollSettings;
}

export interface CreatePollValidationErrors {
  question?: string;
  options?: string;
  optionIdsWithError?: string[];
}

export interface CreatePollPayload {
  id: string;
  question: string;
  options: string[];
  settings: CreatePollSettings;
  status: 'Live' | 'Draft';
  shareUrl: string;
  createdAtIso: string;
}
