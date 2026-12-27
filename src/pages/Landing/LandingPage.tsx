import { useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from '../../components/navigation/Navbar';
import { HeroSection } from '../../components/landing/HeroSection';
import { ProductPreview } from '../../components/landing/ProductPreview';
import { FeaturesSection } from '../../components/landing/FeaturesSection';
import { HowItWorks } from '../../components/landing/HowItWorks';
import { FinalCTA } from '../../components/landing/FinalCTA';
import { Footer } from '../../components/landing/Footer';
import { AuthRouteModal } from '../../components/landing/AuthRouteModal';
import {
  extractTargetIdFromHref,
  type AuthIntent,
} from '../../utils/landingNavigation';

export interface LandingPageProps {
  onOpenDashboard?: () => void;
}

export function LandingPage({ onOpenDashboard }: LandingPageProps) {
  const [activeNavId, setActiveNavId] = useState<string>('home');
  const [authIntent, setAuthIntent] = useState<AuthIntent>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleNavigate = useCallback((href: string, id: string) => {
    setActiveNavId(id);
    const targetId = extractTargetIdFromHref(href);
    if (!targetId) return;

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [prefersReducedMotion]);

  const handleViewDemo = useCallback(() => {
    const desktopPreview = document.getElementById('use-cases');
    const isDesktopVisible =
      desktopPreview && window.getComputedStyle(desktopPreview).display !== 'none';
    if (isDesktopVisible) {
      handleNavigate('#use-cases', 'use-cases');
      return;
    }
    const homeEl = document.getElementById('home');
    homeEl?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [handleNavigate, prefersReducedMotion]);

  const handleAuthAction = useCallback((intent: Exclude<AuthIntent, null>) => {
    setAuthIntent(intent);
  }, []);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-dvh w-full bg-[#FAF0E7] text-[#171717] flex flex-col"
    >
      <Navbar
        activeId={activeNavId}
        onNavigate={handleNavigate}
        onAuthAction={handleAuthAction}
      />

      <main className="flex-1">
        <HeroSection onAuthAction={handleAuthAction} onViewDemo={handleViewDemo} />
        <ProductPreview />
        <FeaturesSection />
        <HowItWorks />
        <FinalCTA onAuthAction={handleAuthAction} />
      </main>

      <Footer onNavigate={handleNavigate} onAuthAction={handleAuthAction} />

      <AuthRouteModal
        intent={authIntent}
        onClose={() => setAuthIntent(null)}
        onOpenDashboard={onOpenDashboard}
      />
    </motion.div>
  );
}
