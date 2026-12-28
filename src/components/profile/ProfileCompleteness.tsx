import type { ProfileCompletenessSummary } from '../../types/profile';

export interface ProfileCompletenessProps {
  summary: ProfileCompletenessSummary;
}

export function ProfileCompleteness({ summary }: ProfileCompletenessProps) {
  return (
    <div
      data-testid="profile-completeness-card"
      className="w-full sm:w-[272px] lg:w-[292px] rounded-2xl border border-[#EDE3DC] bg-[#FAF7F2]/90 px-4 py-3"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#171717]">
          Profile Completeness
        </span>
        <span className="text-xs font-bold text-[#F15A24] tabular-nums">
          {summary.completed} / {summary.total} ({summary.percentage}%)
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Profile completeness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={summary.percentage}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#FFE3D0]"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FF6D1F] to-[#F15A24] transition-all duration-300"
          style={{ width: `${summary.percentage}%` }}
        />
      </div>
    </div>
  );
}
