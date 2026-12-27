import { Plus } from 'lucide-react';

export interface CreatePollHeaderProps {
  isEditing?: boolean;
}

export function CreatePollHeader({ isEditing = false }: CreatePollHeaderProps) {
  return (
    <header className="flex items-start gap-3.5 sm:gap-4">
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E7] text-[#F15A24] border border-[#FFE1D2]/80"
        aria-hidden="true"
      >
        <Plus className="h-6 w-6 stroke-[2.4]" />
      </div>

      <div className="min-w-0">
        <h1 className="text-[24px] sm:text-[28px] font-extrabold leading-tight tracking-[-0.025em] text-[#171717]">
          {isEditing ? 'Edit Poll' : 'Create New Poll'}
        </h1>
        <p className="mt-1 text-[13px] sm:text-[14px] leading-relaxed text-[#5F5A56]">
          Build multi-option questions, configure real-time voting rules, and publish instant share links.
        </p>
      </div>
    </header>
  );
}
