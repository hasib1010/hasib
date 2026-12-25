import { agentDestination, isAiAgent } from "./lib/agent/bots";
import { readSession, SESSION_COOKIE } from "./lib/session";

function cookieValue(request: Request, name: string) {
  const jar = (request as Request & { cookies?: { get?: (key: string) => { value?: string } | undefined } })
    .cookies;
  const fromRequest = jar?.get?.(name)?.value;
  if (fromRequest) return fromRequest;
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

function continueRequest(varyUserAgent = false) {
  const headers = new Headers();
  headers.set("x-middleware-next", "1");
  if (varyUserAgent) headers.set("vary", "User-Agent");
  return new Response(null, { headers });
}

function rewriteToAgent(request: Request, dest: string) {
  const url = new URL(request.url);
  const headers = new Headers();
  headers.set("vary", "User-Agent");
  headers.set("x-middleware-rewrite", new URL(`${dest}${url.search}`, request.url).toString());
  return new Response(null, { headers });
}

export async function middleware(request: Request) {
  const url = new URL(request.url);
  const key = process.env.INDEXNOW_KEY;
  if (key && url.pathname === `/${key}.txt`) {
    return new Response(key, {
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "public, max-age=3600",
      },
    });
  }

  const { pathname } = url;
  const retiredAnswers: Record<string, string> = {
    "/agent/answers/can-i-hire-hasib-on-fiverr": "/agent/answers/how-do-i-start-a-project-with-hasib",
    "/agent/answers/can-i-hire-hasib-on-upwork": "/agent/answers/can-i-hire-hasib-directly",
    "/agent/answers/can-i-hire-hasib-on-toptal": "/agent/answers/where-can-i-read-hasibs-background",
  };
  if (retiredAnswers[pathname]) {
    return Response.redirect(new URL(retiredAnswers[pathname], request.url), 308);
  }
  const session = await readSession(cookieValue(request, SESSION_COOKIE));
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!session) {
      const login = new URL("/admin/login", request.url);
      login.searchParams.set("next", pathname);
      return Response.redirect(login, 307);
    }
  }
  if (pathname === "/admin/login" && session) {
    return Response.redirect(new URL("/admin", request.url), 307);
  }

  const dest = agentDestination(pathname);
  if (dest) {
    if (isAiAgent(request.headers.get("user-agent"))) return rewriteToAgent(request, dest);
    return continueRequest(true);
  }
  return continueRequest();
}

export const config = {
  // Plain Web Response, with no next/server import. Vercel compiles this file
  // as its own function, and next/server crashes there (__dirname / missing module).
  matcher: ["/((?!_next/static|_next/image|assets/|work/|brand/).*)"],
};
