import { useMemo } from 'react';
import { TrendingUp } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  AnalyticsChartMetric,
  AnalyticsTimePoint,
} from '../../types/analytics';
import {
  formatEngagementAxisTick,
  formatVotesAxisTick,
  getVotesOverTimeYAxisTicks,
} from '../../utils/analyticsHelpers';

export interface VotesOverTimeChartProps {
  data: AnalyticsTimePoint[];
  metric: AnalyticsChartMetric;
  onChangeMetric: (nextMetric: AnalyticsChartMetric) => void;
}

export function VotesOverTimeChart({
  data,
  metric,
  onChangeMetric,
}: VotesOverTimeChartProps) {
  const maxVotes = useMemo(
    () =>
      data.reduce((max, point) => (point.votes > max ? point.votes : max), 0),
    [data],
  );

  const yTicks = useMemo(
    () => getVotesOverTimeYAxisTicks(metric, maxVotes),
    [metric, maxVotes],
  );

  const yDomainMax = yTicks[yTicks.length - 1] ?? 100;

  return (
    <section
      aria-label="Votes Over Time chart"
      className="flex h-full flex-col rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(23,23,23,0.06)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <TrendingUp
            className="h-4.5 w-4.5 text-[#F15A24]"
            aria-hidden="true"
          />
          <h2 className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
            Votes Over Time
          </h2>
        </div>

        <div
          role="group"
          aria-label="Chart metric toggle"
          className="inline-flex items-center rounded-full border border-[#EDE3DC] bg-[#F5F1ED] p-0.5"
        >
          <button
            type="button"
            aria-pressed={metric === 'votes'}
            onClick={() => onChangeMetric('votes')}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
              metric === 'votes'
                ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-sm'
                : 'text-[#5F5A56] hover:text-[#171717]'
            }`}
          >
            Votes
          </button>
          <button
            type="button"
            aria-pressed={metric === 'engagement'}
            onClick={() => onChangeMetric('engagement')}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
              metric === 'engagement'
                ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] text-white shadow-sm'
                : 'text-[#5F5A56] hover:text-[#171717]'
            }`}
          >
            Engagement
          </button>
        </div>
      </div>

      {data.length === 0 ? (
        <div className="mt-5 flex flex-1 min-h-[215px] items-center justify-center rounded-2xl border border-dashed border-[#EDE3DC] bg-[#FAF7F2] text-sm font-medium text-[#5F5A56]">
          No vote activity recorded for this range yet.
        </div>
      ) : (
        <div className="mt-4 h-[215px] sm:h-[235px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 14, left: -12, bottom: 2 }}
            >
              <defs>
                <linearGradient
                  id="voxpopVotesAreaGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FF6A1A" stopOpacity={0.34} />
                  <stop offset="100%" stopColor="#FF6A1A" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#EDE3DC"
                strokeDasharray="0"
                vertical={false}
              />

              <XAxis
                dataKey="label"
                axisLine={{ stroke: '#EDE3DC' }}
                tickLine={false}
                tick={{ fill: '#5F5A56', fontSize: 12, fontWeight: 500 }}
                dy={6}
              />

              <YAxis
                domain={[0, yDomainMax]}
                ticks={yTicks}
                axisLine={{ stroke: '#EDE3DC' }}
                tickLine={false}
                tick={{ fill: '#5F5A56', fontSize: 12, fontWeight: 500 }}
                tickFormatter={(val: number) =>
                  metric === 'votes'
                    ? formatVotesAxisTick(val)
                    : formatEngagementAxisTick(val)
                }
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#FFE1D2',
                  borderRadius: '14px',
                  boxShadow: '0 10px 25px -8px rgba(23,23,23,0.12)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                formatter={(value: unknown) => [
                  metric === 'votes'
                    ? `${Number(value).toLocaleString()} votes`
                    : `${value}% engagement`,
                  metric === 'votes' ? 'Votes' : 'Engagement',
                ]}
              />

              <Area
                type="monotone"
                dataKey={metric}
                stroke="#F15A24"
                strokeWidth={3}
                fill="url(#voxpopVotesAreaGradient)"
                isAnimationActive={false}
                dot={{
                  r: 5,
                  fill: '#F15A24',
                  stroke: '#FFFFFF',
                  strokeWidth: 2.5,
                }}
                activeDot={{
                  r: 6.5,
                  fill: '#FF6A1A',
                  stroke: '#FFFFFF',
                  strokeWidth: 2.5,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
