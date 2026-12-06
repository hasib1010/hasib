import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { readSession, SESSION_COOKIE } from "./lib/session";

export async function middleware(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY;
  if (key && request.nextUrl.pathname === `/${key}.txt`) {
    return new NextResponse(key, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=3600",
      },
    });
  }

  const { pathname } = request.nextUrl;
  const session = await readSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }
  if (pathname === "/admin/login" && session) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  // Vercel compiles this file as its own function. The Node.js runtime can load
  // the session helper; the default Edge runtime rejects that import.
  runtime: "nodejs",
  matcher: ["/((?!_next/static|_next/image|assets/|work/|brand/).*)"],
};
