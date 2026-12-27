import { Compass, Plus } from 'lucide-react';
import { DASHBOARD_USER } from '../../data/dashboardData';

export interface WelcomeBannerProps {
  onCreatePoll: () => void;
  onExplorePolls: () => void;
}

export function WelcomeBanner({ onCreatePoll, onExplorePolls }: WelcomeBannerProps) {
  return (
    <section
      aria-label="Welcome banner"
      className="relative overflow-hidden rounded-[24px] border border-[#FFE1D2] bg-gradient-to-r from-[#FFF7F1] via-[#FFEFE4] to-[#FFE1CE] px-6 py-6 sm:px-8 sm:py-7 lg:px-10 lg:py-0 lg:min-h-[218px] flex flex-col lg:flex-row lg:items-center lg:justify-between shadow-[0_14px_34px_-16px_rgba(241,90,36,0.16)]"
    >
      {/* Flowing soft peach gradient waves matching reference */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1280 224"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M520 224C620 130 740 165 860 112C980 60 1090 12 1280 28V224H520Z"
          fill="#FFD1B3"
          fillOpacity="0.34"
        />
        <path
          d="M720 224C845 162 985 170 1280 86V224H720Z"
          fill="#FFB685"
          fillOpacity="0.22"
        />
      </svg>

      {/* Left Content */}
      <div className="relative z-10 max-w-xl lg:py-7">
        <h1 className="text-[1.65rem] sm:text-[2rem] xl:text-[2.25rem] font-extrabold tracking-[-0.03em] leading-tight text-[#171717] lg:whitespace-nowrap">
          Good Morning,{' '}
          <span className="whitespace-nowrap">
            <span className="text-[#F15A24]">{DASHBOARD_USER.firstName}!</span>{' '}
            <span aria-hidden="true">👋</span>
          </span>
        </h1>
        <p className="mt-2 text-sm sm:text-[15px] text-[#5F5A56] leading-relaxed">
          Create polls, track results and engage with your audience in real time.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onCreatePoll}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 text-sm font-semibold text-white whitespace-nowrap cursor-pointer shadow-[0_10px_22px_-6px_rgba(241,90,36,0.48)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Create New Poll</span>
          </button>

          <button
            type="button"
            onClick={onExplorePolls}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#EDE3DC] bg-white px-5 text-sm font-semibold text-[#171717] whitespace-nowrap cursor-pointer shadow-[0_4px_12px_-4px_rgba(23,23,23,0.06)] transition-all duration-200 hover:bg-[#FFF0E7] hover:border-[#F15A24]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
          >
            <Compass className="h-4 w-4 text-[#171717]" aria-hidden="true" />
            <span>Explore Polls</span>
          </button>
        </div>
      </div>

      {/* Right Character Illustration */}
      <div className="relative z-10 mt-4 lg:mt-0 lg:self-end flex justify-center lg:justify-end shrink-0">
        <div className="w-[240px] sm:w-[270px] xl:w-[305px] overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_96%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_96%,transparent_100%)]">
          <div className="aspect-[4/2.82] w-full overflow-hidden">
            <img
              src="/src/assets/images/dashboard_hero_creator_1798372361578.jpg"
              alt="Poll creator in orange hoodie working on VOXPOP laptop"
              referrerPolicy="no-referrer"
              className="h-[112%] w-full object-cover object-top mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
