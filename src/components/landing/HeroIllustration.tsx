import { motion, useReducedMotion } from 'framer-motion';
import { GentleFloat } from '../animations/MotionPrimitives';
import { FloatingPollCard } from './FloatingPollCard';
import { ParticipationCard } from './ParticipationCard';

export interface HeroIllustrationProps {
  showDesktopOverlays?: boolean;
  className?: string;
}

/**
 * Renders the three-person VOXPOP illustration with warm peach backdrop wave,
 * decorative orange sound rays, and floating poll & live participation cards on desktop.
 */
export function HeroIllustration({
  showDesktopOverlays = true,
  className = '',
}: HeroIllustrationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`relative mx-auto w-full select-none ${className}`}
    >
      {/* Warm soft peach organic backdrop behind characters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-0 top-10 rounded-[48px] bg-gradient-to-tr from-[#FFE1D2]/70 via-[#FFF0E7]/65 to-[#FFD7C2]/55 blur-[1px]"
      />

      {/* Decorative three orange sound rays near top-left of illustration */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[14%] z-20 h-11 w-11 sm:h-14 sm:w-14 text-[#F15A24]"
        viewBox="0 0 64 64"
        fill="none"
      >
        <rect x="28" y="8" width="5.5" height="17" rx="2.75" transform="rotate(-18 28 8)" fill="#FF6A1A" />
        <rect x="12" y="20" width="5.5" height="20" rx="2.75" transform="rotate(-48 12 20)" fill="#F15A24" />
        <rect x="6" y="42" width="18" height="5.5" rx="2.75" transform="rotate(-12 6 42)" fill="#F15A24" />
      </svg>

      {/* Desktop Floating Poll Card & Participation Card */}
      {showDesktopOverlays ? (
        <>
          <GentleFloat
            amplitude={5}
            duration={5.8}
            className="hidden lg:block absolute left-[6%] -top-2 z-20 w-[268px] -rotate-[4deg]"
          >
            <FloatingPollCard />
          </GentleFloat>

          <GentleFloat
            amplitude={4.5}
            duration={5.2}
            delay={0.5}
            className="hidden lg:block absolute right-[4%] top-[13%] z-20"
          >
            <ParticipationCard />
          </GentleFloat>
        </>
      ) : null}

      {/* Cleanly framed 3-person hero illustration aligned to desk baseline */}
      <div className="relative z-10 mx-auto w-full max-w-[540px] lg:max-w-[590px] overflow-hidden pt-4 sm:pt-8 lg:pt-20">
        <div className="aspect-[4/2.85] w-full overflow-hidden">
          <img
            src="/src/assets/images/hero_three_people_1798371685435.jpg"
            alt="Three young people interacting with VOXPOP polls on a smartphone and a laptop"
            referrerPolicy="no-referrer"
            className="h-[118%] w-full object-cover object-top mix-blend-multiply"
          />
        </div>
      </div>
    </motion.div>
  );
}
