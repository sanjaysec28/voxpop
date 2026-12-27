import { GripVertical, Trash2 } from 'lucide-react';
import type { CreatePollOption } from '../../types/poll';

export interface PollOptionRowProps {
  option: CreatePollOption;
  index: number;
  canRemove: boolean;
  hasError: boolean;
  isDragging: boolean;
  isDragTarget: boolean;
  onChangeText: (id: string, text: string) => void;
  onRemove: (id: string) => void;
  onDragStart: (index: number) => void;
  onDragOver: (index: number) => void;
  onDrop: (index: number) => void;
  onDragEnd: () => void;
}

export function PollOptionRow({
  option,
  index,
  canRemove,
  hasError,
  isDragging,
  isDragTarget,
  onChangeText,
  onRemove,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: PollOptionRowProps) {
  const optionNumber = index + 1;
  const inputId = `poll-option-input-${option.id}`;

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(index));
        onDragStart(index);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        onDragOver(index);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDrop(index);
      }}
      onDragEnd={onDragEnd}
      className={`flex items-center gap-2 rounded-xl transition-all ${
        isDragging ? 'opacity-55 scale-[0.99]' : ''
      } ${isDragTarget ? 'ring-2 ring-[#FF6A1A]/50 bg-[#FFF7F2]' : ''}`}
    >
      <div
        className="flex h-11 w-9 shrink-0 cursor-grab active:cursor-grabbing items-center justify-center rounded-xl border border-[#F2E8E1] bg-[#FAF7F2]/80 text-[#78716C] hover:text-[#F15A24] hover:border-[#FFE1D2] transition-colors"
        title={`Drag to reorder Option ${optionNumber}`}
        aria-hidden="true"
      >
        <GripVertical className="h-4 w-4" />
      </div>

      <label htmlFor={inputId} className="sr-only">
        Option {optionNumber}
      </label>

      <input
        id={inputId}
        type="text"
        value={option.text}
        maxLength={120}
        onChange={(e) => onChangeText(option.id, e.target.value)}
        placeholder={`Option ${optionNumber}`}
        aria-invalid={hasError}
        className={`h-11 min-w-0 flex-1 rounded-xl border bg-[#FCF9F6] px-4 text-[14px] font-medium text-[#171717] placeholder:text-[#78716C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
          hasError
            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FEE2E2]'
            : 'border-[#E9DFD7] focus:border-[#F15A24] focus:ring-[#FFE1D2]'
        }`}
      />

      <button
        type="button"
        disabled={!canRemove}
        onClick={() => onRemove(option.id)}
        aria-label={`Delete Option ${optionNumber}`}
        title={
          canRemove
            ? `Delete Option ${optionNumber}`
            : 'At least 2 options are required'
        }
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-white transition-colors ${
          canRemove
            ? 'border-[#E9DFD7] text-[#5F5A56] hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer'
            : 'border-[#F1E9E3] text-[#BDB5AF] cursor-not-allowed'
        }`}
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
