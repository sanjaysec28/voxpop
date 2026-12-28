import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_WORKSPACE_SETTINGS } from '../data/settingsData';
import {
  areSettingsEqual,
  evaluatePasswordStrength,
  mapDefaultPrivacyToCreatePoll,
  mapDefaultVisibilityToCreatePoll,
  validateAccountSettings,
  validatePasswordChange,
} from './settingsHelpers';

test('areSettingsEqual detects clean vs dirty workspace settings', () => {
  const clone = structuredClone(INITIAL_WORKSPACE_SETTINGS);
  assert.equal(areSettingsEqual(INITIAL_WORKSPACE_SETTINGS, clone), true);
  clone.pollDefaults.defaultDuration = '7 Days';
  assert.equal(areSettingsEqual(INITIAL_WORKSPACE_SETTINGS, clone), false);
});

test('validateAccountSettings enforces required full name, valid email, and role', () => {
  const valid = validateAccountSettings(INITIAL_WORKSPACE_SETTINGS.account);
  assert.equal(valid.valid, true);

  const invalid = validateAccountSettings({
    ...INITIAL_WORKSPACE_SETTINGS.account,
    fullName: '   ',
    email: 'not-an-email',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
});

test('evaluatePasswordStrength and validatePasswordChange handle weak and mismatched inputs', () => {
  assert.equal(evaluatePasswordStrength('').level, 'Empty');
  assert.equal(evaluatePasswordStrength('abc').level, 'Weak');
  assert.equal(evaluatePasswordStrength('Voxpop2026!').level, 'Strong');

  const mismatch = validatePasswordChange({
    currentPassword: 'old-password',
    newPassword: 'NewPassword1!',
    confirmPassword: 'OtherPassword1!',
  });
  assert.equal(mismatch.valid, false);

  const ok = validatePasswordChange({
    currentPassword: 'old-password',
    newPassword: 'NewPassword1!',
    confirmPassword: 'NewPassword1!',
  });
  assert.equal(ok.valid, true);
});

test('Create Poll default mappers convert Workspace Settings poll defaults cleanly', () => {
  assert.equal(mapDefaultVisibilityToCreatePoll('Real-time Results'), 'Real-time (Live)');
  assert.equal(mapDefaultVisibilityToCreatePoll('After Poll Ends'), 'After Poll Ends');
  assert.equal(mapDefaultVisibilityToCreatePoll('Creator Only'), 'After Voting');
  assert.equal(mapDefaultPrivacyToCreatePoll('Public'), 'Anyone with the link');
  assert.equal(mapDefaultPrivacyToCreatePoll('Private'), 'Logged-in users only');
});
