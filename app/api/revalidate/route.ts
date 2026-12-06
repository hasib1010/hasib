import { revalidatePath } from 'next/cache';
import { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const paths = searchParams.getAll('path');

  if (paths.length === 0) {
    return Response.json({ error: 'No paths specified' }, { status: 400 });
  }

  try {
    for (const path of paths) {
      revalidatePath(path);
    }

    return Response.json({ revalidated: true, paths });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
