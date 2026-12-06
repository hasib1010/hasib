import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { isContentKind, listContent, saveContent } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const kind = new URL(request.url).searchParams.get("kind") ?? "";
  if (!isContentKind(kind)) {
    return NextResponse.json({ error: "kind must be project, service, or testimonial" }, { status: 400 });
  }
  try {
    const items = await listContent(kind);
    if (!items) {
      return NextResponse.json(
        { error: "Database is not configured. Set POSTGRES_URL or DATABASE_URL." },
        { status: 503 },
      );
    }
    return NextResponse.json({ items });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Could not load content" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  try {
    const body = (await request.json()) as {
      id?: string;
      kind?: string;
      title?: string;
      slug?: string | null;
      data?: Record<string, unknown>;
      published?: boolean;
      sort_order?: number;
    };
    if (!body.kind || !isContentKind(body.kind)) {
      return NextResponse.json({ error: "kind must be project, service, or testimonial" }, { status: 400 });
    }
    const item = await saveContent({ ...body, kind: body.kind });
    return NextResponse.json({ item });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save content";
    const status = message.includes("Database is not configured") ? 503 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
