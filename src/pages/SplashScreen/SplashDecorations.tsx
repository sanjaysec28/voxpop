import { motion, useReducedMotion } from 'framer-motion';
import { GentleFloat } from '../../components/animations/MotionPrimitives';

/**
 * Exact visual reproduction of the approved VOXPOP splash screen decorations:
 * - Top-left vibrant orange & secondary translucent peach flowing waves
 * - Bottom multi-layered overlapping peach & vibrant orange waves
 * - Faint concentric circular outlines behind the central logo
 * - 4 tilted translucent rounded-square floating icon tiles (bar-chart, people, pie-chart, checkmark)
 * - Soft peach circle and small orange 4-point sparkles
 */
export function SplashDecorations() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* ================= TOP-LEFT FLOWING ORANGE & PEACH WAVES ================= */}
      <svg
        className="vp-splash-ambient-drift absolute top-0 left-0 w-[230px] h-[230px] sm:w-[340px] sm:h-[340px] lg:w-[540px] lg:h-[520px]"
        viewBox="0 0 540 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vp-tl-orange-main" x1="0" y1="0" x2="260" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EB490F" />
            <stop offset="55%" stopColor="#FF6B1A" />
            <stop offset="100%" stopColor="#FF9642" />
          </linearGradient>
          <linearGradient id="vp-tl-peach-wave" x1="20" y1="10" x2="360" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF8E47" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#FFC8A2" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFE8D6" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Wide secondary translucent peach wave */}
        <path
          d="M0 0H425C368 72 292 106 196 146C106 184 52 276 0 430V0Z"
          fill="url(#vp-tl-peach-wave)"
        />
        {/* Primary vibrant orange top-left wave */}
        <path
          d="M0 0H310C258 58 190 90 120 122C62 149 28 198 0 250V0Z"
          fill="url(#vp-tl-orange-main)"
        />
        {/* Delicate faint curved outline echoing the reference wave */}
        <path
          d="M462 0C425 78 360 124 265 142C170 160 112 198 56 265"
          stroke="#F15A24"
          strokeOpacity="0.12"
          strokeWidth="1.25"
        />
      </svg>

      {/* Subtle faint arc in upper-right corner matching reference */}
      <svg
        className="hidden md:block absolute top-0 right-0 w-[340px] h-[340px]"
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M92 0C88 126 148 214 340 232"
          stroke="#F15A24"
          strokeOpacity="0.08"
          strokeWidth="1.25"
        />
      </svg>

      {/* ================= BOTTOM OVERLAPPING PEACH & ORANGE WAVES ================= */}
      <svg
        className="vp-splash-ambient-drift-reverse absolute bottom-0 left-0 w-full h-[145px] sm:h-[210px] lg:h-[340px]"
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="vp-bot-left-blob" x1="0" y1="140" x2="360" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F8D2BA" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FCE9DC" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="vp-bot-sweep-peach" x1="80" y1="220" x2="1050" y2="340" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFD2B3" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#FFA76D" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#F15A24" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id="vp-bot-right-soft" x1="1020" y1="40" x2="1440" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFBA8C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FF8840" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="vp-bot-right-mid" x1="820" y1="240" x2="1440" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9148" />
            <stop offset="55%" stopColor="#F8681E" />
            <stop offset="100%" stopColor="#F15A24" />
          </linearGradient>
          <linearGradient id="vp-bot-right-deep" x1="1040" y1="340" x2="1440" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6E1F" />
            <stop offset="100%" stopColor="#DF430A" />
          </linearGradient>
        </defs>

        {/* Bottom-left soft translucent peach wave */}
        <path
          d="M0 135C110 112 225 148 276 232C308 286 300 320 294 340H0V135Z"
          fill="url(#vp-bot-left-blob)"
        />
        <path
          d="M0 245C115 245 208 278 278 340"
          stroke="#F15A24"
          strokeOpacity="0.1"
          strokeWidth="1.25"
        />

        {/* Soft peach translucent cloud wave rising in bottom-right */}
        <path
          d="M990 340C1018 228 1110 165 1230 156C1322 148 1396 104 1440 42V340H990Z"
          fill="url(#vp-bot-right-soft)"
        />

        {/* Long sweeping warm peach-orange wave across bottom */}
        <path
          d="M0 292C190 250 385 244 615 288C815 326 1030 310 1440 205V340H0V292Z"
          fill="url(#vp-bot-sweep-peach)"
        />

        {/* Stronger vibrant orange sweeping wave bottom-right */}
        <path
          d="M780 340C970 300 1150 236 1285 130C1346 82 1398 46 1440 24V340H780Z"
          fill="url(#vp-bot-right-mid)"
        />

        {/* Deepest orange corner accent bottom-right */}
        <path
          d="M1060 340C1180 288 1315 224 1440 128V340H1060Z"
          fill="url(#vp-bot-right-deep)"
        />
      </svg>

      {/* ================= SUBTLE CONCENTRIC CIRCULAR OUTLINES ================= */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          className="vp-splash-ring-pulse w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] lg:w-[600px] lg:h-[600px] -translate-y-4"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="300" cy="300" r="145" stroke="#E8CFC0" strokeOpacity="0.45" strokeWidth="1.25" />
          <circle cx="300" cy="300" r="188" stroke="#E8CFC0" strokeOpacity="0.34" strokeWidth="1.15" />
          <circle cx="300" cy="300" r="245" stroke="#E8CFC0" strokeOpacity="0.22" strokeWidth="1" />
        </svg>
      </div>

      {/* ================= FLOATING TRANSLUCENT DECORATIVE ICON TILES ================= */}
      <div className="absolute inset-0 mx-auto max-w-[1440px]">
        {/* LEFT MIDDLE: Translucent rounded square with bar-chart icon */}
        <GentleFloat
          amplitude={5}
          duration={6.2}
          className="absolute top-[18%] left-[7%] sm:top-[28%] sm:left-[9%] lg:top-[30%] lg:left-[11.5%]"
        >
          <div className="vp-splash-tile flex h-11 w-11 sm:h-14 sm:w-14 lg:h-[68px] lg:w-[68px] -rotate-[10deg] items-center justify-center rounded-2xl lg:rounded-[20px]">
            <svg
              className="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-[#FF7E3D]/80"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              <rect x="6" y="18" width="5" height="8" rx="2" />
              <rect x="13.5" y="12.5" width="5" height="13.5" rx="2" />
              <rect x="21" y="6.5" width="5" height="19.5" rx="2" />
            </svg>
          </div>
        </GentleFloat>

        {/* LOWER LEFT: Translucent rounded square with checkmark icon */}
        <GentleFloat
          amplitude={4.5}
          duration={5.8}
          delay={0.6}
          className="absolute bottom-[19%] left-[9%] sm:bottom-[23%] sm:left-[12%] lg:bottom-[23.5%] lg:left-[15.5%]"
        >
          <div className="vp-splash-tile flex h-11 w-11 sm:h-14 sm:w-14 lg:h-[64px] lg:w-[64px] -rotate-[14deg] items-center justify-center rounded-2xl lg:rounded-[20px]">
            <svg
              className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-[#FF7E3D]/80"
              viewBox="0 0 28 28"
              fill="none"
            >
              <path
                d="M7.5 14.5L12 19L20.5 9.5"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </GentleFloat>

        {/* UPPER RIGHT: Translucent rounded square with people/group icon */}
        <GentleFloat
          amplitude={5}
          duration={6.6}
          delay={0.3}
          className="absolute top-[16%] right-[7%] sm:top-[19%] sm:right-[8.5%] lg:top-[19.5%] lg:right-[8%]"
        >
          <div className="vp-splash-tile flex h-11 w-11 sm:h-14 sm:w-14 lg:h-[68px] lg:w-[68px] rotate-[10deg] items-center justify-center rounded-2xl lg:rounded-[20px]">
            <svg
              className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-[#FF8445]/75"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              {/* Primary user */}
              <circle cx="13" cy="11.5" r="4" />
              <path d="M5.5 23.5C5.5 19.6 8.8 17 13 17C17.2 17 20.5 19.6 20.5 23.5C20.5 24.3 19.9 25 19 25H7C6.1 25 5.5 24.3 5.5 23.5Z" />
              {/* Secondary user behind right */}
              <circle cx="22" cy="13" r="3" fillOpacity="0.72" />
              <path
                d="M21.2 17.8C24.2 18.1 26.5 20.2 26.5 23.2C26.5 23.9 26 24.5 25.2 24.5H21.6C22 23.5 22.1 21.8 21.2 17.8Z"
                fillOpacity="0.72"
              />
            </svg>
          </div>
        </GentleFloat>

        {/* RIGHT MIDDLE: Translucent rounded square with pie-chart icon */}
        <GentleFloat
          amplitude={5}
          duration={6.0}
          delay={0.9}
          className="absolute bottom-[20%] right-[8%] sm:bottom-[30%] sm:right-[10%] lg:bottom-[33%] lg:right-[11.5%]"
        >
          <div className="vp-splash-tile flex h-11 w-11 sm:h-14 sm:w-14 lg:h-[68px] lg:w-[68px] rotate-[11deg] items-center justify-center rounded-2xl lg:rounded-[20px]">
            <svg
              className="h-5 w-5 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-[#FF8445]/78"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              {/* Main 3/4 circle */}
              <path d="M14.5 6.5C9 6.5 4.5 11 4.5 16.5C4.5 22 9 26.5 14.5 26.5C20 26.5 24.5 22 24.5 16.5H14.5V6.5Z" />
              {/* Separated upper-right wedge */}
              <path d="M17.2 4.5V14H26.7C26.4 8.9 22.3 4.8 17.2 4.5Z" fillOpacity="0.82" />
            </svg>
          </div>
        </GentleFloat>

        {/* Soft translucent peach circle near upper-right */}
        <div
          className="hidden sm:block absolute top-[17.5%] right-[19%] lg:top-[18.5%] lg:right-[17.5%] h-11 w-11 lg:h-14 lg:w-14 rounded-full bg-[#FFD4B8]/55"
        />

        {/* Small orange 4-point decorative stars */}
        <svg
          className="absolute top-[46%] left-[7.5%] sm:top-[48%] sm:left-[8%] h-4 w-4 lg:h-[18px] lg:w-[18px] text-[#FF7B33]/85"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>

        <svg
          className="absolute top-[41%] right-[14%] sm:top-[43%] sm:right-[21.5%] h-3.5 w-3.5 lg:h-4 lg:w-4 text-[#FF7B33]/80"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
        </svg>
      </div>
    </motion.div>
  );
}
