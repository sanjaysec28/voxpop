import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import { LANDING_NAV_ITEMS, type AuthIntent } from '../../utils/landingNavigation';
import { MobileMenu } from './MobileMenu';

export interface NavbarProps {
  activeId: string;
  onNavigate: (href: string, id: string) => void;
  onAuthAction: (intent: Exclude<AuthIntent, null>) => void;
}

export function Navbar({ activeId, onNavigate, onAuthAction }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 w-full bg-[#FAF0E7]/90 backdrop-blur-md border-b border-[#EDE3DC]/70"
      >
        <div className="mx-auto flex h-16 md:h-[74px] max-w-[1220px] items-center justify-between gap-2 md:gap-8 px-3.5 sm:px-6 lg:px-8">
          {/* Left: Official VOXPOP Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#home', 'home');
            }}
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F15A24] rounded-lg"
            aria-label="VOXPOP Home"
          >
            <span className="hidden sm:inline-flex">
              <VoxPopLogo variant="primary" size="md" showRays={false} />
            </span>
            <span className="inline-flex sm:hidden">
              <VoxPopLogo variant="compact" size="sm" showRays={false} />
            </span>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2" aria-label="Primary navigation">
            {LANDING_NAV_ITEMS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href, item.id);
                  }}
                  className={[
                    'px-3.5 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]',
                    isActive
                      ? 'bg-[#FFE1D2]/85 text-[#171717]'
                      : 'text-[#393939] hover:text-[#F15A24] hover:bg-[#FFF0E7]',
                  ].join(' ')}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Login, Get Started CTA, and Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onAuthAction('login')}
              className="inline-flex min-h-[38px] sm:min-h-[42px] items-center justify-center rounded-full border border-[#171717]/20 bg-white/80 px-3.5 sm:px-5 text-xs sm:text-sm font-semibold text-[#171717] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 hover:bg-[#FFF0E7] hover:border-[#F15A24]/45 hover:text-[#F15A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => onAuthAction('signup')}
              className="inline-flex min-h-[38px] sm:min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-3.5 sm:px-5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_18px_-6px_rgba(241,90,36,0.48)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#EDE3DC] bg-white/90 text-[#171717] shrink-0 cursor-pointer transition-colors hover:bg-[#FFF0E7] hover:text-[#F15A24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        items={LANDING_NAV_ITEMS}
        activeId={activeId}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={onNavigate}
        onAuthAction={onAuthAction}
      />
    </>
  );
}
