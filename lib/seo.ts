import type { Metadata } from "next";

export const SITE_URL = "https://hasibventure.com";

export function absoluteUrl(path = "/") {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** Page-specific title, description, and a canonical URL for this path only. */
export function pageMetadata(path: string, metadata: Metadata = {}): Metadata {
  const url = absoluteUrl(path);
  const { openGraph, alternates, ...rest } = metadata;
  return {
    ...rest,
    alternates: {
      ...alternates,
      canonical: url,
    },
    openGraph: {
      siteName: "Hasib Venture",
      type: "website",
      ...openGraph,
      url,
    },
  };
}
