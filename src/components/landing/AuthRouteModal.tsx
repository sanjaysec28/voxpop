import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { VoxPopLogo } from '../brand/VoxPopLogo';
import { getAuthRouteMetadata, type AuthIntent } from '../../utils/landingNavigation';

export interface AuthRouteModalProps {
  intent: AuthIntent;
  onClose: () => void;
  onOpenDashboard?: () => void;
}

/**
 * Clean lightweight dialog confirming future Go + Gin authentication route readiness
 * when CTA buttons (Login / Get Started Free) are clicked, with direct access to Dashboard preview.
 */
export function AuthRouteModal({ intent, onClose, onOpenDashboard }: AuthRouteModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!intent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [intent, onClose]);

  const meta = intent ? getAuthRouteMetadata(intent) : null;

  return (
    <AnimatePresence>
      {intent && meta ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-route-modal-title"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171717]/25 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-[#EDE3DC] bg-white p-6 shadow-[0_24px_48px_-12px_rgba(23,23,23,0.18)]"
          >
            <div className="flex items-center justify-between">
              <VoxPopLogo variant="compact" size="sm" showRays={false} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] text-[#171717] hover:bg-[#FFF0E7] hover:text-[#F15A24] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold text-[#F15A24]">
                Future Route: {meta.path}
              </p>
              <h2
                id="auth-route-modal-title"
                className="mt-1 text-xl font-extrabold text-[#171717] tracking-[-0.02em]"
              >
                {meta.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5F5A56]">
                {meta.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#EDE3DC] bg-white px-4 text-sm font-semibold text-[#171717] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                Stay Here
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenDashboard?.();
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 text-sm font-semibold text-white cursor-pointer shadow-[0_8px_18px_-6px_rgba(241,90,36,0.45)] transition-all hover:brightness-105"
              >
                <span>{meta.primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
