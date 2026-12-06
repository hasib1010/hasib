import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY;
  if (key && request.nextUrl.pathname === `/${key}.txt`) {
    return new NextResponse(key, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=3600",
      },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|assets/|work/|brand/).*)"],
};
