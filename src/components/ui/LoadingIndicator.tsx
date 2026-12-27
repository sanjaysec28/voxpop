import { motion, useReducedMotion } from 'framer-motion';

export interface LoadingIndicatorProps {
  progress?: number;
  variant?: 'bar' | 'dots' | 'combined';
  label?: string;
  caption?: string;
  className?: string;
}

/**
 * VOXPOP loading indicator.
 * Renders 4 circular dots (first dot #F15A24, remaining 3 dots #FFD3B9)
 * with smooth sequential pulse animation and muted text label below.
 */
export function LoadingIndicator({
  progress = 0,
  variant = 'dots',
  label = 'Loading VOXPOP',
  caption,
  className = '',
}: LoadingIndicatorProps) {
  const prefersReducedMotion = useReducedMotion();
  const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)));

  const dots = [
    { color: '#F15A24', delay: 0 },
    { color: '#FFD3B9', delay: 0.18 },
    { color: '#FFD3B9', delay: 0.36 },
    { color: '#FFD3B9', delay: 0.54 },
  ];

  return (
    <div
      className={`flex flex-col items-center gap-3 ${className}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clampedProgress}
    >
      {variant === 'bar' || variant === 'combined' ? (
        <div className="h-1.5 w-44 sm:w-52 overflow-hidden rounded-full bg-[#FFE1D2]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#F15A24] to-[#FF6A1A] transition-[width] duration-150 ease-out"
            style={{ width: `${clampedProgress}%` }}
          />
        </div>
      ) : null}

      {variant === 'dots' || variant === 'combined' ? (
        <div className="flex items-center gap-2.5" aria-hidden="true">
          {dots.map((dot, idx) =>
            prefersReducedMotion ? (
              <span
                key={idx}
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: dot.color }}
              />
            ) : (
              <motion.span
                key={idx}
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: dot.color }}
                animate={{
                  scale: [1, 1.24, 1],
                  opacity: idx === 0 ? [0.88, 1, 0.88] : [0.65, 1, 0.65],
                }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: dot.delay,
                  ease: 'easeInOut',
                }}
              />
            ),
          )}
        </div>
      ) : null}

      {caption ? (
        <p className="text-[13px] sm:text-sm font-medium text-[#8E8780] tracking-[0.01em]">
          {caption}
        </p>
      ) : null}
    </div>
  );
}
