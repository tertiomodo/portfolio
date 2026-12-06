export interface PostFilter {
  /** `"all"` or a tag id. */
  tag: string;
  query: string;
}

export interface FilterablePost {
  tags: readonly string[];
  /** Lower-cased title, description and tags. */
  text: string;
}

/** A post matches when it carries the selected tag and contains every word of the query. */
export function matchesPost(post: FilterablePost, { tag, query }: PostFilter): boolean {
  if (tag !== "all" && !post.tags.includes(tag)) return false;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((word) => post.text.includes(word));
}

/** Reads the filter from a URL query string; unknown tags fall back to `"all"`. */
export function parseFilter(search: string, knownTags: readonly string[]): PostFilter {
  const params = new URLSearchParams(search);
  const tag = params.get("tag") ?? "all";
  return { tag: knownTags.includes(tag) ? tag : "all", query: params.get("q") ?? "" };
}

/** Writes the filter into a query string, dropping default values. */
export function serializeFilter({ tag, query }: PostFilter): string {
  const params = new URLSearchParams();
  if (tag !== "all") params.set("tag", tag);
  if (query.trim()) params.set("q", query.trim());
  const search = params.toString();
  return search ? `?${search}` : "";
}
