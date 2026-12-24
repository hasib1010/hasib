import type { Metadata } from "next";
import { markdownPath } from "@/lib/agent/bots";

export const SITE_URL = "https://hasibventure.com";

export const OG_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Md Hasibul Hasan, websites, bookings and shops for business owners",
};

export function absoluteUrl(path = "/") {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  if (path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

/** An absolute share image. Missing sources fall back to the site card. */
export function shareImage(src?: string | null, alt?: string | null) {
  const url = src?.trim();
  if (!url) return OG_IMAGE;
  return {
    url: absoluteUrl(url),
    alt: alt?.trim() || OG_IMAGE.alt,
  };
}

function imageType(url: string) {
  const path = url.split("?")[0].toLowerCase();
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
  if (path.endsWith(".webp")) return "image/webp";
  if (path.endsWith(".gif")) return "image/gif";
  return undefined;
}

function parseImageSize(buf: Buffer) {
  if (buf.length >= 24 && buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
      }
      if (offset + 4 > buf.length) break;
      const length = buf.readUInt16BE(offset + 2);
      if (length < 2) break;
      offset += 2 + length;
    }
  }
  if (buf.length >= 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const kind = buf.toString("ascii", 12, 16);
    if (kind === "VP8X") {
      return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    }
    if (kind === "VP8 ") {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
  }
  return null;
}

async function bytesFrom(url: string) {
  if (url.startsWith(`${SITE_URL}/`)) {
    const relative = decodeURIComponent(url.slice(SITE_URL.length).split("?")[0]).replace(/^\/+/, "");
    if (!relative || relative.includes("..")) return null;
    try {
      const { readFile } = await import("node:fs/promises");
      const { join } = await import("node:path");
      return await readFile(join(process.cwd(), "public", relative));
    } catch {
      // Production functions do not always have public/ on disk. The file is still on the site.
    }
  }
  const host = new URL(url).hostname;
  const ownHost = host === "hasibventure.com" || host === "www.hasibventure.com";
  const blobHost = host === "public.blob.vercel-storage.com" || host.endsWith(".public.blob.vercel-storage.com");
  if (!ownHost && !blobHost) return null;
  const response = await fetch(url);
  if (!response.ok) return null;
  return Buffer.from(await response.arrayBuffer());
}

async function readImageSize(url: string) {
  try {
    const bytes = await bytesFrom(url);
    if (!bytes) return null;
    return parseImageSize(bytes);
  } catch {
    return null;
  }
}

/** Absolute share image, with real pixel size when the file can be read. */
export async function resolveShareImage(src?: string | null, alt?: string | null) {
  const image = shareImage(src, alt);
  if (image.url === OG_IMAGE.url) return OG_IMAGE;
  const size = await readImageSize(image.url);
  return {
    ...image,
    ...(imageType(image.url) ? { type: imageType(image.url) } : {}),
    ...(size ?? {}),
  };
}

/** Page-specific title, description, and a canonical URL for this path only. */
export function pageMetadata(path: string, metadata: Metadata = {}): Metadata {
  const url = absoluteUrl(path);
  const { openGraph, alternates, ...rest } = metadata;
  const markdown = markdownPath(path);
  const types = {
    ...(alternates?.types ?? {}),
    ...(markdown ? { "text/markdown": absoluteUrl(markdown) } : {}),
  };
  return {
    ...rest,
    alternates: {
      ...alternates,
      canonical: url,
      ...(Object.keys(types).length ? { types } : {}),
    },
    openGraph: {
      siteName: "Hasib Venture",
      type: "website",
      locale: "en_US",
      ...openGraph,
      url,
      images: openGraph?.images ?? [OG_IMAGE],
    },
  };
}
