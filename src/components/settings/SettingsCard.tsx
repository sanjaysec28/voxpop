import type { ReactNode } from 'react';

export interface SettingsCardProps {
  title: string;
  description?: string;
  headerAction?: ReactNode;
  variant?: 'default' | 'warning';
  children: ReactNode;
}

export function SettingsCard({
  title,
  description,
  headerAction,
  variant = 'default',
  children,
}: SettingsCardProps) {
  return (
    <section
      className={[
        'rounded-[22px] border bg-white px-5 sm:px-6 py-5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]',
        variant === 'warning' ? 'border-[#FECACA]' : 'border-[#F2E5DC]',
      ].join(' ')}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F5EAE2]">
        <div className="min-w-0">
          <h2 className="text-[17px] sm:text-[18px] font-bold text-[#171717]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-xs sm:text-[13px] text-[#77716D]">
              {description}
            </p>
          ) : null}
        </div>
        {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
      </div>

      <div className="pt-4">{children}</div>
    </section>
  );
}
