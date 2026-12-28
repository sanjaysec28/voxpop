import { Settings } from 'lucide-react';

export interface SettingsHeaderProps {
  accountStatus: 'active' | 'deactivated';
}

export function SettingsHeader({ accountStatus }: SettingsHeaderProps) {
  const isActive = accountStatus === 'active';

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[24px] border border-[#F2E5DC] bg-white px-5 sm:px-7 py-5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]">
      <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
        <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE3D0] text-[#FF5A0A]">
          <Settings className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="text-[22px] sm:text-[26px] font-extrabold tracking-[-0.025em] text-[#171717] leading-tight">
            Workspace Settings
          </h1>
          <p className="mt-1 text-xs sm:text-[13.5px] leading-relaxed text-[#77716D]">
            Manage your account, customize polling preferences, control notifications and configure your VOXPOP workspace.
          </p>
        </div>
      </div>

      <div className="shrink-0 self-start sm:self-center">
        <span
          className={[
            'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap',
            isActive
              ? 'border-[#BBF7D0] bg-[#ECFDF3] text-[#16A34A]'
              : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
          ].join(' ')}
        >
          <span
            className={[
              'h-2 w-2 rounded-full',
              isActive ? 'bg-[#16A34A]' : 'bg-[#D97706]',
            ].join(' ')}
            aria-hidden="true"
          />
          <span>{isActive ? 'Account Active' : 'Account Deactivated'}</span>
        </span>
      </div>
    </header>
  );
}
