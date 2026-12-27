import { useState, type ReactNode } from 'react';
import type { DashboardNavId, DashboardNotification } from '../../types/dashboard';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { MobileDashboardHeader } from './MobileDashboardHeader';
import { MobileSidebarDrawer } from './MobileSidebarDrawer';
import { MobileBottomNavigation } from './MobileBottomNavigation';

export interface DashboardLayoutProps {
  activeNav: DashboardNavId;
  onSelectNav: (id: DashboardNavId) => void;
  onCreatePoll: () => void;
  onNavigateHome: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  notifications: DashboardNotification[];
  onMarkAllRead: () => void;
  children: ReactNode;
}

export function DashboardLayout({
  activeNav,
  onSelectNav,
  onCreatePoll,
  onNavigateHome,
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  children,
}: DashboardLayoutProps) {
  const [tabletSidebarOpen, setTabletSidebarOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <div className="min-h-dvh w-full bg-[#FAF0E7] text-[#171717] flex">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={onSelectNav}
        onCreatePoll={onCreatePoll}
        onNavigateHome={onNavigateHome}
        mobileOpen={tabletSidebarOpen}
        onCloseMobile={() => setTabletSidebarOpen(false)}
      />

      <MobileSidebarDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        activeNav={activeNav}
        onSelectNav={onSelectNav}
        onCreatePoll={onCreatePoll}
        onNavigateHome={onNavigateHome}
      />

      <div className="flex flex-1 flex-col min-w-0">
        {/* Dedicated Mobile Header (<768px) */}
        <MobileDashboardHeader
          drawerOpen={mobileDrawerOpen}
          onOpenDrawer={() => setMobileDrawerOpen(true)}
          onNavigateHome={onNavigateHome}
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
          onSelectNav={onSelectNav}
          onExitToLanding={onNavigateHome}
        />

        {/* Preserved Tablet & Desktop Header (>=768px) */}
        <div className="hidden md:block">
          <Topbar
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            notifications={notifications}
            onMarkAllRead={onMarkAllRead}
            onSelectNav={onSelectNav}
            onOpenMobileSidebar={() => setTabletSidebarOpen(true)}
            onExitToLanding={onNavigateHome}
          />
        </div>

        <main className="flex-1 px-3.5 min-[390px]:px-4 md:px-6 lg:px-8 pb-24 md:pb-8 pt-3 md:pt-4">
          <div className="mx-auto w-full max-w-[1280px]">{children}</div>
        </main>

        <MobileBottomNavigation
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onCreatePoll={onCreatePoll}
        />
      </div>
    </div>
  );
}
