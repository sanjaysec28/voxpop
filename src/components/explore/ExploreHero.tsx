import { Compass } from 'lucide-react';
import exploreHeroMascot from '../../assets/images/explore_hero_mascot_1798382674745.jpg';

export function ExploreHero() {
  return (
    <section
      aria-label="Explore Public Polls banner"
      className="relative flex flex-col md:flex-row md:items-center md:justify-between overflow-hidden rounded-[22px] border border-[#FFE3D0] bg-gradient-to-r from-[#FFF9F4] via-[#FFF1E6] to-[#FFE3D0] px-5 pt-5 pb-0 sm:px-7 md:py-0 md:min-h-[146px] shadow-[0_12px_30px_-16px_rgba(241,90,36,0.16)]"
    >
      {/* Flowing warm peach waves */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M640 160C745 88 860 124 975 74C1065 34 1140 10 1200 18V160H640Z"
          fill="#FFD1B3"
          fillOpacity="0.34"
        />
        <path
          d="M820 160C935 112 1055 128 1200 58V160H820Z"
          fill="#FFB685"
          fillOpacity="0.22"
        />
      </svg>

      <div className="relative z-10 flex items-start sm:items-center gap-3.5 sm:gap-4 max-w-2xl md:py-5">
        <div
          className="flex h-11.5 w-11.5 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E7] border border-[#FFE1D2] text-[#FF5A0A]"
          aria-hidden="true"
        >
          <Compass className="h-6 w-6" />
        </div>

        <div className="min-w-0">
          <h1 className="text-[24px] sm:text-[30px] font-extrabold leading-tight tracking-[-0.025em] text-[#171717]">
            Explore <span className="text-[#FF5A0A]">Public Polls</span>
          </h1>
          <p className="mt-1 text-[13px] sm:text-[14px] leading-snug text-[#5F5A56]">
            Discover trending community polls and live public conversations happening across VOXPOP.
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-2 md:mt-0 self-center md:self-end flex justify-center md:justify-end shrink-0">
        <div className="w-[195px] sm:w-[225px] overflow-hidden [mask-image:radial-gradient(ellipse_at_50%_66%,black_58%,transparent_96%)] [-webkit-mask-image:radial-gradient(ellipse_at_50%_66%,black_58%,transparent_96%)] md:[mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_96%,transparent_100%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_96%,transparent_100%)]">
          <div className="aspect-[4/2.48] w-full overflow-hidden">
            <img
              src={exploreHeroMascot}
              alt="VOXPOP explorer character looking through binoculars"
              className="h-[112%] w-full object-cover object-top mix-blend-multiply select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
