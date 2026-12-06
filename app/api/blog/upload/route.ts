import { NextResponse } from "next/server";
import { requireBlogAuth } from "@/lib/blog-auth";
import { decodeImage, uploadImage } from "@/lib/media";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const denied = requireBlogAuth(request);
  if (denied) return denied;
  try {
    const type = request.headers.get("content-type") ?? "";
    if (type.includes("multipart/form-data")) {
      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof File)) {
        return NextResponse.json({ error: "Expected a file field named file" }, { status: 400 });
      }
      const url = await uploadImage(Buffer.from(await file.arrayBuffer()), file.type || "image/jpeg", file.name);
      return NextResponse.json({ url });
    }
    const body = (await request.json()) as { data?: string; base64?: string; filename?: string };
    const data = body.data || body.base64;
    if (!data) {
      return NextResponse.json({ error: "Send multipart file or JSON { data: base64 }" }, { status: 400 });
    }
    const decoded = decodeImage(data);
    const url = await uploadImage(decoded.bytes, decoded.contentType, body.filename);
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    const status = message.includes("BLOB_READ_WRITE_TOKEN") ? 503 : 400;
    console.error(error);
    return NextResponse.json({ error: message }, { status });
  }
}
