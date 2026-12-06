import { NextRequest } from 'next/server';

export function validateBlogApiToken(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }

  const token = authHeader.substring(7);
  const expectedToken = process.env.BLOG_API_TOKEN;

  if (!expectedToken) {
    console.error('BLOG_API_TOKEN environment variable is not set');
    return false;
  }

  return token === expectedToken;
}

export function unauthorizedResponse() {
  return Response.json(
    { error: 'Unauthorized', message: 'Valid bearer token required' },
    { status: 401 }
  );
}
