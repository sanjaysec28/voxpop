export interface PollOptionPreview {
  label: string;
  percentage: number;
  isLeading?: boolean;
}

export const HERO_POLL_OPTIONS: PollOptionPreview[] = [
  { label: 'React', percentage: 56, isLeading: true },
  { label: 'Go', percentage: 24 },
  { label: 'Python', percentage: 20 },
];

export interface FloatingPollCardProps {
  className?: string;
}

/**
 * Floating live poll card displayed on Desktop Hero (tilted speech-bubble card)
 * showing illustrative poll placeholder options.
 */
export function FloatingPollCard({ className = '' }: FloatingPollCardProps) {
  return (
    <div
      className={[
        'relative rounded-2xl border border-[#EDE3DC] bg-white/95 p-4 shadow-[0_18px_42px_-12px_rgba(241,90,36,0.18),0_4px_14px_-4px_rgba(23,23,23,0.06)]',
        className,
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <p className="text-[13px] font-bold text-[#171717] tracking-[-0.01em] whitespace-nowrap">
          Which tech do you prefer?
        </p>
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F15A24] shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F15A24]" aria-hidden="true" />
          Live
        </span>
      </div>

      <div className="space-y-1.5">
        {HERO_POLL_OPTIONS.map((option) => (
          <div
            key={option.label}
            className="relative h-6 w-full overflow-hidden rounded-lg bg-[#F5EFEA]"
          >
            <div
              className={[
                'absolute inset-y-0 left-0 rounded-lg',
                option.isLeading
                  ? 'bg-gradient-to-r from-[#FF6A1A] to-[#F15A24]'
                  : 'bg-[#E5DCD5]',
              ].join(' ')}
              style={{ width: `${option.percentage}%` }}
            />
            <div className="relative z-10 flex h-full items-center justify-between px-2.5 text-[11px] font-semibold">
              <span className={option.isLeading ? 'text-white' : 'text-[#171717]'}>
                {option.label}
              </span>
              <span className="tabular-nums text-[#171717]">{option.percentage}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* Subtle bottom speech-bubble tail */}
      <div
        className="absolute -bottom-2 left-10 h-4 w-4 rotate-45 border-r border-b border-[#EDE3DC] bg-white"
        aria-hidden="true"
      />
    </div>
  );
}
