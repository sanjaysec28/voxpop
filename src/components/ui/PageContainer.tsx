import type { ReactNode } from 'react';

export interface PageContainerProps {
  children: ReactNode;
  maxWidth?: 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
  as?: 'div' | 'main' | 'section';
}

const MAX_WIDTH_MAP: Record<NonNullable<PageContainerProps['maxWidth']>, string> = {
  md: 'max-w-3xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  '2xl': 'max-w-7xl',
  full: 'max-w-none',
};

export function PageContainer({
  children,
  maxWidth = 'xl',
  className = '',
  as: Component = 'div',
}: PageContainerProps) {
  return (
    <Component
      className={[
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        MAX_WIDTH_MAP[maxWidth],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Component>
  );
}
