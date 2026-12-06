import { NextRequest } from 'next/server';
import { put } from '@vercel/blob';
import { sql } from '@/lib/db';
import { validateBlogApiToken, unauthorizedResponse } from '@/lib/blog-auth';

// POST /api/blog/images - Upload an image
export async function POST(request: NextRequest) {
  if (!validateBlogApiToken(request)) {
    return unauthorizedResponse();
  }

  try {
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
      // Handle URL upload
      const { url } = await request.json();

      if (!url) {
        return Response.json(
          { error: 'Missing url' },
          { status: 400 }
        );
      }

      // Fetch the image
      const imageResponse = await fetch(url);
      if (!imageResponse.ok) {
        return Response.json(
          { error: 'Failed to fetch image' },
          { status: 400 }
        );
      }

      const blob = await imageResponse.blob();
      const filename = url.split('/').pop() || `image-${Date.now()}.jpg`;

      // Upload to Vercel Blob
      const { url: blobUrl } = await put(filename, blob, {
        access: 'public',
        addRandomSuffix: true
      });

      // Track in database
      await sql`
        INSERT INTO blog_images (url, filename, size)
        VALUES (${blobUrl}, ${filename}, ${blob.size})
      `;

      return Response.json({ url: blobUrl });

    } else if (contentType.includes('multipart/form-data')) {
      // Handle file upload
      const formData = await request.formData();
      const file = formData.get('file') as File;

      if (!file) {
        return Response.json(
          { error: 'No file provided' },
          { status: 400 }
        );
      }

      // Upload to Vercel Blob
      const { url: blobUrl } = await put(file.name, file, {
        access: 'public',
        addRandomSuffix: true
      });

      // Track in database
      await sql`
        INSERT INTO blog_images (url, filename, size)
        VALUES (${blobUrl}, ${file.name}, ${file.size})
      `;

      return Response.json({ url: blobUrl });

    } else {
      return Response.json(
        { error: 'Unsupported content type. Use application/json or multipart/form-data' },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('Error uploading image:', error);
    return Response.json(
      { error: 'Upload failed', message: error.message },
      { status: 500 }
    );
  }
}
