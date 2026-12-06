import { sql } from '../lib/db';

async function seedBlog() {
  try {
    // Initialize database tables
    await sql`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT NOT NULL,
        content_markdown TEXT NOT NULL,
        cover_image TEXT,
        cover_alt TEXT,
        tags TEXT[] DEFAULT '{}',
        category VARCHAR(100),
        meta_title VARCHAR(255),
        meta_description TEXT,
        keywords TEXT[],
        faq JSONB,
        author VARCHAR(100) DEFAULT 'Hasibul Hasan',
        reading_time INTEGER,
        published_at TIMESTAMP,
        status VARCHAR(20) DEFAULT 'draft',
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS blog_images (
        id SERIAL PRIMARY KEY,
        url TEXT NOT NULL,
        filename VARCHAR(255),
        size INTEGER,
        uploaded_at TIMESTAMP DEFAULT NOW()
      )
    `;

    // Create indexes
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_slug ON blog_posts(slug)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_status ON blog_posts(status)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_category ON blog_posts(category)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_published ON blog_posts(published_at DESC)`;

    // Check if sample post exists
    const existing = await sql`SELECT id FROM blog_posts WHERE slug = 'getting-started-with-next-js-15'`;

    if (existing.length === 0) {
      // Insert sample post (DRAFT only)
      await sql`
        INSERT INTO blog_posts (
          title,
          slug,
          excerpt,
          content_markdown,
          tags,
          category,
          meta_title,
          meta_description,
          keywords,
          faq,
          author,
          reading_time,
          status
        ) VALUES (
          'Getting Started with Next.js 15: A Comprehensive Guide',
          'getting-started-with-next-js-15',
          'Learn how to build modern web applications with Next.js 15, the latest version of the React framework. This guide covers setup, features, and best practices.',
          ${'# Getting Started with Next.js 15: A Comprehensive Guide\n\nNext.js 15 brings exciting new features and improvements to the popular React framework. In this guide, we''ll explore everything you need to know to get started.\n\n## What is Next.js?\n\nNext.js is a React framework that enables functionality such as server-side rendering and static site generation. It''s built by Vercel and has become the go-to choice for building production-ready React applications.\n\n## Key Features of Next.js 15\n\n### 1. App Router\n\nThe App Router is a new paradigm for building React applications:\n\n```typescript\n// app/page.tsx\nexport default function HomePage() {\n  return <h1>Welcome to Next.js 15!</h1>;\n}\n```\n\n### 2. Server Components\n\nServer Components allow you to render components on the server, reducing the JavaScript bundle sent to the client.\n\n### 3. Improved Performance\n\nNext.js 15 includes numerous performance optimizations:\n\n- Faster builds\n- Improved hydration\n- Better tree-shaking\n- Optimized image loading\n\n## Getting Started\n\nTo create a new Next.js 15 project:\n\n```bash\nnpx create-next-app@latest my-app\ncd my-app\nnpm run dev\n```\n\n## Best Practices\n\n1. **Use Server Components by default** - Only use Client Components when necessary\n2. **Optimize images** - Use the `next/image` component\n3. **Implement proper caching** - Leverage ISR and revalidation\n4. **Follow the file conventions** - Use `page.tsx`, `layout.tsx`, etc.\n\n## Conclusion\n\nNext.js 15 is a powerful framework that simplifies building modern web applications. With its new features and improvements, it''s easier than ever to create fast, scalable, and SEO-friendly websites.\n\nStart building with Next.js 15 today and experience the future of web development!'},
          ARRAY['nextjs', 'react', 'web-development', 'javascript', 'typescript'],
          'Web Development',
          'Getting Started with Next.js 15: Complete Guide',
          'Learn how to build modern web applications with Next.js 15. Covers setup, features, server components, and best practices.',
          ARRAY['next.js', 'react', 'web development', 'javascript', 'typescript', 'server components'],
          '[{"question": "What is Next.js?", "answer": "Next.js is a React framework that enables server-side rendering and static site generation, built by Vercel."}, {"question": "Is Next.js 15 production-ready?", "answer": "Yes, Next.js 15 is production-ready and includes many performance improvements and new features."}]'::jsonb,
          'Hasibul Hasan',
          8,
          'draft'
        )
      `;

      console.log('✅ Sample blog post seeded (DRAFT)');
    } else {
      console.log('ℹ️  Sample post already exists');
    }

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('Error seeding blog:', error);
    throw error;
  }
}

seedBlog();
