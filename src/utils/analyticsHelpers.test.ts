import test from 'node:test';
import assert from 'node:assert/strict';
import { ANALYTICS_SNAPSHOTS_BY_RANGE } from '../data/analyticsData';
import {
  filterPollPerformanceByQuery,
  formatEngagementAxisTick,
  formatVotesAxisTick,
  getVotesOverTimeYAxisTicks,
} from './analyticsHelpers';

test('formatVotesAxisTick formats 0, 500, 1K, 1.5K, 2K cleanly', () => {
  assert.equal(formatVotesAxisTick(0), '0');
  assert.equal(formatVotesAxisTick(500), '500');
  assert.equal(formatVotesAxisTick(1000), '1K');
  assert.equal(formatVotesAxisTick(1500), '1.5K');
  assert.equal(formatVotesAxisTick(2000), '2K');
});

test('formatEngagementAxisTick appends percentage sign', () => {
  assert.equal(formatEngagementAxisTick(0), '0%');
  assert.equal(formatEngagementAxisTick(76), '76%');
});

test('getVotesOverTimeYAxisTicks returns exact reference ticks for 7d baseline and engagement mode', () => {
  assert.deepEqual(
    getVotesOverTimeYAxisTicks('votes', 1750),
    [0, 500, 1000, 1500, 2000],
  );
  assert.deepEqual(
    getVotesOverTimeYAxisTicks('engagement', 1750),
    [0, 25, 50, 75, 100],
  );
});

test('7d analytics snapshot preserves exact reference metrics and 12-poll status totals', () => {
  const snapshot = ANALYTICS_SNAPSHOTS_BY_RANGE['7d'];
  assert.equal(snapshot.totalPollsCount, 12);
  assert.equal(snapshot.kpis[0].value, '8,425');
  assert.equal(snapshot.kpis[3].value, '76%');
  const sum = snapshot.statusDistribution.reduce((acc, s) => acc + s.count, 0);
  assert.equal(sum, 12);
});

test('filterPollPerformanceByQuery narrows items by poll question or status', () => {
  const rows = ANALYTICS_SNAPSHOTS_BY_RANGE['7d'].pollPerformance;
  assert.equal(filterPollPerformanceByQuery(rows, '').length, 4);
  assert.equal(filterPollPerformanceByQuery(rows, 'college fest').length, 1);
  assert.equal(filterPollPerformanceByQuery(rows, 'live').length, 1);
  assert.equal(filterPollPerformanceByQuery(rows, 'nonexistent-xyz').length, 0);
});
