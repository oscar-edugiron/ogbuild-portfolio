export type RichSegment = { text: string; emphasis: boolean };

/**
 * Splits a string that marks emphasis with *asterisks* into segments.
 * "Hola *mundo*" → [{ text: "Hola ", emphasis: false }, { text: "mundo", emphasis: true }]
 */
export function parseRich(input: string): RichSegment[] {
  return input
    .split("*")
    .map((text, index) => ({ text, emphasis: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/** Removes emphasis markers, for plain-text contexts such as aria labels. */
export function stripRich(input: string): string {
  return input.replaceAll("*", "");
}
