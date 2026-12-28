import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Laptop, ShieldCheck, Smartphone } from 'lucide-react';
import { settingsService } from '../../services/settingsService';
import type { SecurityPreferencesData } from '../../types/settings';
import {
  evaluatePasswordStrength,
  validatePasswordChange,
} from '../../utils/settingsHelpers';
import { SettingsCard } from './SettingsCard';
import { SettingsRow } from './SettingsRow';
import { SettingsSection } from './SettingsSection';
import { SettingsToggle } from './SettingsToggle';

export interface PrivacySecurityProps {
  security: SecurityPreferencesData;
  onChange: (next: SecurityPreferencesData) => void;
  onNotify?: (message: string) => void;
}

export function PrivacySecurity({
  security,
  onChange,
  onNotify,
}: PrivacySecurityProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);
  const [pwSubmitting, setPwSubmitting] = useState(false);

  const strength = evaluatePasswordStrength(newPassword);

  const strengthColor =
    strength.level === 'Strong'
      ? 'bg-[#16A34A] text-[#16A34A]'
      : strength.level === 'Good'
        ? 'bg-[#FF5A0A] text-[#FF5A0A]'
        : strength.level === 'Fair'
          ? 'bg-[#F59E0B] text-[#B45309]'
          : 'bg-[#DC2626] text-[#DC2626]';

  const handlePasswordSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setPwSuccess(null);
    const check = validatePasswordChange({
      currentPassword,
      newPassword,
      confirmPassword,
    });
    if (!check.valid) {
      setPwError(check.error);
      return;
    }
    setPwError(null);
    setPwSubmitting(true);
    try {
      await settingsService.changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPwSuccess('Password updated for your authenticated JWT session.');
      onNotify?.('Password updated successfully.');
    } catch {
      setPwError('Unable to update password right now. Please try again.');
    } finally {
      setPwSubmitting(false);
    }
  };

  const otherSessionsCount = security.sessions.filter((s) => !s.current).length;

  const handleSignOutOtherSessions = () => {
    onChange({
      ...security,
      sessions: security.sessions.filter((s) => s.current),
    });
    onNotify?.('Signed out from all other active browser sessions.');
  };

  return (
    <SettingsCard
      title="Privacy & Security"
      description="Protect your VOXPOP account with password controls, active session oversight, and login alerts."
    >
      <div className="space-y-6">
        {/* A. PASSWORD & AUTHENTICATION */}
        <div className="space-y-3">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D]">
              A. Password &amp; Authentication
            </h3>
            <p className="mt-0.5 text-xs text-[#77716D]">
              Update your account password. Changes sync through authenticated JWT endpoints.
            </p>
          </div>

          <form
            onSubmit={handlePasswordSubmit}
            className="space-y-3.5 rounded-2xl border border-[#F2E5DC] bg-[#FFF8F3]/60 p-4"
          >
            <div>
              <label
                htmlFor="pw-current"
                className="block text-xs font-semibold text-[#171717]"
              >
                Current Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="pw-current"
                  type={showCurrent ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                    if (pwError) setPwError(null);
                  }}
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  className="w-full rounded-xl border border-[#E5D5CA] bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#FF5A0A] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((prev) => !prev)}
                  aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77716D] hover:text-[#171717] cursor-pointer"
                >
                  {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="pw-new"
                  className="block text-xs font-semibold text-[#171717]"
                >
                  New Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="pw-new"
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      if (pwError) setPwError(null);
                    }}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-xl border border-[#E5D5CA] bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#FF5A0A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((prev) => !prev)}
                    aria-label={showNew ? 'Hide new password' : 'Show new password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77716D] hover:text-[#171717] cursor-pointer"
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {newPassword ? (
                  <div className="mt-2">
                    <div className="grid grid-cols-4 gap-1.5">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className={[
                            'h-1.5 rounded-full transition-colors',
                            strength.score >= step
                              ? strengthColor.split(' ')[0]
                              : 'bg-[#F2E5DC]',
                          ].join(' ')}
                        />
                      ))}
                    </div>
                    <p
                      className={`mt-1 text-[11px] font-semibold ${
                        strengthColor.split(' ')[1]
                      }`}
                    >
                      Password strength: {strength.level}
                    </p>
                  </div>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="pw-confirm"
                  className="block text-xs font-semibold text-[#171717]"
                >
                  Confirm New Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="pw-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (pwError) setPwError(null);
                    }}
                    autoComplete="new-password"
                    placeholder="Re-enter new password"
                    className="w-full rounded-xl border border-[#E5D5CA] bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#FF5A0A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((prev) => !prev)}
                    aria-label={showConfirm ? 'Hide confirm password' : 'Show confirm password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77716D] hover:text-[#171717] cursor-pointer"
                  >
                    {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            {pwError ? (
              <p className="text-xs font-medium text-[#DC2626]">{pwError}</p>
            ) : null}
            {pwSuccess ? (
              <p className="text-xs font-semibold text-[#16A34A]">{pwSuccess}</p>
            ) : null}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={pwSubmitting}
                className="rounded-full bg-[#FF5A0A] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-105 disabled:opacity-60 cursor-pointer"
              >
                {pwSubmitting ? 'Updating...' : 'Change Password'}
              </button>
            </div>
          </form>
        </div>

        {/* B. SESSION MANAGEMENT */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#77716D]">
                B. Session Management
              </h3>
              <p className="mt-0.5 text-xs text-[#77716D]">
                Review active signed-in devices for your VOXPOP session.
              </p>
            </div>

            <button
              type="button"
              disabled={otherSessionsCount === 0}
              onClick={handleSignOutOtherSessions}
              className={[
                'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                otherSessionsCount > 0
                  ? 'border-[#F2E5DC] bg-[#FFF8F3] text-[#FF5A0A] hover:bg-[#FFF0E7] cursor-pointer'
                  : 'border-[#F2E5DC] bg-[#FAF7F2] text-[#9CA3AF] cursor-not-allowed',
              ].join(' ')}
            >
              Sign out from other sessions
            </button>
          </div>

          <div className="divide-y divide-[#F5EAE2] rounded-2xl border border-[#F2E5DC] bg-[#FFF8F3]/50 px-4">
            {security.sessions.map((session) => (
              <div
                key={session.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3.5"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E7] text-[#FF5A0A]">
                    {session.current ? (
                      <Laptop className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                      <Smartphone className="h-4.5 w-4.5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-xs sm:text-[13px] font-bold text-[#171717]">
                        {session.device}
                      </p>
                      {session.current ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#BBF7D0] bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-semibold text-[#16A34A]">
                          Current Active Session
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 text-xs text-[#77716D]">
                      {session.browser} • {session.location}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#77716D]">
                  {session.lastActive}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* C. SECURITY PREFERENCES */}
        <SettingsSection
          title="C. Security Preferences"
          description="Additional safeguards for creator authentication."
        >
          <SettingsRow
            htmlFor="sec-two-step"
            title="Two-step verification"
            description="Require a one-time verification code when signing in from a new browser."
            control={
              <SettingsToggle
                id="sec-two-step"
                label="Two-step verification"
                checked={security.twoStepVerification}
                onChange={(val) =>
                  onChange({ ...security, twoStepVerification: val })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="sec-login-notif"
            title="Login notifications"
            description="Receive an instant notice whenever a new session authenticates."
            control={
              <SettingsToggle
                id="sec-login-notif"
                label="Login notifications"
                checked={security.loginNotifications}
                onChange={(val) =>
                  onChange({ ...security, loginNotifications: val })
                }
              />
            }
          />
          <SettingsRow
            htmlFor="sec-suspicious"
            title="Suspicious activity alerts"
            description="Alert you immediately if unusual sign-in attempts or token resets occur."
            control={
              <SettingsToggle
                id="sec-suspicious"
                label="Suspicious activity alerts"
                checked={security.suspiciousActivityAlerts}
                onChange={(val) =>
                  onChange({ ...security, suspiciousActivityAlerts: val })
                }
              />
            }
          />
        </SettingsSection>

        <div className="flex items-center gap-2 text-[11px] text-[#77716D]">
          <ShieldCheck className="h-4 w-4 text-[#16A34A] shrink-0" aria-hidden="true" />
          <span>
            Sensitive tokens and password hashes are never exposed in browser state; verification runs on the Go + Gin backend.
          </span>
        </div>
      </div>
    </SettingsCard>
  );
}
