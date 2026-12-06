import { NextResponse } from "next/server";
import { requireBlogAuth } from "@/lib/blog-auth";
import { onPostChanged } from "@/lib/publish";
import { createPost, PostError, type PostInput } from "@/lib/posts";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const denied = requireBlogAuth(request);
    if (denied) return denied;
    let body: PostInput;
    try {
      body = (await request.json()) as PostInput;
    } catch {
      return NextResponse.json({ error: "Expected a JSON body" }, { status: 400 });
    }
    const post = await createPost(body);
    await onPostChanged(post);
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    if (error instanceof PostError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error(error);
    return NextResponse.json({ error: "Could not create the post" }, { status: 500 });
  }
}
