import { BarChart2, RotateCw, Signal, Wifi } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import { HERO_POLL_OPTIONS } from './FloatingPollCard';

export function MobilePollPreview() {
  return (
    <div className="relative mx-auto w-[238px] sm:w-[254px] shrink-0">
      {/* Decorative three orange sound rays near upper-right of phone */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-5 -right-5 h-10 w-10 text-[#F15A24]"
        viewBox="0 0 44 44"
        fill="none"
      >
        <rect x="14" y="4" width="4" height="12" rx="2" transform="rotate(24 14 4)" fill="#FF6A1A" />
        <rect x="26" y="11" width="4" height="14" rx="2" transform="rotate(52 26 11)" fill="#F15A24" />
        <rect x="24" y="27" width="13" height="4" rx="2" transform="rotate(8 24 27)" fill="#F15A24" />
      </svg>

      {/* Smartphone Frame */}
      <div className="rounded-[34px] border-[5px] border-[#E8DCD3] bg-white p-3.5 shadow-[0_24px_48px_-14px_rgba(23,23,23,0.16)]">
        {/* Status Bar + Dynamic Island */}
        <div className="flex items-center justify-between px-1 pb-2.5 text-[10px] font-bold text-[#171717]">
          <span>9:41</span>
          <span className="h-3.5 w-16 rounded-full bg-[#171717]" aria-hidden="true" />
          <div className="flex items-center gap-1" aria-hidden="true">
            <Signal className="h-2.5 w-2.5" />
            <Wifi className="h-2.5 w-2.5" />
          </div>
        </div>

        {/* Phone App Header */}
        <div className="flex items-center justify-between py-2 border-b border-[#EDE3DC]">
          <VoxPopLogo variant="compact" size="sm" showRays={false} />
          <RotateCw className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
        </div>

        {/* Poll Content */}
        <div className="py-4">
          <p className="text-[13px] font-bold text-[#171717] text-center">
            Which tech do you prefer?
          </p>

          <div className="mt-3.5 space-y-2">
            {HERO_POLL_OPTIONS.map((option) => (
              <div
                key={option.label}
                className="relative h-8 w-full overflow-hidden rounded-lg bg-[#F5EFEA]"
              >
                <div
                  className={[
                    'absolute inset-y-0 left-0 rounded-lg',
                    option.isLeading
                      ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24]'
                      : 'bg-[#E5DCD5]',
                  ].join(' ')}
                  style={{ width: `${option.percentage}%` }}
                />
                <div className="relative z-10 flex h-full items-center justify-between px-3 text-xs font-semibold">
                  <span className={option.isLeading ? 'text-white' : 'text-[#171717]'}>
                    {option.label}
                  </span>
                  <span className="tabular-nums text-[#171717]">{option.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Live Bar */}
        <div className="mt-2 flex items-center justify-between rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-2.5 py-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E63B19] px-2 py-0.5 text-[10px] font-bold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Live
          </span>
          <span className="text-[11px] font-semibold text-[#5F5A56] tabular-nums">
            1,248 votes
          </span>
          <BarChart2 className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
        </div>

        {/* Home Indicator */}
        <div className="mx-auto mt-3.5 h-1 w-20 rounded-full bg-[#EDE3DC]" aria-hidden="true" />
      </div>
    </div>
  );
}
