import test from 'node:test';
import assert from 'node:assert/strict';
import { RECENT_POLLS, VOTE_ACTIVITY_BY_RANGE } from '../data/dashboardData';
import { buildActivityChartGeometry, filterPollsByQuery } from './dashboardHelpers';

test('filterPollsByQuery returns all polls for empty query and narrows matches accurately', () => {
  assert.equal(filterPollsByQuery(RECENT_POLLS, '').length, 4);
  assert.equal(filterPollsByQuery(RECENT_POLLS, '   ').length, 4);

  const tech = filterPollsByQuery(RECENT_POLLS, 'tech');
  assert.equal(tech.length, 1);
  assert.equal(tech[0].id, 'poll-tech');

  const active = filterPollsByQuery(RECENT_POLLS, 'active');
  assert.equal(active.length, 2);

  assert.equal(filterPollsByQuery(RECENT_POLLS, 'nonexistent-topic').length, 0);
});

test('buildActivityChartGeometry maps Monday..Sunday coordinates within plot bounds', () => {
  const series = VOTE_ACTIVITY_BY_RANGE['7d'].points;
  const geom = buildActivityChartGeometry(series, {
    width: 400,
    height: 200,
    padLeft: 40,
    padRight: 16,
    padTop: 12,
    padBottom: 28,
    maxY: 2000,
  });

  assert.equal(geom.coords.length, 7);
  assert.equal(geom.coords[0].x, 40);
  assert.equal(geom.coords[6].x, 384);
  assert.ok(geom.coords[6].y < geom.coords[0].y); // Sunday (1700) is higher visually than Monday (300)
  assert.ok(geom.linePath.startsWith('M '));
  assert.ok(geom.areaPath.endsWith('Z'));
});
