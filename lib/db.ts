import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

export type Sql = NeonQueryFunction<false, false>;

let cached: Sql | null | undefined;

export function databaseUrl() {
  return process.env.POSTGRES_URL || process.env.DATABASE_URL || "";
}

export function getDb(): Sql | null {
  if (cached !== undefined) return cached;
  const url = databaseUrl();
  cached = url ? neon(url) : null;
  return cached;
}

let postsReady: Promise<void> | null = null;
let contentReady: Promise<void> | null = null;
let analyticsReady: Promise<void> | null = null;

export async function ensurePostsTable() {
  const sql = getDb();
  if (!sql) return false;
  if (!postsReady) {
    postsReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS posts (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          excerpt TEXT NOT NULL DEFAULT '',
          content_md TEXT NOT NULL DEFAULT '',
          cover_image_url TEXT,
          image_alt TEXT,
          tags TEXT[] NOT NULL DEFAULT '{}',
          category TEXT,
          meta_title TEXT,
          meta_description TEXT,
          status TEXT NOT NULL DEFAULT 'draft',
          published_at TIMESTAMPTZ,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS posts_status_published_idx
        ON posts (status, published_at DESC)
      `;
    })().catch((error) => {
      postsReady = null;
      throw error;
    });
  }
  await postsReady;
  return true;
}

export async function ensureContentTable() {
  const sql = getDb();
  if (!sql) return false;
  if (!contentReady) {
    contentReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS site_content (
          id TEXT PRIMARY KEY,
          kind TEXT NOT NULL,
          slug TEXT,
          title TEXT NOT NULL DEFAULT '',
          data JSONB NOT NULL,
          published BOOLEAN NOT NULL DEFAULT TRUE,
          sort_order INT NOT NULL DEFAULT 0,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS site_content_kind_idx
        ON site_content (kind, sort_order, updated_at DESC)
      `;
    })().catch((error) => {
      contentReady = null;
      throw error;
    });
  }
  await contentReady;
  return true;
}

export async function ensureAnalyticsTable() {
  const sql = getDb();
  if (!sql) return false;
  if (!analyticsReady) {
    analyticsReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS page_views (
          id BIGSERIAL PRIMARY KEY,
          path TEXT NOT NULL,
          referrer TEXT,
          country TEXT,
          city TEXT,
          visitor_id TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_views (created_at DESC)`;
      await sql`CREATE INDEX IF NOT EXISTS page_views_visitor_idx ON page_views (visitor_id, created_at DESC)`;
    })().catch((error) => {
      analyticsReady = null;
      throw error;
    });
  }
  await analyticsReady;
  return true;
}
