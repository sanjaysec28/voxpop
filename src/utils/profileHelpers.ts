import type {
  CreatorBasicInfo,
  CreatorProfileData,
  ProfileCompletenessItem,
  ProfileCompletenessSummary,
} from '../types/profile';

export const PROFILE_MAX_BIO_LENGTH = 280;
export const PROFILE_MAX_SKILLS = 12;

export function getInitials(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'VP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export function calculateProfileCompleteness(
  profile: CreatorProfileData,
): ProfileCompletenessSummary {
  const items: ProfileCompletenessItem[] = [
    {
      id: 'avatar',
      label: 'Profile photo',
      completed: Boolean(profile.avatarUrl && profile.avatarUrl.trim().length > 0),
    },
    {
      id: 'email-verified',
      label: 'Verified email',
      completed: profile.emailVerified && profile.basicInfo.email.trim().length > 0,
    },
    {
      id: 'academic',
      label: 'Department & academic year',
      completed:
        profile.basicInfo.department.trim().length > 0 &&
        profile.basicInfo.academicYear.trim().length > 0,
    },
    {
      id: 'skills',
      label: 'Skills & interests',
      completed: profile.skills.length > 0,
    },
    {
      id: 'cover',
      label: 'Custom cover banner',
      completed: Boolean(profile.coverUrl && profile.coverUrl.trim().length > 0),
    },
    {
      id: 'bio',
      label: 'Short bio',
      completed: profile.bio.trim().length > 0,
    },
    {
      id: 'residential',
      label: 'Residential status',
      completed:
        profile.basicInfo.residentialStatus.trim().length > 0 &&
        profile.basicInfo.residentialStatus.trim().toLowerCase() !== 'not specified',
    },
    {
      id: 'headline',
      label: 'Creator tagline',
      completed: profile.headline.trim().length > 0,
    },
  ];

  const completed = items.filter((item) => item.completed).length;
  const total = items.length;
  const percentage = Math.round((completed / total) * 100);

  return {
    completed,
    total,
    percentage,
    items,
  };
}

export function validateBioInput(bio: string): {
  valid: boolean;
  trimmed: string;
  error: string | null;
} {
  const trimmed = bio.trim();
  if (trimmed.length === 0) {
    return {
      valid: false,
      trimmed,
      error: 'Please enter a short bio before saving, or cancel to keep it empty.',
    };
  }
  if (trimmed.length > PROFILE_MAX_BIO_LENGTH) {
    return {
      valid: false,
      trimmed,
      error: `Bio must be ${PROFILE_MAX_BIO_LENGTH} characters or fewer.`,
    };
  }
  return {
    valid: true,
    trimmed,
    error: null,
  };
}

export function addUniqueSkill(
  currentSkills: string[],
  candidate: string,
): {
  skills: string[];
  error: string | null;
} {
  const normalized = candidate.trim().replace(/\s+/g, ' ');
  if (!normalized) {
    return {
      skills: currentSkills,
      error: 'Enter a skill or topic name.',
    };
  }
  if (normalized.length > 32) {
    return {
      skills: currentSkills,
      error: 'Skill tags must be 32 characters or shorter.',
    };
  }
  if (currentSkills.length >= PROFILE_MAX_SKILLS) {
    return {
      skills: currentSkills,
      error: `You can list up to ${PROFILE_MAX_SKILLS} skills.`,
    };
  }
  const duplicate = currentSkills.some(
    (skill) => skill.toLowerCase() === normalized.toLowerCase(),
  );
  if (duplicate) {
    return {
      skills: currentSkills,
      error: `"${normalized}" is already in your skills list.`,
    };
  }
  return {
    skills: [...currentSkills, normalized],
    error: null,
  };
}

export function removeSkillByName(currentSkills: string[], target: string): string[] {
  return currentSkills.filter((skill) => skill !== target);
}

export function validateBasicInfoUpdate(
  current: CreatorBasicInfo,
  draft: Omit<CreatorBasicInfo, 'registrationNumber'>,
): {
  valid: boolean;
  sanitized: CreatorBasicInfo | null;
  errors: Partial<Record<keyof CreatorBasicInfo, string>>;
} {
  const errors: Partial<Record<keyof CreatorBasicInfo, string>> = {};
  const department = draft.department.trim();
  const academicYear = draft.academicYear.trim();
  const residentialStatus = draft.residentialStatus.trim() || 'Not specified';
  const gender = draft.gender.trim();
  const email = draft.email.trim();

  if (!department) {
    errors.department = 'Department is required.';
  }
  if (!academicYear) {
    errors.academicYear = 'Academic year is required.';
  }
  if (!gender) {
    errors.gender = 'Please select a gender option.';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, sanitized: null, errors };
  }

  return {
    valid: true,
    sanitized: {
      // Registration number remains immutable on the client
      registrationNumber: current.registrationNumber,
      department,
      academicYear,
      residentialStatus,
      gender,
      email,
    },
    errors: {},
  };
}
