import { NextResponse } from "next/server";
import { requireBlogAuth } from "@/lib/blog-auth";
import { onPostChanged } from "@/lib/publish";
import { deletePost, PostError, updatePost, type PostInput } from "@/lib/posts";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: Request, context: Context) {
  const denied = requireBlogAuth(request);
  if (denied) return denied;
  const { id } = await context.params;
  let body: PostInput;
  try {
    body = (await request.json()) as PostInput;
  } catch {
    return NextResponse.json({ error: "Expected a JSON body" }, { status: 400 });
  }
  try {
    const { post, previousSlug } = await updatePost(id, body);
    await onPostChanged(post, previousSlug);
    return NextResponse.json({ post });
  } catch (error) {
    if (error instanceof PostError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error(error);
    return NextResponse.json({ error: "Could not update the post" }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: Context) {
  const denied = requireBlogAuth(request);
  if (denied) return denied;
  const { id } = await context.params;
  try {
    const post = await deletePost(id);
    await onPostChanged(null, post.slug);
    return NextResponse.json({ ok: true, id: post.id });
  } catch (error) {
    if (error instanceof PostError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error(error);
    return NextResponse.json({ error: "Could not delete the post" }, { status: 500 });
  }
}
