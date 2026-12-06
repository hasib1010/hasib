import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { removeContent } from "@/lib/content";

export const runtime = "nodejs";

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const { id } = await context.params;
  try {
    const item = await removeContent(id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete content";
    const status = message.includes("Database is not configured") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
