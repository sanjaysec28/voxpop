import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CREATOR_PROFILE } from '../data/profileData';
import {
  addUniqueSkill,
  calculateProfileCompleteness,
  getInitials,
  removeSkillByName,
  validateBasicInfoUpdate,
  validateBioInput,
} from './profileHelpers';

test('INITIAL_CREATOR_PROFILE computes exact 4 / 8 (50%) completeness matching reference', () => {
  const summary = calculateProfileCompleteness(INITIAL_CREATOR_PROFILE);
  assert.equal(summary.completed, 4);
  assert.equal(summary.total, 8);
  assert.equal(summary.percentage, 50);
});

test('calculateProfileCompleteness increases and decreases dynamically as fields change', () => {
  const withBioAndCover = {
    ...INITIAL_CREATOR_PROFILE,
    bio: 'Creating campus tech polls and real-time demos.',
    coverUrl: 'data:image/png;base64,stub',
  };
  const higher = calculateProfileCompleteness(withBioAndCover);
  assert.equal(higher.completed, 6);
  assert.equal(higher.percentage, 75);

  const withoutAvatar = {
    ...INITIAL_CREATOR_PROFILE,
    avatarUrl: null,
  };
  const lower = calculateProfileCompleteness(withoutAvatar);
  assert.equal(lower.completed, 3);
  assert.equal(lower.percentage, 38);
});

test('addUniqueSkill prevents empty and case-insensitive duplicate entries and removeSkillByName removes cleanly', () => {
  const base = ['AI / ML', 'Data Science'];
  const dup = addUniqueSkill(base, '  ai / ml ');
  assert.equal(dup.skills.length, 2);
  assert.ok(dup.error);

  const empty = addUniqueSkill(base, '   ');
  assert.ok(empty.error);

  const added = addUniqueSkill(base, 'Go & Redis');
  assert.equal(added.error, null);
  assert.deepEqual(added.skills, ['AI / ML', 'Data Science', 'Go & Redis']);

  const removed = removeSkillByName(added.skills, 'Data Science');
  assert.deepEqual(removed, ['AI / ML', 'Go & Redis']);
});

test('validateBioInput enforces non-empty trimmed text under max length', () => {
  assert.equal(validateBioInput('   ').valid, false);
  const ok = validateBioInput('  Building fast live polls.  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmed, 'Building fast live polls.');
});

test('validateBasicInfoUpdate preserves immutable registration number and validates email', () => {
  const invalid = validateBasicInfoUpdate(INITIAL_CREATOR_PROFILE.basicInfo, {
    department: 'AI & DS',
    academicYear: '3rd Year',
    residentialStatus: 'Hosteller',
    gender: 'Male',
    email: 'invalid-email',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.email);

  const valid = validateBasicInfoUpdate(INITIAL_CREATOR_PROFILE.basicInfo, {
    department: 'Artificial Intelligence & Data Science',
    academicYear: '3rd Year',
    residentialStatus: 'Hosteller',
    gender: 'Male',
    email: 'sanjay@voxpop.app',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized?.registrationNumber, '212224230242');
  assert.equal(valid.sanitized?.residentialStatus, 'Hosteller');
});

test('getInitials generates two-letter fallback initials cleanly', () => {
  assert.equal(getInitials('Sanjay Kumar B'), 'SK');
  assert.equal(getInitials('Voxpop'), 'VO');
});
