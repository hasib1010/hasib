import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { formatDistanceToNow, format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Clock, Calendar, User, ArrowLeft, ArrowRight, Share2 } from "lucide-react";
import { profile } from "@/data/profile";

export const revalidate = 3600;

async function getPost(slug: string) {
  const posts = await sql`
    SELECT * FROM blog_posts 
    WHERE slug = ${slug} AND status = 'published'
  `;
  return posts[0];
}

async function getRelatedPosts(slug: string, category: string | null, tags: string[]) {
  if (!category && (!tags || tags.length === 0)) {
    return [];
  }

  let query = `
    SELECT * FROM blog_posts 
    WHERE slug != $1 AND status = 'published'
  `;
  const params: any[] = [slug];

  if (category) {
    query += ` AND category = $2`;
    params.push(category);
  }

  query += ` ORDER BY published_at DESC LIMIT 3`;

  const posts = await sql(query, params);
  return posts;
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    return {
      title: 'Post Not Found'
    };
  }

  return {
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt,
    keywords: post.keywords?.join(', '),
    authors: [{ name: post.author }],
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      type: 'article',
      publishedTime: post.published_at,
      authors: [post.author],
      images: post.cover_image ? [
        {
          url: post.cover_image,
          alt: post.cover_alt || post.title
        }
      ] : []
    },
    twitter: {
      card: 'summary_large_image',
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      images: post.cover_image ? [post.cover_image] : []
    }
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.slug, post.category, post.tags || []);

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: post.cover_image,
        datePublished: post.published_at,
        dateModified: post.updated_at,
        author: {
          '@type': 'Person',
          name: post.author,
          url: `https://hasibventure.com`
        },
        publisher: {
          '@type': 'Person',
          name: profile.name,
          url: 'https://hasibventure.com'
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://hasibventure.com'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://hasibventure.com/blog'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://hasibventure.com/blog/${post.slug}`
          }
        ]
      },
      ...(post.faq && post.faq.length > 0 ? [{
        '@type': 'FAQPage',
        mainEntity: post.faq.map((item: any) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }] : []),
      {
        '@type': 'Person',
        name: profile.name,
        url: 'https://hasibventure.com',
        jobTitle: profile.role,
        email: profile.email
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <SiteHeader tone="dark" />
      
      <article className="blog-post">
        <div className="container">
          <Link href="/blog" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to blog
          </Link>

          <header className="post-header">
            {post.category && (
              <span className="post-category">{post.category}</span>
            )}
            
            <h1>{post.title}</h1>
            
            <div className="post-meta">
              <span>
                <User size={16} aria-hidden="true" />
                {post.author}
              </span>
              <span>
                <Calendar size={16} aria-hidden="true" />
                {format(new Date(post.published_at), 'MMMM dd, yyyy')}
              </span>
              <span>
                <Clock size={16} aria-hidden="true" />
                {post.reading_time} min read
              </span>
            </div>

            {post.cover_image && (
              <div className="post-cover">
                <Image
                  src={post.cover_image}
                  alt={post.cover_alt || post.title}
                  width={1200}
                  height={630}
                  priority
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
          </header>

          <div className="post-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeHighlight, rehypeSlug, rehypeAutolinkHeadings]}
            >
              {post.content_markdown}
            </ReactMarkdown>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              <strong>Tags:</strong>
              {post.tags.map((tag: string) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {post.faq && post.faq.length > 0 && (
            <div className="post-faq">
              <h2>Frequently Asked Questions</h2>
              {post.faq.map((item: any, index: number) => (
                <details key={index} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          )}

          <div className="author-box">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={80}
              height={80}
              className="author-avatar"
            />
            <div>
              <h3>About {profile.shortName}</h3>
              <p>
                Full-stack developer and UI/UX designer building websites, mobile apps, 
                and games since {profile.startedYear}. Available for new projects.
              </p>
              <Link href="/#work" className="hire-cta">
                View My Work
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {relatedPosts.length > 0 && (
            <div className="related-posts">
              <h2>Related Posts</h2>
              <div className="related-grid">
                {relatedPosts.map((related: any) => (
                  <Link key={related.id} href={`/blog/${related.slug}`} className="related-card">
                    {related.cover_image && (
                      <Image
                        src={related.cover_image}
                        alt={related.title}
                        width={300}
                        height={180}
                        style={{ objectFit: "cover" }}
                      />
                    )}
                    <h3>{related.title}</h3>
                    <p>{related.excerpt}</p>
                    <span className="read-more">
                      Read more
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <SiteFooter />

      <style jsx global>{`
        .blog-post {
          min-height: 100vh;
          background: linear-gradient(to bottom, #0f1419 0%, #1a1f2e 100%);
          color: white;
          padding: 6rem 0;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          margin-bottom: 2rem;
          transition: color 0.2s;
        }

        .back-link:hover {
          color: #818cf8;
        }

        .post-header {
          margin-bottom: 3rem;
        }

        .post-category {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(99, 102, 241, 0.2);
          color: #818cf8;
          border-radius: 100px;
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .post-header h1 {
          font-size: 3.5rem;
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        .post-meta {
          display: flex;
          gap: 2rem;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.95rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .post-meta span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .post-cover {
          width: 100%;
          height: 500px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 3rem;
        }

        .post-content {
          max-width: 800px;
          margin: 0 auto 3rem;
          font-size: 1.125rem;
          line-height: 1.8;
        }

        .post-content h2 {
          font-size: 2rem;
          margin: 2.5rem 0 1rem;
        }

        .post-content h3 {
          font-size: 1.5rem;
          margin: 2rem 0 1rem;
        }

        .post-content p {
          margin-bottom: 1.5rem;
        }

        .post-content a {
          color: #818cf8;
          text-decoration: underline;
        }

        .post-content code {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-size: 0.9em;
        }

        .post-content pre {
          background: rgba(0, 0, 0, 0.3);
          padding: 1.5rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1.5rem 0;
        }

        .post-content pre code {
          background: none;
          padding: 0;
        }

        .post-content img {
          max-width: 100%;
          border-radius: 8px;
          margin: 1.5rem 0;
        }

        .post-tags {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
          padding: 1.5rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin: 2rem 0;
        }

        .post-tags strong {
          color: rgba(255, 255, 255, 0.7);
        }

        .post-tags a {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 100px;
          color: #818cf8;
          text-decoration: none;
          transition: background 0.2s;
        }

        .post-tags a:hover {
          background: rgba(99, 102, 241, 0.2);
        }

        .post-faq {
          max-width: 800px;
          margin: 3rem auto;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 16px;
        }

        .post-faq h2 {
          margin-bottom: 1.5rem;
        }

        .faq-item {
          margin-bottom: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 1rem;
        }

        .faq-item summary {
          cursor: pointer;
          font-weight: 600;
          color: white;
        }

        .faq-item p {
          margin-top: 1rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .author-box {
          display: flex;
          gap: 2rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 16px;
          margin: 3rem 0;
        }

        .author-avatar {
          border-radius: 50%;
        }

        .author-box h3 {
          margin-bottom: 0.5rem;
        }

        .author-box p {
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .hire-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: #6366f1;
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 600;
          transition: background 0.2s;
        }

        .hire-cta:hover {
          background: #4f46e5;
        }

        .related-posts {
          margin-top: 4rem;
        }

        .related-posts h2 {
          margin-bottom: 2rem;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .related-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          overflow: hidden;
          text-decoration: none;
          transition: transform 0.3s;
        }

        .related-card:hover {
          transform: translateY(-4px);
        }

        .related-card img {
          width: 100%;
          height: 180px;
        }

        .related-card h3 {
          padding: 1rem 1rem 0.5rem;
          color: white;
          font-size: 1.25rem;
        }

        .related-card p {
          padding: 0 1rem;
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .related-card .read-more {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem;
          color: #818cf8;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .post-header h1 {
            font-size: 2.5rem;
          }

          .post-meta {
            flex-direction: column;
            gap: 0.75rem;
          }

          .post-cover {
            height: 300px;
          }

          .author-box {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </>
  );
}
