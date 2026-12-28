export interface CreatorBasicInfo {
  registrationNumber: string;
  department: string;
  academicYear: string;
  residentialStatus: string;
  gender: string;
  email: string;
}

export interface CreatorStatsSummary {
  pollsCreated: number;
  totalVotesLabel: string;
  avgEngagementLabel: string;
}

export interface CreatorProfileData {
  id: string;
  fullName: string;
  role: string;
  headline: string;
  emailVerified: boolean;
  avatarUrl: string | null;
  coverUrl: string | null;
  bio: string;
  skills: string[];
  basicInfo: CreatorBasicInfo;
  stats: CreatorStatsSummary;
}

export interface ProfileCompletenessItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface ProfileCompletenessSummary {
  completed: number;
  total: number;
  percentage: number;
  items: ProfileCompletenessItem[];
}
