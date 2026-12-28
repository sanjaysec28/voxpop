import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { SplashScreen } from './pages/SplashScreen/SplashScreen';
import { LandingPage } from './pages/Landing/LandingPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import {
  resolveDashboardInitialNav,
  resolveInitialAppRoute,
  resolvePublicPollSlugFromLocation,
  shouldAutostartFromSearch,
  type AppRoute,
} from './utils/landingNavigation';
import type { DashboardNavId } from './types/dashboard';

const INITIAL_SPLASH_DURATION_MS = 1650;

export default function App() {
  const [appRoute, setAppRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? resolveInitialAppRoute(window.location.pathname, window.location.search)
      : 'landing',
  );

  const [dashboardNav, setDashboardNav] = useState<DashboardNavId>(() =>
    typeof window !== 'undefined'
      ? resolveDashboardInitialNav(window.location.pathname, window.location.search)
      : 'dashboard',
  );

  const [initialPublicPollSlug, setInitialPublicPollSlug] = useState<string | null>(() =>
    typeof window !== 'undefined'
      ? resolvePublicPollSlugFromLocation(window.location.pathname, window.location.search)
      : null,
  );

  const [splashComplete, setSplashComplete] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const route = resolveInitialAppRoute(window.location.pathname, window.location.search);
    return route === 'dashboard' || shouldAutostartFromSearch(window.location.search);
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveInitialAppRoute(
        window.location.pathname,
        window.location.search,
      );
      setAppRoute(nextRoute);
      if (nextRoute === 'dashboard') {
        setDashboardNav(
          resolveDashboardInitialNav(window.location.pathname, window.location.search),
        );
        setInitialPublicPollSlug(
          resolvePublicPollSlugFromLocation(
            window.location.pathname,
            window.location.search,
          ),
        );
      }
      setSplashComplete(true);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setSplashComplete(true);
  }, []);

  const navigateToRoute = useCallback((nextRoute: AppRoute) => {
    setAppRoute(nextRoute);
    setSplashComplete(true);
    const targetPath = nextRoute === 'dashboard' ? '/dashboard' : '/';
    if (nextRoute === 'dashboard') {
      setDashboardNav('dashboard');
      setInitialPublicPollSlug(null);
    }
    if (window.location.pathname !== targetPath || window.location.search) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleDashboardNavChange = useCallback((nav: DashboardNavId) => {
    setDashboardNav(nav);
    const routeMap: Partial<Record<DashboardNavId, string>> = {
      dashboard: '/dashboard',
      'my-polls': '/my-polls',
      'create-poll': '/create-poll',
      analytics: '/analytics',
      'explore-polls': '/explore-polls',
      profile: '/profile',
      settings: '/settings',
    };
    const nextPath = routeMap[nav];
    if (nextPath && window.location.pathname !== nextPath) {
      window.history.pushState({ route: 'dashboard', nav }, '', nextPath);
    }
  }, []);

  const activeDataView = !splashComplete ? 'splash' : appRoute;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-[#FAF0E7]" data-app-view={activeDataView}>
        <AnimatePresence mode="wait">
          {!splashComplete ? (
            <SplashScreen
              key="voxpop-splash"
              durationMs={INITIAL_SPLASH_DURATION_MS}
              loadingMessage="Loading..."
              onComplete={handleSplashComplete}
            />
          ) : appRoute === 'dashboard' ? (
            <DashboardPage
              key="voxpop-dashboard"
              initialNav={dashboardNav}
              initialPublicPollSlug={initialPublicPollSlug}
              onNavChange={handleDashboardNavChange}
              onNavigateLanding={() => navigateToRoute('landing')}
            />
          ) : (
            <LandingPage
              key="voxpop-landing"
              onOpenDashboard={() => navigateToRoute('dashboard')}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
