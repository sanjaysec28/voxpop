import { ArrowUpDown, ChevronDown } from 'lucide-react';
import { EXPLORE_SORT_OPTIONS } from '../../data/explorePollsData';
import type { ExploreSortOption } from '../../types/explore';

export interface SortDropdownProps {
  value: ExploreSortOption;
  onChange: (nextSort: ExploreSortOption) => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="relative inline-flex w-full sm:w-auto items-center min-w-0">
      <ArrowUpDown
        className="pointer-events-none absolute left-3 h-4 w-4 text-[#5F5A56]"
        aria-hidden="true"
      />
      <select
        aria-label="Sort public polls"
        value={value}
        onChange={(e) => onChange(e.target.value as ExploreSortOption)}
        className="h-10 w-full sm:w-auto sm:min-w-[172px] appearance-none rounded-full border border-[#E8DCD4] bg-white pl-8.5 pr-8 text-[12.5px] sm:text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#D9C9BD] focus:border-[#FF5A0A] focus:outline-none focus:ring-2 focus:ring-[#FFE3D0] cursor-pointer truncate"
      >
        {EXPLORE_SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 h-4 w-4 text-[#5F5A56]"
        aria-hidden="true"
      />
    </div>
  );
}
