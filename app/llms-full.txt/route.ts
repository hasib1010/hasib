import { sql } from '@/lib/db';

export async function GET() {
  const posts = await sql`
    SELECT title, slug, excerpt, content_markdown, tags, category, published_at
    FROM blog_posts
    WHERE status = 'published'
    ORDER BY published_at DESC
  `;

  const content = `# Hasibul Hasan - Full Portfolio and Blog Content

## About
Md Hasibul Hasan (Hasib) is a full-stack developer and UI/UX designer based in Bangladesh.
Building websites, mobile apps, and games since 2017. Available for new projects.

Skills: React, Next.js, TypeScript, Node.js, Python, Java, Flutter, React Native, 
Godot, Unity, WordPress, PostgreSQL, MongoDB, and more.

## Blog Posts (Full Content)
${posts
  .map((post: any) => {
    const tags = post.tags?.join(', ') || '';
    return `
---
# ${post.title}
URL: https://hasibventure.com/blog/${post.slug}
Category: ${post.category || 'General'}
Tags: ${tags}
Published: ${new Date(post.published_at).toLocaleDateString()}

## Summary
${post.excerpt}

## Full Content
${post.content_markdown}
`;
  })
  .join('\n\n')}

## Portfolio
View portfolio at: https://hasibventure.com/#work

Case studies include:
- Web applications (Next.js, React, Node.js)
- Mobile apps (Flutter, React Native)
- Games (Godot, Unity)
- WordPress sites (Elementor, custom themes)
- Python projects (FastAPI, Django, automation)
- Java projects (Spring Boot)

## Contact
Email: mdhasibulhasan360@gmail.com
WhatsApp: +880 1608-471414
Website: https://hasibventure.com
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, s-maxage=3600',
    },
  });
}
