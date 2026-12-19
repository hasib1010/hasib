import { Pool, type PoolConfig } from "pg";

export type SqlRow = Record<string, unknown>;

export type Sql = {
  (strings: TemplateStringsArray, ...values: unknown[]): Promise<SqlRow[]>;
};

type PgGlobal = typeof globalThis & {
  __pgPool?: Pool;
};

const globalForPg = globalThis as PgGlobal;

let cached: Sql | null | undefined;

export function databaseUrl() {
  return process.env.POSTGRES_URL || process.env.DATABASE_URL || "";
}

function isLocalHost(hostname: string) {
  const host = hostname.replace(/^\[|\]$/g, "").toLowerCase();
  return (
    host === "" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host.startsWith("/")
  );
}

function sslModeFromUrl(url: URL) {
  return (url.searchParams.get("sslmode") || "").trim().toLowerCase();
}

function shouldUseSsl(hostname: string, sslmode: string) {
  if (sslmode === "disable") return false;
  if (sslmode) return true;
  return !isLocalHost(hostname);
}

function stripSslQueryParams(url: URL) {
  url.searchParams.delete("sslmode");
  url.searchParams.delete("ssl");
  url.searchParams.delete("uselibpqcompat");
}

function poolConfigFromUrl(connectionString: string): PoolConfig {
  const shared: PoolConfig = {
    max: 5,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 10000,
  };

  try {
    const url = new URL(connectionString);
    const hostname = url.searchParams.get("host") || url.hostname;
    const sslmode = sslModeFromUrl(url);
    const useSsl = shouldUseSsl(hostname, sslmode);
    stripSslQueryParams(url);

    return {
      ...shared,
      connectionString: url.toString(),
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    };
  } catch {
    const sslmodeMatch = connectionString.match(/[?&]sslmode=([^&]*)/i);
    const sslmode = (sslmodeMatch?.[1] || "").trim().toLowerCase();
    const local = /localhost|127\.0\.0\.1|::1/i.test(connectionString);
    const useSsl = sslmode === "disable" ? false : Boolean(sslmode) || !local;
    const cleaned = connectionString
      .replace(/([?&])sslmode=[^&]*/gi, "$1")
      .replace(/([?&])uselibpqcompat=[^&]*/gi, "$1")
      .replace(/([?&])ssl=[^&]*/gi, "$1")
      .replace(/[?&]$/, "")
      .replace(/\?&/, "?")
      .replace(/&&+/g, "&");

    return {
      ...shared,
      connectionString: cleaned,
      ssl: useSsl ? { rejectUnauthorized: false } : false,
    };
  }
}

function compileTaggedQuery(strings: TemplateStringsArray, values: unknown[]) {
  let text = "";
  const params: unknown[] = [];

  for (let i = 0; i < strings.length; i++) {
    text += strings[i];
    if (i < values.length) {
      params.push(values[i] === undefined ? null : values[i]);
      text += `$${params.length}`;
    }
  }

  return { text, params };
}

function getPool(connectionString: string) {
  if (!globalForPg.__pgPool) {
    const pool = new Pool(poolConfigFromUrl(connectionString));
    pool.on("error", (error) => {
      console.error("Unexpected PostgreSQL pool error", error);
    });
    globalForPg.__pgPool = pool;
  }
  return globalForPg.__pgPool;
}

function createSql(connectionString: string): Sql {
  const pool = getPool(connectionString);
  return async (strings, ...values) => {
    const { text, params } = compileTaggedQuery(strings, values);
    const result = await pool.query<SqlRow>(text, params);
    return result.rows;
  };
}

export function getDb(): Sql | null {
  if (cached !== undefined) return cached;
  const url = databaseUrl();
  cached = url ? createSql(url) : null;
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
