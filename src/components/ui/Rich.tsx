import { parseRich } from "@/lib/rich";

/** Renders text where *asterisks* mark words set in serif italic. */
export function Rich({ text, emClassName = "em-serif" }: { text: string; emClassName?: string }) {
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
