import { VoxPopLogo } from '../brand/VoxPopLogo';
import type { AuthIntent } from '../../utils/landingNavigation';

export interface FooterProps {
  onNavigate: (href: string, id: string) => void;
  onAuthAction: (intent: Exclude<AuthIntent, null>) => void;
}

export function Footer({ onNavigate, onAuthAction }: FooterProps) {
  return (
    <footer className="border-t border-[#EDE3DC] bg-[#FAF7F2]/90">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Brand Lockup + Tagline */}
          <div className="flex flex-col items-start gap-2">
            <VoxPopLogo variant="compact" size="sm" showRays={false} />
            <p className="text-xs sm:text-sm font-medium text-[#5F5A56]">
              Every Voice. Every Vote. In Real Time.
            </p>
          </div>

          {/* Product & Auth Links */}
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#5F5A56]"
            aria-label="Footer navigation"
          >
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#features', 'features');
              }}
              className="hover:text-[#F15A24] transition-colors whitespace-nowrap"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#how-it-works', 'how-it-works');
              }}
              className="hover:text-[#F15A24] transition-colors whitespace-nowrap"
            >
              How It Works
            </a>
            <button
              type="button"
              onClick={() => onAuthAction('login')}
              className="hover:text-[#F15A24] transition-colors whitespace-nowrap cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onAuthAction('signup')}
              className="text-[#F15A24] hover:text-[#DF4B16] transition-colors whitespace-nowrap cursor-pointer"
            >
              Get Started
            </button>
          </nav>
        </div>

        <div className="mt-6 pt-5 border-t border-[#EDE3DC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} VOXPOP. All rights reserved.</p>
          <p>Built for real-time audience engagement.</p>
        </div>
      </div>
    </footer>
  );
}
