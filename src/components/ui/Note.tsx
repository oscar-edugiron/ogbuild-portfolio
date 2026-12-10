type Arrow = "down-left" | "down-right" | "left" | "right" | "up-right";

const paths: Record<Arrow, { d: string; head: string; viewBox: string }> = {
  "down-left": {
    viewBox: "0 0 120 90",
    d: "M110 6 C 96 40, 64 66, 18 76",
    head: "M30 64 L16 77 L33 84",
  },
  "down-right": {
    viewBox: "0 0 120 90",
    d: "M10 6 C 24 40, 56 66, 102 76",
    head: "M90 64 L104 77 L87 84",
  },
  left: {
    viewBox: "0 0 120 50",
    d: "M114 30 C 84 8, 50 44, 10 24",
    head: "M22 14 L8 24 L22 34",
  },
  right: {
    viewBox: "0 0 120 50",
    d: "M6 30 C 36 8, 70 44, 110 24",
    head: "M98 14 L112 24 L98 34",
  },
  "up-right": {
    viewBox: "0 0 120 90",
    d: "M10 84 C 30 50, 60 24, 104 12",
    head: "M90 6 L106 11 L95 25",
  },
};

type Props = {
  children: React.ReactNode;
  arrow?: Arrow;
  /** Where the arrow sits relative to the text. */
  arrowPosition?: "before" | "after" | "below" | "above";
  className?: string;
  arrowClassName?: string;
};

/**
 * Handwritten annotation with a hand-drawn arrow. The arrow strokes carry `data-draw`
 * so MotionRoot can draw them in when they scroll into view.
 */
export function Note({ children, arrow, arrowPosition = "after", className = "", arrowClassName = "w-20" }: Props) {
  const shape = arrow ? paths[arrow] : null;
  const svg = shape ? (
    <svg
      viewBox={shape.viewBox}
      aria-hidden="true"
      className={`shrink-0 overflow-visible ${arrowClassName}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path data-draw d={shape.d} />
      <path data-draw d={shape.head} />
    </svg>
  ) : null;

  const vertical = arrowPosition === "below" || arrowPosition === "above";

  return (
    <span data-note className={`hand pointer-events-none inline-flex select-none items-center gap-1 leading-none ${vertical ? "flex-col" : ""} ${className}`}>
      {arrowPosition === "before" || arrowPosition === "above" ? svg : null}
      <span>{children}</span>
      {arrowPosition === "after" || arrowPosition === "below" ? svg : null}
    </span>
  );
}
