import { revalidatePath } from "next/cache";
import { pingIndexNow } from "@/lib/indexnow";
import type { Post } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

export async function onPostChanged(post: Post | null, previousSlug?: string | null) {
  const paths = new Set(["/blog", "/rss.xml", "/sitemap.xml"]);
  if (post?.slug) paths.add(`/blog/${post.slug}`);
  if (previousSlug) paths.add(`/blog/${previousSlug}`);
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch (error) {
      console.error("revalidatePath failed", path, error);
    }
  }
  if (post?.status === "published") {
    try {
      await pingIndexNow([absoluteUrl(`/blog/${post.slug}`), absoluteUrl("/blog")]);
    } catch (error) {
      console.error("IndexNow ping failed", error);
    }
  }
}
