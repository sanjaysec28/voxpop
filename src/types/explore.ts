export type ExploreFilterChipId =
  | 'trending'
  | 'live'
  | 'ending-soon'
  | 'most-voted'
  | 'community';

export type ExploreCategory =
  | 'All Categories'
  | 'Technology'
  | 'Education'
  | 'Entertainment'
  | 'College & Campus'
  | 'Lifestyle'
  | 'Sports'
  | 'Community'
  | 'Business';

export type ExploreSortOption =
  | 'popular'
  | 'recent'
  | 'most-votes'
  | 'ending-soon';

export type ExploreBadgeVariant =
  | 'Trending'
  | 'Live'
  | 'Popular'
  | 'Ending Soon'
  | 'Community';

export type ExploreIllustrationKind =
  | 'laptop'
  | 'calendar'
  | 'rocket'
  | 'books'
  | 'target'
  | 'grad-cap';

export type ExploreCardTheme =
  | 'lavender'
  | 'peach'
  | 'light-purple'
  | 'warm-cream'
  | 'pastel-blue'
  | 'lavender-pink';

export interface PublicPollOption {
  id: string;
  text: string;
  votes: number;
}

export interface PublicPollItem {
  id: string;
  shareSlug: string;
  badge: ExploreBadgeVariant;
  category: Exclude<ExploreCategory, 'All Categories'>;
  question: string;
  description: string;
  creatorName: string;
  creatorRole: string;
  votesCount: number;
  optionsCount: number;
  options: PublicPollOption[];
  endsInLabel: string;
  hoursRemaining: number;
  isUrgentEnding?: boolean;
  createdOrderHoursAgo: number;
  popularityRank: number;
  illustration: ExploreIllustrationKind;
  theme: ExploreCardTheme;
  status: 'Live' | 'Closed';
  filterTags: ExploreFilterChipId[];
}

export interface PublicPollOptionWithShare extends PublicPollOption {
  percentage: number;
}
