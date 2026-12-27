import { X } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import type { DashboardNavId } from '../../types/dashboard';
import { SidebarNavigation } from './SidebarNavigation';
import { SidebarPromoCard } from './SidebarPromoCard';

export interface SidebarProps {
  activeNav: DashboardNavId;
  onSelectNav: (id: DashboardNavId) => void;
  onCreatePoll: () => void;
  onNavigateHome: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({
  activeNav,
  onSelectNav,
  onCreatePoll,
  onNavigateHome,
  mobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const renderSidebarContent = (showCloseButton: boolean) => (
    <div className="flex h-full flex-col justify-between bg-[#FAF5F0] px-6 py-6 border-r border-[#EDE3DC]">
      <div>
        <div className="flex items-center justify-between mb-7 px-1">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15A24]"
            aria-label="VOXPOP Home"
          >
            <VoxPopLogo variant="primary" size="md" showRays={false} />
          </button>

          {showCloseButton && onCloseMobile ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          ) : null}
        </div>

        <SidebarNavigation
          activeNav={activeNav}
          onSelectNav={(id) => {
            onSelectNav(id);
            onCloseMobile?.();
          }}
        />
      </div>

      <div className="pt-6">
        <SidebarPromoCard
          onCreatePoll={() => {
            onCreatePoll();
            onCloseMobile?.();
          }}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar (~272px at 1440px, ~306px at 1600px) */}
      <aside className="hidden lg:block w-[272px] xl:w-[304px] shrink-0 h-dvh sticky top-0">
        {renderSidebarContent(false)}
      </aside>

      {/* Tablet Slide-Over Drawer (768px-1023px; <768px uses MobileSidebarDrawer) */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 hidden md:block lg:hidden" role="dialog" aria-modal="true" aria-label="Dashboard menu">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#171717]/25 backdrop-blur-xs"
            aria-hidden="true"
          />
          <div className="relative z-10 h-full w-[290px] max-w-[85vw] shadow-2xl">
            {renderSidebarContent(true)}
          </div>
        </div>
      ) : null}
    </>
  );
}
