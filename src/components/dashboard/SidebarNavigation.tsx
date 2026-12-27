import {
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  Compass,
  House,
  Plus,
  Settings,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import { SIDEBAR_NAV_ITEMS } from '../../data/dashboardData';
import type { DashboardNavId } from '../../types/dashboard';

const NAV_ICON_MAP: Record<DashboardNavId, LucideIcon> = {
  dashboard: House,
  'my-polls': ClipboardList,
  'create-poll': Plus,
  analytics: ChartNoAxesColumnIncreasing,
  'explore-polls': Compass,
  profile: UserRound,
  settings: Settings,
};

export interface SidebarNavigationProps {
  activeNav: DashboardNavId;
  onSelectNav: (id: DashboardNavId) => void;
}

export function SidebarNavigation({ activeNav, onSelectNav }: SidebarNavigationProps) {
  const primaryItems = SIDEBAR_NAV_ITEMS.filter((item) => item.group === 'primary');
  const accountItems = SIDEBAR_NAV_ITEMS.filter((item) => item.group === 'account');

  const renderItem = (id: DashboardNavId, label: string) => {
    const Icon = NAV_ICON_MAP[id];
    const isActive = activeNav === id;

    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectNav(id)}
        aria-current={isActive ? 'page' : undefined}
        className={[
          'flex w-full items-center gap-3.5 rounded-[14px] px-4 py-3 text-[15px] font-semibold transition-all duration-200 cursor-pointer text-left',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]',
          isActive
            ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-[0_10px_22px_-6px_rgba(241,90,36,0.45)]'
            : 'text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24]',
        ].join(' ')}
      >
        <Icon
          className={`h-[19px] w-[19px] shrink-0 ${isActive ? 'text-white' : 'text-[#393939]'}`}
          aria-hidden="true"
        />
        <span className="truncate">{label}</span>
      </button>
    );
  };

  return (
    <nav className="flex flex-col gap-1" aria-label="Dashboard navigation">
      {primaryItems.map((item) => renderItem(item.id, item.label))}

      <div className="my-3.5 border-t border-[#EDE3DC]" role="separator" />

      {accountItems.map((item) => renderItem(item.id, item.label))}
    </nav>
  );
}
