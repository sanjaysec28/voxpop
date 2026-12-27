import { Compass, Plus } from 'lucide-react';
import { DASHBOARD_USER } from '../../data/dashboardData';

export interface MobileWelcomeBannerProps {
  onCreatePoll: () => void;
  onExplorePolls: () => void;
}

export function MobileWelcomeBanner({
  onCreatePoll,
  onExplorePolls,
}: MobileWelcomeBannerProps) {
  return (
    <section
      aria-label="Mobile welcome banner"
      className="relative overflow-hidden rounded-[22px] border border-[#FFE1D2] bg-gradient-to-br from-[#FFF7F1] via-[#FFEFE4] to-[#FFE0CC] px-4 pt-4 pb-4 shadow-[0_12px_28px_-14px_rgba(241,90,36,0.18)]"
    >
      {/* Flowing soft peach gradient waves matching mobile reference */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 400 220"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M120 220C170 155 235 165 290 120C330 88 368 42 400 32V220H120Z"
          fill="#FFD1B3"
          fillOpacity="0.34"
        />
        <path
          d="M210 220C275 168 335 170 400 112V220H210Z"
          fill="#FFB685"
          fillOpacity="0.22"
        />
      </svg>

      {/* Top Split Row: Heading + Subtitle on Left, Approved Character on Right */}
      <div className="relative z-10 flex items-start justify-between gap-1">
        <div className="min-w-0 flex-1 pr-1">
          <h1 className="text-[22px] min-[390px]:text-[24px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#171717]">
            Good Morning,
            <br />
            <span className="whitespace-nowrap">
              <span className="text-[#F15A24]">{DASHBOARD_USER.firstName}!</span>{' '}
              <span aria-hidden="true">👋</span>
            </span>
          </h1>
          <p className="mt-2 text-[12px] min-[390px]:text-[12.5px] leading-[1.42] text-[#5F5A56] max-w-[215px]">
            Create polls, track results and engage with your audience in real time.
          </p>
        </div>

        {/* Character Illustration kept cleanly balanced & uncropped on the right */}
        <div className="w-[134px] min-[390px]:w-[150px] min-[414px]:w-[160px] shrink-0 -mr-1.5 -mt-1 overflow-hidden [mask-image:radial-gradient(ellipse_at_54%_56%,black_52%,transparent_94%)] [-webkit-mask-image:radial-gradient(ellipse_at_54%_56%,black_52%,transparent_94%)]">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <img
              src="/src/assets/images/dashboard_hero_creator_1798372361578.jpg"
              alt="Poll creator in orange hoodie working on VOXPOP laptop"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top mix-blend-multiply"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons cleanly clear of character & heading across 360px-430px */}
      <div className="relative z-10 mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onCreatePoll}
          className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-4 text-[12px] font-semibold text-white whitespace-nowrap cursor-pointer shadow-[0_8px_18px_-6px_rgba(241,90,36,0.48)] transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Create New Poll</span>
        </button>

        <button
          type="button"
          onClick={onExplorePolls}
          className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-full border border-[#EDE3DC] bg-white px-3.5 text-[12px] font-semibold text-[#171717] whitespace-nowrap cursor-pointer shadow-[0_4px_12px_-4px_rgba(23,23,23,0.08)] transition-colors hover:bg-[#FFF0E7] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-[#171717]" aria-hidden="true" />
          <span>Explore Polls</span>
        </button>
      </div>
    </section>
  );
}
