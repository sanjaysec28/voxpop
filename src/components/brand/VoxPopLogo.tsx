import { useId } from 'react';

export type VoxPopLogoVariant = 'primary' | 'icon' | 'compact' | 'stacked';
export type VoxPopLogoSize = 'sm' | 'md' | 'lg' | 'xl';

export interface VoxPopMarkProps {
  size?: number;
  showRays?: boolean;
  className?: string;
  decorative?: boolean;
}

/**
 * Approved VOXPOP speech-bubble symbol with 4 white vertical rounded waveform bars
 * and 3 upper-right orange sound rays.
 */
export function VoxPopMark({
  size = 112,
  showRays = true,
  className = '',
  decorative = false,
}: VoxPopMarkProps) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const fillGradId = `vp-mark-fill-${uid}`;
  const rimGradId = `vp-mark-rim-${uid}`;
  const shadowId = `vp-mark-shadow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 156 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none overflow-visible ${className}`}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'VOXPOP speech bubble waveform mark'}
    >
      <defs>
        <linearGradient id={fillGradId} x1="30" y1="24" x2="112" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF922E" />
          <stop offset="42%" stopColor="#FF6716" />
          <stop offset="100%" stopColor="#E4470F" />
        </linearGradient>
        <linearGradient id={rimGradId} x1="34" y1="26" x2="100" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB86C" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#FF7E26" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#C93A08" stopOpacity="0.4" />
        </linearGradient>
        <filter
          id={shadowId}
          x="10"
          y="18"
          width="124"
          height="124"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#EB541B" floodOpacity="0.24" />
        </filter>
      </defs>

      <g filter={`url(#${shadowId})`}>
        <path
          d="M44 29C60 24.5 92 24.5 107 29.5C117.5 33 122 42.5 122 56V84.5C122 98 116.5 107.5 105 111C90 115.5 66 115.5 51.5 112.5L34.5 123.5C32 125 29.6 123 30.4 120L33.6 107C27.8 101 25.5 93 25.5 83.5V56C25.5 42.5 31.2 32.5 44 29Z"
          fill={`url(#${fillGradId})`}
        />
        <path
          d="M44.6 30.6C60.2 26.2 91.5 26.2 106.2 31C115.8 34.2 120.2 43 120.2 56V84.5C120.2 97 115 106 104.2 109.3C89.5 113.8 66.2 113.8 51.7 110.8L35.6 121.2L38.3 109L37 107.6C31.6 102 27.3 93.8 27.3 83.5V56C27.3 43.4 32.6 34 44.6 30.6Z"
          stroke={`url(#${rimGradId})`}
          strokeWidth="2"
        />
      </g>

      <rect x="44.5" y="60.5" width="8.8" height="22" rx="4.4" fill="#FFFFFF" />
      <rect x="59.5" y="48" width="8.8" height="43" rx="4.4" fill="#FFFFFF" />
      <rect x="74.5" y="40.5" width="8.8" height="56" rx="4.4" fill="#FFFFFF" />
      <rect x="89.5" y="54.5" width="8.8" height="27" rx="4.4" fill="#FFFFFF" />

      {showRays ? (
        <g aria-hidden="true">
          <rect x="122" y="13.5" width="6" height="16.5" rx="3" transform="rotate(26 122 13.5)" fill="#FF6D1C" />
          <rect x="137" y="24" width="6" height="21" rx="3" transform="rotate(52 137 24)" fill="#F15A24" />
          <rect x="128" y="40" width="18.5" height="6" rx="3" transform="rotate(8 128 40)" fill="#F15A24" />
        </g>
      ) : null}
    </svg>
  );
}

const SIZE_MAP: Record<
  VoxPopLogoSize,
  { icon: number; stackedIcon: number; textClass: string; stackedTextClass: string; gapClass: string }
> = {
  sm: {
    icon: 32,
    stackedIcon: 72,
    textClass: 'text-lg',
    stackedTextClass: 'text-3xl',
    gapClass: 'gap-2',
  },
  md: {
    icon: 40,
    stackedIcon: 96,
    textClass: 'text-2xl',
    stackedTextClass: 'text-4xl',
    gapClass: 'gap-2.5',
  },
  lg: {
    icon: 48,
    stackedIcon: 120,
    textClass: 'text-3xl',
    stackedTextClass: 'text-[2.75rem] sm:text-[3.5rem]',
    gapClass: 'gap-3',
  },
  xl: {
    icon: 58,
    stackedIcon: 138,
    textClass: 'text-4xl',
    stackedTextClass: 'text-[3rem] sm:text-[3.75rem]',
    gapClass: 'gap-3.5',
  },
};

export interface VoxPopLogoProps {
  variant?: VoxPopLogoVariant;
  size?: VoxPopLogoSize;
  showRays?: boolean;
  className?: string;
}

export function VoxPopLogo({
  variant = 'primary',
  size = 'md',
  showRays,
  className = '',
}: VoxPopLogoProps) {
  const metrics = SIZE_MAP[size];

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <VoxPopMark size={metrics.icon} showRays={showRays ?? true} />
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <div
        className={`inline-flex flex-col items-center text-center select-none ${className}`}
        aria-label="VOXPOP"
      >
        <VoxPopMark size={metrics.stackedIcon} showRays={showRays ?? true} decorative />
        <div
          className={`mt-2.5 font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${metrics.stackedTextClass}`}
        >
          <span className="text-[#171717]">VOX</span>
          <span className="text-[#F15A24]">POP</span>
        </div>
      </div>
    );
  }

  const isCompact = variant === 'compact';
  const iconSize = isCompact ? Math.max(28, metrics.icon - 4) : metrics.icon;
  const wordmarkSize = isCompact ? 'text-xl' : metrics.textClass;

  return (
    <div
      className={`inline-flex items-center whitespace-nowrap shrink-0 select-none ${metrics.gapClass} ${className}`}
      aria-label="VOXPOP"
    >
      <VoxPopMark size={iconSize} showRays={showRays ?? !isCompact} decorative />
      <span className={`font-extrabold tracking-[-0.03em] leading-none ${wordmarkSize}`}>
        <span className="text-[#171717]">VOX</span>
        <span className="text-[#F15A24]">POP</span>
      </span>
    </div>
  );
}
