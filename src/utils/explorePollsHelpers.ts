import type {
  ExploreCategory,
  ExploreFilterChipId,
  ExploreSortOption,
  PublicPollItem,
  PublicPollOption,
  PublicPollOptionWithShare,
} from '../types/explore';

export interface ExploreFilterParams {
  chip: ExploreFilterChipId;
  category: ExploreCategory;
  sortBy: ExploreSortOption;
  searchQuery: string;
}

export function filterAndSortPublicPolls(
  polls: PublicPollItem[],
  params: ExploreFilterParams,
): PublicPollItem[] {
  const query = params.searchQuery.trim().toLowerCase();

  const filtered = polls.filter((poll) => {
    const matchesChip =
      params.chip === 'most-voted'
        ? poll.votesCount >= 1000 || poll.filterTags.includes('most-voted')
        : params.chip === 'ending-soon'
          ? poll.hoursRemaining <= 24 || poll.filterTags.includes('ending-soon')
          : poll.filterTags.includes(params.chip);

    if (!matchesChip) return false;

    if (
      params.category !== 'All Categories' &&
      poll.category !== params.category
    ) {
      return false;
    }

    if (query) {
      const matchesQuestion = poll.question.toLowerCase().includes(query);
      const matchesCategory = poll.category.toLowerCase().includes(query);
      const matchesCreator = poll.creatorName.toLowerCase().includes(query);
      const matchesOptions = poll.options.some((opt) =>
        opt.text.toLowerCase().includes(query),
      );
      if (
        !matchesQuestion &&
        !matchesCategory &&
        !matchesCreator &&
        !matchesOptions
      ) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (params.sortBy === 'recent') {
      return a.createdOrderHoursAgo - b.createdOrderHoursAgo;
    }
    if (params.sortBy === 'most-votes') {
      return b.votesCount - a.votesCount;
    }
    if (params.sortBy === 'ending-soon') {
      return a.hoursRemaining - b.hoursRemaining;
    }
    return a.popularityRank - b.popularityRank;
  });

  return sorted;
}

export function computePublicOptionShares(
  options: PublicPollOption[],
): PublicPollOptionWithShare[] {
  const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);
  return options.map((opt) => ({
    ...opt,
    percentage: totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0,
  }));
}

export function applyVoteToPublicPoll(
  poll: PublicPollItem,
  optionId: string,
): PublicPollItem {
  const targetExists = poll.options.some((opt) => opt.id === optionId);
  if (!targetExists) return poll;

  return {
    ...poll,
    votesCount: poll.votesCount + 1,
    options: poll.options.map((opt) =>
      opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt,
    ),
  };
}

export function toggleBookmarkId(
  currentIds: string[],
  pollId: string,
): string[] {
  if (currentIds.includes(pollId)) {
    return currentIds.filter((id) => id !== pollId);
  }
  return [...currentIds, pollId];
}
