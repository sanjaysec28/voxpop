import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialPollFormState } from '../data/pollDefaults';
import {
  canAddPollOption,
  canRemovePollOption,
  hasValidationErrors,
  reorderPollOptions,
  slugifyPollQuestion,
  validatePollDraft,
  validatePollPublish,
} from './createPollHelpers';

test('validatePollPublish rejects empty question, empty options, and duplicate options', () => {
  const emptyState = createInitialPollFormState();
  const emptyErrors = validatePollPublish(emptyState);
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.question);
  assert.ok(emptyErrors.options);

  const dupState = {
    ...emptyState,
    question: 'Best runtime?',
    options: [
      { id: 'opt-1', text: 'Go' },
      { id: 'opt-2', text: 'go' },
    ],
  };
  const dupErrors = validatePollPublish(dupState);
  assert.equal(dupErrors.question, undefined);
  assert.ok(dupErrors.options);
  assert.deepEqual(dupErrors.optionIdsWithError, ['opt-1', 'opt-2']);

  const validState = {
    ...emptyState,
    question: 'Best runtime?',
    options: [
      { id: 'opt-1', text: 'Go' },
      { id: 'opt-2', text: 'Rust' },
    ],
  };
  assert.equal(hasValidationErrors(validatePollPublish(validState)), false);
});

test('validatePollDraft allows saving draft as long as question is provided', () => {
  const state = createInitialPollFormState();
  assert.equal(hasValidationErrors(validatePollDraft(state)), true);

  const validDraft = { ...state, question: 'Draft question?' };
  assert.equal(hasValidationErrors(validatePollDraft(validDraft)), false);
});

test('option boundary guards and reorderPollOptions behave deterministically', () => {
  assert.equal(canRemovePollOption(2), false);
  assert.equal(canRemovePollOption(3), true);
  assert.equal(canAddPollOption(9), true);
  assert.equal(canAddPollOption(10), false);

  const reordered = reorderPollOptions(
    [
      { id: '1', text: 'A' },
      { id: '2', text: 'B' },
      { id: '3', text: 'C' },
    ],
    0,
    2,
  );
  assert.deepEqual(
    reordered.map((o) => o.id),
    ['2', '3', '1'],
  );
});

test('slugifyPollQuestion creates clean URL-safe slugs', () => {
  assert.equal(
    slugifyPollQuestion('Which tech do you prefer?'),
    'which-tech-do-you-prefer',
  );
  assert.equal(slugifyPollQuestion('   '), 'live-poll');
});
