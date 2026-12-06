import { getCollection, type CollectionEntry } from "astro:content";

/** Published posts, newest first. Drafts show only in `astro dev`. */
export async function getPosts(): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog", ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getProjects(): Promise<CollectionEntry<"projects">[]> {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** A project gets its own page only when its Markdown body (the case study) is not empty and `caseStudy` is not `false`. */
export const hasCaseStudy = (project: CollectionEntry<"projects">): boolean =>
  project.data.caseStudy && Boolean(project.body?.trim());
