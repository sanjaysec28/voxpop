import {
  ArrowUp,
  ChartNoAxesColumnIncreasing,
  Layers,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { DashboardStat } from '../../types/dashboard';

const STAT_ICON_MAP: Record<DashboardStat['iconKey'], LucideIcon> = {
  layers: Layers,
  users: Users,
  zap: Zap,
  chart: ChartNoAxesColumnIncreasing,
};

export interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  const Icon = STAT_ICON_MAP[stat.iconKey];

  return (
    <article className="flex items-start justify-between gap-2.5 rounded-[20px] border border-[#EDE3DC] bg-white px-4 py-4 sm:py-5 xl:px-5 shadow-[0_8px_24px_-12px_rgba(23,23,23,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(241,90,36,0.14)]">
      <div className="flex items-center gap-3 xl:gap-3.5 min-w-0">
        <span className="flex h-11 w-11 xl:h-12 xl:w-12 items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE1D2]/70 text-[#F15A24] shrink-0">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <p className="text-[1.5rem] sm:text-[1.625rem] xl:text-[1.6875rem] font-extrabold text-[#171717] tracking-[-0.025em] leading-none tabular-nums">
            {stat.value}
          </p>
          <p className="mt-1.5 text-[12px] xl:text-[13px] font-medium text-[#5F5A56] whitespace-nowrap">
            {stat.label}
          </p>
        </div>
      </div>

      {stat.growth ? (
        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E9F9EE] px-2 xl:px-2.5 py-1 text-[11px] font-bold text-[#15803D] tabular-nums shrink-0">
          <ArrowUp className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
          <span>{stat.growth}</span>
        </span>
      ) : null}
    </article>
  );
}
