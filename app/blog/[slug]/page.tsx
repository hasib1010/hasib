import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactBlock from "@/components/ContactBlock";
import LinkList from "@/components/LinkList";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { readingMinutes, renderMarkdown } from "@/lib/markdown";
import { getPublishedPost, listPublishedPosts, relatedPosts } from "@/lib/posts";
import { blogPostingJsonLd } from "@/lib/schema";
import { linksOnPost } from "@/lib/hire";
import { pageMetadata, resolveShareImage } from "@/lib/seo";

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await listPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Post not found" };
  return pageMetadata(`/blog/${post.slug}`, {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    openGraph: {
      type: "article",
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      images: [await resolveShareImage(post.cover_image_url, post.image_alt || post.title)],
    },
  });
}

function formatDate(value: string | null) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) notFound();
  const related = await relatedPosts(post);
  const minutes = readingMinutes(post.content_md);

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <article className="container post">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/blog", label: "Notes" },
              { href: `/blog/${post.slug}`, label: post.title },
            ]}
          />
          <p className="blog-meta">
            {post.category ? <span>{post.category}</span> : null}
            {post.published_at ? <time dateTime={post.published_at}>{formatDate(post.published_at)}</time> : null}
            <span>{minutes} min read</span>
          </p>
          <h1>{post.title}</h1>
          {post.excerpt ? <p className="post__excerpt">{post.excerpt}</p> : null}
          {post.cover_image_url ? (
            <div className="post__cover">
              <Image
                src={post.cover_image_url}
                alt={post.image_alt || post.title}
                width={1200}
                height={675}
                priority
                sizes="(max-width: 800px) 92vw, 760px"
                unoptimized
              />
            </div>
          ) : null}
          <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content_md) }} />
        </article>

        <LinkList
          id="post-hire"
          title="If you are hiring"
          links={linksOnPost(post)}
        />

        {related.length ? (
          <section className="container related-posts" aria-labelledby="related-posts">
            <h2 id="related-posts">More notes</h2>
            <ul>
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={`/blog/${item.slug}`}>
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                    <span>{readingMinutes(item.content_md)} min read</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <ContactBlock title="Have a project in mind?" />
      </main>
      <SiteFooter />
    </>
  );
}
