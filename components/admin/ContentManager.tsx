"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ContentKind, ContentRecord } from "@/lib/content";

const kinds: { kind: ContentKind; label: string }[] = [
  { kind: "project", label: "Projects" },
  { kind: "service", label: "Services" },
  { kind: "testimonial", label: "Testimonials" },
];

const starters: Record<ContentKind, Record<string, string>> = {
  project: { id: "", title: "", client: "", category: "", description: "", image: "", technologies: "" },
  service: { id: "", title: "", tagline: "", description: "", longDescription: "" },
  testimonial: { id: "", quote: "", author: "", role: "", company: "", rating: "5" },
};

export default function ContentManager({ kind }: { kind: ContentKind }) {
  const [items, setItems] = useState<ContentRecord[]>([]);
  const [form, setForm] = useState(starters[kind]);
  const [error, setError] = useState("");
  const [published, setPublished] = useState(true);

  async function load() {
    const response = await fetch(`/api/admin/content?kind=${kind}`, { cache: "no-store" });
    const body = (await response.json()) as { items?: ContentRecord[]; error?: string };
    if (!response.ok) {
      setError(body.error || "Could not load content");
      return;
    }
    setError("");
    setItems(body.items ?? []);
  }

  useEffect(() => {
    setForm(starters[kind]);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind]);

  function edit(item: ContentRecord) {
    const next = { ...starters[kind] };
    next.id = item.id;
    for (const key of Object.keys(next)) {
      if (key === "id") continue;
      const value = item.data[key];
      next[key] = Array.isArray(value) ? value.join(", ") : value == null ? "" : String(value);
    }
    if (!next.title && item.title) next.title = item.title;
    setPublished(item.published);
    setForm(next);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const data: Record<string, unknown> = { ...form };
    if (kind === "project" && typeof data.technologies === "string") {
      data.technologies = data.technologies.split(",").map((item) => item.trim()).filter(Boolean);
    }
    if (kind === "testimonial") data.rating = Number(form.rating || 5);
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: form.id,
        kind,
        title: form.title || form.author,
        data,
        published,
      }),
    });
    const body = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(body.error || "Could not save");
      return;
    }
    setForm(starters[kind]);
    setPublished(true);
    load();
  }

  async function remove(id: string) {
    if (!window.confirm("Remove this from the database? Static fallback content will show again if nothing else overrides it.")) return;
    await fetch(`/api/admin/content/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <>
      <h1>Site content</h1>
      <p className="admin__lede">
        Saved rows override the static portfolio. If the database is empty or unreachable, the site keeps the files in <code>data/</code>.
      </p>
      <nav className="tabs" aria-label="Content types">
        {kinds.map((item) => (
          <Link key={item.kind} href={`/admin/content?kind=${item.kind}`} aria-current={item.kind === kind ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </nav>
      {error ? <p className="admin-error">{error}</p> : null}
      <div className="admin-grid">
        <section className="panel">
          <h2>Saved {kind}s</h2>
          {items.length === 0 ? <p>Nothing saved yet.</p> : null}
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <span>
                  <strong>{item.title || item.id}</strong>
                  <small> · {item.id}{item.published ? "" : " · hidden"}</small>
                </span>
                <span className="admin-actions">
                  <button type="button" onClick={() => edit(item)}>Edit</button>
                  <button type="button" onClick={() => remove(item.id)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <form className="panel admin-form" onSubmit={onSubmit}>
          <h2>{form.id ? "Edit" : "Add"}</h2>
          {Object.keys(form).map((key) => (
            <label className="field" key={key}>
              <span>{key}</span>
              {key === "description" || key === "longDescription" || key === "quote" ? (
                <textarea value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} />
              ) : (
                <input
                  value={form[key]}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  required={key === "id" || key === "title" || key === "quote" || key === "author"}
                />
              )}
            </label>
          ))}
          <label className="field">
            <span>Visible on the site</span>
            <select value={published ? "yes" : "no"} onChange={(event) => setPublished(event.target.value === "yes")}>
              <option value="yes">Published</option>
              <option value="no">Hidden</option>
            </select>
          </label>
          <button className="btn btn--primary" type="submit">Save</button>
        </form>
      </div>
    </>
  );
}
