import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { CreatorProfileData } from '../../types/profile';

export interface EditProfileModalProps {
  isOpen: boolean;
  profile: CreatorProfileData;
  onClose: () => void;
  onSave: (updates: { fullName: string; role: string; headline: string }) => void;
}

export function EditProfileModal({
  isOpen,
  profile,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [fullName, setFullName] = useState(profile.fullName);
  const [role, setRole] = useState(profile.role);
  const [headline, setHeadline] = useState(profile.headline);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setFullName(profile.fullName);
    setRole(profile.role);
    setHeadline(profile.headline);
    setError(null);
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedRole = role.trim() || 'Poll Creator';
    if (!trimmedName) {
      setError('Display name cannot be empty.');
      return;
    }
    onSave({
      fullName: trimmedName,
      role: trimmedRole,
      headline: headline.trim(),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171717]/35 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md rounded-[24px] border border-[#EDE3DC] bg-white p-6 shadow-[0_28px_60px_-15px_rgba(23,23,23,0.22)]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F2EAE4]">
          <div>
            <h2
              id="edit-profile-modal-title"
              className="text-lg font-extrabold text-[#171717]"
            >
              Edit Profile Identity
            </h2>
            <p className="mt-0.5 text-xs text-[#5F5A56]">
              Customize how your name, creator badge, and tagline appear on VOXPOP.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit profile dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE3DC] bg-[#FAF7F2] text-[#5F5A56] hover:text-[#171717] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="edit-profile-fullname"
              className="block text-xs font-semibold text-[#171717]"
            >
              Full Name
            </label>
            <input
              id="edit-profile-fullname"
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (error) setError(null);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
            />
            {error ? (
              <p className="mt-1 text-xs font-medium text-[#DC2626]">{error}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="edit-profile-role"
              className="block text-xs font-semibold text-[#171717]"
            >
              Creator Role Badge
            </label>
            <input
              id="edit-profile-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Poll Creator"
              className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="edit-profile-headline"
              className="block text-xs font-semibold text-[#171717]"
            >
              Creator Tagline <span className="font-normal text-[#9CA3AF]">(optional)</span>
            </label>
            <input
              id="edit-profile-headline"
              type="text"
              maxLength={90}
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Exploring real-time campus pulse & AI product design"
              className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#9CA3AF] focus:border-[#F15A24] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#F2EAE4]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#EDE3DC] bg-white px-4 py-2 text-xs font-semibold text-[#5F5A56] hover:bg-[#FAF7F2] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#FF6D1F] to-[#F15A24] px-5 py-2 text-xs font-semibold text-white shadow-[0_8px_18px_-6px_rgba(241,90,36,0.5)] hover:brightness-105 cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
