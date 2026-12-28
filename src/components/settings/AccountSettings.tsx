import { useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, Pencil } from 'lucide-react';
import type { AccountSettingsData } from '../../types/settings';
import { validateAccountSettings } from '../../utils/settingsHelpers';
import { SettingsCard } from './SettingsCard';

export interface AccountSettingsProps {
  account: AccountSettingsData;
  onUpdateAccount: (nextAccount: AccountSettingsData) => void;
  onNotify?: (message: string) => void;
}

export function AccountSettings({
  account,
  onUpdateAccount,
  onNotify,
}: AccountSettingsProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<AccountSettingsData>(account);
  const [errors, setErrors] = useState<
    Partial<Record<'fullName' | 'email' | 'role', string>>
  >({});

  const startEditing = () => {
    setDraft(account);
    setErrors({});
    setEditing(true);
  };

  const handleApplyAccountEdits = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateAccountSettings(draft);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onUpdateAccount({
      ...account,
      fullName: draft.fullName.trim(),
      email: draft.email.trim(),
      role: draft.role.trim(),
    });
    setEditing(false);
    setErrors({});
    onNotify?.('Account details updated in draft. Click Save Changes to persist.');
  };

  return (
    <SettingsCard
      title="Account Information"
      description="Manage your VOXPOP account details."
      headerAction={
        !editing ? (
          <button
            type="button"
            onClick={startEditing}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F2E5DC] bg-[#FFF8F3] px-4 py-1.5 text-xs font-semibold text-[#171717] hover:bg-[#FFF0E7] hover:text-[#FF5A0A] transition-colors cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5 text-[#FF5A0A]" aria-hidden="true" />
            <span>Edit Account</span>
          </button>
        ) : null
      }
    >
      {editing ? (
        <form onSubmit={handleApplyAccountEdits} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="settings-account-fullname"
                className="block text-xs font-semibold text-[#171717]"
              >
                Full Name
              </label>
              <input
                id="settings-account-fullname"
                type="text"
                value={draft.fullName}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, fullName: e.target.value }));
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                className="mt-1.5 w-full rounded-xl border border-[#E5D5CA] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#FF5A0A] focus:outline-none"
              />
              {errors.fullName ? (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.fullName}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="settings-account-email"
                className="block text-xs font-semibold text-[#171717]"
              >
                Email Address
              </label>
              <input
                id="settings-account-email"
                type="email"
                value={draft.email}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, email: e.target.value }));
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                className="mt-1.5 w-full rounded-xl border border-[#E5D5CA] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#FF5A0A] focus:outline-none"
              />
              {errors.email ? (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.email}</p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="settings-account-regno"
                className="flex items-center justify-between text-xs font-semibold text-[#77716D]"
              >
                <span>Registration Number</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Read-only
                </span>
              </label>
              <input
                id="settings-account-regno"
                type="text"
                value={account.registrationNumber}
                disabled
                readOnly
                className="mt-1.5 w-full rounded-xl border border-[#F2E5DC] bg-[#FFF8F3] px-3.5 py-2.5 text-sm font-semibold text-[#77716D] tabular-nums cursor-not-allowed"
              />
            </div>

            <div>
              <label
                htmlFor="settings-account-role"
                className="block text-xs font-semibold text-[#171717]"
              >
                Account Role
              </label>
              <input
                id="settings-account-role"
                type="text"
                value={draft.role}
                onChange={(e) => {
                  setDraft((prev) => ({ ...prev, role: e.target.value }));
                  if (errors.role) setErrors((prev) => ({ ...prev, role: undefined }));
                }}
                className="mt-1.5 w-full rounded-xl border border-[#E5D5CA] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#FF5A0A] focus:outline-none"
              />
              {errors.role ? (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.role}</p>
              ) : null}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setErrors({});
              }}
              className="rounded-full border border-[#F2E5DC] bg-white px-4 py-2 text-xs font-semibold text-[#77716D] hover:bg-[#FFF8F3] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#FF6D1F] to-[#FF5A0A] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105 cursor-pointer"
            >
              Apply Details
            </button>
          </div>
        </form>
      ) : (
        <dl className="divide-y divide-[#F5EAE2]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5">
            <dt className="text-xs font-medium text-[#77716D]">Full Name</dt>
            <dd className="text-sm font-bold text-[#171717]">{account.fullName}</dd>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 py-3.5">
            <dt className="text-xs font-medium text-[#77716D]">Email Address</dt>
            <dd className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#171717]">
              <span>{account.email}</span>
              {account.emailVerified ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#16A34A]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  <span>Verified</span>
                </span>
              ) : null}
            </dd>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-[#77716D]">
              <span>Registration Number</span>
              <Lock className="h-3 w-3 text-[#9CA3AF]" aria-hidden="true" />
            </dt>
            <dd className="text-sm font-bold text-[#171717] tabular-nums">
              {account.registrationNumber}
            </dd>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5">
            <dt className="text-xs font-medium text-[#77716D]">Account Role</dt>
            <dd>
              <span className="inline-flex items-center rounded-full bg-[#FFE3D0]/85 px-3 py-0.5 text-xs font-semibold text-[#B9380D]">
                {account.role}
              </span>
            </dd>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3.5">
            <dt className="text-xs font-medium text-[#77716D]">Account Created</dt>
            <dd className="text-sm font-semibold text-[#171717]">
              {account.accountCreated}
            </dd>
          </div>
        </dl>
      )}
    </SettingsCard>
  );
}
