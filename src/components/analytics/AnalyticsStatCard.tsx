import {
  ArrowUp,
  ChartNoAxesColumnIncreasing,
  Layers,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { AnalyticsKpiStat } from '../../types/analytics';

const ANALYTICS_ICON_MAP: Record<AnalyticsKpiStat['iconKey'], LucideIcon> = {
  users: Users,
  layers: Layers,
  zap: Zap,
  chart: ChartNoAxesColumnIncreasing,
};

export interface AnalyticsStatCardProps {
  stat: AnalyticsKpiStat;
}

export function AnalyticsStatCard({ stat }: AnalyticsStatCardProps) {
  const Icon = ANALYTICS_ICON_MAP[stat.iconKey];

  return (
    <article className="rounded-[20px] border border-[#EDE3DC] bg-white px-3.5 py-3.5 sm:px-5 sm:py-4.5 shadow-[0_8px_24px_-12px_rgba(23,23,23,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(241,90,36,0.14)]">
      {/* Mobile (<md): clean 2-row layout preventing badge/number collision */}
      <div className="md:hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-[#FFF0E7] border border-[#FFE1D2]/70 text-[#F15A24] shrink-0">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </span>

          {stat.growth ? (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EAF7E5] px-2 py-0.5 text-[10.5px] font-bold text-[#16A34A] tabular-nums shrink-0">
              <ArrowUp className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
              <span>{stat.growth}</span>
            </span>
          ) : null}
        </div>

        <p className="mt-2.5 text-[1.35rem] font-extrabold text-[#171717] tracking-[-0.025em] leading-none tabular-nums">
          {stat.value}
        </p>
        <p className="mt-1 text-xs font-medium text-[#5F5A56]">
          {stat.label}
        </p>
      </div>

      {/* Tablet & Desktop (>=md): exact horizontal layout matching reference */}
      <div className="hidden md:flex items-start justify-between gap-2">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="flex h-11.5 w-11.5 items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE1D2]/70 text-[#F15A24] shrink-0">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p className="text-[1.625rem] font-extrabold text-[#171717] tracking-[-0.025em] leading-none tabular-nums">
              {stat.value}
            </p>
            <p className="mt-1.5 text-[13px] font-medium text-[#5F5A56] whitespace-nowrap">
              {stat.label}
            </p>
          </div>
        </div>

        {stat.growth ? (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EAF7E5] px-2.5 py-1 text-[11px] font-bold text-[#16A34A] tabular-nums shrink-0">
            <ArrowUp className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
            <span>{stat.growth}</span>
          </span>
        ) : null}
      </div>
    </article>
  );
}
