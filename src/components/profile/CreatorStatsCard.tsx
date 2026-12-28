import { BarChart2, Layers, TrendingUp, Users } from 'lucide-react';
import type { CreatorStatsSummary } from '../../types/profile';

export interface CreatorStatsCardProps {
  stats: CreatorStatsSummary;
}

export function CreatorStatsCard({ stats }: CreatorStatsCardProps) {
  const tiles = [
    {
      id: 'polls-created',
      value: String(stats.pollsCreated),
      label: 'Polls Created',
      icon: Layers,
    },
    {
      id: 'total-votes',
      value: stats.totalVotesLabel,
      label: 'Total Votes',
      icon: Users,
    },
    {
      id: 'avg-engagement',
      value: stats.avgEngagementLabel,
      label: 'Avg. Engagement',
      icon: TrendingUp,
    },
  ];

  return (
    <section
      aria-labelledby="creator-stats-heading"
      className="rounded-[22px] border border-[#EDE3DC] bg-white px-5 sm:px-6 py-4.5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]"
    >
      <div className="flex items-center gap-2 mb-3.5">
        <BarChart2 className="h-[18px] w-[18px] text-[#F15A24]" aria-hidden="true" />
        <h2
          id="creator-stats-heading"
          className="text-[15.5px] sm:text-[16px] font-bold text-[#171717]"
        >
          Creator Stats
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {tiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <div
              key={tile.id}
              className="flex items-center gap-3 rounded-2xl border border-[#EFE6DF] bg-[#FAF7F2]/70 px-3.5 py-3"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE3D0]/85 text-[#F15A24]">
                <Icon className="h-[19px] w-[19px]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[20px] font-extrabold tracking-[-0.02em] text-[#171717] leading-none tabular-nums">
                  {tile.value}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#5F5A56] whitespace-nowrap">
                  {tile.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
