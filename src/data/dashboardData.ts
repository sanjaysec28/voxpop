import type {
  ActivitySeries,
  ActivityTimeRange,
  DashboardNavId,
  DashboardNotification,
  DashboardStat,
  RecentPollItem,
} from '../types/dashboard';

export interface SidebarNavConfig {
  id: DashboardNavId;
  label: string;
  group: 'primary' | 'account';
}

export const SIDEBAR_NAV_ITEMS: SidebarNavConfig[] = [
  { id: 'dashboard', label: 'Dashboard', group: 'primary' },
  { id: 'my-polls', label: 'My Polls', group: 'primary' },
  { id: 'create-poll', label: 'Create Poll', group: 'primary' },
  { id: 'analytics', label: 'Analytics', group: 'primary' },
  { id: 'explore-polls', label: 'Explore Polls', group: 'primary' },
  { id: 'profile', label: 'Profile', group: 'account' },
  { id: 'settings', label: 'Settings', group: 'account' },
];

export const DASHBOARD_USER = {
  firstName: 'Sanjay',
  fullName: 'Sanjay Kumar B',
  role: 'Poll Creator',
  avatarSrc: '/src/assets/images/avatar_sanjay_1798372360873.jpg',
};

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    id: 'total-polls',
    label: 'Total Polls',
    value: '12',
    growth: '+20%',
    iconKey: 'layers',
  },
  {
    id: 'total-votes',
    label: 'Total Votes',
    value: '8.4K',
    growth: '+35%',
    iconKey: 'users',
  },
  {
    id: 'live-polls',
    label: 'Live Polls',
    value: '3',
    iconKey: 'zap',
  },
  {
    id: 'avg-engagement',
    label: 'Avg. Engagement',
    value: '76%',
    growth: '+12%',
    iconKey: 'chart',
  },
];

export const RECENT_POLLS: RecentPollItem[] = [
  {
    id: 'poll-tech',
    title: 'Which tech do you prefer?',
    createdAtLabel: 'Created 2 hours ago',
    status: 'Live',
    votesCount: 1248,
    votesLabel: '1,248 votes',
    thumbnail: 'laptop',
    topic: 'technology react go python',
  },
  {
    id: 'poll-fest',
    title: 'Best time for our college fest?',
    createdAtLabel: 'Created 1 day ago',
    status: 'Active',
    votesCount: 432,
    votesLabel: '432 votes',
    thumbnail: 'calendar',
    topic: 'events campus schedule',
  },
  {
    id: 'poll-feature',
    title: 'Which feature should we build next?',
    createdAtLabel: 'Created 2 days ago',
    status: 'Active',
    votesCount: 1105,
    votesLabel: '1,105 votes',
    thumbnail: 'rocket',
    topic: 'product roadmap feedback',
  },
  {
    id: 'poll-learning',
    title: 'Preferred mode of learning?',
    createdAtLabel: 'Created 3 days ago',
    status: 'Closed',
    votesCount: 2560,
    votesLabel: '2,560 votes',
    thumbnail: 'coffee',
    topic: 'education remote hybrid',
  },
];

export const VOTE_ACTIVITY_BY_RANGE: Record<ActivityTimeRange, ActivitySeries> = {
  '7d': {
    range: '7d',
    label: 'Last 7 Days',
    totalVotesLabel: '8,425',
    growthLabel: '+35%',
    points: [
      { day: 'Mon', votes: 300 },
      { day: 'Tue', votes: 520 },
      { day: 'Wed', votes: 800 },
      { day: 'Thu', votes: 650 },
      { day: 'Fri', votes: 1100 },
      { day: 'Sat', votes: 1050 },
      { day: 'Sun', votes: 1700 },
    ],
  },
  '14d': {
    range: '14d',
    label: 'Last 14 Days',
    totalVotesLabel: '14,910',
    growthLabel: '+28%',
    points: [
      { day: 'Mon', votes: 620 },
      { day: 'Tue', votes: 740 },
      { day: 'Wed', votes: 950 },
      { day: 'Thu', votes: 890 },
      { day: 'Fri', votes: 1320 },
      { day: 'Sat', votes: 1410 },
      { day: 'Sun', votes: 1860 },
    ],
  },
  '30d': {
    range: '30d',
    label: 'Last 30 Days',
    totalVotesLabel: '29,480',
    growthLabel: '+42%',
    points: [
      { day: 'Mon', votes: 780 },
      { day: 'Tue', votes: 910 },
      { day: 'Wed', votes: 1180 },
      { day: 'Thu', votes: 1040 },
      { day: 'Fri', votes: 1520 },
      { day: 'Sat', votes: 1640 },
      { day: 'Sun', votes: 1940 },
    ],
  },
};

export const INITIAL_NOTIFICATIONS: DashboardNotification[] = [
  {
    id: 'n1',
    title: '50 new votes on "Which tech do you prefer?"',
    timeAgo: '4m ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Poll "Best time for our college fest?" crossed 400 votes',
    timeAgo: '2h ago',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Weekly audience summary is ready',
    timeAgo: '1d ago',
    unread: false,
  },
];
