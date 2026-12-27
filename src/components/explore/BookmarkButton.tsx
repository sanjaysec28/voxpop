import { Bookmark } from 'lucide-react';

export interface BookmarkButtonProps {
  bookmarked: boolean;
  pollQuestion: string;
  onToggle: () => void;
}

export function BookmarkButton({
  bookmarked,
  pollQuestion,
  onToggle,
}: BookmarkButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={bookmarked}
      aria-label={
        bookmarked
          ? `Remove bookmark for ${pollQuestion}`
          : `Bookmark ${pollQuestion}`
      }
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer ${
        bookmarked
          ? 'bg-[#FFEFE4] text-[#FF5A0A]'
          : 'text-[#5F5A56] hover:bg-white/75 hover:text-[#171717]'
      }`}
    >
      <Bookmark
        className={`h-4.5 w-4.5 ${bookmarked ? 'fill-[#FF5A0A]' : ''}`}
        aria-hidden="true"
      />
    </button>
  );
}
