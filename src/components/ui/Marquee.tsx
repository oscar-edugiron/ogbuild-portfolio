type Props = {
  items: readonly string[];
  /** Glyph between items. */
  separator?: React.ReactNode;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  /** Seconds per loop. */
  duration?: number;
};

/**
 * Endless horizontal ticker (CSS animation, paused under reduced motion).
 * The content is duplicated for the loop; the copy is hidden from assistive technology.
 */
export function Marquee({ items, separator = "✶", reverse, className = "", itemClassName = "", duration = 40 }: Props) {
  const run = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center">
          <span className={itemClassName}>{item}</span>
          <span aria-hidden="true" className="px-[0.45em] text-[0.6em]">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
