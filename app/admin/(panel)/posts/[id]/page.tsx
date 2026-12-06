import PostEditor from "@/components/admin/PostEditor";

export const dynamic = "force-dynamic";

export default async function AdminPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PostEditor id={id} />;
}
