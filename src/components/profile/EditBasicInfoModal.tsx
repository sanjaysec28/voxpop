import { useEffect, useState, type FormEvent } from 'react';
import { Lock, X } from 'lucide-react';
import {
  ACADEMIC_YEAR_OPTIONS,
  GENDER_OPTIONS,
  RESIDENTIAL_STATUS_OPTIONS,
} from '../../data/profileData';
import type { CreatorBasicInfo } from '../../types/profile';
import { validateBasicInfoUpdate } from '../../utils/profileHelpers';

export interface EditBasicInfoModalProps {
  isOpen: boolean;
  basicInfo: CreatorBasicInfo;
  onClose: () => void;
  onSave: (nextBasicInfo: CreatorBasicInfo) => void;
}

export function EditBasicInfoModal({
  isOpen,
  basicInfo,
  onClose,
  onSave,
}: EditBasicInfoModalProps) {
  const [department, setDepartment] = useState(basicInfo.department);
  const [academicYear, setAcademicYear] = useState(basicInfo.academicYear);
  const [residentialStatus, setResidentialStatus] = useState(
    basicInfo.residentialStatus,
  );
  const [gender, setGender] = useState(basicInfo.gender);
  const [email, setEmail] = useState(basicInfo.email);
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreatorBasicInfo, string>>
  >({});

  useEffect(() => {
    if (!isOpen) return;
    setDepartment(basicInfo.department);
    setAcademicYear(basicInfo.academicYear);
    setResidentialStatus(basicInfo.residentialStatus);
    setGender(basicInfo.gender);
    setEmail(basicInfo.email);
    setErrors({});
  }, [isOpen, basicInfo]);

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
    const validation = validateBasicInfoUpdate(basicInfo, {
      department,
      academicYear,
      residentialStatus,
      gender,
      email,
    });
    if (!validation.valid || !validation.sanitized) {
      setErrors(validation.errors);
      return;
    }
    onSave(validation.sanitized);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-basic-info-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171717]/35 backdrop-blur-xs"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-[24px] border border-[#EDE3DC] bg-white p-6 shadow-[0_28px_60px_-15px_rgba(23,23,23,0.22)]">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F2EAE4]">
          <div>
            <h2
              id="edit-basic-info-title"
              className="text-lg font-extrabold text-[#171717]"
            >
              Edit Basic Information
            </h2>
            <p className="mt-0.5 text-xs text-[#5F5A56]">
              Update academic details and contact settings for your VOXPOP account.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit basic information dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#EDE3DC] bg-[#FAF7F2] text-[#5F5A56] hover:text-[#171717] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="basic-info-regno"
              className="flex items-center justify-between text-xs font-semibold text-[#5F5A56]"
            >
              <span>Registration Number</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#9CA3AF]">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Immutable ID
              </span>
            </label>
            <input
              id="basic-info-regno"
              type="text"
              value={basicInfo.registrationNumber}
              disabled
              readOnly
              className="mt-1.5 w-full rounded-xl border border-[#EDE3DC] bg-[#FAF7F2] px-3.5 py-2.5 text-sm font-semibold text-[#78716C] tabular-nums cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="basic-info-department"
              className="block text-xs font-semibold text-[#171717]"
            >
              Department
            </label>
            <input
              id="basic-info-department"
              type="text"
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                if (errors.department) setErrors((prev) => ({ ...prev, department: undefined }));
              }}
              className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
            />
            {errors.department ? (
              <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.department}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="basic-info-year"
                className="block text-xs font-semibold text-[#171717]"
              >
                Academic Year
              </label>
              <select
                id="basic-info-year"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
              >
                {ACADEMIC_YEAR_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="basic-info-residential"
                className="block text-xs font-semibold text-[#171717]"
              >
                Residential Status
              </label>
              <select
                id="basic-info-residential"
                value={residentialStatus}
                onChange={(e) => setResidentialStatus(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
              >
                {RESIDENTIAL_STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="basic-info-gender"
                className="block text-xs font-semibold text-[#171717]"
              >
                Gender
              </label>
              <select
                id="basic-info-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
              >
                {GENDER_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="basic-info-email"
                className="block text-xs font-semibold text-[#171717]"
              >
                Email
              </label>
              <input
                id="basic-info-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                className="mt-1.5 w-full rounded-xl border border-[#E5D7CE] bg-white px-3.5 py-2.5 text-sm text-[#171717] focus:border-[#F15A24] focus:outline-none"
              />
              {errors.email ? (
                <p className="mt-1 text-xs font-medium text-[#DC2626]">{errors.email}</p>
              ) : null}
            </div>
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
