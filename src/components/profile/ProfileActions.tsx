import { Eye, Pencil } from 'lucide-react';

export interface ProfileActionsProps {
  onOpenPublicView: () => void;
  onOpenEditProfile: () => void;
}

export function ProfileActions({
  onOpenPublicView,
  onOpenEditProfile,
}: ProfileActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
      <button
        type="button"
        onClick={onOpenPublicView}
        className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full border border-[#EDE3DC] bg-white px-4 text-xs sm:text-[13px] font-semibold text-[#171717] shadow-[0_2px_8px_-4px_rgba(23,23,23,0.1)] transition-colors hover:bg-[#FAF7F2] hover:border-[#E2D4CA] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <Eye className="h-4 w-4 text-[#171717]" aria-hidden="true" />
        <span>Public View</span>
      </button>

      <button
        type="button"
        onClick={onOpenEditProfile}
        className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF6D1F] to-[#F15A24] px-4.5 text-xs sm:text-[13px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(241,90,36,0.5)] transition-all hover:brightness-105 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F15A24]"
      >
        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Edit Profile</span>
      </button>
    </div>
  );
}
