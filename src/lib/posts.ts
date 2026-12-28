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
