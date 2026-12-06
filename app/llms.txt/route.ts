import { sql } from '@/lib/db';

export async function GET() {
  const posts = await sql`
    SELECT title, slug
    FROM blog_posts
    WHERE status = 'published'
    ORDER BY published_at DESC
  `;

  const content = `# Hasibul Hasan - Portfolio and Blog

## About
Full-stack developer and UI/UX designer building websites, mobile apps, and games since 2017.

## Blog Posts
${posts.map((post: any) => `- ${post.title}: https://hasibventure.com/blog/${post.slug}`).join('\n')}

## Portfolio
View portfolio at: https://hasibventure.com/#work

## Contact
Email: mdhasibulhasan360@gmail.com
WhatsApp: +880 1608-471414
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, s-maxage=3600',
    },
  });
}
