import { Clock, Flame, Sparkles, Users } from 'lucide-react';
import type { ExploreBadgeVariant } from '../../types/explore';

export interface CategoryBadgeProps {
  variant: ExploreBadgeVariant;
}

export function CategoryBadge({ variant }: CategoryBadgeProps) {
  if (variant === 'Trending') {
    return (
      <span className="inline-flex h-6.5 items-center gap-1 rounded-full bg-[#FFE4DC] px-2.5 text-[11.5px] font-bold text-[#E04318] whitespace-nowrap">
        <Flame className="h-3.5 w-3.5 fill-[#F04400] text-[#F04400]" aria-hidden="true" />
        <span>Trending</span>
      </span>
    );
  }

  if (variant === 'Live') {
    return (
      <span className="inline-flex h-6.5 items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 text-[11.5px] font-bold text-[#15803D] whitespace-nowrap">
        <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
        <span>Live</span>
      </span>
    );
  }

  if (variant === 'Popular') {
    return (
      <span className="inline-flex h-6.5 items-center gap-1 rounded-full bg-[#EDE9FE] px-2.5 text-[11.5px] font-bold text-[#6D28D9] whitespace-nowrap">
        <Sparkles className="h-3.5 w-3.5 fill-[#7C3AED] text-[#7C3AED]" aria-hidden="true" />
        <span>Popular</span>
      </span>
    );
  }

  if (variant === 'Ending Soon') {
    return (
      <span className="inline-flex h-6.5 items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 text-[11.5px] font-bold text-[#B45309] whitespace-nowrap">
        <Clock className="h-3.5 w-3.5 text-[#D97706]" aria-hidden="true" />
        <span>Ending Soon</span>
      </span>
    );
  }

  return (
    <span className="inline-flex h-6.5 items-center gap-1 rounded-full bg-[#DBEAFE] px-2.5 text-[11.5px] font-bold text-[#1D4ED8] whitespace-nowrap">
      <Users className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
      <span>Community</span>
    </span>
  );
}
