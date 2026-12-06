import { NextResponse } from "next/server";
import { recordPageView } from "@/lib/analytics";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const visitorPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function headerValue(request: Request, name: string) {
  const value = request.headers.get(name);
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function POST(request: Request) {
  const dnt = request.headers.get("dnt") ?? request.headers.get("sec-gpc");
  if (dnt === "1") return NextResponse.json({ ok: true, stored: false });
  let body: { path?: string; referrer?: string | null; visitorId?: string };
  try {
    body = (await request.json()) as { path?: string; referrer?: string | null; visitorId?: string };
  } catch {
    return NextResponse.json({ error: "Expected JSON" }, { status: 400 });
  }
  const path = body.path?.split("?")[0] ?? "";
  if (!path.startsWith("/") || path.startsWith("/admin") || path.startsWith("/api") || path.length > 300) {
    return NextResponse.json({ ok: true, stored: false });
  }
  if (!body.visitorId || !visitorPattern.test(body.visitorId)) {
    return NextResponse.json({ error: "visitorId must be a UUID" }, { status: 400 });
  }
  let referrer: string | null = null;
  if (body.referrer) {
    try {
      const host = new URL(body.referrer).host;
      const self = new URL(request.url).host;
      if (host && host !== self && host !== "hasibventure.com") referrer = host.slice(0, 200);
    } catch {
      referrer = null;
    }
  }
  try {
    const stored = await recordPageView({
      path,
      referrer,
      country: headerValue(request, "x-vercel-ip-country"),
      city: headerValue(request, "x-vercel-ip-city"),
      visitorId: body.visitorId,
    });
    return NextResponse.json({ ok: true, stored });
  } catch (error) {
    console.error("page view", error);
    return NextResponse.json({ ok: true, stored: false });
  }
}
