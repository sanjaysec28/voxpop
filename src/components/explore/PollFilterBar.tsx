import { Clock, Flame, Sparkles, Users } from 'lucide-react';
import { EXPLORE_FILTER_CHIPS } from '../../data/explorePollsData';
import type {
  ExploreCategory,
  ExploreFilterChipId,
  ExploreSortOption,
} from '../../types/explore';
import { CategoryDropdown } from './CategoryDropdown';
import { SortDropdown } from './SortDropdown';

export interface PollFilterBarProps {
  activeChip: ExploreFilterChipId;
  onSelectChip: (chip: ExploreFilterChipId) => void;
  category: ExploreCategory;
  onChangeCategory: (category: ExploreCategory) => void;
  sortBy: ExploreSortOption;
  onChangeSort: (sort: ExploreSortOption) => void;
}

function renderChipIcon(id: ExploreFilterChipId, isActive: boolean) {
  if (id === 'trending') {
    return (
      <Flame
        className={`h-3.5 w-3.5 ${isActive ? 'fill-[#FF5A0A] text-[#FF5A0A]' : 'text-[#FF5A0A]'}`}
        aria-hidden="true"
      />
    );
  }
  if (id === 'live') {
    return (
      <span
        className="h-2.5 w-2.5 rounded-full bg-[#16A34A]"
        aria-hidden="true"
      />
    );
  }
  if (id === 'ending-soon') {
    return (
      <Clock
        className={`h-3.5 w-3.5 ${isActive ? 'text-[#F04400]' : 'text-[#5F5A56]'}`}
        aria-hidden="true"
      />
    );
  }
  if (id === 'most-voted') {
    return (
      <Sparkles
        className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
        aria-hidden="true"
      />
    );
  }
  return (
    <Users
      className={`h-3.5 w-3.5 ${isActive ? 'text-[#F04400]' : 'text-[#5F5A56]'}`}
      aria-hidden="true"
    />
  );
}

export function PollFilterBar({
  activeChip,
  onSelectChip,
  category,
  onChangeCategory,
  sortBy,
  onChangeSort,
}: PollFilterBarProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
      <div
        role="tablist"
        aria-label="Explore poll discovery filters"
        className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {EXPLORE_FILTER_CHIPS.map((chip) => {
          const isActive = activeChip === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectChip(chip.id)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'border-[#FF5A0A] bg-[#FFEFE4] text-[#F04400] shadow-[0_6px_14px_-8px_rgba(255,90,10,0.45)]'
                  : 'border-[#E8DCD4] bg-white text-[#171717] hover:border-[#F5CBB5] hover:bg-[#FFF9F4]'
              }`}
            >
              {renderChipIcon(chip.id, isActive)}
              <span>{chip.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
        <CategoryDropdown value={category} onChange={onChangeCategory} />
        <SortDropdown value={sortBy} onChange={onChangeSort} />
      </div>
    </div>
  );
}
