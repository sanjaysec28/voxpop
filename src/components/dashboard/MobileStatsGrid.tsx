import {
  ArrowUp,
  ChartNoAxesColumnIncreasing,
  Layers,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { DashboardStat } from '../../types/dashboard';

const MOBILE_STAT_ICONS: Record<DashboardStat['iconKey'], LucideIcon> = {
  layers: Layers,
  users: Users,
  zap: Zap,
  chart: ChartNoAxesColumnIncreasing,
};

export interface MobileStatsGridProps {
  stats: DashboardStat[];
}

export function MobileStatsGrid({ stats }: MobileStatsGridProps) {
  return (
    <section aria-label="Mobile dashboard statistics" className="grid grid-cols-2 gap-3">
      {stats.map((stat) => {
        const Icon = MOBILE_STAT_ICONS[stat.iconKey];
        return (
          <article
            key={stat.id}
            className="flex items-center gap-2.5 rounded-[18px] border border-[#EDE3DC] bg-white p-3 min-[390px]:p-3.5 shadow-[0_6px_18px_-10px_rgba(23,23,23,0.06)]"
          >
            <span className="flex h-9 w-9 min-[390px]:h-10 min-[390px]:w-10 items-center justify-center rounded-xl bg-[#FFF0E7] border border-[#FFE1D2]/70 text-[#F15A24] shrink-0">
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-[19px] min-[390px]:text-[21px] font-extrabold text-[#171717] tracking-[-0.025em] leading-none tabular-nums">
                  {stat.value}
                </p>

                {stat.growth ? (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E9F9EE] px-1.5 py-0.5 text-[10px] font-bold text-[#15803D] tabular-nums shrink-0">
                    <ArrowUp className="h-2.5 w-2.5 stroke-[2.5]" aria-hidden="true" />
                    <span>{stat.growth}</span>
                  </span>
                ) : null}
              </div>

              <p className="mt-1 text-[11px] min-[390px]:text-[11.5px] font-medium text-[#5F5A56] whitespace-nowrap">
                {stat.label}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
