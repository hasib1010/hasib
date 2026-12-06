import Link from "next/link";
import Image from "next/image";
import { sql } from "@/lib/db";
import { formatDistanceToNow } from "date-fns";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Clock, Calendar, ArrowRight, Search } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

async function getBlogPosts() {
  const posts = await sql`
    SELECT * FROM blog_posts 
    WHERE status = 'published' 
    ORDER BY published_at DESC 
    LIMIT 50
  `;
  return posts;
}

async function getCategories() {
  const categories = await sql`
    SELECT DISTINCT category, COUNT(*) as count
    FROM blog_posts
    WHERE status = 'published' AND category IS NOT NULL
    GROUP BY category
    ORDER BY count DESC
  `;
  return categories;
}

async function getTags() {
  const tags = await sql`
    SELECT unnest(tags) as tag, COUNT(*) as count
    FROM blog_posts
    WHERE status = 'published'
    GROUP BY tag
    ORDER BY count DESC
    LIMIT 20
  `;
  return tags;
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const categories = await getCategories();
  const tags = await getTags();

  return (
    <>
      <SiteHeader tone="dark" />
      <main className="blog-page">
        <section className="blog-hero">
          <div className="container">
            <h1>Blog</h1>
            <p>Web development, mobile apps, games, and software engineering insights.</p>
          </div>
        </section>

        <div className="container blog-layout">
          <aside className="blog-sidebar">
            <div className="sidebar-section">
              <h3>Categories</h3>
              <ul className="category-list">
                {categories.map((cat: any) => (
                  <li key={cat.category}>
                    <Link href={`/blog?category=${encodeURIComponent(cat.category)}`}>
                      {cat.category}
                      <span>({cat.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar-section">
              <h3>Popular Tags</h3>
              <ul className="tag-list">
                {tags.map((tag: any) => (
                  <li key={tag.tag}>
                    <Link href={`/blog?tag=${encodeURIComponent(tag.tag)}`}>
                      #{tag.tag}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="blog-content">
            <div className="blog-search">
              <Search aria-hidden="true" />
              <input
                type="search"
                placeholder="Search posts..."
                aria-label="Search blog posts"
              />
            </div>

            <div className="blog-grid">
              {posts.map((post: any) => (
                <article key={post.id} className="blog-card">
                  {post.cover_image && (
                    <Link href={`/blog/${post.slug}`} className="blog-card__image">
                      <Image
                        src={post.cover_image}
                        alt={post.cover_alt || post.title}
                        width={400}
                        height={240}
                        style={{ objectFit: "cover" }}
                      />
                    </Link>
                  )}
                  
                  <div className="blog-card__content">
                    {post.category && (
                      <span className="blog-card__category">{post.category}</span>
                    )}
                    
                    <h2>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    
                    <div className="blog-card__meta">
                      <span>
                        <Calendar size={14} aria-hidden="true" />
                        {formatDistanceToNow(new Date(post.published_at), { addSuffix: true })}
                      </span>
                      <span>
                        <Clock size={14} aria-hidden="true" />
                        {post.reading_time} min read
                      </span>
                    </div>
                    
                    <Link href={`/blog/${post.slug}`} className="blog-card__link">
                      Read more
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {posts.length === 0 && (
              <div className="blog-empty">
                <p>No posts published yet. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
      
      <style jsx>{`
        .blog-page {
          min-height: 100vh;
          background: linear-gradient(to bottom, #0f1419 0%, #1a1f2e 100%);
          color: white;
        }

        .blog-hero {
          padding: 6rem 0 3rem;
          text-align: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .blog-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .blog-hero p {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.7);
          max-width: 600px;
          margin: 0 auto;
        }

        .blog-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 4rem;
          padding: 4rem 0;
        }

        .blog-sidebar {
          position: sticky;
          top: 2rem;
          height: fit-content;
        }

        .sidebar-section {
          margin-bottom: 2.5rem;
        }

        .sidebar-section h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: white;
        }

        .category-list,
        .tag-list {
          list-style: none;
          padding: 0;
        }

        .category-list li,
        .tag-list li {
          margin-bottom: 0.75rem;
        }

        .category-list a,
        .tag-list a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .category-list a:hover,
        .tag-list a:hover {
          color: #6366f1;
        }

        .category-list span {
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.875rem;
        }

        .blog-search {
          position: relative;
          margin-bottom: 2rem;
        }

        .blog-search svg {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.4);
        }

        .blog-search input {
          width: 100%;
          padding: 0.875rem 1rem 0.875rem 3rem;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 1rem;
        }

        .blog-search input::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .blog-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .blog-card__image {
          display: block;
          width: 100%;
          height: 240px;
          overflow: hidden;
        }

        .blog-card__content {
          padding: 1.5rem;
        }

        .blog-card__category {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: rgba(99, 102, 241, 0.2);
          color: #818cf8;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          margin-bottom: 0.75rem;
        }

        .blog-card h2 {
          font-size: 1.5rem;
          margin-bottom: 0.75rem;
          line-height: 1.3;
        }

        .blog-card h2 a {
          color: white;
          text-decoration: none;
        }

        .blog-card h2 a:hover {
          color: #818cf8;
        }

        .blog-card__excerpt {
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .blog-card__meta {
          display: flex;
          gap: 1.5rem;
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.875rem;
          margin-bottom: 1rem;
        }

        .blog-card__meta span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .blog-card__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #818cf8;
          text-decoration: none;
          font-weight: 600;
          transition: gap 0.2s;
        }

        .blog-card__link:hover {
          gap: 0.75rem;
        }

        .blog-empty {
          text-align: center;
          padding: 4rem 0;
          color: rgba(255, 255, 255, 0.5);
        }

        @media (max-width: 1024px) {
          .blog-layout {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .blog-sidebar {
            position: static;
          }
        }

        @media (max-width: 640px) {
          .blog-hero h1 {
            font-size: 2.5rem;
          }

          .blog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
