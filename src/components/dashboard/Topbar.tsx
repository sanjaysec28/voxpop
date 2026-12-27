import { useEffect, useRef, useState } from 'react';
import { Bell, Menu } from 'lucide-react';
import type { DashboardNavId, DashboardNotification } from '../../types/dashboard';
import { SearchBar } from './SearchBar';
import { UserProfileMenu } from './UserProfileMenu';

export interface TopbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  notifications: DashboardNotification[];
  onMarkAllRead: () => void;
  onSelectNav: (id: DashboardNavId) => void;
  onOpenMobileSidebar: () => void;
  onExitToLanding: () => void;
}

export function Topbar({
  searchQuery,
  onSearchChange,
  notifications,
  onMarkAllRead,
  onSelectNav,
  onOpenMobileSidebar,
  onExitToLanding,
}: TopbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    if (!notifOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [notifOpen]);

  return (
    <header className="sticky top-0 z-30 flex h-[74px] sm:h-[80px] w-full items-center justify-between gap-3 sm:gap-6 bg-[#FAF0E7]/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 border-b border-[#EDE3DC]/70">
      <div className="flex flex-1 items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          aria-label="Open dashboard menu"
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] shrink-0 cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <SearchBar value={searchQuery} onChange={onSearchChange} />
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* Notification Bell */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#EDE3DC] bg-white text-[#171717] shadow-[0_2px_8px_-4px_rgba(23,23,23,0.08)] transition-colors hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
            {unreadCount > 0 ? (
              <span
                className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#F15A24] ring-2 ring-white"
                aria-hidden="true"
              />
            ) : null}
          </button>

          {notifOpen ? (
            <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl border border-[#EDE3DC] bg-white p-3 shadow-[0_20px_44px_-12px_rgba(23,23,23,0.16)] z-50">
              <div className="flex items-center justify-between pb-2.5 border-b border-[#EDE3DC]">
                <p className="text-xs font-bold text-[#171717]">Notifications</p>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-[11px] font-semibold text-[#F15A24] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                ) : null}
              </div>
              <div className="mt-2 space-y-1.5">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl px-3 py-2 text-xs ${
                      item.unread ? 'bg-[#FFF0E7]/75' : 'bg-[#FAF7F2]/60'
                    }`}
                  >
                    <p className="font-semibold text-[#171717]">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#9CA3AF]">{item.timeAgo}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <UserProfileMenu onSelectNav={onSelectNav} onExitToLanding={onExitToLanding} />
      </div>
    </header>
  );
}
