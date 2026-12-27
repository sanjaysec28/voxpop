import test from 'node:test';
import assert from 'node:assert/strict';
import { MY_POLLS_DATA } from '../data/pollsData';
import {
  buildPollShareUrl,
  computePollFilterCounts,
  filterAndSortPolls,
} from './pollsHelpers';

test('computePollFilterCounts tallies all 12 polls by status accurately', () => {
  const counts = computePollFilterCounts(MY_POLLS_DATA);
  assert.deepEqual(counts, {
    all: 12,
    live: 3,
    active: 5,
    closed: 3,
    drafts: 1,
  });
});

test('filterAndSortPolls filters by status tab and search query', () => {
  const live = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'live',
    sort: 'recent',
    searchQuery: '',
  });
  assert.equal(live.length, 3);
  assert.ok(live.every((p) => p.status === 'Live'));

  const drafts = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'drafts',
    sort: 'recent',
    searchQuery: '',
  });
  assert.equal(drafts.length, 1);
  assert.equal(drafts[0].status, 'Draft');

  const queryMatch = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'all',
    sort: 'recent',
    searchQuery: 'college fest',
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'poll-fest');
});

test('filterAndSortPolls sorts by recent, oldest, votes, and engagement', () => {
  const byVotes = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'all',
    sort: 'votes',
    searchQuery: '',
  });
  assert.equal(byVotes[0].id, 'poll-learning');
  assert.equal(byVotes[0].votesCount, 2560);

  const byEngagement = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'all',
    sort: 'engagement',
    searchQuery: '',
  });
  assert.equal(byEngagement[0].engagementRate, 84);

  const byOldest = filterAndSortPolls(MY_POLLS_DATA, {
    filter: 'all',
    sort: 'oldest',
    searchQuery: '',
  });
  assert.equal(byOldest[0].id, 'poll-api-sdk');
});

test('buildPollShareUrl formats canonical shareable poll link', () => {
  assert.equal(
    buildPollShareUrl('https://voxpop.live/', {
      id: 'poll-tech',
      shareSlug: 'which-tech-do-you-prefer',
    }),
    'https://voxpop.live/p/which-tech-do-you-prefer',
  );
});
