import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DASHBOARD_USER } from '../../data/dashboardData';
import { profileService } from '../../services/profileService';
import type { CreatorBasicInfo, CreatorProfileData } from '../../types/profile';
import { calculateProfileCompleteness } from '../../utils/profileHelpers';
import { AboutBioCard } from '../../components/profile/AboutBioCard';
import { BasicInformationCard } from '../../components/profile/BasicInformationCard';
import { CreatorStatsCard } from '../../components/profile/CreatorStatsCard';
import { EditBasicInfoModal } from '../../components/profile/EditBasicInfoModal';
import { EditProfileModal } from '../../components/profile/EditProfileModal';
import { ProfileCover } from '../../components/profile/ProfileCover';
import { ProfileIdentity } from '../../components/profile/ProfileIdentity';
import { PublicProfilePreviewModal } from '../../components/profile/PublicProfilePreviewModal';
import { SkillsInterestsCard } from '../../components/profile/SkillsInterestsCard';

export interface ProfilePageProps {
  onBack: () => void;
  onNotifyFeedback?: (message: string) => void;
}

export function ProfilePage({ onBack, onNotifyFeedback }: ProfilePageProps) {
  const [profile, setProfile] = useState<CreatorProfileData>(() =>
    profileService.loadProfile(),
  );
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [editBasicInfoOpen, setEditBasicInfoOpen] = useState(false);
  const [publicViewOpen, setPublicViewOpen] = useState(false);

  const completeness = useMemo(
    () => calculateProfileCompleteness(profile),
    [profile],
  );

  const commitProfile = (
    updater: (prev: CreatorProfileData) => CreatorProfileData,
    feedback?: string,
  ) => {
    setProfile((prev) => {
      const next = updater(prev);
      profileService.saveProfile(next);
      return next;
    });
    if (feedback) {
      onNotifyFeedback?.(feedback);
    }
  };

  const handleUploadCover = (dataUrl: string) => {
    commitProfile(
      (prev) => ({ ...prev, coverUrl: dataUrl }),
      'Profile cover banner updated.',
    );
  };

  const handleResetCover = () => {
    commitProfile(
      (prev) => ({ ...prev, coverUrl: null }),
      'Default VOXPOP cover restored.',
    );
  };

  const handleUploadAvatar = (dataUrl: string) => {
    commitProfile(
      (prev) => ({ ...prev, avatarUrl: dataUrl }),
      'Profile photo updated.',
    );
  };

  const handleRemoveAvatar = () => {
    commitProfile(
      (prev) => ({ ...prev, avatarUrl: null }),
      'Profile photo removed.',
    );
  };

  const handleRestoreDefaultAvatar = () => {
    commitProfile(
      (prev) => ({ ...prev, avatarUrl: DASHBOARD_USER.avatarSrc }),
      'Default profile photo restored.',
    );
  };

  const handleSaveBio = (nextBio: string) => {
    commitProfile(
      (prev) => ({ ...prev, bio: nextBio }),
      nextBio ? 'Creator bio saved.' : 'Creator bio cleared.',
    );
  };

  const handleChangeSkills = (nextSkills: string[]) => {
    commitProfile(
      (prev) => ({ ...prev, skills: nextSkills }),
      'Skills & interests updated.',
    );
  };

  const handleSaveBasicInfo = (nextBasicInfo: CreatorBasicInfo) => {
    commitProfile(
      (prev) => ({ ...prev, basicInfo: nextBasicInfo }),
      'Basic information updated.',
    );
  };

  const handleSaveIdentity = (updates: {
    fullName: string;
    role: string;
    headline: string;
  }) => {
    commitProfile(
      (prev) => ({
        ...prev,
        fullName: updates.fullName,
        role: updates.role,
        headline: updates.headline,
      }),
      'Creator profile updated.',
    );
  };

  return (
    <div className="space-y-3.5">
      {/* Compact Back Button */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#EDE3DC] bg-white px-4 py-1.5 text-xs font-semibold text-[#171717] shadow-[0_4px_12px_-6px_rgba(23,23,23,0.12)] transition-colors hover:bg-[#FFF0E7] hover:text-[#F15A24] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back</span>
        </button>
      </div>

      {/* Profile Cover & Identity Card */}
      <section
        aria-label="Creator profile header"
        className="overflow-hidden rounded-[24px] border border-[#EDE3DC] bg-white shadow-[0_14px_34px_-16px_rgba(23,23,23,0.08)]"
      >
        <ProfileCover
          coverUrl={profile.coverUrl}
          onUploadCover={handleUploadCover}
          onResetCover={handleResetCover}
        />

        <ProfileIdentity
          profile={profile}
          completeness={completeness}
          onUploadAvatar={handleUploadAvatar}
          onRemoveAvatar={handleRemoveAvatar}
          onRestoreDefaultAvatar={handleRestoreDefaultAvatar}
          onOpenPublicView={() => setPublicViewOpen(true)}
          onOpenEditProfile={() => setEditProfileOpen(true)}
        />
      </section>

      {/* Main Two-Column Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] gap-4 items-stretch">
        <div>
          <BasicInformationCard
            basicInfo={profile.basicInfo}
            onEdit={() => setEditBasicInfoOpen(true)}
          />
        </div>

        <div className="flex flex-col gap-4">
          <AboutBioCard bio={profile.bio} onSaveBio={handleSaveBio} />
          <SkillsInterestsCard
            skills={profile.skills}
            onChangeSkills={handleChangeSkills}
          />
          <CreatorStatsCard stats={profile.stats} />
        </div>
      </div>

      {/* Profile Editing & Public Preview Modals */}
      <EditProfileModal
        isOpen={editProfileOpen}
        profile={profile}
        onClose={() => setEditProfileOpen(false)}
        onSave={handleSaveIdentity}
      />

      <EditBasicInfoModal
        isOpen={editBasicInfoOpen}
        basicInfo={profile.basicInfo}
        onClose={() => setEditBasicInfoOpen(false)}
        onSave={handleSaveBasicInfo}
      />

      <PublicProfilePreviewModal
        isOpen={publicViewOpen}
        profile={profile}
        onClose={() => setPublicViewOpen(false)}
      />
    </div>
  );
}
