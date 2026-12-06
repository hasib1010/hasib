import { sql } from '@/lib/db';

export async function GET() {
  const posts = await sql`
    SELECT *
    FROM blog_posts
    WHERE status = 'published'
    ORDER BY published_at DESC
    LIMIT 50
  `;

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Hasibul Hasan - Blog</title>
    <link>https://hasibventure.com/blog</link>
    <description>Web development, mobile apps, games, and software engineering insights</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://hasibventure.com/blog/rss.xml" rel="self" type="application/rss+xml"/>
    ${posts
      .map(
        (post: any) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>https://hasibventure.com/blog/${post.slug}</link>
      <guid>https://hasibventure.com/blog/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${new Date(post.published_at).toUTCString()}</pubDate>
      <author>${post.author}</author>
      ${post.category ? `<category>${post.category}</category>` : ''}
      ${post.cover_image ? `<enclosure url="${post.cover_image}" type="image/jpeg"/>` : ''}
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate',
    },
  });
}
