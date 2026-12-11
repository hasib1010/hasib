import { samplePosts } from "@/data/sample-posts";
import { ensurePostsTable, getDb } from "@/lib/db";
import { storeCover } from "@/lib/media";

export type PostStatus = "draft" | "published";

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  cover_image_url: string | null;
  image_alt: string | null;
  tags: string[];
  category: string | null;
  meta_title: string | null;
  meta_description: string | null;
  status: PostStatus;
  published_at: string | null;
  updated_at: string;
};

export type PostInput = {
  title?: string;
  slug?: string;
  excerpt?: string;
  content_md?: string;
  cover_image_url?: string | null;
  cover_image_base64?: string | null;
  image_alt?: string | null;
  tags?: string[] | string | null;
  category?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  status?: string | null;
};

export class PostError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const PAGE_SIZE = 6;

function iso(value: unknown) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function asTags(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      return trimmed
        .slice(1, -1)
        .split(",")
        .map((part) => part.trim().replace(/^"|"$/g, "").replace(/\\"/g, '"'))
        .filter(Boolean);
    }
    return trimmed.split(",").map((part) => part.trim()).filter(Boolean);
  }
  return [];
}

function mapRow(row: Record<string, unknown>): Post {
  const status = String(row.status) === "published" ? "published" : "draft";
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ""),
    content_md: String(row.content_md ?? ""),
    cover_image_url: row.cover_image_url ? String(row.cover_image_url) : null,
    image_alt: row.image_alt ? String(row.image_alt) : null,
    tags: asTags(row.tags),
    category: row.category ? String(row.category) : null,
    meta_title: row.meta_title ? String(row.meta_title) : null,
    meta_description: row.meta_description ? String(row.meta_description) : null,
    status,
    published_at: iso(row.published_at),
    updated_at: iso(row.updated_at) ?? new Date().toISOString(),
  };
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug;
}

function pgTextArray(values: string[]) {
  if (!values.length) return "{}";
  const escaped = values.map((value) => `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`);
  return `{${escaped.join(",")}}`;
}

function normalizeStatus(value: string | null | undefined, fallback: PostStatus = "draft"): PostStatus {
  if (!value) return fallback;
  const status = value.toLowerCase();
  if (status !== "draft" && status !== "published") {
    throw new PostError("Status must be draft or published");
  }
  return status;
}

async function publishedFromDatabase() {
  const sql = getDb();
  if (!sql) return null;
  await ensurePostsTable();
  const rows = await sql`
    SELECT * FROM posts
    WHERE status = 'published'
    ORDER BY published_at DESC NULLS LAST, updated_at DESC
  `;
  return rows.map((row) => mapRow(row as Record<string, unknown>));
}

export function isAgentAnswerPost(post: Post) {
  return post.category === "agent-answer" || post.tags.includes("agent-answer");
}

export async function listPublishedPosts(options?: { agentAnswers?: "omit" | "only" | "include" }) {
  const mode = options?.agentAnswers ?? "omit";
  const keep = (post: Post) => {
    const answer = isAgentAnswerPost(post);
    if (mode === "only") return answer;
    if (mode === "omit") return !answer;
    return true;
  };
  try {
    const rows = await publishedFromDatabase();
    if (!rows || rows.length === 0) return samplePosts.filter(keep);
    return rows.filter(keep);
  } catch (error) {
    console.error("Falling back to sample posts", error);
    return samplePosts.filter(keep);
  }
}

export async function getPublishedPost(slug: string) {
  const posts = await listPublishedPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function listPostCategories() {
  const posts = await listPublishedPosts();
  return [...new Set(posts.map((post) => post.category).filter((category): category is string => Boolean(category)))];
}

export async function paginatePublishedPosts(options: { page?: number; category?: string | null }) {
  const posts = await listPublishedPosts();
  const category = options.category?.trim() || null;
  const filtered = category ? posts.filter((post) => post.category === category) : posts;
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, options.page || 1), pages);
  const start = (page - 1) * PAGE_SIZE;
  return {
    posts: filtered.slice(start, start + PAGE_SIZE),
    page,
    pages,
    total: filtered.length,
    category,
    categories: [...new Set(posts.map((post) => post.category).filter(Boolean))] as string[],
    pageSize: PAGE_SIZE,
  };
}

export async function relatedPosts(post: Post, limit = 3) {
  const posts = await listPublishedPosts();
  const others = posts.filter((item) => item.slug !== post.slug);
  const same = others.filter((item) => item.category && item.category === post.category);
  const rest = others.filter((item) => !same.includes(item));
  return [...same, ...rest].slice(0, limit);
}

export async function listAllPosts() {
  const sql = getDb();
  if (!sql) throw new PostError("Database is not configured. Set POSTGRES_URL or DATABASE_URL.", 503);
  await ensurePostsTable();
  const rows = await sql`SELECT * FROM posts ORDER BY updated_at DESC`;
  return rows.map((row) => mapRow(row as Record<string, unknown>));
}

export async function getPostById(id: string) {
  const sql = getDb();
  if (!sql) throw new PostError("Database is not configured. Set POSTGRES_URL or DATABASE_URL.", 503);
  await ensurePostsTable();
  const rows = await sql`SELECT * FROM posts WHERE id = ${id} LIMIT 1`;
  const row = rows[0];
  return row ? mapRow(row as Record<string, unknown>) : null;
}

async function slugTaken(slug: string, exceptId?: string) {
  const sql = getDb();
  if (!sql) return false;
  const rows = exceptId
    ? await sql`SELECT id FROM posts WHERE slug = ${slug} AND id <> ${exceptId} LIMIT 1`
    : await sql`SELECT id FROM posts WHERE slug = ${slug} LIMIT 1`;
  return rows.length > 0;
}

async function resolveCover(input: PostInput, current?: string | null) {
  if (input.cover_image_base64 || input.cover_image_url) {
    return storeCover({ url: input.cover_image_url, base64: input.cover_image_base64 });
  }
  if (input.cover_image_url === null) return null;
  return current ?? null;
}

export async function createPost(input: PostInput) {
  const sql = getDb();
  if (!sql) throw new PostError("Database is not configured. Set POSTGRES_URL or DATABASE_URL.", 503);
  await ensurePostsTable();
  const title = input.title?.trim();
  if (!title) throw new PostError("Title is required");
  const slug = slugify(input.slug?.trim() || title);
  if (!slug) throw new PostError("Slug is required");
  if (await slugTaken(slug)) throw new PostError("A post with that slug already exists", 409);
  const status = normalizeStatus(input.status, "draft");
  const content = input.content_md ?? "";
  if (status === "published" && !content.trim()) throw new PostError("Published posts need content_md");
  const cover = await resolveCover(input, null);
  const id = crypto.randomUUID();
  const publishedAt = status === "published" ? new Date().toISOString() : null;
  const tags = pgTextArray(asTags(input.tags));
  const rows = await sql`
    INSERT INTO posts (
      id, slug, title, excerpt, content_md, cover_image_url, image_alt, tags,
      category, meta_title, meta_description, status, published_at, updated_at
    ) VALUES (
      ${id},
      ${slug},
      ${title},
      ${input.excerpt?.trim() ?? ""},
      ${content},
      ${cover},
      ${input.image_alt?.trim() || null},
      ${tags}::text[],
      ${input.category?.trim() || null},
      ${input.meta_title?.trim() || null},
      ${input.meta_description?.trim() || null},
      ${status},
      ${publishedAt},
      NOW()
    )
    RETURNING *
  `;
  return mapRow(rows[0] as Record<string, unknown>);
}

export async function updatePost(id: string, input: PostInput) {
  const sql = getDb();
  if (!sql) throw new PostError("Database is not configured. Set POSTGRES_URL or DATABASE_URL.", 503);
  const current = await getPostById(id);
  if (!current) throw new PostError("Post not found", 404);
  const title = input.title !== undefined ? input.title.trim() : current.title;
  if (!title) throw new PostError("Title is required");
  const slug = slugify(input.slug !== undefined ? input.slug : current.slug);
  if (!slug) throw new PostError("Slug is required");
  if (await slugTaken(slug, id)) throw new PostError("A post with that slug already exists", 409);
  const status = input.status !== undefined ? normalizeStatus(input.status) : current.status;
  const content = input.content_md !== undefined ? input.content_md : current.content_md;
  if (status === "published" && !content.trim()) throw new PostError("Published posts need content_md");
  const cover = await resolveCover(input, current.cover_image_url);
  const tags = pgTextArray(input.tags !== undefined ? asTags(input.tags) : current.tags);
  const publishedAt =
    status === "published" ? current.published_at ?? new Date().toISOString() : current.published_at;
  const rows = await sql`
    UPDATE posts SET
      slug = ${slug},
      title = ${title},
      excerpt = ${input.excerpt !== undefined ? input.excerpt.trim() : current.excerpt},
      content_md = ${content},
      cover_image_url = ${cover},
      image_alt = ${input.image_alt !== undefined ? input.image_alt?.trim() || null : current.image_alt},
      tags = ${tags}::text[],
      category = ${input.category !== undefined ? input.category?.trim() || null : current.category},
      meta_title = ${input.meta_title !== undefined ? input.meta_title?.trim() || null : current.meta_title},
      meta_description = ${
        input.meta_description !== undefined ? input.meta_description?.trim() || null : current.meta_description
      },
      status = ${status},
      published_at = ${publishedAt},
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `;
  return { previousSlug: current.slug, post: mapRow(rows[0] as Record<string, unknown>) };
}

export async function deletePost(id: string) {
  const sql = getDb();
  if (!sql) throw new PostError("Database is not configured. Set POSTGRES_URL or DATABASE_URL.", 503);
  await ensurePostsTable();
  const rows = await sql`DELETE FROM posts WHERE id = ${id} RETURNING *`;
  if (!rows[0]) throw new PostError("Post not found", 404);
  return mapRow(rows[0] as Record<string, unknown>);
}
