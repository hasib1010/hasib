import { readingMinutes } from "@/lib/markdown";
import { listPublishedPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const posts = await listPublishedPosts();
  const items = posts
    .map((post) => {
      const link = absoluteUrl(`/blog/${post.slug}`);
      const minutes = readingMinutes(post.content_md);
      return `<item>
  <title>${escapeXml(post.title)}</title>
  <link>${link}</link>
  <guid>${link}</guid>
  <pubDate>${new Date(post.published_at ?? post.updated_at).toUTCString()}</pubDate>
  <description>${escapeXml(post.excerpt)}</description>
  <category>${escapeXml(post.category ?? "Notes")}</category>
  <comments>${minutes} min read</comments>
</item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Md Hasibul Hasan</title>
  <link>${absoluteUrl("/blog")}</link>
  <description>Notes on building websites, mobile apps, and games.</description>
  <language>en-us</language>
  ${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
