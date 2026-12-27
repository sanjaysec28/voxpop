import { useMemo, useState } from 'react';
import type {
  ExploreCategory,
  ExploreFilterChipId,
  ExploreSortOption,
  PublicPollItem,
} from '../../types/explore';
import { filterAndSortPublicPolls } from '../../utils/explorePollsHelpers';
import { ExploreHero } from '../../components/explore/ExploreHero';
import { PollFilterBar } from '../../components/explore/PollFilterBar';
import { PollGrid } from '../../components/explore/PollGrid';

export interface ExplorePollsPageProps {
  polls: PublicPollItem[];
  bookmarkedIds: string[];
  searchQuery: string;
  onClearSearch: () => void;
  onToggleBookmark: (pollId: string) => void;
  onOpenPoll: (poll: PublicPollItem) => void;
}

export function ExplorePollsPage({
  polls,
  bookmarkedIds,
  searchQuery,
  onClearSearch,
  onToggleBookmark,
  onOpenPoll,
}: ExplorePollsPageProps) {
  const [activeChip, setActiveChip] = useState<ExploreFilterChipId>('trending');
  const [category, setCategory] = useState<ExploreCategory>('All Categories');
  const [sortBy, setSortBy] = useState<ExploreSortOption>('popular');

  const visiblePolls = useMemo(
    () =>
      filterAndSortPublicPolls(polls, {
        chip: activeChip,
        category,
        sortBy,
        searchQuery,
      }),
    [polls, activeChip, category, sortBy, searchQuery],
  );

  const handleResetFilters = () => {
    setActiveChip('trending');
    setCategory('All Categories');
    setSortBy('popular');
    onClearSearch();
  };

  return (
    <div aria-label="Explore Public Polls workspace" className="space-y-4">
      <ExploreHero />

      <PollFilterBar
        activeChip={activeChip}
        onSelectChip={setActiveChip}
        category={category}
        onChangeCategory={setCategory}
        sortBy={sortBy}
        onChangeSort={setSortBy}
      />

      <PollGrid
        polls={visiblePolls}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={onToggleBookmark}
        onOpenPoll={onOpenPoll}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
