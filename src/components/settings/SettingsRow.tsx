import type { ReactNode } from 'react';

export interface SettingsRowProps {
  title: string;
  description?: string;
  htmlFor?: string;
  control: ReactNode;
}

export function SettingsRow({
  title,
  description,
  htmlFor,
  control,
}: SettingsRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0 flex-1">
        {htmlFor ? (
          <label
            htmlFor={htmlFor}
            className="block text-[13.5px] font-semibold text-[#171717] cursor-pointer"
          >
            {title}
          </label>
        ) : (
          <p className="text-[13.5px] font-semibold text-[#171717]">{title}</p>
        )}
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-[#77716D]">
            {description}
          </p>
        ) : null}
      </div>

      <div className="shrink-0">{control}</div>
    </div>
  );
}
