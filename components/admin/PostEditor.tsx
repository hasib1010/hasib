"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Post } from "@/lib/posts";

const empty = {
  title: "",
  slug: "",
  excerpt: "",
  content_md: "",
  category: "",
  tags: "",
  status: "draft",
  meta_title: "",
  meta_description: "",
  image_alt: "",
  cover_image_url: "",
};

export default function PostEditor({ id }: { id: string }) {
  const creating = id === "new";
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (creating) return;
    fetch(`/api/admin/posts/${id}`, { cache: "no-store" })
      .then(async (response) => {
        const body = (await response.json()) as { post?: Post; error?: string };
        if (!response.ok || !body.post) {
          setError(body.error || "Could not load the post");
          return;
        }
        const post = body.post;
        setForm({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          content_md: post.content_md,
          category: post.category ?? "",
          tags: post.tags.join(", "),
          status: post.status,
          meta_title: post.meta_title ?? "",
          meta_description: post.meta_description ?? "",
          image_alt: post.image_alt ?? "",
          cover_image_url: post.cover_image_url ?? "",
        });
      })
      .catch(() => setError("Could not load the post"));
  }, [creating, id]);

  function set(key: keyof typeof empty, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    setSaved("");
    const payload = {
      ...form,
      tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      cover_image_url: form.cover_image_url || null,
    };
    const response = await fetch(creating ? "/api/admin/posts" : `/api/admin/posts/${id}`, {
      method: creating ? "POST" : "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await response.json()) as { post?: Post; error?: string };
    setPending(false);
    if (!response.ok || !body.post) {
      setError(body.error || "Could not save");
      return;
    }
    setSaved("Saved.");
    if (creating) window.location.href = `/admin/posts/${body.post.id}`;
  }

  return (
    <>
      <p>
        <Link href="/admin/posts">All posts</Link>
      </p>
      <h1>{creating ? "New post" : "Edit post"}</h1>
      <form className="admin-form" onSubmit={onSubmit}>
        <label className="field">
          <span>Title</span>
          <input value={form.title} onChange={(event) => set("title", event.target.value)} required />
        </label>
        <div className="form-row">
          <label className="field">
            <span>Slug</span>
            <input value={form.slug} onChange={(event) => set("slug", event.target.value)} placeholder="generated from the title" />
          </label>
          <label className="field">
            <span>Status</span>
            <select value={form.status} onChange={(event) => set("status", event.target.value)}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </label>
        </div>
        <label className="field">
          <span>Excerpt</span>
          <textarea value={form.excerpt} onChange={(event) => set("excerpt", event.target.value)} />
        </label>
        <label className="field">
          <span>Markdown</span>
          <textarea value={form.content_md} onChange={(event) => set("content_md", event.target.value)} />
        </label>
        <div className="form-row">
          <label className="field">
            <span>Category</span>
            <input value={form.category} onChange={(event) => set("category", event.target.value)} />
          </label>
          <label className="field">
            <span>Tags, comma separated</span>
            <input value={form.tags} onChange={(event) => set("tags", event.target.value)} />
          </label>
        </div>
        <label className="field">
          <span>Cover image URL</span>
          <input value={form.cover_image_url} onChange={(event) => set("cover_image_url", event.target.value)} />
        </label>
        <label className="field">
          <span>Image alt text</span>
          <input value={form.image_alt} onChange={(event) => set("image_alt", event.target.value)} />
        </label>
        <div className="form-row">
          <label className="field">
            <span>Meta title</span>
            <input value={form.meta_title} onChange={(event) => set("meta_title", event.target.value)} />
          </label>
          <label className="field">
            <span>Meta description</span>
            <input value={form.meta_description} onChange={(event) => set("meta_description", event.target.value)} />
          </label>
        </div>
        {error ? <p className="admin-error">{error}</p> : null}
        {saved ? <p>{saved}</p> : null}
        <button className="btn btn--primary" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </button>
      </form>
    </>
  );
}
