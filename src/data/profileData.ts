import type { CreatorProfileData } from '../types/profile';
import { DASHBOARD_USER } from './dashboardData';

export const MAX_BIO_LENGTH = 280;
export const MAX_SKILLS_COUNT = 12;

export const RESIDENTIAL_STATUS_OPTIONS = [
  'Not specified',
  'Day Scholar',
  'Hosteller',
  'Off-Campus Residence',
] as const;

export const ACADEMIC_YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate',
] as const;

export const GENDER_OPTIONS = [
  'Male',
  'Female',
  'Non-binary',
  'Prefer not to say',
] as const;

export const INITIAL_CREATOR_PROFILE: CreatorProfileData = {
  id: 'creator-sanjay-212224230242',
  fullName: DASHBOARD_USER.fullName,
  role: DASHBOARD_USER.role,
  headline: '',
  emailVerified: true,
  avatarUrl: DASHBOARD_USER.avatarSrc,
  coverUrl: null,
  bio: '',
  skills: [
    'AI / ML',
    'Data Science',
    'Web Development',
    'UI/UX',
    'Product Building',
  ],
  basicInfo: {
    registrationNumber: '212224230242',
    department: 'Artificial Intelligence & Data Science',
    academicYear: '3rd Year',
    residentialStatus: 'Not specified',
    gender: 'Male',
    email: 'sanjaykumarbjc@gmail.com',
  },
  stats: {
    pollsCreated: 12,
    totalVotesLabel: '8.4K',
    avgEngagementLabel: '76%',
  },
};
