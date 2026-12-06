-- Site content edited from /admin, and first-party page views.
-- Apply with: psql "$POSTGRES_URL" -f db/migrations/002_admin.sql

CREATE TABLE IF NOT EXISTS site_content (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  slug TEXT,
  title TEXT NOT NULL DEFAULT '',
  data JSONB NOT NULL,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS site_content_kind_idx ON site_content (kind, sort_order, updated_at DESC);

CREATE TABLE IF NOT EXISTS page_views (
  id BIGSERIAL PRIMARY KEY,
  path TEXT NOT NULL,
  referrer TEXT,
  country TEXT,
  city TEXT,
  visitor_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS page_views_created_idx ON page_views (created_at DESC);
CREATE INDEX IF NOT EXISTS page_views_visitor_idx ON page_views (visitor_id, created_at DESC);
