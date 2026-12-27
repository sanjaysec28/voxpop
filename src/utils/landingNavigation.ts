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
  if (normalizedPath === '/dashboard' || normalizedPath.startsWith('/dashboard/')) {
    return 'dashboard';
  }
  if (search) {
    const params = new URLSearchParams(search);
    if (params.get('view') === 'dashboard') {
      return 'dashboard';
    }
  }
  return 'landing';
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
