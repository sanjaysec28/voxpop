import { Plus } from 'lucide-react';
import { POLL_MAX_OPTIONS } from '../../data/pollDefaults';

export interface AddPollOptionButtonProps {
  canAdd: boolean;
  onAdd: () => void;
}

export function AddPollOptionButton({
  canAdd,
  onAdd,
}: AddPollOptionButtonProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
      <button
        type="button"
        disabled={!canAdd}
        onClick={onAdd}
        className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4.5 py-2 text-[13.5px] font-semibold transition-all ${
          canAdd
            ? 'bg-[#FFE4D3] text-[#F15A24] hover:bg-[#FFD8C0] cursor-pointer'
            : 'bg-[#F5EFEA] text-[#A89F99] cursor-not-allowed'
        }`}
      >
        <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
        <span>Add Option</span>
      </button>

      <span className="text-xs font-medium text-[#6B645E]">
        You can add up to {POLL_MAX_OPTIONS} options.
      </span>
    </div>
  );
}
