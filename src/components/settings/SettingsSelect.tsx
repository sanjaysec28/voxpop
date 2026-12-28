import { ChevronDown } from 'lucide-react';

export interface SettingsSelectOption<T extends string | number> {
  label: string;
  value: T;
}

export interface SettingsSelectProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  options: Array<SettingsSelectOption<T>>;
  onChange: (nextValue: T) => void;
}

export function SettingsSelect<T extends string | number>({
  id,
  label,
  value,
  options,
  onChange,
}: SettingsSelectProps<T>) {
  return (
    <div className="relative w-full sm:w-52">
      <select
        id={id}
        aria-label={label}
        value={String(value)}
        onChange={(e) => {
          const matched = options.find((opt) => String(opt.value) === e.target.value);
          if (matched) onChange(matched.value);
        }}
        className="w-full appearance-none rounded-xl border border-[#E5D5CA] bg-white py-2 pl-3.5 pr-9 text-xs sm:text-[13px] font-semibold text-[#171717] transition-colors focus:border-[#FF5A0A] focus:outline-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={String(opt.value)} value={String(opt.value)}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77716D]"
        aria-hidden="true"
      />
    </div>
  );
}
