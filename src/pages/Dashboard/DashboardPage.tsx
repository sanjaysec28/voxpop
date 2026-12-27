import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Settings,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { WelcomeBanner } from '../../components/dashboard/WelcomeBanner';
import { StatsGrid } from '../../components/dashboard/StatsGrid';
import { RecentPolls } from '../../components/dashboard/RecentPolls';
import { VoteActivity } from '../../components/dashboard/VoteActivity';
import { MobileWelcomeBanner } from '../../components/dashboard/MobileWelcomeBanner';
import { MobileStatsGrid } from '../../components/dashboard/MobileStatsGrid';
import { MobileRecentPolls } from '../../components/dashboard/MobileRecentPolls';
import { MobileVoteActivity } from '../../components/dashboard/MobileVoteActivity';
import { AnalyticsPage } from '../Analytics/AnalyticsPage';
import { CreatePollPage } from '../CreatePoll/CreatePollPage';
import { ExplorePollsPage } from '../ExplorePolls/ExplorePollsPage';
import { MyPollsPage } from '../MyPolls/MyPollsPage';
import { PublicPollDetailPage } from '../PublicPoll/PublicPollDetailPage';
import {
  DASHBOARD_STATS,
  INITIAL_NOTIFICATIONS,
  RECENT_POLLS,
} from '../../data/dashboardData';
import { INITIAL_PUBLIC_POLLS } from '../../data/explorePollsData';
import { MY_POLLS_DATA } from '../../data/pollsData';
import type {
  DashboardNavId,
  DashboardNotification,
  RecentPollItem,
} from '../../types/dashboard';
import type { PublicPollItem } from '../../types/explore';
import type { PollItem } from '../../types/poll';
import { filterPollsByQuery } from '../../utils/dashboardHelpers';
import {
  applyVoteToPublicPoll,
  toggleBookmarkId,
} from '../../utils/explorePollsHelpers';

const BOOKMARKS_STORAGE_KEY = 'voxpop_bookmarked_polls_v1';
const VOTES_STORAGE_KEY = 'voxpop_public_votes_v1';

export interface DashboardPageProps {
  onNavigateLanding: () => void;
  initialNav?: DashboardNavId;
  initialPublicPollSlug?: string | null;
  onNavChange?: (nav: DashboardNavId) => void;
}

const SUBVIEW_META: Record<
  Exclude<
    DashboardNavId,
    'dashboard' | 'my-polls' | 'create-poll' | 'analytics' | 'explore-polls'
  >,
  { title: string; subtitle: string; icon: LucideIcon }
> = {
  profile: {
    title: 'Creator Profile',
    subtitle:
      'Review your public VOXPOP creator identity, display details, and session preferences.',
    icon: UserRound,
  },
  settings: {
    title: 'Workspace Settings',
    subtitle:
      'Configure default poll privacy, live notification alerts, and sharing preferences.',
    icon: Settings,
  },
};

export function DashboardPage({
  onNavigateLanding,
  initialNav = 'dashboard',
  initialPublicPollSlug = null,
  onNavChange,
}: DashboardPageProps) {
  const [activeNav, setActiveNavState] = useState<DashboardNavId>(initialNav);
  const [searchQuery, setSearchQuery] = useState('');
  const [polls, setPolls] = useState<RecentPollItem[]>(RECENT_POLLS);
  const [managedPolls, setManagedPolls] = useState<PollItem[]>(MY_POLLS_DATA);
  const [publicPolls, setPublicPolls] =
    useState<PublicPollItem[]>(INITIAL_PUBLIC_POLLS);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [votedPollChoices, setVotedPollChoices] = useState<
    Record<string, string>
  >(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(VOTES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [activePublicPollId, setActivePublicPollId] = useState<string | null>(
    () => {
      if (!initialPublicPollSlug) return null;
      const found = INITIAL_PUBLIC_POLLS.find(
        (p) => p.shareSlug === initialPublicPollSlug || p.id === initialPublicPollSlug,
      );
      return found ? found.id : null;
    },
  );
  const [focusedAnalyticsPollId, setFocusedAnalyticsPollId] = useState<
    string | null
  >(null);
  const [editingPoll, setEditingPoll] = useState<PollItem | null>(null);
  const [notifications, setNotifications] =
    useState<DashboardNotification[]>(INITIAL_NOTIFICATIONS);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  useEffect(() => {
    setActiveNavState(initialNav);
  }, [initialNav]);

  useEffect(() => {
    if (!initialPublicPollSlug) return;
    const found = publicPolls.find(
      (p) => p.shareSlug === initialPublicPollSlug || p.id === initialPublicPollSlug,
    );
    if (found) {
      setActivePublicPollId(found.id);
    }
  }, [initialPublicPollSlug, publicPolls]);

  const setActiveNav = useCallback(
    (nextNav: DashboardNavId) => {
      if (nextNav !== 'create-poll') {
        setEditingPoll(null);
      }
      if (nextNav !== 'analytics') {
        setFocusedAnalyticsPollId(null);
      }
      if (nextNav !== 'explore-polls') {
        setActivePublicPollId(null);
      }
      setActiveNavState(nextNav);
      onNavChange?.(nextNav);
    },
    [onNavChange],
  );

  useEffect(() => {
    if (!feedbackMessage) return;
    const timer = window.setTimeout(() => {
      setFeedbackMessage(null);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [feedbackMessage]);

  const filteredPolls = useMemo(
    () => filterPollsByQuery(polls, searchQuery),
    [polls, searchQuery],
  );

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }, []);

  const handlePollAction = useCallback(
    (pollId: string, action: 'results' | 'copy' | 'toggle-status') => {
      const target = polls.find((p) => p.id === pollId);
      if (!target) return;

      if (action === 'results') {
        setFeedbackMessage(`Viewing summary for "${target.title}"`);
        return;
      }

      if (action === 'copy') {
        const shareUrl = `${window.location.origin}/?poll=${encodeURIComponent(pollId)}`;
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(shareUrl).catch(() => {});
        }
        setFeedbackMessage(`Copied share link for "${target.title}"`);
        return;
      }

      const nextStatus = target.status === 'Closed' ? 'Active' : 'Closed';
      setPolls((prev) =>
        prev.map((item) =>
          item.id === pollId ? { ...item, status: nextStatus } : item,
        ),
      );
      setFeedbackMessage(`Updated "${target.title}" to ${nextStatus}`);
    },
    [polls],
  );

  const handleToggleManagedPollStatus = useCallback((poll: PollItem) => {
    const nextStatus =
      poll.status === 'Closed'
        ? 'Active'
        : poll.status === 'Draft'
          ? 'Active'
          : 'Closed';
    setManagedPolls((prev) =>
      prev.map((item) =>
        item.id === poll.id ? { ...item, status: nextStatus } : item,
      ),
    );
    setFeedbackMessage(`Updated "${poll.title}" to ${nextStatus}`);
  }, []);

  const handleDeleteManagedPoll = useCallback((pollId: string) => {
    setManagedPolls((prev) => prev.filter((item) => item.id !== pollId));
  }, []);

  const handlePollCreated = useCallback(
    (newPoll: PollItem) => {
      if (editingPoll) {
        setManagedPolls((prev) =>
          prev.map((item) =>
            item.id === editingPoll.id
              ? {
                  ...item,
                  title: newPoll.title,
                  status: newPoll.status,
                  createdAtLabel:
                    newPoll.status === 'Draft' ? 'Draft updated' : 'Updated just now',
                }
              : item,
          ),
        );
        setEditingPoll(null);
        return;
      }
      setManagedPolls((prev) => [newPoll, ...prev]);
    },
    [editingPoll],
  );

  const handleToggleBookmark = useCallback((pollId: string) => {
    setBookmarkedIds((prev) => {
      const next = toggleBookmarkId(prev, pollId);
      try {
        window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }, []);

  const handleOpenPublicPoll = useCallback((poll: PublicPollItem) => {
    setActivePublicPollId(poll.id);
    if (typeof window !== 'undefined') {
      window.history.pushState(
        { route: 'dashboard', nav: 'explore-polls', pollSlug: poll.shareSlug },
        '',
        `/poll/${poll.shareSlug}`,
      );
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToExplore = useCallback(() => {
    setActivePublicPollId(null);
    if (typeof window !== 'undefined' && window.location.pathname !== '/explore-polls') {
      window.history.pushState(
        { route: 'dashboard', nav: 'explore-polls' },
        '',
        '/explore-polls',
      );
    }
  }, []);

  const handleSubmitPublicVote = useCallback(
    (pollId: string, optionId: string) => {
      setVotedPollChoices((prev) => {
        if (prev[pollId]) return prev;
        const next = { ...prev, [pollId]: optionId };
        try {
          window.localStorage.setItem(VOTES_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage quota issues
        }
        return next;
      });
      setPublicPolls((prev) =>
        prev.map((item) =>
          item.id === pollId ? applyVoteToPublicPoll(item, optionId) : item,
        ),
      );
      setFeedbackMessage('Your vote has been recorded in real time!');
    },
    [],
  );

  const activePublicPoll = useMemo(
    () => publicPolls.find((p) => p.id === activePublicPollId) ?? null,
    [publicPolls, activePublicPollId],
  );

  const subview =
    activeNav !== 'dashboard' &&
    activeNav !== 'my-polls' &&
    activeNav !== 'create-poll' &&
    activeNav !== 'analytics' &&
    activeNav !== 'explore-polls'
      ? SUBVIEW_META[activeNav]
      : null;
  const SubviewIcon = subview?.icon;

  return (
    <DashboardLayout
      activeNav={activeNav}
      onSelectNav={(id) => {
        setActiveNav(id);
      }}
      onCreatePoll={() => {
        setEditingPoll(null);
        setActiveNav('create-poll');
      }}
      onNavigateHome={onNavigateLanding}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      notifications={notifications}
      onMarkAllRead={handleMarkAllRead}
    >
      {feedbackMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-[#FFE1D2] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#171717] shadow-[0_8px_20px_-10px_rgba(241,90,36,0.25)]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#F15A24] shrink-0" aria-hidden="true" />
            <span>{feedbackMessage}</span>
          </span>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="text-xs font-semibold text-[#5F5A56] hover:text-[#171717] cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {activeNav === 'dashboard' ? (
        <>
          {/* Dedicated Mobile Dashboard (<768px) matching mobile reference */}
          <div className="md:hidden space-y-3.5">
            <MobileWelcomeBanner
              onCreatePoll={() => {
                setEditingPoll(null);
                setActiveNav('create-poll');
              }}
              onExplorePolls={() => setActiveNav('explore-polls')}
            />

            <MobileStatsGrid stats={DASHBOARD_STATS} />

            <MobileRecentPolls
              polls={filteredPolls}
              onViewAll={() => setActiveNav('my-polls')}
              onPollAction={handlePollAction}
            />

            <MobileVoteActivity />
          </div>

          {/* Preserved Tablet & Desktop Dashboard (>=768px) */}
          <div className="hidden md:block space-y-5">
            <WelcomeBanner
              onCreatePoll={() => {
                setEditingPoll(null);
                setActiveNav('create-poll');
              }}
              onExplorePolls={() => setActiveNav('explore-polls')}
            />

            <StatsGrid stats={DASHBOARD_STATS} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7">
                <RecentPolls
                  polls={filteredPolls}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                  onViewAll={() => setActiveNav('my-polls')}
                  onPollAction={handlePollAction}
                />
              </div>

              <div className="lg:col-span-5">
                <VoteActivity />
              </div>
            </div>
          </div>
        </>
      ) : activeNav === 'my-polls' ? (
        <MyPollsPage
          polls={managedPolls}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onCreatePoll={() => {
            setEditingPoll(null);
            setActiveNav('create-poll');
          }}
          onOpenAnalytics={(poll) => {
            setFocusedAnalyticsPollId(poll.id);
            setFeedbackMessage(`Opened analytics for "${poll.title}"`);
            setActiveNav('analytics');
          }}
          onEditPoll={(poll) => {
            setEditingPoll(poll);
            setFeedbackMessage(`Editing "${poll.title}" in Create Poll workspace`);
            setActiveNav('create-poll');
          }}
          onToggleStatus={handleToggleManagedPollStatus}
          onDeletePoll={handleDeleteManagedPoll}
          onNotifyFeedback={setFeedbackMessage}
        />
      ) : activeNav === 'create-poll' ? (
        <CreatePollPage
          editingPoll={editingPoll}
          onPollCreated={handlePollCreated}
          onViewMyPolls={() => setActiveNav('my-polls')}
          onNotifyFeedback={setFeedbackMessage}
        />
      ) : activeNav === 'analytics' ? (
        <AnalyticsPage
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onViewAllPolls={() => setActiveNav('my-polls')}
          initialFocusedPollId={focusedAnalyticsPollId}
        />
      ) : activeNav === 'explore-polls' ? (
        activePublicPoll ? (
          <PublicPollDetailPage
            poll={activePublicPoll}
            votedOptionId={votedPollChoices[activePublicPoll.id] ?? null}
            onSubmitVote={handleSubmitPublicVote}
            onBackToExplore={handleBackToExplore}
          />
        ) : (
          <ExplorePollsPage
            polls={publicPolls}
            bookmarkedIds={bookmarkedIds}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
            onToggleBookmark={handleToggleBookmark}
            onOpenPoll={handleOpenPublicPoll}
          />
        )
      ) : subview && SubviewIcon ? (
        <section className="rounded-[24px] border border-[#EDE3DC] bg-white p-8 sm:p-10 shadow-[0_14px_34px_-16px_rgba(23,23,23,0.08)]">
          <div className="max-w-xl">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF0E7] text-[#F15A24]">
              <SubviewIcon className="h-6 w-6" aria-hidden="true" />
            </div>

            <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#171717]">
              {subview.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5F5A56]">
              {subview.subtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-[#9CA3AF]">
              This workspace connects to live Go + Gin polling endpoints in the next stage.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveNav('dashboard')}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 text-sm font-semibold text-white cursor-pointer shadow-[0_10px_22px_-6px_rgba(241,90,36,0.45)] transition-all hover:brightness-105"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </button>

              <button
                type="button"
                onClick={onNavigateLanding}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#EDE3DC] bg-[#FAF7F2] px-5 text-sm font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer"
              >
                Return to Landing Page
              </button>
            </div>
          </div>
        </section>
      ) : null}
    </DashboardLayout>
  );
}
