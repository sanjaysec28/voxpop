import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PUBLIC_POLLS } from '../data/explorePollsData';
import {
  applyVoteToPublicPoll,
  computePublicOptionShares,
  filterAndSortPublicPolls,
  toggleBookmarkId,
} from './explorePollsHelpers';

test('default Trending + All Categories + Popular shows the 6 exact reference polls in order', () => {
  const result = filterAndSortPublicPolls(INITIAL_PUBLIC_POLLS, {
    chip: 'trending',
    category: 'All Categories',
    sortBy: 'popular',
    searchQuery: '',
  });
  assert.equal(result.length, 6);
  assert.equal(
    result[0].question,
    'Which tech do you prefer for the next project?',
  );
  assert.equal(result[5].question, "What's your plan after graduation?");
});

test('category, chip, search, and sort filters narrow and reorder results accurately', () => {
  const endingSoon = filterAndSortPublicPolls(INITIAL_PUBLIC_POLLS, {
    chip: 'ending-soon',
    category: 'All Categories',
    sortBy: 'ending-soon',
    searchQuery: '',
  });
  assert.ok(endingSoon.length >= 2);
  assert.ok(endingSoon[0].hoursRemaining <= endingSoon[1].hoursRemaining);

  const eduOnly = filterAndSortPublicPolls(INITIAL_PUBLIC_POLLS, {
    chip: 'trending',
    category: 'Education',
    sortBy: 'most-votes',
    searchQuery: '',
  });
  assert.equal(eduOnly.length, 2);
  assert.ok(eduOnly[0].votesCount >= eduOnly[1].votesCount);

  const searchMatches = filterAndSortPublicPolls(INITIAL_PUBLIC_POLLS, {
    chip: 'trending',
    category: 'All Categories',
    sortBy: 'popular',
    searchQuery: 'college fest',
  });
  assert.equal(searchMatches.length, 1);
  assert.equal(searchMatches[0].id, 'pub-poll-fest');
});

test('applyVoteToPublicPoll increments chosen option and total votes immutably', () => {
  const poll = INITIAL_PUBLIC_POLLS[0];
  const firstOpt = poll.options[0];
  const updated = applyVoteToPublicPoll(poll, firstOpt.id);

  assert.equal(updated.votesCount, poll.votesCount + 1);
  assert.equal(updated.options[0].votes, firstOpt.votes + 1);
  assert.equal(poll.votesCount, 1248);

  const shares = computePublicOptionShares(updated.options);
  assert.equal(shares.length, poll.options.length);
  assert.ok(shares[0].percentage > 0);
});

test('toggleBookmarkId adds and removes poll IDs deterministically', () => {
  const once = toggleBookmarkId([], 'pub-poll-tech');
  assert.deepEqual(once, ['pub-poll-tech']);
  const twice = toggleBookmarkId(once, 'pub-poll-tech');
  assert.deepEqual(twice, []);
});
