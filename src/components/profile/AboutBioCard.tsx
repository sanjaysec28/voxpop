import { useState, type FormEvent } from 'react';
import { FileText, Pencil } from 'lucide-react';
import { PROFILE_MAX_BIO_LENGTH, validateBioInput } from '../../utils/profileHelpers';

export interface AboutBioCardProps {
  bio: string;
  onSaveBio: (nextBio: string) => void;
}

export function AboutBioCard({ bio, onSaveBio }: AboutBioCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(bio);
  const [error, setError] = useState<string | null>(null);

  const openEditor = () => {
    setDraft(bio);
    setError(null);
    setEditing(true);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateBioInput(draft);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    onSaveBio(result.trimmed);
    setEditing(false);
    setError(null);
  };

  const handleClearBio = () => {
    onSaveBio('');
    setDraft('');
    setError(null);
    setEditing(false);
  };

  return (
    <section
      aria-labelledby="about-bio-heading"
      className="rounded-[22px] border border-[#EDE3DC] bg-white px-5 sm:px-6 py-4.5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]"
    >
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-[18px] w-[18px] text-[#F15A24]" aria-hidden="true" />
          <h2
            id="about-bio-heading"
            className="text-[15.5px] sm:text-[16px] font-bold text-[#171717]"
          >
            About / Short Bio
          </h2>
        </div>

        <button
          type="button"
          onClick={openEditor}
          aria-label="Edit bio"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#F15A24] transition-colors hover:bg-[#FFF0E7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {editing ? (
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div>
            <label htmlFor="creator-bio-textarea" className="sr-only">
              Short Bio
            </label>
            <textarea
              id="creator-bio-textarea"
              rows={3}
              maxLength={PROFILE_MAX_BIO_LENGTH}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Write a short introduction about your interests, projects, and polling topics..."
              className="w-full rounded-xl border border-[#E5D7CE] bg-[#FAF6F2] px-3.5 py-2.5 text-[13px] text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#F15A24] focus:bg-white focus:outline-none"
            />
            <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
              {error ? (
                <span className="font-medium text-[#DC2626]">{error}</span>
              ) : (
                <span className="text-[#9CA3AF]">
                  Visible on your public VOXPOP creator card.
                </span>
              )}
              <span className="font-semibold text-[#5F5A56] tabular-nums shrink-0">
                {draft.length} / {PROFILE_MAX_BIO_LENGTH}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            {bio ? (
              <button
                type="button"
                onClick={handleClearBio}
                className="text-xs font-medium text-[#5F5A56] hover:text-[#DC2626] cursor-pointer"
              >
                Clear bio
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setError(null);
                }}
                className="rounded-full border border-[#EDE3DC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5F5A56] hover:bg-[#FAF7F2] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#FF6D1F] to-[#F15A24] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:brightness-105 cursor-pointer"
              >
                Save Bio
              </button>
            </div>
          </div>
        </form>
      ) : bio.trim() ? (
        <div className="rounded-xl border border-[#EFE6DF] bg-[#FAF6F2] px-4 py-3.5 flex items-start justify-between gap-3">
          <p className="text-[13px] leading-relaxed text-[#2D2A27]">{bio}</p>
          <button
            type="button"
            onClick={openEditor}
            className="text-xs font-semibold text-[#F15A24] hover:underline shrink-0 cursor-pointer"
          >
            Edit
          </button>
        </div>
      ) : (
        <div className="rounded-xl border border-[#EFE6DF] bg-[#FAF6F2] px-4 py-3.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <p className="text-[12.5px] sm:text-[13px] text-[#5F5A56]">
            No bio added yet. Introduce yourself to peers and the VOXPOP community.
          </p>
          <button
            type="button"
            onClick={openEditor}
            className="text-[13px] font-semibold text-[#F15A24] hover:underline shrink-0 cursor-pointer"
          >
            Add Bio
          </button>
        </div>
      )}
    </section>
  );
}
