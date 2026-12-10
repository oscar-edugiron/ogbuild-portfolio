/** Small custom graphics shared by several sections. */

/** The five stars of the Honduran flag, drawn in the brand palette. */
export function HondurasStars({ className = "" }: { className?: string }) {
  const star = "M0,-1 L0.29,-0.4 L0.95,-0.31 L0.48,0.15 L0.59,0.81 L0,0.5 L-0.59,0.81 L-0.48,0.15 L-0.95,-0.31 L-0.29,-0.4 Z";
  const positions = [
    [10, 10],
    [38, 10],
    [24, 24],
    [10, 38],
    [38, 38],
  ];
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {positions.map(([x, y]) => (
        <path key={`${x}-${y}`} d={star} transform={`translate(${x} ${y}) scale(6)`} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Circular sticker with text running around the edge. */
export function RotatingBadge({ text, center, className = "" }: { text: string; center: string; className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="badge-spin absolute inset-0 h-full w-full">
        <defs>
          <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="#141414" />
        <text fill="#FFD600" fontFamily="var(--font-geist-mono)" fontSize="15.5" letterSpacing="3.4">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="display absolute inset-0 flex items-center justify-center text-[2.6em] leading-none text-yellow">
        {center}
      </span>
    </div>
  );
}
