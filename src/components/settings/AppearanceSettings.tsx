import { Check, Lock, Sparkles, Sun } from 'lucide-react';
import type {
  AnimationPreferenceSetting,
  AppearanceSettingsData,
  DisplayDensitySetting,
} from '../../types/settings';
import { SettingsCard } from './SettingsCard';

export interface AppearanceSettingsProps {
  appearance: AppearanceSettingsData;
  onChange: (next: AppearanceSettingsData) => void;
}

export function AppearanceSettings({
  appearance,
  onChange,
}: AppearanceSettingsProps) {
  const setDensity = (density: DisplayDensitySetting) =>
    onChange({ ...appearance, density });

  const setAnimation = (animation: AnimationPreferenceSetting) =>
    onChange({ ...appearance, animation });

  return (
    <SettingsCard
      title="Appearance & Display"
      description="Customize layout density and motion across VOXPOP while keeping our unified bright warm theme."
    >
      <div className="space-y-6">
        {/* Locked Light Theme */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D] mb-2.5">
            Theme
          </p>
          <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-[#FF5A0A] bg-[#FFF8F3] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE3D0] text-[#FF5A0A]">
                <Sun className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-[#171717]">
                    VOXPOP Light Theme
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF0E7] px-2.5 py-0.5 text-[11px] font-semibold text-[#FF5A0A]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Selected &amp; Locked
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#77716D]">
                  Consistent warm cream and orange interface across desktop, tablet, and mobile.
                </p>
              </div>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF5A0A] text-white">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D] mb-2.5">
            Accent Color
          </p>
          <div className="inline-flex items-center gap-3 rounded-2xl border border-[#F2E5DC] bg-[#FFF8F3]/80 px-4 py-3">
            <span
              className="h-6 w-6 rounded-full bg-gradient-to-br from-[#FF6D1F] to-[#FF5A0A] ring-2 ring-[#FFE3D0]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs sm:text-[13px] font-bold text-[#171717]">
                VOXPOP Orange
              </p>
              <p className="text-[11px] text-[#77716D]">Primary brand accent (#FF5A0A)</p>
            </div>
          </div>
        </div>

        {/* Display Density */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D] mb-2.5">
            Display Density
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              [
                {
                  id: 'comfortable',
                  title: 'Comfortable',
                  desc: 'Balanced card spacing and relaxed row padding.',
                },
                {
                  id: 'compact',
                  title: 'Compact',
                  desc: 'Tighter vertical spacing to view more items at once.',
                },
              ] as const
            ).map((opt) => {
              const selected = appearance.density === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDensity(opt.id)}
                  aria-pressed={selected}
                  className={[
                    'rounded-2xl border p-4 text-left transition-colors cursor-pointer',
                    selected
                      ? 'border-[#FF5A0A] bg-[#FFF0E7]/65'
                      : 'border-[#F2E5DC] bg-white hover:bg-[#FFF8F3]',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#171717]">
                      {opt.title}
                    </span>
                    {selected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A0A]" />
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-[#77716D]">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animation Preferences */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D] mb-2.5">
            Animation Preferences
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              [
                {
                  id: 'subtle',
                  title: 'Enable subtle animations',
                  desc: 'Smooth transitions on charts, menus, and live polls.',
                },
                {
                  id: 'reduced',
                  title: 'Reduce motion',
                  desc: 'Minimize page transitions and micro-animations.',
                },
              ] as const
            ).map((opt) => {
              const selected = appearance.animation === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnimation(opt.id)}
                  aria-pressed={selected}
                  className={[
                    'rounded-2xl border p-4 text-left transition-colors cursor-pointer',
                    selected
                      ? 'border-[#FF5A0A] bg-[#FFF0E7]/65'
                      : 'border-[#F2E5DC] bg-white hover:bg-[#FFF8F3]',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#171717]">
                      {opt.title}
                    </span>
                    {selected ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A0A]" />
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-[#77716D]">{opt.desc}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini Appearance Preview Card */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D] mb-2.5">
            Live Workspace Preview
          </p>
          <div
            data-testid="appearance-preview-card"
            className={[
              'rounded-2xl border border-[#F2E5DC] bg-[#FFF8F3] transition-all',
              appearance.density === 'compact' ? 'p-3.5' : 'p-5',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFE3D0] text-[#FF5A0A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#171717]">
                    Sample Live Poll Card
                  </p>
                  <p className="text-[11px] text-[#77716D]">
                    Density: {appearance.density === 'compact' ? 'Compact' : 'Comfortable'} •{' '}
                    {appearance.animation === 'reduced' ? 'Reduced motion' : 'Subtle motion'}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#FF5A0A] px-3 py-1 text-[11px] font-semibold text-white">
                Live
              </span>
            </div>

            <div
              className={[
                'rounded-xl border border-[#F2E5DC] bg-white px-3.5',
                appearance.density === 'compact' ? 'mt-2.5 py-2' : 'mt-3.5 py-3',
              ].join(' ')}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#171717]">
                <span>React + TypeScript</span>
                <span className="text-[#FF5A0A] tabular-nums">64%</span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#FFE3D0]">
                <div className="h-full w-[64%] rounded-full bg-[#FF5A0A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </SettingsCard>
  );
}
