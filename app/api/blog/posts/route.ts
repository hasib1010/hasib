import { NextRequest } from 'next/server';
import { sql } from '@/lib/db';
import { validateBlogApiToken, unauthorizedResponse } from '@/lib/blog-auth';
import { createPostSchema } from '@/lib/blog-validation';
import readingTime from 'reading-time';

// POST /api/blog/posts - Create a new post
export async function POST(request: NextRequest) {
  if (!validateBlogApiToken(request)) {
    return unauthorizedResponse();
  }

  try {
    const body = await request.json();
    const validated = createPostSchema.parse(body);

    // Calculate reading time
    const stats = readingTime(validated.contentMarkdown);
    const readingTimeMinutes = Math.ceil(stats.minutes);

    // Check for duplicate slug
    const existing = await sql`
      SELECT id FROM blog_posts WHERE slug = ${validated.slug}
    `;

    if (existing.length > 0) {
      return Response.json(
        { error: 'Duplicate slug', message: `A post with slug '${validated.slug}' already exists` },
        { status: 400 }
      );
    }

    // Insert post
    const result = await sql`
      INSERT INTO blog_posts (
        title, slug, excerpt, content_markdown, cover_image, cover_alt,
        tags, category, meta_title, meta_description, keywords, faq,
        author, reading_time, published_at, status
      ) VALUES (
        ${validated.title},
        ${validated.slug},
        ${validated.excerpt},
        ${validated.contentMarkdown},
        ${validated.coverImage || null},
        ${validated.coverAlt || null},
        ${validated.tags},
        ${validated.category || null},
        ${validated.metaTitle || validated.title},
        ${validated.metaDescription || validated.excerpt},
        ${validated.keywords},
        ${validated.faq ? JSON.stringify(validated.faq) : null},
        ${validated.author},
        ${readingTimeMinutes},
        ${validated.publishedAt || (validated.status === 'published' ? new Date().toISOString() : null)},
        ${validated.status}
      )
      RETURNING *
    `;

    // Trigger revalidation if published
    if (validated.status === 'published') {
      await fetch(`${request.nextUrl.origin}/api/revalidate?path=/blog&path=/blog/${validated.slug}`, {
        method: 'POST'
      }).catch(console.error);
    }

    return Response.json(result[0], { status: 201 });
  } catch (error: any) {
    console.error('Error creating post:', error);
    return Response.json(
      { error: 'Invalid input', message: error.message },
      { status: 400 }
    );
  }
}

// GET /api/blog/posts - List posts (public)
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  
  const page = parseInt(searchParams.get('page') || '1');
  const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 50);
  const offset = (page - 1) * limit;
  const status = searchParams.get('status') || 'published';
  const category = searchParams.get('category');
  const tag = searchParams.get('tag');
  const search = searchParams.get('search');

  try {
    let query = `SELECT * FROM blog_posts WHERE status = $1`;
    const params: any[] = [status];
    let paramIndex = 2;

    if (category) {
      query += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    if (tag) {
      query += ` AND $${paramIndex} = ANY(tags)`;
      params.push(tag);
      paramIndex++;
    }

    if (search) {
      query += ` AND (title ILIKE $${paramIndex} OR excerpt ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    query += ` ORDER BY published_at DESC NULLS LAST, created_at DESC`;
    query += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const posts = await sql(query, params);

    // Get total count
    let countQuery = `SELECT COUNT(*) FROM blog_posts WHERE status = $1`;
    const countParams: any[] = [status];
    let countParamIndex = 2;

    if (category) {
      countQuery += ` AND category = $${countParamIndex}`;
      countParams.push(category);
      countParamIndex++;
    }

    if (tag) {
      countQuery += ` AND $${countParamIndex} = ANY(tags)`;
      countParams.push(tag);
      countParamIndex++;
    }

    if (search) {
      countQuery += ` AND (title ILIKE $${countParamIndex} OR excerpt ILIKE $${countParamIndex})`;
      countParams.push(`%${search}%`);
    }

    const countResult = await sql(countQuery, countParams);
    const total = parseInt(countResult[0].count);

    return Response.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error: any) {
    console.error('Error fetching posts:', error);
    return Response.json(
      { error: 'Server error', message: error.message },
      { status: 500 }
    );
  }
}
