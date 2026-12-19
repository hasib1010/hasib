"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Post } from "@/lib/posts";

export default function PostList() {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState("");

  async function load() {
    const response = await fetch("/api/admin/posts", { cache: "no-store" });
    const body = (await response.json()) as { posts?: Post[]; error?: string };
    if (!response.ok) {
      setError(body.error || "Could not load posts");
      setPosts([]);
      return;
    }
    setPosts(body.posts ?? []);
  }

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/posts", { cache: "no-store" })
      .then(async (response) => {
        const body = (await response.json()) as { posts?: Post[]; error?: string };
        if (cancelled) return;
        if (!response.ok) {
          setError(body.error || "Could not load posts");
          setPosts([]);
          return;
        }
        setPosts(body.posts ?? []);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Could not load posts");
        setPosts([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function remove(id: string) {
    if (!window.confirm("Delete this post?")) return;
    const response = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (!response.ok) {
      const body = (await response.json()) as { error?: string };
      setError(body.error || "Could not delete");
      return;
    }
    load();
  }

  return (
    <>
      <div className="admin-actions">
        <h1>Posts</h1>
        <Link className="btn btn--primary btn--sm" href="/admin/posts/new">
          New post
        </Link>
      </div>
      <p className="admin__lede">Drafts stay off the site. Publishing refreshes the blog, the feed, and the sitemap.</p>
      {error ? <p className="admin-error">{error}</p> : null}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Updated</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {(posts ?? []).map((post) => (
            <tr key={post.id}>
              <td>
                <Link href={`/admin/posts/${post.id}`}>{post.title}</Link>
                <div>{post.slug}</div>
              </td>
              <td>{post.status}</td>
              <td>{new Date(post.updated_at).toLocaleDateString()}</td>
              <td>
                <button type="button" onClick={() => remove(post.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {posts?.length === 0 ? <p>No posts in the database yet. The public blog is showing the starter notes.</p> : null}
    </>
  );
}
