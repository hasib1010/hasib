import { ensureAnalyticsTable, getDb } from "@/lib/db";

export type AnalyticsSnapshot = {
  configured: boolean;
  live: number;
  ranges: {
    today: { views: number; uniques: number };
    d7: { views: number; uniques: number };
    d30: { views: number; uniques: number };
  };
  topPages: { path: string; views: number; uniques: number }[];
  topCountries: { name: string; views: number }[];
  topCities: { name: string; views: number }[];
  topReferrers: { name: string; views: number }[];
};

const empty: AnalyticsSnapshot = {
  configured: false,
  live: 0,
  ranges: {
    today: { views: 0, uniques: 0 },
    d7: { views: 0, uniques: 0 },
    d30: { views: 0, uniques: 0 },
  },
  topPages: [],
  topCountries: [],
  topCities: [],
  topReferrers: [],
};

function num(value: unknown) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function dhakaTodayStart() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  return new Date(`${year}-${month}-${day}T00:00:00+06:00`).toISOString();
}

function countryName(code: string) {
  if (!code || code === "Unknown") return "Unknown";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
  } catch {
    return code;
  }
}

export async function recordPageView(input: {
  path: string;
  referrer: string | null;
  country: string | null;
  city: string | null;
  visitorId: string;
}) {
  const sql = getDb();
  if (!sql) return false;
  await ensureAnalyticsTable();
  await sql`
    INSERT INTO page_views (path, referrer, country, city, visitor_id)
    VALUES (${input.path}, ${input.referrer}, ${input.country}, ${input.city}, ${input.visitorId})
  `;
  return true;
}

export async function analyticsSnapshot(): Promise<AnalyticsSnapshot> {
  const sql = getDb();
  if (!sql) return empty;
  try {
    await ensureAnalyticsTable();
    const today = dhakaTodayStart();
    const totals = await sql`
      SELECT
        COUNT(*) FILTER (WHERE created_at >= ${today}) AS today_views,
        COUNT(DISTINCT visitor_id) FILTER (WHERE created_at >= ${today}) AS today_uniques,
        COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '7 days') AS d7_views,
        COUNT(DISTINCT visitor_id) FILTER (WHERE created_at > NOW() - INTERVAL '7 days') AS d7_uniques,
        COUNT(*) FILTER (WHERE created_at > NOW() - INTERVAL '30 days') AS d30_views,
        COUNT(DISTINCT visitor_id) FILTER (WHERE created_at > NOW() - INTERVAL '30 days') AS d30_uniques,
        COUNT(DISTINCT visitor_id) FILTER (WHERE created_at > NOW() - INTERVAL '5 minutes') AS live
      FROM page_views
    `;
    const row = (totals[0] ?? {}) as Record<string, unknown>;
    const pages = await sql`
      SELECT path, COUNT(*) AS views, COUNT(DISTINCT visitor_id) AS uniques
      FROM page_views
      WHERE created_at > NOW() - INTERVAL '30 days'
      GROUP BY path
      ORDER BY views DESC
      LIMIT 8
    `;
    const countries = await sql`
      SELECT COALESCE(NULLIF(country, ''), 'Unknown') AS name, COUNT(*) AS views
      FROM page_views
      WHERE created_at > NOW() - INTERVAL '30 days'
      GROUP BY 1
      ORDER BY views DESC
      LIMIT 8
    `;
    const cities = await sql`
      SELECT COALESCE(NULLIF(city, ''), 'Unknown') AS name, COUNT(*) AS views
      FROM page_views
      WHERE created_at > NOW() - INTERVAL '30 days'
      GROUP BY 1
      ORDER BY views DESC
      LIMIT 8
    `;
    const referrers = await sql`
      SELECT referrer AS name, COUNT(*) AS views
      FROM page_views
      WHERE created_at > NOW() - INTERVAL '30 days' AND referrer IS NOT NULL AND referrer <> ''
      GROUP BY referrer
      ORDER BY views DESC
      LIMIT 8
    `;
    return {
      configured: true,
      live: num(row.live),
      ranges: {
        today: { views: num(row.today_views), uniques: num(row.today_uniques) },
        d7: { views: num(row.d7_views), uniques: num(row.d7_uniques) },
        d30: { views: num(row.d30_views), uniques: num(row.d30_uniques) },
      },
      topPages: pages.map((item) => ({
        path: String((item as Record<string, unknown>).path),
        views: num((item as Record<string, unknown>).views),
        uniques: num((item as Record<string, unknown>).uniques),
      })),
      topCountries: countries.map((item) => ({
        name: countryName(String((item as Record<string, unknown>).name)),
        views: num((item as Record<string, unknown>).views),
      })),
      topCities: cities.map((item) => ({
        name: decodeURIComponent(String((item as Record<string, unknown>).name)),
        views: num((item as Record<string, unknown>).views),
      })),
      topReferrers: referrers.map((item) => ({
        name: String((item as Record<string, unknown>).name),
        views: num((item as Record<string, unknown>).views),
      })),
    };
  } catch (error) {
    console.error("Analytics query failed", error);
    return empty;
  }
}
