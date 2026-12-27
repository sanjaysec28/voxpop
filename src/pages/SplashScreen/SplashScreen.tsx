import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { VoxPopMark } from '../../components/brand/VoxPopLogo';
import { LoadingIndicator } from '../../components/ui/LoadingIndicator';
import {
  DEFAULT_SPLASH_DURATION_MS,
  computeSplashProgress,
  getSplashPhase,
  resolveSplashConfig,
  type SplashPhase,
} from '../../utils/splashLifecycle';
import { SplashDecorations } from './SplashDecorations';
import './splash-screen.css';

export interface SplashScreenProps {
  /**
   * Configurable short initialization duration in milliseconds.
   * Defaults to 2200ms.
   */
  durationMs?: number;
  /**
   * Loading label shown beneath the four animated dots.
   * Defaults to "Loading..." matching the approved reference.
   */
  loadingMessage?: string;
  /**
   * Callback fired once the initialization sequence completes.
   */
  onComplete?: () => void;
}

export function SplashScreen({
  durationMs = DEFAULT_SPLASH_DURATION_MS,
  loadingMessage = 'Loading...',
  onComplete,
}: SplashScreenProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const config = resolveSplashConfig({ durationMs, reducedMotion: prefersReducedMotion });

  const [progress, setProgress] = useState<number>(() => (config.durationMs === 0 ? 100 : 0));
  const [phase, setPhase] = useState<SplashPhase>(() =>
    config.durationMs === 0 ? 'ready' : 'entering',
  );
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    completedRef.current = false;

    if (config.durationMs <= 0) {
      setProgress(100);
      setPhase('ready');
      onCompleteRef.current?.();
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextProgress = computeSplashProgress(elapsed, config.durationMs);
      const nextPhase = getSplashPhase(nextProgress);

      setProgress(nextProgress);
      setPhase(nextPhase);

      if (nextProgress >= 100) {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current?.();
        }
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [config.durationMs]);

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="vp-splash-root vp-safe-area"
      data-splash-phase={phase}
      aria-label="VOXPOP application loading"
    >
      <SplashDecorations />

      <section
        className="relative z-10 flex w-full max-w-xl flex-col items-center justify-center text-center px-4"
        aria-live="polite"
      >
        {/* 1. Central Waveform Speech-Bubble Logo + Sound Rays */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="translate-x-2"
        >
          <VoxPopMark
            size={146}
            showRays
            className="w-[106px] h-[98px] sm:w-[130px] sm:h-[120px] lg:w-[150px] lg:h-[138px]"
          />
        </motion.div>

        {/* 2. VOXPOP Wordmark */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 sm:mt-3 text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] font-extrabold tracking-[-0.028em] leading-none whitespace-nowrap select-none"
        >
          <span className="text-[#171717]">VOX</span>
          <span className="text-[#F15A24]">POP</span>
        </motion.h1>

        {/* 3. Tagline */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 sm:mt-3 text-[0.9375rem] sm:text-[1.125rem] lg:text-[1.1875rem] font-medium tracking-[-0.005em] text-[#393939] [text-wrap:balance]"
        >
          Every Voice. Every Vote. In Real Time.
        </motion.p>

        {/* 4. Four Pulsing Dots + Loading... */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10"
        >
          <LoadingIndicator
            progress={progress}
            variant="dots"
            label="Loading VOXPOP"
            caption={loadingMessage}
          />
        </motion.div>
      </section>
    </motion.main>
  );
}
