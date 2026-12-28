import type {
  AccountSettingsData,
  PasswordChangePayload,
  PasswordStrengthLevel,
  PollDefaultSettingsData,
  WorkspaceSettingsState,
} from '../types/settings';
import type {
  PollResultVisibility,
  PollShareAudience,
} from '../types/poll';

export function areSettingsEqual(
  a: WorkspaceSettingsState,
  b: WorkspaceSettingsState,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function validateAccountSettings(account: AccountSettingsData): {
  valid: boolean;
  errors: Partial<Record<'fullName' | 'email' | 'role', string>>;
} {
  const errors: Partial<Record<'fullName' | 'email' | 'role', string>> = {};
  if (!account.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }
  if (!account.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!account.role.trim()) {
    errors.role = 'Account role cannot be empty.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function evaluatePasswordStrength(password: string): {
  score: number;
  level: PasswordStrengthLevel;
} {
  if (!password) {
    return { score: 0, level: 'Empty' };
  }
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { score: 1, level: 'Weak' };
  if (score === 2) return { score: 2, level: 'Fair' };
  if (score === 3) return { score: 3, level: 'Good' };
  return { score: 4, level: 'Strong' };
}

export function validatePasswordChange(payload: PasswordChangePayload): {
  valid: boolean;
  error: string | null;
} {
  if (!payload.currentPassword.trim()) {
    return { valid: false, error: 'Enter your current password.' };
  }
  if (payload.newPassword.length < 8) {
    return {
      valid: false,
      error: 'New password must be at least 8 characters long.',
    };
  }
  if (payload.newPassword === payload.currentPassword) {
    return {
      valid: false,
      error: 'New password must be different from your current password.',
    };
  }
  if (payload.newPassword !== payload.confirmPassword) {
    return {
      valid: false,
      error: 'New password and confirmation do not match.',
    };
  }
  return { valid: true, error: null };
}

export function mapDefaultVisibilityToCreatePoll(
  visibility: PollDefaultSettingsData['defaultResultVisibility'],
): PollResultVisibility {
  if (visibility === 'After Poll Ends') return 'After Poll Ends';
  if (visibility === 'Creator Only') return 'After Voting';
  return 'Real-time (Live)';
}

export function mapDefaultPrivacyToCreatePoll(
  privacy: PollDefaultSettingsData['defaultPrivacy'],
): PollShareAudience {
  if (privacy === 'Private') return 'Logged-in users only';
  return 'Anyone with the link';
}
