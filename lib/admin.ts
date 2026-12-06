import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { readSession, SESSION_COOKIE } from "@/lib/session";

export async function requireAdmin() {
  const jar = await cookies();
  const session = await readSession(jar.get(SESSION_COOKIE)?.value);
  if (!session) {
    return { session: null, error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { session, error: null };
}

export function sessionCookie(token: string, request: Request) {
  const forwarded = request.headers.get("x-forwarded-proto");
  const secure = forwarded ? forwarded.split(",")[0].trim() === "https" : new URL(request.url).protocol === "https:";
  return {
    name: SESSION_COOKIE,
    value: token,
    options: {
      httpOnly: true,
      secure,
      sameSite: "lax" as const,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    },
  };
}
