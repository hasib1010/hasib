import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { onPostChanged } from "@/lib/publish";
import { deletePost, getPostById, PostError, updatePost, type PostInput } from "@/lib/posts";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: Context) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { id } = await context.params;
  try {
    const post = await getPostById(id);
    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof PostError ? error.message : "Could not load the post";
    const status = error instanceof PostError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function PUT(request: Request, context: Context) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { id } = await context.params;
  try {
    const body = (await request.json()) as PostInput;
    const { post, previousSlug } = await updatePost(id, body);
    await onPostChanged(post, previousSlug);
    return NextResponse.json({ post });
  } catch (error) {
    const message = error instanceof PostError ? error.message : "Could not update the post";
    const status = error instanceof PostError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(_request: Request, context: Context) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { id } = await context.params;
  try {
    const post = await deletePost(id);
    await onPostChanged(null, post.slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof PostError ? error.message : "Could not delete the post";
    const status = error instanceof PostError ? error.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
