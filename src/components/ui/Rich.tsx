import { parseRich } from "@/lib/rich";

/**
 * Renders text where *asterisks* mark emphasised words. By default they use `.accent`,
 * which adapts to the section theme (yellow marker on ivory, yellow text on black,
 * outlined letters on yellow).
 */
export function Rich({ text, emClassName = "accent" }: { text: string; emClassName?: string }) {
  return (
    <>
      {parseRich(text).map((segment, index) =>
        segment.emphasis ? (
          <em key={index} className={emClassName}>
            {segment.text}
          </em>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}
