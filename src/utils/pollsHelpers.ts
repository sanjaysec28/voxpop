import type {
  PollFilterCountMap,
  PollFilterTabId,
  PollItem,
  PollSortOption,
} from '../types/poll';

export function computePollFilterCounts(polls: PollItem[]): PollFilterCountMap {
  return polls.reduce<PollFilterCountMap>(
    (acc, poll) => {
      acc.all += 1;
      if (poll.status === 'Live') acc.live += 1;
      else if (poll.status === 'Active') acc.active += 1;
      else if (poll.status === 'Closed') acc.closed += 1;
      else if (poll.status === 'Draft') acc.drafts += 1;
      return acc;
    },
    { all: 0, live: 0, active: 0, closed: 0, drafts: 0 },
  );
}

export function filterAndSortPolls(
  polls: PollItem[],
  options: {
    filter: PollFilterTabId;
    sort: PollSortOption;
    searchQuery: string;
  },
): PollItem[] {
  const normalizedQuery = options.searchQuery.trim().toLowerCase();

  const filtered = polls.filter((poll) => {
    if (options.filter === 'live' && poll.status !== 'Live') return false;
    if (options.filter === 'active' && poll.status !== 'Active') return false;
    if (options.filter === 'closed' && poll.status !== 'Closed') return false;
    if (options.filter === 'drafts' && poll.status !== 'Draft') return false;

    if (!normalizedQuery) return true;
    return (
      poll.title.toLowerCase().includes(normalizedQuery) ||
      poll.status.toLowerCase().includes(normalizedQuery) ||
      poll.topic.toLowerCase().includes(normalizedQuery)
    );
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (options.sort === 'recent') {
      return a.createdOrderHoursAgo - b.createdOrderHoursAgo;
    }
    if (options.sort === 'oldest') {
      return b.createdOrderHoursAgo - a.createdOrderHoursAgo;
    }
    if (options.sort === 'votes') {
      return b.votesCount - a.votesCount;
    }
    return b.engagementRate - a.engagementRate;
  });

  return sorted;
}

export function buildPollShareUrl(origin: string, poll: Pick<PollItem, 'id' | 'shareSlug'>): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  return `${cleanOrigin}/p/${poll.shareSlug || poll.id}`;
}
