import type { ExploreIllustrationKind } from '../../types/explore';

export interface PollTopicIllustrationProps {
  kind: ExploreIllustrationKind;
}

export function PollTopicIllustration({ kind }: PollTopicIllustrationProps) {
  if (kind === 'laptop') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 96"
        className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(91,33,182,0.18)]"
        fill="none"
      >
        <rect x="18" y="14" width="76" height="52" rx="10" fill="#6D4AFF" />
        <rect x="23" y="19" width="66" height="42" rx="6" fill="#8B6BFF" />
        <path
          d="M45 34L37 40L45 46M67 34L75 40L67 46M59 31L53 49"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 67H104L97 80H15L8 67Z"
          fill="#B79DFF"
        />
        <rect x="44" y="70" width="24" height="4" rx="2" fill="#7D5CFF" />
      </svg>
    );
  }

  if (kind === 'calendar') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 96"
        className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(240,68,0,0.16)]"
        fill="none"
      >
        <rect x="18" y="16" width="76" height="66" rx="14" fill="#FFFFFF" stroke="#F8D2C0" strokeWidth="2" />
        <path d="M18 30C18 22.268 24.268 16 32 16H80C87.732 16 94 22.268 94 30V38H18V30Z" fill="#FF6B57" />
        <rect x="33" y="10" width="7" height="14" rx="3.5" fill="#FDE0D2" />
        <rect x="72" y="10" width="7" height="14" rx="3.5" fill="#FDE0D2" />
        <circle cx="34" cy="50" r="4.5" fill="#FF8A75" />
        <circle cx="50" cy="50" r="4.5" fill="#FF8A75" />
        <circle cx="66" cy="50" r="4.5" fill="#FF8A75" />
        <circle cx="80" cy="50" r="4.5" fill="#FFB7A8" />
        <circle cx="34" cy="66" r="4.5" fill="#FF8A75" />
        <circle cx="50" cy="66" r="4.5" fill="#FF5A0A" />
        <circle cx="66" cy="66" r="4.5" fill="#FFB7A8" />
        <circle cx="80" cy="66" r="4.5" fill="#FFB7A8" />
      </svg>
    );
  }

  if (kind === 'rocket') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 96"
        className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(241,90,36,0.2)]"
        fill="none"
      >
        <g transform="rotate(38 56 48)">
          <path d="M56 10C68 22 72 44 68 62H44C40 44 44 22 56 10Z" fill="#FFF7F4" stroke="#E5DDF5" strokeWidth="2" />
          <path d="M56 10C62 17 65 24 67 31H45C47 24 50 17 56 10Z" fill="#FF4D4F" />
          <circle cx="56" cy="43" r="8" fill="#5CA4FF" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M44 48L32 62L44 60V48Z" fill="#FF4D4F" />
          <path d="M68 48L80 62L68 60V48Z" fill="#FF4D4F" />
          <path d="M49 62H63L56 80L49 62Z" fill="#FF9800" />
          <path d="M52 62H60L56 74L52 62Z" fill="#FFE066" />
        </g>
      </svg>
    );
  }

  if (kind === 'books') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 96"
        className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(37,99,235,0.16)]"
        fill="none"
      >
        {/* Bottom orange book */}
        <path d="M18 54L74 42L96 58L40 72L18 54Z" fill="#FF8A34" />
        <path d="M18 54V68L40 84V72L18 54Z" fill="#E65100" />
        <path d="M40 72L96 58V70L40 84V72Z" fill="#FFF7EB" stroke="#F6C89F" strokeWidth="1.5" />
        {/* Top blue book */}
        <path d="M16 32L70 20L92 36L38 48L16 32Z" fill="#3B82F6" />
        <path d="M16 32V46L38 62V48L16 32Z" fill="#1D4ED8" />
        <path d="M38 48L92 36V48L38 62V48Z" fill="#F8FAFC" stroke="#BFDBFE" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === 'target') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 96"
        className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(239,68,68,0.18)]"
        fill="none"
      >
        <circle cx="52" cy="52" r="32" fill="#EF4444" />
        <circle cx="52" cy="52" r="23" fill="#FFFFFF" />
        <circle cx="52" cy="52" r="14" fill="#EF4444" />
        <circle cx="52" cy="52" r="6" fill="#FFFFFF" />
        {/* Gold/blue dart arrow */}
        <path d="M52 52L86 18" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M80 14L93 11L90 24L80 14Z" fill="#3B82F6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 112 96"
      className="h-[88px] w-[104px] drop-shadow-[0_10px_14px_rgba(79,70,229,0.18)]"
      fill="none"
    >
      <path d="M12 38L56 18L100 38L56 58L12 38Z" fill="#4F4698" />
      <path d="M30 46V64C30 70 42 75 56 75C70 75 82 70 82 64V46L56 58L30 46Z" fill="#3B3478" />
      <path d="M56 38L84 48V68" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="84" cy="70" r="4.5" fill="#F59E0B" />
    </svg>
  );
}
