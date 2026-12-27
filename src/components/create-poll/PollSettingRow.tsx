import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface PollSettingRowProps {
  icon: LucideIcon;
  title: string;
  description: string;
  htmlFor: string;
  control: ReactNode;
}

export function PollSettingRow({
  icon: Icon,
  title,
  description,
  htmlFor,
  control,
}: PollSettingRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 px-4 py-3">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className="flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E7] text-[#F15A24]"
          aria-hidden="true"
        >
          <Icon className="h-4.5 w-4.5" />
        </div>

        <div className="min-w-0">
          <label
            htmlFor={htmlFor}
            className="block text-[13.5px] font-bold text-[#171717] leading-snug"
          >
            {title}
          </label>
          <p className="text-xs text-[#6B645E] leading-snug">{description}</p>
        </div>
      </div>

      <div className="sm:shrink-0">{control}</div>
    </div>
  );
}
