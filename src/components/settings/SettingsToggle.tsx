export interface SettingsToggleProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (nextChecked: boolean) => void;
  disabled?: boolean;
}

export function SettingsToggle({
  id,
  label,
  checked,
  onChange,
  disabled = false,
}: SettingsToggleProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A0A]',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        checked
          ? 'border-[#FF5A0A] bg-[#FF5A0A]'
          : 'border-[#E6D6CB] bg-[#F5EAE2]',
      ].join(' ')}
    >
      <span
        className={[
          'inline-block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200',
          checked ? 'translate-x-5.5' : 'translate-x-0.5',
        ].join(' ')}
      />
    </button>
  );
}
