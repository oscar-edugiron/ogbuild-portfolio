import Image from "next/image";
import type { Photo } from "@/content/site";

type Props = {
  photo: Photo | null;
  alt: string;
  pendingLabel: string;
  pendingHint: string;
  className?: string;
};

/**
 * Portrait without background. Until the real cut-out exists it renders a flat
 * silhouette with instructions, so the composition can be judged as it will look.
 */
export function Cutout({ photo, alt, pendingLabel, pendingHint, className = "" }: Props) {
  if (photo) {
    return (
      <Image
        src={photo.src}
        alt={alt}
        width={photo.width}
        height={photo.height}
        priority
        sizes="(min-width: 768px) 40vw, 80vw"
        className={`h-full w-auto object-contain object-bottom ${className}`}
      />
    );
  }

  return (
    <div className={`relative h-full ${className}`} role="img" aria-label={`${alt} — ${pendingLabel}`}>
      <svg viewBox="0 0 400 500" className="h-full w-auto max-w-none" aria-hidden="true">
        <defs>
          <pattern id="cutout-dots" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.1" fill="#2a2a28" />
          </pattern>
        </defs>
        <g fill="#141414">
          <ellipse cx="200" cy="150" rx="78" ry="94" />
          <path d="M172 228 h56 v52 h-56 z" />
          <path d="M28 500 C 34 372, 104 298, 200 296 C 296 298, 366 372, 372 500 Z" />
        </g>
        <path d="M28 500 C 34 372, 104 298, 200 296 C 296 298, 366 372, 372 500 Z" fill="url(#cutout-dots)" />
      </svg>
      <span className="absolute inset-x-0 top-[20%] flex flex-col items-center gap-1 px-[30%] text-center">
        <span className="meta text-yellow">{pendingLabel}</span>
        <span className="meta text-fog">{pendingHint}</span>
      </span>
    </div>
  );
}
