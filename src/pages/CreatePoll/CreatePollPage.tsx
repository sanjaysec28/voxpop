import { useEffect, useRef, useState } from 'react';
import { createInitialPollFormState } from '../../data/pollDefaults';
import { buildCreatePollSubmission } from '../../services/pollService';
import { settingsService } from '../../services/settingsService';
import type {
  CreatePollFormState,
  CreatePollPayload,
  CreatePollValidationErrors,
  PollItem,
} from '../../types/poll';
import {
  canAddPollOption,
  hasValidationErrors,
  validatePollDraft,
  validatePollPublish,
} from '../../utils/createPollHelpers';
import { CreatePollActions } from '../../components/create-poll/CreatePollActions';
import { CreatePollHeader } from '../../components/create-poll/CreatePollHeader';
import { LivePreviewPanel } from '../../components/create-poll/LivePreviewPanel';
import { PollOptionsEditor } from '../../components/create-poll/PollOptionsEditor';
import { PollQuestionInput } from '../../components/create-poll/PollQuestionInput';
import { PollSettings } from '../../components/create-poll/PollSettings';
import { PollSuccessDialog } from '../../components/create-poll/PollSuccessDialog';

export interface CreatePollPageProps {
  editingPoll?: PollItem | null;
  onPollCreated: (pollItem: PollItem, payload: CreatePollPayload) => void;
  onViewMyPolls: () => void;
  onNotifyFeedback?: (message: string) => void;
}

export function CreatePollPage({
  editingPoll = null,
  onPollCreated,
  onViewMyPolls,
  onNotifyFeedback,
}: CreatePollPageProps) {
  const initialSavedDefaults = settingsService.loadSettings().pollDefaults;
  const nextOptionSeqRef = useRef(
    Math.max(3, Math.min(4, initialSavedDefaults.defaultMaxOptions) + 1),
  );

  const [formState, setFormState] = useState<CreatePollFormState>(() =>
    createInitialPollFormState(initialSavedDefaults),
  );
  const [errors, setErrors] = useState<CreatePollValidationErrors>({});
  const [submittedPayload, setSubmittedPayload] =
    useState<CreatePollPayload | null>(null);

  useEffect(() => {
    if (!editingPoll) return;
    nextOptionSeqRef.current = 3;
    setFormState({
      ...createInitialPollFormState(),
      question: editingPoll.title,
    });
    setErrors({});
  }, [editingPoll]);

  const handleQuestionChange = (nextQuestion: string) => {
    setFormState((prev) => ({ ...prev, question: nextQuestion }));
    if (errors.question) {
      setErrors((prev) => ({ ...prev, question: undefined }));
    }
  };

  const handleAddOption = () => {
    setFormState((prev) => {
      if (!canAddPollOption(prev.options.length)) return prev;
      const nextId = `opt-${nextOptionSeqRef.current}`;
      nextOptionSeqRef.current += 1;
      return {
        ...prev,
        options: [...prev.options, { id: nextId, text: '' }],
      };
    });
    if (errors.options) {
      setErrors((prev) => ({
        ...prev,
        options: undefined,
        optionIdsWithError: undefined,
      }));
    }
  };

  const handleSubmit = (status: 'Live' | 'Draft') => {
    const validationErrors =
      status === 'Live'
        ? validatePollPublish(formState)
        : validatePollDraft(formState);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://voxpop.live';
    const { payload, pollItem } = buildCreatePollSubmission(
      formState,
      status,
      origin,
    );

    onPollCreated(pollItem, payload);
    setSubmittedPayload(payload);
    onNotifyFeedback?.(
      status === 'Draft'
        ? `Saved "${payload.question}" as a draft`
        : `Published live poll "${payload.question}"`,
    );
  };

  const handleResetAndCloseDialog = () => {
    setSubmittedPayload(null);
    if (submittedPayload?.status === 'Live') {
      const latestDefaults = settingsService.loadSettings().pollDefaults;
      nextOptionSeqRef.current =
        Math.max(3, Math.min(4, latestDefaults.defaultMaxOptions) + 1);
      setFormState(createInitialPollFormState(latestDefaults));
    }
    setErrors({});
  };

  return (
    <section
      aria-label="Create New Poll workspace"
      className="rounded-[24px] border border-[#EDE3DC] bg-white px-5 py-5 sm:px-8 sm:py-6.5 shadow-[0_14px_34px_-16px_rgba(23,23,23,0.08)]"
    >
      <CreatePollHeader isEditing={Boolean(editingPoll)} />

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-7 items-stretch">
        <form
          className="lg:col-span-7 flex flex-col justify-between gap-4.5"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit('Live');
          }}
          noValidate
        >
          <div className="space-y-4.5">
            <PollQuestionInput
              value={formState.question}
              onChange={handleQuestionChange}
              error={errors.question}
            />

            <PollOptionsEditor
              options={formState.options}
              onChangeOptions={(options) => {
                setFormState((prev) => ({ ...prev, options }));
                if (errors.options || errors.optionIdsWithError) {
                  setErrors((prev) => ({
                    ...prev,
                    options: undefined,
                    optionIdsWithError: undefined,
                  }));
                }
              }}
              onAddOption={handleAddOption}
              error={errors.options}
              errorOptionIds={errors.optionIdsWithError}
            />

            <PollSettings
              settings={formState.settings}
              onChange={(settings) =>
                setFormState((prev) => ({ ...prev, settings }))
              }
            />
          </div>

          <CreatePollActions
            isEditing={Boolean(editingPoll)}
            onCreatePoll={() => handleSubmit('Live')}
            onSaveDraft={() => handleSubmit('Draft')}
          />
        </form>

        <div className="lg:col-span-5 flex flex-col">
          <LivePreviewPanel
            question={formState.question}
            options={formState.options}
          />
        </div>
      </div>

      <PollSuccessDialog
        submission={submittedPayload}
        onClose={() => setSubmittedPayload(null)}
        onCreateAnother={handleResetAndCloseDialog}
        onViewMyPolls={() => {
          setSubmittedPayload(null);
          onViewMyPolls();
        }}
      />
    </section>
  );
}
