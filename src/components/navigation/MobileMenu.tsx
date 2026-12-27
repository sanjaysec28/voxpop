import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import type { AuthIntent, NavItem } from '../../utils/landingNavigation';

export interface MobileMenuProps {
  isOpen: boolean;
  items: NavItem[];
  activeId: string;
  onClose: () => void;
  onNavigate: (href: string, id: string) => void;
  onAuthAction: (intent: Exclude<AuthIntent, null>) => void;
}

export function MobileMenu({
  isOpen,
  items,
  activeId,
  onClose,
  onNavigate,
  onAuthAction,
}: MobileMenuProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          {/* Warm translucent backdrop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171717]/25 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-down bright ivory drawer */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-3 mt-3 rounded-3xl border border-[#EDE3DC] bg-[#FAF7F2] p-5 shadow-[0_20px_48px_-12px_rgba(23,23,23,0.18)]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EDE3DC]">
              <VoxPopLogo variant="compact" size="sm" showRays={false} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white text-[#171717] transition-colors hover:bg-[#FFF0E7] hover:text-[#F15A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1.5" aria-label="Mobile links">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.href, item.id);
                      onClose();
                    }}
                    className={[
                      'flex min-h-[44px] items-center rounded-xl px-3.5 text-base font-semibold transition-colors',
                      isActive
                        ? 'bg-[#FFE1D2]/75 text-[#F15A24]'
                        : 'text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24]',
                    ].join(' ')}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3 pt-4 border-t border-[#EDE3DC]">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAuthAction('login');
                }}
                className="flex min-h-[44px] items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-4 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#FFF0E7]"
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAuthAction('signup');
                }}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(241,90,36,0.45)] transition-all hover:brightness-105"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
