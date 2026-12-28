import { INITIAL_CREATOR_PROFILE } from '../data/profileData';
import type { CreatorProfileData } from '../types/profile';

const PROFILE_STORAGE_KEY = 'voxpop_creator_profile_v1';

/**
 * Local session profile service structured to mirror future Go + Gin endpoints:
 * - GET /api/v1/users/me
 * - PATCH /api/v1/users/me
 * - POST /api/v1/users/me/avatar
 * - POST /api/v1/users/me/cover
 */
export const profileService = {
  loadProfile(): CreatorProfileData {
    if (typeof window === 'undefined') {
      return INITIAL_CREATOR_PROFILE;
    }
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (!raw) return INITIAL_CREATOR_PROFILE;
      const parsed = JSON.parse(raw) as Partial<CreatorProfileData>;
      return {
        ...INITIAL_CREATOR_PROFILE,
        ...parsed,
        basicInfo: {
          ...INITIAL_CREATOR_PROFILE.basicInfo,
          ...(parsed.basicInfo ?? {}),
          registrationNumber: INITIAL_CREATOR_PROFILE.basicInfo.registrationNumber,
        },
        stats: {
          ...INITIAL_CREATOR_PROFILE.stats,
          ...(parsed.stats ?? {}),
        },
        skills: Array.isArray(parsed.skills)
          ? parsed.skills
          : INITIAL_CREATOR_PROFILE.skills,
      };
    } catch {
      return INITIAL_CREATOR_PROFILE;
    }
  },

  saveProfile(nextProfile: CreatorProfileData): CreatorProfileData {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
      } catch {
        // Ignore storage quota issues for large image data URLs
      }
    }
    return nextProfile;
  },
};
