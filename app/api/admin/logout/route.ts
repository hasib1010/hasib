import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/admin";

export async function POST(request: Request) {
  const cookie = sessionCookie("", request);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(cookie.name, "", { ...cookie.options, maxAge: 0 });
  return response;
}
