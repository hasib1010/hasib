import { NextRequest } from 'next/server';
import { sql } from '@/lib/db';
import { validateBlogApiToken, unauthorizedResponse } from '@/lib/blog-auth';
import { updatePostSchema } from '@/lib/blog-validation';
import readingTime from 'reading-time';

// PUT/PATCH /api/blog/posts/:slug - Update a post
export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  if (!validateBlogApiToken(request)) {
    return unauthorizedResponse();
  }

  try {
    const body = await request.json();
    const validated = updatePostSchema.parse(body);
    const { slug } = params;

    // Check if post exists
    const existing = await sql`
      SELECT * FROM blog_posts WHERE slug = ${slug}
    `;

    if (existing.length === 0) {
      return Response.json(
        { error: 'Not found', message: `Post with slug '${slug}' not found` },
        { status: 404 }
      );
    }

    // If slug is being changed, check for duplicates
    if (validated.slug && validated.slug !== slug) {
      const duplicate = await sql`
        SELECT id FROM blog_posts WHERE slug = ${validated.slug}
      `;

      if (duplicate.length > 0) {
        return Response.json(
          { error: 'Duplicate slug', message: `A post with slug '${validated.slug}' already exists` },
          { status: 400 }
        );
      }
    }

    // Calculate reading time if content is updated
    let readingTimeMinutes = existing[0].reading_time;
    if (validated.contentMarkdown) {
      const stats = readingTime(validated.contentMarkdown);
      readingTimeMinutes = Math.ceil(stats.minutes);
    }

    // Build update query dynamically
    const updates: any = { ...validated, updated_at: new Date().toISOString() };
    if (validated.contentMarkdown) {
      updates.reading_time = readingTimeMinutes;
    }

    const setClause = Object.keys(updates)
      .map((key, index) => `${key.replace(/([A-Z])/g, '_$1').toLowerCase()} = $${index + 1}`)
      .join(', ');

    const values = Object.values(updates);
    values.push(slug);

    const result = await sql(
      `UPDATE blog_posts SET ${setClause} WHERE slug = $${values.length} RETURNING *`,
      values
    );

    // Trigger revalidation
    const newSlug = validated.slug || slug;
    await fetch(`${request.nextUrl.origin}/api/revalidate?path=/blog&path=/blog/${slug}&path=/blog/${newSlug}`, {
      method: 'POST'
    }).catch(console.error);

    return Response.json(result[0]);
  } catch (error: any) {
    console.error('Error updating post:', error);
    return Response.json(
      { error: 'Invalid input', message: error.message },
      { status: 400 }
    );
  }
}

export const PATCH = PUT;

// DELETE /api/blog/posts/:slug - Delete a post
export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  if (!validateBlogApiToken(request)) {
    return unauthorizedResponse();
  }

  try {
    const { slug } = params;

    const result = await sql`
      DELETE FROM blog_posts WHERE slug = ${slug} RETURNING *
    `;

    if (result.length === 0) {
      return Response.json(
        { error: 'Not found', message: `Post with slug '${slug}' not found` },
        { status: 404 }
      );
    }

    // Trigger revalidation
    await fetch(`${request.nextUrl.origin}/api/revalidate?path=/blog&path=/blog/${slug}`, {
      method: 'POST'
    }).catch(console.error);

    return Response.json({ message: 'Post deleted successfully' });
  } catch (error: any) {
    console.error('Error deleting post:', error);
    return Response.json(
      { error: 'Server error', message: error.message },
      { status: 500 }
    );
  }
}
