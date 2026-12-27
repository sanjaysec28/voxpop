import { Eye } from 'lucide-react';
import creatorMascotImg from '../../assets/images/dashboard_hero_creator_1798372361578.jpg';
import type { CreatePollOption } from '../../types/poll';
import { PollPreviewCard } from './PollPreviewCard';

export interface LivePreviewPanelProps {
  question: string;
  options: CreatePollOption[];
}

export function LivePreviewPanel({
  question,
  options,
}: LivePreviewPanelProps) {
  return (
    <aside
      aria-label="Live Poll Preview"
      className="relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-[#FFE1D2] bg-gradient-to-b from-[#FFF7F0] via-[#FFF0E5] to-[#FFE2CC] p-4 sm:p-5 pb-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
    >
      {/* Flowing soft peach waves behind preview card and mascot */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 420 560"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 440C90 385 190 425 275 375C340 335 385 280 420 295V560H0V440Z"
          fill="#FFD4B8"
          fillOpacity="0.45"
        />
        <path
          d="M0 490C115 445 230 485 420 415V560H0V490Z"
          fill="#FFB685"
          fillOpacity="0.28"
        />
      </svg>

      <div>
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Eye className="h-4.5 w-4.5 text-[#F15A24]" aria-hidden="true" />
            <h2 className="text-[15px] font-bold text-[#171717]">Live Preview</h2>
          </div>

          <span className="inline-flex items-center rounded-full bg-[#FFE4D3] px-3 py-1 text-xs font-bold text-[#F15A24]">
            Preview
          </span>
        </div>

        <div className="mt-3.5">
          <PollPreviewCard question={question} options={options} />
        </div>
      </div>

      {/* Bottom mascot illustration anchored below card without overlapping */}
      <div className="relative z-10 mt-4 flex items-end justify-end">
        <div className="w-[235px] sm:w-[265px] max-w-[86%] overflow-hidden [mask-image:radial-gradient(ellipse_at_54%_56%,black_54%,transparent_95%)] [-webkit-mask-image:radial-gradient(ellipse_at_54%_56%,black_54%,transparent_95%)]">
          <img
            src={creatorMascotImg}
            alt="VOXPOP creator mascot with laptop and orange hoodie"
            className="block w-full aspect-[4/2.75] object-cover object-top mix-blend-multiply select-none pointer-events-none"
          />
        </div>
      </div>
    </aside>
  );
}
