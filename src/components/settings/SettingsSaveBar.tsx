import { useState } from 'react';
import { Check, Loader2, RotateCcw } from 'lucide-react';

export interface SettingsSaveBarProps {
  hasUnsavedChanges: boolean;
  isSaving: boolean;
  onSave: () => void;
  onReset: () => void;
}

export function SettingsSaveBar({
  hasUnsavedChanges,
  isSaving,
  onSave,
  onReset,
}: SettingsSaveBarProps) {
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);

  return (
    <>
      <div
        className={[
          'z-20 rounded-2xl border border-[#F2E5DC] bg-white/95 px-4 sm:px-5 py-3 shadow-[0_14px_34px_-12px_rgba(23,23,23,0.16)] backdrop-blur-md',
          hasUnsavedChanges ? 'sticky bottom-[72px] md:bottom-4' : 'md:sticky md:bottom-4',
        ].join(' ')}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-[13px]">
            <span
              className={[
                'h-2.5 w-2.5 rounded-full shrink-0',
                hasUnsavedChanges ? 'bg-[#FF5A0A]' : 'bg-[#16A34A]',
              ].join(' ')}
              aria-hidden="true"
            />
            <span className="font-semibold text-[#171717]">
              {hasUnsavedChanges
                ? 'You have unsaved workspace changes.'
                : 'All workspace settings are saved.'}
            </span>
          </div>

          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              disabled={!hasUnsavedChanges || isSaving}
              onClick={() => setConfirmDiscardOpen(true)}
              className={[
                'inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors',
                hasUnsavedChanges && !isSaving
                  ? 'border-[#F2E5DC] bg-[#FFF8F3] text-[#171717] hover:bg-[#FFF0E7] hover:text-[#FF5A0A] cursor-pointer'
                  : 'border-[#F2E5DC] bg-[#FAF7F2] text-[#9CA3AF] cursor-not-allowed',
              ].join(' ')}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Changes</span>
            </button>

            <button
              type="button"
              disabled={!hasUnsavedChanges || isSaving}
              onClick={onSave}
              className={[
                'inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full px-5 text-xs font-semibold transition-all',
                hasUnsavedChanges && !isSaving
                  ? 'bg-gradient-to-r from-[#FF6D1F] to-[#FF5A0A] text-white shadow-[0_8px_18px_-6px_rgba(255,90,10,0.5)] hover:brightness-105 cursor-pointer'
                  : 'bg-[#F5EAE2] text-[#9CA3AF] cursor-not-allowed',
              ].join(' ')}
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Confirm Discard Dialog */}
      {confirmDiscardOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="discard-changes-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setConfirmDiscardOpen(false)}
            className="fixed inset-0 bg-[#171717]/35 backdrop-blur-xs"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-sm rounded-[22px] border border-[#F2E5DC] bg-white p-5 shadow-2xl">
            <h3
              id="discard-changes-title"
              className="text-base font-extrabold text-[#171717]"
            >
              Discard unsaved changes?
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#77716D]">
              Resetting will revert all modified settings back to your last saved VOXPOP configuration.
            </p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDiscardOpen(false)}
                className="rounded-full border border-[#F2E5DC] bg-white px-4 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#FFF8F3] cursor-pointer"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmDiscardOpen(false);
                  onReset();
                }}
                className="rounded-full bg-[#FF5A0A] px-4 py-1.5 text-xs font-semibold text-white hover:brightness-105 cursor-pointer"
              >
                Discard Changes
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
