import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { analyticsSnapshot } from "@/lib/analytics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;
  const snapshot = await analyticsSnapshot();
  return NextResponse.json(snapshot);
}
