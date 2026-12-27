import { useState } from 'react';
import type { CreatePollOption } from '../../types/poll';
import {
  canAddPollOption,
  canRemovePollOption,
  reorderPollOptions,
} from '../../utils/createPollHelpers';
import { AddPollOptionButton } from './AddPollOptionButton';
import { PollOptionRow } from './PollOptionRow';

export interface PollOptionsEditorProps {
  options: CreatePollOption[];
  onChangeOptions: (nextOptions: CreatePollOption[]) => void;
  onAddOption: () => void;
  error?: string;
  errorOptionIds?: string[];
}

export function PollOptionsEditor({
  options,
  onChangeOptions,
  onAddOption,
  error,
  errorOptionIds = [],
}: PollOptionsEditorProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const canRemove = canRemovePollOption(options.length);
  const canAdd = canAddPollOption(options.length);

  const handleChangeOptionText = (id: string, text: string) => {
    onChangeOptions(
      options.map((item) => (item.id === id ? { ...item, text } : item)),
    );
  };

  const handleRemoveOption = (id: string) => {
    if (!canRemove) return;
    onChangeOptions(options.filter((item) => item.id !== id));
  };

  const handleDrop = (targetIndex: number) => {
    if (dragIndex !== null && dragIndex !== targetIndex) {
      onChangeOptions(reorderPollOptions(options, dragIndex, targetIndex));
    }
    setDragIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[14px] font-bold text-[#171717]">
          Poll Options <span className="text-[#F15A24]" aria-hidden="true">*</span>
        </span>
      </div>

      <div className="mt-2 space-y-2.5">
        {options.map((option, index) => (
          <PollOptionRow
            key={option.id}
            option={option}
            index={index}
            canRemove={canRemove}
            hasError={errorOptionIds.includes(option.id)}
            isDragging={dragIndex === index}
            isDragTarget={dragOverIndex === index && dragIndex !== index}
            onChangeText={handleChangeOptionText}
            onRemove={handleRemoveOption}
            onDragStart={setDragIndex}
            onDragOver={setDragOverIndex}
            onDrop={handleDrop}
            onDragEnd={() => {
              setDragIndex(null);
              setDragOverIndex(null);
            }}
          />
        ))}
      </div>

      {error ? (
        <p role="alert" className="mt-2 text-xs font-semibold text-[#DC2626]">
          {error}
        </p>
      ) : null}

      <AddPollOptionButton canAdd={canAdd} onAdd={onAddOption} />
    </div>
  );
}
