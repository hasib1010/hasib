import { revalidatePath } from "next/cache";
import { caseStudies } from "@/data/case-studies";
import { categoryLabel } from "@/data/showcase";
import { services as staticServices } from "@/data/services";
import { fiverrReviews } from "@/data/reviews";
import type { CaseStudy, Service } from "@/types";
import { ensureContentTable, getDb } from "@/lib/db";

export type ContentKind = "project" | "service" | "testimonial";

export type PublicTestimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
};

export type ContentRecord = {
  id: string;
  kind: ContentKind;
  slug: string | null;
  title: string;
  data: Record<string, unknown>;
  published: boolean;
  sort_order: number;
  updated_at: string;
};

const kinds = new Set<ContentKind>(["project", "service", "testimonial"]);

export function isContentKind(value: string): value is ContentKind {
  return kinds.has(value as ContentKind);
}

function mapRow(row: Record<string, unknown>): ContentRecord {
  const data = row.data && typeof row.data === "object" ? (row.data as Record<string, unknown>) : {};
  return {
    id: String(row.id),
    kind: String(row.kind) as ContentKind,
    slug: row.slug ? String(row.slug) : null,
    title: String(row.title ?? ""),
    data,
    published: row.published !== false,
    sort_order: Number(row.sort_order ?? 0),
    updated_at: row.updated_at instanceof Date ? row.updated_at.toISOString() : String(row.updated_at ?? ""),
  };
}

export async function listContent(kind: ContentKind) {
  const sql = getDb();
  if (!sql) return null;
  await ensureContentTable();
  const rows = await sql`
    SELECT * FROM site_content
    WHERE kind = ${kind}
    ORDER BY sort_order ASC, updated_at DESC
  `;
  return rows.map((row) => mapRow(row as Record<string, unknown>));
}

function staticTestimonials(): PublicTestimonial[] {
  return fiverrReviews.slice(0, 6).map((review, index) => ({
    id: `fiverr-${index}`,
    quote: review.text,
    author: review.reviewer,
    role: "Fiverr client",
    company: review.country,
    rating: review.rating,
  }));
}

export async function getProjects(): Promise<CaseStudy[]> {
  try {
    const rows = await listContent("project");
    if (!rows) return caseStudies;
    const byId = new Map(caseStudies.map((study) => [study.id, study]));
    const extras: CaseStudy[] = [];
    for (const row of rows) {
      if (!row.published || row.data.hidden === true) {
        byId.delete(row.id);
        continue;
      }
      const base = byId.get(row.id);
      const merged = { ...(base ?? {}), ...row.data, id: row.id } as CaseStudy;
      if (merged.category) merged.category = categoryLabel(merged.category);
      if (!merged.title || !merged.image) continue;
      if (base) byId.set(row.id, merged);
      else extras.push(merged);
    }
    return [...byId.values(), ...extras];
  } catch (error) {
    console.error("Using static projects", error);
    return caseStudies;
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    const rows = await listContent("service");
    if (!rows) return staticServices;
    const byId = new Map(staticServices.map((service) => [service.id, service]));
    const extras: Service[] = [];
    for (const row of rows) {
      if (!row.published || row.data.hidden === true) {
        byId.delete(row.id);
        continue;
      }
      const base = byId.get(row.id);
      const merged = { ...(base ?? {}), ...row.data, id: row.id } as Service;
      if (!merged.title) continue;
      if (base) byId.set(row.id, merged);
      else extras.push(merged);
    }
    return [...byId.values(), ...extras];
  } catch (error) {
    console.error("Using static services", error);
    return staticServices;
  }
}

export async function getTestimonials(): Promise<{ source: "database" | "static"; items: PublicTestimonial[] }> {
  try {
    const rows = await listContent("testimonial");
    if (!rows || rows.length === 0) return { source: "static", items: staticTestimonials() };
    const items = rows
      .filter((row) => row.published && row.data.hidden !== true)
      .map((row) => ({
        id: row.id,
        quote: String(row.data.quote ?? ""),
        author: String(row.data.author ?? row.title),
        role: String(row.data.role ?? ""),
        company: String(row.data.company ?? ""),
        rating: Number(row.data.rating ?? 5),
      }))
      .filter((item) => item.quote && item.author);
    if (!items.length) return { source: "static", items: staticTestimonials() };
    return { source: "database", items };
  } catch (error) {
    console.error("Using static testimonials", error);
    return { source: "static", items: staticTestimonials() };
  }
}

export async function saveContent(input: {
  id?: string;
  kind: ContentKind;
  title?: string;
  slug?: string | null;
  data?: Record<string, unknown>;
  published?: boolean;
  sort_order?: number;
}) {
  const sql = getDb();
  if (!sql) throw new Error("Database is not configured. Set POSTGRES_URL or DATABASE_URL.");
  await ensureContentTable();
  const data = input.data ?? {};
  const id = (input.id || String(data.id || "")).trim();
  if (!id) throw new Error("An id is required");
  const title = (input.title || String(data.title || data.author || id)).trim();
  const slug = input.slug ?? (data.slug ? String(data.slug) : id);
  const published = input.published !== false && data.hidden !== true;
  const sort = Number(input.sort_order ?? data.sort_order ?? 0);
  const rows = await sql`
    INSERT INTO site_content (id, kind, slug, title, data, published, sort_order, updated_at)
    VALUES (${id}, ${input.kind}, ${slug}, ${title}, ${JSON.stringify(data)}::jsonb, ${published}, ${sort}, NOW())
    ON CONFLICT (id) DO UPDATE SET
      kind = EXCLUDED.kind,
      slug = EXCLUDED.slug,
      title = EXCLUDED.title,
      data = EXCLUDED.data,
      published = EXCLUDED.published,
      sort_order = EXCLUDED.sort_order,
      updated_at = NOW()
    RETURNING *
  `;
  await refreshContent(input.kind, id);
  return mapRow(rows[0] as Record<string, unknown>);
}

export async function removeContent(id: string) {
  const sql = getDb();
  if (!sql) throw new Error("Database is not configured. Set POSTGRES_URL or DATABASE_URL.");
  await ensureContentTable();
  const rows = await sql`DELETE FROM site_content WHERE id = ${id} RETURNING *`;
  const row = rows[0] ? mapRow(rows[0] as Record<string, unknown>) : null;
  if (row) await refreshContent(row.kind, row.id);
  return row;
}

async function refreshContent(kind: ContentKind, id: string) {
  const paths = ["/", "/case-studies", "/sitemap.xml"];
  if (kind === "project") paths.push(`/case-studies/${id}`);
  if (kind === "service") paths.push(`/services/${id}`);
  for (const path of paths) {
    try {
      revalidatePath(path);
    } catch (error) {
      console.error("revalidatePath failed", path, error);
    }
  }
}
