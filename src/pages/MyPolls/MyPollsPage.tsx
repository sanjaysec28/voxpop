import { useMemo, useState } from 'react';
import type {
  PollFilterTabId,
  PollItem,
  PollSortOption,
  PollViewMode,
} from '../../types/poll';
import {
  buildPollShareUrl,
  computePollFilterCounts,
  filterAndSortPolls,
} from '../../utils/pollsHelpers';
import { MyPollsHeader } from '../../components/polls/MyPollsHeader';
import { PollFilterTabs } from '../../components/polls/PollFilterTabs';
import { PollToolbar } from '../../components/polls/PollToolbar';
import { PollList } from '../../components/polls/PollList';
import { PollGrid } from '../../components/polls/PollGrid';
import type { PollMoreAction } from '../../components/polls/PollActionMenu';
import {
  DeletePollDialog,
  SharePollDialog,
} from '../../components/polls/SharePollDialog';

export interface MyPollsPageProps {
  polls: PollItem[];
  searchQuery: string;
  onClearSearch: () => void;
  onCreatePoll: () => void;
  onOpenAnalytics: (poll: PollItem) => void;
  onEditPoll: (poll: PollItem) => void;
  onToggleStatus: (poll: PollItem) => void;
  onDeletePoll: (pollId: string) => void;
  onNotifyFeedback: (message: string) => void;
}

export function MyPollsPage({
  polls,
  searchQuery,
  onClearSearch,
  onCreatePoll,
  onOpenAnalytics,
  onEditPoll,
  onToggleStatus,
  onDeletePoll,
  onNotifyFeedback,
}: MyPollsPageProps) {
  const [activeFilter, setActiveFilter] = useState<PollFilterTabId>('all');
  const [sortBy, setSortBy] = useState<PollSortOption>('recent');
  const [viewMode, setViewMode] = useState<PollViewMode>('list');
  const [showAllInList, setShowAllInList] = useState(false);
  const [shareTarget, setShareTarget] = useState<PollItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PollItem | null>(null);

  const counts = useMemo(() => computePollFilterCounts(polls), [polls]);

  const filteredPolls = useMemo(
    () =>
      filterAndSortPolls(polls, {
        filter: activeFilter,
        sort: sortBy,
        searchQuery,
      }),
    [polls, activeFilter, sortBy, searchQuery],
  );

  const visibleListPolls = useMemo(() => {
    const shouldCapDefaultFour =
      activeFilter === 'all' &&
      !searchQuery.trim() &&
      !showAllInList &&
      filteredPolls.length > 4;
    return shouldCapDefaultFour ? filteredPolls.slice(0, 4) : filteredPolls;
  }, [activeFilter, filteredPolls, searchQuery, showAllInList]);

  const handleMoreAction = (poll: PollItem, action: PollMoreAction) => {
    if (action === 'edit') {
      onEditPoll(poll);
      return;
    }

    if (action === 'copy') {
      const origin =
        typeof window !== 'undefined'
          ? window.location.origin
          : 'https://voxpop.live';
      const url = buildPollShareUrl(origin, poll);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      onNotifyFeedback(`Copied share link for "${poll.title}"`);
      return;
    }

    if (action === 'results') {
      onOpenAnalytics(poll);
      return;
    }

    if (action === 'toggle-status') {
      onToggleStatus(poll);
      return;
    }

    setDeleteTarget(poll);
  };

  const handleResetFilters = () => {
    setActiveFilter('all');
    setSortBy('recent');
    setShowAllInList(false);
    onClearSearch();
  };

  return (
    <section
      aria-label="My Polls workspace"
      className="rounded-[24px] border border-[#EDE3DC] bg-white px-5 py-5 sm:px-8 sm:py-7 shadow-[0_14px_34px_-16px_rgba(23,23,23,0.08)]"
    >
      <MyPollsHeader onCreatePoll={onCreatePoll} />

      <div className="mt-5">
        <PollFilterTabs
          activeFilter={activeFilter}
          counts={counts}
          onSelectFilter={(nextFilter) => {
            setActiveFilter(nextFilter);
            setShowAllInList(false);
          }}
        />
      </div>

      <div className="my-5 border-t border-[#EDE3DC]" role="separator" />

      <PollToolbar
        sortBy={sortBy}
        onChangeSort={setSortBy}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
      />

      <div className="mt-5">
        {viewMode === 'list' ? (
          <PollList
            polls={visibleListPolls}
            totalMatchingCount={filteredPolls.length}
            showingAll={showAllInList || activeFilter !== 'all' || Boolean(searchQuery.trim())}
            onToggleShowAll={() => setShowAllInList((prev) => !prev)}
            onResetFilters={handleResetFilters}
            onShare={setShareTarget}
            onAnalytics={onOpenAnalytics}
            onMoreAction={handleMoreAction}
          />
        ) : (
          <PollGrid
            polls={filteredPolls}
            onResetFilters={handleResetFilters}
            onShare={setShareTarget}
            onAnalytics={onOpenAnalytics}
            onMoreAction={handleMoreAction}
          />
        )}
      </div>

      <SharePollDialog poll={shareTarget} onClose={() => setShareTarget(null)} />

      <DeletePollDialog
        poll={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={(pollId) => {
          const title = deleteTarget?.title;
          onDeletePoll(pollId);
          setDeleteTarget(null);
          if (title) {
            onNotifyFeedback(`Deleted "${title}"`);
          }
        }}
      />
    </section>
  );
}
