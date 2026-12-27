export type SplashPhase = 'entering' | 'loading' | 'ready';

export interface SplashConfig {
  durationMs: number;
  skipAnimation: boolean;
}

export const DEFAULT_SPLASH_DURATION_MS = 2200;
export const MIN_SPLASH_DURATION_MS = 400;
export const MAX_SPLASH_DURATION_MS = 6000;

export function clampSplashDuration(durationMs: number): number {
  if (!Number.isFinite(durationMs)) {
    return DEFAULT_SPLASH_DURATION_MS;
  }
  return Math.min(MAX_SPLASH_DURATION_MS, Math.max(MIN_SPLASH_DURATION_MS, Math.round(durationMs)));
}

export function easeOutCubic(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function computeSplashProgress(elapsedMs: number, durationMs: number): number {
  const safeDuration = clampSplashDuration(durationMs);
  if (elapsedMs <= 0) return 0;
  if (elapsedMs >= safeDuration) return 100;
  const linear = elapsedMs / safeDuration;
  return Math.round(easeOutCubic(linear) * 100);
}

export function getSplashPhase(progress: number): SplashPhase {
  if (progress <= 12) return 'entering';
  if (progress < 100) return 'loading';
  return 'ready';
}

export function resolveSplashConfig(options?: {
  durationMs?: number;
  reducedMotion?: boolean;
  autostart?: boolean;
}): SplashConfig {
  if (options?.autostart) {
    return { durationMs: 0, skipAnimation: true };
  }
  if (options?.reducedMotion) {
    return {
      durationMs: Math.min(clampSplashDuration(options.durationMs ?? 900), 900),
      skipAnimation: true,
    };
  }
  return {
    durationMs: clampSplashDuration(options?.durationMs ?? DEFAULT_SPLASH_DURATION_MS),
    skipAnimation: false,
  };
}
