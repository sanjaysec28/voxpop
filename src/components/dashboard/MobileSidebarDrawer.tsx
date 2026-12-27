import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import type { DashboardNavId } from '../../types/dashboard';
import { SidebarNavigation } from './SidebarNavigation';
import { SidebarPromoCard } from './SidebarPromoCard';

export interface MobileSidebarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeNav: DashboardNavId;
  onSelectNav: (id: DashboardNavId) => void;
  onCreatePoll: () => void;
  onNavigateHome: () => void;
}

export function MobileSidebarDrawer({
  isOpen,
  onClose,
  activeNav,
  onSelectNav,
  onCreatePoll,
  onNavigateHome,
}: MobileSidebarDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          id="mobile-dashboard-drawer"
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile dashboard navigation drawer"
        >
          {/* Darkened translucent overlay */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171717]/35 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Slide-in Ivory Drawer (~280px or 80vw) */}
          <motion.aside
            initial={prefersReducedMotion ? false : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '-100%' }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-[min(280px,80vw)] flex-col justify-between overflow-y-auto bg-[#FAF0E7] px-5 py-5 border-r border-[#EDE3DC] shadow-[18px_0_44px_-12px_rgba(23,23,23,0.22)]"
          >
            <div>
              {/* Top header with logo + close button */}
              <div className="flex items-center justify-between pb-4 border-b border-[#EDE3DC]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateHome();
                  }}
                  aria-label="VOXPOP Home"
                  className="inline-flex items-center rounded-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15A24]"
                >
                  <VoxPopLogo variant="primary" size="sm" showRays={false} />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Navigation Items + Account Divider */}
              <div className="mt-5">
                <SidebarNavigation
                  activeNav={activeNav}
                  onSelectNav={(id) => {
                    onSelectNav(id);
                    onClose();
                  }}
                />
              </div>
            </div>

            {/* Bottom Promotional Card */}
            <div className="pt-6">
              <SidebarPromoCard
                onCreatePoll={() => {
                  onCreatePoll();
                  onClose();
                }}
              />
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
