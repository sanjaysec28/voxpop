import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { SplashScreen } from './pages/SplashScreen/SplashScreen';
import { LandingPage } from './pages/Landing/LandingPage';
import { DashboardPage } from './pages/Dashboard/DashboardPage';
import {
  resolveInitialAppRoute,
  shouldAutostartFromSearch,
  type AppRoute,
} from './utils/landingNavigation';

const INITIAL_SPLASH_DURATION_MS = 1650;

export default function App() {
  const [appRoute, setAppRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined'
      ? resolveInitialAppRoute(window.location.pathname, window.location.search)
      : 'landing',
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
    if (window.location.pathname !== targetPath || window.location.search) {
      window.history.pushState({ route: nextRoute }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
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
