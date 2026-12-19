# Blog API

Authenticated endpoints for creating and editing posts on [hasibventure.com](https://hasibventure.com). The public site reads published posts from Postgres. Until the database has at least one published row, `/blog` shows the starter notes in `data/sample-posts.ts`.

Every route below requires:

```http
Authorization: Bearer $BLOG_API_TOKEN
```

Missing or wrong tokens get `401`. If `POSTGRES_URL` / `DATABASE_URL` is unset, write routes get `503`.

## Environment

| Variable | Purpose |
| --- | --- |
| `POSTGRES_URL` or `DATABASE_URL` | PostgreSQL connection string (`postgresql://...`) |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token used when a cover image is uploaded |
| `BLOG_API_TOKEN` | Bearer token for these routes |
| `INDEXNOW_KEY` | Key used to ping IndexNow when a post is published. The site serves it at `https://hasibventure.com/$INDEXNOW_KEY.txt` |

Create the table with:

```bash
psql "$POSTGRES_URL" -f db/migrations/001_posts.sql
```

The first API call also runs `CREATE TABLE IF NOT EXISTS`, so a fresh database does not need a manual step. The SQL file is the source of truth for the columns: `id`, `slug` (unique), `title`, `excerpt`, `content_md`, `cover_image_url`, `image_alt`, `tags`, `category`, `meta_title`, `meta_description`, `status`, `published_at`, `updated_at`.

`status` is `draft` or `published`. Publishing sets `published_at`, calls `revalidatePath` for `/blog`, the post, `/rss.xml`, and `/sitemap.xml`, and pings IndexNow.

## Create a post

`POST /api/blog/posts`

A cover can be an `https` URL (`cover_image_url`) or a base64 image (`cover_image_base64`, raw or as a `data:` URL). When `BLOB_READ_WRITE_TOKEN` is set, the image is stored in Vercel Blob and the post keeps the Blob URL. A remote URL is stored as-is if Blob is not configured. Base64 without Blob returns `503`.

```bash
curl -X POST https://hasibventure.com/api/blog/posts \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Shipping a Next.js app",
    "slug": "shipping-a-nextjs-app",
    "excerpt": "What I set up before the first screen.",
    "content_md": "## Start with the data\n\nThe schema comes before the interface.",
    "category": "Engineering",
    "tags": ["nextjs", "postgres"],
    "image_alt": "A notebook beside a laptop",
    "meta_title": "Shipping a Next.js app",
    "meta_description": "How Hasib starts a Next.js build.",
    "status": "published",
    "cover_image_url": "https://example.com/cover.jpg"
  }'
```

Base64 cover instead of a URL:

```bash
curl -X POST https://hasibventure.com/api/blog/posts \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "A note with a picture",
    "content_md": "The cover was uploaded with the post.",
    "status": "draft",
    "cover_image_base64": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
    "image_alt": "A single pixel"
  }'
```

`201` returns `{ "post": { ... } }`. `409` means the slug is already used.

## Update a post

`PUT /api/blog/posts/:id`

Send only the fields that change. `:id` is the post id, not the slug.

```bash
curl -X PUT "https://hasibventure.com/api/blog/posts/$POST_ID" \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Shipping a Next.js app",
    "status": "published",
    "excerpt": "Updated after the first review."
  }'
```

## Delete a post

`DELETE /api/blog/posts/:id`

```bash
curl -X DELETE "https://hasibventure.com/api/blog/posts/$POST_ID" \
  -H "Authorization: Bearer $BLOG_API_TOKEN"
```

`200` returns `{ "ok": true, "id": "..." }`.

## Upload an image

`POST /api/blog/upload`

Multipart:

```bash
curl -X POST https://hasibventure.com/api/blog/upload \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -F "file=@cover.jpg"
```

JSON:

```bash
curl -X POST https://hasibventure.com/api/blog/upload \
  -H "Authorization: Bearer $BLOG_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "data": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "filename": "pixel.png" }'
```

`200` returns `{ "url": "https://....public.blob.vercel-storage.com/..." }`. Use that URL as `cover_image_url` on a post, or pass the image on the post itself.

Images must be jpeg, png, webp, gif, or avif, and 8 MB or smaller.

## Public pages

- `/blog` lists published posts, with `?page=` and `?category=`.
- `/blog/[slug]` is regenerated with ISR (`revalidate` of one hour) and also on publish.
- `/rss.xml` is the feed.
- `/sitemap.xml` includes the index and every published post.
