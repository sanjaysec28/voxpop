import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANDING_NAV_ITEMS,
  extractTargetIdFromHref,
  getAuthRouteMetadata,
  resolveInitialAppRoute,
  shouldAutostartFromSearch,
} from './landingNavigation';

test('LANDING_NAV_ITEMS defines all 5 required navigation destinations', () => {
  assert.equal(LANDING_NAV_ITEMS.length, 5);
  assert.deepEqual(
    LANDING_NAV_ITEMS.map((item) => item.label),
    ['Home', 'Features', 'How It Works', 'Use Cases', 'Pricing'],
  );
});

test('shouldAutostartFromSearch parses autostart and skipSplash query flags', () => {
  assert.equal(shouldAutostartFromSearch(''), false);
  assert.equal(shouldAutostartFromSearch('?foo=bar'), false);
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?skipSplash=1'), true);
});

test('resolveInitialAppRoute routes /dashboard and ?view=dashboard to dashboard', () => {
  assert.equal(resolveInitialAppRoute('/', ''), 'landing');
  assert.equal(resolveInitialAppRoute('/dashboard', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/dashboard/', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=dashboard'), 'dashboard');
});

test('extractTargetIdFromHref safely resolves hash targets', () => {
  assert.equal(extractTargetIdFromHref('#features'), 'features');
  assert.equal(extractTargetIdFromHref('#'), null);
  assert.equal(extractTargetIdFromHref('/login'), null);
});

test('getAuthRouteMetadata returns distinct metadata for login and signup', () => {
  const login = getAuthRouteMetadata('login');
  const signup = getAuthRouteMetadata('signup');
  assert.equal(login.path, '/login');
  assert.equal(signup.path, '/signup');
  assert.notEqual(login.title, signup.title);
});
