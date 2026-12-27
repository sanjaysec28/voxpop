import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  showConnector?: boolean;
}

export function StepCard({
  icon: Icon,
  title,
  description,
  showConnector = false,
}: StepCardProps) {
  return (
    <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="flex w-full items-center justify-center lg:justify-start gap-2">
        <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border border-[#FFE1D2] bg-white text-[#F15A24] shadow-[0_8px_20px_-8px_rgba(241,90,36,0.2)] shrink-0">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>

        {showConnector ? (
          <ArrowRight
            className="hidden lg:block ml-auto mr-2 h-4 w-4 text-[#F15A24]/75 shrink-0"
            aria-hidden="true"
          />
        ) : null}
      </div>

      <h3 className="mt-3 text-sm sm:text-[15px] font-bold text-[#171717] tracking-[-0.01em]">
        {title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-[#5F5A56] max-w-[190px]">
        {description}
      </p>
    </div>
  );
}
