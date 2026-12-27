export interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  kicker,
  align = 'left',
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {kicker ? (
        <p className="mb-2 text-xs font-semibold tracking-wide text-[#F15A24]">
          {kicker}
        </p>
      ) : null}
      <HeadingTag className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-[#171717] [text-wrap:balance]">
        {title}
      </HeadingTag>
      {subtitle ? (
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#5F5A56]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
