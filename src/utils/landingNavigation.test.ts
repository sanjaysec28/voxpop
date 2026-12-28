import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LANDING_NAV_ITEMS,
  extractTargetIdFromHref,
  getAuthRouteMetadata,
  resolveDashboardInitialNav,
  resolveInitialAppRoute,
  resolvePublicPollSlugFromLocation,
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

test('resolveInitialAppRoute routes dashboard sub-routes and public poll slugs to dashboard shell', () => {
  assert.equal(resolveInitialAppRoute('/', ''), 'landing');
  assert.equal(resolveInitialAppRoute('/dashboard', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/dashboard/', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/my-polls', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/create-poll', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/analytics', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/explore-polls', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/profile', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/settings', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/poll/which-tech-next-project', ''), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=dashboard'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=my-polls'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=create-poll'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=analytics'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=explore-polls'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=profile'), 'dashboard');
  assert.equal(resolveInitialAppRoute('/', '?view=settings'), 'dashboard');
});

test('resolveDashboardInitialNav resolves my-polls, create-poll, analytics, explore-polls, profile, and settings', () => {
  assert.equal(resolveDashboardInitialNav('/dashboard', ''), 'dashboard');
  assert.equal(resolveDashboardInitialNav('/my-polls', ''), 'my-polls');
  assert.equal(resolveDashboardInitialNav('/create-poll', ''), 'create-poll');
  assert.equal(resolveDashboardInitialNav('/analytics', ''), 'analytics');
  assert.equal(resolveDashboardInitialNav('/explore', ''), 'explore-polls');
  assert.equal(resolveDashboardInitialNav('/explore-polls', ''), 'explore-polls');
  assert.equal(resolveDashboardInitialNav('/profile', ''), 'profile');
  assert.equal(resolveDashboardInitialNav('/settings', ''), 'settings');
  assert.equal(resolveDashboardInitialNav('/poll/best-time-college-fest', ''), 'explore-polls');
  assert.equal(resolveDashboardInitialNav('/', '?view=my-polls'), 'my-polls');
  assert.equal(resolveDashboardInitialNav('/dashboard', '?tab=create-poll'), 'create-poll');
  assert.equal(resolveDashboardInitialNav('/', '?view=analytics'), 'analytics');
  assert.equal(resolveDashboardInitialNav('/', '?view=explore-polls'), 'explore-polls');
  assert.equal(resolveDashboardInitialNav('/', '?view=profile'), 'profile');
  assert.equal(resolveDashboardInitialNav('/', '?view=settings'), 'settings');
});

test('resolvePublicPollSlugFromLocation extracts slug from /poll/:slug or ?poll=', () => {
  assert.equal(
    resolvePublicPollSlugFromLocation('/poll/which-tech-next-project', ''),
    'which-tech-next-project',
  );
  assert.equal(
    resolvePublicPollSlugFromLocation('/p/best-time-college-fest', ''),
    'best-time-college-fest',
  );
  assert.equal(
    resolvePublicPollSlugFromLocation('/', '?poll=which-feature-build-next'),
    'which-feature-build-next',
  );
  assert.equal(resolvePublicPollSlugFromLocation('/explore-polls', ''), null);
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
