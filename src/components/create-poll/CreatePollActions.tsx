import { FileText, Send } from 'lucide-react';

export interface CreatePollActionsProps {
  onCreatePoll: () => void;
  onSaveDraft: () => void;
  isEditing?: boolean;
}

export function CreatePollActions({
  onCreatePoll,
  onSaveDraft,
  isEditing = false,
}: CreatePollActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <button
        type="button"
        onClick={onCreatePoll}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6A1A] to-[#F15A24] px-6 text-sm font-semibold text-white whitespace-nowrap cursor-pointer shadow-[0_10px_22px_-6px_rgba(241,90,36,0.48)] transition-all hover:brightness-105 hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{isEditing ? 'Update Poll' : 'Create Poll'}</span>
      </button>

      <button
        type="button"
        onClick={onSaveDraft}
        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E7DDD5] bg-white px-5.5 text-sm font-semibold text-[#171717] whitespace-nowrap cursor-pointer shadow-[0_4px_12px_-4px_rgba(23,23,23,0.06)] transition-colors hover:bg-[#FAF7F2] hover:border-[#D9C9BD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <FileText className="h-4 w-4 text-[#171717]" aria-hidden="true" />
        <span>Save as Draft</span>
      </button>
    </div>
  );
}
