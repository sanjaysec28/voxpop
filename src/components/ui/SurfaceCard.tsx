import type { ReactNode } from 'react';

export interface SurfaceCardProps {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  surface?: 'white' | 'cream' | 'ivory' | 'orange-tint';
  elevated?: boolean;
  className?: string;
}

const PADDING_MAP: Record<NonNullable<SurfaceCardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

const SURFACE_MAP: Record<NonNullable<SurfaceCardProps['surface']>, string> = {
  white: 'bg-white text-[#171717] border border-[#EDE3DC]',
  cream: 'bg-[#FAF7F2] text-[#171717] border border-[#EDE3DC]',
  ivory: 'bg-[#FAF0E7] text-[#171717] border border-[#EDE3DC]',
  'orange-tint': 'bg-[#FFF0E7] text-[#171717] border border-[#FFE1D2]',
};

export function SurfaceCard({
  children,
  padding = 'md',
  surface = 'white',
  elevated = false,
  className = '',
}: SurfaceCardProps) {
  const shadowClasses = elevated
    ? 'shadow-[0_12px_32px_-8px_rgba(241,90,36,0.12),0_4px_12px_-4px_rgba(23,23,23,0.04)]'
    : 'shadow-[0_2px_10px_-2px_rgba(23,23,23,0.04)]';

  return (
    <div
      className={[
        'rounded-2xl transition-colors duration-200',
        SURFACE_MAP[surface],
        shadowClasses,
        PADDING_MAP[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
