import { useId, useState } from 'react';
import type { ActivityPoint } from '../../types/dashboard';
import { buildActivityChartGeometry } from '../../utils/dashboardHelpers';

export interface VoteActivityChartProps {
  points: ActivityPoint[];
}

const Y_TICKS = [
  { value: 0, label: '0' },
  { value: 500, label: '500' },
  { value: 1000, label: '1K' },
  { value: 1500, label: '1.5K' },
  { value: 2000, label: '2K' },
];

export function VoteActivityChart({ points }: VoteActivityChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const rawId = useId();
  const areaGradId = `vp-activity-area-${rawId.replace(/:/g, '')}`;

  const width = 420;
  const height = 205;
  const padLeft = 40;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 28;
  const maxY = 2000;

  const { coords, linePath, areaPath, baselineY } = buildActivityChartGeometry(points, {
    width,
    height,
    padLeft,
    padRight,
    padTop,
    padBottom,
    maxY,
  });

  const plotH = baselineY - padTop;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible select-none"
        role="img"
        aria-label="Vote activity line chart across the week"
      >
        <defs>
          <linearGradient id={areaGradId} x1="0" y1={padTop} x2="0" y2={baselineY} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6A1A" stopOpacity="0.34" />
            <stop offset="75%" stopColor="#FF9B66" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFF0E7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle Horizontal Grid Lines & Y-Axis Labels */}
        {Y_TICKS.map((tick) => {
          const y = baselineY - (tick.value / maxY) * plotH;
          return (
            <g key={tick.value}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#EDE3DC"
                strokeWidth="1"
              />
              <text
                x={padLeft - 10}
                y={y + 4}
                textAnchor="end"
                className="fill-[#5F5A56] text-[11px] font-medium tabular-nums"
              >
                {tick.label}
              </text>
            </g>
          );
        })}

        {/* Gradient Area Fill */}
        {areaPath ? <path d={areaPath} fill={`url(#${areaGradId})`} /> : null}

        {/* Vibrant Orange Line */}
        {linePath ? (
          <path
            d={linePath}
            fill="none"
            stroke="#F15A24"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {/* Data Points & X-Axis Labels */}
        {coords.map((pt, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <g key={pt.day}>
              <text
                x={pt.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-[#5F5A56] text-[11px] font-medium"
              >
                {pt.day}
              </text>

              {/* Vertical guide line on hover */}
              {isHovered ? (
                <line
                  x1={pt.x}
                  y1={padTop}
                  x2={pt.x}
                  y2={baselineY}
                  stroke="#F15A24"
                  strokeOpacity="0.28"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              ) : null}

              {/* Circular orange data point */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4.5}
                fill="#F15A24"
                stroke="#FFFFFF"
                strokeWidth="2.2"
              />

              {/* Interactive hover hit target */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="16"
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />

              {/* Clean Tooltip */}
              {isHovered ? (
                <g transform={`translate(${Math.min(Math.max(pt.x, 56), width - 56)}, ${Math.max(pt.y - 16, 20)})`}>
                  <rect
                    x="-34"
                    y="-22"
                    width="68"
                    height="22"
                    rx="7"
                    fill="#171717"
                  />
                  <text
                    x="0"
                    y="-7"
                    textAnchor="middle"
                    className="fill-white text-[10px] font-bold tabular-nums"
                  >
                    {pt.day}: {pt.votes.toLocaleString()}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
