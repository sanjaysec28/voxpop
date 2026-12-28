import { useEffect } from 'react';
import {
  CheckCircle2,
  Eye,
  GraduationCap,
  Layers,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { settingsService } from '../../services/settingsService';
import type { CreatorProfileData } from '../../types/profile';
import { getInitials } from '../../utils/profileHelpers';

export interface PublicProfilePreviewModalProps {
  isOpen: boolean;
  profile: CreatorProfileData;
  onClose: () => void;
}

export function PublicProfilePreviewModal({
  isOpen,
  profile,
  onClose,
}: PublicProfilePreviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { profilePreferences } = settingsService.loadSettings();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="public-profile-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171717]/35 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-[24px] border border-[#EDE3DC] bg-white shadow-[0_28px_60px_-15px_rgba(23,23,23,0.24)]">
        <div className="flex items-center justify-between gap-3 bg-[#FAF7F2] px-5 py-3 border-b border-[#EDE3DC]">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F5A56]">
            <Eye className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
            <span>Public Creator View Preview</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close public profile preview"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#EDE3DC] bg-white text-[#5F5A56] hover:text-[#171717] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cover Strip */}
        <div className="h-28 w-full overflow-hidden bg-gradient-to-r from-[#FCE0C4] via-[#FBAA6D] to-[#FF6719]">
          {profile.coverUrl ? (
            <img
              src={profile.coverUrl}
              alt="Public creator banner"
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>

        <div className="px-6 pb-6">
          <div className="-mt-11 flex items-end justify-between gap-4">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                className="h-20 w-20 rounded-full border-4 border-white bg-[#FFE8D9] object-cover shadow-md"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#FF8139] to-[#F15A24] text-xl font-extrabold text-white shadow-md">
                {getInitials(profile.fullName)}
              </div>
            )}

            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFE3D0]/85 px-3 py-1 text-xs font-semibold text-[#B9380D]">
              {profile.role}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <h2
              id="public-profile-preview-title"
              className="text-xl font-extrabold text-[#171717]"
            >
              {profile.fullName}
            </h2>
            {profile.emailVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#BDECCF] bg-[#E9F9EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>Verified Creator</span>
              </span>
            ) : null}
          </div>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#5F5A56]">
            <GraduationCap className="h-3.5 w-3.5 text-[#F15A24]" aria-hidden="true" />
            <span>
              {profile.basicInfo.department} • {profile.basicInfo.academicYear}
            </span>
          </p>

          {profile.headline.trim() ? (
            <p className="mt-2 text-xs font-semibold text-[#171717]">
              {profile.headline}
            </p>
          ) : null}

          {!profilePreferences.publicCreatorProfile ? (
            <div className="mt-4 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-xs font-medium text-[#B45309]">
              Your Public Creator Profile is currently turned off in Workspace Settings. Community visitors cannot open this profile page until you re-enable it.
            </div>
          ) : null}

          {profilePreferences.displayBioOnPublicProfile ? (
            <div className="mt-4 rounded-xl border border-[#EFE6DF] bg-[#FAF6F2] px-4 py-3">
              <p className="text-xs font-bold text-[#171717]">About</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5F5A56]">
                {profile.bio.trim()
                  ? profile.bio
                  : 'This creator has not published a public bio yet.'}
              </p>
            </div>
          ) : null}

          {profilePreferences.showSkillsAndInterests && profile.skills.length > 0 ? (
            <div className="mt-4">
              <p className="text-xs font-bold text-[#171717] mb-2">
                Topics &amp; Expertise
              </p>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-[#FFE3D0]/85 px-3 py-1 text-[11px] font-semibold text-[#7C2D12]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {profilePreferences.showCreatorStatistics ? (
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[#EFE6DF] bg-[#FAF7F2]/80 px-3 py-2.5 text-center">
                <Layers className="mx-auto h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                <p className="mt-1 text-base font-extrabold text-[#171717] tabular-nums">
                  {profile.stats.pollsCreated}
                </p>
                <p className="text-[10px] font-medium text-[#5F5A56]">Polls Created</p>
              </div>
              <div className="rounded-xl border border-[#EFE6DF] bg-[#FAF7F2]/80 px-3 py-2.5 text-center">
                <Users className="mx-auto h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                <p className="mt-1 text-base font-extrabold text-[#171717] tabular-nums">
                  {profile.stats.totalVotesLabel}
                </p>
                <p className="text-[10px] font-medium text-[#5F5A56]">Total Votes</p>
              </div>
              <div className="rounded-xl border border-[#EFE6DF] bg-[#FAF7F2]/80 px-3 py-2.5 text-center">
                <TrendingUp className="mx-auto h-4 w-4 text-[#F15A24]" aria-hidden="true" />
                <p className="mt-1 text-base font-extrabold text-[#171717] tabular-nums">
                  {profile.stats.avgEngagementLabel}
                </p>
                <p className="text-[10px] font-medium text-[#5F5A56]">Engagement</p>
              </div>
            </div>
          ) : null}

          <p className="mt-3 text-[11px] text-[#9CA3AF]">
            Private contact details such as your email and registration number are hidden in Public View.
          </p>
        </div>
      </div>
    </div>
  );
}
