import {
  ChartNoAxesColumnIncreasing,
  ClipboardList,
  House,
  Plus,
  UserRound,
} from 'lucide-react';
import type { DashboardNavId } from '../../types/dashboard';

export interface MobileBottomNavigationProps {
  activeNav: DashboardNavId;
  onSelectNav: (id: DashboardNavId) => void;
  onCreatePoll: () => void;
}

export function MobileBottomNavigation({
  activeNav,
  onSelectNav,
  onCreatePoll,
}: MobileBottomNavigationProps) {
  const renderTab = (
    id: Extract<DashboardNavId, 'dashboard' | 'my-polls' | 'analytics' | 'profile'>,
    label: string,
    Icon: typeof House,
  ) => {
    const isActive = activeNav === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectNav(id)}
        aria-current={isActive ? 'page' : undefined}
        className="flex flex-col items-center justify-center py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <span
          className={[
            'flex flex-col items-center justify-center rounded-2xl px-2.5 py-1 transition-colors duration-150',
            isActive ? 'bg-[#FFF0E7] text-[#F15A24]' : 'text-[#171717] hover:text-[#F15A24]',
          ].join(' ')}
        >
          <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
          <span
            className={[
              'mt-0.5 text-[10px] leading-tight whitespace-nowrap',
              isActive ? 'font-bold text-[#F15A24]' : 'font-semibold text-[#171717]',
            ].join(' ')}
          >
            {label}
          </span>
        </span>
      </button>
    );
  };

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 rounded-t-[24px] border-t border-[#EDE3DC] bg-white/95 backdrop-blur-md shadow-[0_-10px_28px_-12px_rgba(23,23,23,0.12)] pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="mx-auto grid h-[64px] max-w-lg grid-cols-5 items-center px-1.5">
        {renderTab('dashboard', 'Dashboard', House)}
        {renderTab('my-polls', 'My Polls', ClipboardList)}

        {/* Prominent Center Create Poll Button */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={onCreatePoll}
            aria-label="Create Poll"
            aria-current={activeNav === 'create-poll' ? 'page' : undefined}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6A1A] to-[#F15A24] text-white shadow-[0_8px_20px_-4px_rgba(241,90,36,0.55)] transition-transform active:scale-95 hover:brightness-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <Plus className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        {renderTab('analytics', 'Analytics', ChartNoAxesColumnIncreasing)}
        {renderTab('profile', 'Profile', UserRound)}
      </div>
    </nav>
  );
}
