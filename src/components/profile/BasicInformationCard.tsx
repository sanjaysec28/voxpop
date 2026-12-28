import {
  Building2,
  GraduationCap,
  Home,
  IdCard,
  Mail,
  Pencil,
  User,
  UserRound,
} from 'lucide-react';
import type { CreatorBasicInfo } from '../../types/profile';

export interface BasicInformationCardProps {
  basicInfo: CreatorBasicInfo;
  onEdit: () => void;
}

export function BasicInformationCard({
  basicInfo,
  onEdit,
}: BasicInformationCardProps) {
  const rows = [
    {
      id: 'registrationNumber',
      label: 'Registration Number',
      value: basicInfo.registrationNumber,
      icon: IdCard,
      tabular: true,
    },
    {
      id: 'department',
      label: 'Department',
      value: basicInfo.department,
      icon: Building2,
      tabular: false,
    },
    {
      id: 'academicYear',
      label: 'Academic Year',
      value: basicInfo.academicYear,
      icon: GraduationCap,
      tabular: false,
    },
    {
      id: 'residentialStatus',
      label: 'Residential Status',
      value: basicInfo.residentialStatus,
      icon: Home,
      tabular: false,
    },
    {
      id: 'gender',
      label: 'Gender',
      value: basicInfo.gender,
      icon: User,
      tabular: false,
    },
    {
      id: 'email',
      label: 'Email',
      value: basicInfo.email,
      icon: Mail,
      tabular: false,
    },
  ];

  return (
    <section
      aria-labelledby="basic-information-heading"
      className="flex h-full flex-col rounded-[22px] border border-[#EDE3DC] bg-white px-5 sm:px-6 py-5 shadow-[0_12px_30px_-16px_rgba(23,23,23,0.08)]"
    >
      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#F2EAE4]">
        <div className="flex items-center gap-2.5">
          <UserRound className="h-[19px] w-[19px] text-[#F15A24]" aria-hidden="true" />
          <h2
            id="basic-information-heading"
            className="text-[16px] sm:text-[17px] font-bold text-[#171717]"
          >
            Basic Information
          </h2>
        </div>

        <button
          type="button"
          onClick={onEdit}
          aria-label="Edit basic information"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#F15A24] transition-colors hover:bg-[#FFF0E7] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <dl className="flex flex-1 flex-col justify-between divide-y divide-[#F5EFEA] pt-1">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.id}
              className="flex items-center justify-between gap-4 py-2.5 text-[13px]"
            >
              <dt className="flex items-center gap-2.5 font-medium text-[#5F5A56] shrink-0">
                <Icon className="h-4 w-4 text-[#78716C] shrink-0" aria-hidden="true" />
                <span>{row.label}</span>
              </dt>
              <dd
                className={`min-w-0 text-right font-semibold text-[#171717] break-words ${
                  row.tabular ? 'tabular-nums' : ''
                }`}
              >
                {row.value}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
