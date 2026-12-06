const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

export const formatDate = (date: Date): string => dateFormat.format(date);

/** `machine-learning` → `Machine learning`; short tags like `ml` stay upper-case. */
export function tagLabel(tag: string): string {
  if (tag.length <= 3) return tag.toUpperCase();
  const words = tag.replace(/-/g, " ");
  return words[0].toUpperCase() + words.slice(1);
}
