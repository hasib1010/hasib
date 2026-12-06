import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { readingMinutes } from "@/lib/markdown";
import { paginatePublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata("/blog", {
  title: "Blog",
  description:
    "Notes from Md Hasibul Hasan on building websites, mobile apps, and games, and on how a project actually runs.",
});

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; category?: string }>;
}) {
  const query = await searchParams;
  const requested = Number(query.page);
  const { posts, page, pages, total, category, categories } = await paginatePublishedPosts({
    page: Number.isFinite(requested) ? requested : 1,
    category: query.category ?? null,
  });

  const hrefFor = (nextPage: number, nextCategory = category) => {
    const params = new URLSearchParams();
    if (nextCategory) params.set("category", nextCategory);
    if (nextPage > 1) params.set("page", String(nextPage));
    const search = params.toString();
    return search ? `/blog?${search}` : "/blog";
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="page-hero blog-hero">
          <div className="container">
            <h1>Notes from the studio.</h1>
            <p>
              How a website, an app, or a game actually gets built. {total}{" "}
              {total === 1 ? "post" : "posts"}
              {category ? ` in ${category}` : ""}.
            </p>
            <nav className="blog-cats" aria-label="Categories">
              <Link href="/blog" aria-current={!category ? "page" : undefined}>
                All
              </Link>
              {categories.map((item) => (
                <Link
                  key={item}
                  href={hrefFor(1, item)}
                  aria-current={item === category ? "page" : undefined}
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="container blog-list" aria-label="Posts">
          {posts.length === 0 ? (
            <p>No posts in this category yet.</p>
          ) : (
            posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
                <div className="blog-card__media">
                  {post.cover_image_url ? (
                    <Image
                      src={post.cover_image_url}
                      alt={post.image_alt || post.title}
                      width={640}
                      height={400}
                      sizes="(max-width: 800px) 92vw, 220px"
                      unoptimized
                    />
                  ) : (
                    <span className="blog-card__placeholder" aria-hidden="true">
                      {post.category ?? "Note"}
                    </span>
                  )}
                </div>
                <div>
                  <p className="blog-meta">
                    {post.category ? <span>{post.category}</span> : null}
                    {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at)}</time> : null}
                    <span>{readingMinutes(post.content_md)} min read</span>
                  </p>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                </div>
              </Link>
            ))
          )}

          {pages > 1 ? (
            <nav className="pager" aria-label="Pagination">
              {page > 1 ? <Link href={hrefFor(page - 1)}>Previous</Link> : <span />}
              <span>
                Page {page} of {pages}
              </span>
              {page < pages ? <Link href={hrefFor(page + 1)}>Next</Link> : <span />}
            </nav>
          ) : null}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
