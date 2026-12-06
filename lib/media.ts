import { put } from "@vercel/blob";

const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

function token() {
  const value = process.env.BLOB_READ_WRITE_TOKEN;
  if (!value) {
    throw new Error("BLOB_READ_WRITE_TOKEN is not set");
  }
  return value;
}

function extension(contentType: string, filename?: string) {
  const fromType = TYPES[contentType.split(";")[0].trim().toLowerCase()];
  if (fromType) return fromType;
  const fromName = filename?.split(".").pop()?.toLowerCase();
  if (fromName && ["jpg", "jpeg", "png", "webp", "gif", "avif"].includes(fromName)) {
    return fromName === "jpeg" ? "jpg" : fromName;
  }
  return "jpg";
}

export async function uploadImage(bytes: Buffer, contentType: string, filename?: string) {
  const type = contentType.split(";")[0].trim().toLowerCase() || "image/jpeg";
  if (!type.startsWith("image/")) {
    throw new Error("Only image uploads are accepted");
  }
  if (bytes.byteLength > 8 * 1024 * 1024) {
    throw new Error("Images must be 8 MB or smaller");
  }
  const blob = await put(`blog/${crypto.randomUUID()}.${extension(type, filename)}`, bytes, {
    access: "public",
    contentType: type,
    token: token(),
  });
  return blob.url;
}

export function decodeImage(input: string) {
  const match = input.match(/^data:([^;,]+);base64,([\s\S]+)$/);
  const contentType = match?.[1] || "image/jpeg";
  const data = (match?.[2] || input).replace(/\s/g, "");
  return { bytes: Buffer.from(data, "base64"), contentType };
}

export async function storeCover(options: { url?: string | null; base64?: string | null }) {
  if (options.base64) {
    const decoded = decodeImage(options.base64);
    return uploadImage(decoded.bytes, decoded.contentType);
  }
  const url = options.url?.trim();
  if (!url) return null;
  if (url.startsWith("data:")) {
    const decoded = decodeImage(url);
    return uploadImage(decoded.bytes, decoded.contentType);
  }
  if (!/^https?:\/\//i.test(url)) {
    throw new Error("Cover image must be an http(s) URL or a base64 image");
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) return url;
  try {
    const response = await fetch(url);
    if (!response.ok) return url;
    const contentType = response.headers.get("content-type") || "image/jpeg";
    const bytes = Buffer.from(await response.arrayBuffer());
    return await uploadImage(bytes, contentType, url);
  } catch (error) {
    if (error instanceof Error && error.message.includes("BLOB_READ_WRITE_TOKEN")) throw error;
    return url;
  }
}
