import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"writing">;

/** Posts that are not drafts, newest first. Every page, feed and list reads posts from here. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection("writing", (post) => !post.data.draft);
  return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** Posts that have their own page on this site (external posts only link out). */
export async function getLocalPosts(): Promise<Post[]> {
  const posts = await getPublishedPosts();
  return posts.filter((post) => !post.data.externalUrl);
}

export function postUrl(post: Post): string {
  return post.data.externalUrl ?? `/writing/${post.id}/`;
}

/** Average reading speed for technical prose, in words per minute. */
const WORDS_PER_MINUTE = 220;

export function readingMinutes(post: Post): number {
  const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The local posts published just before and just after this one. */
export async function getNeighbours(post: Post): Promise<{ previous?: Post; next?: Post }> {
  const posts = await getLocalPosts();
  const index = posts.findIndex((candidate) => candidate.id === post.id);
  // getLocalPosts is newest first, so the older post comes after this one in the list.
  return { previous: posts[index + 1], next: posts[index - 1] };
}
