import { useRef, type ChangeEvent } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';
import type { CreatorProfileData, ProfileCompletenessSummary } from '../../types/profile';
import { getInitials } from '../../utils/profileHelpers';
import { ProfileActions } from './ProfileActions';
import { ProfileCompleteness } from './ProfileCompleteness';

export interface ProfileIdentityProps {
  profile: CreatorProfileData;
  completeness: ProfileCompletenessSummary;
  onUploadAvatar: (dataUrl: string) => void;
  onRemoveAvatar: () => void;
  onRestoreDefaultAvatar: () => void;
  onOpenPublicView: () => void;
  onOpenEditProfile: () => void;
}

export function ProfileIdentity({
  profile,
  completeness,
  onUploadAvatar,
  onRemoveAvatar,
  onRestoreDefaultAvatar,
  onOpenPublicView,
  onOpenEditProfile,
}: ProfileIdentityProps) {
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="px-5 sm:px-7 pb-6 pt-0">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
        {/* Left Identity Block */}
        <div className="min-w-0 flex-1">
          <div className="flex items-end gap-4">
            <div className="relative -mt-12 sm:-mt-14 shrink-0">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="h-[92px] w-[92px] sm:h-[108px] sm:w-[108px] rounded-full border-4 border-white bg-[#FFE8D9] object-cover shadow-[0_10px_24px_-8px_rgba(23,23,23,0.22)]"
                />
              ) : (
                <div
                  aria-label={`${profile.fullName} initials avatar`}
                  className="flex h-[92px] w-[92px] sm:h-[108px] sm:w-[108px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#FF8139] to-[#F15A24] text-2xl sm:text-3xl font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(241,90,36,0.45)]"
                >
                  {getInitials(profile.fullName)}
                </div>
              )}

              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="sr-only"
                aria-label="Upload profile photo"
              />

              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                aria-label="Change profile photo"
                className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#FF6012] text-white shadow-md transition-transform hover:scale-105 hover:brightness-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="pb-2">
              {profile.avatarUrl ? (
                <button
                  type="button"
                  onClick={onRemoveAvatar}
                  className="text-xs font-medium text-[#5F5A56] underline decoration-[#5F5A56]/60 underline-offset-2 transition-colors hover:text-[#F15A24] cursor-pointer"
                >
                  Remove photo
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onRestoreDefaultAvatar}
                  className="text-xs font-semibold text-[#F15A24] underline decoration-[#F15A24]/60 underline-offset-2 transition-colors hover:brightness-90 cursor-pointer"
                >
                  Restore default photo
                </button>
              )}
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
            <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.025em] text-[#171717] leading-tight">
              {profile.fullName}
            </h1>

            {profile.emailVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#BDECCF] bg-[#E9F9EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email Verified</span>
              </span>
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[12.5px] sm:text-[13px] font-medium text-[#5F5A56]">
            <span className="inline-flex items-center rounded-full bg-[#FFE3D0]/85 px-3 py-0.5 text-[12px] font-semibold text-[#B9380D]">
              {profile.role}
            </span>
            <span aria-hidden="true" className="text-[#B8AEA6]">
              •
            </span>
            <span className="tabular-nums">{profile.basicInfo.registrationNumber}</span>
            <span aria-hidden="true" className="text-[#B8AEA6]">
              •
            </span>
            <span>{profile.basicInfo.department}</span>
            <span aria-hidden="true" className="text-[#B8AEA6]">
              •
            </span>
            <span>{profile.basicInfo.academicYear}</span>
          </div>

          {profile.headline.trim() ? (
            <p className="mt-2 text-[13px] font-medium text-[#5F5A56]">
              {profile.headline}
            </p>
          ) : null}
        </div>

        {/* Right Actions & Profile Completeness */}
        <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-3.5 pt-1 lg:pt-3 shrink-0">
          <ProfileActions
            onOpenPublicView={onOpenPublicView}
            onOpenEditProfile={onOpenEditProfile}
          />
          <ProfileCompleteness summary={completeness} />
        </div>
      </div>
    </div>
  );
}
