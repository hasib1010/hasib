import { absoluteUrl } from "@/lib/seo";

export const revalidate = 3600;

const agents = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot-Extended",
  "CCBot",
  "Meta-ExternalAgent",
  "Amazonbot",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",
  "MistralAI-User",
  "Bytespider",
  "GrokBot",
  "xAI",
];

export function GET() {
  const lines = [
    `# llms.txt: ${absoluteUrl("/llms.txt")}`,
    `# llms-full.txt: ${absoluteUrl("/llms-full.txt")}`,
    `# Text site for AI assistants: ${absoluteUrl("/agent")}`,
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /admin/",
    "Disallow: /api/",
    "",
  ];
  for (const agent of agents) {
    lines.push(`User-agent: ${agent}`, "Allow: /", "");
  }
  lines.push(`Sitemap: ${absoluteUrl("/sitemap.xml")}`, `Host: ${absoluteUrl("/")}`, "");
  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
