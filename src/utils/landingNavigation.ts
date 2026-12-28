export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const LANDING_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'use-cases', label: 'Use Cases', href: '#use-cases' },
  { id: 'pricing', label: 'Pricing', href: '#get-started' },
];

export type AuthIntent = 'login' | 'signup' | null;
export type AppRoute = 'landing' | 'dashboard';

export function shouldAutostartFromSearch(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' || params.get('skipSplash') === '1';
}

export function resolveInitialAppRoute(pathname: string, search: string): AppRoute {
  const normalizedPath = pathname.trim().toLowerCase();
  if (
    normalizedPath === '/dashboard' ||
    normalizedPath.startsWith('/dashboard/') ||
    normalizedPath === '/my-polls' ||
    normalizedPath.startsWith('/my-polls/') ||
    normalizedPath === '/create-poll' ||
    normalizedPath.startsWith('/create-poll/') ||
    normalizedPath === '/analytics' ||
    normalizedPath.startsWith('/analytics/') ||
    normalizedPath === '/explore' ||
    normalizedPath.startsWith('/explore/') ||
    normalizedPath === '/explore-polls' ||
    normalizedPath.startsWith('/explore-polls/') ||
    normalizedPath === '/profile' ||
    normalizedPath.startsWith('/profile/') ||
    normalizedPath === '/settings' ||
    normalizedPath.startsWith('/settings/') ||
    normalizedPath.startsWith('/poll/') ||
    normalizedPath.startsWith('/p/')
  ) {
    return 'dashboard';
  }
  if (search) {
    const params = new URLSearchParams(search);
    const view = params.get('view');
    if (
      view === 'dashboard' ||
      view === 'my-polls' ||
      view === 'create-poll' ||
      view === 'analytics' ||
      view === 'explore-polls' ||
      view === 'profile' ||
      view === 'settings'
    ) {
      return 'dashboard';
    }
  }
  return 'landing';
}

export function resolveDashboardInitialNav(
  pathname: string,
  search: string,
):
  | 'dashboard'
  | 'my-polls'
  | 'create-poll'
  | 'analytics'
  | 'explore-polls'
  | 'profile'
  | 'settings' {
  const normalizedPath = pathname.trim().toLowerCase();
  if (normalizedPath === '/my-polls' || normalizedPath.startsWith('/my-polls/')) {
    return 'my-polls';
  }
  if (
    normalizedPath === '/create-poll' ||
    normalizedPath.startsWith('/create-poll/')
  ) {
    return 'create-poll';
  }
  if (
    normalizedPath === '/analytics' ||
    normalizedPath.startsWith('/analytics/')
  ) {
    return 'analytics';
  }
  if (
    normalizedPath === '/explore' ||
    normalizedPath.startsWith('/explore/') ||
    normalizedPath === '/explore-polls' ||
    normalizedPath.startsWith('/explore-polls/') ||
    normalizedPath.startsWith('/poll/') ||
    normalizedPath.startsWith('/p/')
  ) {
    return 'explore-polls';
  }
  if (normalizedPath === '/profile' || normalizedPath.startsWith('/profile/')) {
    return 'profile';
  }
  if (normalizedPath === '/settings' || normalizedPath.startsWith('/settings/')) {
    return 'settings';
  }
  if (search) {
    const params = new URLSearchParams(search);
    const view = params.get('view');
    const tab = params.get('tab');
    const candidate = view ?? tab;
    if (
      candidate === 'my-polls' ||
      candidate === 'create-poll' ||
      candidate === 'analytics' ||
      candidate === 'explore-polls' ||
      candidate === 'profile' ||
      candidate === 'settings'
    ) {
      return candidate;
    }
    if (candidate === 'explore') {
      return 'explore-polls';
    }
  }
  return 'dashboard';
}

export function resolvePublicPollSlugFromLocation(
  pathname: string,
  search: string,
): string | null {
  const normalizedPath = pathname.trim();
  const pollMatch = /^\/(?:poll|p)\/([^/]+)\/?$/i.exec(normalizedPath);
  if (pollMatch?.[1]) {
    return decodeURIComponent(pollMatch[1]);
  }
  if (search) {
    const params = new URLSearchParams(search);
    const pollParam = params.get('poll');
    if (pollParam) return pollParam;
  }
  return null;
}

export function extractTargetIdFromHref(href: string): string | null {
  if (!href.startsWith('#') || href.length <= 1) return null;
  return href.slice(1);
}

export function getAuthRouteMetadata(intent: Exclude<AuthIntent, null>): {
  title: string;
  path: string;
  description: string;
  primaryLabel: string;
} {
  if (intent === 'login') {
    return {
      title: 'Welcome back to VOXPOP',
      path: '/login',
      description:
        'Authentication connects to the Go + Gin backend in the next stage. Open the creator dashboard preview right now to inspect live polls and metrics.',
      primaryLabel: 'Open Dashboard Preview',
    };
  }
  return {
    title: 'Create your VOXPOP account',
    path: '/signup',
    description:
      'Account registration connects to the Go + Gin, MongoDB, and Redis backend in the next stage. Preview the authenticated VOXPOP creator dashboard now.',
    primaryLabel: 'Open Dashboard Preview',
  };
}
