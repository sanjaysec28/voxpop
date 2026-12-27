import { ArrowRight } from 'lucide-react';
import { VoxPopMark } from '../brand/VoxPopLogo';
import type { AuthIntent } from '../../utils/landingNavigation';

export interface FinalCTAProps {
  onAuthAction: (intent: Exclude<AuthIntent, null>) => void;
}

export function FinalCTA({ onAuthAction }: FinalCTAProps) {
  return (
    <section id="get-started" className="relative py-8 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] bg-gradient-to-r from-[#FFCCAB] via-[#FF8C47] to-[#F15A24] p-6 sm:p-8 lg:px-10 lg:py-8 shadow-[0_24px_48px_-14px_rgba(241,90,36,0.34)]">
          {/* Flowing decorative orange & peach background curves */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1160 240"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 155C180 70 360 110 560 165C760 220 960 175 1160 55V240H0V155Z"
              fill="#F15A24"
              fillOpacity="0.28"
            />
            <path
              d="M420 240C640 160 880 120 1160 155V240H420Z"
              fill="#DF4810"
              fillOpacity="0.24"
            />
          </svg>

          {/* ================= DESKTOP / TABLET LAYOUT (>= md) ================= */}
          <div className="relative z-10 hidden md:flex items-center justify-between gap-6 lg:gap-8">
            <div className="flex items-center gap-6 lg:gap-7 min-w-0">
              <div className="flex h-[84px] w-[84px] lg:h-[96px] lg:w-[96px] items-center justify-center rounded-3xl bg-white/95 shadow-[0_14px_28px_-8px_rgba(23,23,23,0.14)] shrink-0">
                <VoxPopMark size={68} showRays decorative />
              </div>

              <span className="h-14 w-px bg-white/35 shrink-0" aria-hidden="true" />

              <div className="min-w-0">
                <h2 className="text-xl lg:text-[1.625rem] font-extrabold text-[#171717] tracking-[-0.025em] leading-snug">
                  Ready to hear what your audience thinks?
                </h2>
                <p className="mt-1 text-sm lg:text-[15px] font-medium text-[#171717]/80">
                  Create your first poll and turn opinions into real-time insights.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAuthAction('signup')}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white px-7 text-sm lg:text-[15px] font-bold text-[#F15A24] whitespace-nowrap shrink-0 cursor-pointer shadow-[0_12px_24px_-8px_rgba(23,23,23,0.18)] transition-all duration-200 hover:bg-[#FAF7F2] hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* ================= MOBILE LAYOUT (< md) ================= */}
          <div className="relative z-10 flex md:hidden items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h2 className="text-[1.35rem] font-extrabold text-[#171717] tracking-[-0.025em] leading-[1.15]">
                Ready to create your first poll?
              </h2>
              <p className="mt-2 text-xs font-medium leading-relaxed text-[#393939]">
                Join VOXPOP and make every opinion count in real time.
              </p>
              <button
                type="button"
                onClick={() => onAuthAction('signup')}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-5 text-xs font-bold text-white whitespace-nowrap cursor-pointer shadow-[0_10px_22px_-6px_rgba(241,90,36,0.5)] transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
              >
                <span>Get Started Free</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative shrink-0 pr-1">
              <div className="flex h-[118px] w-[94px] rotate-[6deg] items-center justify-center rounded-2xl border-4 border-white/80 bg-[#FAF7F2]/95 shadow-[0_14px_28px_-8px_rgba(23,23,23,0.18)]">
                <VoxPopMark size={58} showRays={false} decorative />
              </div>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-3 h-8 w-8 text-[#F15A24]"
                viewBox="0 0 40 40"
                fill="none"
              >
                <rect x="14" y="4" width="3.5" height="10" rx="1.75" transform="rotate(24 14 4)" fill="#FF6A1A" />
                <rect x="24" y="10" width="3.5" height="12" rx="1.75" transform="rotate(52 24 10)" fill="#F15A24" />
                <rect x="22" y="23" width="11" height="3.5" rx="1.75" transform="rotate(10 22 23)" fill="#F15A24" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
