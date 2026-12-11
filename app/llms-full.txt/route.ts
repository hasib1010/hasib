import { llmsFullTxt } from "@/lib/agent/documents";

export const revalidate = 3600;

export async function GET() {
  return new Response(await llmsFullTxt(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
