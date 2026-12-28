import type { ReactNode } from 'react';

export interface SettingsSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function SettingsSection({
  title,
  description,
  children,
}: SettingsSectionProps) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D]">
          {title}
        </h3>
        {description ? (
          <p className="mt-0.5 text-xs text-[#77716D]">{description}</p>
        ) : null}
      </div>
      <div className="divide-y divide-[#F5EAE2] rounded-2xl border border-[#F2E5DC] bg-[#FFF8F3]/50 px-4">
        {children}
      </div>
    </div>
  );
}
