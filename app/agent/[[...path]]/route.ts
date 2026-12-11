import { agentPaths, renderHtml, resolveAgent } from "@/lib/agent/documents";

export const revalidate = 3600;

export async function generateStaticParams() {
  const paths = await agentPaths();
  return paths.map((path) => ({
    path: path === "/agent" ? [] : path.slice("/agent/".length).split("/"),
  }));
}

export async function GET(_request: Request, context: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await context.params;
  const page = await resolveAgent(path);
  if (!page) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", vary: "User-Agent" },
    });
  }
  return new Response(renderHtml(page), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
      vary: "User-Agent",
    },
  });
}
