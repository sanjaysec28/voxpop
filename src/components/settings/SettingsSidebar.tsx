import {
  AlertTriangle,
  Bell,
  ListChecks,
  Palette,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { SETTINGS_CATEGORIES } from '../../data/settingsData';
import type { SettingsCategoryId } from '../../types/settings';

const CATEGORY_ICONS: Record<SettingsCategoryId, LucideIcon> = {
  account: UserRound,
  'profile-preferences': SlidersHorizontal,
  'poll-defaults': ListChecks,
  'privacy-security': ShieldCheck,
  notifications: Bell,
  appearance: Palette,
  sharing: Share2,
  'danger-zone': AlertTriangle,
};

export interface SettingsSidebarProps {
  activeCategory: SettingsCategoryId;
  onSelectCategory: (id: SettingsCategoryId) => void;
}

export function SettingsSidebar({
  activeCategory,
  onSelectCategory,
}: SettingsSidebarProps) {
  return (
    <nav aria-label="Workspace settings categories" className="w-full">
      {/* Desktop Vertical Settings Category List (>= lg) */}
      <div className="hidden lg:flex flex-col gap-1 rounded-[22px] border border-[#F2E5DC] bg-white p-3 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]">
        {SETTINGS_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          const isSelected = activeCategory === category.id;
          const isDanger = category.id === 'danger-zone';
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-current={isSelected ? 'true' : undefined}
              className={[
                'flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A0A]',
                isSelected
                  ? isDanger
                    ? 'bg-[#FEF2F2] text-[#DC2626]'
                    : 'bg-[#FFF0E7] text-[#FF5A0A]'
                  : isDanger
                    ? 'text-[#B91C1C] hover:bg-[#FEF2F2]/70'
                    : 'text-[#171717] hover:bg-[#FFF8F3] hover:text-[#FF5A0A]',
              ].join(' ')}
            >
              <Icon
                className={[
                  'h-[18px] w-[18px] shrink-0',
                  isSelected
                    ? isDanger
                      ? 'text-[#DC2626]'
                      : 'text-[#FF5A0A]'
                    : isDanger
                      ? 'text-[#DC2626]'
                      : 'text-[#77716D]',
                ].join(' ')}
                aria-hidden="true"
              />
              <span className="truncate">{category.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tablet & Mobile Horizontal Scrollable Category Bar (< lg) */}
      <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-1.5 no-scrollbar">
        {SETTINGS_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.id];
          const isSelected = activeCategory === category.id;
          const isDanger = category.id === 'danger-zone';
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-current={isSelected ? 'true' : undefined}
              className={[
                'inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer',
                isSelected
                  ? isDanger
                    ? 'border-[#FECACA] bg-[#FEF2F2] text-[#DC2626]'
                    : 'border-[#FFD4BA] bg-[#FFF0E7] text-[#FF5A0A]'
                  : 'border-[#F2E5DC] bg-white text-[#171717] hover:bg-[#FFF8F3]',
              ].join(' ')}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{category.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
