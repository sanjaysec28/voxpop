import type {
  CreatePollFormState,
  CreatePollPayload,
  PollItem,
} from '../types/poll';
import { slugifyPollQuestion } from '../utils/createPollHelpers';

/**
 * Clean client-side abstraction preparing structured poll payloads
 * for future Go + Gin REST persistence (POST /api/polls).
 */
export function buildCreatePollSubmission(
  form: CreatePollFormState,
  status: 'Live' | 'Draft',
  origin: string,
): { payload: CreatePollPayload; pollItem: PollItem } {
  const slug = slugifyPollQuestion(form.question);
  const suffix = Math.random().toString(36).slice(2, 6);
  const id = `poll-${slug.slice(0, 18)}-${suffix}`;
  const shareSlug = `${slug}-${suffix}`;
  const cleanOrigin = origin.replace(/\/+$/, '');
  const shareUrl = `${cleanOrigin}/p/${shareSlug}`;
  const cleanOptions = form.options
    .map((o) => o.text.trim())
    .filter(Boolean);

  const payload: CreatePollPayload = {
    id,
    question: form.question.trim(),
    options: cleanOptions,
    settings: { ...form.settings },
    status,
    shareUrl,
    createdAtIso: new Date().toISOString(),
  };

  const pollItem: PollItem = {
    id,
    title: payload.question,
    createdAtLabel: status === 'Draft' ? 'Drafted just now' : 'Created just now',
    createdOrderHoursAgo: 0,
    status,
    votesCount: 0,
    votesLabel: '0 votes',
    engagementRate: 0,
    thumbnail: 'laptop',
    topic: payload.question.toLowerCase(),
    shareSlug,
  };

  return { payload, pollItem };
}
