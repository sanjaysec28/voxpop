import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SPLASH_DURATION_MS,
  MAX_SPLASH_DURATION_MS,
  MIN_SPLASH_DURATION_MS,
  clampSplashDuration,
  computeSplashProgress,
  easeOutCubic,
  getSplashPhase,
  resolveSplashConfig,
} from './splashLifecycle';

test('clampSplashDuration enforces safe lower and upper bounds', () => {
  assert.equal(clampSplashDuration(100), MIN_SPLASH_DURATION_MS);
  assert.equal(clampSplashDuration(15000), MAX_SPLASH_DURATION_MS);
  assert.equal(clampSplashDuration(1800), 1800);
  assert.equal(clampSplashDuration(Number.NaN), DEFAULT_SPLASH_DURATION_MS);
});

test('easeOutCubic maps endpoints cleanly and decelerates smoothly', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5);
});

test('computeSplashProgress scales smoothly from 0 to 100', () => {
  assert.equal(computeSplashProgress(0, 2000), 0);
  assert.equal(computeSplashProgress(-50, 2000), 0);
  const mid = computeSplashProgress(1000, 2000);
  assert.ok(mid > 50 && mid < 100);
  assert.equal(computeSplashProgress(2000, 2000), 100);
  assert.equal(computeSplashProgress(2500, 2000), 100);
});

test('getSplashPhase transitions from entering to loading to ready', () => {
  assert.equal(getSplashPhase(0), 'entering');
  assert.equal(getSplashPhase(12), 'entering');
  assert.equal(getSplashPhase(13), 'loading');
  assert.equal(getSplashPhase(99), 'loading');
  assert.equal(getSplashPhase(100), 'ready');
});

test('resolveSplashConfig respects autostart and reducedMotion', () => {
  assert.deepEqual(resolveSplashConfig({ autostart: true }), {
    durationMs: 0,
    skipAnimation: true,
  });
  assert.deepEqual(resolveSplashConfig({ reducedMotion: true, durationMs: 2200 }), {
    durationMs: 900,
    skipAnimation: true,
  });
  assert.deepEqual(resolveSplashConfig({ durationMs: 2200 }), {
    durationMs: 2200,
    skipAnimation: false,
  });
});
