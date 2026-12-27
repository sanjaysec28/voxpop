import {
  POLL_MAX_OPTIONS,
  POLL_MIN_OPTIONS,
  POLL_QUESTION_MAX_LENGTH,
} from '../data/pollDefaults';
import type {
  CreatePollFormState,
  CreatePollOption,
  CreatePollValidationErrors,
} from '../types/poll';

export function validatePollPublish(
  state: CreatePollFormState,
): CreatePollValidationErrors {
  const errors: CreatePollValidationErrors = {};
  const trimmedQuestion = state.question.trim();

  if (!trimmedQuestion) {
    errors.question = 'Please enter a poll question before publishing.';
  } else if (trimmedQuestion.length > POLL_QUESTION_MAX_LENGTH) {
    errors.question = `Question must be ${POLL_QUESTION_MAX_LENGTH} characters or fewer.`;
  }

  if (state.options.length < POLL_MIN_OPTIONS) {
    errors.options = `Add at least ${POLL_MIN_OPTIONS} poll options.`;
    return errors;
  }

  const emptyIds: string[] = [];
  const seen = new Map<string, string>();
  const duplicateIds: string[] = [];

  for (const opt of state.options) {
    const clean = opt.text.trim();
    if (!clean) {
      emptyIds.push(opt.id);
      continue;
    }
    const lower = clean.toLowerCase();
    const firstId = seen.get(lower);
    if (firstId) {
      if (!duplicateIds.includes(firstId)) duplicateIds.push(firstId);
      duplicateIds.push(opt.id);
    } else {
      seen.set(lower, opt.id);
    }
  }

  if (emptyIds.length > 0) {
    errors.options = 'Fill in every poll option or remove empty rows.';
    errors.optionIdsWithError = emptyIds;
  } else if (duplicateIds.length > 0) {
    errors.options = 'Poll options must be unique (duplicate options found).';
    errors.optionIdsWithError = duplicateIds;
  }

  return errors;
}

export function validatePollDraft(
  state: CreatePollFormState,
): CreatePollValidationErrors {
  const trimmedQuestion = state.question.trim();
  if (!trimmedQuestion) {
    return {
      question: 'Enter a poll question to save this poll as a draft.',
    };
  }
  return {};
}

export function hasValidationErrors(errors: CreatePollValidationErrors): boolean {
  return Boolean(errors.question || errors.options);
}

export function reorderPollOptions(
  options: CreatePollOption[],
  fromIndex: number,
  toIndex: number,
): CreatePollOption[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= options.length ||
    toIndex >= options.length ||
    fromIndex === toIndex
  ) {
    return options;
  }
  const next = [...options];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function canAddPollOption(optionsCount: number): boolean {
  return optionsCount < POLL_MAX_OPTIONS;
}

export function canRemovePollOption(optionsCount: number): boolean {
  return optionsCount > POLL_MIN_OPTIONS;
}

export function slugifyPollQuestion(question: string): string {
  const slug = question
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || 'live-poll';
}
