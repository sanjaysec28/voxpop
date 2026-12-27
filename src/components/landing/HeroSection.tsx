import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BarChart3, Play, Users, Zap } from 'lucide-react';
import type { AuthIntent } from '../../utils/landingNavigation';
import { HERO_POLL_OPTIONS } from './FloatingPollCard';
import { HeroIllustration } from './HeroIllustration';
import { StatisticsRow } from './StatisticsRow';

export interface HeroSectionProps {
  onAuthAction: (intent: Exclude<AuthIntent, null>) => void;
  onViewDemo: () => void;
}

export function HeroSection({ onAuthAction, onViewDemo }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-5 pb-8 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-6">
      {/* Subtle decorative warm peach shapes and tiny star accents matching desktop reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 z-0 h-[340px] w-[260px] rounded-full bg-gradient-to-br from-[#FFE1D2]/70 to-[#FAF0E7]/0 blur-2xl"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-[2.5%] top-[46%] z-0 h-4 w-4 text-[#F15A24]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN (Centered on Mobile, Left-aligned on Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFE1D2] bg-[#FFF0E7] px-3.5 py-1.5 shadow-[0_2px_8px_-4px_rgba(241,90,36,0.2)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F15A24] text-white">
                <Zap className="h-3 w-3 fill-current" aria-hidden="true" />
              </span>
              <span className="text-xs sm:text-[13px] font-semibold text-[#393939]">
                Real-Time Polling Platform
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-4 sm:mt-5 text-[2.15rem] sm:text-[3rem] lg:text-[3.5rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#171717] [text-wrap:balance]">
              Turn Questions into{' '}
              <span className="block text-[#F15A24]">Live Conversations.</span>
            </h1>

            {/* Description */}
            <p className="mt-3.5 sm:mt-4 max-w-[460px] text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#5F5A56]">
              Create polls, share them with your audience and watch results update in real time — no
              refresh, no delay.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => onAuthAction('signup')}
                className="inline-flex min-h-[46px] sm:min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 sm:px-7 text-sm sm:text-[15px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_26px_-8px_rgba(241,90,36,0.52)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onViewDemo}
                className="inline-flex min-h-[46px] sm:min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#EDE3DC] bg-white px-5 sm:px-6 text-sm sm:text-[15px] font-semibold text-[#171717] whitespace-nowrap shrink-0 cursor-pointer shadow-[0_4px_14px_-4px_rgba(23,23,23,0.06)] transition-all duration-200 hover:bg-[#FFF0E7] hover:border-[#F15A24]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#F15A24]/30 text-[#F15A24]">
                  <Play className="h-3 w-3 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span className="sm:hidden">See Demo</span>
                <span className="hidden sm:inline">View Demo</span>
              </button>
            </div>

            {/* Desktop Statistics Row */}
            <div className="hidden lg:block mt-8">
              <StatisticsRow />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Three-person illustration + floating poll cards */}
          <div className="lg:col-span-6">
            <HeroIllustration showDesktopOverlays />

            {/* Mobile/Tablet Combined Live Poll Preview Card (matches Reference 1 directly below illustration) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 -mt-3 mx-auto max-w-md lg:hidden"
            >
              {/* Small orange decorative rays at bottom-right edge */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-1 h-8 w-8 text-[#F15A24]"
                viewBox="0 0 40 40"
                fill="none"
              >
                <rect x="14" y="4" width="4" height="12" rx="2" transform="rotate(24 14 4)" fill="#FF6A1A" />
                <rect x="24" y="12" width="4" height="13" rx="2" transform="rotate(52 24 12)" fill="#F15A24" />
                <rect x="22" y="25" width="12" height="4" rx="2" transform="rotate(10 22 25)" fill="#F15A24" />
              </svg>

              <div className="rounded-2xl border border-[#EDE3DC] bg-white p-3.5 shadow-[0_14px_34px_-10px_rgba(241,90,36,0.16)]">
                <div className="grid grid-cols-12 items-center gap-3">
                  {/* Left: Live poll bars */}
                  <div className="col-span-7 sm:col-span-8">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#E63B19]">
                      <span className="h-2 w-2 rounded-full bg-[#E63B19]" aria-hidden="true" />
                      Live
                    </span>
                    <p className="mt-1 text-xs sm:text-sm font-bold text-[#171717] leading-snug">
                      Which tech do you prefer?
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {HERO_POLL_OPTIONS.map((option) => (
                        <div
                          key={option.label}
                          className="relative h-5 w-full overflow-hidden rounded-md bg-[#F4EDE7]"
                        >
                          <div
                            className={[
                              'absolute inset-y-0 left-0 rounded-md',
                              option.isLeading
                                ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24]'
                                : 'bg-[#E5DCD5]',
                            ].join(' ')}
                            style={{ width: `${option.percentage}%` }}
                          />
                          <div className="relative z-10 flex h-full items-center justify-between px-2 text-[10px] font-semibold">
                            <span className={option.isLeading ? 'text-white' : 'text-[#171717]'}>
                              {option.label}
                            </span>
                            <span className="tabular-nums text-[#171717]">{option.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: 1,248 Votes & Live Results mini tiles */}
                  <div className="col-span-5 sm:col-span-4 flex flex-col gap-2">
                    <div className="flex items-center gap-2 rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-2.5 py-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E7] text-[#F15A24] shrink-0">
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="leading-tight min-w-0">
                        <p className="text-xs font-extrabold tabular-nums text-[#171717]">1,248</p>
                        <p className="text-[10px] font-medium text-[#5F5A56]">Votes</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-2.5 py-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FFF0E7] text-[#F15A24] shrink-0">
                        <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="text-[10px] font-bold text-[#171717] leading-tight">
                        Live Results
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
