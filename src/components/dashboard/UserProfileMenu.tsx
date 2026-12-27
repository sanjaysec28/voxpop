import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings, UserRound } from 'lucide-react';
import { DASHBOARD_USER } from '../../data/dashboardData';
import type { DashboardNavId } from '../../types/dashboard';

export interface UserProfileMenuProps {
  onSelectNav: (id: DashboardNavId) => void;
  onExitToLanding: () => void;
  compactAvatarOnly?: boolean;
  avatarAlt?: string;
}

export function UserProfileMenu({
  onSelectNav,
  onExitToLanding,
  compactAvatarOnly = false,
  avatarAlt,
}: UserProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={compactAvatarOnly ? `Account menu for ${avatarAlt ?? DASHBOARD_USER.fullName}` : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        className={
          compactAvatarOnly
            ? 'flex h-10 w-10 items-center justify-center rounded-full border border-[#FFE1D2] bg-[#FFE8D9] p-0.5 transition-transform active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]'
            : 'flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-white/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]'
        }
      >
        <img
          src={DASHBOARD_USER.avatarSrc}
          alt={avatarAlt ?? DASHBOARD_USER.fullName}
          referrerPolicy="no-referrer"
          className={
            compactAvatarOnly
              ? 'h-full w-full rounded-full object-cover'
              : 'h-10 w-10 rounded-full object-cover border border-[#FFE1D2] bg-[#FFE8D9] shrink-0'
          }
        />
        {!compactAvatarOnly ? (
          <>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-[13px] font-bold text-[#171717] whitespace-nowrap">
                {DASHBOARD_USER.fullName}
              </p>
              <p className="text-[11px] font-medium text-[#5F5A56] whitespace-nowrap">
                {DASHBOARD_USER.role}
              </p>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-[#5F5A56] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </>
        ) : null}
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-52 rounded-2xl border border-[#EDE3DC] bg-white p-1.5 shadow-[0_18px_40px_-10px_rgba(23,23,23,0.14)] z-50"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onSelectNav('profile');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            <span>Profile</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onSelectNav('settings');
              setOpen(false);
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer"
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
            <span>Settings</span>
          </button>
          <div className="my-1 border-t border-[#EDE3DC]" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onExitToLanding();
            }}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#5F5A56] hover:bg-[#FAF7F2] hover:text-[#171717] cursor-pointer"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Back to Landing</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
