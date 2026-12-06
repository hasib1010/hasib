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
