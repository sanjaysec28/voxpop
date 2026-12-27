export type DashboardNavId =
  | 'dashboard'
  | 'my-polls'
  | 'create-poll'
  | 'analytics'
  | 'explore-polls'
  | 'profile'
  | 'settings';

export type PollStatus = 'Live' | 'Active' | 'Closed';

export type PollThumbnailType = 'laptop' | 'calendar' | 'rocket' | 'coffee';

export interface DashboardStat {
  id: string;
  label: string;
  value: string;
  growth?: string;
  iconKey: 'layers' | 'users' | 'zap' | 'chart';
}

export interface RecentPollItem {
  id: string;
  title: string;
  createdAtLabel: string;
  status: PollStatus;
  votesCount: number;
  votesLabel: string;
  thumbnail: PollThumbnailType;
  topic: string;
}

export type ActivityTimeRange = '7d' | '14d' | '30d';

export interface ActivityPoint {
  day: string;
  votes: number;
}

export interface ActivitySeries {
  range: ActivityTimeRange;
  label: string;
  totalVotesLabel: string;
  growthLabel: string;
  points: ActivityPoint[];
}

export interface DashboardNotification {
  id: string;
  title: string;
  timeAgo: string;
  unread: boolean;
}
