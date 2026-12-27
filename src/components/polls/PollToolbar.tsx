import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid, List } from 'lucide-react';
import type { PollSortOption, PollViewMode } from '../../types/poll';

export interface PollToolbarProps {
  sortBy: PollSortOption;
  onChangeSort: (sort: PollSortOption) => void;
  viewMode: PollViewMode;
  onChangeViewMode: (mode: PollViewMode) => void;
}

const SORT_OPTIONS: {
  value: PollSortOption;
  triggerLabel: string;
  menuLabel: string;
}[] = [
  { value: 'recent', triggerLabel: 'Recent', menuLabel: 'Newest first' },
  { value: 'oldest', triggerLabel: 'Oldest', menuLabel: 'Oldest first' },
  { value: 'votes', triggerLabel: 'Most votes', menuLabel: 'Most votes' },
  { value: 'engagement', triggerLabel: 'Engagement', menuLabel: 'Highest engagement' },
];

export function PollToolbar({
  sortBy,
  onChangeSort,
  viewMode,
  onChangeViewMode,
}: PollToolbarProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeOption =
    SORT_OPTIONS.find((opt) => opt.value === sortBy) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!sortOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSortOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [sortOpen]);

  return (
    <div className="flex items-center justify-between gap-3">
      {/* Left: Sort Dropdown */}
      <div ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => setSortOpen((prev) => !prev)}
          aria-expanded={sortOpen}
          aria-haspopup="listbox"
          className="inline-flex h-10 items-center gap-2.5 rounded-xl border border-[#EDE3DC] bg-white px-4 text-[13px] font-semibold text-[#171717] shadow-[0_2px_8px_-4px_rgba(23,23,23,0.06)] hover:bg-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <span>Sort by: {activeOption.triggerLabel}</span>
          <ChevronDown
            className={`h-4 w-4 text-[#5F5A56] transition-transform duration-150 ${sortOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {sortOpen ? (
          <div
            role="listbox"
            aria-label="Sort polls"
            className="absolute left-0 mt-1.5 w-48 rounded-xl border border-[#EDE3DC] bg-white p-1.5 shadow-[0_16px_34px_-10px_rgba(23,23,23,0.16)] z-40"
          >
            {SORT_OPTIONS.map((option) => {
              const selected = option.value === sortBy;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChangeSort(option.value);
                    setSortOpen(false);
                  }}
                  className={[
                    'flex w-full items-center rounded-lg px-3 py-2 text-xs font-semibold text-left cursor-pointer transition-colors',
                    selected
                      ? 'bg-[#FFF0E7] text-[#F15A24]'
                      : 'text-[#171717] hover:bg-[#FAF7F2]',
                  ].join(' ')}
                >
                  {option.menuLabel}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Right: List / Grid Segmented Toggle */}
      <div
        role="group"
        aria-label="Poll view mode"
        className="inline-flex items-center rounded-xl border border-[#EDE3DC] bg-white p-1 gap-1 shadow-[0_2px_8px_-4px_rgba(23,23,23,0.06)]"
      >
        <button
          type="button"
          onClick={() => onChangeViewMode('list')}
          aria-label="List view"
          aria-pressed={viewMode === 'list'}
          className={[
            'flex h-8 w-9 items-center justify-center rounded-lg transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]',
            viewMode === 'list'
              ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-[0_4px_12px_-4px_rgba(241,90,36,0.5)]'
              : 'text-[#171717] hover:bg-[#FAF7F2]',
          ].join(' ')}
        >
          <List className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onChangeViewMode('grid')}
          aria-label="Grid view"
          aria-pressed={viewMode === 'grid'}
          className={[
            'flex h-8 w-9 items-center justify-center rounded-lg transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]',
            viewMode === 'grid'
              ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-[0_4px_12px_-4px_rgba(241,90,36,0.5)]'
              : 'text-[#171717] hover:bg-[#FAF7F2]',
          ].join(' ')}
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
