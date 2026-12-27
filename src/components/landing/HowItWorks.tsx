import { BarChart3, PencilLine, Share2, Users } from 'lucide-react';
import { StepCard } from './StepCard';

const STEPS = [
  {
    icon: PencilLine,
    title: 'Create a Poll',
    description: 'Ask a question and add options.',
  },
  {
    icon: Share2,
    title: 'Share the Link',
    description: 'Get a public link and share it with anyone.',
  },
  {
    icon: Users,
    title: 'Collect Votes',
    description: 'Let your audience vote in real time.',
  },
  {
    icon: BarChart3,
    title: 'Watch Results',
    description: 'See live updates and insights instantly.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#171717]">
            <span className="h-[1.5px] w-5 bg-[#F15A24]" aria-hidden="true" />
            <span>HOW IT WORKS</span>
            <span className="h-[1.5px] w-5 bg-[#F15A24]" aria-hidden="true" />
          </div>
        </div>

        <div className="mt-4 sm:mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="text-center lg:text-left lg:col-span-4">
            <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.875rem] font-extrabold tracking-[-0.025em] leading-snug text-[#171717] [text-wrap:balance]">
              From an idea to live results in 4 simple steps.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-4">
            {STEPS.map((step, idx) => (
              <StepCard
                key={step.title}
                icon={step.icon}
                title={step.title}
                description={step.description}
                showConnector={idx < STEPS.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
