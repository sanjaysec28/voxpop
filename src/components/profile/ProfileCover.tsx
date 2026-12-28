import { useRef, type ChangeEvent } from 'react';
import { Camera, RotateCcw } from 'lucide-react';

export interface ProfileCoverProps {
  coverUrl: string | null;
  onUploadCover: (dataUrl: string) => void;
  onResetCover: () => void;
}

export function ProfileCover({
  coverUrl,
  onUploadCover,
  onResetCover,
}: ProfileCoverProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadCover(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="relative h-[132px] sm:h-[154px] w-full overflow-hidden bg-gradient-to-r from-[#FCD6B5] via-[#FCA362] to-[#FF6618]">
      {coverUrl ? (
        <>
          <img
            src={coverUrl}
            alt="Creator profile cover banner"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#171717]/20 via-[#171717]/15 to-[#171717]/55"
            aria-hidden="true"
          />
        </>
      ) : (
        <svg
          className="absolute inset-0 h-full w-full pointer-events-none"
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="vp-profile-cover-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FCE0C4" />
              <stop offset="46%" stopColor="#FBAA6D" />
              <stop offset="100%" stopColor="#FF6719" />
            </linearGradient>
          </defs>
          <rect width="1200" height="220" fill="url(#vp-profile-cover-grad)" />
          <path
            d="M0,180 C160,65 360,40 540,125 C710,205 900,45 1200,70 L1200,220 L0,220 Z"
            fill="#FFFFFF"
            fillOpacity="0.16"
          />
          <path
            d="M0,210 C220,125 410,165 610,118 C820,68 980,155 1200,110 L1200,220 L0,220 Z"
            fill="#FF5C0A"
            fillOpacity="0.24"
          />
          <path
            d="M360,0 C470,70 590,105 760,55 C910,10 1040,25 1200,55 L1200,0 Z"
            fill="#FFFFFF"
            fillOpacity="0.12"
          />
        </svg>
      )}

      {/* Hidden File Input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload cover banner image"
      />

      {/* Top-Right Upload Cover Action */}
      <div className="relative z-10 flex items-center justify-end gap-2 px-4 sm:px-6 pt-3.5 sm:pt-4">
        {coverUrl ? (
          <button
            type="button"
            onClick={onResetCover}
            aria-label="Reset default cover banner"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-sm backdrop-blur-xs transition-colors hover:bg-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#5F5A56]" aria-hidden="true" />
            <span>Reset</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#171717] shadow-[0_6px_16px_-4px_rgba(23,23,23,0.2)] transition-transform hover:bg-[#FAF7F2] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Camera className="h-3.5 w-3.5 text-[#171717]" aria-hidden="true" />
          <span>Upload Cover</span>
        </button>
      </div>

      {/* Right-Aligned White VOXPOP Brand Overlay */}
      <div className="pointer-events-none absolute right-5 sm:right-7 bottom-4 sm:bottom-5 z-10 flex items-center gap-3">
        <svg
          width="46"
          height="42"
          viewBox="0 0 156 144"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 drop-shadow-[0_6px_12px_rgba(140,35,0,0.25)]"
          aria-hidden="true"
        >
          <path
            d="M44 29C60 24.5 92 24.5 107 29.5C117.5 33 122 42.5 122 56V84.5C122 98 116.5 107.5 105 111C90 115.5 66 115.5 51.5 112.5L34.5 123.5C32 125 29.6 123 30.4 120L33.6 107C27.8 101 25.5 93 25.5 83.5V56C25.5 42.5 31.2 32.5 44 29Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
          />
          <rect x="44.5" y="60.5" width="8.8" height="22" rx="4.4" fill="#FF6B1E" />
          <rect x="59.5" y="48" width="8.8" height="43" rx="4.4" fill="#FF6B1E" />
          <rect x="74.5" y="40.5" width="8.8" height="56" rx="4.4" fill="#FF6B1E" />
          <rect x="89.5" y="54.5" width="8.8" height="27" rx="4.4" fill="#FF6B1E" />
        </svg>

        <div className="text-left text-white drop-shadow-[0_2px_8px_rgba(140,35,0,0.22)]">
          <p className="text-[20px] sm:text-[26px] font-extrabold tracking-[-0.03em] leading-none">
            VOXPOP
          </p>
          <p className="mt-1 hidden min-[420px]:block text-[10px] sm:text-xs font-medium text-white/95">
            Every Voice. Every Vote. In Real Time.
          </p>
        </div>
      </div>
    </div>
  );
}
