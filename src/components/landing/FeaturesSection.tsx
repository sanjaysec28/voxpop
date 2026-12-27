import { BarChart2, Link2, ShieldCheck, Zap } from 'lucide-react';
import { FeatureCard } from './FeatureCard';

const FEATURES = [
  {
    icon: Zap,
    title: 'Real-Time Results',
    description: 'See votes and insights update instantly.',
  },
  {
    icon: Link2,
    title: 'Easy Sharing',
    description: 'Get a unique link and share it anywhere.',
  },
  {
    icon: BarChart2,
    title: 'Rich Analytics',
    description: 'Track votes, percentages and audience engagement.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Reliable',
    description: 'Built with security and performance in mind.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#171717]">
            <span className="h-[1.5px] w-5 bg-[#F15A24]" aria-hidden="true" />
            <span>FEATURES</span>
            <span className="h-[1.5px] w-5 bg-[#F15A24]" aria-hidden="true" />
          </div>
          <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[2.125rem] font-extrabold tracking-[-0.025em] text-[#171717] [text-wrap:balance]">
            Everything You Need for Powerful Polling.
          </h2>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {FEATURES.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
