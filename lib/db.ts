import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set');
}

export const sql = neon(process.env.DATABASE_URL);

export async function initDatabase() {
  // Create posts table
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

  // Create images table for tracking uploaded images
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

  console.log('Database tables initialized successfully');
}
