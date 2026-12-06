import ContentManager from "@/components/admin/ContentManager";
import type { ContentKind } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const { kind } = await searchParams;
  const safe: ContentKind = kind === "service" || kind === "testimonial" ? kind : "project";
  return <ContentManager kind={safe} />;
}
