import { absoluteUrl } from "@/lib/seo";

export async function pingIndexNow(urls: string[]) {
  const key = process.env.INDEXNOW_KEY;
  if (!key || urls.length === 0) return { ok: false, skipped: true };
  const endpoint = "https://api.indexnow.org/indexnow";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "hasibventure.com",
      key,
      keyLocation: absoluteUrl(`/${key}.txt`),
      urlList: urls,
    }),
  });
  return { ok: response.ok, status: response.status };
}
