import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/admin";
import { signSession } from "@/lib/session";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const email = process.env.ADMIN_EMAIL ?? "";
  const hash = process.env.ADMIN_PASSWORD_HASH ?? "";
  if (!email || !hash || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json({ error: "Admin login is not configured" }, { status: 503 });
  }
  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json({ error: "Expected a JSON body" }, { status: 400 });
  }
  const providedEmail = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";
  const emailMatches = providedEmail.length > 0 && providedEmail === email.trim().toLowerCase();
  let passwordMatches = false;
  try {
    passwordMatches = await bcrypt.compare(password, hash);
  } catch {
    passwordMatches = false;
  }
  if (!emailMatches || !passwordMatches) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }
  const token = await signSession(email.trim().toLowerCase());
  const cookie = sessionCookie(token, request);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
