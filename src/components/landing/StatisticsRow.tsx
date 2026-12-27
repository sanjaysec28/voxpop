import { BarChart3, CheckSquare, Users, Zap } from 'lucide-react';

export function StatisticsRow() {
  const stats = [
    {
      value: '10K+',
      label: 'Polls Created',
      icon: CheckSquare,
    },
    {
      value: '250K+',
      label: 'Votes Cast',
      icon: Users,
    },
    {
      value: 'Real-Time',
      label: 'Live Results',
      icon: Zap,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="flex items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E7] border border-[#FFE1D2] text-[#F15A24] shrink-0">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <p className="text-sm sm:text-base font-extrabold text-[#171717] tabular-nums whitespace-nowrap">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-[#5F5A56] whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            </div>
            {index < stats.length - 1 ? (
              <span className="hidden sm:block h-7 w-px bg-[#EDE3DC]" aria-hidden="true" />
            ) : null}
          </div>
        );
      })}
      <span className="sr-only">
        <BarChart3 />
      </span>
    </div>
  );
}
