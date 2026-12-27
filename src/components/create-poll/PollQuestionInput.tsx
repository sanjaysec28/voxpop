import { POLL_QUESTION_MAX_LENGTH } from '../../data/pollDefaults';

export interface PollQuestionInputProps {
  value: string;
  onChange: (nextValue: string) => void;
  error?: string;
}

export function PollQuestionInput({
  value,
  onChange,
  error,
}: PollQuestionInputProps) {
  const inputId = 'create-poll-question-input';
  const errorId = 'create-poll-question-error';

  return (
    <div>
      <label
        htmlFor={inputId}
        className="block text-[14px] font-bold text-[#171717]"
      >
        Poll Question <span className="text-[#F15A24]" aria-hidden="true">*</span>
      </label>

      <div className="relative mt-2">
        <input
          id={inputId}
          type="text"
          value={value}
          maxLength={POLL_QUESTION_MAX_LENGTH}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ask your question here..."
          aria-required="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`h-11.5 w-full rounded-xl border bg-[#FCF9F6] pl-4 pr-18 text-[14px] font-medium text-[#171717] placeholder:text-[#78716C] transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
            error
              ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FEE2E2]'
              : 'border-[#E9DFD7] focus:border-[#F15A24] focus:ring-[#FFE1D2]'
          }`}
        />

        <span
          className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium tabular-nums ${
            value.length >= POLL_QUESTION_MAX_LENGTH
              ? 'text-[#F15A24]'
              : 'text-[#78716C]'
          }`}
          aria-live="polite"
        >
          {value.length} / {POLL_QUESTION_MAX_LENGTH}
        </span>
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-semibold text-[#DC2626]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
