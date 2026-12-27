import type { LucideIcon } from 'lucide-react';

export interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#EDE3DC] bg-white p-4 sm:p-5 lg:p-6 shadow-[0_10px_28px_-12px_rgba(241,90,36,0.12),0_2px_8px_-2px_rgba(23,23,23,0.03)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#F15A24]/35 hover:shadow-[0_18px_36px_-12px_rgba(241,90,36,0.2)]">
      <div className="mb-3 sm:mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E7] border border-[#FFE1D2] text-[#F15A24] transition-transform duration-200 group-hover:scale-105">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm sm:text-base font-bold text-[#171717] tracking-[-0.01em]">
        {title}
      </h3>
      <p className="mt-1.5 text-xs sm:text-[13px] lg:text-sm leading-relaxed text-[#5F5A56]">
        {description}
      </p>
    </article>
  );
}
