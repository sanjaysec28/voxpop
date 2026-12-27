import { ArrowUp, Lightbulb, Rocket } from 'lucide-react';
import type { AnalyticsInsightItem } from '../../types/analytics';

export interface KeyInsightsCardProps {
  insights: AnalyticsInsightItem[];
}

export function KeyInsightsCard({ insights }: KeyInsightsCardProps) {
  return (
    <section
      aria-label="Key Insights"
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-[#FFE1D2] bg-gradient-to-br from-[#FFF9F4] via-[#FFF0E5] to-[#FFE1CC] p-5 sm:p-6 shadow-[0_10px_28px_-14px_rgba(241,90,36,0.16)]"
    >
      {/* Organic soft peach background waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 360 220"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 165C75 130 155 182 245 142C300 118 335 128 360 115V220H0V165Z"
          fill="#FFD4B8"
          fillOpacity="0.42"
        />
        <path
          d="M90 220C185 168 275 188 360 150V220H90Z"
          fill="#FFB685"
          fillOpacity="0.25"
        />
      </svg>

      <div className="relative z-10 flex items-center gap-2">
        <Lightbulb
          className="h-4.5 w-4.5 text-[#F15A24]"
          aria-hidden="true"
        />
        <h2 className="text-[16px] sm:text-[17px] font-bold text-[#171717]">
          Key Insights
        </h2>
      </div>

      <div className="relative z-10 mt-3.5 space-y-2.5">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/65 px-3.5 py-2.5 shadow-[0_4px_14px_-8px_rgba(241,90,36,0.18)] backdrop-blur-[2px]"
          >
            {insight.kind === 'growth' && insight.badge ? (
              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#EAF7E5] px-2.5 py-0.5 text-xs font-bold text-[#16A34A] tabular-nums">
                <ArrowUp className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />
                <span>{insight.badge}</span>
              </span>
            ) : (
              <span
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF0E7] text-[#F15A24]"
                aria-hidden="true"
              >
                <Rocket className="h-3.5 w-3.5" />
              </span>
            )}

            <p className="text-[13px] font-semibold text-[#171717] leading-snug">
              {insight.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
