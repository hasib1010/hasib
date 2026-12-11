import { resolveAgent } from "@/lib/agent/documents";

export const revalidate = 3600;

export async function GET(_request: Request, context: { params: Promise<{ path?: string[] }> }) {
  const { path = [] } = await context.params;
  const page = await resolveAgent(path);
  if (!page) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", vary: "User-Agent" },
    });
  }
  return new Response(page.markdown, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
      vary: "User-Agent",
    },
  });
}
