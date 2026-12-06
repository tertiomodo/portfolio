const WORDS_PER_MINUTE = 220;

/** Minutes to read a Markdown body; code, formulas and markup count as words too. */
export function readingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
