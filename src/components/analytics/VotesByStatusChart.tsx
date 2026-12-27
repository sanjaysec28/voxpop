import { TrendingUp } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { AnalyticsStatusSlice } from '../../types/analytics';

export interface VotesByStatusChartProps {
  totalPollsCount: number;
  slices: AnalyticsStatusSlice[];
}

export function VotesByStatusChart({
  totalPollsCount,
  slices,
}: VotesByStatusChartProps) {
  const nonZeroSlices = slices.filter((slice) => slice.count > 0);

  return (
    <section
      aria-label="Votes by Status"
      className="flex h-full flex-col justify-between rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(23,23,23,0.06)]"
    >
      <div className="flex items-center gap-2">
        <TrendingUp
          className="h-4.5 w-4.5 text-[#F15A24]"
          aria-hidden="true"
        />
        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
          Votes by Status
        </h2>
      </div>

      {totalPollsCount === 0 || nonZeroSlices.length === 0 ? (
        <div className="mt-4 flex flex-1 min-h-[152px] items-center justify-center rounded-2xl border border-dashed border-[#EDE3DC] bg-[#FAF7F2] text-xs font-medium text-[#5F5A56]">
          No poll status distribution available.
        </div>
      ) : (
        <div className="mt-4 flex flex-1 flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative h-[152px] w-[152px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nonZeroSlices}
                  dataKey="count"
                  nameKey="label"
                  cx="50%"
                  cy="50%"
                  innerRadius={47}
                  outerRadius={70}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#FFFFFF"
                  strokeWidth={2.5}
                  isAnimationActive={false}
                >
                  {nonZeroSlices.map((slice) => (
                    <Cell key={slice.id} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#FFE1D2',
                    borderRadius: '12px',
                    boxShadow: '0 8px 20px -8px rgba(23,23,23,0.14)',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                  formatter={(value: unknown, _name, item) => [
                    `${value} polls (${item?.payload?.percentage ?? 0}%)`,
                    item?.payload?.label ?? 'Status',
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[22px] font-extrabold leading-none text-[#171717] tabular-nums">
                {totalPollsCount}
              </span>
              <span className="mt-1 text-xs font-medium text-[#5F5A56]">
                Polls
              </span>
            </div>
          </div>

          <ul className="w-full flex-1 space-y-2.5 text-[13px]">
            {slices.map((slice) => (
              <li
                key={slice.id}
                className="flex items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[#171717]">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: slice.color }}
                    aria-hidden="true"
                  />
                  <span>
                    {slice.label}{' '}
                    <span className="font-medium text-[#5F5A56]">
                      ({slice.count})
                    </span>
                  </span>
                </span>

                <span className="font-semibold text-[#171717] tabular-nums">
                  {slice.percentage}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
