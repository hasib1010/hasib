import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { onPostChanged } from "@/lib/publish";
import { createPost, listAllPosts, PostError, type PostInput } from "@/lib/posts";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const posts = await listAllPosts();
    return NextResponse.json({ posts });
  } catch (error) {
    const message = error instanceof PostError ? error.message : "Could not load posts";
    const status = error instanceof PostError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const body = (await request.json()) as PostInput;
    const post = await createPost(body);
    await onPostChanged(post);
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    const message = error instanceof PostError ? error.message : "Could not create the post";
    const status = error instanceof PostError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
