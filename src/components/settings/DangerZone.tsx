import { useState } from 'react';
import { AlertTriangle, LogOut, PauseCircle, Trash2 } from 'lucide-react';
import { SettingsCard } from './SettingsCard';

export interface DangerZoneProps {
  accountStatus: 'active' | 'deactivated';
  onSignOut: () => void;
  onToggleDeactivate: () => void;
  onDeleteAccount: () => void;
}

type PendingDangerAction = 'sign-out' | 'deactivate' | 'delete' | null;

export function DangerZone({
  accountStatus,
  onSignOut,
  onToggleDeactivate,
  onDeleteAccount,
}: DangerZoneProps) {
  const [pendingAction, setPendingAction] = useState<PendingDangerAction>(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const closeDialog = () => {
    setPendingAction(null);
    setDeleteConfirmText('');
  };

  const canConfirmDelete = deleteConfirmText.trim().toUpperCase() === 'DELETE';

  return (
    <>
      <SettingsCard
        title="Danger Zone"
        description="Manage session sign-out, temporary account deactivation, or permanent account removal."
        variant="warning"
      >
        <div className="divide-y divide-[#F5EAE2]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3.5">
            <div>
              <p className="text-[13.5px] font-semibold text-[#171717]">Sign Out</p>
              <p className="mt-0.5 text-xs text-[#77716D]">
                Sign out of your current VOXPOP creator workspace on this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPendingAction('sign-out')}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#F2E5DC] bg-[#FFF8F3] px-4 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#FF5A0A] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3.5">
            <div>
              <p className="text-[13.5px] font-semibold text-[#171717]">
                {accountStatus === 'active'
                  ? 'Deactivate Account'
                  : 'Reactivate Account'}
              </p>
              <p className="mt-0.5 text-xs text-[#77716D]">
                {accountStatus === 'active'
                  ? 'Temporarily pause your public creator profile and hide active discovery listings. You can reactivate anytime.'
                  : 'Your account is currently deactivated. Reactivate to restore public profile visibility.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPendingAction('deactivate')}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2 text-xs font-semibold text-[#B45309] hover:bg-[#FEF3C7] cursor-pointer"
            >
              <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {accountStatus === 'active'
                  ? 'Deactivate Account'
                  : 'Reactivate Account'}
              </span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-3.5">
            <div>
              <p className="text-[13.5px] font-semibold text-[#B91C1C]">
                Delete Account
              </p>
              <p className="mt-0.5 text-xs text-[#77716D]">
                Permanently delete your creator profile, poll history, and analytics data. This action cannot be undone.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPendingAction('delete')}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-xs font-semibold text-[#DC2626] hover:bg-[#FEE2E2] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete Account</span>
            </button>
          </div>
        </div>
      </SettingsCard>

      {pendingAction ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="danger-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={closeDialog}
            className="fixed inset-0 bg-[#171717]/35 backdrop-blur-xs"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-md rounded-[24px] border border-[#FECACA] bg-white p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="danger-dialog-title"
                  className="text-base font-extrabold text-[#171717]"
                >
                  {pendingAction === 'sign-out'
                    ? 'Sign out of VOXPOP?'
                    : pendingAction === 'deactivate'
                      ? accountStatus === 'active'
                        ? 'Deactivate creator account?'
                        : 'Reactivate creator account?'
                      : 'Permanently delete account?'}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#77716D]">
                  {pendingAction === 'sign-out'
                    ? 'You will leave the authenticated dashboard and return to the VOXPOP landing page.'
                    : pendingAction === 'deactivate'
                      ? accountStatus === 'active'
                        ? 'Your public profile will be hidden until you reactivate your account. Existing poll data remains preserved.'
                        : 'Your account badge will return to active and your creator settings will resume normal operation.'
                      : 'Deleting your account permanently erases your creator profile, polls, vote analytics, and share links. This cannot be reversed.'}
                </p>
              </div>
            </div>

            {pendingAction === 'delete' ? (
              <div className="mt-4">
                <label
                  htmlFor="confirm-delete-input"
                  className="block text-xs font-semibold text-[#171717]"
                >
                  Type <span className="font-extrabold text-[#DC2626]">DELETE</span> to confirm permanent removal
                </label>
                <input
                  id="confirm-delete-input"
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="mt-1.5 w-full rounded-xl border border-[#FECACA] bg-[#FEF2F2]/40 px-3.5 py-2 text-sm text-[#171717] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
            ) : null}

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={closeDialog}
                className="rounded-full border border-[#F2E5DC] bg-white px-4 py-2 text-xs font-semibold text-[#171717] hover:bg-[#FFF8F3] cursor-pointer"
              >
                Cancel
              </button>

              {pendingAction === 'sign-out' ? (
                <button
                  type="button"
                  onClick={() => {
                    closeDialog();
                    onSignOut();
                  }}
                  className="rounded-full bg-[#FF5A0A] px-5 py-2 text-xs font-semibold text-white hover:brightness-105 cursor-pointer"
                >
                  Confirm Sign Out
                </button>
              ) : pendingAction === 'deactivate' ? (
                <button
                  type="button"
                  onClick={() => {
                    closeDialog();
                    onToggleDeactivate();
                  }}
                  className="rounded-full bg-[#D97706] px-5 py-2 text-xs font-semibold text-white hover:brightness-105 cursor-pointer"
                >
                  {accountStatus === 'active'
                    ? 'Confirm Deactivate'
                    : 'Confirm Reactivate'}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!canConfirmDelete}
                  onClick={() => {
                    closeDialog();
                    onDeleteAccount();
                  }}
                  className="rounded-full bg-[#DC2626] px-5 py-2 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  Permanently Delete
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
