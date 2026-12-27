import { DashboardPreview } from './DashboardPreview';
import { MobilePollPreview } from './MobilePollPreview';

/**
 * Product Preview Section (Desktop & Tablet showcase):
 * Displays the VOXPOP Dashboard preview beside the Mobile Voting app preview
 * framed by warm flowing peach shapes.
 */
export function ProductPreview() {
  return (
    <section
      id="use-cases"
      aria-label="VOXPOP product preview"
      className="hidden md:block relative pt-2 pb-10 lg:pt-4 lg:pb-14"
    >
      {/* Flowing soft peach wave backdrop behind showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 bottom-4 mx-auto max-w-[1320px] rounded-[64px] bg-gradient-to-b from-[#FFE1D2]/55 via-[#FFF0E7]/65 to-transparent"
      />

      {/* Subtle small decorative yellow/orange star accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[28%] h-3.5 w-3.5 text-[#FBBF24]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1120px] px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-7">
          <div className="w-full lg:flex-1">
            <DashboardPreview />
          </div>
          <MobilePollPreview />
        </div>
      </div>
    </section>
  );
}
