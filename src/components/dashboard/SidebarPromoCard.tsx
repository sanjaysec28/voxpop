import { ChartNoAxesColumnIncreasing, Plus } from 'lucide-react';

export interface SidebarPromoCardProps {
  onCreatePoll: () => void;
}

export function SidebarPromoCard({ onCreatePoll }: SidebarPromoCardProps) {
  return (
    <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-[#FFF3EA] via-[#FFE2CE] to-[#FFC8A3] p-5 text-center border border-[#FFE1D2] shadow-[0_12px_28px_-12px_rgba(241,90,36,0.22)]">
      {/* Subtle decorative flowing wave shapes */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 260 220"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 132C55 95 110 148 165 128C205 114 235 80 260 64V220H0V132Z"
          fill="#FF8B47"
          fillOpacity="0.22"
        />
        <path
          d="M-10 46C35 28 70 65 115 48C165 29 210 0 260 14V0H-10V46Z"
          fill="#FFFFFF"
          fillOpacity="0.32"
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
        {/* Floating white tilted analytics tile */}
        <div className="mb-3.5 flex h-12 w-12 -rotate-[8deg] items-center justify-center rounded-2xl bg-white shadow-[0_8px_20px_-6px_rgba(241,90,36,0.25)] border border-white">
          <ChartNoAxesColumnIncreasing className="h-6 w-6 text-[#F15A24]" aria-hidden="true" />
        </div>

        <p className="text-[15px] font-extrabold leading-[1.3] text-[#171717] tracking-[-0.015em]">
          Create your next{' '}
          <br />
          live poll in seconds!
        </p>

        <button
          type="button"
          onClick={onCreatePoll}
          className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-4 text-xs sm:text-[13px] font-bold text-white cursor-pointer shadow-[0_10px_20px_-6px_rgba(241,90,36,0.5)] transition-all duration-200 hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create Poll</span>
        </button>
      </div>
    </div>
  );
}
