import { Fragment } from "react";
import { Rich } from "./Rich";

type Props = {
  lines: readonly string[];
  /** Extra classes per line, by index (e.g. to indent the second line). */
  lineClassNames?: readonly string[];
};

/**
 * Each line sits inside an overflow mask; MotionRoot raises `[data-line]`
 * spans into view when the parent `[data-reveal="lines"]` enters the viewport.
 */
export function MaskedLines({ lines, lineClassNames = [] }: Props) {
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {/* The space keeps words apart for screen readers and copy-paste. */}
          {index > 0 ? " " : null}
          <span className="line-mask">
            <span data-line className={`block ${lineClassNames[index] ?? ""}`}>
              <Rich text={line} />
            </span>
          </span>
        </Fragment>
      ))}
    </>
  );
}
