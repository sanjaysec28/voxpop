import { Users } from 'lucide-react';

export interface ParticipationCardProps {
  className?: string;
}

export function ParticipationCard({ className = '' }: ParticipationCardProps) {
  return (
    <div className={`inline-flex flex-col items-start gap-1.5 ${className}`}>
      {/* Small Live indicator */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#171717] border border-[#EDE3DC] shadow-[0_6px_16px_-4px_rgba(23,23,23,0.08)]">
        <span className="h-2 w-2 rounded-full bg-[#E63B19]" aria-hidden="true" />
        <span>Live</span>
      </div>

      {/* Main participation bubble */}
      <div className="relative inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 border border-[#EDE3DC] shadow-[0_14px_30px_-8px_rgba(23,23,23,0.1)]">
        <Users className="h-4 w-4 text-[#171717] shrink-0" aria-hidden="true" />
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-extrabold tabular-nums text-[#171717]">1,248</span>
          <span className="text-[11px] font-medium text-[#5F5A56]">votes</span>
        </div>
        <div
          className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-r border-b border-[#EDE3DC] bg-white"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
