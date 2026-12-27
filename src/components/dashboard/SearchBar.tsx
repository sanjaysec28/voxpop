import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative w-full max-w-[490px]">
      <label htmlFor="dashboard-search" className="sr-only">
        Search polls, results, or topics
      </label>
      <Search
        className="pointer-events-none absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-[17px] w-[17px] sm:h-[18px] sm:w-[18px] text-[#5F5A56]"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id="dashboard-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search polls, results, or topics..."
        className="h-11 w-full rounded-xl border border-[#EDE3DC] bg-white pl-9 pr-8 sm:pl-11 sm:pr-20 text-xs sm:text-sm font-medium text-[#171717] placeholder:text-[#9CA3AF] shadow-[0_2px_8px_-4px_rgba(23,23,23,0.06)] transition-colors focus:border-[#F15A24]/60 focus:outline-none focus:ring-2 focus:ring-[#FFE1D2]"
      />

      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2 sm:right-14 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-md text-[#9CA3AF] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1"
      >
        <kbd className="rounded-md border border-[#EDE3DC] bg-[#FAF7F2] px-1.5 py-0.5 text-[11px] font-semibold text-[#5F5A56]">
          Ctrl
        </kbd>
        <kbd className="rounded-md border border-[#EDE3DC] bg-[#FAF7F2] px-1.5 py-0.5 text-[11px] font-semibold text-[#5F5A56]">
          K
        </kbd>
      </div>
    </div>
  );
}
