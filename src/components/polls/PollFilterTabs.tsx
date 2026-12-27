import type { PollFilterCountMap, PollFilterTabId } from '../../types/poll';

export interface PollFilterTabsProps {
  activeFilter: PollFilterTabId;
  counts: PollFilterCountMap;
  onSelectFilter: (filter: PollFilterTabId) => void;
}

const TAB_CONFIG: {
  id: PollFilterTabId;
  label: string;
  dotColor?: string;
}[] = [
  { id: 'all', label: 'All Polls' },
  { id: 'live', label: 'Live', dotColor: '#EF4444' },
  { id: 'active', label: 'Active', dotColor: '#22C55E' },
  { id: 'closed', label: 'Closed', dotColor: '#8B8D94' },
  { id: 'drafts', label: 'Drafts', dotColor: '#F59E0B' },
];

export function PollFilterTabs({
  activeFilter,
  counts,
  onSelectFilter,
}: PollFilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter polls by status"
      className="flex flex-wrap items-center gap-2.5"
    >
      {TAB_CONFIG.map((tab) => {
        const isSelected = activeFilter === tab.id;
        const count = counts[tab.id];

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectFilter(tab.id)}
            className={[
              'inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]',
              isSelected
                ? 'border border-[#FFD4B8] bg-[#FFEADF] text-[#F15A24]'
                : 'border border-[#EDE3DC] bg-[#FAF7F2]/80 text-[#171717] hover:bg-[#FFF0E7] hover:border-[#FFD4B8]',
            ].join(' ')}
          >
            {tab.dotColor ? (
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: tab.dotColor }}
                aria-hidden="true"
              />
            ) : null}
            <span>
              {tab.label} ({count})
            </span>
          </button>
        );
      })}
    </div>
  );
}
