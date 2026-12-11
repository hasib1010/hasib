// User-Agent routing for the text site. Search-engine crawlers are never rewritten.

const SEARCH_ENGINE = /Googlebot|Google-InspectionTool|AdsBot-Google|Mediapartners-Google|Bingbot|bingbot|msnbot/i;

// Applebot is a search crawler. Applebot-Extended is the AI training token.
const APPLE_SEARCH = /Applebot(?!-Extended)/i;

const AGENT_TOKENS = [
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
  "Grok-Bot",
  "xAI",
];

export function isAiAgent(userAgent: string | null) {
  const ua = userAgent ?? "";
  if (!ua) return false;
  if (SEARCH_ENGINE.test(ua) || APPLE_SEARCH.test(ua)) return false;
  const haystack = ua.toLowerCase();
  if (AGENT_TOKENS.some((token) => haystack.includes(token.toLowerCase()))) return true;
  return /(?:^|[^a-z])grok(?:[^a-z]|$)/i.test(ua);
}

/** Human paths that have a text twin. Null means leave the request alone. */
export function agentDestination(pathname: string) {
  if (pathname !== "/" && /\.[a-z0-9]{2,8}$/i.test(pathname)) return null;
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/agent")
  ) {
    return null;
  }
  if (
    pathname === "/" ||
    pathname === "/case-studies" ||
    pathname.startsWith("/case-studies/") ||
    pathname === "/blog" ||
    pathname.startsWith("/blog/") ||
    pathname === "/services" ||
    pathname.startsWith("/services/") ||
    pathname === "/hire" ||
    pathname.startsWith("/hire/")
  ) {
    return pathname === "/" ? "/agent" : `/agent${pathname}`;
  }
  return null;
}

export function markdownPath(humanPath: string) {
  if (humanPath === "/") return "/agent-md";
  if (humanPath === "/hire" || humanPath.startsWith("/hire/")) return `/agent-md${humanPath}`;
  if (
    humanPath === "/case-studies" ||
    humanPath.startsWith("/case-studies/") ||
    humanPath === "/blog" ||
    humanPath.startsWith("/blog/") ||
    humanPath.startsWith("/services/")
  ) {
    return `/agent-md${humanPath}`;
  }
  return null;
}
