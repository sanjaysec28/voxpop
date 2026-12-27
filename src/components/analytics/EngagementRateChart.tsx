import { ChartNoAxesColumnIncreasing } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AnalyticsEngagementBarPoint } from '../../types/analytics';

export interface EngagementRateChartProps {
  data: AnalyticsEngagementBarPoint[];
}

export function EngagementRateChart({ data }: EngagementRateChartProps) {
  return (
    <section
      aria-label="Engagement Rate"
      className="flex h-full flex-col justify-between rounded-[22px] border border-[#EDE3DC] bg-white p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(23,23,23,0.06)]"
    >
      <div className="flex items-center gap-2">
        <ChartNoAxesColumnIncreasing
          className="h-4.5 w-4.5 text-[#F15A24]"
          aria-hidden="true"
        />
        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
          Engagement Rate
        </h2>
      </div>

      {data.length === 0 ? (
        <div className="mt-4 flex flex-1 min-h-[168px] items-center justify-center rounded-2xl border border-dashed border-[#EDE3DC] bg-[#FAF7F2] text-xs font-medium text-[#5F5A56]">
          No engagement rate data available.
        </div>
      ) : (
        <div className="mt-3.5 h-[168px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 8, right: 6, left: -16, bottom: 0 }}
              barCategoryGap="24%"
            >
              <defs>
                <linearGradient
                  id="voxpopEngagementBarGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#F15A24" stopOpacity={1} />
                  <stop offset="100%" stopColor="#FFA46B" stopOpacity={0.92} />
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
                tick={{ fill: '#5F5A56', fontSize: 11.5, fontWeight: 500 }}
                dy={4}
              />

              <YAxis
                domain={[0, 100]}
                ticks={[0, 20, 40, 60, 80, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5F5A56', fontSize: 11.5, fontWeight: 500 }}
                tickFormatter={(value: number) => `${value}%`}
              />

              <Tooltip
                cursor={{ fill: '#FFF5EE' }}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#FFE1D2',
                  borderRadius: '12px',
                  boxShadow: '0 8px 20px -8px rgba(23,23,23,0.14)',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
                formatter={(value: unknown) => [`${value}%`, 'Engagement']}
              />

              <Bar
                dataKey="rate"
                fill="url(#voxpopEngagementBarGradient)"
                radius={[6, 6, 0, 0]}
                maxBarSize={28}
                isAnimationActive={false}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
